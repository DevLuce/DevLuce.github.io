/* Celrik — 12-Frame Light-Table UI Controller (6 Languages, Zero HTML Injection) */
(function () {
  "use strict";

  var COPY = {
    en: {
      play: "Play",
      pause: "Pause",
      onionOn: "Onion-Skin ON",
      onionOff: "Onion-Skin OFF",
      playingStatus: "PLAYING",
      drawingStatus: "LIGHT-TABLE READY",
      maxReached: "12-frame browser studio limit reached.",
      minReached: "Keep at least 1 frame on the pegbar.",
      gifReadyTitle: "GIF89a Ready (Zero Watermark)",
      gifMeta: "{frames} frames · {fps} fps · {kb} KB · 360×360 GIF89a",
      toastExported: "Downloaded celrik-flipbook.gif ({kb} KB, {frames} frames).",
      toastReset: "Reloaded 6-frame bouncing ball sample.",
      frameAria: "Select frame {n}",
    },
    ko: {
      play: "재생",
      pause: "일시정지",
      onionOn: "어니언스킨 ON",
      onionOff: "어니언스킨 OFF",
      playingStatus: "재생 중",
      drawingStatus: "라이트테이블 준비",
      maxReached: "브라우저 도구는 최대 12프레임까지 지원합니다.",
      minReached: "최소 1프레임은 유지되어야 합니다.",
      gifReadyTitle: "무워터마크 GIF89a 생성 완료",
      gifMeta: "{frames}프레임 · {fps}fps · {kb} KB · 360×360 GIF89a",
      toastExported: "celrik-flipbook.gif 저장 완료 ({kb} KB · {frames}프레임).",
      toastReset: "6프레임 튀는 공 샘플을 다시 불러왔습니다.",
      frameAria: "{n}번 프레임 선택",
    },
    ja: {
      play: "再生",
      pause: "一時停止",
      onionOn: "オニオンスキン ON",
      onionOff: "オニオンスキン OFF",
      playingStatus: "再生中",
      drawingStatus: "ライトテーブル待機",
      maxReached: "ブラウザ版は最大12フレームまで作成できます。",
      minReached: "最低1フレームは必要です。",
      gifReadyTitle: "透かしなしGIF89a書き出し完了",
      gifMeta: "{frames}フレーム · {fps}fps · {kb} KB · 360×360 GIF89a",
      toastExported: "celrik-flipbook.gif を保存しました（{kb} KB・{frames}フレーム）。",
      toastReset: "6フレームの跳ねるボール見本を再読込しました。",
      frameAria: "フレーム {n} を選択",
    },
    es: {
      play: "Reproducir",
      pause: "Pausar",
      onionOn: "Papel cebolla ON",
      onionOff: "Papel cebolla OFF",
      playingStatus: "REPRODUCIENDO",
      drawingStatus: "MESA DE LUZ LISTA",
      maxReached: "Límite de 12 cuadros alcanzado en la herramienta web.",
      minReached: "Conserva al menos 1 cuadro en la regleta.",
      gifReadyTitle: "GIF89a listo sin marca de agua",
      gifMeta: "{frames} cuadros · {fps} fps · {kb} KB · 360×360 GIF89a",
      toastExported: "Descargado celrik-flipbook.gif ({kb} KB, {frames} cuadros).",
      toastReset: "Muestra de pelota saltarina de 6 cuadros restaurada.",
      frameAria: "Seleccionar cuadro {n}",
    },
    de: {
      play: "Abspielen",
      pause: "Pause",
      onionOn: "Zwiebelschale AN",
      onionOff: "Zwiebelschale AUS",
      playingStatus: "WIEDERGABE",
      drawingStatus: "LEUCHTTISCH BEREIT",
      maxReached: "Browser-Limit von 12 Frames erreicht.",
      minReached: "Mindestens 1 Frame muss erhalten bleiben.",
      gifReadyTitle: "GIF89a ohne Wasserzeichen bereit",
      gifMeta: "{frames} Frames · {fps} fps · {kb} KB · 360×360 GIF89a",
      toastExported: "celrik-flipbook.gif gespeichert ({kb} KB, {frames} Frames).",
      toastReset: "6-Frames-Hüpfball-Beispiel wiederhergestellt.",
      frameAria: "Frame {n} auswählen",
    },
    "zh-hant": {
      play: "播放",
      pause: "暫停",
      onionOn: "洋蔥皮 開",
      onionOff: "洋蔥皮 關",
      playingStatus: "播放中",
      drawingStatus: "光桌就緒",
      maxReached: "網頁版工具上限為 12 格畫格。",
      minReached: "定位尺上至少需保留 1 格畫格。",
      gifReadyTitle: "無浮水印 GIF89a 已就緒",
      gifMeta: "{frames} 畫格 · {fps} fps · {kb} KB · 360×360 GIF89a",
      toastExported: "已下載 celrik-flipbook.gif（{kb} KB，{frames} 畫格）。",
      toastReset: "已重新載入 6 格彈跳球範例。",
      frameAria: "選擇第 {n} 格",
    },
  };

  function fmt(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] !== undefined ? String(vars[k]) : "";
    });
  }

  function initThemeToggle() {
    var btns = document.querySelectorAll('[data-role="theme-toggle"]');
    if (!btns.length) return;
    var root = document.documentElement;
    var saved = "";
    try {
      saved = localStorage.getItem("celrik-theme") || "";
    } catch (_) {}
    if (saved === "dark") {
      root.setAttribute("data-theme", "dark");
    }
    function syncBtns() {
      var isDark = root.getAttribute("data-theme") === "dark";
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute("aria-pressed", isDark ? "true" : "false");
      }
    }
    syncBtns();
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "" : "dark";
        if (next) root.setAttribute("data-theme", next);
        else root.removeAttribute("data-theme");
        try {
          localStorage.setItem("celrik-theme", next || "light");
        } catch (_) {}
        syncBtns();
      });
    }
  }

  function initFlipbookTool() {
    var shell = document.getElementById("celrik-tool");
    if (!shell || !window.CelrikEngine) return;

    var langKey = shell.getAttribute("data-lang") || "en";
    var T = COPY[langKey] || COPY.en;
    var engine = window.CelrikEngine.createEngine();

    var canvas = shell.querySelector('[data-role="draw-canvas"]');
    var frameBadge = shell.querySelector('[data-role="frame-badge"]');
    var statusBadge = shell.querySelector('[data-role="canvas-status"]');
    var filmstripRail = shell.querySelector('[data-role="filmstrip-rail"]');
    var playBtn = shell.querySelector('[data-role="play-btn"]');
    var onionBtn = shell.querySelector('[data-role="onion-btn"]');
    var onionText = shell.querySelector('[data-role="onion-text"]');
    var undoBtn = shell.querySelector('[data-role="undo-btn"]');
    var clearBtn = shell.querySelector('[data-role="clear-btn"]');
    var addFrameBtn = shell.querySelector('[data-role="add-frame-btn"]');
    var dupFrameBtn = shell.querySelector('[data-role="dup-frame-btn"]');
    var delFrameBtn = shell.querySelector('[data-role="del-frame-btn"]');
    var resetBtn = shell.querySelector('[data-role="reset-btn"]');
    var exportBtn = shell.querySelector('[data-role="export-gif-btn"]');
    var redownloadBtn = shell.querySelector('[data-role="redownload-gif-btn"]');
    var exportPanel = shell.querySelector('[data-role="export-panel"]');
    var exportPreviewImg = shell.querySelector('[data-role="export-preview-img"]');
    var exportTitle = shell.querySelector('[data-role="export-title"]');
    var exportMeta = shell.querySelector('[data-role="export-meta"]');
    var toastEl = shell.querySelector('[data-role="demo-toast"]');

    var toolBtns = shell.querySelectorAll("[data-tool]");
    var swatchBtns = shell.querySelectorAll("[data-color]");
    var sizeBtns = shell.querySelectorAll("[data-size]");
    var guideBtns = shell.querySelectorAll("[data-guide]");
    var fpsBtns = shell.querySelectorAll("[data-fps]");

    var rafId = 0;
    var lastStepTs = 0;
    var drawing = false;
    var lastPt = null;
    var toastTimer = 0;
    var lastBlobUrl = "";

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.hidden = true;
      }, 3600);
    }

    function pad2(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function stopPlayback() {
      if (engine.getState().playing) {
        engine.setPlaying(false);
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    }

    function renderFilmstrip() {
      if (!filmstripRail) return;
      var st = engine.getState();
      var frag = document.createDocumentFragment();
      for (var i = 0; i < st.frameCount; i++) {
        (function (idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "frame-thumb" + (idx === st.currentIndex ? " is-active" : "");
          btn.setAttribute("data-frame-index", String(idx));
          btn.setAttribute("aria-label", fmt(T.frameAria, { n: idx + 1 }));
          btn.setAttribute("aria-pressed", idx === st.currentIndex ? "true" : "false");

          var img = document.createElement("img");
          img.src = engine.getFrameThumbnailDataUrl(idx);
          img.alt = "";
          img.width = 72;
          img.height = 72;

          var num = document.createElement("span");
          num.className = "frame-thumb__num tabular";
          num.textContent = pad2(idx + 1);

          btn.appendChild(img);
          btn.appendChild(num);
          btn.addEventListener("click", function () {
            stopPlayback();
            engine.selectFrame(idx);
            syncAll();
          });
          frag.appendChild(btn);
        })(i);
      }
      filmstripRail.replaceChildren(frag);
    }

    function syncControls() {
      var st = engine.getState();
      if (frameBadge) {
        frameBadge.textContent = "F " + pad2(st.currentIndex + 1) + "/" + pad2(st.frameCount) + " · " + st.fps + "fps";
      }
      if (statusBadge) {
        statusBadge.textContent = st.playing ? T.playingStatus + " · " + st.fps + "fps" : T.drawingStatus;
      }
      if (playBtn) {
        playBtn.textContent = st.playing ? T.pause : T.play;
        playBtn.setAttribute("aria-pressed", st.playing ? "true" : "false");
      }
      if (onionBtn) {
        onionBtn.classList.toggle("is-active", st.onionSkin);
        onionBtn.setAttribute("aria-pressed", st.onionSkin ? "true" : "false");
      }
      if (onionText) {
        onionText.textContent = st.onionSkin ? T.onionOn : T.onionOff;
      }
      if (undoBtn) {
        undoBtn.disabled = !st.canUndo;
      }
      if (addFrameBtn) {
        addFrameBtn.disabled = st.frameCount >= engine.MAX_FRAMES;
      }
      if (dupFrameBtn) {
        dupFrameBtn.disabled = st.frameCount >= engine.MAX_FRAMES;
      }
      if (delFrameBtn) {
        delFrameBtn.disabled = st.frameCount <= 1;
      }
      for (var i = 0; i < toolBtns.length; i++) {
        var activeTool = toolBtns[i].getAttribute("data-tool") === st.tool;
        toolBtns[i].classList.toggle("is-active", activeTool);
        toolBtns[i].setAttribute("aria-pressed", activeTool ? "true" : "false");
      }
      for (var c = 0; c < swatchBtns.length; c++) {
        var activeColor = swatchBtns[c].getAttribute("data-color") === st.color && st.tool === "pen";
        swatchBtns[c].classList.toggle("is-active", activeColor);
        swatchBtns[c].setAttribute("aria-pressed", activeColor ? "true" : "false");
      }
      for (var s = 0; s < sizeBtns.length; s++) {
        var activeSize = Number(sizeBtns[s].getAttribute("data-size")) === st.strokeSize;
        sizeBtns[s].classList.toggle("is-active", activeSize);
        sizeBtns[s].setAttribute("aria-pressed", activeSize ? "true" : "false");
      }
      for (var g = 0; g < guideBtns.length; g++) {
        var activeGuide = guideBtns[g].getAttribute("data-guide") === st.guide;
        guideBtns[g].classList.toggle("is-active", activeGuide);
        guideBtns[g].setAttribute("aria-pressed", activeGuide ? "true" : "false");
      }
      for (var f = 0; f < fpsBtns.length; f++) {
        var activeFps = Number(fpsBtns[f].getAttribute("data-fps")) === st.fps;
        fpsBtns[f].classList.toggle("is-active", activeFps);
        fpsBtns[f].setAttribute("aria-pressed", activeFps ? "true" : "false");
      }
    }

    function syncAll() {
      engine.renderComposite(canvas);
      syncControls();
      renderFilmstrip();
    }

    function playbackTick(ts) {
      var st = engine.getState();
      if (!st.playing) return;
      var interval = 1000 / Math.max(1, st.fps);
      if (ts - lastStepTs >= interval) {
        lastStepTs = ts;
        engine.stepFrame();
        engine.renderComposite(canvas);
        syncControls();
        // Highlight active filmstrip tile without rebuilding DOM every frame
        if (filmstripRail) {
          var cur = engine.getState().currentIndex;
          var kids = filmstripRail.children;
          for (var i = 0; i < kids.length; i++) {
            kids[i].classList.toggle("is-active", i === cur);
          }
        }
      }
      rafId = requestAnimationFrame(playbackTick);
    }

    function canvasPoint(ev) {
      var rect = canvas.getBoundingClientRect();
      var scaleX = canvas.width / Math.max(1, rect.width);
      var scaleY = canvas.height / Math.max(1, rect.height);
      return {
        x: (ev.clientX - rect.left) * scaleX,
        y: (ev.clientY - rect.top) * scaleY,
      };
    }

    canvas.addEventListener("pointerdown", function (ev) {
      if (ev.button !== undefined && ev.button !== 0 && ev.pointerType === "mouse") return;
      stopPlayback();
      ev.preventDefault();
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(ev.pointerId);
        } catch (_) {}
      }
      drawing = true;
      var pt = canvasPoint(ev);
      lastPt = pt;
      engine.beginStroke(pt.x, pt.y);
      engine.renderComposite(canvas);
      syncControls();
    });

    canvas.addEventListener("pointermove", function (ev) {
      if (!drawing || !lastPt) return;
      ev.preventDefault();
      var pt = canvasPoint(ev);
      engine.extendStroke(lastPt.x, lastPt.y, pt.x, pt.y);
      lastPt = pt;
      engine.renderComposite(canvas);
    });

    function finishStroke() {
      if (!drawing) return;
      drawing = false;
      lastPt = null;
      syncAll();
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);

    for (var i = 0; i < toolBtns.length; i++) {
      toolBtns[i].addEventListener("click", function (ev) {
        engine.setTool(ev.currentTarget.getAttribute("data-tool"));
        syncControls();
      });
    }

    for (var c = 0; c < swatchBtns.length; c++) {
      swatchBtns[c].addEventListener("click", function (ev) {
        engine.setColor(ev.currentTarget.getAttribute("data-color"));
        syncControls();
      });
    }

    for (var s = 0; s < sizeBtns.length; s++) {
      sizeBtns[s].addEventListener("click", function (ev) {
        engine.setStrokeSize(Number(ev.currentTarget.getAttribute("data-size")));
        syncControls();
      });
    }

    for (var g = 0; g < guideBtns.length; g++) {
      guideBtns[g].addEventListener("click", function (ev) {
        engine.setGuide(ev.currentTarget.getAttribute("data-guide"));
        engine.renderComposite(canvas);
        syncControls();
      });
    }

    for (var f = 0; f < fpsBtns.length; f++) {
      fpsBtns[f].addEventListener("click", function (ev) {
        engine.setFps(Number(ev.currentTarget.getAttribute("data-fps")));
        syncControls();
      });
    }

    if (onionBtn) {
      onionBtn.addEventListener("click", function () {
        engine.toggleOnionSkin();
        engine.renderComposite(canvas);
        syncControls();
      });
    }

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        var st = engine.getState();
        if (st.playing) {
          stopPlayback();
          syncAll();
        } else {
          engine.setPlaying(true);
          lastStepTs = performance.now();
          engine.renderComposite(canvas);
          syncControls();
          rafId = requestAnimationFrame(playbackTick);
        }
      });
    }

    if (undoBtn) {
      undoBtn.addEventListener("click", function () {
        stopPlayback();
        if (engine.undo()) syncAll();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        stopPlayback();
        engine.clearCurrentFrame();
        syncAll();
      });
    }

    if (addFrameBtn) {
      addFrameBtn.addEventListener("click", function () {
        stopPlayback();
        if (!engine.addFrame()) {
          showToast(T.maxReached);
          return;
        }
        syncAll();
      });
    }

    if (dupFrameBtn) {
      dupFrameBtn.addEventListener("click", function () {
        stopPlayback();
        if (!engine.duplicateFrame()) {
          showToast(T.maxReached);
          return;
        }
        syncAll();
      });
    }

    if (delFrameBtn) {
      delFrameBtn.addEventListener("click", function () {
        stopPlayback();
        if (!engine.deleteFrame()) {
          showToast(T.minReached);
          return;
        }
        syncAll();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        stopPlayback();
        engine.resetDemo();
        if (exportPanel) exportPanel.hidden = true;
        syncAll();
        showToast(T.toastReset);
      });
    }

    function triggerDownload(url) {
      var a = document.createElement("a");
      a.href = url;
      a.download = "celrik-flipbook.gif";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    function handleExportGif() {
      stopPlayback();
      var res = engine.exportGif();
      if (lastBlobUrl) {
        URL.revokeObjectURL(lastBlobUrl);
      }
      lastBlobUrl = URL.createObjectURL(res.blob);
      var kb = (res.bytes.length / 1024).toFixed(1);

      window.__celrikLastGif = {
        header: String.fromCharCode(
          res.bytes[0], res.bytes[1], res.bytes[2],
          res.bytes[3], res.bytes[4], res.bytes[5]
        ),
        byteLength: res.bytes.length,
        frameCount: res.frameCount,
        fps: res.fps,
        width: res.width,
        height: res.height,
        url: lastBlobUrl,
        bytes: res.bytes,
      };

      if (exportPreviewImg) {
        exportPreviewImg.src = lastBlobUrl;
      }
      if (exportTitle) {
        exportTitle.textContent = T.gifReadyTitle;
      }
      if (exportMeta) {
        exportMeta.textContent = fmt(T.gifMeta, {
          frames: res.frameCount,
          fps: res.fps,
          kb: kb,
        });
      }
      if (exportPanel) {
        exportPanel.hidden = false;
      }

      triggerDownload(lastBlobUrl);
      showToast(fmt(T.toastExported, { kb: kb, frames: res.frameCount }));
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", handleExportGif);
    }
    if (redownloadBtn) {
      redownloadBtn.addEventListener("click", function () {
        if (lastBlobUrl) triggerDownload(lastBlobUrl);
      });
    }

    syncAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initThemeToggle();
      initFlipbookTool();
    });
  } else {
    initThemeToggle();
    initFlipbookTool();
  }
})();
