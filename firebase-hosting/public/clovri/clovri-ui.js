/* Clovri — 6-Language UI Controller & Input Binding (Zero-XSS: textContent only) */
(function (root) {
  "use strict";

  var COPY = {
    en: {
      promptReady: "Tap crops to harvest, trees to chop, rocks to mine, or ocean + buoys to expand.",
      harvest: "Harvested ripe crop and re-planted sprout!",
      water: "Watered sprout for faster growth.",
      chop: "Chopped timber from woodland tree.",
      mine: "Mined stone from island rock node.",
      plant: "Planted fresh seasonal seed.",
      expand: "New land tile raised out of the sunlit sea!",
      needRes: "Need 10 coins and 2 wood to raise a new ocean tile.",
      villager: "Fox Carpenter says hello!",
      doneTitle: "60-Second Island Snapshot Complete",
      savedToast: "Saved 9:16 Pocket Island Postcard PNG.",
      resetToast: "Pocket island reset to starter 7×7 meadow.",
      continueToast: "Continuing in open island mode.",
      seasons: { spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" },
      postcardTitle: "Pocket Island Postcard",
      coins: "Coins",
      wood: "Wood",
      stone: "Stone",
      tiles: "Tiles",
    },
    ko: {
      promptReady: "익은 작물 수확, 나무 벌목, 바위 채광, 바다 + 부표 탭으로 섬을 넓혀 보세요.",
      harvest: "완숙 작물을 수확하고 새 씨앗을 심었습니다!",
      water: "새싹에 물을 주어 성장을 앞당겼습니다.",
      chop: "숲속 나무에서 목재를 채집했습니다.",
      mine: "섬 바위에서 석재를 채광했습니다.",
      plant: "빈 초원에 새 계절 씨앗을 심었습니다.",
      expand: "햇살 바다 위로 새로운 육지 타일이 솟아올랐습니다!",
      needRes: "섬을 확장하려면 코인 10개와 목재 2개가 필요합니다.",
      villager: "여우 목수가 반갑게 인사합니다!",
      doneTitle: "60초 포켓 섬 체험 완료",
      savedToast: "9:16 내 포켓 섬 엽서 PNG를 저장했습니다.",
      resetToast: "포켓 섬을 초기 7×7 초원으로 되돌렸습니다.",
      continueToast: "시간 제한 없이 이어서 섬을 가꿉니다.",
      seasons: { spring: "봄", summer: "여름", autumn: "가을", winter: "겨울" },
      postcardTitle: "내 포켓 섬 엽서",
      coins: "코인",
      wood: "목재",
      stone: "돌",
      tiles: "섬 타일",
    },
    ja: {
      promptReady: "作物の収穫・木の伐採・岩の採掘・海の＋ブイタップで島を広げよう。",
      harvest: "作物を収穫して新しい種をまきました！",
      water: "芽に水やりをして成長を早めました。",
      chop: "森の木から木材を採集しました。",
      mine: "島の岩から石材を採掘しました。",
      plant: "草原に季節の種をまきました。",
      expand: "陽射しの海から新しい陸地が生まれました！",
      needRes: "島の拡張にはコイン10・木材2が必要です。",
      villager: "キツネの大工が手を振っています！",
      doneTitle: "60秒ポケット島体験クリア",
      savedToast: "9:16 ポケット島絵はがき PNG を保存しました。",
      resetToast: "ポケット島を初期7×7草原へリセットしました。",
      continueToast: "時間制限なしで続けて開拓できます。",
      seasons: { spring: "春", summer: "夏", autumn: "秋", winter: "冬" },
      postcardTitle: "マイポケット島絵はがき",
      coins: "コイン",
      wood: "木材",
      stone: "石材",
      tiles: "島マス",
    },
    es: {
      promptReady: "Toca cultivos para cosechar, árboles, rocas o las boyas + del mar para expandir.",
      harvest: "¡Cultivo cosechado y brote replantado!",
      water: "Brote regado para crecer más rápido.",
      chop: "Madera recolectada del bosque.",
      mine: "Piedra extraída de la isla.",
      plant: "Semilla de temporada plantada.",
      expand: "¡Nueva casilla elevada sobre el mar soleado!",
      needRes: "Necesitas 10 monedas y 2 de madera para expandir.",
      villager: "¡El Zorro Carpintero te saluda!",
      doneTitle: "Sesión de 60 segundos completada",
      savedToast: "Postal 9:16 de tu isla guardada en PNG.",
      resetToast: "Isla reiniciada al claro inicial 7×7.",
      continueToast: "Continuando en modo isla libre.",
      seasons: { spring: "Primavera", summer: "Verano", autumn: "Otoño", winter: "Invierno" },
      postcardTitle: "Postal de Isla de Bolsillo",
      coins: "Monedas",
      wood: "Madera",
      stone: "Piedra",
      tiles: "Casillas",
    },
    de: {
      promptReady: "Tippe auf Felder, Bäume, Felsen oder Meeresbojen (+), um die Insel zu erweitern.",
      harvest: "Reife Ernte eingeholt und neu ausgesät!",
      water: "Setzling gegossen für schnelleres Wachstum.",
      chop: "Holz im Inselwald gesammelt.",
      mine: "Stein aus dem Felsen abgebaut.",
      plant: "Frische Saat gepflanzt.",
      expand: "Ein neues Landfeld steigt aus dem Meer empor!",
      needRes: "Für ein neues Feld werden 10 Münzen und 2 Holz benötigt.",
      villager: "Der Fuchs-Zimmermann winkt dir zu!",
      doneTitle: "60-Sekunden-Inselsession abgeschlossen",
      savedToast: "9:16-Inselpostkarte als PNG gespeichert.",
      resetToast: "Tascheninsel auf das 7×7-Startfeld zurückgesetzt.",
      continueToast: "Weiterbauen ohne Zeitlimit.",
      seasons: { spring: "Frühling", summer: "Sommer", autumn: "Herbst", winter: "Winter" },
      postcardTitle: "Tascheninsel-Postkarte",
      coins: "Münzen",
      wood: "Holz",
      stone: "Stein",
      tiles: "Felder",
    },
    "zh-hant": {
      promptReady: "輕點成熟作物收成、伐木、採石，或點海面＋浮標向外擴建小島。",
      harvest: "收成成熟作物並已自動補種新芽！",
      water: "已替幼苗澆水加速成長。",
      chop: "採集森林木材完成。",
      mine: "開採小島石材完成。",
      plant: "在草地播下新的季節種子。",
      expand: "新的陸地地格自陽光海面升起！",
      needRes: "擴建小島需要 10 枚金幣與 2 份木材。",
      villager: "狐狸木匠開心地向你打招呼！",
      doneTitle: "60 秒口袋小島體驗完成",
      savedToast: "已儲存 9:16 我的口袋小島明信片 PNG。",
      resetToast: "已重設為初始 7×7 陽光草地小島。",
      continueToast: "不限時間繼續佈置你的口袋小島。",
      seasons: { spring: "春", summer: "夏", autumn: "秋", winter: "冬" },
      postcardTitle: "我的口袋小島明信片",
      coins: "金幣",
      wood: "木材",
      stone: "石材",
      tiles: "小島格數",
    },
  };

  function initThemeToggle() {
    var btns = document.querySelectorAll('[data-role="theme-toggle"]');
    if (!btns.length) return;
    var stored = "";
    try {
      stored = root.localStorage.getItem("clovri-theme") || "";
    } catch (_e) {}
    if (stored === "sunset") {
      document.documentElement.setAttribute("data-theme", "sunset");
    }
    btns.forEach(function (btn) {
      var isSunset = document.documentElement.getAttribute("data-theme") === "sunset";
      btn.setAttribute("aria-pressed", isSunset ? "true" : "false");
      btn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "sunset" ? "sunlit" : "sunset";
        if (next === "sunset") document.documentElement.setAttribute("data-theme", "sunset");
        else document.documentElement.removeAttribute("data-theme");
        btn.setAttribute("aria-pressed", next === "sunset" ? "true" : "false");
        try {
          root.localStorage.setItem("clovri-theme", next);
        } catch (_e) {}
      });
    });
  }

  function initIslandDemo() {
    var shell = document.getElementById("clovri-demo");
    if (!shell || !root.ClovriEngine) return;
    var E = root.ClovriEngine;
    var lang = shell.getAttribute("data-lang") || "en";
    var T = COPY[lang] || COPY.en;

    // Parse optional ?season=spring|summer|autumn|winter
    var initSeason = "spring";
    try {
      var qp = new URLSearchParams(root.location.search).get("season");
      if (qp && E.SEASONS[qp]) initSeason = qp;
    } catch (_e) {}

    var canvas = shell.querySelector('[data-role="island-canvas"]');
    var ctx = canvas.getContext("2d");
    var elTimer = shell.querySelector('[data-role="timer-badge"]');
    var elCoins = shell.querySelector('[data-role="coins-val"]');
    var elWood = shell.querySelector('[data-role="wood-val"]');
    var elStone = shell.querySelector('[data-role="stone-val"]');
    var elTiles = shell.querySelector('[data-role="tiles-val"]');
    var elBanner = shell.querySelector('[data-role="canvas-banner"]');
    var elSummary = shell.querySelector('[data-role="summary-panel"]');
    var elSummaryTitle = shell.querySelector('[data-role="summary-title"]');
    var elSummaryKpis = shell.querySelector('[data-role="summary-kpis"]');
    var elToast = shell.querySelector('[data-role="demo-toast"]');

    var btnReset = shell.querySelector('[data-role="reset-btn"]');
    var btnPostcard = shell.querySelector('[data-role="postcard-btn"]');
    var btnPostcard2 = shell.querySelector('[data-role="summary-postcard-btn"]');
    var btnContinue = shell.querySelector('[data-role="continue-btn"]');
    var btnSummaryReset = shell.querySelector('[data-role="summary-reset-btn"]');
    var btnSound = shell.querySelector('[data-role="sound-btn"]');
    var seasonBtns = shell.querySelectorAll("[data-season]");

    var audio = E.createAudio();
    var state = E.createInitialState(initSeason);
    var toastTimer = 0;
    var summaryShown = false;

    function showToast(msg) {
      if (!elToast) return;
      elToast.textContent = msg;
      elToast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        elToast.hidden = true;
      }, 3200);
    }

    function setBanner(msg) {
      if (elBanner) elBanner.textContent = msg;
    }

    function syncSeasonButtons() {
      seasonBtns.forEach(function (b) {
        var active = b.getAttribute("data-season") === state.season;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function syncHud() {
      if (elCoins) elCoins.textContent = String(state.coins);
      if (elWood) elWood.textContent = String(state.wood);
      if (elStone) elStone.textContent = String(state.stone);
      if (elTiles) elTiles.textContent = state.landCount + " / " + E.MAX_WORLD_TILES;
      if (elTimer) {
        elTimer.textContent = state.endless ? "∞" : state.timeLeft.toFixed(1) + "s";
      }
      if (state.ended && !summaryShown) {
        summaryShown = true;
        renderSummary();
      }
    }

    function renderSummary() {
      if (!elSummary || !elSummaryKpis) return;
      if (elSummaryTitle) elSummaryTitle.textContent = T.doneTitle;
      while (elSummaryKpis.firstChild) elSummaryKpis.removeChild(elSummaryKpis.firstChild);
      var rows = [
        [T.coins, String(state.coins)],
        [T.wood, String(state.wood)],
        [T.stone, String(state.stone)],
        [T.tiles, state.landCount + " / " + E.MAX_WORLD_TILES],
      ];
      rows.forEach(function (item) {
        var box = document.createElement("div");
        box.className = "summary-kpi";
        var lbl = document.createElement("span");
        lbl.className = "summary-kpi__lbl";
        lbl.textContent = item[0];
        var val = document.createElement("span");
        val.className = "summary-kpi__val tabular";
        val.textContent = item[1];
        box.appendChild(lbl);
        box.appendChild(val);
        elSummaryKpis.appendChild(box);
      });
      elSummary.hidden = false;
    }

    function pointerToTile(ev) {
      var rect = canvas.getBoundingClientRect();
      var scaleX = canvas.width / rect.width;
      var scaleY = canvas.height / rect.height;
      var x = (ev.clientX - rect.left) * scaleX;
      var y = (ev.clientY - rect.top) * scaleY;
      var m = E.tileMetrics(canvas.width, canvas.height);
      var c = Math.floor((x - m.ox) / m.cell);
      var r = Math.floor((y - m.oy) / m.cell);
      return { r: r, c: c };
    }

    function handleTileTap(r, c) {
      var res = E.interactTile(state, r, c, canvas.width, canvas.height, audio);
      if (!res) return;
      if (res.action === "harvest") setBanner(T.harvest);
      else if (res.action === "water") setBanner(T.water);
      else if (res.action === "chop") setBanner(T.chop);
      else if (res.action === "mine") setBanner(T.mine);
      else if (res.action === "plant") setBanner(T.plant);
      else if (res.action === "expand") setBanner(T.expand);
      else if (res.action === "need_res") setBanner(T.needRes);
      else if (res.action === "villager") setBanner(T.villager);
      syncHud();
    }

    var dragging = false;
    var lastKey = "";

    canvas.addEventListener("pointerdown", function (ev) {
      dragging = true;
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(ev.pointerId);
        } catch (_e) {}
      }
      var cell = pointerToTile(ev);
      lastKey = cell.r + "," + cell.c;
      handleTileTap(cell.r, cell.c);
    });

    canvas.addEventListener("pointermove", function (ev) {
      if (!dragging) return;
      var cell = pointerToTile(ev);
      var k = cell.r + "," + cell.c;
      if (k !== lastKey) {
        lastKey = k;
        handleTileTap(cell.r, cell.c);
      }
    });

    function endDrag() {
      dragging = false;
      lastKey = "";
    }
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Keyboard accessibility (Space/Enter harvests center crop or expands)
    canvas.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        handleTileTap(2, 2);
      }
    });

    seasonBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var s = btn.getAttribute("data-season");
        if (E.SEASONS[s]) {
          state.season = s;
          syncSeasonButtons();
        }
      });
    });

    if (btnSound) {
      btnSound.addEventListener("click", function () {
        var next = !audio.isEnabled();
        audio.setEnabled(next);
        btnSound.classList.toggle("is-active", next);
        btnSound.setAttribute("aria-pressed", next ? "true" : "false");
      });
    }

    function doReset() {
      var curSeason = state.season;
      state = E.createInitialState(curSeason);
      summaryShown = false;
      if (elSummary) elSummary.hidden = true;
      setBanner(T.promptReady);
      syncHud();
      showToast(T.resetToast);
    }

    if (btnReset) btnReset.addEventListener("click", doReset);
    if (btnSummaryReset) btnSummaryReset.addEventListener("click", doReset);

    if (btnContinue) {
      btnContinue.addEventListener("click", function () {
        state.endless = true;
        state.ended = false;
        if (elSummary) elSummary.hidden = true;
        syncHud();
        showToast(T.continueToast);
      });
    }

    function exportPostcard() {
      var dataUrl = E.renderPostcardDataUrl(state, {
        seasonName: T.seasons[state.season] || state.season,
        postcardTitle: T.postcardTitle,
        coins: T.coins,
        wood: T.wood,
        stone: T.stone,
        tiles: T.tiles,
      });
      var a = document.createElement("a");
      a.href = dataUrl;
      a.download = "clovri-island-postcard-" + state.season + ".png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(T.savedToast);
    }

    if (btnPostcard) btnPostcard.addEventListener("click", exportPostcard);
    if (btnPostcard2) btnPostcard2.addEventListener("click", exportPostcard);

    // Expose safe test/debug hook for E2E verification
    shell._clovriDebug = {
      getState: function () {
        return state;
      },
      tapTile: function (r, c) {
        handleTileTap(r, c);
      },
    };

    syncSeasonButtons();
    setBanner(T.promptReady);
    syncHud();

    var lastTs = performance.now();
    function tick(now) {
      var dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      E.stepState(state, dt);
      E.drawScene(ctx, state, canvas.width, canvas.height);
      syncHud();
      root.requestAnimationFrame(tick);
    }
    root.requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initIslandDemo();
  });
})(window);
