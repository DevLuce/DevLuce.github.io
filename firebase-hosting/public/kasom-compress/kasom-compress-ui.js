/* Kasom Compress Browser Local Image Compressor UI Controller
 * 6-language UI (en, ko, ja, es, de, zh-hant), Light/Dark Frost theme toggle,
 * Zero-XSS DOM construction (createElement + textContent only).
 */
(function () {
  "use strict";

  var THEME_KEY = "krimpo-theme"; // kept after the rename so saved theme choices survive
  var MAX_BATCH = 5;

  var I18N = {
    en: {
      doneCount: "{n} compressed locally",
      download: "Download",
      downloadAll: "Download All",
      preview: "Preview",
      remove: "Remove",
      exifStrippedGps: "EXIF & GPS Stripped",
      exifStrippedClean: "EXIF Stripped",
      optimalKept: "Already Optimal",
      pngNote: "PNG is lossless — resize long edge or switch to WebP/JPEG for smaller files.",
      lossyNote: "Re-encoded in your browser via HTML5 Canvas. EXIF & GPS headers removed.",
      previewTitle: "Compressed Preview: {name}",
      sampleLoaded: "Sample image compressed locally — 0 bytes sent to any server.",
      filesAdded: "Compressed {n} image(s) locally.",
      maxBatchToast: "Up to 5 images per browser batch. First 5 loaded.",
      unsupportedToast: "Please choose a valid JPEG, PNG, WebP, or GIF image.",
      errorToast: "Could not decode this image in your browser.",
      webpFallback: "WebP export is unavailable in this browser; switched to JPEG.",
    },
    ko: {
      doneCount: "{n}개 로컬 압축 완료",
      download: "다운로드",
      downloadAll: "모두 다운로드",
      preview: "미리보기",
      remove: "제거",
      exifStrippedGps: "EXIF·GPS 제거됨",
      exifStrippedClean: "EXIF 제거됨",
      optimalKept: "이미 최적",
      pngNote: "PNG는 무손실 포맷입니다. 긴 변을 줄이거나 WebP·JPEG로 바꾸면 용량이 크게 줄어듭니다.",
      lossyNote: "브라우저 HTML5 Canvas에서 재인코딩되어 EXIF·GPS 메타데이터가 자동 제거됩니다.",
      previewTitle: "압축 결과 미리보기: {name}",
      sampleLoaded: "샘플 이미지를 브라우저 로컬에서 압축했습니다 (서버 전송 0바이트).",
      filesAdded: "{n}개 이미지를 로컬에서 압축했습니다.",
      maxBatchToast: "브라우저 배치는 최대 5장까지 지원합니다. 앞 5장을 불러왔습니다.",
      unsupportedToast: "JPEG, PNG, WebP, GIF 이미지 파일을 선택해 주세요.",
      errorToast: "브라우저에서 이 이미지를 디코딩할 수 없습니다.",
      webpFallback: "현재 브라우저에서 WebP 인코딩을 지원하지 않아 JPEG로 전환했습니다.",
    },
    ja: {
      doneCount: "{n}件をローカル圧縮完了",
      download: "保存",
      downloadAll: "すべて保存",
      preview: "プレビュー",
      remove: "削除",
      exifStrippedGps: "EXIF・GPS削除済",
      exifStrippedClean: "EXIF削除済",
      optimalKept: "最適済み",
      pngNote: "PNGは可逆形式です。長辺リサイズまたはWebP・JPEGへの変更でさらに軽量化できます。",
      lossyNote: "HTML5 Canvasでブラウザ内再エンコードし、EXIF・GPSメタデータを自動除去します。",
      previewTitle: "圧縮結果プレビュー: {name}",
      sampleLoaded: "サンプル画像をブラウザ内で圧縮しました（サーバー送信0バイト）。",
      filesAdded: "{n}件の画像をローカルで圧縮しました。",
      maxBatchToast: "ブラウザ一括処理は最大5枚までです。先頭5枚を読み込みました。",
      unsupportedToast: "JPEG・PNG・WebP・GIF画像ファイルを選択してください。",
      errorToast: "この画像はブラウザでデコードできませんでした。",
      webpFallback: "このブラウザはWebP書き出し非対応のためJPEGに切り替えました。",
    },
    es: {
      doneCount: "{n} archivo(s) comprimido(s)",
      download: "Descargar",
      downloadAll: "Descargar todo",
      preview: "Vista previa",
      remove: "Quitar",
      exifStrippedGps: "EXIF y GPS borrados",
      exifStrippedClean: "EXIF borrado",
      optimalKept: "Ya óptimo",
      pngNote: "PNG es sin pérdida: reduce el lado largo o cambia a WebP/JPEG para menor peso.",
      lossyNote: "Recodificado en HTML5 Canvas dentro de tu navegador; EXIF y GPS eliminados.",
      previewTitle: "Vista previa comprimida: {name}",
      sampleLoaded: "Imagen de muestra comprimida en local (0 bytes enviados al servidor).",
      filesAdded: "{n} imagen(es) comprimida(s) en local.",
      maxBatchToast: "Hasta 5 imágenes por lote en navegador. Se cargaron las 5 primeras.",
      unsupportedToast: "Elige una imagen válida en formato JPEG, PNG, WebP o GIF.",
      errorToast: "No se pudo decodificar esta imagen en el navegador.",
      webpFallback: "WebP no está disponible en este navegador; se cambió a JPEG.",
    },
    de: {
      doneCount: "{n} Datei(en) lokal komprimiert",
      download: "Laden",
      downloadAll: "Alle laden",
      preview: "Vorschau",
      remove: "Entfernen",
      exifStrippedGps: "EXIF & GPS entfernt",
      exifStrippedClean: "EXIF entfernt",
      optimalKept: "Bereits optimal",
      pngNote: "PNG ist verlustfrei — Kantenlänge reduzieren oder WebP/JPEG für kleinere Dateien wählen.",
      lossyNote: "Lokal im Browser per HTML5 Canvas neu kodiert; EXIF- und GPS-Daten entfernt.",
      previewTitle: "Komprimierte Vorschau: {name}",
      sampleLoaded: "Beispielbild lokal im Browser komprimiert (0 Bytes an Server gesendet).",
      filesAdded: "{n} Bild(er) lokal komprimiert.",
      maxBatchToast: "Maximal 5 Bilder pro Browser-Stapel. Erste 5 geladen.",
      unsupportedToast: "Bitte eine gültige JPEG-, PNG-, WebP- oder GIF-Datei wählen.",
      errorToast: "Dieses Bild konnte im Browser nicht dekodiert werden.",
      webpFallback: "WebP-Export wird nicht unterstützt; auf JPEG umgestellt.",
    },
    "zh-hant": {
      doneCount: "已完成 {n} 張本機壓縮",
      download: "下載",
      downloadAll: "全部下載",
      preview: "預覽",
      remove: "移除",
      exifStrippedGps: "已移除 EXIF・GPS",
      exifStrippedClean: "已移除 EXIF",
      optimalKept: "已最佳化",
      pngNote: "PNG 為無損格式；可縮小長邊尺寸或改選 WebP／JPEG 以大幅減少容量。",
      lossyNote: "透過瀏覽器 HTML5 Canvas 重新編碼，自動移除 EXIF 與 GPS 定位中繼資料。",
      previewTitle: "壓縮結果預覽：{name}",
      sampleLoaded: "已於瀏覽器本機完成範例圖壓縮（零位元組上傳伺服器）。",
      filesAdded: "已於本機壓縮 {n} 張圖片。",
      maxBatchToast: "瀏覽器批次上限為 5 張，已載入前 5 張圖片。",
      unsupportedToast: "請選擇有效的 JPEG、PNG、WebP 或 GIF 圖片檔案。",
      errorToast: "瀏覽器無法解碼此圖片檔案。",
      webpFallback: "此瀏覽器不支援 WebP 編碼，已自動切換為 JPEG。",
    },
  };

  function initThemeToggle() {
    var html = document.documentElement;
    var saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }
    if (saved === "dark" || saved === "light") {
      html.setAttribute("data-theme", saved);
    }

    var btns = document.querySelectorAll('[data-role="theme-toggle"]');
    function syncPressed() {
      var isDark = html.getAttribute("data-theme") === "dark";
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute("aria-pressed", isDark ? "true" : "false");
      }
    }
    syncPressed();

    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener("click", function () {
        var next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        try {
          window.localStorage.setItem(THEME_KEY, next);
        } catch (_) {
          // Ignore storage restrictions
        }
        syncPressed();
      });
    }
  }

  function initCompressor() {
    var root = document.getElementById("kasom-compress-tool");
    if (!root || !window.KasomCompressEngine) return;

    var Engine = window.KasomCompressEngine;
    var lang = root.getAttribute("data-lang") || "en";
    var T = I18N[lang] || I18N.en;

    var dropzone = root.querySelector('[data-role="dropzone"]');
    var fileInput = root.querySelector('[data-role="file-input"]');
    var chooseBtn = root.querySelector('[data-role="choose-btn"]');
    var samplePhotoBtn = root.querySelector('[data-role="sample-photo-btn"]');
    var sampleScreenBtn = root.querySelector('[data-role="sample-screen-btn"]');
    var clearBtn = root.querySelector('[data-role="clear-btn"]');
    var formatBtns = Array.prototype.slice.call(root.querySelectorAll("[data-format]"));
    var edgeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-max-edge]"));
    var qualitySlider = root.querySelector('[data-role="quality-slider"]');
    var qualityVal = root.querySelector('[data-role="quality-value"]');
    var qualityNote = root.querySelector('[data-role="quality-note"]');
    var summaryBox = root.querySelector('[data-role="receipt-summary"]');
    var summaryCount = root.querySelector('[data-role="summary-count"]');
    var summaryBytes = root.querySelector('[data-role="summary-bytes"]');
    var summaryPct = root.querySelector('[data-role="summary-pct"]');
    var downloadAllBtn = root.querySelector('[data-role="download-all-btn"]');
    var shelfList = root.querySelector('[data-role="shelf-list"]');
    var previewPanel = root.querySelector('[data-role="preview-panel"]');
    var previewTitle = root.querySelector('[data-role="preview-title"]');
    var previewImg = root.querySelector('[data-role="preview-img"]');
    var toastEl = root.querySelector('[data-role="toast"]');

    var state = {
      format: "image/webp",
      quality: 80,
      maxEdge: 1920,
      items: [], // { id, name, blob, exifInfo, result, objectUrl }
      previewId: null,
      nextId: 1,
      toastTimer: 0,
      recompressTimer: 0,
    };

    if (!Engine.supportsMime("image/webp")) {
      state.format = "image/jpeg";
    }

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      window.clearTimeout(state.toastTimer);
      state.toastTimer = window.setTimeout(function () {
        toastEl.hidden = true;
      }, 3600);
    }

    function revokeItemUrl(item) {
      if (item && item.objectUrl) {
        try {
          URL.revokeObjectURL(item.objectUrl);
        } catch (_) {
          // Ignore
        }
        item.objectUrl = null;
      }
    }

    function syncControlUi() {
      for (var i = 0; i < formatBtns.length; i++) {
        var isSel = formatBtns[i].getAttribute("data-format") === state.format;
        formatBtns[i].classList.toggle("is-active", isSel);
        formatBtns[i].setAttribute("aria-pressed", isSel ? "true" : "false");
      }
      for (var j = 0; j < edgeBtns.length; j++) {
        var isEdge = Number(edgeBtns[j].getAttribute("data-max-edge") || "0") === state.maxEdge;
        edgeBtns[j].classList.toggle("is-active", isEdge);
        edgeBtns[j].setAttribute("aria-pressed", isEdge ? "true" : "false");
      }
      var isPng = state.format === "image/png";
      if (qualitySlider) {
        qualitySlider.value = String(state.quality);
        qualitySlider.disabled = isPng;
      }
      if (qualityVal) {
        qualityVal.textContent = isPng ? "Lossless" : state.quality + "%";
      }
      if (qualityNote) {
        qualityNote.textContent = isPng ? T.pngNote : T.lossyNote;
      }
    }

    function triggerDownload(url, filename) {
      var a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    function renderPreview() {
      if (!previewPanel || !previewImg) return;
      var active = null;
      for (var i = 0; i < state.items.length; i++) {
        if (state.items[i].id === state.previewId && state.items[i].result) {
          active = state.items[i];
          break;
        }
      }
      if (!active && state.items.length > 0 && state.items[0].result) {
        active = state.items[0];
        state.previewId = active.id;
      }
      if (!active || !active.objectUrl) {
        previewPanel.hidden = true;
        return;
      }
      previewPanel.hidden = false;
      if (previewTitle) {
        previewTitle.textContent = T.previewTitle.replace("{name}", active.result.outputName);
      }
      previewImg.setAttribute("src", active.objectUrl);
      previewImg.setAttribute("alt", active.result.outputName);
      previewImg.setAttribute("width", String(active.result.width));
      previewImg.setAttribute("height", String(active.result.height));
    }

    function renderList() {
      if (!shelfList || !summaryBox) return;
      while (shelfList.firstChild) {
        shelfList.removeChild(shelfList.firstChild);
      }

      if (clearBtn) clearBtn.disabled = state.items.length === 0;

      if (state.items.length === 0) {
        summaryBox.hidden = true;
        shelfList.hidden = true;
        renderPreview();
        return;
      }

      var totalBefore = 0;
      var totalAfter = 0;
      var readyCount = 0;

      for (var i = 0; i < state.items.length; i++) {
        var item = state.items[i];
        var res = item.result;
        if (!res) continue;

        readyCount++;
        totalBefore += res.beforeBytes;
        totalAfter += res.afterBytes;

        var card = document.createElement("article");
        card.className = "shelf-card";
        card.setAttribute("data-item-id", String(item.id));

        var thumbWrap = document.createElement("div");
        thumbWrap.className = "shelf-card__thumb";
        var thumbImg = document.createElement("img");
        thumbImg.setAttribute("src", item.objectUrl || "");
        thumbImg.setAttribute("alt", res.outputName);
        thumbImg.setAttribute("width", String(res.width));
        thumbImg.setAttribute("height", String(res.height));
        thumbWrap.appendChild(thumbImg);
        card.appendChild(thumbWrap);

        var body = document.createElement("div");
        body.className = "shelf-card__body";

        var topRow = document.createElement("div");
        topRow.className = "shelf-card__top";

        var nameSpan = document.createElement("span");
        nameSpan.className = "shelf-card__name";
        nameSpan.textContent = res.outputName;
        topRow.appendChild(nameSpan);

        var fmtBadge = document.createElement("span");
        fmtBadge.className = "receipt-badge receipt-badge--fmt";
        fmtBadge.textContent = res.formatLabel;
        topRow.appendChild(fmtBadge);

        var exifBadge = document.createElement("span");
        exifBadge.className = "receipt-badge receipt-badge--exif";
        exifBadge.textContent =
          res.exifInfo && (res.exifInfo.hasExif || res.exifInfo.hasGps)
            ? T.exifStrippedGps
            : T.exifStrippedClean;
        topRow.appendChild(exifBadge);

        body.appendChild(topRow);

        var metaRow = document.createElement("div");
        metaRow.className = "shelf-card__meta tabular";

        var bytesSpan = document.createElement("span");
        bytesSpan.textContent =
          Engine.formatBytes(res.beforeBytes) + " → " + Engine.formatBytes(res.afterBytes);
        metaRow.appendChild(bytesSpan);

        var pctBadge = document.createElement("span");
        if (res.isAlreadyOptimal) {
          pctBadge.className = "receipt-badge receipt-badge--optimal";
          pctBadge.textContent = T.optimalKept;
        } else {
          pctBadge.className = "receipt-badge receipt-badge--saved";
          pctBadge.textContent = "-" + Math.max(1, res.savedPct) + "%";
        }
        metaRow.appendChild(pctBadge);

        var dimSpan = document.createElement("span");
        dimSpan.textContent = res.width + "×" + res.height;
        metaRow.appendChild(dimSpan);

        body.appendChild(metaRow);
        card.appendChild(body);

        var actions = document.createElement("div");
        actions.className = "shelf-card__actions";

        var prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "kr-btn kr-btn--sm";
        prevBtn.textContent = T.preview;
        prevBtn.setAttribute("data-action", "preview");
        prevBtn.setAttribute("data-item-id", String(item.id));
        actions.appendChild(prevBtn);

        var dlLink = document.createElement("a");
        dlLink.className = "kr-btn kr-btn--sm kr-btn--primary";
        dlLink.setAttribute("href", item.objectUrl || "#");
        dlLink.setAttribute("download", res.outputName);
        dlLink.setAttribute("data-role", "item-download");
        dlLink.textContent = T.download;
        actions.appendChild(dlLink);

        var rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "kr-btn kr-btn--sm";
        rmBtn.textContent = T.remove;
        rmBtn.setAttribute("data-action", "remove");
        rmBtn.setAttribute("data-item-id", String(item.id));
        actions.appendChild(rmBtn);

        card.appendChild(actions);
        shelfList.appendChild(card);
      }

      if (readyCount > 0) {
        var totalSaved = totalBefore - totalAfter;
        var totalPct = totalBefore > 0 ? Math.round((totalSaved / totalBefore) * 100) : 0;
        summaryBox.hidden = false;
        shelfList.hidden = false;
        if (summaryCount) summaryCount.textContent = T.doneCount.replace("{n}", String(readyCount));
        if (summaryBytes) {
          summaryBytes.textContent =
            Engine.formatBytes(totalBefore) + " → " + Engine.formatBytes(totalAfter);
        }
        if (summaryPct) {
          if (totalAfter >= totalBefore) {
            summaryPct.className = "receipt-badge receipt-badge--optimal";
            summaryPct.textContent = T.optimalKept;
          } else {
            summaryPct.className = "receipt-badge receipt-badge--saved";
            summaryPct.textContent = "-" + Math.max(1, totalPct) + "%";
          }
        }
        if (downloadAllBtn) {
          downloadAllBtn.textContent = T.downloadAll;
          downloadAllBtn.hidden = readyCount < 2;
        }
      } else {
        summaryBox.hidden = true;
        shelfList.hidden = true;
      }

      renderPreview();
    }

    async function recompressAll() {
      if (!state.items.length) return;
      for (var i = 0; i < state.items.length; i++) {
        var item = state.items[i];
        try {
          var res = await Engine.compressItem(item, {
            format: state.format,
            quality: state.quality,
            maxEdge: state.maxEdge,
          });
          revokeItemUrl(item);
          item.result = res;
          item.objectUrl = URL.createObjectURL(res.blob);
        } catch (_) {
          showToast(T.errorToast);
        }
      }
      renderList();
    }

    function scheduleRecompress() {
      window.clearTimeout(state.recompressTimer);
      state.recompressTimer = window.setTimeout(function () {
        recompressAll();
      }, 90);
    }

    async function ingestFiles(fileList) {
      var arr = Array.prototype.slice.call(fileList || []).filter(function (f) {
        return f && f.type && f.type.indexOf("image/") === 0;
      });
      if (!arr.length) {
        showToast(T.unsupportedToast);
        return;
      }
      var remaining = MAX_BATCH - state.items.length;
      if (remaining <= 0) {
        // Replace existing batch cleanly when full
        clearAll();
        remaining = MAX_BATCH;
      }
      if (arr.length > remaining) {
        arr = arr.slice(0, remaining);
        showToast(T.maxBatchToast);
      }

      var added = 0;
      for (var i = 0; i < arr.length; i++) {
        var f = arr[i];
        try {
          var buf = await f.arrayBuffer();
          var exifInfo = Engine.inspectExif(buf);
          var entry = {
            id: state.nextId++,
            name: f.name || "image-" + (i + 1) + ".png",
            blob: f,
            exifInfo: exifInfo,
            result: null,
            objectUrl: null,
          };
          var res = await Engine.compressItem(entry, {
            format: state.format,
            quality: state.quality,
            maxEdge: state.maxEdge,
          });
          entry.result = res;
          entry.objectUrl = URL.createObjectURL(res.blob);
          state.items.push(entry);
          state.previewId = entry.id;
          added++;
        } catch (_) {
          showToast(T.errorToast);
        }
      }
      renderList();
      if (added > 0) {
        showToast(T.filesAdded.replace("{n}", String(added)));
      }
    }

    async function loadDemo(kind) {
      try {
        var sample = await Engine.generateDemoSample(kind);
        var entry = {
          id: state.nextId++,
          name: sample.name,
          blob: sample.blob,
          exifInfo: sample.exifInfo,
          result: null,
          objectUrl: null,
        };
        if (state.items.length >= MAX_BATCH) {
          revokeItemUrl(state.items.shift());
        }
        var res = await Engine.compressItem(entry, {
          format: state.format,
          quality: state.quality,
          maxEdge: state.maxEdge,
        });
        entry.result = res;
        entry.objectUrl = URL.createObjectURL(res.blob);
        state.items.push(entry);
        state.previewId = entry.id;
        renderList();
        showToast(T.sampleLoaded);
      } catch (_) {
        showToast(T.errorToast);
      }
    }

    function clearAll() {
      for (var i = 0; i < state.items.length; i++) {
        revokeItemUrl(state.items[i]);
      }
      state.items = [];
      state.previewId = null;
      if (fileInput) fileInput.value = "";
      renderList();
    }

    if (chooseBtn && fileInput) {
      chooseBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        fileInput.click();
      });
    }

    if (dropzone && fileInput) {
      dropzone.addEventListener("click", function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest("button")) return;
        fileInput.click();
      });
      dropzone.addEventListener("dragover", function (ev) {
        ev.preventDefault();
        dropzone.classList.add("is-dragover");
      });
      dropzone.addEventListener("dragleave", function () {
        dropzone.classList.remove("is-dragover");
      });
      dropzone.addEventListener("drop", function (ev) {
        ev.preventDefault();
        dropzone.classList.remove("is-dragover");
        if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files.length) {
          ingestFiles(ev.dataTransfer.files);
        }
      });
    }

    if (fileInput) {
      fileInput.addEventListener("change", function () {
        if (fileInput.files && fileInput.files.length) {
          ingestFiles(fileInput.files);
          fileInput.value = "";
        }
      });
    }

    document.addEventListener("paste", function (ev) {
      if (!ev.clipboardData || !ev.clipboardData.files || !ev.clipboardData.files.length) return;
      var imgs = Array.prototype.slice.call(ev.clipboardData.files).filter(function (f) {
        return f && f.type && f.type.indexOf("image/") === 0;
      });
      if (imgs.length) {
        ingestFiles(imgs);
      }
    });

    if (samplePhotoBtn) {
      samplePhotoBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        loadDemo("photo");
      });
    }
    if (sampleScreenBtn) {
      sampleScreenBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        loadDemo("screen");
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", clearAll);
    }

    for (var fi = 0; fi < formatBtns.length; fi++) {
      formatBtns[fi].addEventListener("click", function () {
        var fmt = this.getAttribute("data-format");
        if (fmt === "image/webp" && !Engine.supportsMime("image/webp")) {
          showToast(T.webpFallback);
          state.format = "image/jpeg";
        } else {
          state.format = fmt;
        }
        syncControlUi();
        scheduleRecompress();
      });
    }

    for (var ei = 0; ei < edgeBtns.length; ei++) {
      edgeBtns[ei].addEventListener("click", function () {
        state.maxEdge = Number(this.getAttribute("data-max-edge") || "0");
        syncControlUi();
        scheduleRecompress();
      });
    }

    if (qualitySlider) {
      qualitySlider.addEventListener("input", function () {
        state.quality = Number(qualitySlider.value) || 80;
        syncControlUi();
        scheduleRecompress();
      });
    }

    if (downloadAllBtn) {
      downloadAllBtn.addEventListener("click", function () {
        for (var i = 0; i < state.items.length; i++) {
          var it = state.items[i];
          if (it.objectUrl && it.result) {
            triggerDownload(it.objectUrl, it.result.outputName);
          }
        }
      });
    }

    if (shelfList) {
      shelfList.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-action]") : null;
        if (!btn) return;
        var action = btn.getAttribute("data-action");
        var id = Number(btn.getAttribute("data-item-id") || "0");
        if (action === "preview") {
          state.previewId = id;
          renderPreview();
        } else if (action === "remove") {
          for (var i = 0; i < state.items.length; i++) {
            if (state.items[i].id === id) {
              revokeItemUrl(state.items[i]);
              state.items.splice(i, 1);
              break;
            }
          }
          if (state.previewId === id) {
            state.previewId = state.items.length ? state.items[0].id : null;
          }
          renderList();
        }
      });
    }

    window.addEventListener("beforeunload", function () {
      for (var i = 0; i < state.items.length; i++) {
        revokeItemUrl(state.items[i]);
      }
    });

    syncControlUi();
    renderList();
  }

  function boot() {
    initThemeToggle();
    initCompressor();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
