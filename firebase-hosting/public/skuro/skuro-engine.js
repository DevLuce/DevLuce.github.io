/* Skuro — 100% Browser-Local Photo Mosaic, Blur, Solid Bar & EXIF Inspector Engine
 * Zero network requests, zero server uploads, zero external dependencies.
 */
(function (global) {
  "use strict";

  var MAX_WORK_DIM = 1600;

  /**
   * Parses binary JPEG APP1/EXIF headers strictly in browser memory.
   * Detects real GPSInfo IFD, Camera Make/Model, DateTime, and Software tags.
   */
  function inspectExifBytes(arrayBuffer) {
    var report = {
      isJpeg: false,
      hasExif: false,
      hasGps: false,
      hasCamera: false,
      hasTimestamp: false,
      hasSoftware: false,
      tagCount: 0,
      tags: [],
    };
    if (!arrayBuffer || arrayBuffer.byteLength < 12) return report;
    var view = new DataView(arrayBuffer);
    if (view.getUint16(0, false) !== 0xffd8) return report;
    report.isJpeg = true;

    var len = view.byteLength;
    var offset = 2;
    while (offset + 4 < len) {
      if (view.getUint8(offset) !== 0xff) break;
      var marker = view.getUint8(offset + 1);
      offset += 2;
      if (marker === 0xd9 || marker === 0xda) break;
      if (marker >= 0xd0 && marker <= 0xd7) continue;
      if (offset + 2 > len) break;
      var segLen = view.getUint16(offset, false);
      if (segLen < 2 || offset + segLen > len) break;

      if (marker === 0xe1 && segLen >= 16) {
        // Check "Exif\0\0"
        if (
          view.getUint8(offset + 2) === 0x45 &&
          view.getUint8(offset + 3) === 0x78 &&
          view.getUint8(offset + 4) === 0x69 &&
          view.getUint8(offset + 5) === 0x66 &&
          view.getUint8(offset + 6) === 0x00 &&
          view.getUint8(offset + 7) === 0x00
        ) {
          var tiffStart = offset + 8;
          var byteOrder = view.getUint16(tiffStart, false);
          var little = byteOrder === 0x4949;
          if (little || byteOrder === 0x4d4d) {
            report.hasExif = true;
            var firstIfdOffset = view.getUint32(tiffStart + 4, little);
            scanIfd(view, tiffStart, tiffStart + firstIfdOffset, little, report, 0);
          }
          break;
        }
      }
      offset += segLen;
    }

    if (report.hasGps) report.tags.push("gps");
    if (report.hasCamera) report.tags.push("camera");
    if (report.hasTimestamp) report.tags.push("timestamp");
    if (report.hasSoftware) report.tags.push("software");
    return report;
  }

  function scanIfd(view, tiffStart, ifdPos, little, report, depth) {
    if (depth > 2) return;
    if (ifdPos < tiffStart || ifdPos + 2 > view.byteLength) return;
    var entries = view.getUint16(ifdPos, little);
    if (entries > 256) entries = 256;
    for (var i = 0; i < entries; i++) {
      var entryPos = ifdPos + 2 + i * 12;
      if (entryPos + 12 > view.byteLength) break;
      var tag = view.getUint16(entryPos, little);
      report.tagCount += 1;
      if (tag === 0x010f || tag === 0x0110) report.hasCamera = true;
      else if (tag === 0x0131) report.hasSoftware = true;
      else if (tag === 0x0132 || tag === 0x9003 || tag === 0x9004) report.hasTimestamp = true;
      else if (tag === 0x8825) {
        report.hasGps = true;
      } else if (tag === 0x8769) {
        var subOffset = view.getUint32(entryPos + 8, little);
        scanIfd(view, tiffStart, tiffStart + subOffset, little, report, depth + 1);
      }
    }
  }

  /**
   * Generates crisp built-in sample scenes directly on an HTML5 Canvas (0 network calls, 0 real PII).
   * Returns { canvas, width, height, regions: [{ x, y, w, h, kind }] }
   */
  function buildSampleScene(sceneId) {
    var width = 960;
    var height = 640;
    var canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext("2d");

    if (sceneId === "receipt") {
      return renderReceiptSample(canvas, ctx, width, height);
    }
    return renderStreetSample(canvas, ctx, width, height);
  }

  function renderStreetSample(canvas, ctx, w, h) {
    // Sky gradient
    var sky = ctx.createLinearGradient(0, 0, 0, h * 0.56);
    sky.addColorStop(0, "#1C3552");
    sky.addColorStop(0.65, "#4E7EA6");
    sky.addColorStop(1, "#BDD4E4");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h * 0.56);

    // Distant urban architecture blocks
    var buildings = [
      [0, 120, 145, 250, "#293A4C"],
      [135, 76, 175, 294, "#33485E"],
      [300, 140, 160, 230, "#2C3F52"],
      [455, 90, 210, 280, "#3A5066"],
      [660, 132, 150, 238, "#2A3D4F"],
      [805, 84, 155, 286, "#344A60"],
    ];
    for (var b = 0; b < buildings.length; b++) {
      var bld = buildings[b];
      ctx.fillStyle = bld[4];
      ctx.fillRect(bld[0], bld[1], bld[2], bld[3]);
      ctx.fillStyle = "rgba(218, 236, 250, 0.22)";
      for (var wy = bld[1] + 22; wy < 330; wy += 32) {
        for (var wx = bld[0] + 18; wx < bld[0] + bld[2] - 20; wx += 28) {
          ctx.fillRect(wx, wy, 14, 18);
        }
      }
    }

    // Cafe awning on left
    ctx.fillStyle = "#1E2936";
    ctx.fillRect(0, 286, 290, 124);
    for (var s = 0; s < 10; s++) {
      ctx.fillStyle = s % 2 === 0 ? "#D96B43" : "#F3EDE2";
      ctx.fillRect(s * 29, 272, 29, 26);
    }
    ctx.fillStyle = "#F4EFE6";
    ctx.font = "700 18px sans-serif";
    ctx.fillText("CORNER COFFEE · 08:30", 24, 330);

    // Sidewalk & asphalt road
    ctx.fillStyle = "#B8BFC7";
    ctx.fillRect(0, 360, w, 92);
    ctx.fillStyle = "#313842";
    ctx.fillRect(0, 446, w, h - 446);
    ctx.fillStyle = "#E4C768";
    for (var dash = 28; dash < w; dash += 116) {
      ctx.fillRect(dash, 594, 62, 7);
    }

    // Parked silver sedan on right
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.34)";
    ctx.beginPath();
    ctx.ellipse(692, 540, 198, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sedan cabin & hood
    ctx.fillStyle = "#B8C4D0";
    roundRectPath(ctx, 512, 392, 360, 134, 24);
    ctx.fill();
    ctx.fillStyle = "#DCE4EC";
    roundRectPath(ctx, 558, 326, 268, 78, 22);
    ctx.fill();
    // Windshield
    ctx.fillStyle = "#26384B";
    roundRectPath(ctx, 578, 338, 228, 52, 12);
    ctx.fill();
    // Headlights
    ctx.fillStyle = "#FFF7DF";
    roundRectPath(ctx, 526, 434, 56, 22, 8);
    ctx.fill();
    roundRectPath(ctx, 802, 434, 56, 22, 8);
    ctx.fill();
    // Grille
    ctx.fillStyle = "#1E252E";
    roundRectPath(ctx, 608, 438, 168, 34, 8);
    ctx.fill();
    // Tires
    ctx.fillStyle = "#14181E";
    roundRectPath(ctx, 528, 504, 58, 42, 10);
    ctx.fill();
    roundRectPath(ctx, 798, 504, 58, 42, 10);
    ctx.fill();

    // High-contrast dummy license plate
    ctx.fillStyle = "#F8FAFC";
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 3;
    roundRectPath(ctx, 616, 478, 152, 36, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#1D4ED8";
    ctx.fillRect(618, 480, 16, 32);
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 22px monospace";
    ctx.textAlign = "center";
    ctx.fillText("DEV 4092", 700, 504);
    ctx.restore();

    // Stylized synthetic portraits (3 faces — 0 real people)
    drawPortrait(ctx, 182, 268, 1.04, "#3B5978", "#EBB899", "#241D1B");
    drawPortrait(ctx, 356, 280, 0.98, "#2F6658", "#F1C7AB", "#3E291E");
    drawPortrait(ctx, 482, 314, 0.66, "#5C4768", "#E8B796", "#1F1F24");

    var regions = [
      { id: "s1-f1", x: 128, y: 170, w: 108, h: 124, kind: "face" },
      { id: "s1-f2", x: 304, y: 186, w: 104, h: 120, kind: "face" },
      { id: "s1-f3", x: 446, y: 248, w: 72, h: 84, kind: "face" },
      { id: "s1-p1", x: 608, y: 472, w: 168, h: 48, kind: "plate" },
    ];
    return { canvas: canvas, width: w, height: h, regions: regions };
  }

  function drawPortrait(ctx, cx, shoulderY, scale, coatColor, skinColor, hairColor) {
    ctx.save();
    ctx.translate(cx, shoulderY);
    ctx.scale(scale, scale);

    // Coat / torso
    ctx.fillStyle = coatColor;
    ctx.beginPath();
    ctx.moveTo(-64, 240);
    ctx.quadraticCurveTo(-60, 44, -30, 32);
    ctx.lineTo(30, 32);
    ctx.quadraticCurveTo(60, 44, 64, 240);
    ctx.closePath();
    ctx.fill();

    // Collar
    ctx.fillStyle = "#F4F6F8";
    ctx.beginPath();
    ctx.moveTo(-18, 30);
    ctx.lineTo(0, 62);
    ctx.lineTo(18, 30);
    ctx.closePath();
    ctx.fill();

    // Neck
    ctx.fillStyle = skinColor;
    ctx.fillRect(-13, 12, 26, 28);

    // Head
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.ellipse(0, -34, 39, 48, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hair cap
    ctx.fillStyle = hairColor;
    ctx.beginPath();
    ctx.arc(0, -44, 41, Math.PI * 1.04, Math.PI * 1.96);
    ctx.quadraticCurveTo(42, -52, 36, -24);
    ctx.quadraticCurveTo(18, -60, -14, -56);
    ctx.quadraticCurveTo(-36, -54, -38, -22);
    ctx.closePath();
    ctx.fill();

    // Facial features
    ctx.fillStyle = "#1E2228";
    ctx.beginPath();
    ctx.arc(-14, -36, 3.6, 0, Math.PI * 2);
    ctx.arc(14, -36, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#8C5843";
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, -18, 12, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    ctx.restore();
  }

  function renderReceiptSample(canvas, ctx, w, h) {
    // Warm wooden desk background
    var desk = ctx.createLinearGradient(0, 0, w, h);
    desk.addColorStop(0, "#4B3B2E");
    desk.addColorStop(0.5, "#5E4A3A");
    desk.addColorStop(1, "#3F3126");
    ctx.fillStyle = desk;
    ctx.fillRect(0, 0, w, h);

    // Subtle wood grain lines
    ctx.strokeStyle = "rgba(255, 240, 220, 0.06)";
    ctx.lineWidth = 2;
    for (var y = 18; y < h; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + 6);
      ctx.stroke();
    }

    // Cardboard parcel box
    ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
    roundRectPath(ctx, 118, 66, 738, 524, 18);
    ctx.fill();

    ctx.fillStyle = "#C9A574";
    roundRectPath(ctx, 108, 54, 738, 524, 16);
    ctx.fill();

    // Packing tape stripe
    ctx.fillStyle = "rgba(255, 244, 214, 0.25)";
    ctx.fillRect(108, 290, 738, 44);

    // White shipping label
    ctx.fillStyle = "#F8FAFC";
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 2;
    roundRectPath(ctx, 174, 96, 606, 442, 10);
    ctx.fill();
    ctx.stroke();

    // Label header
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(174, 96, 606, 62);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 24px sans-serif";
    ctx.fillText("EXPRESS PARCEL · SAMPLE LABEL", 204, 136);

    // Barcode block
    ctx.fillStyle = "#0F172A";
    for (var bx = 204; bx < 520; bx += 10) {
      ctx.fillRect(bx, 178, bx % 20 === 0 ? 5 : 2, 46);
    }
    ctx.font = "600 15px monospace";
    ctx.fillStyle = "#475569";
    ctx.fillText("TRACKING: DEMO-9021-4408", 204, 244);

    // Divider
    ctx.strokeStyle = "#CBD5E1";
    ctx.beginPath();
    ctx.moveTo(204, 266);
    ctx.lineTo(750, 266);
    ctx.stroke();

    // Dummy sensitive rows (RFC-2606 / synthetic non-real values)
    ctx.fillStyle = "#64748B";
    ctx.font = "700 14px sans-serif";
    ctx.fillText("RECIPIENT & PHONE", 204, 298);
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 24px monospace";
    ctx.fillText("010-0000-1234", 204, 330);

    ctx.fillStyle = "#64748B";
    ctx.font = "700 14px sans-serif";
    ctx.fillText("CONTACT EMAIL", 204, 372);
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 22px monospace";
    ctx.fillText("sample@example.invalid", 204, 404);

    ctx.fillStyle = "#64748B";
    ctx.font = "700 14px sans-serif";
    ctx.fillText("DELIVERY ADDRESS", 204, 446);
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 21px sans-serif";
    ctx.fillText("123 Sample St, Apt 402 (94000)", 204, 476);

    ctx.fillStyle = "#64748B";
    ctx.font = "700 14px sans-serif";
    ctx.fillText("RECEIPT CARD REF", 516, 298);
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 20px monospace";
    ctx.fillText("4532 0000 0000", 516, 330);

    var regions = [
      { id: "s2-t1", x: 196, y: 304, w: 224, h: 38, kind: "text" },
      { id: "s2-t2", x: 508, y: 304, w: 214, h: 38, kind: "text" },
      { id: "s2-t3", x: 196, y: 378, w: 332, h: 38, kind: "text" },
      { id: "s2-t4", x: 196, y: 450, w: 368, h: 40, kind: "text" },
    ];
    return { canvas: canvas, width: w, height: h, regions: regions };
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  /**
   * Scales an uploaded Image to safe browser working dimensions (<= 1600px max edge)
   * onto a fresh canvas, stripping any EXIF orientation/metadata in the process.
   */
  function imageToSourceCanvas(img) {
    var srcW = img.naturalWidth || img.width || 960;
    var srcH = img.naturalHeight || img.height || 640;
    var scale = 1;
    if (srcW > MAX_WORK_DIM || srcH > MAX_WORK_DIM) {
      scale = MAX_WORK_DIM / Math.max(srcW, srcH);
    }
    var w = Math.max(1, Math.round(srcW * scale));
    var h = Math.max(1, Math.round(srcH * scale));
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    var ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    return { canvas: c, width: w, height: h };
  }

  /**
   * Builds a pixel-mosaic version of sourceCanvas at the requested block size.
   */
  function buildMosaicLayer(sourceCanvas, blockSize) {
    var w = sourceCanvas.width;
    var h = sourceCanvas.height;
    var bs = Math.max(6, Math.min(48, Math.round(blockSize)));
    var smallW = Math.max(2, Math.round(w / bs));
    var smallH = Math.max(2, Math.round(h / bs));

    var tiny = document.createElement("canvas");
    tiny.width = smallW;
    tiny.height = smallH;
    var tctx = tiny.getContext("2d");
    tctx.imageSmoothingEnabled = true;
    tctx.drawImage(sourceCanvas, 0, 0, smallW, smallH);

    var out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    var octx = out.getContext("2d");
    octx.imageSmoothingEnabled = false;
    octx.drawImage(tiny, 0, 0, smallW, smallH, 0, 0, w, h);
    return out;
  }

  /**
   * Builds a Gaussian-blurred version of sourceCanvas using Canvas blur filter
   * plus smooth multi-pass downscale fallback so every browser renders real blur.
   */
  function buildBlurLayer(sourceCanvas, blurRadius) {
    var w = sourceCanvas.width;
    var h = sourceCanvas.height;
    var rad = Math.max(4, Math.min(34, Math.round(blurRadius)));
    var out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    var octx = out.getContext("2d");

    if (typeof octx.filter === "string") {
      octx.save();
      octx.filter = "blur(" + rad + "px)";
      // Draw slightly expanded to avoid dark edges from blur kernel
      octx.drawImage(sourceCanvas, -rad, -rad, w + rad * 2, h + rad * 2);
      octx.restore();
      return out;
    }

    // Fallback smooth downscale/upscale
    var factor = Math.max(4, Math.round(rad * 0.9));
    var sw = Math.max(2, Math.round(w / factor));
    var sh = Math.max(2, Math.round(h / factor));
    var tmp = document.createElement("canvas");
    tmp.width = sw;
    tmp.height = sh;
    var tctx = tmp.getContext("2d");
    tctx.imageSmoothingEnabled = true;
    tctx.drawImage(sourceCanvas, 0, 0, sw, sh);
    octx.imageSmoothingEnabled = true;
    octx.drawImage(tmp, 0, 0, sw, sh, 0, 0, w, h);
    return out;
  }

  /**
   * Renders the full composite onto targetCanvas:
   *  - source image
   *  - all committed mask operations (mosaic / blur / solid) unless compareOriginal is true
   *  - optional live drag preview & sample region optical brackets (omitted on export!)
   */
  function renderComposite(targetCanvas, state, options) {
    var opts = options || {};
    var forExport = Boolean(opts.forExport);
    var showOriginal = Boolean(opts.compareOriginal) && !forExport;
    var src = state.sourceCanvas;
    if (!src) return;

    if (targetCanvas.width !== src.width || targetCanvas.height !== src.height) {
      targetCanvas.width = src.width;
      targetCanvas.height = src.height;
    }
    var ctx = targetCanvas.getContext("2d");
    ctx.clearRect(0, 0, src.width, src.height);
    ctx.drawImage(src, 0, 0);

    var ops = state.ops || [];
    if (!showOriginal && (ops.length > 0 || state.draftOp)) {
      var cache = Object.create(null);
      var allOps = state.draftOp ? ops.concat([state.draftOp]) : ops;

      for (var i = 0; i < allOps.length; i++) {
        var op = allOps[i];
        applyMaskOp(ctx, src, op, cache);
      }
    }

    if (!forExport && !showOriginal) {
      // Draw subtle optical reticles for sample guide regions
      var guides = state.sampleRegions || [];
      for (var g = 0; g < guides.length; g++) {
        var r = guides[g];
        var isMasked = isRegionCovered(r, ops);
        drawOpticalBrackets(
          ctx,
          r.x,
          r.y,
          r.w,
          r.h,
          r.kind === "text" ? "#F5B73B" : "#2EE6A6",
          isMasked
        );
      }

      // Draw live drag preview outline
      if (state.draftOp && state.draftOp.shape === "rect") {
        var d = state.draftOp;
        drawOpticalBrackets(ctx, d.x, d.y, d.w, d.h, "#2EE6A6", false);
      }
    }
  }

  function isRegionCovered(region, ops) {
    for (var i = 0; i < ops.length; i++) {
      if (ops[i].regionId && ops[i].regionId === region.id) return true;
    }
    return false;
  }

  function applyMaskOp(ctx, src, op, cache) {
    if (!op) return;
    ctx.save();

    if (op.shape === "rect") {
      var rx = Math.round(Math.min(op.x, op.x + op.w));
      var ry = Math.round(Math.min(op.y, op.y + op.h));
      var rw = Math.round(Math.abs(op.w));
      var rh = Math.round(Math.abs(op.h));
      if (rw < 4 || rh < 4) {
        ctx.restore();
        return;
      }
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();
      fillClippedMode(ctx, src, op.mode, op.strength, rx, ry, rw, rh, cache);
    } else if (op.shape === "brush" && op.points && op.points.length > 0) {
      var radius = Math.max(10, Math.round(op.brushRadius || 28));
      var maskCanvas = document.createElement("canvas");
      maskCanvas.width = src.width;
      maskCanvas.height = src.height;
      var mctx = maskCanvas.getContext("2d");

      var effectLayer = getEffectLayer(src, op.mode, op.strength, cache);
      mctx.lineCap = "round";
      mctx.lineJoin = "round";
      mctx.lineWidth = radius * 2;
      mctx.strokeStyle = "#FFFFFF";
      mctx.fillStyle = "#FFFFFF";
      mctx.beginPath();
      if (op.points.length === 1) {
        mctx.arc(op.points[0].x, op.points[0].y, radius, 0, Math.PI * 2);
        mctx.fill();
      } else {
        mctx.moveTo(op.points[0].x, op.points[0].y);
        for (var p = 1; p < op.points.length; p++) {
          mctx.lineTo(op.points[p].x, op.points[p].y);
        }
        mctx.stroke();
      }

      mctx.globalCompositeOperation = "source-in";
      if (op.mode === "solid") {
        mctx.fillStyle = "#0E1114";
        mctx.fillRect(0, 0, src.width, src.height);
      } else {
        mctx.drawImage(effectLayer, 0, 0);
      }
      ctx.drawImage(maskCanvas, 0, 0);
    }

    ctx.restore();
  }

  function getEffectLayer(src, mode, strength, cache) {
    if (mode === "solid") return null;
    var s = Math.max(10, Math.min(100, Number(strength) || 65));
    var key = mode + ":" + s;
    if (cache[key]) return cache[key];
    if (mode === "blur") {
      var blurRad = Math.round(6 + (s / 100) * 24);
      cache[key] = buildBlurLayer(src, blurRad);
    } else {
      var blockSize = Math.round(8 + (s / 100) * 32);
      cache[key] = buildMosaicLayer(src, blockSize);
    }
    return cache[key];
  }

  function fillClippedMode(ctx, src, mode, strength, rx, ry, rw, rh, cache) {
    if (mode === "solid") {
      ctx.fillStyle = "#0E1114";
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeStyle = "rgba(46, 230, 166, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rx + 1, ry + 1, Math.max(0, rw - 2), Math.max(0, rh - 2));
      return;
    }
    var layer = getEffectLayer(src, mode, strength, cache);
    if (layer) {
      ctx.drawImage(layer, rx, ry, rw, rh, rx, ry, rw, rh);
    }
  }

  function drawOpticalBrackets(ctx, x, y, w, h, color, active) {
    var bx = Math.min(x, x + w);
    var by = Math.min(y, y + h);
    var bw = Math.abs(w);
    var bh = Math.abs(h);
    var arm = Math.max(10, Math.min(18, Math.min(bw, bh) * 0.28));

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = active ? 2.6 : 2;
    if (!active) {
      ctx.setLineDash([5, 4]);
      ctx.globalAlpha = 0.85;
    }

    // Four optical corners [ ]
    ctx.beginPath();
    ctx.moveTo(bx, by + arm);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx + arm, by);

    ctx.moveTo(bx + bw - arm, by);
    ctx.lineTo(bx + bw, by);
    ctx.lineTo(bx + bw, by + arm);

    ctx.moveTo(bx + bw, by + bh - arm);
    ctx.lineTo(bx + bw, by + bh);
    ctx.lineTo(bx + bw - arm, by + bh);

    ctx.moveTo(bx + arm, by + bh);
    ctx.lineTo(bx, by + bh);
    ctx.lineTo(bx, by + bh - arm);
    ctx.stroke();
    ctx.restore();
  }

  /**
   * Produces a brand-new Canvas with ONLY rendered pixels (zero EXIF, zero GPS, zero XMP)
   * and triggers a local PNG or JPEG download.
   */
  function exportCleanImage(state, format, onDone) {
    var src = state.sourceCanvas;
    if (!src) return;
    var out = document.createElement("canvas");
    out.width = src.width;
    out.height = src.height;
    renderComposite(out, state, { forExport: true });

    var isJpeg = format === "jpeg";
    var mime = isJpeg ? "image/jpeg" : "image/png";
    var ext = isJpeg ? "jpg" : "png";
    var quality = isJpeg ? 0.94 : undefined;
    var filename = "skuro-clean-" + Date.now() + "." + ext;

    function finishWithUrl(url, byteSize) {
      var a = document.createElement("a");
      a.setAttribute("href", url);
      a.setAttribute("download", filename);
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (url.indexOf("blob:") === 0) {
        window.setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 4000);
      }
      if (typeof onDone === "function") {
        onDone({
          filename: filename,
          format: ext.toUpperCase(),
          width: out.width,
          height: out.height,
          bytes: byteSize || 0,
        });
      }
    }

    if (typeof out.toBlob === "function") {
      out.toBlob(
        function (blob) {
          if (!blob) {
            finishWithUrl(out.toDataURL(mime, quality), 0);
            return;
          }
          finishWithUrl(URL.createObjectURL(blob), blob.size);
        },
        mime,
        quality
      );
    } else {
      finishWithUrl(out.toDataURL(mime, quality), 0);
    }
  }

  global.SkuroEngine = {
    inspectExifBytes: inspectExifBytes,
    buildSampleScene: buildSampleScene,
    imageToSourceCanvas: imageToSourceCanvas,
    renderComposite: renderComposite,
    exportCleanImage: exportCleanImage,
  };
})(window);
