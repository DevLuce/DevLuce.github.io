/* Skuro — Local Browser Photo Mosaic & EXIF Strip UI Controller (Zero-XSS, 6 Languages) */
(function () {
  "use strict";

  var THEME_KEY = "skuro-theme";

  var I18N = {
    en: {
      sampleStreetLoaded: "Street sample loaded — click any bracket or drag to mask",
      sampleReceiptLoaded: "Parcel label sample loaded — click any bracket or drag to mask",
      localLoaded: "Local photo loaded ({w}x{h}) — 0 bytes uploaded",
      invalidImage: "Please choose a valid image file (PNG, JPEG, or WebP).",
      maskCount: "{n} masks",
      zeroBytes: "0 B uploaded",
      compareHold: "Showing original (release to restore)",
      exifDetected: "EXIF detected ({tags}) — stripped automatically on save",
      exifClean: "0 EXIF/GPS tags in source — clean metadata-stripped export ready",
      tagGps: "GPS",
      tagCamera: "Camera",
      tagTime: "Timestamp",
      tagSoftware: "Software",
      receiptTitle: "Clean {fmt} exported — 0 bytes uploaded",
      receiptBody: "{w}x{h} · {n} masks applied · EXIF & GPS metadata stripped via local canvas re-encode.",
      undoToast: "Undid last mask.",
      resetToast: "Cleared all masks on this photo.",
      autoSampleToast: "Masked all sample regions.",
    },
    ko: {
      sampleStreetLoaded: "거리 샘플 로드됨 — 브래킷을 탭하거나 드래그해 가려보세요",
      sampleReceiptLoaded: "택배 송장 샘플 로드됨 — 브래킷을 탭하거나 드래그해 가려보세요",
      localLoaded: "로컬 사진 로드됨 ({w}x{h}) — 서버 전송 0바이트",
      invalidImage: "지원하는 이미지 파일(PNG, JPEG, WebP)을 선택해 주세요.",
      maskCount: "마스크 {n}개",
      zeroBytes: "서버 전송 0B",
      compareHold: "원본 비교 중 (떼면 복원)",
      exifDetected: "EXIF 감지됨 ({tags}) — 저장 시 자동 삭제",
      exifClean: "원본 EXIF/GPS 없음 — 메타데이터 없는 클린 저장 준비 완료",
      tagGps: "GPS 위치",
      tagCamera: "기기 모델",
      tagTime: "촬영 일시",
      tagSoftware: "소프트웨어",
      receiptTitle: "클린 {fmt} 저장 완료 — 서버 전송 0바이트",
      receiptBody: "{w}x{h} · 마스크 {n}건 적용 · 로컬 캔버스 재인코딩으로 EXIF/GPS 메타데이터 제거됨.",
      undoToast: "마지막 마스크를 실행 취소했습니다.",
      resetToast: "현재 사진의 마스크를 모두 초기화했습니다.",
      autoSampleToast: "샘플 보호 영역을 일괄 마스킹했습니다.",
    },
    ja: {
      sampleStreetLoaded: "街並みサンプル読込済 — 枠をタップまたはドラッグで保護",
      sampleReceiptLoaded: "伝票サンプル読込済 — 枠をタップまたはドラッグで保護",
      localLoaded: "ローカル写真を読込 ({w}x{h}) — サーバー送信 0B",
      invalidImage: "有効な画像ファイル（PNG・JPEG・WebP）を選択してください。",
      maskCount: "マスク {n}件",
      zeroBytes: "送信 0B",
      compareHold: "元画像を表示中（離すと戻る）",
      exifDetected: "EXIF検出（{tags}）— 保存時に自動削除",
      exifClean: "EXIF/GPSなし — メタデータなしのクリーン出力に対応",
      tagGps: "GPS位置",
      tagCamera: "カメラ機種",
      tagTime: "撮影日時",
      tagSoftware: "ソフト情報",
      receiptTitle: "クリーン{fmt}を保存完了 — 送信 0バイト",
      receiptBody: "{w}x{h} · マスク{n}件適用 · ローカル再エンコードでEXIF・GPS情報を除去しました。",
      undoToast: "直前のマスクを取り消しました。",
      resetToast: "この写真のマスクをリセットしました。",
      autoSampleToast: "サンプル領域を一括マスクしました。",
    },
    es: {
      sampleStreetLoaded: "Muestra urbana cargada — toca un marco o arrastra para ocultar",
      sampleReceiptLoaded: "Muestra de etiqueta cargada — toca un marco o arrastra para ocultar",
      localLoaded: "Foto local cargada ({w}x{h}) — 0 bytes subidos",
      invalidImage: "Selecciona un archivo de imagen válido (PNG, JPEG o WebP).",
      maskCount: "{n} máscaras",
      zeroBytes: "0 B subidos",
      compareHold: "Mostrando original (suelta para volver)",
      exifDetected: "EXIF detectado ({tags}) — eliminado al guardar",
      exifClean: "Sin EXIF/GPS en origen — exportación limpia sin metadatos lista",
      tagGps: "GPS",
      tagCamera: "Cámara",
      tagTime: "Fecha",
      tagSoftware: "Software",
      receiptTitle: "{fmt} limpio exportado — 0 bytes subidos",
      receiptBody: "{w}x{h} · {n} máscaras aplicadas · Metadatos EXIF y GPS eliminados localmente.",
      undoToast: "Última máscara deshecha.",
      resetToast: "Todas las máscaras borradas.",
      autoSampleToast: "Regiones de muestra ocultadas.",
    },
    de: {
      sampleStreetLoaded: "Straßenbeispiel geladen — Rahmen tippen oder ziehen",
      sampleReceiptLoaded: "Paketschein geladen — Rahmen tippen oder ziehen",
      localLoaded: "Lokales Foto geladen ({w}x{h}) — 0 Bytes hochgeladen",
      invalidImage: "Bitte wähle eine gültige Bilddatei (PNG, JPEG oder WebP).",
      maskCount: "{n} Masken",
      zeroBytes: "0 B Upload",
      compareHold: "Originalansicht (loslassen zum Wiederherstellen)",
      exifDetected: "EXIF erkannt ({tags}) — wird beim Speichern entfernt",
      exifClean: "Keine EXIF/GPS-Daten — sauberer Export ohne Metadaten bereit",
      tagGps: "GPS",
      tagCamera: "Kamera",
      tagTime: "Zeitstempel",
      tagSoftware: "Software",
      receiptTitle: "Sauberes {fmt} gespeichert — 0 Bytes hochgeladen",
      receiptBody: "{w}x{h} · {n} Masken angewendet · EXIF- und GPS-Daten lokal entfernt.",
      undoToast: "Letzte Maske rückgängig gemacht.",
      resetToast: "Alle Masken auf diesem Foto zurückgesetzt.",
      autoSampleToast: "Alle Beispielbereiche maskiert.",
    },
    "zh-hant": {
      sampleStreetLoaded: "已載入街景範例 — 點擊標記框或拖曳即可遮蔽",
      sampleReceiptLoaded: "已載入包裹單範例 — 點擊標記框或拖曳即可遮蔽",
      localLoaded: "已載入本機相片 ({w}x{h}) — 上傳 0 位元組",
      invalidImage: "請選擇有效的圖片檔案（PNG、JPEG 或 WebP）。",
      maskCount: "{n} 個遮蔽區",
      zeroBytes: "上傳 0B",
      compareHold: "檢視原圖中（放開即恢復）",
      exifDetected: "偵測到 EXIF（{tags}）— 匯出時自動清除",
      exifClean: "原圖無 EXIF/GPS — 已備妥無中繼資料純淨匯出",
      tagGps: "GPS 定位",
      tagCamera: "相機型號",
      tagTime: "拍攝時間",
      tagSoftware: "軟體資訊",
      receiptTitle: "已匯出純淨 {fmt} — 上傳 0 位元組",
      receiptBody: "{w}x{h} · 已套用 {n} 個遮蔽區 · 經由本機畫布重新編碼清除 EXIF 與 GPS。",
      undoToast: "已復原上一個遮蔽動作。",
      resetToast: "已清除目前相片的所有遮蔽。",
      autoSampleToast: "已批次遮蔽所有範例敏感區域。",
    },
  };

  function fmt(str, vars) {
    var out = String(str || "");
    if (!vars) return out;
    Object.keys(vars).forEach(function (k) {
      out = out.split("{" + k + "}").join(String(vars[k]));
    });
    return out;
  }

  function initThemeToggle() {
    var btns = document.querySelectorAll('[data-role="theme-toggle"]');
    var saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }
    if (saved === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    }
    function syncBtns() {
      var isLight = document.documentElement.getAttribute("data-theme") === "light";
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute("aria-pressed", isLight ? "true" : "false");
      }
    }
    syncBtns();
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var isLight = document.documentElement.getAttribute("data-theme") === "light";
        if (isLight) {
          document.documentElement.removeAttribute("data-theme");
          try { window.localStorage.setItem(THEME_KEY, "dark"); } catch (_) {}
        } else {
          document.documentElement.setAttribute("data-theme", "light");
          try { window.localStorage.setItem(THEME_KEY, "light"); } catch (_) {}
        }
        syncBtns();
      });
    }
  }

  function initWorkbench() {
    var root = document.getElementById("skuro-tool");
    if (!root || !window.SkuroEngine) return;

    var Engine = window.SkuroEngine;
    var langKey = root.getAttribute("data-lang") || "en";
    var T = I18N[langKey] || I18N.en;

    var canvas = root.querySelector('[data-role="canvas"]');
    var frameEl = root.querySelector('[data-role="viewport-frame"]');
    var fileInput = root.querySelector('[data-role="file-input"]');
    var uploadBtn = root.querySelector('[data-role="upload-btn"]');
    var sampleBtns = root.querySelectorAll("[data-sample]");
    var maskSampleBtn = root.querySelector('[data-role="mask-sample-btn"]');
    var modeBtns = root.querySelectorAll("[data-mode]");
    var shapeBtns = root.querySelectorAll("[data-shape]");
    var slider = root.querySelector('[data-role="strength-slider"]');
    var sliderVal = root.querySelector('[data-role="strength-val"]');
    var undoBtn = root.querySelector('[data-role="undo-btn"]');
    var resetBtn = root.querySelector('[data-role="reset-btn"]');
    var compareBtn = root.querySelector('[data-role="compare-btn"]');
    var exportPngBtn = root.querySelector('[data-role="export-png-btn"]');
    var exportJpegBtn = root.querySelector('[data-role="export-jpeg-btn"]');

    var countBadge = root.querySelector('[data-role="mask-count-badge"]');
    var dimBadge = root.querySelector('[data-role="dim-badge"]');
    var hudLeft = root.querySelector('[data-role="hud-status"]');
    var exifText = root.querySelector('[data-role="exif-text"]');
    var receiptEl = root.querySelector('[data-role="receipt-banner"]');
    var receiptTitle = root.querySelector('[data-role="receipt-title"]');
    var receiptBody = root.querySelector('[data-role="receipt-body"]');
    var toastEl = root.querySelector('[data-role="demo-toast"]');

    if (!canvas) return;

    var state = {
      sourceCanvas: null,
      width: 0,
      height: 0,
      sampleId: "street",
      sampleRegions: [],
      mode: "mosaic",
      shape: "rect",
      strength: 65,
      ops: [],
      draftOp: null,
      compareOriginal: false,
      exifReport: null,
      pointerId: null,
      startPt: null,
      moved: false,
    };

    var toastTimer = 0;
    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () {
        toastEl.hidden = true;
      }, 2800);
    }

    function updateStatusUi(hudMessage) {
      if (countBadge) {
        countBadge.textContent = fmt(T.maskCount, { n: state.ops.length });
      }
      if (dimBadge && state.width && state.height) {
        dimBadge.textContent = state.width + "×" + state.height;
      }
      if (undoBtn) undoBtn.disabled = state.ops.length === 0;
      if (resetBtn) resetBtn.disabled = state.ops.length === 0;
      if (compareBtn) compareBtn.disabled = state.ops.length === 0;
      if (maskSampleBtn) {
        maskSampleBtn.hidden = state.sampleRegions.length === 0;
      }
      if (hudLeft && hudMessage) {
        hudLeft.textContent = hudMessage;
      }
      if (exifText) {
        var r = state.exifReport;
        if (r && r.tags && r.tags.length > 0) {
          var names = r.tags.map(function (t) {
            if (t === "gps") return T.tagGps;
            if (t === "camera") return T.tagCamera;
            if (t === "timestamp") return T.tagTime;
            return T.tagSoftware;
          });
          exifText.textContent = fmt(T.exifDetected, { tags: names.join(" · ") });
        } else {
          exifText.textContent = T.exifClean;
        }
      }
    }

    function render() {
      Engine.renderComposite(canvas, state, {
        compareOriginal: state.compareOriginal,
      });
    }

    function loadSample(sceneId, autoMaskFirst) {
      var built = Engine.buildSampleScene(sceneId);
      state.sourceCanvas = built.canvas;
      state.width = built.width;
      state.height = built.height;
      state.sampleId = sceneId;
      state.sampleRegions = built.regions;
      state.ops = [];
      state.draftOp = null;
      state.compareOriginal = false;
      state.exifReport = { tags: [] };
      if (receiptEl) receiptEl.hidden = true;

      if (autoMaskFirst && built.regions.length > 0) {
        for (var i = 0; i < built.regions.length; i++) {
          var rg = built.regions[i];
          state.ops.push({
            shape: "rect",
            mode: state.mode,
            strength: state.strength,
            x: rg.x,
            y: rg.y,
            w: rg.w,
            h: rg.h,
            regionId: rg.id,
          });
        }
      }

      for (var s = 0; s < sampleBtns.length; s++) {
        var isCur = sampleBtns[s].getAttribute("data-sample") === sceneId;
        sampleBtns[s].classList.toggle("is-active", isCur);
        sampleBtns[s].setAttribute("aria-pressed", isCur ? "true" : "false");
      }

      render();
      updateStatusUi(sceneId === "receipt" ? T.sampleReceiptLoaded : T.sampleStreetLoaded);
    }

    function loadLocalFile(file) {
      if (!file || (file.type && file.type.indexOf("image/") !== 0)) {
        showToast(T.invalidImage);
        return;
      }

      var reader = new FileReader();
      reader.onload = function () {
        var buf = reader.result;
        var exif = Engine.inspectExifBytes(buf);
        var blobUrl = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
          URL.revokeObjectURL(blobUrl);
          var scaled = Engine.imageToSourceCanvas(img);
          state.sourceCanvas = scaled.canvas;
          state.width = scaled.width;
          state.height = scaled.height;
          state.sampleId = "";
          state.sampleRegions = [];
          state.ops = [];
          state.draftOp = null;
          state.compareOriginal = false;
          state.exifReport = exif;
          if (receiptEl) receiptEl.hidden = true;

          for (var s = 0; s < sampleBtns.length; s++) {
            sampleBtns[s].classList.remove("is-active");
            sampleBtns[s].setAttribute("aria-pressed", "false");
          }

          render();
          updateStatusUi(fmt(T.localLoaded, { w: scaled.width, h: scaled.height }));
        };
        img.onerror = function () {
          URL.revokeObjectURL(blobUrl);
          showToast(T.invalidImage);
        };
        img.src = blobUrl;
      };
      reader.readAsArrayBuffer(file);
    }

    function canvasPoint(event) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { x: 0, y: 0 };
      var x = ((event.clientX - rect.left) / rect.width) * state.width;
      var y = ((event.clientY - rect.top) / rect.height) * state.height;
      return {
        x: Math.max(0, Math.min(state.width, x)),
        y: Math.max(0, Math.min(state.height, y)),
      };
    }

    function hitSampleRegion(pt) {
      for (var i = 0; i < state.sampleRegions.length; i++) {
        var r = state.sampleRegions[i];
        if (pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h) {
          return r;
        }
      }
      return null;
    }

    function toggleSampleRegion(region) {
      var foundIdx = -1;
      for (var i = state.ops.length - 1; i >= 0; i--) {
        if (state.ops[i].regionId === region.id) {
          foundIdx = i;
          break;
        }
      }
      if (foundIdx !== -1) {
        state.ops.splice(foundIdx, 1);
      } else {
        state.ops.push({
          shape: "rect",
          mode: state.mode,
          strength: state.strength,
          x: region.x,
          y: region.y,
          w: region.w,
          h: region.h,
          regionId: region.id,
        });
      }
      render();
      updateStatusUi();
    }

    // Pointer interaction (works seamlessly on mobile touch & desktop mouse)
    canvas.addEventListener("pointerdown", function (event) {
      if (!state.sourceCanvas) return;
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(event.pointerId); } catch (_) {}
      }
      var pt = canvasPoint(event);
      state.pointerId = event.pointerId;
      state.startPt = pt;
      state.moved = false;

      if (state.shape === "brush") {
        var brushR = Math.round(14 + (state.strength / 100) * 30);
        state.draftOp = {
          shape: "brush",
          mode: state.mode,
          strength: state.strength,
          brushRadius: brushR,
          points: [pt],
        };
      } else {
        state.draftOp = {
          shape: "rect",
          mode: state.mode,
          strength: state.strength,
          x: pt.x,
          y: pt.y,
          w: 0,
          h: 0,
        };
      }
      render();
    });

    canvas.addEventListener("pointermove", function (event) {
      if (state.pointerId !== event.pointerId || !state.draftOp) return;
      event.preventDefault();
      var pt = canvasPoint(event);
      var dx = pt.x - state.startPt.x;
      var dy = pt.y - state.startPt.y;
      if (Math.hypot(dx, dy) > 5) state.moved = true;

      if (state.draftOp.shape === "brush") {
        var pts = state.draftOp.points;
        var prev = pts[pts.length - 1];
        if (Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 3) {
          pts.push(pt);
        }
      } else {
        state.draftOp.w = dx;
        state.draftOp.h = dy;
      }
      render();
    });

    function finishPointer(event) {
      if (state.pointerId !== event.pointerId) return;
      var draft = state.draftOp;
      var startPt = state.startPt;
      var moved = state.moved;

      state.pointerId = null;
      state.draftOp = null;
      state.startPt = null;
      state.moved = false;

      if (!moved && startPt) {
        var hit = hitSampleRegion(startPt);
        if (hit) {
          toggleSampleRegion(hit);
          return;
        }
        if (draft && draft.shape === "brush") {
          state.ops.push(draft);
        }
      } else if (draft) {
        if (draft.shape === "rect") {
          if (Math.abs(draft.w) >= 8 && Math.abs(draft.h) >= 8) {
            state.ops.push(draft);
          }
        } else {
          state.ops.push(draft);
        }
      }
      render();
      updateStatusUi();
    }

    canvas.addEventListener("pointerup", finishPointer);
    canvas.addEventListener("pointercancel", finishPointer);

    // Drag & drop local photo onto viewport
    if (frameEl) {
      frameEl.addEventListener("dragover", function (e) {
        e.preventDefault();
        frameEl.classList.add("is-dragover");
      });
      frameEl.addEventListener("dragleave", function () {
        frameEl.classList.remove("is-dragover");
      });
      frameEl.addEventListener("drop", function (e) {
        e.preventDefault();
        frameEl.classList.remove("is-dragover");
        var files = e.dataTransfer && e.dataTransfer.files;
        if (files && files[0]) loadLocalFile(files[0]);
      });
    }

    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener("click", function () {
        fileInput.click();
      });
      fileInput.addEventListener("change", function () {
        if (fileInput.files && fileInput.files[0]) {
          loadLocalFile(fileInput.files[0]);
          fileInput.value = "";
        }
      });
    }

    for (var sb = 0; sb < sampleBtns.length; sb++) {
      sampleBtns[sb].addEventListener("click", function () {
        var id = this.getAttribute("data-sample") || "street";
        loadSample(id, true);
      });
    }

    if (maskSampleBtn) {
      maskSampleBtn.addEventListener("click", function () {
        if (!state.sampleRegions.length) return;
        for (var i = 0; i < state.sampleRegions.length; i++) {
          var rg = state.sampleRegions[i];
          var exists = false;
          for (var j = 0; j < state.ops.length; j++) {
            if (state.ops[j].regionId === rg.id) {
              exists = true;
              break;
            }
          }
          if (!exists) {
            state.ops.push({
              shape: "rect",
              mode: state.mode,
              strength: state.strength,
              x: rg.x,
              y: rg.y,
              w: rg.w,
              h: rg.h,
              regionId: rg.id,
            });
          }
        }
        render();
        updateStatusUi();
        showToast(T.autoSampleToast);
      });
    }

    for (var m = 0; m < modeBtns.length; m++) {
      modeBtns[m].addEventListener("click", function () {
        state.mode = this.getAttribute("data-mode") || "mosaic";
        for (var k = 0; k < modeBtns.length; k++) {
          var isCur = modeBtns[k] === this;
          modeBtns[k].classList.toggle("is-active", isCur);
          modeBtns[k].setAttribute("aria-pressed", isCur ? "true" : "false");
        }
      });
    }

    for (var sh = 0; sh < shapeBtns.length; sh++) {
      shapeBtns[sh].addEventListener("click", function () {
        state.shape = this.getAttribute("data-shape") || "rect";
        for (var k = 0; k < shapeBtns.length; k++) {
          var isCur = shapeBtns[k] === this;
          shapeBtns[k].classList.toggle("is-active", isCur);
          shapeBtns[k].setAttribute("aria-pressed", isCur ? "true" : "false");
        }
      });
    }

    if (slider) {
      slider.addEventListener("input", function () {
        state.strength = parseInt(slider.value, 10) || 65;
        if (sliderVal) sliderVal.textContent = state.strength + "%";
      });
    }

    if (undoBtn) {
      undoBtn.addEventListener("click", function () {
        if (!state.ops.length) return;
        state.ops.pop();
        render();
        updateStatusUi();
        showToast(T.undoToast);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!state.ops.length) return;
        state.ops = [];
        render();
        updateStatusUi();
        showToast(T.resetToast);
      });
    }

    if (compareBtn) {
      function startHold() {
        if (!state.ops.length) return;
        state.compareOriginal = true;
        compareBtn.classList.add("is-holding");
        render();
        if (hudLeft) hudLeft.textContent = T.compareHold;
      }
      function endHold() {
        if (!state.compareOriginal) return;
        state.compareOriginal = false;
        compareBtn.classList.remove("is-holding");
        render();
        updateStatusUi(
          state.sampleId === "receipt"
            ? T.sampleReceiptLoaded
            : state.sampleId === "street"
              ? T.sampleStreetLoaded
              : fmt(T.localLoaded, { w: state.width, h: state.height })
        );
      }
      compareBtn.addEventListener("pointerdown", startHold);
      compareBtn.addEventListener("pointerup", endHold);
      compareBtn.addEventListener("pointerleave", endHold);
      compareBtn.addEventListener("pointercancel", endHold);
      compareBtn.addEventListener("keydown", function (e) {
        if (e.key === " " || e.key === "Enter") startHold();
      });
      compareBtn.addEventListener("keyup", endHold);
    }

    function handleExport(format) {
      Engine.exportCleanImage(state, format, function (info) {
        if (receiptEl && receiptTitle && receiptBody) {
          receiptTitle.textContent = fmt(T.receiptTitle, { fmt: info.format });
          receiptBody.textContent = fmt(T.receiptBody, {
            w: info.width,
            h: info.height,
            n: state.ops.length,
          });
          receiptEl.hidden = false;
        }
      });
    }

    if (exportPngBtn) {
      exportPngBtn.addEventListener("click", function () {
        handleExport("png");
      });
    }
    if (exportJpegBtn) {
      exportJpegBtn.addEventListener("click", function () {
        handleExport("jpeg");
      });
    }

    // Boot immediately with Street Sample pre-masked so users can test in 1 second
    loadSample("street", true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initThemeToggle();
      initWorkbench();
    });
  } else {
    initThemeToggle();
    initWorkbench();
  }
})();
