/**
 * TwinSpool — 100% Client-Side HTML5 Canvas 35mm Film & Half-Frame Diptych Engine
 * Zero server uploads, zero network calls, zero watermarks on user photos.
 * Color science, 7-segment quartz stamp geometry, and 1080x1920 35mm diptych layout
 * ported directly from the TwinSpool mobile engine.
 */
(function (global) {
  "use strict";

  var STOCK_IDS = [
    "daylight_200",
    "night_800t",
    "mono_400",
    "velvet_100",
    "amber_400",
    "ccd_04"
  ];

  var STOCKS = {
    daylight_200: {
      id: "daylight_200",
      name: "DAYLIGHT 200",
      shortLabel: "DAY 200",
      edgeCode: "TWINSPOOL 200",
      iso: 200,
      accentHex: "#E5B44D",
      bandHex: "#B87A1E",
      params: {
        baseExposureOffset: 0.04,
        halationThreshold: 0.85,
        halationRadius: 10,
        halationIntensity: 0.14,
        halationColor: [1.0, 0.56, 0.24],
        grainAmount: 0.22,
        isMonochrome: false,
        vignetteAmount: 0.14,
        lightLeakAmount: 0.0,
        defaultDateStamp: false
      }
    },
    night_800t: {
      id: "night_800t",
      name: "NIGHT 800T",
      shortLabel: "800T",
      edgeCode: "TWINSPOOL 800T",
      iso: 800,
      accentHex: "#FF4F38",
      bandHex: "#184A5C",
      params: {
        baseExposureOffset: 0.02,
        halationThreshold: 0.80,
        halationRadius: 11,
        halationIntensity: 1.35,
        halationColor: [1.0, 61 / 255, 31 / 255],
        grainAmount: 0.38,
        isMonochrome: false,
        vignetteAmount: 0.22,
        lightLeakAmount: 0.0,
        defaultDateStamp: false
      }
    },
    mono_400: {
      id: "mono_400",
      name: "MONO 400",
      shortLabel: "MONO 400",
      edgeCode: "TWINSPOOL 400",
      iso: 400,
      accentHex: "#D6D4CE",
      bandHex: "#2B2E34",
      params: {
        baseExposureOffset: 0.0,
        halationThreshold: 0.88,
        halationRadius: 9,
        halationIntensity: 0.08,
        halationColor: [1.0, 1.0, 1.0],
        grainAmount: 0.36,
        isMonochrome: true,
        vignetteAmount: 0.2,
        lightLeakAmount: 0.0,
        defaultDateStamp: false
      }
    },
    velvet_100: {
      id: "velvet_100",
      name: "VELVET 100",
      shortLabel: "VELVET 100",
      edgeCode: "TWINSPOOL 100",
      iso: 100,
      accentHex: "#2EB872",
      bandHex: "#164E40",
      params: {
        baseExposureOffset: 0.06,
        halationThreshold: 0.86,
        halationRadius: 8,
        halationIntensity: 0.1,
        halationColor: [0.92, 1.0, 0.96],
        grainAmount: 0.15,
        isMonochrome: false,
        vignetteAmount: 0.12,
        lightLeakAmount: 0.0,
        defaultDateStamp: false
      }
    },
    amber_400: {
      id: "amber_400",
      name: "AMBER 400",
      shortLabel: "AMBER 400",
      edgeCode: "TWINSPOOL 400",
      iso: 400,
      accentHex: "#F08C3A",
      bandHex: "#6E3219",
      params: {
        baseExposureOffset: 0.05,
        halationThreshold: 0.78,
        halationRadius: 15,
        halationIntensity: 0.36,
        halationColor: [1.0, 0.56, 0.18],
        grainAmount: 0.28,
        isMonochrome: false,
        vignetteAmount: 0.18,
        lightLeakAmount: 0.24,
        defaultDateStamp: false
      }
    },
    ccd_04: {
      id: "ccd_04",
      name: "CCD '04",
      shortLabel: "CCD '04",
      edgeCode: "TWINSPOOL CCD04",
      iso: 100,
      accentHex: "#7DD3FC",
      bandHex: "#2C3A47",
      params: {
        baseExposureOffset: 0.03,
        halationThreshold: 0.76,
        halationRadius: 12,
        halationIntensity: 1.05,
        halationColor: [0.84, 0.96, 1.0],
        grainAmount: 0.18,
        isMonochrome: false,
        vignetteAmount: 0.12,
        lightLeakAmount: 0.0,
        defaultDateStamp: true
      }
    }
  };

  function clamp01(v) {
    return v <= 0 ? 0 : v >= 1 ? 1 : v;
  }

  function smoothstep(edge0, edge1, x) {
    var t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function filmicToneCurve(x, contrast, toeLift, shoulderSoftness, pivot) {
    var v = clamp01(x);
    var curved;
    if (v <= pivot) {
      var u = v / Math.max(0.001, pivot);
      curved = pivot * Math.pow(u, contrast);
    } else {
      var u2 = (1 - v) / Math.max(0.001, 1 - pivot);
      curved = 1 - (1 - pivot) * Math.pow(u2, contrast);
    }
    if (shoulderSoftness > 0 && curved > 0.7) {
      var excess = (curved - 0.7) / 0.3;
      var k = 1 + shoulderSoftness * 1.4;
      var compressed = 1 - Math.exp(-excess * k);
      var maxCompressed = 1 - Math.exp(-k);
      curved = 0.7 + 0.3 * (compressed / maxCompressed);
    }
    return clamp01(toeLift + curved * (1 - toeLift));
  }

  function rgbToHsv(r, g, b) {
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var d = max - min;
    var h = 0;
    if (d > 1e-6) {
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    var s = max > 1e-6 ? d / max : 0;
    return [h, s, max];
  }

  function hsvToRgb(h, s, v) {
    var hue = ((h % 360) + 360) % 360;
    var c = v * clamp01(s);
    var x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
    var m = v - c;
    var r = 0, g = 0, b = 0;
    if (hue < 60) { r = c; g = x; }
    else if (hue < 120) { r = x; g = c; }
    else if (hue < 180) { g = c; b = x; }
    else if (hue < 240) { g = x; b = c; }
    else if (hue < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return [clamp01(r + m), clamp01(g + m), clamp01(b + m)];
  }

  function hueWeight(hue, targetHue, sigma) {
    var diff = Math.abs(hue - targetHue) % 360;
    if (diff > 180) diff = 360 - diff;
    return Math.exp(-(diff * diff) / (2 * sigma * sigma));
  }

  function applyColorMatrix(r, g, b, m) {
    return [
      clamp01(m[0] * r + m[1] * g + m[2] * b),
      clamp01(m[3] * r + m[4] * g + m[5] * b),
      clamp01(m[6] * r + m[7] * g + m[8] * b)
    ];
  }

  function applySplitTone(r, g, b, shadowTint, midTint, highlightTint) {
    var luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    var wShadow = Math.pow(1 - luma, 2.2);
    var wMid = 4 * luma * (1 - luma);
    var wHigh = Math.pow(luma, 2.0);
    return [
      clamp01(r + shadowTint[0] * wShadow + midTint[0] * wMid + highlightTint[0] * wHigh),
      clamp01(g + shadowTint[1] * wShadow + midTint[1] * wMid + highlightTint[1] * wHigh),
      clamp01(b + shadowTint[2] * wShadow + midTint[2] * wMid + highlightTint[2] * wHigh)
    ];
  }

  function evaluateStockColor(stockId, inR, inG, inB) {
    var r0 = clamp01(inR);
    var g0 = clamp01(inG);
    var b0 = clamp01(inB);
    var c, hsv, h, s, v, hOut, sOut, vOut, r, g, b;

    if (stockId === "daylight_200") {
      c = applyColorMatrix(r0, g0, b0, [1.035, -0.02, -0.01, 0.015, 0.995, -0.005, -0.012, 0.028, 0.962]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var skinW = hueWeight(h, 28, 16) * smoothstep(0.08, 0.35, s) * smoothstep(0.18, 0.55, v);
      var greenW = hueWeight(h, 115, 34) * smoothstep(0.12, 0.4, s);
      var blueW = hueWeight(h, 215, 32) * smoothstep(0.12, 0.4, s);
      hOut = h + (26 - h) * 0.14 * skinW - 7 * greenW - 6 * blueW;
      sOut = s * (1 + 0.09 * (1 - skinW * 0.85) + 0.06 * blueW - 0.05 * skinW);
      vOut = v * (1 + 0.025 * skinW);
      c = hsvToRgb(hOut, clamp01(sOut), clamp01(vOut));
      r = filmicToneCurve(c[0], 1.07, 0.026, 0.72, 0.48);
      g = filmicToneCurve(c[1], 1.08, 0.022, 0.78, 0.48);
      b = filmicToneCurve(c[2], 1.09, 0.028, 0.86, 0.49);
      return applySplitTone(r, g, b, [0.012, 0.004, -0.004], [0.024, 0.012, -0.022], [0.016, 0.008, -0.024]);
    }

    if (stockId === "night_800t") {
      c = applyColorMatrix(r0, g0, b0, [0.955, 0.02, -0.02, -0.015, 1.025, 0.02, -0.03, 0.055, 1.05]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var warmLightW = (hueWeight(h, 25, 28) + hueWeight(h, 355, 22)) * smoothstep(0.15, 0.5, s);
      var cyanBlueW = hueWeight(h, 205, 42) * smoothstep(0.1, 0.4, s);
      hOut = h - 5 * warmLightW - 10 * cyanBlueW * (h > 195 ? 1 : -0.3);
      sOut = s * (1 + 0.14 * cyanBlueW + 0.22 * warmLightW - 0.06 * (1 - warmLightW - cyanBlueW));
      c = hsvToRgb(hOut, clamp01(sOut), v);
      r = filmicToneCurve(c[0], 1.24, 0.014, 0.52, 0.46);
      g = filmicToneCurve(c[1], 1.19, 0.026, 0.58, 0.46);
      b = filmicToneCurve(c[2], 1.14, 0.044, 0.62, 0.47);
      return applySplitTone(r, g, b, [-0.045, 0.014, 0.062], [-0.022, 0.008, 0.032], [0.022, -0.004, -0.024]);
    }

    if (stockId === "mono_400") {
      var panLuma = clamp01(0.32 * r0 + 0.57 * g0 + 0.11 * b0);
      var silver = filmicToneCurve(panLuma, 1.34, 0.008, 0.65, 0.47);
      var midLift = (silver - 0.5) * 0.045 * (4 * silver * (1 - silver));
      var y = clamp01(silver + midLift);
      return [y, y, y];
    }

    if (stockId === "velvet_100") {
      c = applyColorMatrix(r0, g0, b0, [0.985, 0.015, -0.005, -0.01, 1.035, 0.01, -0.01, 0.035, 1.02]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var vSkinW = hueWeight(h, 24, 22) * smoothstep(0.05, 0.32, s) * smoothstep(0.18, 0.55, v);
      var vGreenW = hueWeight(h, 122, 42) * smoothstep(0.08, 0.35, s);
      var vBlueW = hueWeight(h, 218, 40) * smoothstep(0.08, 0.35, s);
      hOut = h + (28 - h) * 0.16 * vSkinW + 22 * vGreenW - 18 * vBlueW;
      sOut = clamp01(s * (0.96 + 0.12 * vGreenW - 0.06 * vBlueW - 0.14 * vSkinW));
      vOut = clamp01(v * (1 + 0.045 * vSkinW + 0.045 * vBlueW + 0.02 * vGreenW));
      c = hsvToRgb(hOut, sOut, vOut);
      r = filmicToneCurve(c[0], 1.05, 0.028, 0.82, 0.48);
      g = filmicToneCurve(c[1], 1.04, 0.044, 0.84, 0.48);
      b = filmicToneCurve(c[2], 1.04, 0.042, 0.84, 0.48);
      return applySplitTone(r, g, b, [-0.016, 0.018, 0.02], [-0.008, 0.012, 0.012], [0.004, 0.008, 0.008]);
    }

    if (stockId === "amber_400") {
      c = applyColorMatrix(r0, g0, b0, [1.08, 0.025, -0.03, 0.02, 0.985, -0.025, -0.025, 0.02, 0.87]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var aGreenW = hueWeight(h, 118, 36) * smoothstep(0.1, 0.35, s);
      var aBlueW = hueWeight(h, 218, 38) * smoothstep(0.1, 0.35, s);
      var aWarmW = hueWeight(h, 34, 34) * smoothstep(0.1, 0.35, s);
      hOut = h - 14 * aGreenW - 12 * aBlueW;
      sOut = clamp01(s * (1 + 0.18 * aWarmW - 0.16 * aBlueW - 0.06 * aGreenW));
      c = hsvToRgb(hOut, sOut, v);
      r = filmicToneCurve(c[0], 1.06, 0.062, 0.82, 0.45);
      g = filmicToneCurve(c[1], 1.09, 0.038, 0.86, 0.47);
      b = filmicToneCurve(c[2], 1.12, 0.024, 0.92, 0.5);
      return applySplitTone(r, g, b, [0.048, 0.018, 0.032], [0.058, 0.018, -0.018], [0.036, 0.014, -0.045]);
    }

    // ccd_04
    c = applyColorMatrix(r0, g0, b0, [1.03, -0.045, 0.01, -0.02, 1.055, -0.01, -0.01, 0.035, 1.065]);
    hsv = rgbToHsv(c[0], c[1], c[2]);
    h = hsv[0]; s = hsv[1]; v = hsv[2];
    var cBlueW = hueWeight(h, 200, 42) * smoothstep(0.08, 0.35, s);
    var cRedW = hueWeight(h, 20, 35) * smoothstep(0.12, 0.4, s);
    hOut = h - 8 * cBlueW;
    sOut = clamp01(s * (1 + 0.19 + 0.12 * cBlueW + 0.1 * cRedW));
    vOut = clamp01(v * (1 + 0.04 * smoothstep(0.65, 0.95, v)));
    c = hsvToRgb(hOut, sOut, vOut);
    r = filmicToneCurve(c[0], 1.18, 0.014, 0.22, 0.48);
    g = filmicToneCurve(c[1], 1.16, 0.024, 0.24, 0.48);
    b = filmicToneCurve(c[2], 1.14, 0.036, 0.2, 0.48);
    return applySplitTone(r, g, b, [-0.028, 0.016, 0.048], [-0.008, 0.01, 0.018], [0.01, 0.018, 0.028]);
  }

  // Fast 25^3 3D LUT cache (15,625 points, builds in ~4ms per stock)
  var LUT_N = 25;
  var LUT_CACHE = Object.create(null);

  function getStockLut(stockId) {
    if (LUT_CACHE[stockId]) return LUT_CACHE[stockId];
    var n = LUT_N;
    var maxIdx = n - 1;
    var table = new Float32Array(n * n * n * 3);
    var ptr = 0;
    for (var bi = 0; bi < n; bi++) {
      var bn = bi / maxIdx;
      for (var gi = 0; gi < n; gi++) {
        var gn = gi / maxIdx;
        for (var ri = 0; ri < n; ri++) {
          var rn = ri / maxIdx;
          var out = evaluateStockColor(stockId, rn, gn, bn);
          table[ptr++] = out[0];
          table[ptr++] = out[1];
          table[ptr++] = out[2];
        }
      }
    }
    LUT_CACHE[stockId] = table;
    return table;
  }

  // 7-Segment Quartz Date Stamp Geometry (matches src/engine/quartzStamp.ts)
  var DIGIT_SEGMENTS = {
    "0": ["a", "b", "c", "d", "e", "f"],
    "1": ["b", "c"],
    "2": ["a", "b", "g", "e", "d"],
    "3": ["a", "b", "g", "c", "d"],
    "4": ["f", "g", "b", "c"],
    "5": ["a", "f", "g", "c", "d"],
    "6": ["a", "f", "e", "d", "c", "g"],
    "7": ["a", "b", "c"],
    "8": ["a", "b", "c", "d", "e", "f", "g"],
    "9": ["a", "b", "c", "d", "f", "g"],
    "'": ["apos"],
    " ": []
  };

  function pad2(num) {
    var s = String(Math.abs(Math.trunc(num)) % 100);
    return s.length < 2 ? "0" + s : s;
  }

  function formatQuartzDate(dateIso, format) {
    var parts = String(dateIso || "").split("-");
    var d = parts.length === 3
      ? new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
      : new Date();
    if (isNaN(d.getTime())) d = new Date(2026, 11, 4);
    var yy = pad2(d.getFullYear());
    var mm = pad2(d.getMonth() + 1);
    var dd = pad2(d.getDate());
    if (format === "mm_dd_yy") return mm + " " + dd + " '" + yy;
    if (format === "dd_mm_yy") return dd + " " + mm + " '" + yy;
    return "'" + yy + " " + mm + " " + dd;
  }

  function layoutQuartzSegments(text, imageWidth, imageHeight) {
    var shortSide = Math.min(imageWidth, imageHeight);
    var digitH = Math.max(12, Math.round(shortSide * 0.035));
    var digitW = Math.round(digitH * 0.56);
    var thick = Math.max(2, Math.round(digitH * 0.145));
    var gap = Math.max(1, Math.round(thick * 0.45));
    var charSpacing = Math.round(digitW * 0.34);
    var spaceAdvance = Math.round(digitW * 0.56);
    var aposAdvance = Math.round(digitW * 0.32);

    var advances = [];
    var totalW = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      var adv = ch === " " ? spaceAdvance : ch === "'" ? aposAdvance : digitW;
      advances.push(adv);
      totalW += adv + (i < text.length - 1 ? charSpacing : 0);
    }

    var marginRight = Math.round(imageWidth * 0.048);
    var marginBottom = Math.round(imageHeight * 0.045);
    var originX = Math.max(4, imageWidth - marginRight - totalW);
    var originY = Math.max(4, imageHeight - marginBottom - digitH);

    var rects = [];
    var cursorX = originX;
    var halfH = Math.round(digitH / 2);

    for (var j = 0; j < text.length; j++) {
      var c = text.charAt(j);
      var a = advances[j];
      var segs = DIGIT_SEGMENTS[c] || [];
      for (var k = 0; k < segs.length; k++) {
        var seg = segs[k];
        if (seg === "a") rects.push({ x: cursorX + thick * 0.5, y: originY, w: Math.max(2, digitW - thick), h: thick });
        else if (seg === "g") rects.push({ x: cursorX + thick * 0.5, y: originY + halfH - Math.round(thick / 2), w: Math.max(2, digitW - thick), h: thick });
        else if (seg === "d") rects.push({ x: cursorX + thick * 0.5, y: originY + digitH - thick, w: Math.max(2, digitW - thick), h: thick });
        else if (seg === "f") rects.push({ x: cursorX, y: originY + gap, w: thick, h: Math.max(2, halfH - gap * 1.5) });
        else if (seg === "b") rects.push({ x: cursorX + digitW - thick, y: originY + gap, w: thick, h: Math.max(2, halfH - gap * 1.5) });
        else if (seg === "e") rects.push({ x: cursorX, y: originY + halfH + gap * 0.5, w: thick, h: Math.max(2, digitH - halfH - gap * 1.5) });
        else if (seg === "c") rects.push({ x: cursorX + digitW - thick, y: originY + halfH + gap * 0.5, w: thick, h: Math.max(2, digitH - halfH - gap * 1.5) });
        else if (seg === "apos") rects.push({ x: cursorX + Math.round((a - thick) * 0.5), y: originY, w: thick, h: Math.max(3, Math.round(digitH * 0.26)) });
      }
      cursorX += a + charSpacing;
    }
    return { rects: rects, thick: thick };
  }

  function drawQuartzStamp(ctx, text, width, height) {
    var layout = layoutQuartzSegments(text, width, height);
    var rects = layout.rects;
    var r = Math.max(1, layout.thick * 0.35);

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.shadowColor = "#FF4D1A";
    ctx.shadowBlur = Math.max(6, layout.thick * 3.4);
    ctx.fillStyle = "rgba(255, 77, 26, 0.78)";
    for (var i = 0; i < rects.length; i++) {
      drawRoundedRectPath(ctx, rects[i].x, rects[i].y, rects[i].w, rects[i].h, r);
      ctx.fill();
    }

    ctx.shadowColor = "#FF9E2C";
    ctx.shadowBlur = Math.max(3, layout.thick * 1.6);
    ctx.fillStyle = "#FFB347";
    for (var j = 0; j < rects.length; j++) {
      drawRoundedRectPath(ctx, rects[j].x, rects[j].y, rects[j].w, rects[j].h, r);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRoundedRectPath(ctx, x, y, w, h, radius) {
    var rad = Math.min(radius, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  /**
   * Develops a source image/canvas into a target canvas using the 3-pass film pipeline:
   * Pass 1: Exposure gain + 3D LUT trilinear color science
   * Pass 2: Highlight physical halation / CCD bloom (Screen blend)
   * Pass 3: Midtone-weighted organic grain + optical vignette + edge light leak + 7-segment quartz stamp
   */
  function developToCanvas(source, targetCanvas, options) {
    var opts = options || {};
    var stockId = STOCKS[opts.stockId] ? opts.stockId : "daylight_200";
    var stock = STOCKS[stockId];
    var params = stock.params;

    var srcW = source.naturalWidth || source.videoWidth || source.width || 1200;
    var srcH = source.naturalHeight || source.videoHeight || source.height || 900;
    var outW, outH;

    if (opts.targetWidth && opts.targetHeight) {
      outW = opts.targetWidth;
      outH = opts.targetHeight;
    } else {
      var maxEdge = opts.maxEdge || 1400;
      var scale = Math.min(1, maxEdge / Math.max(srcW, srcH));
      outW = Math.max(1, Math.round(srcW * scale));
      outH = Math.max(1, Math.round(srcH * scale));
    }

    targetCanvas.width = outW;
    targetCanvas.height = outH;
    var ctx = targetCanvas.getContext("2d", { willReadFrequently: true });

    // Cover-crop when target aspect differs, otherwise fit cleanly
    var srcAspect = srcW / srcH;
    var dstAspect = outW / outH;
    var sx = 0, sy = 0, sw = srcW, sh = srcH;
    if (Math.abs(srcAspect - dstAspect) > 0.005) {
      if (srcAspect > dstAspect) {
        sw = Math.round(srcH * dstAspect);
        sx = Math.round((srcW - sw) * 0.5);
      } else {
        sh = Math.round(srcW / dstAspect);
        sy = Math.round((srcH - sh) * 0.5);
      }
    }
    ctx.drawImage(source, sx, sy, sw, sh, 0, 0, outW, outH);

    if (opts.bypass) {
      return targetCanvas;
    }

    var imgData = ctx.getImageData(0, 0, outW, outH);
    var data = imgData.data;
    var lut = getStockLut(stockId);
    var n = LUT_N;
    var maxIdx = n - 1;
    var n2 = n * n;
    var expGain = Math.pow(2, params.baseExposureOffset);

    var grainPct = typeof opts.grainPercent === "number" ? opts.grainPercent : Math.round(params.grainAmount * 100);
    var grainAmp = Math.max(0, Math.min(1, grainPct / 100)) * 0.16;
    var isMono = params.isMonochrome;
    var vigAmt = params.vignetteAmount;
    var leakAmt = params.lightLeakAmount;

    // Halation highlight extraction buffer (1/4 resolution for fast glow pass)
    var doHalation = params.halationIntensity > 0.05;
    var glowW = Math.max(16, Math.round(outW / 4));
    var glowH = Math.max(16, Math.round(outH / 4));
    var glowData = doHalation ? new Uint8ClampedArray(glowW * glowH * 4) : null;
    var halThresh = params.halationThreshold;
    var halR = params.halationColor[0];
    var halG = params.halationColor[1];
    var halB = params.halationColor[2];
    var halInt = Math.min(1.6, params.halationIntensity);

    // Deterministic fast integer hash PRNG for organic grain
    var seed = 0x517cc1b7;
    var invW = 1 / outW;
    var invH = 1 / outH;

    for (var y = 0; y < outH; y++) {
      var ny = (y * invH - 0.5) * 2;
      var ny2 = ny * ny;
      var gy = doHalation ? Math.min(glowH - 1, y >> 2) : 0;

      for (var x = 0; x < outW; x++) {
        var idx = (y * outW + x) * 4;
        var rIn = data[idx] * (1 / 255) * expGain;
        var gIn = data[idx + 1] * (1 / 255) * expGain;
        var bIn = data[idx + 2] * (1 / 255) * expGain;
        if (rIn > 1) rIn = 1;
        if (gIn > 1) gIn = 1;
        if (bIn > 1) bIn = 1;

        // Trilinear 3D LUT lookup
        var rS = rIn * maxIdx;
        var gS = gIn * maxIdx;
        var bS = bIn * maxIdx;
        var r0 = rS | 0;
        var g0 = gS | 0;
        var b0 = bS | 0;
        var r1 = r0 < maxIdx ? r0 + 1 : maxIdx;
        var g1 = g0 < maxIdx ? g0 + 1 : maxIdx;
        var b1 = b0 < maxIdx ? b0 + 1 : maxIdx;
        var rf = rS - r0;
        var gf = gS - g0;
        var bf = bS - b0;

        var c000 = (b0 * n2 + g0 * n + r0) * 3;
        var c100 = (b0 * n2 + g0 * n + r1) * 3;
        var c010 = (b0 * n2 + g1 * n + r0) * 3;
        var c110 = (b0 * n2 + g1 * n + r1) * 3;
        var c001 = (b1 * n2 + g0 * n + r0) * 3;
        var c101 = (b1 * n2 + g0 * n + r1) * 3;
        var c011 = (b1 * n2 + g1 * n + r0) * 3;
        var c111 = (b1 * n2 + g1 * n + r1) * 3;

        var r00 = lut[c000] + (lut[c100] - lut[c000]) * rf;
        var r10 = lut[c010] + (lut[c110] - lut[c010]) * rf;
        var r01 = lut[c001] + (lut[c101] - lut[c001]) * rf;
        var r11 = lut[c011] + (lut[c111] - lut[c011]) * rf;
        var ro = r00 + (r10 - r00) * gf;
        ro = ro + (r01 + (r11 - r01) * gf - ro) * bf;

        var g00 = lut[c000 + 1] + (lut[c100 + 1] - lut[c000 + 1]) * rf;
        var g10 = lut[c010 + 1] + (lut[c110 + 1] - lut[c010 + 1]) * rf;
        var g01 = lut[c001 + 1] + (lut[c101 + 1] - lut[c001 + 1]) * rf;
        var g11 = lut[c011 + 1] + (lut[c111 + 1] - lut[c011 + 1]) * rf;
        var go = g00 + (g10 - g00) * gf;
        go = go + (g01 + (g11 - g01) * gf - go) * bf;

        var b00 = lut[c000 + 2] + (lut[c100 + 2] - lut[c000 + 2]) * rf;
        var b10 = lut[c010 + 2] + (lut[c110 + 2] - lut[c010 + 2]) * rf;
        var b01 = lut[c001 + 2] + (lut[c101 + 2] - lut[c001 + 2]) * rf;
        var b11 = lut[c011 + 2] + (lut[c111 + 2] - lut[c011 + 2]) * rf;
        var bo = b00 + (b10 - b00) * gf;
        bo = bo + (b01 + (b11 - b01) * gf - bo) * bf;

        // Collect highlights for Pass 2 halation
        if (doHalation && ((x & 3) === 0) && ((y & 3) === 0)) {
          var lumaIn = 0.2126 * rIn + 0.7152 * gIn + 0.0722 * bIn;
          if (lumaIn > halThresh) {
            var excess = (lumaIn - halThresh) / (1 - halThresh);
            var hStrength = Math.min(1, excess * excess * halInt);
            var gx = Math.min(glowW - 1, x >> 2);
            var gIdx = (gy * glowW + gx) * 4;
            glowData[gIdx] = Math.min(255, Math.round(halR * hStrength * 255));
            glowData[gIdx + 1] = Math.min(255, Math.round(halG * hStrength * 255));
            glowData[gIdx + 2] = Math.min(255, Math.round(halB * hStrength * 255));
            glowData[gIdx + 3] = 255;
          }
        }

        // Optical radial corner vignette
        var nx = (x * invW - 0.5) * 2;
        var dist2 = (nx * nx + ny2) * 0.5;
        if (vigAmt > 0) {
          var vig = 1 - vigAmt * Math.max(0, dist2 - 0.35);
          if (vig < 0.55) vig = 0.55;
          ro *= vig;
          go *= vig;
          bo *= vig;
        }

        // Optional warm analog edge light leak (AMBER 400)
        if (leakAmt > 0 && x * invW > 0.68) {
          var edgeT = (x * invW - 0.68) / 0.32;
          var verticalBell = Math.exp(-Math.pow((y * invH - 0.42) * 2.2, 2));
          var leak = edgeT * edgeT * verticalBell * leakAmt;
          ro = clamp01(ro + leak * 1.0);
          go = clamp01(go + leak * 0.42);
          bo = clamp01(bo + leak * 0.12);
        }

        // Midtone-weighted organic silver / dye-cloud grain
        if (grainAmp > 0.001) {
          seed = (seed * 1664525 + 1013904223) | 0;
          var n1 = ((seed >>> 16) & 0xffff) / 32768 - 1;
          var lumaOut = 0.299 * ro + 0.587 * go + 0.114 * bo;
          var midWeight = 0.28 + 0.72 * (4 * lumaOut * (1 - lumaOut));
          var delta = n1 * grainAmp * midWeight;
          if (isMono) {
            ro = clamp01(ro + delta);
            go = ro;
            bo = ro;
          } else {
            seed = (seed * 1664525 + 1013904223) | 0;
            var n2c = (((seed >>> 16) & 0xffff) / 32768 - 1) * 0.25;
            ro = clamp01(ro + delta * 1.06 + n2c * grainAmp * midWeight);
            go = clamp01(go + delta);
            bo = clamp01(bo + delta * 1.08 - n2c * grainAmp * midWeight);
          }
        }

        data[idx] = Math.round(ro * 255);
        data[idx + 1] = Math.round(go * 255);
        data[idx + 2] = Math.round(bo * 255);
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // Pass 2 composite: screen-blended physical halation / bloom
    if (doHalation && glowData) {
      var glowCanvas = document.createElement("canvas");
      glowCanvas.width = glowW;
      glowCanvas.height = glowH;
      var gCtx = glowCanvas.getContext("2d");
      gCtx.putImageData(new ImageData(glowData, glowW, glowH), 0, 0);

      var blurPx = Math.max(3, Math.round((params.halationRadius / 1000) * Math.min(outW, outH)));
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = Math.min(0.92, 0.35 + params.halationIntensity * 0.42);
      if ("filter" in ctx) {
        ctx.filter = "blur(" + blurPx + "px)";
      }
      ctx.drawImage(glowCanvas, 0, 0, outW, outH);
      ctx.restore();
    }

    // Pass 3: optional glowing 7-segment quartz amber date stamp
    if (opts.dateStampEnabled && opts.dateText) {
      drawQuartzStamp(ctx, opts.dateText, outW, outH);
    }

    return targetCanvas;
  }

  /**
   * Renders an exact 1080x1920 9:16 35mm Half-Frame 2-Cut Diptych (zero URL watermark).
   * Matches src/engine/diptychLayout.ts dimensions and pure analog edge markings.
   */
  function renderDiptych1080x1920(topSource, bottomSource, targetCanvas, options) {
    var opts = options || {};
    var stockId = STOCKS[opts.stockId] ? opts.stockId : "daylight_200";
    var stock = STOCKS[stockId];
    var frameA = opts.frameA || "01A";
    var frameB = opts.frameB || "02A";

    var W = 1080;
    var H = 1920;
    var railWidth = 110;
    var frameW = W - railWidth * 2; // 860
    var topRebate = 132;
    var bottomRebate = 132;
    var septumH = 36;
    var frameH = Math.floor((H - topRebate - bottomRebate - septumH) / 2); // 810

    targetCanvas.width = W;
    targetCanvas.height = H;
    var ctx = targetCanvas.getContext("2d");

    // 1. Matte 35mm film base (#14161A)
    ctx.fillStyle = "#14161A";
    ctx.fillRect(0, 0, W, H);

    // 2. Punched 35mm sprocket holes along left & right rails
    var holeW = 48;
    var holeH = 32;
    var holeR = 7;
    var pitch = 96;
    var leftHoleX = Math.round((railWidth - holeW) / 2);
    var rightHoleX = W - railWidth + leftHoleX;
    var count = Math.floor(H / pitch);
    var firstY = Math.round((pitch - holeH) / 2);

    for (var i = 0; i < count; i++) {
      var hy = firstY + i * pitch;
      var xs = [leftHoleX, rightHoleX];
      for (var side = 0; side < 2; side++) {
        var hx = xs[side];
        drawRoundedRectPath(ctx, hx - 2, hy - 2, holeW + 4, holeH + 4, holeR + 1);
        ctx.fillStyle = "#363B46";
        ctx.fill();
        drawRoundedRectPath(ctx, hx, hy, holeW, holeH, holeR);
        ctx.fillStyle = "#040506";
        ctx.fill();
      }
    }

    // 3. Pure dark frame rebates & central 35mm black septum
    var topY = topRebate;
    var botY = topRebate + frameH + septumH;
    ctx.fillStyle = "#090A0C";
    ctx.fillRect(railWidth - 6, topY - 6, frameW + 12, frameH * 2 + septumH + 12);

    // 4. Develop top & bottom frames at native 860x810
    var topBuf = document.createElement("canvas");
    developToCanvas(topSource, topBuf, {
      stockId: stockId,
      targetWidth: frameW,
      targetHeight: frameH,
      grainPercent: opts.grainPercent,
      dateStampEnabled: false
    });
    ctx.drawImage(topBuf, railWidth, topY, frameW, frameH);

    var botBuf = document.createElement("canvas");
    developToCanvas(bottomSource, botBuf, {
      stockId: stockId,
      targetWidth: frameW,
      targetHeight: frameH,
      grainPercent: opts.grainPercent,
      dateStampEnabled: Boolean(opts.dateStampEnabled),
      dateText: opts.dateText
    });
    ctx.drawImage(botBuf, railWidth, botY, frameW, frameH);

    // Subtle film gate hairline around each half-frame
    ctx.strokeStyle = "rgba(242, 239, 233, 0.08)";
    ctx.lineWidth = 2;
    ctx.strokeRect(railWidth, topY, frameW, frameH);
    ctx.strokeRect(railWidth, botY, frameW, frameH);

    // 5. Pure analog amber film-edge markings (zero URL watermark!)
    ctx.save();
    ctx.font = '700 26px "IBM Plex Mono", ui-monospace, Menlo, monospace';
    ctx.textBaseline = "middle";

    // Header rebate marking
    ctx.fillStyle = "#E5B44D";
    ctx.textAlign = "center";
    ctx.fillText(stock.edgeCode + " \u00B7 " + frameA + " / " + frameB + " \u00B7 35MM", W / 2, topRebate / 2 + 2);

    // Footer rebate markings
    var footerY = H - bottomRebate / 2;
    ctx.fillStyle = "#E5B44D";
    ctx.textAlign = "left";
    ctx.fillText("< " + frameA, railWidth, footerY);

    ctx.fillStyle = "#A8A49B";
    ctx.textAlign = "center";
    ctx.fillText("35MM", W / 2, footerY);

    ctx.fillStyle = "#E5B44D";
    ctx.textAlign = "right";
    ctx.fillText(frameB + " >", W - railWidth, footerY);
    ctx.restore();

    return targetCanvas;
  }

  /**
   * Generates crisp built-in colorful studio scenes on Canvas so visitors can test all 6 stocks
   * and 1080x1920 half-frame diptychs in 1 click without uploading a file.
   */
  function createSampleCanvas(variant) {
    var c = document.createElement("canvas");
    var isVertical = variant === "pair_a" || variant === "pair_b";
    c.width = isVertical ? 900 : 1200;
    c.height = isVertical ? 860 : 840;
    var ctx = c.getContext("2d");
    var W = c.width;
    var H = c.height;

    if (variant === "night") {
      // Rain-slicked neon night street — showcases NIGHT 800T crimson-orange physical halation
      var sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#0A1320");
      sky.addColorStop(0.55, "#132234");
      sky.addColorStop(1, "#0B1118");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Architectural dark silhouettes
      ctx.fillStyle = "#0F1722";
      ctx.fillRect(0, 120, 310, H - 120);
      ctx.fillRect(880, 90, 320, H - 90);
      ctx.fillStyle = "#16202D";
      ctx.fillRect(300, 210, 590, 360);

      // Wet street road
      var road = ctx.createLinearGradient(0, 540, 0, H);
      road.addColorStop(0, "#101925");
      road.addColorStop(1, "#070B11");
      ctx.fillStyle = road;
      ctx.fillRect(0, 540, W, H - 540);

      // Bright tungsten lamps & neon signs (high luma > 0.85 to ignite real halation!)
      var lamps = [
        { x: 245, y: 240, r: 22, color: "#FFF8EA" },
        { x: 595, y: 270, r: 26, color: "#FFFDF5" },
        { x: 945, y: 220, r: 20, color: "#FFF4DF" }
      ];
      for (var i = 0; i < lamps.length; i++) {
        var lp = lamps[i];
        var g = ctx.createRadialGradient(lp.x, lp.y, 4, lp.x, lp.y, lp.r * 5.2);
        g.addColorStop(0, lp.color);
        g.addColorStop(0.32, "rgba(255, 224, 178, 0.52)");
        g.addColorStop(1, "rgba(255, 180, 120, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lp.x, lp.y, lp.r * 5.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(lp.x, lp.y, lp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glowing storefront signage blocks (warm amber & cool cyan)
      ctx.fillStyle = "#FFF1D6";
      ctx.fillRect(340, 395, 190, 48);
      ctx.fillStyle = "#D8FAFF";
      ctx.fillRect(675, 380, 155, 52);
      ctx.fillStyle = "#FFE8D9";
      ctx.fillRect(92, 360, 110, 130);

      // Wet street reflections
      var refl = [
        { x: 245, w: 68, col: "rgba(255, 212, 160, 0.34)" },
        { x: 435, w: 150, col: "rgba(255, 198, 120, 0.28)" },
        { x: 595, w: 80, col: "rgba(255, 236, 200, 0.38)" },
        { x: 752, w: 120, col: "rgba(110, 235, 255, 0.32)" }
      ];
      for (var r = 0; r < refl.length; r++) {
        var rf = refl[r];
        var rg = ctx.createLinearGradient(rf.x, 550, rf.x, H);
        rg.addColorStop(0, rf.col);
        rg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = rg;
        ctx.fillRect(rf.x - rf.w / 2, 555, rf.w, H - 565);
      }

      // Subtle window grid
      ctx.fillStyle = "rgba(255, 232, 185, 0.45)";
      for (var row = 0; row < 3; row++) {
        for (var col = 0; col < 3; col++) {
          ctx.fillRect(935 + col * 72, 155 + row * 72, 42, 46);
        }
      }
      return c;
    }

    if (variant === "pair_b") {
      // Sunlit botanical courtyard — great for half-frame bottom cut & VELVET 100 / AMBER 400
      var bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#5FA8D3");
      bg.addColorStop(0.45, "#B8DCED");
      bg.addColorStop(0.55, "#E8D7BD");
      bg.addColorStop(1, "#C5A882");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Sunlit cream plaster courtyard wall
      ctx.fillStyle = "#F0E5D3";
      ctx.fillRect(0, 320, W, 310);

      // Warm terracotta arch & shadow
      ctx.fillStyle = "#C96A4B";
      ctx.fillRect(110, 360, 290, 270);
      ctx.fillStyle = "#2E2520";
      ctx.beginPath();
      ctx.arc(255, 470, 86, Math.PI, 0);
      ctx.lineTo(341, 630);
      ctx.lineTo(169, 630);
      ctx.closePath();
      ctx.fill();

      // Sunbeam highlight on plaster wall
      ctx.fillStyle = "rgba(255, 250, 232, 0.72)";
      ctx.beginPath();
      ctx.moveTo(480, 320);
      ctx.lineTo(790, 320);
      ctx.lineTo(680, 630);
      ctx.lineTo(410, 630);
      ctx.closePath();
      ctx.fill();

      // Lush green botanical leaves
      var leaves = [
        { x: 640, y: 420, rx: 120, ry: 55, rot: -0.45, col: "#2D6A4F" },
        { x: 720, y: 495, rx: 135, ry: 52, rot: -0.18, col: "#40916C" },
        { x: 590, y: 520, rx: 110, ry: 46, rot: 0.35, col: "#1B4332" },
        { x: 760, y: 365, rx: 95, ry: 40, rot: -0.75, col: "#52B788" }
      ];
      for (var li = 0; li < leaves.length; li++) {
        var lf = leaves[li];
        ctx.save();
        ctx.translate(lf.x, lf.y);
        ctx.rotate(lf.rot);
        ctx.fillStyle = lf.col;
        ctx.beginPath();
        ctx.ellipse(0, 0, lf.rx, lf.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Stone terrace foreground
      ctx.fillStyle = "#9D8871";
      ctx.fillRect(0, 630, W, H - 630);
      ctx.fillStyle = "rgba(255, 240, 212, 0.32)";
      ctx.fillRect(420, 630, 290, H - 630);
      return c;
    }

    // Default "daylight" & "pair_a": Golden-hour coastal pavilion & sunlit sea horizon
    var dSky = ctx.createLinearGradient(0, 0, 0, H * 0.62);
    dSky.addColorStop(0, "#2E6F9E");
    dSky.addColorStop(0.52, "#7BB4D4");
    dSky.addColorStop(1, "#F6D8AE");
    ctx.fillStyle = dSky;
    ctx.fillRect(0, 0, W, H);

    // Bright golden sun orb (highlights for soft filmic shoulder + halation)
    var sunX = W * 0.72;
    var sunY = H * 0.28;
    var sunGlow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, W * 0.24);
    sunGlow.addColorStop(0, "#FFFFFF");
    sunGlow.addColorStop(0.25, "rgba(255, 238, 198, 0.85)");
    sunGlow.addColorStop(1, "rgba(255, 210, 145, 0)");
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, W * 0.24, 0, Math.PI * 2);
    ctx.fill();

    // Cobalt sea band
    var sea = ctx.createLinearGradient(0, H * 0.56, 0, H * 0.78);
    sea.addColorStop(0, "#24577A");
    sea.addColorStop(1, "#183B54");
    ctx.fillStyle = sea;
    ctx.fillRect(0, H * 0.56, W, H * 0.24);

    // Sun shimmer on sea
    ctx.fillStyle = "rgba(255, 232, 185, 0.42)";
    for (var s = 0; s < 14; s++) {
      var sy = H * 0.58 + s * 11;
      var sw = 90 + (14 - s) * 14;
      ctx.fillRect(sunX - sw / 2, sy, sw, 4);
    }

    // Terracotta & warm sandstone architectural pavilion on the left
    ctx.fillStyle = "#D4845A";
    ctx.fillRect(W * 0.06, H * 0.22, W * 0.36, H * 0.6);
    ctx.fillStyle = "#F4E5CE";
    ctx.fillRect(W * 0.38, H * 0.22, W * 0.08, H * 0.6);

    // Deep arch cutout showing sky & sea
    ctx.fillStyle = "#2A333E";
    ctx.beginPath();
    ctx.arc(W * 0.22, H * 0.48, W * 0.095, Math.PI, 0);
    ctx.lineTo(W * 0.315, H * 0.82);
    ctx.lineTo(W * 0.125, H * 0.82);
    ctx.closePath();
    ctx.fill();

    // Sunlit olive pine tree cluster (for natural foliage color science test)
    var trees = [
      { x: W * 0.86, y: H * 0.58, r: 95, col: "#2D5A3C" },
      { x: W * 0.94, y: H * 0.64, r: 105, col: "#1E422C" },
      { x: W * 0.78, y: H * 0.66, r: 72, col: "#427A52" }
    ];
    for (var t = 0; t < trees.length; t++) {
      ctx.fillStyle = trees[t].col;
      ctx.beginPath();
      ctx.arc(trees[t].x, trees[t].y, trees[t].r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Warm stone terrace foreground with diagonal shadow
    ctx.fillStyle = "#D7C2A3";
    ctx.fillRect(0, H * 0.76, W, H * 0.24);
    ctx.fillStyle = "rgba(38, 30, 26, 0.28)";
    ctx.beginPath();
    ctx.moveTo(0, H * 0.76);
    ctx.lineTo(W * 0.54, H * 0.76);
    ctx.lineTo(W * 0.32, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    return c;
  }

  global.TwinSpoolEngine = {
    STOCK_IDS: STOCK_IDS,
    STOCKS: STOCKS,
    evaluateStockColor: evaluateStockColor,
    formatQuartzDate: formatQuartzDate,
    developToCanvas: developToCanvas,
    renderDiptych1080x1920: renderDiptych1080x1920,
    createSampleCanvas: createSampleCanvas
  };
})(window);
