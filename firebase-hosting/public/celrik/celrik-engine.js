/* Celrik — 12-Frame Client-Side Flipbook Engine & Pure-JS GIF89a LZW Encoder
 * Zero uploads, zero external dependencies, zero watermarks, zero HTML injection APIs.
 */
(function (global) {
  "use strict";

  var MAX_FRAMES = 12;
  var CANVAS_SIZE = 420;
  var EXPORT_SIZE = 360;
  var PAPER_BG = "#FCFBF7";
  var ONION_PREV = "#E5484D";
  var ONION_NEXT = "#2563EB";
  var GUIDE_COLOR = "rgba(59, 130, 246, 0.34)";

  var STUDIO_PALETTE = [
    "#1E242B",
    "#D93B30",
    "#E5484D",
    "#2563EB",
    "#0D9488",
    "#D97706",
    "#7C3AED",
    "#16A34A",
  ];

  // Build deterministic 256-color GIF palette:
  // 0..215: 6x6x6 RGB web cube; 216..255: paper whites, neutral grays, and studio ink colors.
  var GIF_PALETTE = (function buildGifPalette() {
    var pal = [];
    var levels = [0, 51, 102, 153, 204, 255];
    for (var r = 0; r < 6; r++) {
      for (var g = 0; g < 6; g++) {
        for (var b = 0; b < 6; b++) {
          pal.push([levels[r], levels[g], levels[b]]);
        }
      }
    }
    var extras = [
      [252, 251, 247], // paper #FCFBF7
      [247, 246, 242], // light surface
      [234, 231, 223], // desk mat
      [30, 36, 43],    // sumi ink #1E242B
      [217, 59, 48],   // vermilion #D93B30
      [229, 72, 77],   // coral #E5484D
      [37, 99, 235],   // cobalt #2563EB
      [13, 148, 136],  // teal #0D9488
      [217, 119, 6],   // amber #D97706
      [124, 58, 237],  // violet #7C3AED
      [22, 163, 74],   // pine #16A34A
      [244, 178, 174], // soft coral fill
      [250, 214, 211], // pale pink highlight
      [100, 116, 139], // slate ground line
      [148, 163, 184], // light slate
      [203, 213, 225], // shadow gray
    ];
    for (var i = 0; i < extras.length; i++) {
      pal.push(extras[i]);
    }
    while (pal.length < 256) {
      var idx = pal.length - 216 - extras.length;
      var v = Math.min(255, Math.round((idx / 23) * 240) + 8);
      pal.push([v, v, v]);
    }
    return pal;
  })();

  function nearestColorIndex(r, g, b) {
    // Fast exact hit for paper background
    if (r >= 249 && g >= 248 && b >= 243) return 216;
    var bestIdx = 0;
    var bestDist = 1e9;
    // Check curated extras first (indices 216..255)
    for (var i = 216; i < 256; i++) {
      var p = GIF_PALETTE[i];
      var dr = r - p[0];
      var dg = g - p[1];
      var db = b - p[2];
      var d = dr * dr + dg * dg + db * db;
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
        if (d <= 12) return bestIdx;
      }
    }
    // Check nearest 6x6x6 cube node
    var ri = Math.round(r / 51);
    var gi = Math.round(g / 51);
    var bi = Math.round(b / 51);
    var cubeIdx = ri * 36 + gi * 6 + bi;
    var cp = GIF_PALETTE[cubeIdx];
    var cdr = r - cp[0];
    var cdg = g - cp[1];
    var cdb = b - cp[2];
    var cd = cdr * cdr + cdg * cdg + cdb * cdb;
    if (cd < bestDist) {
      bestIdx = cubeIdx;
    }
    return bestIdx;
  }

  function lzwEncode(indices, minCodeSize) {
    var clearCode = 1 << minCodeSize;
    var eoiCode = clearCode + 1;
    var codeSize = minCodeSize + 1;
    var nextCode = eoiCode + 1;
    var maxCode = 4095;

    // Flat dictionary: key = (prefix << 8) | suffix -> code
    var dict = new Map();
    var out = [];
    var bitBuf = 0;
    var bitCount = 0;

    function emit(code) {
      bitBuf |= code << bitCount;
      bitCount += codeSize;
      while (bitCount >= 8) {
        out.push(bitBuf & 0xff);
        bitBuf >>= 8;
        bitCount -= 8;
      }
    }

    function resetDict() {
      dict.clear();
      codeSize = minCodeSize + 1;
      nextCode = eoiCode + 1;
    }

    emit(clearCode);
    if (indices.length > 0) {
      var prefix = indices[0];
      for (var i = 1; i < indices.length; i++) {
        var k = indices[i];
        var key = (prefix << 8) | k;
        var found = dict.get(key);
        if (found !== undefined) {
          prefix = found;
        } else {
          emit(prefix);
          if (nextCode <= maxCode) {
            dict.set(key, nextCode);
            nextCode++;
            if (nextCode > (1 << codeSize) && codeSize < 12) {
              codeSize++;
            }
          } else {
            emit(clearCode);
            resetDict();
          }
          prefix = k;
        }
      }
      emit(prefix);
    }
    emit(eoiCode);
    if (bitCount > 0) {
      out.push(bitBuf & 0xff);
    }
    return out;
  }

  function encodeGif89a(frameCanvases, fps) {
    var width = EXPORT_SIZE;
    var height = EXPORT_SIZE;
    var delayCs = Math.max(2, Math.round(100 / Math.max(1, fps || 12)));

    var scratch = document.createElement("canvas");
    scratch.width = width;
    scratch.height = height;
    var sctx = scratch.getContext("2d", { willReadFrequently: true });

    var chunks = [];
    function pushBytes(arr) {
      chunks.push(new Uint8Array(arr));
    }
    function writeU16(arr, val) {
      arr.push(val & 0xff, (val >> 8) & 0xff);
    }

    // 1. Header: GIF89a
    pushBytes([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]);

    // 2. Logical Screen Descriptor (Global Color Table = 256 colors -> packed 0xF7)
    var lsd = [];
    writeU16(lsd, width);
    writeU16(lsd, height);
    lsd.push(0xf7, 216, 0x00);
    pushBytes(lsd);

    // 3. Global Color Table (256 * 3 bytes)
    var gct = new Uint8Array(256 * 3);
    for (var c = 0; c < 256; c++) {
      gct[c * 3] = GIF_PALETTE[c][0];
      gct[c * 3 + 1] = GIF_PALETTE[c][1];
      gct[c * 3 + 2] = GIF_PALETTE[c][2];
    }
    chunks.push(gct);

    // 4. NETSCAPE2.0 Infinite Loop Application Extension
    pushBytes([
      0x21, 0xff, 0x0b,
      0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30,
      0x03, 0x01, 0x00, 0x00, 0x00,
    ]);

    // 5. Encode each frame (no onion-skin, no tracing guide, zero watermarks)
    var pixelCount = width * height;
    var indexed = new Uint8Array(pixelCount);
    for (var f = 0; f < frameCanvases.length; f++) {
      sctx.fillStyle = PAPER_BG;
      sctx.fillRect(0, 0, width, height);
      sctx.drawImage(frameCanvases[f], 0, 0, width, height);
      var data = sctx.getImageData(0, 0, width, height).data;
      for (var p = 0; p < pixelCount; p++) {
        var o = p * 4;
        indexed[p] = nearestColorIndex(data[o], data[o + 1], data[o + 2]);
      }

      // Graphic Control Extension
      var gce = [0x21, 0xf9, 0x04, 0x04];
      writeU16(gce, delayCs);
      gce.push(0x00, 0x00);
      pushBytes(gce);

      // Image Descriptor
      var idesc = [0x2c, 0x00, 0x00, 0x00, 0x00];
      writeU16(idesc, width);
      writeU16(idesc, height);
      idesc.push(0x00);
      pushBytes(idesc);

      // LZW Min Code Size = 8 + Sub-blocks
      var lzwBytes = lzwEncode(indexed, 8);
      var frameOut = [0x08];
      var pos = 0;
      while (pos < lzwBytes.length) {
        var len = Math.min(255, lzwBytes.length - pos);
        frameOut.push(len);
        for (var j = 0; j < len; j++) {
          frameOut.push(lzwBytes[pos + j]);
        }
        pos += len;
      }
      frameOut.push(0x00);
      pushBytes(frameOut);
    }

    // 6. GIF Trailer
    pushBytes([0x3b]);

    // Concatenate into single Uint8Array
    var totalLen = 0;
    for (var k = 0; k < chunks.length; k++) totalLen += chunks[k].length;
    var merged = new Uint8Array(totalLen);
    var offset = 0;
    for (var m = 0; m < chunks.length; m++) {
      merged.set(chunks[m], offset);
      offset += chunks[m].length;
    }
    return merged;
  }

  function createBlankFrame() {
    var c = document.createElement("canvas");
    c.width = CANVAS_SIZE;
    c.height = CANVAS_SIZE;
    return {
      canvas: c,
      history: [],
    };
  }

  function cloneFrameCanvas(srcCanvas) {
    var c = document.createElement("canvas");
    c.width = CANVAS_SIZE;
    c.height = CANVAS_SIZE;
    c.getContext("2d").drawImage(srcCanvas, 0, 0);
    return c;
  }

  // Draw the default 6-frame Bouncing Ball demo sample directly into frame canvases
  function createBouncingBallDemo() {
    var specs = [
      { x: 96, y: 120, rx: 32, ry: 32, rot: -0.1, squash: false },
      { x: 146, y: 215, rx: 27, ry: 37, rot: 0.14, squash: false },
      { x: 210, y: 318, rx: 42, ry: 22, rot: 0, squash: true },
      { x: 272, y: 214, rx: 27, ry: 37, rot: -0.14, squash: false },
      { x: 324, y: 122, rx: 32, ry: 32, rot: 0.08, squash: false },
      { x: 212, y: 84, rx: 34, ry: 30, rot: 0, squash: false },
    ];
    var frames = [];
    for (var i = 0; i < specs.length; i++) {
      var f = createBlankFrame();
      var ctx = f.canvas.getContext("2d");
      var s = specs[i];

      // Subtle drafting ground line
      ctx.strokeStyle = "#64748B";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(52, 344);
      ctx.lineTo(368, 344);
      ctx.stroke();

      // Contact shadow
      var heightRatio = Math.max(0.25, 1 - (340 - s.y) / 310);
      ctx.fillStyle = "rgba(148, 163, 184, 0.36)";
      ctx.beginPath();
      ctx.ellipse(s.x, 344, 34 * heightRatio, 6 * heightRatio, 0, 0, Math.PI * 2);
      ctx.fill();

      // Impact motion ticks on squash frame
      if (s.squash) {
        ctx.strokeStyle = "#D93B30";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(s.x - 62, s.y - 16);
        ctx.lineTo(s.x - 48, s.y - 4);
        ctx.moveTo(s.x + 62, s.y - 16);
        ctx.lineTo(s.x + 48, s.y - 4);
        ctx.stroke();
      }

      // Main Celrik ball with coral fill & crisp vermilion outline
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.fillStyle = "#F4B2AE";
      ctx.strokeStyle = "#D93B30";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(0, 0, s.rx, s.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Specular ink arc
      ctx.strokeStyle = "#1E242B";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(-s.rx * 0.2, -s.ry * 0.16, s.rx * 0.42, Math.PI * 1.08, Math.PI * 1.56);
      ctx.stroke();
      ctx.restore();

      frames.push(f);
    }
    return frames;
  }

  // Draw non-exported tracing guide overlay (never included in GIF89a export)
  function drawTracingGuide(ctx, guideId, frameIdx, totalFrames) {
    if (!guideId || guideId === "none") return;
    ctx.save();
    ctx.strokeStyle = GUIDE_COLOR;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 7]);
    ctx.lineCap = "round";

    if (guideId === "bounce") {
      // Parabolic bounce arc + ground line
      ctx.beginPath();
      ctx.moveTo(52, 344);
      ctx.lineTo(368, 344);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(96, 120);
      ctx.quadraticCurveTo(160, 260, 210, 318);
      ctx.quadraticCurveTo(260, 260, 324, 122);
      ctx.stroke();
      var pts = [
        [96, 120], [146, 215], [210, 318],
        [272, 214], [324, 122], [212, 84],
      ];
      var p = pts[frameIdx % pts.length];
      ctx.beginPath();
      ctx.arc(p[0], p[1], 32, 0, Math.PI * 2);
      ctx.stroke();
    } else if (guideId === "walk") {
      // 8-phase simple stick character walk cycle guide
      var phase = ((frameIdx % Math.max(1, totalFrames)) / Math.max(1, totalFrames)) * Math.PI * 2;
      var bob = Math.abs(Math.sin(phase)) * 10;
      var cx = 210;
      var hipY = 236 - bob;
      var shoulderY = 160 - bob;
      var stride = Math.sin(phase) * 44;
      var armSwing = -Math.sin(phase) * 34;

      // Ground line
      ctx.beginPath();
      ctx.moveTo(70, 342);
      ctx.lineTo(350, 342);
      ctx.stroke();

      // Head + Torso
      ctx.beginPath();
      ctx.arc(cx, shoulderY - 30, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, shoulderY - 6);
      ctx.lineTo(cx, hipY);
      // Legs
      ctx.moveTo(cx, hipY);
      ctx.lineTo(cx + stride * 0.55, hipY + 52);
      ctx.lineTo(cx + stride, 340);
      ctx.moveTo(cx, hipY);
      ctx.lineTo(cx - stride * 0.55, hipY + 52);
      ctx.lineTo(cx - stride, 340);
      // Arms
      ctx.moveTo(cx, shoulderY + 12);
      ctx.lineTo(cx + armSwing, shoulderY + 64);
      ctx.moveTo(cx, shoulderY + 12);
      ctx.lineTo(cx - armSwing, shoulderY + 64);
      ctx.stroke();
    }
    ctx.restore();
  }

  function createEngine() {
    var frames = createBouncingBallDemo();
    var currentIndex = 0;
    var tool = "pen";
    var color = STUDIO_PALETTE[0];
    var strokeSize = 7;
    var onionSkin = true;
    var guide = "bounce";
    var fps = 12;
    var playing = false;

    var tintCanvas = document.createElement("canvas");
    tintCanvas.width = CANVAS_SIZE;
    tintCanvas.height = CANVAS_SIZE;
    var tintCtx = tintCanvas.getContext("2d");

    function pushUndoSnapshot() {
      var f = frames[currentIndex];
      if (!f) return;
      var snap = cloneFrameCanvas(f.canvas);
      f.history.push(snap);
      if (f.history.length > 30) {
        f.history.shift();
      }
    }

    function drawTinted(destCtx, srcCanvas, tintHex, alpha) {
      tintCtx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      tintCtx.globalCompositeOperation = "source-over";
      tintCtx.drawImage(srcCanvas, 0, 0);
      tintCtx.globalCompositeOperation = "source-in";
      tintCtx.fillStyle = tintHex;
      tintCtx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      tintCtx.globalCompositeOperation = "source-over";
      destCtx.save();
      destCtx.globalAlpha = alpha;
      destCtx.drawImage(tintCanvas, 0, 0);
      destCtx.restore();
    }

    function renderComposite(targetCanvas) {
      var ctx = targetCanvas.getContext("2d");
      ctx.fillStyle = PAPER_BG;
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      // Faint drafting grid corners
      ctx.save();
      ctx.strokeStyle = "rgba(30, 36, 43, 0.05)";
      ctx.lineWidth = 1;
      for (var g = 60; g < CANVAS_SIZE; g += 60) {
        ctx.beginPath();
        ctx.moveTo(g, 0);
        ctx.lineTo(g, CANVAS_SIZE);
        ctx.moveTo(0, g);
        ctx.lineTo(CANVAS_SIZE, g);
        ctx.stroke();
      }
      ctx.restore();

      if (!playing) {
        drawTracingGuide(ctx, guide, currentIndex, frames.length);
        if (onionSkin && frames.length > 1) {
          var prevIdx = currentIndex > 0 ? currentIndex - 1 : frames.length - 1;
          var nextIdx = currentIndex < frames.length - 1 ? currentIndex + 1 : 0;
          if (prevIdx !== currentIndex) {
            drawTinted(ctx, frames[prevIdx].canvas, ONION_PREV, 0.32);
          }
          if (nextIdx !== currentIndex && nextIdx !== prevIdx) {
            drawTinted(ctx, frames[nextIdx].canvas, ONION_NEXT, 0.24);
          }
        }
      }

      if (frames[currentIndex]) {
        ctx.drawImage(frames[currentIndex].canvas, 0, 0);
      }
    }

    return {
      MAX_FRAMES: MAX_FRAMES,
      CANVAS_SIZE: CANVAS_SIZE,
      STUDIO_PALETTE: STUDIO_PALETTE,
      getState: function () {
        return {
          frames: frames,
          frameCount: frames.length,
          currentIndex: currentIndex,
          tool: tool,
          color: color,
          strokeSize: strokeSize,
          onionSkin: onionSkin,
          guide: guide,
          fps: fps,
          playing: playing,
          canUndo: Boolean(frames[currentIndex] && frames[currentIndex].history.length > 0),
        };
      },
      setTool: function (t) {
        tool = t === "eraser" ? "eraser" : "pen";
      },
      setColor: function (hex) {
        color = hex;
        tool = "pen";
      },
      setStrokeSize: function (sz) {
        strokeSize = sz;
      },
      toggleOnionSkin: function () {
        onionSkin = !onionSkin;
        return onionSkin;
      },
      setGuide: function (g) {
        guide = g;
      },
      setFps: function (nextFps) {
        fps = nextFps;
      },
      setPlaying: function (flag) {
        playing = Boolean(flag);
      },
      selectFrame: function (idx) {
        if (idx >= 0 && idx < frames.length) {
          currentIndex = idx;
        }
      },
      stepFrame: function () {
        currentIndex = (currentIndex + 1) % frames.length;
      },
      addFrame: function () {
        if (frames.length >= MAX_FRAMES) return false;
        frames.splice(currentIndex + 1, 0, createBlankFrame());
        currentIndex++;
        return true;
      },
      duplicateFrame: function () {
        if (frames.length >= MAX_FRAMES) return false;
        var src = frames[currentIndex];
        var copy = {
          canvas: cloneFrameCanvas(src.canvas),
          history: [],
        };
        frames.splice(currentIndex + 1, 0, copy);
        currentIndex++;
        return true;
      },
      deleteFrame: function () {
        if (frames.length <= 1) return false;
        frames.splice(currentIndex, 1);
        if (currentIndex >= frames.length) {
          currentIndex = frames.length - 1;
        }
        return true;
      },
      clearCurrentFrame: function () {
        pushUndoSnapshot();
        var ctx = frames[currentIndex].canvas.getContext("2d");
        ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      },
      undo: function () {
        var f = frames[currentIndex];
        if (!f || f.history.length === 0) return false;
        var prev = f.history.pop();
        var ctx = f.canvas.getContext("2d");
        ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
        ctx.drawImage(prev, 0, 0);
        return true;
      },
      resetDemo: function () {
        playing = false;
        frames = createBouncingBallDemo();
        currentIndex = 0;
        onionSkin = true;
        guide = "bounce";
        fps = 12;
      },
      beginStroke: function (x, y) {
        pushUndoSnapshot();
        var ctx = frames[currentIndex].canvas.getContext("2d");
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (tool === "eraser") {
          ctx.globalCompositeOperation = "destination-out";
          ctx.lineWidth = strokeSize * 2.4;
          ctx.strokeStyle = "rgba(0,0,0,1)";
        } else {
          ctx.globalCompositeOperation = "source-over";
          ctx.lineWidth = strokeSize;
          ctx.strokeStyle = color;
        }
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 0.01, y + 0.01);
        ctx.stroke();
        ctx.restore();
      },
      extendStroke: function (x1, y1, x2, y2) {
        var ctx = frames[currentIndex].canvas.getContext("2d");
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (tool === "eraser") {
          ctx.globalCompositeOperation = "destination-out";
          ctx.lineWidth = strokeSize * 2.4;
          ctx.strokeStyle = "rgba(0,0,0,1)";
        } else {
          ctx.globalCompositeOperation = "source-over";
          ctx.lineWidth = strokeSize;
          ctx.strokeStyle = color;
        }
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      },
      getFrameThumbnailDataUrl: function (idx) {
        var f = frames[idx];
        if (!f) return "";
        var mini = document.createElement("canvas");
        mini.width = 72;
        mini.height = 72;
        var mctx = mini.getContext("2d");
        mctx.fillStyle = PAPER_BG;
        mctx.fillRect(0, 0, 72, 72);
        mctx.drawImage(f.canvas, 0, 0, 72, 72);
        return mini.toDataURL("image/png");
      },
      renderComposite: renderComposite,
      exportGif: function () {
        var canvases = frames.map(function (f) {
          return f.canvas;
        });
        var bytes = encodeGif89a(canvases, fps);
        return {
          bytes: bytes,
          blob: new Blob([bytes], { type: "image/gif" }),
          frameCount: frames.length,
          fps: fps,
          width: EXPORT_SIZE,
          height: EXPORT_SIZE,
        };
      },
    };
  }

  global.CelrikEngine = {
    createEngine: createEngine,
    encodeGif89a: encodeGif89a,
  };
})(window);
