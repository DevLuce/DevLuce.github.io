/**
 * RetroHue — Zero-XSS Interactive Controller for the 1-Tap HTML5 Canvas Retro Photo Editor.
 * Supports all 6 locales (en, ko, ja, es, de, zh-Hant) using pure DOM APIs only.
 */
(function () {
  "use strict";

  var E = window.RetroHueEngine;
  if (!E) return;

  var SAMPLE_URL = "/retrohue/assets/editorial-cafe-sample.jpg";

  var I18N = {
    en: {
      statusReady: "100% browser local — 0 bytes uploaded.",
      statusRendered: "{filter} · {intensity}% ({w}×{h}px) — 0 bytes uploaded.",
      statusLoaded: "Loaded local photo ({w}×{h}px) — 0 bytes uploaded.",
      statusSample: "Loaded built-in Editorial Cafe sample photo.",
      statusSaved: "Saved {file} cleanly (0 watermarks).",
      statusErr: "Could not read image. Try JPEG, PNG, or WebP.",
      compareOn: "Showing Original",
      compareBtn: "Before / After",
      compareActive: "Viewing Original",
      stampOn: "Date ON",
      stampOff: "Date OFF",
      themeLight: "Switch to Warm Parchment light theme",
      themeDark: "Switch to Warm Espresso dark theme"
    },
    ko: {
      statusReady: "100% 브라우저 로컬 처리 — 서버 업로드 0바이트.",
      statusRendered: "{filter} · {intensity}% ({w}×{h}px) — 업로드 0바이트.",
      statusLoaded: "로컬 사진 불러옴 ({w}×{h}px) — 서버 전송 0바이트.",
      statusSample: "내장 에디토리얼 카페 샘플 사진을 불러왔습니다.",
      statusSaved: "{file} 저장 완료 (워터마크 0건).",
      statusErr: "이미지를 읽을 수 없습니다. JPEG, PNG, WebP 파일을 선택하세요.",
      compareOn: "원본 보기",
      compareBtn: "원본 비교",
      compareActive: "원본 표시 중",
      stampOn: "날짜 ON",
      stampOff: "날짜 OFF",
      themeLight: "Warm Parchment 라이트 테마로 전환",
      themeDark: "Warm Espresso 다크 테마로 전환"
    },
    ja: {
      statusReady: "100%ブラウザ内処理 — サーバー送信0バイト。",
      statusRendered: "{filter} · {intensity}% ({w}×{h}px) — 送信0バイト。",
      statusLoaded: "写真を読み込みました ({w}×{h}px) — 送信0バイト。",
      statusSample: "内蔵カフェサンプル写真を読み込みました。",
      statusSaved: "{file} を保存しました（透かしゼロ）。",
      statusErr: "画像を読み込めませんでした。JPEG・PNG・WebPをお試しください。",
      compareOn: "オリジナル表示",
      compareBtn: "ビフォー / アフター",
      compareActive: "オリジナル表示中",
      stampOn: "日付 ON",
      stampOff: "日付 OFF",
      themeLight: "Warm Parchment ライトテーマへ切替",
      themeDark: "Warm Espresso ダークテーマへ切替"
    },
    es: {
      statusReady: "100% local en tu navegador — 0 bytes subidos.",
      statusRendered: "{filter} · {intensity}% ({w}×{h}px) — 0 bytes subidos.",
      statusLoaded: "Foto local cargada ({w}×{h}px) — 0 bytes subidos.",
      statusSample: "Foto de muestra editorial cargada.",
      statusSaved: "{file} guardado limpio (sin marcas de agua).",
      statusErr: "No se pudo leer la imagen. Usa JPEG, PNG o WebP.",
      compareOn: "Original",
      compareBtn: "Antes / Después",
      compareActive: "Viendo Original",
      stampOn: "Fecha ON",
      stampOff: "Fecha OFF",
      themeLight: "Cambiar a tema claro Warm Parchment",
      themeDark: "Cambiar a tema oscuro Warm Espresso"
    },
    de: {
      statusReady: "100% lokal im Browser — 0 Bytes Upload.",
      statusRendered: "{filter} · {intensity}% ({w}×{h}px) — 0 Bytes Upload.",
      statusLoaded: "Lokales Foto geladen ({w}×{h}px) — 0 Bytes Upload.",
      statusSample: "Redaktionelles Café-Beispielfoto geladen.",
      statusSaved: "{file} sauber gespeichert (ohne Wasserzeichen).",
      statusErr: "Bild konnte nicht gelesen werden. Nutze JPEG, PNG oder WebP.",
      compareOn: "Original",
      compareBtn: "Vorher / Nachher",
      compareActive: "Originalansicht",
      stampOn: "Datum AN",
      stampOff: "Datum AUS",
      themeLight: "Zu hellem Warm-Parchment-Design wechseln",
      themeDark: "Zu dunklem Warm-Espresso-Design wechseln"
    },
    "zh-hant": {
      statusReady: "100% 瀏覽器本機處理 — 伺服器上傳 0 位元組。",
      statusRendered: "{filter} · {intensity}% ({w}×{h}px) — 0 上傳。",
      statusLoaded: "已載入本機相片 ({w}×{h}px) — 0 位元組上傳。",
      statusSample: "已載入內建咖啡館範例相片。",
      statusSaved: "已儲存 {file}（零浮水印）。",
      statusErr: "無法讀取圖片，請選擇 JPEG、PNG 或 WebP。",
      compareOn: "原圖對比",
      compareBtn: "原圖對比",
      compareActive: "顯示原圖中",
      stampOn: "日期 開",
      stampOff: "日期 關",
      themeLight: "切換至 Warm Parchment 淺色主題",
      themeDark: "切換至 Warm Espresso 深色主題"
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

  function buildFilterStrip(container, activeId, onSelect) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    E.FILTER_IDS.forEach(function (id) {
      var f = E.FILTERS[id];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-tile" + (id === activeId ? " is-active" : "");
      btn.setAttribute("data-filter", id);
      btn.setAttribute("aria-pressed", id === activeId ? "true" : "false");

      var wrap = document.createElement("span");
      wrap.className = "filter-tile__img-wrap";

      var img = document.createElement("img");
      img.className = "filter-tile__img";
      img.src = f.thumb;
      img.alt = f.name;
      img.width = 160;
      img.height = 160;
      img.loading = "lazy";
      wrap.appendChild(img);

      if (f.isSignature) {
        var dot = document.createElement("span");
        dot.className = "filter-tile__dot";
        dot.setAttribute("aria-hidden", "true");
        wrap.appendChild(dot);
      }

      var label = document.createElement("span");
      label.className = "filter-tile__name";
      label.textContent = f.name;

      btn.appendChild(wrap);
      btn.appendChild(label);

      btn.addEventListener("click", function () {
        onSelect(id);
      });
      container.appendChild(btn);
    });
  }

  function syncFilterStrip(container, activeId) {
    var tiles = container.querySelectorAll(".filter-tile");
    for (var i = 0; i < tiles.length; i++) {
      var active = tiles[i].getAttribute("data-filter") === activeId;
      tiles[i].classList.toggle("is-active", active);
      tiles[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function syncSegmented(buttons, attr, activeValue) {
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute(attr) === activeValue;
      buttons[i].classList.toggle("is-active", active);
      buttons[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function initThemeToggle(t) {
    var btn = document.querySelector('[data-role="theme-toggle"]');
    if (!btn) return;
    var root = document.documentElement;
    function syncBtn() {
      var isLight = root.getAttribute("data-theme") === "light";
      btn.setAttribute("aria-label", isLight ? t.themeDark : t.themeLight);
      btn.setAttribute("aria-pressed", isLight ? "true" : "false");
    }
    btn.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "light";
      if (isLight) {
        root.removeAttribute("data-theme");
      } else {
        root.setAttribute("data-theme", "light");
      }
      syncBtn();
    });
    syncBtn();
  }

  function initEditor(root, t) {
    var canvas = root.querySelector('[data-role="editor-canvas"]');
    var stage = root.querySelector('[data-role="editor-stage"]');
    var strip = root.querySelector('[data-role="filter-strip"]');
    var hud = root.querySelector('[data-role="filter-hud"]');
    var comparePill = root.querySelector('[data-role="compare-pill"]');
    var activeNameEl = root.querySelector('[data-role="active-name"]');
    var dimsEl = root.querySelector('[data-role="canvas-dims"]');
    var statusEl = root.querySelector('[data-role="editor-status"]');

    var fileInput = root.querySelector('[data-role="photo-file"]');
    var uploadBtn = root.querySelector('[data-role="upload-btn"]');
    var sampleBtn = root.querySelector('[data-role="sample-btn"]');
    var compareBtn = root.querySelector('[data-role="compare-btn"]');
    var intensitySlider = root.querySelector('[data-role="intensity-slider"]');
    var intensityVal = root.querySelector('[data-role="intensity-val"]');

    var ratioBtns = root.querySelectorAll('[data-ratio]');
    var grainBtns = root.querySelectorAll('[data-grain]');
    var leakBtns = root.querySelectorAll('[data-leak]');

    var stampToggle = root.querySelector('[data-role="stamp-toggle"]');
    var dateInput = root.querySelector('[data-role="date-input"]');
    var dateFormat = root.querySelector('[data-role="date-format"]');
    var stampPreview = root.querySelector('[data-role="stamp-preview"]');

    var dlJpgBtn = root.querySelector('[data-role="dl-jpg"]');
    var deepLinkEl = root.querySelector('[data-role="app-deeplink"]');

    if (!canvas || !strip) return;

    var state = {
      source: E.createFallbackSampleCanvas(),
      sampleImg: null,
      filterId: "golden_film",
      intensity: 85,
      grainLevel: "soft",
      lightLeakMode: "off",
      aspectRatio: "original",
      dateStampEnabled: true,
      dateIso: dateInput ? dateInput.value || "2026-12-05" : "2026-12-05",
      dateFormat: dateFormat ? dateFormat.value || "today_yy" : "today_yy",
      compareToggle: false,
      compareHold: false
    };

    var hudTimer = null;
    function flashHud(name) {
      if (!hud) return;
      hud.textContent = name;
      hud.classList.add("is-visible");
      if (hudTimer) clearTimeout(hudTimer);
      hudTimer = setTimeout(function () {
        hud.classList.remove("is-visible");
      }, 900);
    }

    function isShowingOriginal() {
      return state.compareToggle || state.compareHold;
    }

    function syncControls() {
      var f = E.FILTERS[state.filterId];
      var stampText = E.formatQuartzDate(state.dateIso, state.dateFormat);
      if (activeNameEl) activeNameEl.textContent = f.name;
      if (dimsEl) dimsEl.textContent = canvas.width + "×" + canvas.height;
      if (intensityVal) intensityVal.textContent = state.intensity + "%";
      if (intensitySlider) intensitySlider.value = String(state.intensity);
      if (stampPreview) stampPreview.textContent = stampText;
      if (stampToggle) {
        stampToggle.setAttribute("aria-pressed", state.dateStampEnabled ? "true" : "false");
        stampToggle.textContent = state.dateStampEnabled ? t.stampOn : t.stampOff;
      }
      if (compareBtn) {
        var orig = isShowingOriginal();
        compareBtn.setAttribute("aria-pressed", orig ? "true" : "false");
        compareBtn.textContent = orig ? t.compareActive : t.compareBtn;
      }
      if (comparePill) {
        comparePill.textContent = t.compareOn;
        comparePill.classList.toggle("is-visible", isShowingOriginal());
      }
      if (deepLinkEl) {
        deepLinkEl.setAttribute("href", "retrohue://filter/" + state.filterId);
      }
      syncFilterStrip(strip, state.filterId);
      syncSegmented(ratioBtns, "data-ratio", state.aspectRatio);
      syncSegmented(grainBtns, "data-grain", state.grainLevel);
      syncSegmented(leakBtns, "data-leak", state.lightLeakMode);
    }

    var rafPending = false;
    function render(customStatus) {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(function () {
        rafPending = false;
        var stampText = E.formatQuartzDate(state.dateIso, state.dateFormat);
        E.renderToCanvas(state.source, canvas, {
          filterId: state.filterId,
          intensity: state.intensity,
          grainLevel: state.grainLevel,
          lightLeakMode: state.lightLeakMode,
          aspectRatio: state.aspectRatio,
          dateStampEnabled: state.dateStampEnabled,
          dateText: stampText,
          maxEdge: 1120,
          showOriginal: isShowingOriginal()
        });
        syncControls();
        if (statusEl) {
          if (typeof customStatus === "string") {
            statusEl.textContent = customStatus;
          } else {
            statusEl.textContent = fmt(t.statusRendered, {
              filter: E.FILTERS[state.filterId].name,
              intensity: state.intensity,
              w: canvas.width,
              h: canvas.height
            });
          }
        }
      });
    }

    function loadSamplePhoto(announce) {
      if (state.sampleImg) {
        state.source = state.sampleImg;
        render(announce ? t.statusSample : t.statusReady);
        return;
      }
      var img = new Image();
      img.onload = function () {
        state.sampleImg = img;
        state.source = img;
        render(announce ? t.statusSample : t.statusReady);
      };
      img.onerror = function () {
        state.source = E.createFallbackSampleCanvas();
        render(t.statusReady);
      };
      img.src = SAMPLE_URL;
    }

    buildFilterStrip(strip, state.filterId, function (id) {
      var def = E.FILTERS[id].defaults;
      state.filterId = id;
      state.intensity = def.intensity;
      state.grainLevel = def.grainLevel;
      state.lightLeakMode = def.lightLeakMode;
      state.compareToggle = false;
      flashHud(E.FILTERS[id].name);
      render();
    });

    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener("click", function () { fileInput.click(); });
      fileInput.addEventListener("change", function () {
        var f = fileInput.files && fileInput.files[0];
        if (!f) return;
        loadLocalFile(f, function (img) {
          state.source = img;
          state.compareToggle = false;
          render(fmt(t.statusLoaded, { w: img.naturalWidth, h: img.naturalHeight }));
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
          state.compareToggle = false;
          render(fmt(t.statusLoaded, { w: img.naturalWidth, h: img.naturalHeight }));
        }, function () {
          if (statusEl) statusEl.textContent = t.statusErr;
        });
      });
    }

    if (sampleBtn) {
      sampleBtn.addEventListener("click", function () {
        state.compareToggle = false;
        loadSamplePhoto(true);
      });
    }

    if (compareBtn) {
      compareBtn.addEventListener("click", function () {
        state.compareToggle = !state.compareToggle;
        render();
      });
    }

    if (intensitySlider) {
      intensitySlider.addEventListener("input", function () {
        state.intensity = Number(intensitySlider.value);
        state.compareToggle = false;
        render();
      });
    }

    for (var r = 0; r < ratioBtns.length; r++) {
      ratioBtns[r].addEventListener("click", function () {
        state.aspectRatio = this.getAttribute("data-ratio") || "original";
        render();
      });
    }

    for (var g = 0; g < grainBtns.length; g++) {
      grainBtns[g].addEventListener("click", function () {
        state.grainLevel = this.getAttribute("data-grain") || "off";
        render();
      });
    }

    for (var l = 0; l < leakBtns.length; l++) {
      leakBtns[l].addEventListener("click", function () {
        state.lightLeakMode = this.getAttribute("data-leak") || "off";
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
        state.dateIso = dateInput.value || "2026-12-05";
        render();
      });
    }

    if (dateFormat) {
      dateFormat.addEventListener("change", function () {
        state.dateFormat = dateFormat.value || "today_yy";
        render();
      });
    }

    if (dlJpgBtn) {
      dlJpgBtn.addEventListener("click", function () {
        var exportCanvas = document.createElement("canvas");
        var stampText = E.formatQuartzDate(state.dateIso, state.dateFormat);
        E.renderToCanvas(state.source, exportCanvas, {
          filterId: state.filterId,
          intensity: state.intensity,
          grainLevel: state.grainLevel,
          lightLeakMode: state.lightLeakMode,
          aspectRatio: state.aspectRatio,
          dateStampEnabled: state.dateStampEnabled,
          dateText: stampText,
          maxEdge: 2400,
          showOriginal: false
        });
        var filename = "retrohue-" + state.filterId + ".jpg";
        triggerDownload(exportCanvas, filename, "image/jpeg", 0.94);
        if (statusEl) {
          statusEl.textContent = fmt(t.statusSaved, { file: filename });
        }
      });
    }

    render(t.statusReady);
    loadSamplePhoto(false);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    var t = I18N[lang] || I18N.en;
    initThemeToggle(t);
    var editors = document.querySelectorAll('[data-workbench="retrohue"]');
    for (var i = 0; i < editors.length; i++) {
      initEditor(editors[i], t);
    }
  });
})();
