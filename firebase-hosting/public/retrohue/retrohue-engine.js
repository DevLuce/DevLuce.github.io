/**
 * RetroHue — 100% Client-Side HTML5 Canvas 1-Tap Retro Photo Filter Engine
 * Zero server uploads, zero network calls, zero watermarks on user photos.
 * All 10 original filter formulas, light leaks (Warm/Prism), grain (Off/Soft/Strong),
 * highlight halation, and 7-segment quartz date stamp geometry ported 1:1 from RetroHue mobile.
 */
(function (global) {
  "use strict";

  var FILTER_IDS = [
    "disposable_90s",
    "golden_film",
    "y2k_digicam",
    "cinema_night",
    "classic_bw",
    "tokyo_pastel",
    "warm_cream",
    "retro_mood",
    "mint_summer",
    "soft_glow"
  ];

  var FILTERS = {
    disposable_90s: {
      id: "disposable_90s",
      name: "90s Disposable",
      isSignature: false,
      accentHex: "#48A999",
      thumb: "/retrohue/assets/thumbs/disposable_90s.jpg",
      defaults: {
        intensity: 88,
        grainLevel: "soft",
        lightLeakMode: "off",
        dateStampEnabled: false,
        halationIntensity: 0.14,
        halationRgb: [1.0, 224 / 255, 163 / 255],
        vignetteAmount: 0.2,
        isMonochrome: false
      }
    },
    golden_film: {
      id: "golden_film",
      name: "Golden Film",
      isSignature: false,
      accentHex: "#E89B4C",
      thumb: "/retrohue/assets/thumbs/golden_film.jpg",
      defaults: {
        intensity: 85,
        grainLevel: "soft",
        lightLeakMode: "off",
        dateStampEnabled: false,
        halationIntensity: 0.18,
        halationRgb: [1.0, 217 / 255, 179 / 255],
        vignetteAmount: 0.14,
        isMonochrome: false
      }
    },
    y2k_digicam: {
      id: "y2k_digicam",
      name: "Y2K Digicam",
      isSignature: false,
      accentHex: "#67C6E3",
      thumb: "/retrohue/assets/thumbs/y2k_digicam.jpg",
      defaults: {
        intensity: 88,
        grainLevel: "off",
        lightLeakMode: "off",
        dateStampEnabled: true,
        halationIntensity: 0.36,
        halationRgb: [214 / 255, 245 / 255, 1.0],
        vignetteAmount: 0.12,
        isMonochrome: false
      }
    },
    cinema_night: {
      id: "cinema_night",
      name: "Cinema Night",
      isSignature: false,
      accentHex: "#E05A4F",
      thumb: "/retrohue/assets/thumbs/cinema_night.jpg",
      defaults: {
        intensity: 90,
        grainLevel: "soft",
        lightLeakMode: "off",
        dateStampEnabled: false,
        halationIntensity: 0.85,
        halationRgb: [1.0, 61 / 255, 31 / 255],
        vignetteAmount: 0.22,
        isMonochrome: false
      }
    },
    classic_bw: {
      id: "classic_bw",
      name: "Classic B&W",
      isSignature: false,
      accentHex: "#C7BBAE",
      thumb: "/retrohue/assets/thumbs/classic_bw.jpg",
      defaults: {
        intensity: 100,
        grainLevel: "soft",
        lightLeakMode: "off",
        dateStampEnabled: false,
        halationIntensity: 0.08,
        halationRgb: [1.0, 1.0, 1.0],
        vignetteAmount: 0.22,
        isMonochrome: true
      }
    },
    tokyo_pastel: {
      id: "tokyo_pastel",
      name: "Tokyo Pastel",
      isSignature: true,
      accentHex: "#7CC6A6",
      thumb: "/retrohue/assets/thumbs/tokyo_pastel.jpg",
      defaults: {
        intensity: 85,
        grainLevel: "off",
        lightLeakMode: "off",
        dateStampEnabled: false,
        halationIntensity: 0.16,
        halationRgb: [230 / 255, 1.0, 246 / 255],
        vignetteAmount: 0.1,
        isMonochrome: false
      }
    },
    warm_cream: {
      id: "warm_cream",
      name: "Warm Cream",
      isSignature: true,
      accentHex: "#D9B99B",
      thumb: "/retrohue/assets/thumbs/warm_cream.jpg",
      defaults: {
        intensity: 85,
        grainLevel: "off",
        lightLeakMode: "off",
        dateStampEnabled: false,
        halationIntensity: 0.22,
        halationRgb: [1.0, 240 / 255, 217 / 255],
        vignetteAmount: 0.12,
        isMonochrome: false
      }
    },
    retro_mood: {
      id: "retro_mood",
      name: "Retro Mood",
      isSignature: true,
      accentHex: "#D87D4A",
      thumb: "/retrohue/assets/thumbs/retro_mood.jpg",
      defaults: {
        intensity: 88,
        grainLevel: "soft",
        lightLeakMode: "warm",
        dateStampEnabled: false,
        halationIntensity: 0.28,
        halationRgb: [1.0, 155 / 255, 66 / 255],
        vignetteAmount: 0.18,
        isMonochrome: false
      }
    },
    mint_summer: {
      id: "mint_summer",
      name: "Mint Summer",
      isSignature: true,
      accentHex: "#5EC4C7",
      thumb: "/retrohue/assets/thumbs/mint_summer.jpg",
      defaults: {
        intensity: 86,
        grainLevel: "off",
        lightLeakMode: "off",
        dateStampEnabled: false,
        halationIntensity: 0.16,
        halationRgb: [216 / 255, 1.0, 249 / 255],
        vignetteAmount: 0.1,
        isMonochrome: false
      }
    },
    soft_glow: {
      id: "soft_glow",
      name: "Soft Glow",
      isSignature: true,
      accentHex: "#E7A6B2",
      thumb: "/retrohue/assets/thumbs/soft_glow.jpg",
      defaults: {
        intensity: 85,
        grainLevel: "off",
        lightLeakMode: "off",
        dateStampEnabled: false,
        halationIntensity: 0.72,
        halationRgb: [1.0, 209 / 255, 220 / 255],
        vignetteAmount: 0.14,
        isMonochrome: false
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

  /**
   * Deterministic 3D retro color science ported 1:1 from RetroHue's 64^3 Hald CLUT generator.
   */
  function evaluateFilterColor(filterId, inR, inG, inB) {
    var r0 = clamp01(inR);
    var g0 = clamp01(inG);
    var b0 = clamp01(inB);
    var c, hsv, h, s, v, hOut, sOut, vOut, r, g, b;

    if (filterId === "disposable_90s") {
      c = applyColorMatrix(r0, g0, b0, [1.055, -0.028, -0.012, -0.014, 1.045, 0.012, -0.022, 0.045, 0.945]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var dRY = (hueWeight(h, 12, 26) + hueWeight(h, 52, 24)) * smoothstep(0.1, 0.38, s);
      var dG = hueWeight(h, 130, 38) * smoothstep(0.08, 0.35, s);
      var dB = hueWeight(h, 215, 36) * smoothstep(0.08, 0.35, s);
      hOut = h + 10 * dG - 12 * dB;
      sOut = clamp01(s * (1 + 0.16 * dRY + 0.08 * dG - 0.04 * dB));
      c = hsvToRgb(hOut, sOut, v);
      r = filmicToneCurve(c[0], 1.16, 0.022, 0.56, 0.47);
      g = filmicToneCurve(c[1], 1.13, 0.046, 0.62, 0.47);
      b = filmicToneCurve(c[2], 1.17, 0.036, 0.68, 0.48);
      return applySplitTone(r, g, b, [-0.024, 0.038, 0.022], [0.008, 0.016, -0.014], [0.022, 0.014, -0.026]);
    }

    if (filterId === "golden_film") {
      c = applyColorMatrix(r0, g0, b0, [1.035, -0.02, -0.01, 0.015, 0.995, -0.005, -0.012, 0.028, 0.962]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var gSkin = hueWeight(h, 28, 16) * smoothstep(0.08, 0.35, s) * smoothstep(0.18, 0.55, v);
      var gGreen = hueWeight(h, 115, 34) * smoothstep(0.12, 0.4, s);
      var gBlue = hueWeight(h, 215, 32) * smoothstep(0.12, 0.4, s);
      hOut = h + (26 - h) * 0.14 * gSkin - 7 * gGreen - 6 * gBlue;
      sOut = clamp01(s * (1 + 0.09 * (1 - gSkin * 0.85) + 0.06 * gBlue - 0.05 * gSkin));
      vOut = clamp01(v * (1 + 0.025 * gSkin));
      c = hsvToRgb(hOut, sOut, vOut);
      r = filmicToneCurve(c[0], 1.07, 0.026, 0.72, 0.48);
      g = filmicToneCurve(c[1], 1.08, 0.022, 0.78, 0.48);
      b = filmicToneCurve(c[2], 1.09, 0.028, 0.86, 0.49);
      return applySplitTone(r, g, b, [0.012, 0.004, -0.004], [0.024, 0.012, -0.022], [0.016, 0.008, -0.024]);
    }

    if (filterId === "y2k_digicam") {
      c = applyColorMatrix(r0, g0, b0, [1.03, -0.045, 0.01, -0.02, 1.055, -0.01, -0.01, 0.035, 1.065]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var yBlue = hueWeight(h, 200, 42) * smoothstep(0.08, 0.35, s);
      var yRed = hueWeight(h, 20, 35) * smoothstep(0.12, 0.4, s);
      hOut = h - 8 * yBlue;
      sOut = clamp01(s * (1 + 0.19 + 0.12 * yBlue + 0.1 * yRed));
      vOut = clamp01(v * (1 + 0.04 * smoothstep(0.65, 0.95, v)));
      c = hsvToRgb(hOut, sOut, vOut);
      r = filmicToneCurve(c[0], 1.18, 0.014, 0.22, 0.48);
      g = filmicToneCurve(c[1], 1.16, 0.024, 0.24, 0.48);
      b = filmicToneCurve(c[2], 1.14, 0.036, 0.2, 0.48);
      return applySplitTone(r, g, b, [-0.028, 0.016, 0.048], [-0.008, 0.01, 0.018], [0.01, 0.018, 0.028]);
    }

    if (filterId === "cinema_night") {
      c = applyColorMatrix(r0, g0, b0, [0.955, 0.02, -0.02, -0.015, 1.025, 0.02, -0.03, 0.055, 1.05]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var cnWarm = (hueWeight(h, 25, 28) + hueWeight(h, 355, 22)) * smoothstep(0.15, 0.5, s);
      var cnCyan = hueWeight(h, 205, 42) * smoothstep(0.1, 0.4, s);
      hOut = h - 5 * cnWarm - 10 * cnCyan * (h > 195 ? 1 : -0.3);
      sOut = clamp01(s * (1 + 0.14 * cnCyan + 0.22 * cnWarm - 0.06 * (1 - cnWarm - cnCyan)));
      c = hsvToRgb(hOut, sOut, v);
      r = filmicToneCurve(c[0], 1.24, 0.014, 0.52, 0.46);
      g = filmicToneCurve(c[1], 1.19, 0.026, 0.58, 0.46);
      b = filmicToneCurve(c[2], 1.14, 0.044, 0.62, 0.47);
      return applySplitTone(r, g, b, [-0.045, 0.014, 0.062], [-0.022, 0.008, 0.032], [0.022, -0.004, -0.024]);
    }

    if (filterId === "classic_bw") {
      var panLuma = clamp01(0.32 * r0 + 0.57 * g0 + 0.11 * b0);
      var silver = filmicToneCurve(panLuma, 1.34, 0.008, 0.65, 0.47);
      var midLift = (silver - 0.5) * 0.045 * (4 * silver * (1 - silver));
      var y = clamp01(silver + midLift);
      return [y, y, y];
    }

    if (filterId === "tokyo_pastel") {
      c = applyColorMatrix(r0, g0, b0, [0.985, 0.015, -0.005, -0.01, 1.035, 0.01, -0.01, 0.035, 1.02]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var tpSkin = hueWeight(h, 24, 22) * smoothstep(0.05, 0.32, s) * smoothstep(0.18, 0.55, v);
      var tpG = hueWeight(h, 122, 42) * smoothstep(0.08, 0.35, s);
      var tpB = hueWeight(h, 218, 40) * smoothstep(0.08, 0.35, s);
      hOut = h + (28 - h) * 0.16 * tpSkin + 22 * tpG - 18 * tpB;
      sOut = clamp01(s * (0.96 + 0.12 * tpG - 0.06 * tpB - 0.14 * tpSkin));
      vOut = clamp01(v * (1 + 0.045 * tpSkin + 0.045 * tpB + 0.02 * tpG));
      c = hsvToRgb(hOut, sOut, vOut);
      r = filmicToneCurve(c[0], 1.05, 0.028, 0.82, 0.48);
      g = filmicToneCurve(c[1], 1.04, 0.044, 0.84, 0.48);
      b = filmicToneCurve(c[2], 1.04, 0.042, 0.84, 0.48);
      return applySplitTone(r, g, b, [-0.016, 0.018, 0.02], [-0.008, 0.012, 0.012], [0.004, 0.008, 0.008]);
    }

    if (filterId === "warm_cream") {
      c = applyColorMatrix(r0, g0, b0, [1.03, 0.025, 0.005, 0.022, 0.995, 0.008, 0.012, 0.026, 0.918]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var wcSkin = hueWeight(h, 26, 22) * smoothstep(0.06, 0.35, s);
      var wcB = hueWeight(h, 215, 42) * smoothstep(0.08, 0.35, s);
      var wcG = hueWeight(h, 120, 36) * smoothstep(0.08, 0.35, s);
      hOut = h + (28 - h) * 0.2 * wcSkin - 12 * wcG;
      sOut = clamp01(s * (0.76 - 0.18 * wcB - 0.08 * wcG + 0.06 * wcSkin));
      vOut = clamp01(v * (1.035 + 0.03 * wcSkin));
      c = hsvToRgb(hOut, sOut, vOut);
      r = filmicToneCurve(c[0], 0.94, 0.064, 0.92, 0.49);
      g = filmicToneCurve(c[1], 0.95, 0.054, 0.94, 0.49);
      b = filmicToneCurve(c[2], 0.97, 0.044, 0.96, 0.5);
      return applySplitTone(r, g, b, [0.038, 0.026, 0.014], [0.03, 0.022, -0.008], [0.032, 0.024, -0.012]);
    }

    if (filterId === "retro_mood") {
      c = applyColorMatrix(r0, g0, b0, [1.08, 0.025, -0.03, 0.02, 0.985, -0.025, -0.025, 0.02, 0.87]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var rmG = hueWeight(h, 118, 36) * smoothstep(0.1, 0.35, s);
      var rmB = hueWeight(h, 218, 38) * smoothstep(0.1, 0.35, s);
      var rmW = hueWeight(h, 34, 34) * smoothstep(0.1, 0.35, s);
      hOut = h - 14 * rmG - 12 * rmB;
      sOut = clamp01(s * (1 + 0.18 * rmW - 0.16 * rmB - 0.06 * rmG));
      c = hsvToRgb(hOut, sOut, v);
      r = filmicToneCurve(c[0], 1.06, 0.062, 0.82, 0.45);
      g = filmicToneCurve(c[1], 1.09, 0.038, 0.86, 0.47);
      b = filmicToneCurve(c[2], 1.12, 0.024, 0.92, 0.5);
      return applySplitTone(r, g, b, [0.048, 0.018, 0.032], [0.058, 0.018, -0.018], [0.036, 0.014, -0.045]);
    }

    if (filterId === "mint_summer") {
      c = applyColorMatrix(r0, g0, b0, [0.955, 0.012, -0.008, -0.018, 1.065, 0.015, -0.015, 0.042, 1.065]);
      hsv = rgbToHsv(c[0], c[1], c[2]);
      h = hsv[0]; s = hsv[1]; v = hsv[2];
      var msB = hueWeight(h, 215, 44) * smoothstep(0.06, 0.32, s);
      var msG = hueWeight(h, 125, 40) * smoothstep(0.06, 0.32, s);
      var msSkin = hueWeight(h, 26, 20) * smoothstep(0.08, 0.35, s);
      hOut = h - 24 * msB + 26 * msG + (24 - h) * 0.15 * msSkin;
      sOut = clamp01(s * (1.08 + 0.16 * msB + 0.1 * msG - 0.1 * msSkin));
      vOut = clamp01(v * (1.02 + 0.05 * msB + 0.025 * msSkin));
      c = hsvToRgb(hOut, sOut, vOut);
      r = filmicToneCurve(c[0], 1.08, 0.012, 0.58, 0.47);
      g = filmicToneCurve(c[1], 1.05, 0.034, 0.56, 0.47);
      b = filmicToneCurve(c[2], 1.04, 0.042, 0.54, 0.47);
      return applySplitTone(r, g, b, [-0.034, 0.032, 0.04], [-0.018, 0.024, 0.026], [-0.006, 0.016, 0.022]);
    }

    // soft_glow
    c = applyColorMatrix(r0, g0, b0, [1.055, -0.01, 0.015, 0.01, 0.98, 0.012, 0.022, -0.008, 1.015]);
    hsv = rgbToHsv(c[0], c[1], c[2]);
    h = hsv[0]; s = hsv[1]; v = hsv[2];
    var sgSkin = hueWeight(h, 24, 24) * smoothstep(0.06, 0.32, s);
    var sgW = hueWeight(h, 345, 36) * smoothstep(0.08, 0.35, s);
    var sgG = hueWeight(h, 120, 38) * smoothstep(0.08, 0.35, s);
    hOut = h + (18 - h) * 0.14 * sgSkin;
    sOut = clamp01(s * (0.9 + 0.14 * sgW - 0.16 * sgG - 0.08 * sgSkin));
    vOut = clamp01(v * (1.04 + 0.04 * smoothstep(0.55, 0.95, v)));
    c = hsvToRgb(hOut, sOut, vOut);
    r = filmicToneCurve(c[0], 0.96, 0.056, 0.88, 0.47);
    g = filmicToneCurve(c[1], 0.99, 0.036, 0.9, 0.48);
    b = filmicToneCurve(c[2], 0.98, 0.054, 0.86, 0.48);
    return applySplitTone(r, g, b, [0.036, 0.006, 0.038], [0.032, 0.008, 0.018], [0.042, 0.016, 0.014]);
  }

  // Fast 25^3 3D LUT cache for smooth interactive browser Canvas rendering
  var LUT_N = 25;
  var LUT_CACHE = Object.create(null);

  function getFilterLut(filterId) {
    if (LUT_CACHE[filterId]) return LUT_CACHE[filterId];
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
          var out = evaluateFilterColor(filterId, rn, gn, bn);
          table[ptr++] = out[0];
          table[ptr++] = out[1];
          table[ptr++] = out[2];
        }
      }
    }
    LUT_CACHE[filterId] = table;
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
    ".": ["dot"],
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
      : new Date(2026, 11, 5);
    if (isNaN(d.getTime())) d = new Date(2026, 11, 5);
    var yyyy = String(d.getFullYear());
    var yy = pad2(d.getFullYear());
    var mm = pad2(d.getMonth() + 1);
    var dd = pad2(d.getDate());
    if (format === "retro_98") return "'98 " + mm + " " + dd;
    if (format === "iso_dot") return yyyy + "." + mm + "." + dd;
    return "'" + yy + " " + mm + " " + dd;
  }

  function layoutQuartzSegments(text, imageWidth, imageHeight) {
    var shortSide = Math.min(imageWidth, imageHeight);
    var digitH = Math.max(14, Math.round(shortSide * 0.033));
    var digitW = Math.round(digitH * 0.56);
    var thick = Math.max(2, Math.round(digitH * 0.145));
    var gap = Math.max(1, Math.round(thick * 0.45));
    var charSpacing = Math.round(digitW * 0.32);
    var spaceAdvance = Math.round(digitW * 0.54);
    var narrowAdvance = Math.round(digitW * 0.32);

    var advances = [];
    var totalW = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      var adv = ch === " " ? spaceAdvance : (ch === "'" || ch === ".") ? narrowAdvance : digitW;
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
        else if (seg === "dot") rects.push({ x: cursorX + Math.round((a - thick) * 0.5), y: originY + digitH - thick, w: thick, h: thick });
      }
      cursorX += a + charSpacing;
    }
    return { rects: rects, thick: thick };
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

  function drawQuartzStamp(ctx, text, width, height) {
    var layout = layoutQuartzSegments(text, width, height);
    var rects = layout.rects;
    var r = Math.max(1, layout.thick * 0.35);

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.shadowColor = "#FF6B1A";
    ctx.shadowBlur = Math.max(6, layout.thick * 3.4);
    ctx.fillStyle = "rgba(255, 107, 26, 0.84)";
    for (var i = 0; i < rects.length; i++) {
      drawRoundedRectPath(ctx, rects[i].x, rects[i].y, rects[i].w, rects[i].h, r);
      ctx.fill();
    }

    ctx.shadowColor = "#FFB347";
    ctx.shadowBlur = Math.max(3, layout.thick * 1.5);
    ctx.fillStyle = "#FFB347";
    for (var j = 0; j < rects.length; j++) {
      drawRoundedRectPath(ctx, rects[j].x, rects[j].y, rects[j].w, rects[j].h, r);
      ctx.fill();
    }
    ctx.restore();
  }

  function computeCropRect(srcW, srcH, aspectRatio) {
    var targetRatio = null;
    if (aspectRatio === "3:4") targetRatio = 3 / 4;
    else if (aspectRatio === "1:1") targetRatio = 1;
    else if (aspectRatio === "9:16") targetRatio = 9 / 16;

    if (!targetRatio) {
      return { sx: 0, sy: 0, sw: srcW, sh: srcH };
    }
    var srcAspect = srcW / Math.max(1, srcH);
    if (Math.abs(srcAspect - targetRatio) < 0.005) {
      return { sx: 0, sy: 0, sw: srcW, sh: srcH };
    }
    if (srcAspect > targetRatio) {
      var sw = Math.max(1, Math.round(srcH * targetRatio));
      return { sx: Math.round((srcW - sw) * 0.5), sy: 0, sw: sw, sh: srcH };
    }
    var sh = Math.max(1, Math.round(srcW / targetRatio));
    return { sx: 0, sy: Math.round((srcH - sh) * 0.5), sw: srcW, sh: sh };
  }

  function grainAmountFromLevel(level) {
    if (level === "strong") return 0.56;
    if (level === "soft") return 0.26;
    return 0;
  }

  /**
   * Renders a source image/canvas into targetCanvas with RetroHue's full pipeline:
   * 1. Aspect crop (Original / 3:4 / 1:1 / 9:16)
   * 2. 3D LUT trilinear grading blended by live Intensity (0-100%)
   * 3. Highlight halation / diffusion bloom + radial optical vignette
   * 4. Procedural Light Leaks (Off / Warm / Prism)
   * 5. Midtone-weighted film grain (Off / Soft / Strong)
   * 6. Optional 7-segment glowing amber quartz date stamp
   */
  function renderToCanvas(source, targetCanvas, options) {
    var opts = options || {};
    var filterId = FILTERS[opts.filterId] ? opts.filterId : "golden_film";
    var preset = FILTERS[filterId];
    var def = preset.defaults;

    var srcW = source.naturalWidth || source.videoWidth || source.width || 640;
    var srcH = source.naturalHeight || source.videoHeight || source.height || 960;
    var crop = computeCropRect(srcW, srcH, opts.aspectRatio || "original");

    var maxEdge = opts.maxEdge || 1200;
    var scale = Math.min(1, maxEdge / Math.max(crop.sw, crop.sh));
    var outW = Math.max(1, Math.round(crop.sw * scale));
    var outH = Math.max(1, Math.round(crop.sh * scale));

    targetCanvas.width = outW;
    targetCanvas.height = outH;
    var ctx = targetCanvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(source, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, outW, outH);

    if (opts.showOriginal) {
      return targetCanvas;
    }

    var intensity = typeof opts.intensity === "number"
      ? clamp01(opts.intensity / 100)
      : clamp01(def.intensity / 100);
    var grainAmt = grainAmountFromLevel(opts.grainLevel || "off");
    var leakMode = opts.lightLeakMode || "off";
    var vigAmt = def.vignetteAmount * intensity;
    var halInt = def.halationIntensity * intensity;
    var halR = def.halationRgb[0];
    var halG = def.halationRgb[1];
    var halB = def.halationRgb[2];
    var isMono = def.isMonochrome && intensity > 0.85;

    var imgData = ctx.getImageData(0, 0, outW, outH);
    var data = imgData.data;
    var lut = getFilterLut(filterId);
    var n = LUT_N;
    var maxIdx = n - 1;
    var n2 = n * n;

    var doSoftGlowPass = halInt > 0.3;
    var glowW = Math.max(16, Math.round(outW / 4));
    var glowH = Math.max(16, Math.round(outH / 4));
    var glowData = doSoftGlowPass ? new Uint8ClampedArray(glowW * glowH * 4) : null;

    var seed = 0x517cc1b7;
    var invW = 1 / outW;
    var invH = 1 / outH;

    for (var y = 0; y < outH; y++) {
      var uvY = y * invH;
      var cy = (uvY - 0.5) * 2;
      var cy2 = cy * cy;
      var gy = doSoftGlowPass ? Math.min(glowH - 1, y >> 2) : 0;

      for (var x = 0; x < outW; x++) {
        var idx = (y * outW + x) * 4;
        var rOrig = data[idx] * (1 / 255);
        var gOrig = data[idx + 1] * (1 / 255);
        var bOrig = data[idx + 2] * (1 / 255);

        var ro = rOrig;
        var go = gOrig;
        var bo = bOrig;

        if (intensity > 0.001) {
          var rS = rOrig * maxIdx;
          var gS = gOrig * maxIdx;
          var bS = bOrig * maxIdx;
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
          var rLut = r00 + (r10 - r00) * gf;
          rLut = rLut + (r01 + (r11 - r01) * gf - rLut) * bf;

          var g00 = lut[c000 + 1] + (lut[c100 + 1] - lut[c000 + 1]) * rf;
          var g10 = lut[c010 + 1] + (lut[c110 + 1] - lut[c010 + 1]) * rf;
          var g01 = lut[c001 + 1] + (lut[c101 + 1] - lut[c001 + 1]) * rf;
          var g11 = lut[c011 + 1] + (lut[c111 + 1] - lut[c011 + 1]) * rf;
          var gLut = g00 + (g10 - g00) * gf;
          gLut = gLut + (g01 + (g11 - g01) * gf - gLut) * bf;

          var b00 = lut[c000 + 2] + (lut[c100 + 2] - lut[c000 + 2]) * rf;
          var b10 = lut[c010 + 2] + (lut[c110 + 2] - lut[c010 + 2]) * rf;
          var b01 = lut[c001 + 2] + (lut[c101 + 2] - lut[c001 + 2]) * rf;
          var b11 = lut[c011 + 2] + (lut[c111 + 2] - lut[c011 + 2]) * rf;
          var bLut = b00 + (b10 - b00) * gf;
          bLut = bLut + (b01 + (b11 - b01) * gf - bLut) * bf;

          ro = rOrig + (rLut - rOrig) * intensity;
          go = gOrig + (gLut - gOrig) * intensity;
          bo = bOrig + (bLut - bOrig) * intensity;
        }

        // Highlight halation / soft bloom lift (matches HaldClutShader.kt)
        if (halInt > 0.03) {
          var lumaH = 0.2126 * ro + 0.7152 * go + 0.0722 * bo;
          if (lumaH > 0.66) {
            var hl = smoothstep(0.66, 1.0, lumaH);
            var hFactor = hl * hl * halInt * 0.55;
            var gr = Math.min(0.75, halR * hFactor);
            var gg = Math.min(0.75, halG * hFactor);
            var gb = Math.min(0.75, halB * hFactor);
            ro = 1 - (1 - ro) * (1 - gr);
            go = 1 - (1 - go) * (1 - gg);
            bo = 1 - (1 - bo) * (1 - gb);

            if (doSoftGlowPass && ((x & 3) === 0) && ((y & 3) === 0)) {
              var gx = Math.min(glowW - 1, x >> 2);
              var gIdx = (gy * glowW + gx) * 4;
              var strength = Math.min(1, hl * hl * halInt * 0.85);
              glowData[gIdx] = Math.min(255, Math.round(halR * strength * 255));
              glowData[gIdx + 1] = Math.min(255, Math.round(halG * strength * 255));
              glowData[gIdx + 2] = Math.min(255, Math.round(halB * strength * 255));
              glowData[gIdx + 3] = 255;
            }
          }
        }

        // Optical radial vignette
        var uvX = x * invW;
        if (vigAmt > 0.005) {
          var cx = (uvX - 0.5) * 2;
          var distSq = cx * cx + cy2;
          var vig = 1 - vigAmt * smoothstep(0.35, 1.45, distSq);
          if (vig < 0.48) vig = 0.48;
          ro *= vig;
          go *= vig;
          bo *= vig;
        }

        // Procedural Light Leak (warm / prism, exact HaldClutShader.kt formula)
        if (leakMode === "warm" && uvX > 0.58) {
          var edge = smoothstep(0.60, 1.0, uvX);
          var wave = 0.55 + 0.45 * Math.sin(uvY * 4.2 + 0.7);
          var maskW = edge * edge * wave * 0.52;
          var lr = Math.min(0.65, maskW);
          var lg = Math.min(0.65, (0.38 + 0.3 * uvY) * maskW);
          var lb = Math.min(0.65, (0.1 + 0.12 * uvY) * maskW);
          ro = 1 - (1 - ro) * (1 - lr);
          go = 1 - (1 - go) * (1 - lg);
          bo = 1 - (1 - bo) * (1 - lb);
        } else if (leakMode === "prism") {
          var rightEdge = smoothstep(0.60, 1.0, uvX);
          var leftEdge = smoothstep(0.36, 0.0, uvX) * 0.38;
          if (rightEdge > 0.001 || leftEdge > 0.001) {
            var maskP = rightEdge * rightEdge * 0.48;
            var pr = Math.min(0.60, 0.95 * maskP + 0.25 * leftEdge);
            var pg = Math.min(0.60, 0.42 * maskP + 0.80 * leftEdge);
            var pb = Math.min(0.60, 0.58 * maskP + 0.76 * leftEdge);
            ro = 1 - (1 - ro) * (1 - pr);
            go = 1 - (1 - go) * (1 - pg);
            bo = 1 - (1 - bo) * (1 - pb);
          }
        }

        // Midtone-weighted film grain
        if (grainAmt > 0.005) {
          seed = (seed * 1664525 + 1013904223) | 0;
          var n1 = ((seed >>> 16) & 0xffff) / 32768 - 1;
          var lumaG = 0.2126 * ro + 0.7152 * go + 0.0722 * bo;
          var midW = clamp01(4 * lumaG * (1 - lumaG));
          var amp = grainAmt * 0.12 * (0.25 + 0.75 * midW);
          if (isMono) {
            var monoVal = clamp01(ro + n1 * amp);
            ro = monoVal;
            go = monoVal;
            bo = monoVal;
          } else {
            seed = (seed * 1664525 + 1013904223) | 0;
            var nR = (((seed >>> 16) & 0xffff) / 65536 - 0.5) * 0.35;
            seed = (seed * 1664525 + 1013904223) | 0;
            var nB = (((seed >>> 16) & 0xffff) / 65536 - 0.5) * 0.40;
            ro = clamp01(ro + (n1 + nR) * amp);
            go = clamp01(go + n1 * amp);
            bo = clamp01(bo + (n1 + nB) * amp);
          }
        }

        data[idx] = Math.round(clamp01(ro) * 255);
        data[idx + 1] = Math.round(clamp01(go) * 255);
        data[idx + 2] = Math.round(clamp01(bo) * 255);
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // Soft diffusion / halation blur pass for Cinema Night, Soft Glow & Y2K Digicam
    if (doSoftGlowPass && glowData && typeof document !== "undefined") {
      var glowCanvas = document.createElement("canvas");
      glowCanvas.width = glowW;
      glowCanvas.height = glowH;
      var gCtx = glowCanvas.getContext("2d");
      gCtx.putImageData(new ImageData(glowData, glowW, glowH), 0, 0);
      var blurPx = Math.max(4, Math.round(0.012 * Math.min(outW, outH)));
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = Math.min(0.75, 0.25 + halInt * 0.45);
      if ("filter" in ctx) {
        ctx.filter = "blur(" + blurPx + "px)";
      }
      ctx.drawImage(glowCanvas, 0, 0, outW, outH);
      ctx.restore();
    }

    // Glowing 7-segment quartz date stamp
    if (opts.dateStampEnabled && opts.dateText) {
      drawQuartzStamp(ctx, opts.dateText, outW, outH);
    }

    return targetCanvas;
  }

  /**
   * Procedural fallback editorial scene if the sample JPG cannot load.
   */
  function createFallbackSampleCanvas() {
    var canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 960;
    var ctx = canvas.getContext("2d");
    var sky = ctx.createLinearGradient(0, 0, 0, 960);
    sky.addColorStop(0, "#E8D5C0");
    sky.addColorStop(0.45, "#C7A07A");
    sky.addColorStop(1, "#3A271B");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 640, 960);

    var sun = ctx.createRadialGradient(480, 190, 12, 480, 190, 260);
    sun.addColorStop(0, "rgba(255, 248, 224, 0.95)");
    sun.addColorStop(0.5, "rgba(240, 180, 110, 0.42)");
    sun.addColorStop(1, "rgba(240, 180, 110, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, 640, 640);

    ctx.fillStyle = "#5B4030";
    ctx.fillRect(0, 560, 640, 400);
    ctx.fillStyle = "#F5EDE0";
    ctx.beginPath();
    ctx.arc(320, 680, 92, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8C5835";
    ctx.beginPath();
    ctx.arc(320, 680, 70, 0, Math.PI * 2);
    ctx.fill();
    return canvas;
  }

  var api = {
    FILTER_IDS: FILTER_IDS,
    FILTERS: FILTERS,
    evaluateFilterColor: evaluateFilterColor,
    getFilterLut: getFilterLut,
    formatQuartzDate: formatQuartzDate,
    layoutQuartzSegments: layoutQuartzSegments,
    renderToCanvas: renderToCanvas,
    createFallbackSampleCanvas: createFallbackSampleCanvas
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.RetroHueEngine = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
