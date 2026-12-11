/* Cutlo — 100% Browser-Local HTML5 Canvas Cutout, Product Studio & Die-Cut Sticker Engine
 * Zero server uploads (0 bytes transmitted), Zero-XSS pure canvas processing.
 */
(function (global) {
  "use strict";

  var SAMPLES = [
    {
      id: "sneaker",
      photoUrl: "/cutlo/assets/sample-sneaker.webp",
      maskUrl: "/cutlo/assets/sample-sneaker-mask.webp",
      defaultBg: "cyclorama",
      defaultScale: 0.78,
      defaultOffsetY: 0.03,
    },
    {
      id: "pet",
      photoUrl: "/cutlo/assets/sample-pet.webp",
      maskUrl: "/cutlo/assets/sample-pet-mask.webp",
      defaultBg: "sage-linen",
      defaultScale: 0.78,
      defaultOffsetY: 0.04,
    },
    {
      id: "ceramic",
      photoUrl: "/cutlo/assets/sample-ceramic.webp",
      maskUrl: "/cutlo/assets/sample-ceramic-mask.webp",
      defaultBg: "clay-arch",
      defaultScale: 0.78,
      defaultOffsetY: 0.04,
    },
  ];

  var BACKDROPS = [
    { id: "cyclorama", type: "image", url: "/cutlo/assets/bg-cyclorama-warm.webp", fallback: "#F6F2EA", swatch: "#F1EAE0" },
    { id: "sage-linen", type: "image", url: "/cutlo/assets/bg-linen-sage.webp", fallback: "#DCE7E1", swatch: "#C8DAD1" },
    { id: "clay-arch", type: "image", url: "/cutlo/assets/bg-clay-arch.webp", fallback: "#E6D3C6", swatch: "#D6B49E" },
    { id: "travertine", type: "image", url: "/cutlo/assets/bg-travertine-plinth.webp", fallback: "#EAE3D7", swatch: "#DFD5C5" },
    { id: "oak", type: "image", url: "/cutlo/assets/bg-oak-surface.webp", fallback: "#DFC7A9", swatch: "#CDA981" },
    { id: "concrete", type: "image", url: "/cutlo/assets/bg-concrete-soft.webp", fallback: "#E2DFDA", swatch: "#D3CFC8" },
    { id: "white", type: "solid", color: "#FFFFFF", swatch: "#FFFFFF" },
    { id: "transparent", type: "transparent", swatch: "checker" },
  ];

  var STICKER_COLORS = [
    { id: "white", hex: "#FFFFFF" },
    { id: "cream", hex: "#FAF3E4" },
    { id: "sage", hex: "#255E4E" },
    { id: "terracotta", hex: "#8F3B22" },
    { id: "charcoal", hex: "#1F1D1A" },
    { id: "mint", hex: "#CFE5DB" },
  ];

  var RATIOS = {
    "1:1": { w: 1080, h: 1080, previewW: 600, previewH: 600 },
    "4:5": { w: 1080, h: 1350, previewW: 540, previewH: 675 },
    "9:16": { w: 1080, h: 1920, previewW: 405, previewH: 720 },
  };

  var imageCache = Object.create(null);

  function loadImage(url) {
    if (imageCache[url]) {
      return imageCache[url];
    }
    var p = new Promise(function (resolve, reject) {
      var img = new Image();
      img.decoding = "async";
      img.onload = function () {
        resolve(img);
      };
      img.onerror = function () {
        delete imageCache[url];
        reject(new Error("Failed to load image: " + url));
      };
      img.src = url;
    });
    imageCache[url] = p;
    return p;
  }

  function createCanvas(w, h) {
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }

  /**
   * Read an Image/Canvas into an RGBA ImageData buffer capped at maxEdge.
   */
  function rasterizeToBuffer(source, maxEdge) {
    var sw = source.naturalWidth || source.width || 1;
    var sh = source.naturalHeight || source.height || 1;
    var scale = 1;
    if (maxEdge && Math.max(sw, sh) > maxEdge) {
      scale = maxEdge / Math.max(sw, sh);
    }
    var w = Math.max(1, Math.round(sw * scale));
    var h = Math.max(1, Math.round(sh * scale));
    var c = createCanvas(w, h);
    var ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, w, h);
    return {
      width: w,
      height: h,
      canvas: c,
      imageData: ctx.getImageData(0, 0, w, h),
    };
  }

  /**
   * Extract a single-channel alpha mask (Uint8ClampedArray of length w*h) from a grayscale/alpha mask image.
   */
  function extractMaskBuffer(maskImg, targetW, targetH) {
    var c = createCanvas(targetW, targetH);
    var ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(maskImg, 0, 0, targetW, targetH);
    var data = ctx.getImageData(0, 0, targetW, targetH).data;
    var out = new Uint8ClampedArray(targetW * targetH);
    for (var i = 0, p = 0; i < out.length; i++, p += 4) {
      // Mask PNGs encode foreground luminance (white = subject, black = background)
      var lum = Math.round(0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]);
      out[i] = data[p + 3] < 250 ? Math.min(lum, data[p + 3]) : lum;
    }
    return out;
  }

  /**
   * Perceptual weighted RGB color distance (fast Redmean approximation).
   */
  function colorDistSq(r1, g1, b1, r2, g2, b2) {
    var rMean = (r1 + r2) * 0.5;
    var dr = r1 - r2;
    var dg = g1 - g2;
    var db = b1 - b2;
    return (
      (((512 + rMean) * dr * dr) >> 8) +
      4 * dg * dg +
      (((767 - rMean) * db * db) >> 8)
    );
  }

  /**
   * Automatic border-seeded flood-fill segmentation for user-uploaded photos.
   * Works 100% locally in browser memory on any photo, preserving interior colors.
   */
  function segmentUploadedPhoto(imageData, tolerance, featherPx) {
    var w = imageData.width;
    var h = imageData.height;
    var d = imageData.data;
    var total = w * h;
    var tol = Math.max(8, Math.min(92, Number(tolerance) || 34));
    var tolSq = tol * tol * 9.0; // scaled for weighted Redmean metric
    var stepTolSq = (tol * 0.62) * (tol * 0.62) * 9.0;

    // 1. Sample 8 border zones to capture backdrop color clusters (including gradients/studio sweeps)
    var seeds = [];
    var stepX = Math.max(1, Math.floor(w / 24));
    var stepY = Math.max(1, Math.floor(h / 24));
    function addSeed(x, y) {
      var idx = (y * w + x) * 4;
      seeds.push([d[idx], d[idx + 1], d[idx + 2]]);
    }
    for (var x = 0; x < w; x += stepX) {
      addSeed(x, 0);
      addSeed(x, h - 1);
    }
    for (var y = 0; y < h; y += stepY) {
      addSeed(0, y);
      addSeed(w - 1, y);
    }

    // Condense seeds into up to 6 distinct backdrop prototypes
    var prototypes = [];
    var mergeSq = 18 * 18 * 9.0;
    for (var s = 0; s < seeds.length; s++) {
      var cand = seeds[s];
      var merged = false;
      for (var k = 0; k < prototypes.length; k++) {
        var proto = prototypes[k];
        if (colorDistSq(cand[0], cand[1], cand[2], proto[0], proto[1], proto[2]) < mergeSq) {
          var c = proto[3];
          proto[0] = (proto[0] * c + cand[0]) / (c + 1);
          proto[1] = (proto[1] * c + cand[1]) / (c + 1);
          proto[2] = (proto[2] * c + cand[2]) / (c + 1);
          proto[3] = c + 1;
          merged = true;
          break;
        }
      }
      if (!merged && prototypes.length < 6) {
        prototypes.push([cand[0], cand[1], cand[2], 1]);
      }
    }

    function minProtoDistSq(r, g, b) {
      var best = 1e12;
      for (var k = 0; k < prototypes.length; k++) {
        var pr = prototypes[k];
        var dist = colorDistSq(r, g, b, pr[0], pr[1], pr[2]);
        if (dist < best) best = dist;
      }
      return best;
    }

    // 2. Border-seeded BFS flood-fill (4-connected)
    var visited = new Uint8Array(total);
    var isBg = new Uint8Array(total);
    var queue = new Int32Array(total);
    var head = 0;
    var tail = 0;

    function enqueueBorder(px, py) {
      var pos = py * w + px;
      if (visited[pos]) return;
      var o = pos * 4;
      if (d[o + 3] < 24 || minProtoDistSq(d[o], d[o + 1], d[o + 2]) <= tolSq * 1.35) {
        visited[pos] = 1;
        isBg[pos] = 1;
        queue[tail++] = pos;
      }
    }

    for (var bx = 0; bx < w; bx++) {
      enqueueBorder(bx, 0);
      enqueueBorder(bx, h - 1);
    }
    for (var by = 1; by < h - 1; by++) {
      enqueueBorder(0, by);
      enqueueBorder(w - 1, by);
    }

    while (head < tail) {
      var cur = queue[head++];
      var cx = cur % w;
      var cy = (cur - cx) / w;
      var co = cur * 4;
      var cr = d[co];
      var cg = d[co + 1];
      var cb = d[co + 2];

      var neighbors = [
        cx > 0 ? cur - 1 : -1,
        cx + 1 < w ? cur + 1 : -1,
        cy > 0 ? cur - w : -1,
        cy + 1 < h ? cur + w : -1,
      ];

      for (var n = 0; n < 4; n++) {
        var nxt = neighbors[n];
        if (nxt < 0 || visited[nxt]) continue;
        var no = nxt * 4;
        var nr = d[no];
        var ng = d[no + 1];
        var nb = d[no + 2];
        var na = d[no + 3];
        if (
          na < 24 ||
          minProtoDistSq(nr, ng, nb) <= tolSq ||
          (colorDistSq(cr, cg, cb, nr, ng, nb) <= stepTolSq &&
            minProtoDistSq(nr, ng, nb) <= tolSq * 1.85)
        ) {
          visited[nxt] = 1;
          isBg[nxt] = 1;
          queue[tail++] = nxt;
        }
      }
    }

    // 3. Build initial alpha mask (preserve source alpha where photo is already transparent)
    var mask = new Uint8ClampedArray(total);
    var fgCount = 0;
    for (var i = 0; i < total; i++) {
      if (isBg[i]) {
        mask[i] = 0;
      } else {
        mask[i] = d[i * 4 + 3];
        if (mask[i] > 128) fgCount++;
      }
    }

    // Safety fallback if entire image matched border (e.g. solid color image): keep center ellipse
    if (fgCount < total * 0.015) {
      var halfW = w * 0.5;
      var halfH = h * 0.5;
      for (var fy = 0; fy < h; fy++) {
        for (var fx = 0; fx < w; fx++) {
          var nx = (fx - halfW) / (halfW * 0.65);
          var ny = (fy - halfH) / (halfH * 0.65);
          if (nx * nx + ny * ny <= 1) {
            mask[fy * w + fx] = d[(fy * w + fx) * 4 + 3];
          }
        }
      }
    }

    // 4. Optional soft feather smoothing (separable box blur on mask alpha)
    var fRad = Math.max(0, Math.min(4, Math.round(Number(featherPx) || 0)));
    if (fRad > 0) {
      mask = blurMaskAlpha(mask, w, h, fRad);
    }

    return mask;
  }

  function blurMaskAlpha(mask, w, h, radius) {
    var tmp = new Uint8ClampedArray(w * h);
    var out = new Uint8ClampedArray(w * h);
    var win = radius * 2 + 1;

    // Horizontal pass
    for (var y = 0; y < h; y++) {
      var row = y * w;
      var sum = 0;
      for (var dx = -radius; dx <= radius; dx++) {
        var sx = Math.max(0, Math.min(w - 1, dx));
        sum += mask[row + sx];
      }
      for (var x = 0; x < w; x++) {
        tmp[row + x] = Math.round(sum / win);
        var outX = Math.max(0, x - radius);
        var inX = Math.min(w - 1, x + radius + 1);
        sum += mask[row + inX] - mask[row + outX];
      }
    }

    // Vertical pass
    for (var x2 = 0; x2 < w; x2++) {
      var sum2 = 0;
      for (var dy = -radius; dy <= radius; dy++) {
        var sy = Math.max(0, Math.min(h - 1, dy));
        sum2 += tmp[sy * w + x2];
      }
      for (var y2 = 0; y2 < h; y2++) {
        out[y2 * w + x2] = Math.round(sum2 / win);
        var outY = Math.max(0, y2 - radius);
        var inY = Math.min(h - 1, y2 + radius + 1);
        sum2 += tmp[inY * w + x2] - tmp[outY * w + x2];
      }
    }

    return out;
  }

  /**
   * Paint a soft circular restore/erase stroke onto the alpha mask buffer.
   */
  function applyBrushStroke(mask, w, h, cx, cy, radius, mode) {
    var r = Math.max(2, radius);
    var rSq = r * r;
    var minX = Math.max(0, Math.floor(cx - r));
    var maxX = Math.min(w - 1, Math.ceil(cx + r));
    var minY = Math.max(0, Math.floor(cy - r));
    var maxY = Math.min(h - 1, Math.ceil(cy + r));
    var isRestore = mode === "restore";

    for (var y = minY; y <= maxY; y++) {
      var dy = y - cy;
      var row = y * w;
      for (var x = minX; x <= maxX; x++) {
        var dx = x - cx;
        var dSq = dx * dx + dy * dy;
        if (dSq > rSq) continue;
        var distNorm = Math.sqrt(dSq) / r;
        var strength = distNorm < 0.72 ? 1 : Math.max(0, (1 - distNorm) / 0.28);
        var idx = row + x;
        if (isRestore) {
          var targetR = Math.round(255 * strength);
          if (targetR > mask[idx]) mask[idx] = targetR;
        } else {
          var targetE = Math.round(255 * (1 - strength));
          if (targetE < mask[idx]) mask[idx] = targetE;
        }
      }
    }
  }

  /**
   * Compute tight non-transparent bounding box of the alpha mask.
   */
  function computeMaskBounds(mask, w, h) {
    var minX = w;
    var minY = h;
    var maxX = -1;
    var maxY = -1;
    for (var y = 0; y < h; y++) {
      var row = y * w;
      for (var x = 0; x < w; x++) {
        if (mask[row + x] > 28) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) {
      return { x: 0, y: 0, w: w, h: h, empty: true };
    }
    return {
      x: minX,
      y: minY,
      w: maxX - minX + 1,
      h: maxY - minY + 1,
      empty: false,
    };
  }

  /**
   * Compose the cropped RGBA subject canvas from source ImageData + alpha mask.
   */
  function buildCutoutCanvas(sourceData, mask) {
    var w = sourceData.width;
    var h = sourceData.height;
    var bounds = computeMaskBounds(mask, w, h);
    var c = createCanvas(w, h);
    var ctx = c.getContext("2d");
    var out = ctx.createImageData(w, h);
    var src = sourceData.data;
    var dst = out.data;
    for (var i = 0, p = 0; i < mask.length; i++, p += 4) {
      dst[p] = src[p];
      dst[p + 1] = src[p + 1];
      dst[p + 2] = src[p + 2];
      dst[p + 3] = mask[i];
    }
    ctx.putImageData(out, 0, 0);
    return { canvas: c, bounds: bounds };
  }

  /**
   * Build a smooth solid-color silhouette of the cutout canvas for die-cut sticker outlines.
   */
  function buildSolidSilhouette(cutoutCanvas, hexColor) {
    var c = createCanvas(cutoutCanvas.width, cutoutCanvas.height);
    var ctx = c.getContext("2d");
    ctx.drawImage(cutoutCanvas, 0, 0);
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = hexColor;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.globalCompositeOperation = "source-over";
    return c;
  }

  /**
   * Draw warm studio checkerboard for transparent previews (never written into exported PNG!).
   */
  function drawWarmCheckerboard(ctx, w, h, cell) {
    var size = cell || 18;
    ctx.fillStyle = "#F3EDE2";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#E4DBC9";
    for (var y = 0; y < h; y += size) {
      var rowOdd = Math.floor(y / size) % 2;
      for (var x = rowOdd ? size : 0; x < w; x += size * 2) {
        ctx.fillRect(x, y, size, size);
      }
    }
  }

  /**
   * Draw cover-fitted studio backdrop image or solid fill.
   */
  function drawBackdrop(ctx, w, h, backdropDef, loadedBgImg, forExport) {
    if (!backdropDef || backdropDef.type === "transparent") {
      ctx.clearRect(0, 0, w, h);
      if (!forExport) {
        drawWarmCheckerboard(ctx, w, h, Math.max(14, Math.round(w / 28)));
      }
      return;
    }
    if (backdropDef.type === "solid") {
      ctx.fillStyle = backdropDef.color || "#FFFFFF";
      ctx.fillRect(0, 0, w, h);
      return;
    }
    if (loadedBgImg) {
      var iw = loadedBgImg.naturalWidth || loadedBgImg.width;
      var ih = loadedBgImg.naturalHeight || loadedBgImg.height;
      var scale = Math.max(w / iw, h / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      ctx.drawImage(loadedBgImg, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
      return;
    }
    // Graceful warm fallback before image loads
    ctx.fillStyle = backdropDef.fallback || "#F6F2EA";
    ctx.fillRect(0, 0, w, h);
  }

  /**
   * Compute exact destination rect for the cropped subject inside canvas (w x h).
   */
  function computeSubjectPlacement(bounds, srcW, srcH, canvasW, canvasH, mode, outlinePx) {
    var padFactor = mode === "sticker" ? 0.72 : 0.74;
    var extraMargin = mode === "sticker" ? outlinePx * 2.2 : 0;
    var availW = Math.max(40, canvasW * padFactor - extraMargin);
    var availH = Math.max(40, canvasH * padFactor - extraMargin);
    var scale = Math.min(availW / Math.max(1, bounds.w), availH / Math.max(1, bounds.h));
    var drawW = bounds.w * scale;
    var drawH = bounds.h * scale;
    var destX = (canvasW - drawW) * 0.5;
    var destY =
      mode === "studio"
        ? (canvasH - drawH) * 0.5 + canvasH * 0.02
        : (canvasH - drawH) * 0.5;
    return {
      sx: bounds.x,
      sy: bounds.y,
      sw: bounds.w,
      sh: bounds.h,
      dx: destX,
      dy: destY,
      dw: drawW,
      dh: drawH,
      scale: scale,
      srcW: srcW,
      srcH: srcH,
    };
  }

  /**
   * Draw realistic dual-layer Contact Shadow & subtle Floor Reflection in Product Studio mode.
   */
  function drawContactShadow(ctx, place, intensityPct, angleDeg, reflectionPct, cutoutCanvas) {
    var alpha = Math.max(0, Math.min(1, (Number(intensityPct) || 0) / 100));
    var footY = place.dy + place.dh;
    var footCx = place.dx + place.dw * 0.5;
    var angleRad = ((Number(angleDeg) || 0) * Math.PI) / 180;
    var shiftX = Math.sin(angleRad) * place.dw * 0.16;

    // 1. Subtle Floor Reflection (if enabled)
    var refl = Math.max(0, Math.min(0.4, (Number(reflectionPct) || 0) / 100));
    if (refl > 0.01 && cutoutCanvas) {
      var refH = Math.min(place.dh * 0.45, ctx.canvas.height - footY);
      if (refH > 8) {
        var refCanvas = createCanvas(Math.ceil(place.dw), Math.ceil(refH));
        var rctx = refCanvas.getContext("2d");
        rctx.save();
        rctx.translate(0, place.dh);
        rctx.scale(1, -1);
        rctx.drawImage(
          cutoutCanvas,
          place.sx,
          place.sy,
          place.sw,
          place.sh,
          0,
          0,
          place.dw,
          place.dh
        );
        rctx.restore();
        rctx.globalCompositeOperation = "destination-in";
        var fade = rctx.createLinearGradient(0, 0, 0, refH);
        fade.addColorStop(0, "rgba(0,0,0," + refl.toFixed(3) + ")");
        fade.addColorStop(0.55, "rgba(0,0,0," + (refl * 0.32).toFixed(3) + ")");
        fade.addColorStop(1, "rgba(0,0,0,0)");
        rctx.fillStyle = fade;
        rctx.fillRect(0, 0, refCanvas.width, refCanvas.height);
        ctx.drawImage(refCanvas, place.dx, footY - 2);
      }
    }

    if (alpha <= 0.01) return;

    // 2. Ambient broad soft cast shadow
    ctx.save();
    ctx.translate(footCx + shiftX, footY + place.dh * 0.01);
    ctx.scale(1, 0.24);
    var castRadius = place.dw * 0.56;
    var castGrad = ctx.createRadialGradient(0, 0, castRadius * 0.08, 0, 0, castRadius);
    castGrad.addColorStop(0, "rgba(28, 22, 16, " + (alpha * 0.36).toFixed(3) + ")");
    castGrad.addColorStop(0.52, "rgba(28, 22, 16, " + (alpha * 0.16).toFixed(3) + ")");
    castGrad.addColorStop(1, "rgba(28, 22, 16, 0)");
    ctx.fillStyle = castGrad;
    ctx.beginPath();
    ctx.arc(0, 0, castRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Tight grounded contact occlusion shadow hugging the base
    ctx.save();
    ctx.translate(footCx + shiftX * 0.3, footY - place.dh * 0.008);
    ctx.scale(1, 0.13);
    var tightRadius = place.dw * 0.44;
    var tightGrad = ctx.createRadialGradient(0, 0, tightRadius * 0.1, 0, 0, tightRadius);
    tightGrad.addColorStop(0, "rgba(20, 15, 10, " + (alpha * 0.54).toFixed(3) + ")");
    tightGrad.addColorStop(0.62, "rgba(20, 15, 10, " + (alpha * 0.22).toFixed(3) + ")");
    tightGrad.addColorStop(1, "rgba(20, 15, 10, 0)");
    ctx.fillStyle = tightGrad;
    ctx.beginPath();
    ctx.arc(0, 0, tightRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /**
   * Draw uniform circular-dilated Die-Cut Sticker outline around the isolated subject.
   */
  function drawDieCutOutline(ctx, cutoutCanvas, place, outlinePx, outlineHex) {
    var thickness = Math.max(0, Math.min(28, Number(outlinePx) || 0));
    if (thickness < 0.5) return;

    var sil = buildSolidSilhouette(cutoutCanvas, outlineHex || "#FFFFFF");

    // Subtle soft lift shadow behind sticker edge (for realism on previews & exports)
    ctx.save();
    ctx.shadowColor = "rgba(24, 20, 16, 0.18)";
    ctx.shadowBlur = Math.max(4, thickness * 0.7);
    ctx.shadowOffsetY = Math.max(2, thickness * 0.22);

    // Multi-ring radial dilation guarantees smooth rounded outer corners without gaps
    var rings = thickness > 12 ? 3 : thickness > 5 ? 2 : 1;
    var steps = thickness > 14 ? 36 : 24;
    for (var ring = rings; ring >= 1; ring--) {
      var rad = (thickness * ring) / rings;
      if (ring < rings) {
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
      }
      for (var s = 0; s < steps; s++) {
        var theta = (s * Math.PI * 2) / steps;
        var ox = Math.cos(theta) * rad;
        var oy = Math.sin(theta) * rad;
        ctx.drawImage(
          sil,
          place.sx,
          place.sy,
          place.sw,
          place.sh,
          place.dx + ox,
          place.dy + oy,
          place.dw,
          place.dh
        );
      }
    }
    ctx.restore();
  }

  /**
   * Main scene renderer — renders either preview canvas or full-resolution export canvas.
   * Returns exact subject placement metadata (used for brush coordinate mapping).
   */
  function renderScene(canvas, state, resources, options) {
    var forExport = Boolean(options && options.forExport);
    var showOriginal = Boolean(options && options.showOriginal && !forExport);
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    var mode = state.mode === "sticker" ? "sticker" : "studio";
    var scaleRatio = w / 600;
    var outlineScaled = (Number(state.outlineWidth) || 0) * scaleRatio;

    // 1. Background
    if (showOriginal && resources.sourceCanvas) {
      ctx.fillStyle = "#F2ECE1";
      ctx.fillRect(0, 0, w, h);
      var sw = resources.sourceCanvas.width;
      var sh = resources.sourceCanvas.height;
      var fit = Math.min((w * 0.9) / sw, (h * 0.9) / sh);
      var dw = sw * fit;
      var dh = sh * fit;
      ctx.drawImage(resources.sourceCanvas, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
      return null;
    }

    if (mode === "sticker") {
      if (!forExport) {
        drawWarmCheckerboard(ctx, w, h, Math.max(14, Math.round(w / 28)));
      }
    } else {
      var bgDef = BACKDROPS.find(function (b) {
        return b.id === state.backdropId;
      }) || BACKDROPS[0];
      var bgImg = resources.backdrops ? resources.backdrops[bgDef.id] : null;
      drawBackdrop(ctx, w, h, bgDef, bgImg, forExport);
    }

    if (!resources.cutoutCanvas || !resources.bounds) {
      return null;
    }

    var place = computeSubjectPlacement(
      resources.bounds,
      resources.cutoutCanvas.width,
      resources.cutoutCanvas.height,
      w,
      h,
      mode,
      outlineScaled
    );

    // 2. Effects & Subject
    if (mode === "studio") {
      if (state.shadowEnabled) {
        drawContactShadow(
          ctx,
          place,
          state.shadowIntensity,
          state.lightAngle,
          state.floorReflection,
          resources.cutoutCanvas
        );
      }
      ctx.drawImage(
        resources.cutoutCanvas,
        place.sx,
        place.sy,
        place.sw,
        place.sh,
        place.dx,
        place.dy,
        place.dw,
        place.dh
      );
    } else {
      drawDieCutOutline(ctx, resources.cutoutCanvas, place, outlineScaled, state.outlineColor);
      ctx.drawImage(
        resources.cutoutCanvas,
        place.sx,
        place.sy,
        place.sw,
        place.sh,
        place.dx,
        place.dy,
        place.dw,
        place.dh
      );
    }

    return place;
  }

  /**
   * Export high-resolution PNG Blob locally via HTML5 canvas.toBlob('image/png').
   */
  function exportPngBlob(state, resources) {
    var ratioSpec = RATIOS[state.ratio] || RATIOS["1:1"];
    var expW = state.mode === "sticker" ? 1080 : ratioSpec.w;
    var expH = state.mode === "sticker" ? 1080 : ratioSpec.h;
    var expCanvas = createCanvas(expW, expH);
    renderScene(expCanvas, state, resources, { forExport: true });

    return new Promise(function (resolve, reject) {
      if (typeof expCanvas.toBlob === "function") {
        expCanvas.toBlob(function (blob) {
          if (!blob) {
            reject(new Error("PNG blob creation failed"));
            return;
          }
          resolve({ blob: blob, width: expW, height: expH });
        }, "image/png");
      } else {
        try {
          var dataUrl = expCanvas.toDataURL("image/png");
          var bin = atob(dataUrl.split(",")[1]);
          var arr = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          resolve({ blob: new Blob([arr], { type: "image/png" }), width: expW, height: expH });
        } catch (err) {
          reject(err);
        }
      }
    });
  }

  global.CutloEngine = {
    SAMPLES: SAMPLES,
    BACKDROPS: BACKDROPS,
    STICKER_COLORS: STICKER_COLORS,
    RATIOS: RATIOS,
    loadImage: loadImage,
    rasterizeToBuffer: rasterizeToBuffer,
    extractMaskBuffer: extractMaskBuffer,
    segmentUploadedPhoto: segmentUploadedPhoto,
    applyBrushStroke: applyBrushStroke,
    buildCutoutCanvas: buildCutoutCanvas,
    renderScene: renderScene,
    exportPngBlob: exportPngBlob,
  };
})(window);
