/* Kasom Compress Browser Local Image Compressor Engine
 * 100% client-side HTML5 Canvas compression, resizing, EXIF/GPS detection & stripping.
 * Zero server uploads, zero external dependencies, zero unsafe HTML APIs.
 */
(function (global) {
  "use strict";

  var FORMAT_META = {
    "image/webp": { ext: "webp", label: "WEBP", lossy: true },
    "image/jpeg": { ext: "jpg", label: "JPEG", lossy: true },
    "image/png": { ext: "png", label: "PNG", lossy: false },
  };

  function formatBytes(bytes) {
    var n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / (1024 * 1024)).toFixed(2) + " MB";
  }

  function supportsMime(mime) {
    try {
      var c = document.createElement("canvas");
      c.width = 2;
      c.height = 2;
      var url = c.toDataURL(mime);
      return url.indexOf("data:" + mime) === 0;
    } catch (_) {
      return false;
    }
  }

  /**
   * Scans JPEG APP1 segments (0xFFE1 + "Exif\0\0") to detect embedded EXIF / GPS markers
   * before Canvas re-encoding strips all metadata chunks cleanly.
   */
  function inspectExif(arrayBuffer) {
    var result = { hasExif: false, hasGps: false };
    if (!arrayBuffer || arrayBuffer.byteLength < 12) return result;
    var view = new DataView(arrayBuffer);
    if (view.getUint16(0, false) !== 0xffd8) return result;

    var offset = 2;
    var maxOffset = Math.min(view.byteLength - 4, 262144);
    while (offset < maxOffset) {
      if (view.getUint8(offset) !== 0xff) break;
      var marker = view.getUint8(offset + 1);
      if (marker === 0xda || marker === 0xd9) break;
      var segLen = view.getUint16(offset + 2, false);
      if (segLen < 2 || offset + 2 + segLen > view.byteLength) break;

      if (marker === 0xe1 && segLen >= 10) {
        var sig =
          String.fromCharCode(
            view.getUint8(offset + 4),
            view.getUint8(offset + 5),
            view.getUint8(offset + 6),
            view.getUint8(offset + 7)
          );
        if (sig === "Exif") {
          result.hasExif = true;
          var tiffStart = offset + 10;
          if (tiffStart + 8 < view.byteLength) {
            var little = view.getUint16(tiffStart, false) === 0x4949;
            var ifdOffset = view.getUint32(tiffStart + 4, little);
            var dirStart = tiffStart + ifdOffset;
            if (dirStart + 2 < view.byteLength) {
              var entries = view.getUint16(dirStart, little);
              for (var i = 0; i < entries; i++) {
                var entryOff = dirStart + 2 + i * 12;
                if (entryOff + 12 > view.byteLength) break;
                var tag = view.getUint16(entryOff, little);
                if (tag === 0x8825) {
                  result.hasGps = true;
                  break;
                }
              }
            }
          }
        }
      }
      offset += 2 + segLen;
    }
    return result;
  }

  /**
   * Injects a tiny synthetic EXIF + GPS IFD APP1 segment into a JPEG Uint8Array
   * for the built-in offline demo sample so users see real EXIF/GPS detection & stripping.
   */
  function injectDemoExifMarker(jpegBytes) {
    if (!jpegBytes || jpegBytes.length < 4 || jpegBytes[0] !== 0xff || jpegBytes[1] !== 0xd8) {
      return jpegBytes;
    }
    // Minimal valid big-endian TIFF header + 1 IFD0 entry (tag 0x8825 GPSInfo pointer)
    var app1 = new Uint8Array([
      0xff, 0xe1,
      0x00, 0x26, // segment length = 38 bytes
      0x45, 0x78, 0x69, 0x66, 0x00, 0x00, // "Exif\0\0"
      0x4d, 0x4d, 0x00, 0x2a, // Big-endian TIFF ("MM", 42)
      0x00, 0x00, 0x00, 0x08, // IFD0 offset = 8
      0x00, 0x01, // 1 entry
      0x88, 0x25, 0x00, 0x04, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x1a, // GPSInfo tag
      0x00, 0x00, 0x00, 0x00, // next IFD = 0
      0x00, 0x00, // padding
    ]);
    var out = new Uint8Array(jpegBytes.length + app1.length);
    out[0] = 0xff;
    out[1] = 0xd8;
    out.set(app1, 2);
    out.set(jpegBytes.subarray(2), 2 + app1.length);
    return out;
  }

  function decodeBlobToImage(blob) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(blob);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Image decode failed"));
      };
      img.src = url;
    });
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise(function (resolve, reject) {
      var q = FORMAT_META[mime] && FORMAT_META[mime].lossy ? quality : undefined;
      canvas.toBlob(
        function (blob) {
          if (!blob) {
            reject(new Error("Canvas encoding failed"));
            return;
          }
          resolve(blob);
        },
        mime,
        q
      );
    });
  }

  function computeTargetSize(srcW, srcH, maxEdge) {
    var limit = Number(maxEdge) || 0;
    if (!limit || Math.max(srcW, srcH) <= limit) {
      return { width: srcW, height: srcH };
    }
    var scale = limit / Math.max(srcW, srcH);
    return {
      width: Math.max(1, Math.round(srcW * scale)),
      height: Math.max(1, Math.round(srcH * scale)),
    };
  }

  function buildOutputName(origName, ext) {
    var base = String(origName || "image").replace(/\.[^./\\]+$/, "");
    base = base.replace(/[^a-zA-Z0-9._\-\u3000-\u9FFF\uAC00-\uD7A3]+/g, "-").replace(/^-+|-+$/g, "");
    if (!base) base = "kasom-compress-image";
    return base + "-kasom-compress." + ext;
  }

  /**
   * Compresses a single local image File/Blob via HTML5 Canvas.
   * Re-encoding onto Canvas strips all EXIF/GPS/camera APP markers automatically.
   */
  async function compressItem(item, options) {
    var requestedMime = FORMAT_META[options.format] ? options.format : "image/webp";
    var actualMime = requestedMime;
    if (requestedMime === "image/webp" && !supportsMime("image/webp")) {
      actualMime = "image/jpeg";
    }
    var meta = FORMAT_META[actualMime];
    var quality = Math.min(0.95, Math.max(0.4, (Number(options.quality) || 80) / 100));
    var maxEdge = Number(options.maxEdge) || 0;

    var img = await decodeBlobToImage(item.blob);
    var srcW = img.naturalWidth || img.width;
    var srcH = img.naturalHeight || img.height;
    var dims = computeTargetSize(srcW, srcH, maxEdge);

    var canvas = document.createElement("canvas");
    canvas.width = dims.width;
    canvas.height = dims.height;
    var ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2D Canvas unavailable");

    if (actualMime === "image/jpeg") {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, dims.width, dims.height);
    } else {
      ctx.clearRect(0, 0, dims.width, dims.height);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, dims.width, dims.height);

    var outBlob = await canvasToBlob(canvas, actualMime, quality);
    var beforeBytes = item.blob.size;
    var afterBytes = outBlob.size;
    var savedBytes = beforeBytes - afterBytes;
    var savedPct = beforeBytes > 0 ? Math.round((savedBytes / beforeBytes) * 100) : 0;
    var isAlreadyOptimal = afterBytes >= beforeBytes;

    return {
      blob: outBlob,
      mime: actualMime,
      ext: meta.ext,
      formatLabel: meta.label,
      outputName: buildOutputName(item.name, meta.ext),
      srcWidth: srcW,
      srcHeight: srcH,
      width: dims.width,
      height: dims.height,
      beforeBytes: beforeBytes,
      afterBytes: afterBytes,
      savedBytes: savedBytes,
      savedPct: savedPct,
      isAlreadyOptimal: isAlreadyOptimal,
      exifInfo: item.exifInfo || { hasExif: false, hasGps: false },
      exifStripped: true,
    };
  }

  /**
   * Generates a realistic high-detail procedural demo image locally in the browser
   * (zero external network fetches) so users can test real compression receipts in 1 click.
   */
  async function generateDemoSample(kind) {
    var isPhoto = kind !== "screen";
    var w = isPhoto ? 1600 : 1440;
    var h = isPhoto ? 1200 : 900;
    var canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext("2d");

    if (isPhoto) {
      // Coastal architectural sunset scene with rich fine-grain photographic texture
      var sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
      sky.addColorStop(0, "#1D4E89");
      sky.addColorStop(0.55, "#6AA9D8");
      sky.addColorStop(1, "#F4D6B0");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      var sea = ctx.createLinearGradient(0, h * 0.56, 0, h);
      sea.addColorStop(0, "#1E6F8E");
      sea.addColorStop(0.45, "#154A66");
      sea.addColorStop(1, "#0B2638");
      ctx.fillStyle = sea;
      ctx.fillRect(0, h * 0.56, w, h * 0.44);

      // Sun glow
      var sun = ctx.createRadialGradient(w * 0.72, h * 0.34, 10, w * 0.72, h * 0.34, 340);
      sun.addColorStop(0, "rgba(255, 248, 224, 0.95)");
      sun.addColorStop(0.4, "rgba(255, 212, 148, 0.42)");
      sun.addColorStop(1, "rgba(255, 212, 148, 0)");
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, w, h);

      // Limestone pavilion silhouette & warm facade
      ctx.fillStyle = "#E8DFD1";
      ctx.fillRect(w * 0.14, h * 0.36, w * 0.48, h * 0.32);
      ctx.fillStyle = "#C7BBA8";
      ctx.fillRect(w * 0.14, h * 0.36, w * 0.48, 24);
      ctx.fillStyle = "#2C3E50";
      for (var c = 0; c < 4; c++) {
        ctx.fillRect(w * (0.18 + c * 0.11), h * 0.43, w * 0.08, h * 0.19);
      }

      // Deterministic fine-grain photographic detail for realistic high-bitrate source
      var imgData = ctx.getImageData(0, 0, w, h);
      var data = imgData.data;
      var seed = 20261211;
      for (var i = 0; i < data.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        var delta = ((seed >>> 24) & 31) - 16;
        data[i] = Math.max(0, Math.min(255, data[i] + delta));
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + delta));
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + delta));
      }
      ctx.putImageData(imgData, 0, 0);

      var rawBlob = await canvasToBlob(canvas, "image/jpeg", 0.98);
      var rawBuf = await rawBlob.arrayBuffer();
      var withExif = injectDemoExifMarker(new Uint8Array(rawBuf));
      var finalBlob = new Blob([withExif], { type: "image/jpeg" });
      return {
        name: "sample-coastal-photo.jpg",
        blob: finalBlob,
        exifInfo: inspectExif(finalBlob.size ? withExif.buffer : rawBuf),
      };
    }

    // High-detail desktop UI screenshot sample (PNG)
    var bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#DCE8FA");
    bg.addColorStop(0.5, "#EEF5FA");
    bg.addColorStop(1, "#D2EFEA");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Floating frosted cards + subtle pixel texture
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.fillRect(180, 120, 1080, 660);
    ctx.fillStyle = "#1D63DC";
    ctx.fillRect(230, 180, 320, 64);
    ctx.fillStyle = "#0B875B";
    ctx.fillRect(580, 180, 220, 64);
    ctx.fillStyle = "#6D28D9";
    ctx.fillRect(830, 180, 220, 64);

    for (var row = 0; row < 5; row++) {
      var y = 290 + row * 86;
      ctx.fillStyle = row % 2 === 0 ? "#F1F5F9" : "#E2E8F0";
      ctx.fillRect(230, y, 980, 64);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(260, y + 22, 340 + (row * 53) % 240, 18);
    }

    var pngData = ctx.getImageData(0, 0, w, h);
    var p = pngData.data;
    var s2 = 1234567;
    for (var j = 0; j < p.length; j += 4) {
      s2 = (s2 * 1664525 + 1013904223) >>> 0;
      var d2 = ((s2 >>> 26) & 7) - 3;
      p[j] = Math.max(0, Math.min(255, p[j] + d2));
      p[j + 1] = Math.max(0, Math.min(255, p[j + 1] + d2));
      p[j + 2] = Math.max(0, Math.min(255, p[j + 2] + d2));
    }
    ctx.putImageData(pngData, 0, 0);

    var pngBlob = await canvasToBlob(canvas, "image/png");
    return {
      name: "sample-desktop-screen.png",
      blob: pngBlob,
      exifInfo: { hasExif: false, hasGps: false },
    };
  }

  global.KasomCompressEngine = {
    FORMAT_META: FORMAT_META,
    formatBytes: formatBytes,
    supportsMime: supportsMime,
    inspectExif: inspectExif,
    compressItem: compressItem,
    generateDemoSample: generateDemoSample,
  };
})(window);
