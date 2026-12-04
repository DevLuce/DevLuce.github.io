/**
 * TwinSpool — Zero-XSS Interactive Controller for Tool #1 (35mm Film Look & Quartz Date)
 * and Tool #2 (1080x1920 Half-Frame 2-Cut Diptych Composer).
 * Supports all 6 locales (en, ko, ja, es, de, zh-Hant) via pure DOM APIs.
 */
(function () {
  "use strict";

  var E = window.TwinSpoolEngine;
  if (!E) return;

  var I18N = {
    en: {
      sampleDay: "Daylight Sample",
      sampleNight: "Night Neon Sample",
      uploadPhoto: "Select Local Photo",
      compareHold: "Hold for Original",
      downloadJpg: "Download JPEG (Clean)",
      downloadPng: "Download PNG (Clean)",
      statusReady: "100% browser local — 0 bytes uploaded.",
      statusDeveloped: "Developed locally with {stock} ({w}x{h}px).",
      statusSaved: "Saved {file} cleanly (0 URL watermarks).",
      statusLoaded: "Loaded local photo ({w}x{h}px) — 0 bytes uploaded.",
      statusErr: "Could not decode image file. Try JPEG, PNG, or WebP.",
      stampOn: "STAMP ON",
      stampOff: "STAMP OFF",
      dipStatus: "1080x1920 9:16 35mm diptych ready — {stock}.",
      dipSwapped: "Swapped Frame 1/2 and Frame 2/2.",
      dipSamples: "Loaded built-in 2-cut sample pair."
    },
    ko: {
      sampleDay: "주간 샘플 불러오기",
      sampleNight: "야간 할레이션 샘플",
      uploadPhoto: "기기 사진 선택",
      compareHold: "길게 눌러 원본 비교",
      downloadJpg: "JPEG 저장 (워터마크 0)",
      downloadPng: "PNG 저장 (워터마크 0)",
      statusReady: "100% 브라우저 로컬 처리 — 서버 업로드 0바이트.",
      statusDeveloped: "{stock} 로컬 현상 완료 ({w}×{h}px).",
      statusSaved: "{file} 저장 완료 (URL 워터마크 0건).",
      statusLoaded: "로컬 사진 불러옴 ({w}×{h}px) — 서버 전송 0바이트.",
      statusErr: "이미지를 읽을 수 없습니다. JPEG, PNG, WebP 파일을 선택하세요.",
      stampOn: "날짜 ON",
      stampOff: "날짜 OFF",
      dipStatus: "1080×1920 9:16 35mm 딥티크 준비 완료 — {stock}.",
      dipSwapped: "상단 1/2 컷과 하단 2/2 컷을 교체했습니다.",
      dipSamples: "내장 2컷 샘플 페어를 불러왔습니다."
    },
    ja: {
      sampleDay: "昼光サンプル",
      sampleNight: "夜景ハレーション見本",
      uploadPhoto: "端末の写真を選択",
      compareHold: "長押しでオリジナル比較",
      downloadJpg: "JPEG保存 (透かしゼロ)",
      downloadPng: "PNG保存 (透かしゼロ)",
      statusReady: "100%ブラウザ内処理 — サーバー送信0バイト。",
      statusDeveloped: "{stock} を端末内で現像しました ({w}×{h}px)。",
      statusSaved: "{file} を保存しました (URL透かしゼロ)。",
      statusLoaded: "写真を読み込みました ({w}×{h}px) — 送信0バイト。",
      statusErr: "画像を読み込めませんでした。JPEG・PNG・WebPをお試しください。",
      stampOn: "日付 ON",
      stampOff: "日付 OFF",
      dipStatus: "1080×1920 9:16 35mmディプティック完成 — {stock}。",
      dipSwapped: "上段1/2と下段2/2を入れ替えました。",
      dipSamples: "内蔵2コマサンプルを読み込みました。"
    },
    es: {
      sampleDay: "Muestra Diurna",
      sampleNight: "Muestra Nocturna",
      uploadPhoto: "Elegir Foto Local",
      compareHold: "Mantén para Original",
      downloadJpg: "Descargar JPEG Limpio",
      downloadPng: "Descargar PNG Limpio",
      statusReady: "100% local en tu navegador — 0 bytes subidos.",
      statusDeveloped: "Revelado local con {stock} ({w}x{h}px).",
      statusSaved: "{file} guardado sin marcas de agua.",
      statusLoaded: "Foto cargada ({w}x{h}px) — 0 bytes subidos.",
      statusErr: "No se pudo leer la imagen. Usa JPEG, PNG o WebP.",
      stampOn: "FECHA ON",
      stampOff: "FECHA OFF",
      dipStatus: "Díptico 35mm 1080x1920 9:16 listo — {stock}.",
      dipSwapped: "Tomas 1/2 y 2/2 intercambiadas.",
      dipSamples: "Par de muestra de 2 tomas cargado."
    },
    de: {
      sampleDay: "Tageslicht-Beispiel",
      sampleNight: "Nacht-Halation-Beispiel",
      uploadPhoto: "Lokales Foto wählen",
      compareHold: "Halten für Original",
      downloadJpg: "JPEG speichern (Sauber)",
      downloadPng: "PNG speichern (Sauber)",
      statusReady: "100% lokal im Browser — 0 Bytes Upload.",
      statusDeveloped: "Lokal entwickelt mit {stock} ({w}x{h}px).",
      statusSaved: "{file} ohne URL-Wasserzeichen gespeichert.",
      statusLoaded: "Foto geladen ({w}x{h}px) — 0 Bytes Upload.",
      statusErr: "Bild konnte nicht gelesen werden. Nutze JPEG, PNG oder WebP.",
      stampOn: "DATUM AN",
      stampOff: "DATUM AUS",
      dipStatus: "1080x1920 9:16 35mm-Diptychon bereit — {stock}.",
      dipSwapped: "Bild 1/2 und Bild 2/2 getauscht.",
      dipSamples: "Integriertes 2-Cut-Beispielpaar geladen."
    },
    "zh-hant": {
      sampleDay: "日光範例",
      sampleNight: "夜景光暈範例",
      uploadPhoto: "選擇本機相片",
      compareHold: "按住比對原圖",
      downloadJpg: "下載 JPEG (無浮水印)",
      downloadPng: "下載 PNG (無浮水印)",
      statusReady: "100% 瀏覽器本機運算 — 伺服器上傳 0 位元組。",
      statusDeveloped: "已本機沖洗 {stock} ({w}×{h}px)。",
      statusSaved: "已儲存 {file}（無任何網址浮水印）。",
      statusLoaded: "已載入本機相片 ({w}×{h}px) — 0 上傳。",
      statusErr: "無法讀取圖片，請選擇 JPEG、PNG 或 WebP。",
      stampOn: "日期 開",
      stampOff: "日期 關",
      dipStatus: "1080×1920 9:16 35mm 雙聯照就緒 — {stock}。",
      dipSwapped: "已交換上格 1/2 與下格 2/2。",
      dipSamples: "已載入內建雙格範例相片。"
    }
  };

  function fmt(template, vars) {
    var out = template;
    Object.keys(vars).forEach(function (k) {
      out = out.split("{" + k + "}").join(String(vars[k]));
    });
    return out;
  }

  function loadLocalFile(file, onOk, onErr) {
    if (!file || !file.type || file.type.indexOf("image/") !== 0) {
      onErr();
      return;
    }
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      URL.revokeObjectURL(url);
      onOk(img);
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      onErr();
    };
    img.src = url;
  }

  function triggerDownload(canvas, filename, mime, quality) {
    var link = document.createElement("a");
    link.download = filename;
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) return;
        var objUrl = URL.createObjectURL(blob);
        link.href = objUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(function () { URL.revokeObjectURL(objUrl); }, 1500);
      }, mime, quality);
    } else {
      link.href = canvas.toDataURL(mime, quality);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  function buildStockButtons(container, activeStockId, onSelect) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    E.STOCK_IDS.forEach(function (id) {
      var stock = E.STOCKS[id];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stock-chip" + (id === activeStockId ? " is-active" : "");
      btn.setAttribute("data-stock", id);
      btn.setAttribute("aria-pressed", id === activeStockId ? "true" : "false");

      var swatch = document.createElement("span");
      swatch.className = "stock-swatch";
      swatch.setAttribute("aria-hidden", "true");
      swatch.style.background = "linear-gradient(180deg, " + stock.accentHex + " 0%, " + stock.bandHex + " 100%)";

      var meta = document.createElement("span");
      meta.className = "stock-meta";

      var nameEl = document.createElement("span");
      nameEl.className = "stock-name";
      nameEl.textContent = stock.name;

      var subEl = document.createElement("span");
      subEl.className = "stock-sub";
      subEl.textContent = "ISO " + stock.iso;

      meta.appendChild(nameEl);
      meta.appendChild(subEl);
      btn.appendChild(swatch);
      btn.appendChild(meta);

      btn.addEventListener("click", function () {
        onSelect(id);
      });
      container.appendChild(btn);
    });
  }

  function syncStockButtons(container, activeStockId) {
    var btns = container.querySelectorAll(".stock-chip");
    for (var i = 0; i < btns.length; i++) {
      var isAct = btns[i].getAttribute("data-stock") === activeStockId;
      btns[i].classList.toggle("is-active", isAct);
      btns[i].setAttribute("aria-pressed", isAct ? "true" : "false");
    }
  }

  // Initialize Tool #1: 35mm Film Look & 7-Segment Quartz Date Stamp Previewer
  function initFilmTool(root, t) {
    var canvas = root.querySelector('[data-role="film-canvas"]');
    var stage = root.querySelector('[data-role="film-stage"]');
    var stockGrid = root.querySelector('[data-role="film-stocks"]');
    var fileInput = root.querySelector('[data-role="film-file"]');
    var uploadBtn = root.querySelector('[data-role="film-upload-btn"]');
    var sampleDayBtn = root.querySelector('[data-role="film-sample-day"]');
    var sampleNightBtn = root.querySelector('[data-role="film-sample-night"]');
    var grainSlider = root.querySelector('[data-role="film-grain"]');
    var grainVal = root.querySelector('[data-role="film-grain-val"]');
    var stampToggle = root.querySelector('[data-role="film-stamp-toggle"]');
    var dateInput = root.querySelector('[data-role="film-date-input"]');
    var dateFormat = root.querySelector('[data-role="film-date-format"]');
    var stampPreview = root.querySelector('[data-role="film-stamp-preview"]');
    var compareBtn = root.querySelector('[data-role="film-compare"]');
    var dlJpgBtn = root.querySelector('[data-role="film-dl-jpg"]');
    var dlPngBtn = root.querySelector('[data-role="film-dl-png"]');
    var readoutEl = root.querySelector('[data-role="film-readout"]');
    var statusEl = root.querySelector('[data-role="film-status"]');
    var deepLinkEl = root.querySelector('[data-role="film-deeplink"]');

    if (!canvas || !stockGrid) return;

    var state = {
      source: E.createSampleCanvas("daylight"),
      stockId: "daylight_200",
      grainPercent: 22,
      dateStampEnabled: true,
      dateIso: dateInput ? dateInput.value || "2026-12-04" : "2026-12-04",
      dateFormat: dateFormat ? dateFormat.value || "yy_mm_dd" : "yy_mm_dd",
      comparing: false
    };

    function updateReadout() {
      var stock = E.STOCKS[state.stockId];
      var stampText = E.formatQuartzDate(state.dateIso, state.dateFormat);
      if (stampPreview) stampPreview.textContent = stampText;
      if (grainVal) grainVal.textContent = state.grainPercent + "%";
      if (stampToggle) {
        stampToggle.setAttribute("aria-pressed", state.dateStampEnabled ? "true" : "false");
        stampToggle.textContent = state.dateStampEnabled ? t.stampOn : t.stampOff;
      }
      if (readoutEl) {
        readoutEl.textContent = stock.name + " · ISO " + stock.iso + " · " + canvas.width + "×" + canvas.height;
      }
      if (deepLinkEl) {
        deepLinkEl.setAttribute("href", "twinspool://stock/" + state.stockId);
      }
    }

    function render(quietStatus) {
      var stampText = E.formatQuartzDate(state.dateIso, state.dateFormat);
      E.developToCanvas(state.source, canvas, {
        stockId: state.stockId,
        grainPercent: state.grainPercent,
        dateStampEnabled: state.dateStampEnabled,
        dateText: stampText,
        maxEdge: 1200,
        bypass: state.comparing
      });
      updateReadout();
      if (!quietStatus && statusEl) {
        statusEl.textContent = fmt(t.statusDeveloped, {
          stock: E.STOCKS[state.stockId].name,
          w: canvas.width,
          h: canvas.height
        });
      }
    }

    buildStockButtons(stockGrid, state.stockId, function (id) {
      state.stockId = id;
      var defGrain = Math.round(E.STOCKS[id].params.grainAmount * 100);
      state.grainPercent = defGrain;
      if (grainSlider) grainSlider.value = String(defGrain);
      syncStockButtons(stockGrid, id);
      render(false);
    });

    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener("click", function () { fileInput.click(); });
      fileInput.addEventListener("change", function () {
        var f = fileInput.files && fileInput.files[0];
        if (!f) return;
        loadLocalFile(f, function (img) {
          state.source = img;
          render(true);
          if (statusEl) {
            statusEl.textContent = fmt(t.statusLoaded, { w: img.naturalWidth, h: img.naturalHeight });
          }
        }, function () {
          if (statusEl) statusEl.textContent = t.statusErr;
        });
      });
    }

    if (stage) {
      stage.addEventListener("dragover", function (ev) {
        ev.preventDefault();
        stage.classList.add("is-dragover");
      });
      stage.addEventListener("dragleave", function () {
        stage.classList.remove("is-dragover");
      });
      stage.addEventListener("drop", function (ev) {
        ev.preventDefault();
        stage.classList.remove("is-dragover");
        var f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
        if (!f) return;
        loadLocalFile(f, function (img) {
          state.source = img;
          render(true);
          if (statusEl) {
            statusEl.textContent = fmt(t.statusLoaded, { w: img.naturalWidth, h: img.naturalHeight });
          }
        }, function () {
          if (statusEl) statusEl.textContent = t.statusErr;
        });
      });
    }

    if (sampleDayBtn) {
      sampleDayBtn.addEventListener("click", function () {
        state.source = E.createSampleCanvas("daylight");
        if (state.stockId === "night_800t") {
          state.stockId = "daylight_200";
          state.grainPercent = 22;
          if (grainSlider) grainSlider.value = "22";
          syncStockButtons(stockGrid, state.stockId);
        }
        render(false);
      });
    }

    if (sampleNightBtn) {
      sampleNightBtn.addEventListener("click", function () {
        state.source = E.createSampleCanvas("night");
        state.stockId = "night_800t";
        state.grainPercent = 38;
        if (grainSlider) grainSlider.value = "38";
        syncStockButtons(stockGrid, state.stockId);
        render(false);
      });
    }

    if (grainSlider) {
      grainSlider.addEventListener("input", function () {
        state.grainPercent = Number(grainSlider.value);
        render(false);
      });
    }

    if (stampToggle) {
      stampToggle.addEventListener("click", function () {
        state.dateStampEnabled = !state.dateStampEnabled;
        render(false);
      });
    }

    if (dateInput) {
      dateInput.addEventListener("change", function () {
        state.dateIso = dateInput.value || "2026-12-04";
        render(false);
      });
    }

    if (dateFormat) {
      dateFormat.addEventListener("change", function () {
        state.dateFormat = dateFormat.value || "yy_mm_dd";
        render(false);
      });
    }

    if (compareBtn) {
      var startCompare = function () { state.comparing = true; render(true); };
      var endCompare = function () { if (state.comparing) { state.comparing = false; render(true); } };
      compareBtn.addEventListener("pointerdown", startCompare);
      compareBtn.addEventListener("pointerup", endCompare);
      compareBtn.addEventListener("pointerleave", endCompare);
      compareBtn.addEventListener("pointercancel", endCompare);
      compareBtn.addEventListener("keydown", function (ev) {
        if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); startCompare(); }
      });
      compareBtn.addEventListener("keyup", endCompare);
    }

    function exportClean(ext, mime, quality) {
      var exportCanvas = document.createElement("canvas");
      var stampText = E.formatQuartzDate(state.dateIso, state.dateFormat);
      E.developToCanvas(state.source, exportCanvas, {
        stockId: state.stockId,
        grainPercent: state.grainPercent,
        dateStampEnabled: state.dateStampEnabled,
        dateText: stampText,
        maxEdge: 2048
      });
      var filename = "twinspool-" + state.stockId + "." + ext;
      triggerDownload(exportCanvas, filename, mime, quality);
      if (statusEl) {
        statusEl.textContent = fmt(t.statusSaved, { file: filename });
      }
    }

    if (dlJpgBtn) {
      dlJpgBtn.addEventListener("click", function () { exportClean("jpg", "image/jpeg", 0.94); });
    }
    if (dlPngBtn) {
      dlPngBtn.addEventListener("click", function () { exportClean("png", "image/png"); });
    }

    render(true);
    if (statusEl) statusEl.textContent = t.statusReady;
  }

  // Initialize Tool #2: 1080x1920 Half-Frame 2-Cut Diptych Composer
  function initDiptychTool(root, t) {
    var canvas = root.querySelector('[data-role="dip-canvas"]');
    var stockGrid = root.querySelector('[data-role="dip-stocks"]');
    var fileTop = root.querySelector('[data-role="dip-file-top"]');
    var fileBot = root.querySelector('[data-role="dip-file-bot"]');
    var btnTop = root.querySelector('[data-role="dip-btn-top"]');
    var btnBot = root.querySelector('[data-role="dip-btn-bot"]');
    var btnSwaps = root.querySelectorAll('[data-role="dip-swap"]');
    var btnSample = root.querySelector('[data-role="dip-sample"]');
    var grainSlider = root.querySelector('[data-role="dip-grain"]');
    var grainVal = root.querySelector('[data-role="dip-grain-val"]');
    var stampToggle = root.querySelector('[data-role="dip-stamp-toggle"]');
    var dateInput = root.querySelector('[data-role="dip-date-input"]');
    var dlPngBtn = root.querySelector('[data-role="dip-dl-png"]');
    var dlJpgBtn = root.querySelector('[data-role="dip-dl-jpg"]');
    var readoutEl = root.querySelector('[data-role="dip-readout"]');
    var statusEl = root.querySelector('[data-role="dip-status"]');

    if (!canvas || !stockGrid) return;

    var state = {
      topSource: E.createSampleCanvas("pair_a"),
      bottomSource: E.createSampleCanvas("pair_b"),
      stockId: "daylight_200",
      grainPercent: 22,
      dateStampEnabled: true,
      dateIso: dateInput ? dateInput.value || "2026-12-04" : "2026-12-04"
    };

    function render(customStatus) {
      var stampText = E.formatQuartzDate(state.dateIso, "yy_mm_dd");
      E.renderDiptych1080x1920(state.topSource, state.bottomSource, canvas, {
        stockId: state.stockId,
        grainPercent: state.grainPercent,
        dateStampEnabled: state.dateStampEnabled,
        dateText: stampText,
        frameA: "01A",
        frameB: "02A"
      });
      if (grainVal) grainVal.textContent = state.grainPercent + "%";
      if (stampToggle) {
        stampToggle.setAttribute("aria-pressed", state.dateStampEnabled ? "true" : "false");
        stampToggle.textContent = state.dateStampEnabled ? t.stampOn : t.stampOff;
      }
      if (readoutEl) {
        readoutEl.textContent = E.STOCKS[state.stockId].edgeCode + " · 01A / 02A · 1080×1920";
      }
      if (statusEl) {
        statusEl.textContent = customStatus || fmt(t.dipStatus, { stock: E.STOCKS[state.stockId].name });
      }
    }

    buildStockButtons(stockGrid, state.stockId, function (id) {
      state.stockId = id;
      var defGrain = Math.round(E.STOCKS[id].params.grainAmount * 100);
      state.grainPercent = defGrain;
      if (grainSlider) grainSlider.value = String(defGrain);
      syncStockButtons(stockGrid, id);
      render();
    });

    if (btnTop && fileTop) {
      btnTop.addEventListener("click", function () { fileTop.click(); });
      fileTop.addEventListener("change", function () {
        var f = fileTop.files && fileTop.files[0];
        if (!f) return;
        loadLocalFile(f, function (img) {
          state.topSource = img;
          render(fmt(t.statusLoaded, { w: img.naturalWidth, h: img.naturalHeight }));
        }, function () {
          if (statusEl) statusEl.textContent = t.statusErr;
        });
      });
    }

    if (btnBot && fileBot) {
      btnBot.addEventListener("click", function () { fileBot.click(); });
      fileBot.addEventListener("change", function () {
        var f = fileBot.files && fileBot.files[0];
        if (!f) return;
        loadLocalFile(f, function (img) {
          state.bottomSource = img;
          render(fmt(t.statusLoaded, { w: img.naturalWidth, h: img.naturalHeight }));
        }, function () {
          if (statusEl) statusEl.textContent = t.statusErr;
        });
      });
    }

    for (var sw = 0; sw < btnSwaps.length; sw++) {
      btnSwaps[sw].addEventListener("click", function () {
        var tmp = state.topSource;
        state.topSource = state.bottomSource;
        state.bottomSource = tmp;
        render(t.dipSwapped);
      });
    }

    if (btnSample) {
      btnSample.addEventListener("click", function () {
        state.topSource = E.createSampleCanvas("pair_a");
        state.bottomSource = E.createSampleCanvas("pair_b");
        render(t.dipSamples);
      });
    }

    if (grainSlider) {
      grainSlider.addEventListener("input", function () {
        state.grainPercent = Number(grainSlider.value);
        render();
      });
    }

    if (stampToggle) {
      stampToggle.addEventListener("click", function () {
        state.dateStampEnabled = !state.dateStampEnabled;
        render();
      });
    }

    if (dateInput) {
      dateInput.addEventListener("change", function () {
        state.dateIso = dateInput.value || "2026-12-04";
        render();
      });
    }

    if (dlPngBtn) {
      dlPngBtn.addEventListener("click", function () {
        var fn = "twinspool-diptych-1080x1920-" + state.stockId + ".png";
        triggerDownload(canvas, fn, "image/png");
        if (statusEl) statusEl.textContent = fmt(t.statusSaved, { file: fn });
      });
    }

    if (dlJpgBtn) {
      dlJpgBtn.addEventListener("click", function () {
        var fn = "twinspool-diptych-1080x1920-" + state.stockId + ".jpg";
        triggerDownload(canvas, fn, "image/jpeg", 0.94);
        if (statusEl) statusEl.textContent = fmt(t.statusSaved, { file: fn });
      });
    }

    render();
  }

  // Initialize inline Tool #1 / Tool #2 tabs on localized pages (/ko/, /ja/, /es/, /de/, /zh-hant/)
  function initInlineTabs() {
    var tabButtons = document.querySelectorAll('[data-tool-tab]');
    if (!tabButtons.length) return;
    var panes = document.querySelectorAll('[data-tool-pane]');

    function activate(tabName) {
      for (var i = 0; i < tabButtons.length; i++) {
        var active = tabButtons[i].getAttribute("data-tool-tab") === tabName;
        tabButtons[i].classList.toggle("is-active", active);
        tabButtons[i].setAttribute("aria-selected", active ? "true" : "false");
      }
      for (var j = 0; j < panes.length; j++) {
        var match = panes[j].getAttribute("data-tool-pane") === tabName;
        panes[j].hidden = !match;
      }
    }

    for (var k = 0; k < tabButtons.length; k++) {
      tabButtons[k].addEventListener("click", function () {
        activate(this.getAttribute("data-tool-tab"));
      });
    }

    if (window.location.hash === "#diptych") {
      activate("diptych");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    var t = I18N[lang] || I18N.en;

    var filmRoots = document.querySelectorAll('[data-workbench="film"]');
    for (var i = 0; i < filmRoots.length; i++) {
      initFilmTool(filmRoots[i], t);
    }

    var dipRoots = document.querySelectorAll('[data-workbench="diptych"]');
    for (var j = 0; j < dipRoots.length; j++) {
      initDiptychTool(dipRoots[j], t);
    }

    initInlineTabs();
  });
})();
