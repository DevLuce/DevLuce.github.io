/* Cutlo — Interactive Browser Studio UI Controller (Zero-XSS, 6 Languages, 0B Uploaded) */
(function (global) {
  "use strict";

  var COPY = {
    en: {
      sampleNames: { sneaker: "Sneaker", pet: "Corgi", ceramic: "Ceramic" },
      bgNames: {
        cyclorama: "Warm Cyclorama",
        "sage-linen": "Sage Linen",
        "clay-arch": "Clay Arch",
        travertine: "Travertine",
        oak: "Natural Oak",
        concrete: "Soft Concrete",
        white: "Pure White",
        transparent: "Transparent PNG",
      },
      colorNames: {
        white: "Studio White",
        cream: "Warm Cream",
        sage: "Deep Sage",
        terracotta: "Terracotta Clay",
        charcoal: "Charcoal Ink",
        mint: "Soft Mint",
      },
      statusReady: "Ready · 0B uploaded",
      statusSegmenting: "Separating background locally…",
      statusUploaded: "Local cutout ready ({ms}ms) · 0B uploaded",
      statusExported: "Downloaded {w}×{h} PNG ({kb} KB) · 0B uploaded",
      statusBrush: "Drag on canvas to refine edges",
      statusBefore: "Showing original photo",
      errLoad: "Could not read that image file.",
      uploadLabel: "Your Photo",
      shadowOn: "Shadow On",
      shadowOff: "Shadow Off",
    },
    ko: {
      sampleNames: { sneaker: "스니커즈", pet: "코기", ceramic: "세라믹" },
      bgNames: {
        cyclorama: "웜 사이클로라마",
        "sage-linen": "세이지 리넨",
        "clay-arch": "클레이 아치",
        travertine: "트래버틴",
        oak: "내추럴 오크",
        concrete: "소프트 콘크리트",
        white: "순백 화이트",
        transparent: "투명 PNG",
      },
      colorNames: {
        white: "스튜디오 화이트",
        cream: "웜 크림",
        sage: "딥 세이지",
        terracotta: "테라코타 클레이",
        charcoal: "차콜 잉크",
        mint: "소프트 민트",
      },
      statusReady: "로컬 준비 완료 · 서버 전송 0B",
      statusSegmenting: "브라우저에서 배경 분리 중…",
      statusUploaded: "로컬 누끼 완료 ({ms}ms) · 서버 전송 0B",
      statusExported: "{w}×{h} PNG 저장 완료 ({kb} KB) · 서버 전송 0B",
      statusBrush: "캔버스를 드래그해 경계를 다듬으세요",
      statusBefore: "원본 사진 미리보기",
      errLoad: "이미지 파일을 읽을 수 없습니다.",
      uploadLabel: "내 사진",
      shadowOn: "접촉 그림자 켜짐",
      shadowOff: "접촉 그림자 꺼짐",
    },
    ja: {
      sampleNames: { sneaker: "スニーカー", pet: "コーギー", ceramic: "セラミック" },
      bgNames: {
        cyclorama: "ウォームホリゾント",
        "sage-linen": "セージリネン",
        "clay-arch": "クレイアーチ",
        travertine: "トラバーチン",
        oak: "ナチュラルオーク",
        concrete: "ソフトコンクリート",
        white: "ピュアホワイト",
        transparent: "透過PNG",
      },
      colorNames: {
        white: "スタジオホワイト",
        cream: "ウォームクリーム",
        sage: "ディープセージ",
        terracotta: "テラコッタ",
        charcoal: "チャコール",
        mint: "ソフトミント",
      },
      statusReady: "ローカル準備完了・送信 0B",
      statusSegmenting: "ブラウザ内で背景分離中…",
      statusUploaded: "ローカル切り抜き完了（{ms}ms）・送信 0B",
      statusExported: "{w}×{h} PNG を保存（{kb} KB）・送信 0B",
      statusBrush: "キャンバス上をドラッグして境界を補正",
      statusBefore: "元画像を表示中",
      errLoad: "画像ファイルを読み込めませんでした。",
      uploadLabel: "自分の写真",
      shadowOn: "接地影 オン",
      shadowOff: "接地影 オフ",
    },
    es: {
      sampleNames: { sneaker: "Zapatilla", pet: "Corgi", ceramic: "Cerámica" },
      bgNames: {
        cyclorama: "Ciclorama cálido",
        "sage-linen": "Lino salvia",
        "clay-arch": "Arco de arcilla",
        travertine: "Travertino",
        oak: "Roble natural",
        concrete: "Hormigón suave",
        white: "Blanco puro",
        transparent: "PNG transparente",
      },
      colorNames: {
        white: "Blanco estudio",
        cream: "Crema cálido",
        sage: "Salvia profundo",
        terracotta: "Terracota",
        charcoal: "Tinta carbón",
        mint: "Menta suave",
      },
      statusReady: "Listo en local · 0B enviados",
      statusSegmenting: "Separando fondo en el navegador…",
      statusUploaded: "Recorte local listo ({ms} ms) · 0B enviados",
      statusExported: "PNG {w}×{h} guardado ({kb} KB) · 0B enviados",
      statusBrush: "Arrastra en el lienzo para pulir bordes",
      statusBefore: "Mostrando foto original",
      errLoad: "No se pudo leer el archivo de imagen.",
      uploadLabel: "Tu foto",
      shadowOn: "Sombra activa",
      shadowOff: "Sombra apagada",
    },
    de: {
      sampleNames: { sneaker: "Sneaker", pet: "Corgi", ceramic: "Keramik" },
      bgNames: {
        cyclorama: "Warme Hohlkehle",
        "sage-linen": "Salbei-Leinen",
        "clay-arch": "Tonbogen",
        travertine: "Travertin",
        oak: "Natureiche",
        concrete: "Feinbeton",
        white: "Reinweiß",
        transparent: "Transparentes PNG",
      },
      colorNames: {
        white: "Studio-Weiß",
        cream: "Warmes Creme",
        sage: "Tiefes Salbei",
        terracotta: "Terrakotta",
        charcoal: "Anthrazit",
        mint: "Sanftes Mint",
      },
      statusReady: "Lokal bereit · 0 B Upload",
      statusSegmenting: "Hintergrund lokal trennen…",
      statusUploaded: "Lokale Freistellung ({ms} ms) · 0 B Upload",
      statusExported: "{w}×{h}-PNG gespeichert ({kb} KB) · 0 B Upload",
      statusBrush: "Auf der Leinwand ziehen zum Verfeinern",
      statusBefore: "Originalfoto wird angezeigt",
      errLoad: "Bilddatei konnte nicht gelesen werden.",
      uploadLabel: "Eigenes Foto",
      shadowOn: "Schatten ein",
      shadowOff: "Schatten aus",
    },
    "zh-hant": {
      sampleNames: { sneaker: "運動鞋", pet: "柯基犬", ceramic: "陶藝花器" },
      bgNames: {
        cyclorama: "暖調無縫棚",
        "sage-linen": "鼠尾草亞麻",
        "clay-arch": "陶土拱門",
        travertine: "洞石展台",
        oak: "原木桌面",
        concrete: "細緻水泥",
        white: "純白棚底",
        transparent: "透明 PNG",
      },
      colorNames: {
        white: "棚拍純白",
        cream: "暖奶油白",
        sage: "深鼠尾草綠",
        terracotta: "陶土赤褐",
        charcoal: "炭黑墨色",
        mint: "柔霧薄荷",
      },
      statusReady: "本機就緒・外部傳輸 0B",
      statusSegmenting: "正在瀏覽器本機分離背景…",
      statusUploaded: "本機去背完成（{ms}ms）・傳輸 0B",
      statusExported: "已下載 {w}×{h} PNG（{kb} KB）・傳輸 0B",
      statusBrush: "在畫布上拖曳即可修補或擦除邊緣",
      statusBefore: "顯示原始相片",
      errLoad: "無法讀取這張圖片檔案。",
      uploadLabel: "我的照片",
      shadowOn: "接觸陰影：開",
      shadowOff: "接觸陰影：關",
    },
  };

  function formatStr(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, function (_, k) {
      return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : "";
    });
  }

  function initCutloTool() {
    var root = document.getElementById("cutlo-tool");
    if (!root || !global.CutloEngine) return;
    var E = global.CutloEngine;
    var lang = root.getAttribute("data-lang") || "en";
    var T = COPY[lang] || COPY.en;

    var canvas = root.querySelector('[data-role="canvas"]');
    var statusBadge = root.querySelector('[data-role="status-badge"]');
    var fileInput = root.querySelector('[data-role="file-input"]');
    var uploadBtn = root.querySelector('[data-role="upload-btn"]');
    var beforeBtn = root.querySelector('[data-role="before-btn"]');
    var downloadBtn = root.querySelector('[data-role="download-btn"]');
    var dropZone = root.querySelector('[data-role="stage-frame"]');

    var studioPanel = root.querySelector('[data-panel="studio"]');
    var stickerPanel = root.querySelector('[data-panel="sticker"]');
    var refinePanel = root.querySelector('[data-panel="refine"]');
    var cutoutControls = root.querySelector('[data-role="upload-cutout-controls"]');

    var shadowToggleBtn = root.querySelector('[data-role="shadow-toggle"]');
    var shadowSlider = root.querySelector('[data-role="shadow-slider"]');
    var shadowVal = root.querySelector('[data-role="shadow-val"]');
    var angleSlider = root.querySelector('[data-role="angle-slider"]');
    var angleVal = root.querySelector('[data-role="angle-val"]');
    var reflectSlider = root.querySelector('[data-role="reflect-slider"]');
    var reflectVal = root.querySelector('[data-role="reflect-val"]');

    var outlineSlider = root.querySelector('[data-role="outline-slider"]');
    var outlineVal = root.querySelector('[data-role="outline-val"]');

    var tolSlider = root.querySelector('[data-role="tolerance-slider"]');
    var tolVal = root.querySelector('[data-role="tolerance-val"]');
    var featherSlider = root.querySelector('[data-role="feather-slider"]');
    var featherVal = root.querySelector('[data-role="feather-val"]');
    var brushSizeSlider = root.querySelector('[data-role="brush-size-slider"]');
    var brushSizeVal = root.querySelector('[data-role="brush-size-val"]');
    var resetMaskBtn = root.querySelector('[data-role="reset-mask-btn"]');
    var toastEl = root.querySelector('[data-role="toast"]');

    var state = {
      mode: "studio", // "studio" | "sticker"
      activeTab: "studio", // "studio" | "sticker" | "refine"
      sourceType: "sample", // "sample" | "upload"
      sampleId: "sneaker",
      backdropId: "cyclorama",
      ratio: "1:1",
      shadowEnabled: true,
      shadowIntensity: 58,
      lightAngle: 14,
      floorReflection: 16,
      outlineWidth: 12,
      outlineColor: "#FFFFFF",
      tolerance: 34,
      feather: 1,
      brushMode: "erase", // "restore" | "erase"
      brushSize: 28,
      showOriginal: false,
    };

    var resources = {
      sourceCanvas: null,
      sourceImageData: null,
      baseMask: null,
      mask: null,
      cutoutCanvas: null,
      bounds: null,
      backdrops: Object.create(null),
      lastPlace: null,
    };

    var toastTimer = null;
    var isPainting = false;

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.hidden = true;
      }, 3600);
    }

    function setStatus(msg) {
      if (statusBadge) statusBadge.textContent = msg;
    }

    function syncRootAttributes() {
      root.setAttribute("data-mode", state.mode);
      root.setAttribute("data-tab", state.activeTab);
      root.setAttribute("data-sample", state.sourceType === "sample" ? state.sampleId : "upload");
      root.setAttribute("data-bg", state.backdropId);
      root.setAttribute("data-ratio", state.ratio);
      root.setAttribute("data-shadow", state.shadowEnabled ? String(state.shadowIntensity) : "0");
      root.setAttribute("data-outline", String(state.outlineWidth));
      root.setAttribute("data-outline-color", state.outlineColor);
    }

    function resizePreviewCanvas() {
      if (!canvas) return;
      var spec = state.mode === "sticker" ? E.RATIOS["1:1"] : (E.RATIOS[state.ratio] || E.RATIOS["1:1"]);
      if (canvas.width !== spec.previewW || canvas.height !== spec.previewH) {
        canvas.width = spec.previewW;
        canvas.height = spec.previewH;
      }
      canvas.style.aspectRatio = spec.previewW + " / " + spec.previewH;
    }

    function rebuildCutoutAndDraw() {
      if (resources.sourceImageData && resources.mask) {
        var built = E.buildCutoutCanvas(resources.sourceImageData, resources.mask);
        resources.cutoutCanvas = built.canvas;
        resources.bounds = built.bounds;
      }
      drawNow();
    }

    function drawNow() {
      if (!canvas) return;
      resizePreviewCanvas();
      resources.lastPlace = E.renderScene(canvas, state, resources, {
        forExport: false,
        showOriginal: state.showOriginal,
      });
      syncRootAttributes();
    }

    function ensureBackdropLoaded(backdropId) {
      var def = E.BACKDROPS.find(function (b) {
        return b.id === backdropId;
      });
      if (!def || def.type !== "image") {
        drawNow();
        return;
      }
      if (resources.backdrops[backdropId]) {
        drawNow();
        return;
      }
      drawNow();
      E.loadImage(def.url)
        .then(function (img) {
          resources.backdrops[backdropId] = img;
          drawNow();
        })
        .catch(function () {
          // Keep warm color fallback
        });
    }

    function loadSample(sampleId) {
      var sample = E.SAMPLES.find(function (s) {
        return s.id === sampleId;
      }) || E.SAMPLES[0];

      state.sourceType = "sample";
      state.sampleId = sample.id;
      if (cutoutControls) cutoutControls.hidden = true;
      updateSampleButtons();

      Promise.all([E.loadImage(sample.photoUrl), E.loadImage(sample.maskUrl)])
        .then(function (pair) {
          var photoImg = pair[0];
          var maskImg = pair[1];
          var buf = E.rasterizeToBuffer(photoImg, 700);
          var mask = E.extractMaskBuffer(maskImg, buf.width, buf.height);
          resources.sourceCanvas = buf.canvas;
          resources.sourceImageData = buf.imageData;
          resources.baseMask = new Uint8ClampedArray(mask);
          resources.mask = new Uint8ClampedArray(mask);
          rebuildCutoutAndDraw();
          setStatus(T.statusReady);
          root.setAttribute("data-ready", "true");
        })
        .catch(function () {
          setStatus(T.errLoad);
        });
    }

    function runUploadSegmentation() {
      if (!resources.sourceImageData) return;
      var t0 = performance.now();
      var mask = E.segmentUploadedPhoto(resources.sourceImageData, state.tolerance, state.feather);
      var elapsed = Math.max(1, Math.round(performance.now() - t0));
      resources.baseMask = new Uint8ClampedArray(mask);
      resources.mask = new Uint8ClampedArray(mask);
      rebuildCutoutAndDraw();
      setStatus(formatStr(T.statusUploaded, { ms: elapsed }));
      root.setAttribute("data-ready", "true");
    }

    function loadUserFile(file) {
      if (!file || !file.type || file.type.indexOf("image/") !== 0) {
        showToast(T.errLoad);
        return;
      }
      setStatus(T.statusSegmenting);
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var buf = E.rasterizeToBuffer(img, 900);
          state.sourceType = "upload";
          resources.sourceCanvas = buf.canvas;
          resources.sourceImageData = buf.imageData;
          if (cutoutControls) cutoutControls.hidden = false;
          updateSampleButtons();
          runUploadSegmentation();
          showToast(T.uploadLabel + " · " + buf.width + "×" + buf.height);
        };
        img.onerror = function () {
          showToast(T.errLoad);
        };
        img.src = reader.result;
      };
      reader.onerror = function () {
        showToast(T.errLoad);
      };
      reader.readAsDataURL(file);
    }

    function updateSampleButtons() {
      var btns = root.querySelectorAll("[data-sample-pick]");
      for (var i = 0; i < btns.length; i++) {
        var id = btns[i].getAttribute("data-sample-pick");
        var active = state.sourceType === "sample" && state.sampleId === id;
        btns[i].classList.toggle("is-active", active);
        btns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
    }

    function switchTab(tab) {
      state.activeTab = tab;
      if (tab === "studio" || tab === "sticker") {
        state.mode = tab;
      }
      var tabs = root.querySelectorAll("[data-mode-tab]");
      for (var i = 0; i < tabs.length; i++) {
        var t = tabs[i].getAttribute("data-mode-tab");
        var active = t === tab;
        tabs[i].classList.toggle("is-active", active);
        tabs[i].setAttribute("aria-selected", active ? "true" : "false");
      }
      if (studioPanel) studioPanel.hidden = tab !== "studio";
      if (stickerPanel) stickerPanel.hidden = tab !== "sticker";
      if (refinePanel) refinePanel.hidden = tab !== "refine";
      if (canvas) {
        canvas.classList.toggle("is-brush-active", tab === "refine");
      }
      if (tab === "refine") {
        setStatus(T.statusBrush);
      } else {
        setStatus(T.statusReady);
      }
      drawNow();
    }

    function updateBackdropButtons() {
      var btns = root.querySelectorAll("[data-backdrop]");
      for (var i = 0; i < btns.length; i++) {
        var id = btns[i].getAttribute("data-backdrop");
        var active = id === state.backdropId;
        btns[i].classList.toggle("is-active", active);
        btns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
    }

    function updateRatioButtons() {
      var btns = root.querySelectorAll("[data-ratio-pick]");
      for (var i = 0; i < btns.length; i++) {
        var r = btns[i].getAttribute("data-ratio-pick");
        var active = r === state.ratio;
        btns[i].classList.toggle("is-active", active);
        btns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
    }

    function updateStickerColorButtons() {
      var btns = root.querySelectorAll("[data-sticker-color]");
      for (var i = 0; i < btns.length; i++) {
        var hex = btns[i].getAttribute("data-sticker-color");
        var active = hex.toLowerCase() === state.outlineColor.toLowerCase();
        btns[i].classList.toggle("is-active", active);
        btns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
    }

    function updateBrushModeButtons() {
      var btns = root.querySelectorAll("[data-brush-mode]");
      for (var i = 0; i < btns.length; i++) {
        var m = btns[i].getAttribute("data-brush-mode");
        var active = m === state.brushMode;
        btns[i].classList.toggle("is-active", active);
        btns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
    }

    // Bind sample buttons
    root.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || typeof t.closest !== "function") return;

      var sampleBtn = t.closest("[data-sample-pick]");
      if (sampleBtn) {
        loadSample(sampleBtn.getAttribute("data-sample-pick"));
        return;
      }

      var tabBtn = t.closest("[data-mode-tab]");
      if (tabBtn) {
        switchTab(tabBtn.getAttribute("data-mode-tab"));
        return;
      }

      var bgBtn = t.closest("[data-backdrop]");
      if (bgBtn) {
        state.backdropId = bgBtn.getAttribute("data-backdrop");
        updateBackdropButtons();
        ensureBackdropLoaded(state.backdropId);
        return;
      }

      var ratioBtn = t.closest("[data-ratio-pick]");
      if (ratioBtn) {
        state.ratio = ratioBtn.getAttribute("data-ratio-pick");
        updateRatioButtons();
        drawNow();
        return;
      }

      var colorBtn = t.closest("[data-sticker-color]");
      if (colorBtn) {
        state.outlineColor = colorBtn.getAttribute("data-sticker-color");
        updateStickerColorButtons();
        drawNow();
        return;
      }

      var brushBtn = t.closest("[data-brush-mode]");
      if (brushBtn) {
        state.brushMode = brushBtn.getAttribute("data-brush-mode");
        updateBrushModeButtons();
        return;
      }
    });

    // Upload trigger, drag-drop, and clipboard paste
    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener("click", function () {
        fileInput.click();
      });
      fileInput.addEventListener("change", function () {
        if (fileInput.files && fileInput.files[0]) {
          loadUserFile(fileInput.files[0]);
          fileInput.value = "";
        }
      });
    }

    if (dropZone) {
      dropZone.addEventListener("dragover", function (ev) {
        ev.preventDefault();
        dropZone.classList.add("is-dragover");
      });
      dropZone.addEventListener("dragleave", function () {
        dropZone.classList.remove("is-dragover");
      });
      dropZone.addEventListener("drop", function (ev) {
        ev.preventDefault();
        dropZone.classList.remove("is-dragover");
        if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]) {
          loadUserFile(ev.dataTransfer.files[0]);
        }
      });
    }

    document.addEventListener("paste", function (ev) {
      if (!ev.clipboardData || !ev.clipboardData.items) return;
      for (var i = 0; i < ev.clipboardData.items.length; i++) {
        var item = ev.clipboardData.items[i];
        if (item.type && item.type.indexOf("image/") === 0) {
          var f = item.getAsFile();
          if (f) {
            loadUserFile(f);
            break;
          }
        }
      }
    });

    // Contact shadow toggle & sliders
    if (shadowToggleBtn) {
      shadowToggleBtn.addEventListener("click", function () {
        state.shadowEnabled = !state.shadowEnabled;
        shadowToggleBtn.setAttribute("aria-pressed", state.shadowEnabled ? "true" : "false");
        shadowToggleBtn.classList.toggle("is-active", state.shadowEnabled);
        shadowToggleBtn.textContent = state.shadowEnabled ? T.shadowOn : T.shadowOff;
        drawNow();
      });
    }

    if (shadowSlider) {
      shadowSlider.addEventListener("input", function () {
        state.shadowIntensity = Number(shadowSlider.value);
        state.shadowEnabled = state.shadowIntensity > 0;
        if (shadowVal) shadowVal.textContent = state.shadowIntensity + "%";
        if (shadowToggleBtn) {
          shadowToggleBtn.setAttribute("aria-pressed", state.shadowEnabled ? "true" : "false");
          shadowToggleBtn.classList.toggle("is-active", state.shadowEnabled);
          shadowToggleBtn.textContent = state.shadowEnabled ? T.shadowOn : T.shadowOff;
        }
        drawNow();
      });
    }

    if (angleSlider) {
      angleSlider.addEventListener("input", function () {
        state.lightAngle = Number(angleSlider.value);
        if (angleVal) {
          angleVal.textContent = (state.lightAngle > 0 ? "+" : "") + state.lightAngle + "°";
        }
        drawNow();
      });
    }

    if (reflectSlider) {
      reflectSlider.addEventListener("input", function () {
        state.floorReflection = Number(reflectSlider.value);
        if (reflectVal) reflectVal.textContent = state.floorReflection + "%";
        drawNow();
      });
    }

    // Die-cut outline slider
    if (outlineSlider) {
      outlineSlider.addEventListener("input", function () {
        state.outlineWidth = Number(outlineSlider.value);
        if (outlineVal) outlineVal.textContent = state.outlineWidth + "px";
        drawNow();
      });
    }

    // Upload cutout sensitivity & feather sliders
    if (tolSlider) {
      tolSlider.addEventListener("input", function () {
        state.tolerance = Number(tolSlider.value);
        if (tolVal) tolVal.textContent = String(state.tolerance);
        if (state.sourceType === "upload") {
          runUploadSegmentation();
        }
      });
    }

    if (featherSlider) {
      featherSlider.addEventListener("input", function () {
        state.feather = Number(featherSlider.value);
        if (featherVal) featherVal.textContent = state.feather + "px";
        if (state.sourceType === "upload") {
          runUploadSegmentation();
        }
      });
    }

    if (brushSizeSlider) {
      brushSizeSlider.addEventListener("input", function () {
        state.brushSize = Number(brushSizeSlider.value);
        if (brushSizeVal) brushSizeVal.textContent = state.brushSize + "px";
      });
    }

    if (resetMaskBtn) {
      resetMaskBtn.addEventListener("click", function () {
        if (!resources.baseMask) return;
        resources.mask = new Uint8ClampedArray(resources.baseMask);
        rebuildCutoutAndDraw();
        setStatus(T.statusReady);
      });
    }

    // Before / After toggle
    if (beforeBtn) {
      beforeBtn.addEventListener("click", function () {
        state.showOriginal = !state.showOriginal;
        beforeBtn.classList.toggle("is-active", state.showOriginal);
        beforeBtn.setAttribute("aria-pressed", state.showOriginal ? "true" : "false");
        setStatus(state.showOriginal ? T.statusBefore : T.statusReady);
        drawNow();
      });
    }

    // Canvas brush painting (active when Refine tab is selected)
    function paintAtPointer(ev) {
      if (state.activeTab !== "refine" || !resources.mask || !resources.lastPlace || !canvas) return;
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var cx = ((ev.clientX - rect.left) / rect.width) * canvas.width;
      var cy = ((ev.clientY - rect.top) / rect.height) * canvas.height;
      var p = resources.lastPlace;
      var srcX = p.sx + ((cx - p.dx) / p.dw) * p.sw;
      var srcY = p.sy + ((cy - p.dy) / p.dh) * p.sh;
      var radiusInSrc = (state.brushSize * 0.5) / p.scale;
      E.applyBrushStroke(
        resources.mask,
        resources.sourceImageData.width,
        resources.sourceImageData.height,
        srcX,
        srcY,
        radiusInSrc,
        state.brushMode
      );
      rebuildCutoutAndDraw();
    }

    if (canvas) {
      canvas.addEventListener("pointerdown", function (ev) {
        if (state.activeTab !== "refine") return;
        isPainting = true;
        if (canvas.setPointerCapture) {
          try {
            canvas.setPointerCapture(ev.pointerId);
          } catch (_) {
            // Ignore synthetic pointer events
          }
        }
        paintAtPointer(ev);
      });
      canvas.addEventListener("pointermove", function (ev) {
        if (!isPainting) return;
        paintAtPointer(ev);
      });
      var stopPaint = function () {
        isPainting = false;
      };
      canvas.addEventListener("pointerup", stopPaint);
      canvas.addEventListener("pointercancel", stopPaint);
    }

    // Local PNG Download via canvas.toBlob('image/png')
    if (downloadBtn) {
      downloadBtn.addEventListener("click", function () {
        downloadBtn.disabled = true;
        E.exportPngBlob(state, resources)
          .then(function (res) {
            var kb = Math.max(1, Math.round(res.blob.size / 1024));
            var tag = state.sourceType === "sample" ? state.sampleId : "photo";
            var suffix =
              state.mode === "sticker"
                ? "sticker-" + state.outlineWidth + "px"
                : "studio-" + state.ratio.replace(":", "x");
            var fileName = "cutlo-" + tag + "-" + suffix + ".png";

            var url = URL.createObjectURL(res.blob);
            var a = document.createElement("a");
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function () {
              URL.revokeObjectURL(url);
            }, 2500);

            root.setAttribute("data-last-export-bytes", String(res.blob.size));
            root.setAttribute("data-last-export-name", fileName);
            var msg = formatStr(T.statusExported, { w: res.width, h: res.height, kb: kb });
            setStatus(msg);
            showToast(msg);
          })
          .catch(function () {
            showToast(T.errLoad);
          })
          .finally(function () {
            downloadBtn.disabled = false;
          });
      });
    }

    // Preload default studio backdrop & initial Sneaker sample immediately
    updateBackdropButtons();
    updateRatioButtons();
    updateStickerColorButtons();
    updateBrushModeButtons();
    ensureBackdropLoaded(state.backdropId);
    loadSample(state.sampleId);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCutloTool);
  } else {
    initCutloTool();
  }
})(window);
