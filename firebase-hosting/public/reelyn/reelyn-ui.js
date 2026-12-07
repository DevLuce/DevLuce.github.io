/* Reelyn — 60-Second HTML5 Canvas One-Hand Casting & Tension Reel Demo UI
 * 100% client-side · Zero-XSS (textContent/createElement only) · 6 languages · 9:16 Brass Ruler PNG export.
 */
(function () {
  "use strict";

  var THEME_KEY = "reelyn-web-theme";

  function initThemeToggle() {
    var btns = document.querySelectorAll('[data-role="theme-toggle"]');
    var saved = "";
    try {
      saved = window.localStorage.getItem(THEME_KEY) || "";
    } catch (_) {}
    if (saved === "abyss") {
      document.documentElement.setAttribute("data-theme", "abyss");
    }
    function syncBtns() {
      var isAbyss = document.documentElement.getAttribute("data-theme") === "abyss";
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute("aria-pressed", isAbyss ? "true" : "false");
      }
    }
    syncBtns();
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "abyss" ? "" : "abyss";
        if (next) document.documentElement.setAttribute("data-theme", next);
        else document.documentElement.removeAttribute("data-theme");
        try {
          window.localStorage.setItem(THEME_KEY, next || "twilight");
        } catch (_) {}
        syncBtns();
      });
    }
  }

  var COPY = {
    en: {
      holdCast: "Hold to Cast",
      releaseCast: "Release!",
      waiting: "Scanning...",
      hookNow: "TAP TO HOOK!",
      holdReel: "Hold to Reel",
      easeLine: "Ease Line!",
      castAgain: "Cast Again",
      newSession: "Start 60s",
      cueIdle: "Hold the Brass Reel button (or Space) to charge your cast.",
      cueCharging: "Release to cast into Surface, Mid, or Deep water.",
      cueCasting: "Lure arcing into Coastal Bay...",
      cueWaiting: "Watch the underwater sonar for an approaching fish...",
      cueBite: "BITE! Tap the Brass Reel now to set the hook!",
      cueReelingSafe: "Sweet spot (25-75%) — keep reeling steadily!",
      cueReelingHigh: "High tension! Release briefly to prevent line snap.",
      cueReelingLow: "Line slack! Hold the reel to keep tension.",
      cueCaught: "Landed on the Brass Ruler!",
      cueSnapped: "Line snapped! Release sooner when tension passes 85%.",
      cueSlipped: "Hook slipped! Keep tension above 12% while fighting.",
      cueTimeUp: "60-second tide session complete!",
      zoneSweet: "SWEET SPOT",
      zoneDanger: "HIGH TENSION",
      zoneSlack: "LOW TENSION",
      zoneReady: "STANDBY",
      depthSurface: "Surface",
      depthMid: "Mid-Water",
      depthDeep: "Deep Zone",
      distLabel: "LINE DISTANCE",
      tensLabel: "LINE TENSION",
      catchCount: "{n} Caught",
      kpiLen: "Length",
      kpiWeight: "Weight",
      kpiDepth: "Depth",
      bayName: "Coastal Bay",
      weatherNames: { dawn: "Dawn", dusk: "Dusk", night: "Night", rain: "Rain" },
      fightNames: { steady_pull: "Steady Pull", burst_dash: "Burst Dash", head_shake: "Head-Shake", deep_dive: "Deep Dive", surface_leap: "Surface Leap" },
      hintKey: "Tip: Hold & release the Brass Reel button or Spacebar. Keep tension in the green 25-75% zone.",
      toastPng: "Saved 9:16 Brass Ruler trophy card PNG (1080x1920).",
      toastCopy: "Copied Tide Seed link to clipboard.",
      toastNew: "Fresh Coastal Bay tide seed loaded.",
      cardFooterLine: "Try the 60s portrait tension reel demo",
    },
    ko: {
      holdCast: "길게 눌러 캐스팅",
      releaseCast: "떼서 투척!",
      waiting: "입질 대기",
      hookNow: "지금 챔질!",
      holdReel: "홀드 감기",
      easeLine: "줄 풀기!",
      castAgain: "다시 캐스팅",
      newSession: "60초 시작",
      cueIdle: "하단 황동 릴 버튼(또는 스페이스바)을 길게 눌러 캐스팅하세요.",
      cueCharging: "버튼을 떼면 표층·중층·심층으로 루어가 날아갑니다.",
      cueCasting: "연안 만으로 포물선 캐스팅 중...",
      cueWaiting: "수중 소나 단면에서 어군이 접근하고 있습니다...",
      cueBite: "입질! 지금 황동 릴을 탭해 챔질하세요!",
      cueReelingSafe: "안전 구간(25-75%) — 리듬에 맞춰 감아 올리세요!",
      cueReelingHigh: "장력 임계! 잠깐 손을 떼어 줄 끊김을 막으세요.",
      cueReelingLow: "줄이 느슨합니다! 릴을 눌러 장력을 유지하세요.",
      cueCaught: "황동 계측자에 대어를 기록했습니다!",
      cueSnapped: "줄이 끊어졌습니다! 85%를 넘기 전에 잠시 손을 떼세요.",
      cueSlipped: "바늘이 빠졌습니다! 장력을 12% 이상 유지해 주세요.",
      cueTimeUp: "60초 연안 조류 체험을 마쳤습니다!",
      zoneSweet: "안전 구간",
      zoneDanger: "장력 위험",
      zoneSlack: "느슨함",
      zoneReady: "대기",
      depthSurface: "표층",
      depthMid: "중층",
      depthDeep: "심층",
      distLabel: "남은 거리",
      tensLabel: "실시간 장력",
      catchCount: "{n}마리 포획",
      kpiLen: "실측 길이",
      kpiWeight: "실측 무게",
      kpiDepth: "포획 수심",
      bayName: "연안 만",
      weatherNames: { dawn: "새벽", dusk: "황혼", night: "밤", rain: "비" },
      fightNames: { steady_pull: "일정 저항", burst_dash: "고속 질주", head_shake: "헤드 셰이크", deep_dive: "급잠항", surface_leap: "수면 도약" },
      hintKey: "조작 안내: 황동 릴 버튼 또는 스페이스바를 길게 누르고 떼며 25-75% 에메랄드 구간을 유지하세요.",
      toastPng: "9:16 황동 계측자 트로피 카드 PNG(1080x1920)를 저장했습니다.",
      toastCopy: "오늘의 조류 시드 링크를 복사했습니다.",
      toastNew: "새 연안 만 조류 시드를 불러왔습니다.",
      cardFooterLine: "브라우저에서 60초 세로 장력 릴 체험",
    },
    ja: {
      holdCast: "長押しキャスト",
      releaseCast: "離して投げる",
      waiting: "アタリ待ち",
      hookNow: "今すぐヒット!",
      holdReel: "長押し巻く",
      easeLine: "緩めて!",
      castAgain: "もう一度投げる",
      newSession: "60秒開始",
      cueIdle: "真鍮リールボタン（またはスペースキー）を長押ししてキャスト。",
      cueCharging: "離すタイミングで浅場・中層・深場へ投げ分けます。",
      cueCasting: "沿岸の湾へ放物線キャスト中...",
      cueWaiting: "水中ソナーに魚影が接近しています...",
      cueBite: "アタリ! 今すぐ真鍮リールをタップしてフッキング!",
      cueReelingSafe: "適正ゾーン（25-75%）— そのまま巻き上げよう!",
      cueReelingHigh: "張力危険! 一瞬離してライン切れを防ごう。",
      cueReelingLow: "ラインが緩んでいます! 長押しで張力を維持。",
      cueCaught: "真鍮メジャーに釣果を記録しました!",
      cueSnapped: "ラインが切れました! 85%超えの前に緩めてください。",
      cueSlipped: "針が外れました! 張力を12%以上に保ちましょう。",
      cueTimeUp: "60秒の潮流デモが完了しました!",
      zoneSweet: "適正ゾーン",
      zoneDanger: "張力危険",
      zoneSlack: "緩み警告",
      zoneReady: "待機中",
      depthSurface: "表層",
      depthMid: "中層",
      depthDeep: "深層",
      distLabel: "残り距離",
      tensLabel: "ライン張力",
      catchCount: "{n}匹釣獲",
      kpiLen: "実測全長",
      kpiWeight: "実測重量",
      kpiDepth: "ヒット水深",
      bayName: "沿岸の湾",
      weatherNames: { dawn: "夜明け", dusk: "黄昏", night: "夜", rain: "雨" },
      fightNames: { steady_pull: "定速引き", burst_dash: "急ダッシュ", head_shake: "首振り", deep_dive: "急潜航", surface_leap: "水面ジャンプ" },
      hintKey: "操作ヒント: 真鍮リールボタンまたはスペースキーで押し引きし、緑の25-75%帯を保ちます。",
      toastPng: "9:16 真鍮メジャートロフィーPNG（1080x1920）を保存しました。",
      toastCopy: "潮流シードURLをコピーしました。",
      toastNew: "新しい沿岸の湾シードを読み込みました。",
      cardFooterLine: "ブラウザで60秒の縦持ち張力リール体験",
    },
    es: {
      holdCast: "Mantén y Lanza",
      releaseCast: "¡Suelta!",
      waiting: "Esperando...",
      hookNow: "¡TOCA YA!",
      holdReel: "Mantén Carrete",
      easeLine: "¡Suelta Hilo!",
      castAgain: "Lanzar de Nuevo",
      newSession: "Iniciar 60s",
      cueIdle: "Mantén pulsado el carrete de latón (o Espacio) para cargar tu lance.",
      cueCharging: "Suelta para lanzar a superficie, media agua o zona profunda.",
      cueCasting: "Lanzando el señuelo en Bahía Costera...",
      cueWaiting: "Observa el sonar submarino mientras se acerca un pez...",
      cueBite: "¡PICADA! Toca el carrete ahora para clavar el anzuelo.",
      cueReelingSafe: "Zona óptima (25-75%) — ¡recoge con ritmo constante!",
      cueReelingHigh: "¡Tensión alta! Suelta un instante para evitar rotura.",
      cueReelingLow: "¡Sedal flojo! Mantén pulsado para conservar tensión.",
      cueCaught: "¡Captura medida en la regla de latón!",
      cueSnapped: "¡Se rompió el sedal! Suelta antes de superar el 85%.",
      cueSlipped: "¡El pez escapó! Mantén la tensión por encima del 12%.",
      cueTimeUp: "¡Sesión de marea de 60 segundos completada!",
      zoneSweet: "ZONA VERDE",
      zoneDanger: "TENSIÓN ALTA",
      zoneSlack: "SEDAL FLOJO",
      zoneReady: "LISTO",
      depthSurface: "Superficie",
      depthMid: "Media Agua",
      depthDeep: "Profundo",
      distLabel: "DISTANCIA",
      tensLabel: "TENSIÓN",
      catchCount: "{n} Capturas",
      kpiLen: "Longitud",
      kpiWeight: "Peso",
      kpiDepth: "Profundidad",
      bayName: "Bahía Costera",
      weatherNames: { dawn: "Amanecer", dusk: "Atardecer", night: "Noche", rain: "Lluvia" },
      fightNames: { steady_pull: "Tirón Constante", burst_dash: "Carrera Rápida", head_shake: "Sacudida", deep_dive: "Inmersión", surface_leap: "Salto" },
      hintKey: "Consejo: mantén y suelta el carrete o Espacio para mantener la tensión en el 25-75%.",
      toastPng: "Tarjeta trofeo 9:16 PNG (1080x1920) guardada.",
      toastCopy: "Enlace de semilla diaria copiado.",
      toastNew: "Nueva semilla de Bahía Costera cargada.",
      cardFooterLine: "Prueba la demo vertical de carrete de 60 s",
    },
    de: {
      holdCast: "Halten & Werfen",
      releaseCast: "Loslassen!",
      waiting: "Warten...",
      hookNow: "JETZT ANHIEB!",
      holdReel: "Einholen",
      easeLine: "Schnur Geben!",
      castAgain: "Neu Auswerfen",
      newSession: "60s Starten",
      cueIdle: "Halte die Messingrolle (oder Leertaste) gedrückt zum Auswerfen.",
      cueCharging: "Loslassen für Flach-, Mittel- oder Tiefwasser.",
      cueCasting: "Köder fliegt in die Küstenbucht...",
      cueWaiting: "Beobachte das Unterwasser-Sonar für den Biss...",
      cueBite: "BISS! Tippe jetzt auf die Rolle für den Anhieb!",
      cueReelingSafe: "Optimalbereich (25-75%) – gleichmäßig einholen!",
      cueReelingHigh: "Hohe Spannung! Kurz loslassen gegen Schnurbruch.",
      cueReelingLow: "Schnur zu locker! Gedrückt halten für Zug.",
      cueCaught: "Auf dem Messinglineal vermessen!",
      cueSnapped: "Schnur gerissen! Vor 85% kurz loslassen.",
      cueSlipped: "Fisch entkommen! Spannung über 12% halten.",
      cueTimeUp: "60-Sekunden-Gezeitenrunde abgeschlossen!",
      zoneSweet: "OPTIMAL",
      zoneDanger: "HOHE SPANNUNG",
      zoneSlack: "ZU LOCKER",
      zoneReady: "BEREIT",
      depthSurface: "Flachwasser",
      depthMid: "Mittelwasser",
      depthDeep: "Tiefwasser",
      distLabel: "DISTANZ",
      tensLabel: "SPANNUNG",
      catchCount: "{n} Gefangen",
      kpiLen: "Länge",
      kpiWeight: "Gewicht",
      kpiDepth: "Tiefe",
      bayName: "Küstenbucht",
      weatherNames: { dawn: "Morgen", dusk: "Dämmerung", night: "Nacht", rain: "Regen" },
      fightNames: { steady_pull: "Stetiger Zug", burst_dash: "Sprint", head_shake: "Kopfschütteln", deep_dive: "Tieftauchgang", surface_leap: "Sprung" },
      hintKey: "Tipp: Rolle oder Leertaste halten & loslassen, um 25-75% Spannung im grünen Bereich zu halten.",
      toastPng: "9:16 Messinglineal-Trophäenkarte PNG (1080x1920) gespeichert.",
      toastCopy: "Gezeiten-Seed-Link kopiert.",
      toastNew: "Neuer Küstenbucht-Seed geladen.",
      cardFooterLine: "60-Sekunden-Rollen-Demo im Browser testen",
    },
    "zh-hant": {
      holdCast: "長按甩竿",
      releaseCast: "放開拋投!",
      waiting: "等待咬餌",
      hookNow: "立即揚竿!",
      holdReel: "按住收線",
      easeLine: "放線降壓!",
      castAgain: "再次甩竿",
      newSession: "開始 60 秒",
      cueIdle: "長按下方黃銅捲線鈕（或空白鍵）蓄力拋投。",
      cueCharging: "放開按鈕即可投向表層、中層或深海區。",
      cueCasting: "路亞正飛向沿岸海灣...",
      cueWaiting: "觀察水下聲納，等待魚影靠近浮標...",
      cueBite: "咬餌了！立刻輕點黃銅捲線鈕揚竿中魚！",
      cueReelingSafe: "安全張力區（25-75%）— 穩定收線！",
      cueReelingHigh: "張力過高！稍微放開避免斷線。",
      cueReelingLow: "釣線過鬆！按住捲線維持張力。",
      cueCaught: "已於黃銅量尺完成漁獲紀錄！",
      cueSnapped: "釣線斷裂！超過 85% 前請先放開緩衝。",
      cueSlipped: "魚兒脫鉤！搏魚時請維持 12% 以上張力。",
      cueTimeUp: "60 秒潮汐體驗完成！",
      zoneSweet: "安全張力",
      zoneDanger: "張力過高",
      zoneSlack: "釣線過鬆",
      zoneReady: "待機中",
      depthSurface: "表層",
      depthMid: "中層",
      depthDeep: "深海",
      distLabel: "剩餘距離",
      tensLabel: "即時張力",
      catchCount: "已捕獲 {n} 尾",
      kpiLen: "實測體長",
      kpiWeight: "實測重量",
      kpiDepth: "中魚水深",
      bayName: "沿岸海灣",
      weatherNames: { dawn: "黎明", dusk: "黃昏", night: "夜晚", rain: "雨天" },
      fightNames: { steady_pull: "穩定拉扯", burst_dash: "瞬間衝刺", head_shake: "猛力甩頭", deep_dive: "深水急潛", surface_leap: "躍出水面" },
      hintKey: "操作提示：按住與放開黃銅捲線鈕或空白鍵，將張力維持在綠色 25-75% 區間。",
      toastPng: "已下載 9:16 黃銅量尺紀念卡 PNG（1080x1920）。",
      toastCopy: "已複製今日潮汐種子連結。",
      toastNew: "已載入全新沿岸海灣潮汐種子。",
      cardFooterLine: "在瀏覽器體驗 60 秒直式張力捲線釣魚",
    },
  };

  function getSkyPalette(weather) {
    if (weather === "dawn") {
      return { skyTop: "#1B3554", skyMid: "#6B7496", skyLow: "#F6BA88", sun: "#FFE8BE", glint: "255,228,182", ray: "184,236,226", waterTop: "#1C636F", waterMid: "#0E3C4C", waterDeep: "#061A26" };
    }
    if (weather === "night") {
      return { skyTop: "#050E19", skyMid: "#0D2236", skyLow: "#1F3F59", sun: "#E6EEF5", glint: "212,235,248", ray: "140,204,224", waterTop: "#0F384C", waterMid: "#092334", waterDeep: "#030D15" };
    }
    if (weather === "rain") {
      return { skyTop: "#182838", skyMid: "#2C4256", skyLow: "#5E798C", sun: "#B8CBD6", glint: "188,214,226", ray: "152,204,208", waterTop: "#154656", waterMid: "#0C2D3B", waterDeep: "#051620" };
    }
    // dusk default (Twilight Tide v2)
    return { skyTop: "#1D3557", skyMid: "#6A5472", skyLow: "#F59862", sun: "#FFD89E", glint: "255,212,148", ray: "180,234,218", waterTop: "#1B686E", waterMid: "#0E3B4A", waterDeep: "#061926" };
  }

  function formatLen(cm, unit) {
    if (unit === "imperial") return (cm / 2.54).toFixed(1) + " in";
    return cm.toFixed(1) + " cm";
  }

  function formatWeight(kg, unit) {
    if (unit === "imperial") return (kg * 2.20462).toFixed(2) + " lb";
    return kg.toFixed(2) + " kg";
  }

  function formatDepth(m, unit) {
    if (unit === "imperial") return (m * 3.28084).toFixed(1) + " ft";
    return m.toFixed(1) + " m";
  }

  function initDemo() {
    var root = document.getElementById("reelyn-demo");
    if (!root || !window.ReelynEngine) return;
    var E = window.ReelynEngine;

    var lang = root.getAttribute("data-lang") || "en";
    if (!COPY[lang]) lang = "en";
    var T = COPY[lang];

    var q = function (s) { return root.querySelector('[data-role="' + s + '"]'); };
    var canvas = q("stage-canvas");
    var ctx = canvas ? canvas.getContext("2d") : null;
    if (!canvas || !ctx) return;

    var seedBadge = q("seed-badge"), timerBadge = q("timer-badge"), catchBadge = q("catch-badge"),
      newSeedBtn = q("new-seed-btn"), cueEl = q("canvas-cue"), reelBtn = q("reel-btn"),
      reelMain = q("reel-main"), reelSub = q("reel-sub"), distVal = q("dist-val"),
      distSub = q("dist-sub"), tensVal = q("tens-val"), tensSub = q("tens-sub"),
      tensFill = q("tens-fill"), hintEl = q("reel-hint"), trophyPanel = q("trophy-panel"),
      speciesEl = q("trophy-species"), stampEl = q("trophy-stamp"), rankTierEl = q("rank-tier"),
      rankSubEl = q("rank-sub"), kpisEl = q("trophy-kpis"), ledgerEl = q("catch-ledger"),
      pngBtn = q("png-btn"), copyLinkBtn = q("copy-link-btn"), castAgainBtn = q("cast-again-btn"),
      toastEl = q("demo-toast"), soundBtn = q("sound-btn");
    var weatherBtns = root.querySelectorAll("[data-weather]");
    var unitBtns = root.querySelectorAll("[data-unit]");

    var params = new URLSearchParams(window.location.search || "");
    var tideKey = E.sanitizeTideKey(params.get("tide"));
    var weather = "dusk";
    var unit = "metric";
    var castCounter = 0;
    var toastTimer = 0;

    var state = {
      phase: "idle", // idle | charging | casting | waiting | bite | reeling | caught | escaped | complete
      sessionActive: false,
      timeLeft: 60.0,
      holding: false,
      castPower: 0.45,
      castDir: 1,
      castAnim: 0,
      waitTimer: 0,
      biteTimer: 0,
      targetDepthZone: "mid",
      lureX: 0.52,
      lureY: 0.46,
      targetLureX: 0.56,
      targetLureY: 0.68,
      specimen: null,
      distanceM: 18,
      maxDistanceM: 22,
      tension: 30,
      snapMeter: 0,
      slackMeter: 0,
      fightClock: 0,
      surgeActive: false,
      ratchetAccum: 0,
      spoolAngle: 0,
      spoolVel: 0,
      clock: 0,
      ripples: [],
      ambientFish: [],
      catches: [],
      lastCatch: null,
      lastPngUrl: "",
    };

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () {
        toastEl.hidden = true;
      }, 3200);
    }

    function seedAmbientFish() {
      var rng = E.mulberry32(E.hashSeed(tideKey + ":ambient"));
      var list = [];
      for (var i = 0; i < 6; i++) {
        var sp = E.COASTAL_SPECIES[i % E.COASTAL_SPECIES.length];
        list.push({
          x: 0.1 + rng() * 0.8,
          y: 0.52 + rng() * 0.4,
          vx: (rng() > 0.5 ? 1 : -1) * (0.03 + rng() * 0.045),
          scale: 0.42 + rng() * 0.32,
          shape: sp.shape,
          rare: sp.rarity !== "common",
        });
      }
      state.ambientFish = list;
    }

    function updateBadges() {
      if (seedBadge) seedBadge.textContent = tideKey;
      if (timerBadge) timerBadge.textContent = Math.max(0, state.timeLeft).toFixed(1) + "s";
      if (catchBadge) catchBadge.textContent = T.catchCount.replace("{n}", String(state.catches.length));
    }

    function setCue(text, cueState) {
      if (!cueEl) return;
      cueEl.textContent = text;
      cueEl.setAttribute("data-state", cueState || "default");
    }

    function updateReelButton() {
      if (!reelBtn) return;
      reelBtn.setAttribute("data-phase", state.phase);
      reelBtn.classList.toggle("is-pressed", state.holding);
      var mainText = T.holdCast;
      var subText = "HOLD";
      if (state.phase === "charging") {
        mainText = T.releaseCast;
        subText = Math.round(state.castPower * 100) + "%";
      } else if (state.phase === "casting" || state.phase === "waiting") {
        mainText = T.waiting;
        subText = state.targetDepthZone.toUpperCase();
      } else if (state.phase === "bite") {
        mainText = T.hookNow;
        subText = "TAP!";
      } else if (state.phase === "reeling") {
        mainText = state.tension > 80 ? T.easeLine : T.holdReel;
        subText = Math.round(state.tension) + "%";
      } else if (state.phase === "caught" || state.phase === "escaped") {
        mainText = T.castAgain;
        subText = "HOLD";
      } else if (state.phase === "complete") {
        mainText = T.newSession;
        subText = "60S";
      }
      if (reelMain) reelMain.textContent = mainText;
      if (reelSub) reelSub.textContent = subText;
    }

    function updateTelemetry() {
      if (distVal) {
        if (state.phase === "reeling" || state.phase === "bite") {
          distVal.textContent = formatDepth(state.distanceM, unit);
        } else if (state.phase === "charging") {
          var z = E.depthZoneFromPower(state.castPower);
          distVal.textContent = z === "surface" ? T.depthSurface : z === "mid" ? T.depthMid : T.depthDeep;
        } else {
          distVal.textContent = "--";
        }
      }
      if (distSub) {
        if (state.phase === "reeling" && state.specimen) {
          distSub.textContent = T.fightNames[state.specimen.species.fightPattern] || "";
        } else {
          distSub.textContent = T.bayName + " · " + (T.weatherNames[weather] || weather);
        }
      }
      if (tensVal) {
        tensVal.textContent = state.phase === "reeling" ? Math.round(state.tension) + "%" : "0%";
      }
      if (tensFill) {
        var pct = state.phase === "reeling" ? Math.round(state.tension) : 0;
        tensFill.style.width = pct + "%";
        if (pct > 85) tensFill.style.backgroundColor = "#EF4444";
        else if (pct > 75 || (pct > 0 && pct < 15)) tensFill.style.backgroundColor = "#F59E0B";
        else tensFill.style.backgroundColor = "#10B981";
      }
      if (tensSub) {
        if (state.phase !== "reeling") tensSub.textContent = T.zoneReady;
        else if (state.tension > 85) tensSub.textContent = T.zoneDanger;
        else if (state.tension < 15) tensSub.textContent = T.zoneSlack;
        else tensSub.textContent = T.zoneSweet;
      }
    }

    function renderTrophyPanel(specimen) {
      if (!trophyPanel || !specimen) return;
      trophyPanel.hidden = false;
      var sp = specimen.species;
      var spName = sp.names[lang] || sp.names.en;
      if (speciesEl) speciesEl.textContent = spName;
      if (stampEl) {
        stampEl.textContent =
          T.bayName +
          " · " +
          (T.weatherNames[weather] || weather) +
          " · " +
          tideKey +
          " · " +
          (T.fightNames[sp.fightPattern] || "");
      }
      if (rankTierEl) rankTierEl.textContent = specimen.rank === "S-RANK" ? "S" : specimen.rank[0];
      if (rankSubEl) rankSubEl.textContent = specimen.rank;

      if (kpisEl) {
        while (kpisEl.firstChild) kpisEl.removeChild(kpisEl.firstChild);
        var items = [
          [T.kpiLen, formatLen(specimen.lengthCm, unit)],
          [T.kpiWeight, formatWeight(specimen.weightKg, unit)],
          [T.kpiDepth, formatDepth(specimen.depthM, unit)],
        ];
        for (var i = 0; i < items.length; i++) {
          var box = document.createElement("div");
          box.className = "trophy-kpi";
          var lbl = document.createElement("span");
          lbl.className = "trophy-kpi__label";
          lbl.textContent = items[i][0];
          var val = document.createElement("span");
          val.className = "trophy-kpi__val tabular";
          val.textContent = items[i][1];
          box.appendChild(lbl);
          box.appendChild(val);
          kpisEl.appendChild(box);
        }
      }

      if (ledgerEl) {
        while (ledgerEl.firstChild) ledgerEl.removeChild(ledgerEl.firstChild);
        for (var j = 0; j < state.catches.length; j++) {
          var c = state.catches[j];
          var chip = document.createElement("span");
          chip.className = "catch-chip";
          chip.textContent =
            "#" +
            (j + 1) +
            " " +
            (c.species.names[lang] || c.species.names.en) +
            " · " +
            formatLen(c.lengthCm, unit) +
            " (" +
            c.rank +
            ")";
          ledgerEl.appendChild(chip);
        }
      }
    }

    function startCastLaunch() {
      if (!state.sessionActive) {
        state.sessionActive = true;
        state.timeLeft = 60.0;
      }
      castCounter++;
      var rng = E.mulberry32(E.hashSeed(tideKey + ":" + weather + ":cast:" + castCounter));
      state.targetDepthZone = E.depthZoneFromPower(state.castPower);
      var sp = E.pickSpeciesForCast(rng, state.targetDepthZone, weather);
      state.specimen = E.rollSpecimen(sp, rng);
      state.targetLureX = 0.44 + state.castPower * 0.36;
      state.targetLureY =
        state.targetDepthZone === "surface"
          ? 0.56
          : state.targetDepthZone === "mid"
          ? 0.7
          : 0.84;
      state.castAnim = 0;
      state.waitTimer = 0.85 + rng() * 1.1;
      state.biteTimer = 2.6;
      state.phase = "casting";
      setCue(T.cueCasting, "default");
      updateReelButton();
    }

    function startReeling() {
      state.phase = "reeling";
      state.distanceM = Math.max(9, Math.min(20, state.specimen.depthM * 0.72 + 5));
      state.maxDistanceM = state.distanceM + 8;
      state.tension = 44;
      state.snapMeter = 0;
      state.slackMeter = 0;
      state.fightClock = 0;
      state.holding = true;
      E.playReelClick(0.5);
      setCue(T.cueReelingSafe, "default");
      updateReelButton();
    }

    function resetSession(nextTideKey) {
      if (nextTideKey) tideKey = nextTideKey;
      castCounter = 0;
      state.phase = "idle";
      state.sessionActive = false;
      state.timeLeft = 60.0;
      state.holding = false;
      state.castPower = 0.45;
      state.specimen = null;
      state.catches = [];
      state.lastCatch = null;
      state.ripples = [];
      if (trophyPanel) trophyPanel.hidden = true;
      seedAmbientFish();
      setCue(T.cueIdle, "default");
      updateBadges();
      updateTelemetry();
      updateReelButton();
    }

    function onReelPress() {
      if (state.phase === "complete") {
        resetSession(tideKey);
        return;
      }
      if (state.phase === "idle" || state.phase === "caught" || state.phase === "escaped") {
        state.phase = "charging";
        state.holding = true;
        state.castPower = 0.2;
        state.castDir = 1;
        setCue(T.cueCharging, "default");
        updateReelButton();
        return;
      }
      if (state.phase === "bite") {
        startReeling();
        return;
      }
      if (state.phase === "reeling") {
        state.holding = true;
        updateReelButton();
      }
    }

    function onReelRelease() {
      if (state.phase === "charging" && state.holding) {
        state.holding = false;
        startCastLaunch();
        return;
      }
      if (state.phase === "reeling") {
        state.holding = false;
        updateReelButton();
      }
    }

    /* ============================================================
     * 9:16 BRASS RULER TROPHY CARD PNG GENERATOR (1080 x 1920)
     * ============================================================ */
    function exportTrophyPng() {
      var target = state.lastCatch || (state.catches.length ? state.catches[state.catches.length - 1] : null);
      if (!target) return "";

      var off = document.createElement("canvas");
      off.width = 1080;
      off.height = 1920;
      var c = off.getContext("2d");
      if (!c) return "";

      // Opaque 4-corner Deep Ocean #0B2838 background
      c.fillStyle = "#0B2838";
      c.fillRect(0, 0, 1080, 1920);

      // Twilight horizon glow at top
      var skyGrad = c.createLinearGradient(0, 0, 0, 560);
      skyGrad.addColorStop(0, "#1E3A5F");
      skyGrad.addColorStop(0.65, "#425B78");
      skyGrad.addColorStop(1, "#0B2838");
      c.fillStyle = skyGrad;
      c.fillRect(0, 0, 1080, 560);

      c.strokeStyle = "rgba(212, 168, 83, 0.42)"; c.lineWidth = 3; c.strokeRect(72, 180, 936, 1560);
      c.textAlign = "center"; c.fillStyle = "#D4A853"; c.font = '700 32px "JetBrains Mono", monospace';
      c.fillText("REELYN · COASTAL BAY FIELD RECORD", 540, 260);
      c.fillStyle = "#B2CEDB"; c.font = '500 28px "Instrument Sans", sans-serif';
      c.fillText(T.bayName + "  ·  " + (T.weatherNames[weather] || weather) + "  ·  " + tideKey, 540, 312);

      var cardX = 110, cardY = 380, cardW = 860, cardH = 1060;
      c.fillStyle = "#F4EFE6"; c.fillRect(cardX, cardY, cardW, cardH);

      var rulerGrad = c.createLinearGradient(cardX, cardY, cardX, cardY + 92);
      rulerGrad.addColorStop(0, "#E5BE6D"); rulerGrad.addColorStop(1, "#C7963A");
      c.fillStyle = rulerGrad; c.fillRect(cardX, cardY, cardW, 92);
      c.strokeStyle = "#1A1205";
      for (var tick = 0; tick <= 80; tick++) {
        var tx = cardX + 30 + tick * 10;
        var th = tick % 10 === 0 ? 34 : tick % 5 === 0 ? 22 : 13;
        c.lineWidth = tick % 10 === 0 ? 3 : 1.5;
        c.beginPath(); c.moveTo(tx, cardY); c.lineTo(tx, cardY + th); c.stroke();
        if (tick % 20 === 0) {
          c.fillStyle = "#1A1205"; c.font = '700 22px "JetBrains Mono", monospace';
          c.fillText(String(tick) + "cm", tx, cardY + 72);
        }
      }

      var teakGrad = c.createLinearGradient(cardX, cardY + 92, cardX, cardY + 510);
      teakGrad.addColorStop(0, "#5E432C"); teakGrad.addColorStop(0.5, "#745437"); teakGrad.addColorStop(1, "#4E3622");
      c.fillStyle = teakGrad; c.fillRect(cardX, cardY + 92, cardW, 418);
      c.strokeStyle = "rgba(24, 14, 6, 0.34)"; c.lineWidth = 2;
      for (var pl = 1; pl < 4; pl++) {
        var py = cardY + 92 + pl * 104;
        c.beginPath(); c.moveTo(cardX, py); c.lineTo(cardX + cardW, py); c.stroke();
      }
      var spotGrad = c.createRadialGradient(540, cardY + 300, 40, 540, cardY + 300, 390);
      spotGrad.addColorStop(0, "rgba(255, 232, 186, 0.16)"); spotGrad.addColorStop(1, "rgba(12, 8, 4, 0.28)");
      c.fillStyle = spotGrad; c.fillRect(cardX, cardY + 92, cardW, 418);

      E.drawVectorFish(c, target.species.shape, 540, cardY + 318, 5.1, target.species.colors, false, false, 0.35);

      c.save(); c.fillStyle = "#D4A853"; c.strokeStyle = "#8A6214"; c.lineWidth = 5;
      c.beginPath(); c.arc(cardX + cardW - 108, cardY + 190, 68, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = "#102330"; c.font = '700 50px "JetBrains Mono", monospace';
      c.fillText(target.rank === "S-RANK" ? "S" : target.rank[0], cardX + cardW - 108, cardY + 194);
      c.font = '700 20px "JetBrains Mono", monospace';
      c.fillText(target.rank, cardX + cardW - 108, cardY + 228); c.restore();

      var spName = target.species.names[lang] || target.species.names.en;
      c.fillStyle = "#102330"; c.font = '700 64px "Fraunces", Georgia, serif';
      c.fillText(spName, 540, cardY + 610, 780);
      c.fillStyle = "#8A6214"; c.font = '700 52px "JetBrains Mono", monospace';
      c.fillText(formatLen(target.lengthCm, unit) + "   |   " + formatWeight(target.weightKg, unit), 540, cardY + 720, 780);
      c.fillStyle = "#475C6B"; c.font = '600 30px "Instrument Sans", sans-serif';
      c.fillText((T.fightNames[target.species.fightPattern] || "") + "  ·  " + formatDepth(target.depthM, unit), 540, cardY + 800, 780);
      c.strokeStyle = "rgba(16, 35, 48, 0.18)"; c.lineWidth = 2;
      c.beginPath(); c.moveTo(cardX + 60, cardY + 880); c.lineTo(cardX + cardW - 60, cardY + 880); c.stroke();
      c.fillStyle = "#102330"; c.font = '700 32px "JetBrains Mono", monospace';
      c.fillText(T.catchCount.replace("{n}", String(state.catches.length)) + "  ·  60-Species Atlas", 540, cardY + 960, 780);
      c.fillStyle = "#F5F2EB"; c.font = '700 36px "JetBrains Mono", monospace';
      c.fillText("devluce-studio.web.app/reelyn", 540, 1580, 900);
      c.fillStyle = "#B2CEDB"; c.font = '500 28px "Instrument Sans", sans-serif';
      c.fillText(T.cardFooterLine, 540, 1636, 900);

      var dataUrl = off.toDataURL("image/png");
      state.lastPngUrl = dataUrl;
      var a = document.createElement("a");
      a.href = dataUrl;
      a.download = "reelyn-trophy-" + target.species.id + "-" + tideKey + ".png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(T.toastPng);
      return dataUrl;
    }

    function drawConcentricReel(cx, cy, r, tension, angle, isActive) {
      ctx.save();
      var startA = Math.PI * 0.83, sweep = Math.PI * 1.34;
      ctx.fillStyle = "rgba(7, 24, 36, 0.84)";
      ctx.beginPath(); ctx.arc(cx, cy, r + 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(212, 168, 83, 0.55)"; ctx.lineWidth = 1.6; ctx.stroke();

      ctx.lineWidth = 7; ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(245, 242, 235, 0.15)";
      ctx.beginPath(); ctx.arc(cx, cy, r + 2.5, startA, startA + sweep); ctx.stroke();
      ctx.strokeStyle = "rgba(16, 185, 129, 0.42)";
      ctx.beginPath(); ctx.arc(cx, cy, r + 2.5, startA + sweep * 0.25, startA + sweep * 0.75); ctx.stroke();
      if (isActive && tension > 0) {
        var tCol = tension > 85 ? "#EF4444" : tension > 75 || tension < 15 ? "#F59E0B" : "#10B981";
        var endA = startA + sweep * Math.min(1, tension / 100);
        ctx.strokeStyle = tCol; ctx.beginPath(); ctx.arc(cx, cy, r + 2.5, startA, endA); ctx.stroke();
        ctx.fillStyle = "#FFF7E2"; ctx.beginPath();
        ctx.arc(cx + Math.cos(endA) * (r + 2.5), cy + Math.sin(endA) * (r + 2.5), 3.6, 0, Math.PI * 2); ctx.fill();
      }

      ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle);
      var spGrad = ctx.createRadialGradient(-r * 0.2, -r * 0.25, 3, 0, 0, r * 0.78);
      spGrad.addColorStop(0, "#F8E3A3"); spGrad.addColorStop(0.55, "#D4A853"); spGrad.addColorStop(1, "#8C631C");
      ctx.fillStyle = spGrad; ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#F5D98E"; ctx.lineWidth = 1.4; ctx.stroke();

      ctx.fillStyle = "#0A1E2B"; ctx.strokeStyle = "rgba(246, 223, 159, 0.55)"; ctx.lineWidth = 1;
      for (var p = 0; p < 6; p++) {
        var pa = (p * Math.PI) / 3;
        ctx.beginPath(); ctx.arc(Math.cos(pa) * r * 0.48, Math.sin(pa) * r * 0.48, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      ctx.strokeStyle = "#E8C370"; ctx.lineWidth = 4.2; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 0.66, 0); ctx.stroke();
      var knobG = ctx.createRadialGradient(r * 0.68, -2, 1, r * 0.68, 0, 7.5);
      knobG.addColorStop(0, "#B87A45"); knobG.addColorStop(0.7, "#6E421F"); knobG.addColorStop(1, "#3B210E");
      ctx.fillStyle = knobG; ctx.beginPath(); ctx.ellipse(r * 0.68, 0, 7.2, 5.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#E5BA63"; ctx.lineWidth = 1.1; ctx.stroke();

      ctx.fillStyle = "#F6DF9F"; ctx.beginPath(); ctx.arc(0, 0, r * 0.21, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#7D5614"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.restore();

      if (isActive) {
        ctx.fillStyle = "#F5F2EB"; ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.textAlign = "center";
        ctx.fillText(Math.round(tension) + "%", cx, cy + r + 22);
      }
      ctx.restore();
    }

    /* ============================================================
     * 60FPS CANVAS RENDERING v2 (WAVES · GLINTS · GOD-RAYS · CAUSTICS · REEL)
     * ============================================================ */
    function renderCanvas() {
      var W = canvas.width;
      var H = canvas.height;
      var waterY = Math.round(H * 0.43);
      var pal = getSkyPalette(weather);
      var t = state.clock;

      // 1. Top Sky Gradient
      var skyGrad = ctx.createLinearGradient(0, 0, 0, waterY);
      skyGrad.addColorStop(0, pal.skyTop);
      skyGrad.addColorStop(0.56, pal.skyMid);
      skyGrad.addColorStop(1, pal.skyLow);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, waterY + 6);

      // Sun / Moon disc & warm horizon reflection
      ctx.save();
      var sunX = W * 0.72;
      var sunY = waterY - 46;
      var sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 118);
      sunGlow.addColorStop(0, pal.sun);
      sunGlow.addColorStop(0.36, "rgba(" + pal.glint + ", 0.34)");
      sunGlow.addColorStop(1, "rgba(" + pal.glint + ", 0)");
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 118, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.sun;
      ctx.globalAlpha = weather === "rain" ? 0.38 : 0.9;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Distant headland & lighthouse silhouette
      ctx.fillStyle = "rgba(11, 29, 44, 0.78)";
      ctx.beginPath();
      ctx.moveTo(0, waterY + 2);
      ctx.quadraticCurveTo(W * 0.16, waterY - 38, W * 0.36, waterY + 2);
      ctx.lineTo(W * 0.62, waterY + 2);
      ctx.quadraticCurveTo(W * 0.82, waterY - 26, W, waterY - 8);
      ctx.lineTo(W, waterY + 2);
      ctx.closePath();
      ctx.fill();

      ctx.fillRect(W * 0.175, waterY - 46, 8, 28);
      ctx.fillStyle = "#F5D07A";
      ctx.beginPath();
      ctx.arc(W * 0.175 + 4, waterY - 48, 3.2, 0, Math.PI * 2);
      ctx.fill();

      if (weather === "rain") {
        ctx.strokeStyle = "rgba(195, 222, 238, 0.25)";
        ctx.lineWidth = 1.2;
        for (var r = 0; r < 24; r++) {
          var rx = ((r * 67 + t * 90) % (W + 40)) - 20;
          var ry = (r * 41 + t * 280) % waterY;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 5, ry + 14);
          ctx.stroke();
        }
      }

      // 2. Underwater Volume Gradient (luminous turquoise-emerald -> deep marine)
      var waterGrad = ctx.createLinearGradient(0, waterY, 0, H);
      waterGrad.addColorStop(0, pal.waterTop);
      waterGrad.addColorStop(0.42, pal.waterMid);
      waterGrad.addColorStop(1, pal.waterDeep);
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, waterY, W, H - waterY);

      // 3. Volumetric Underwater God-Rays (angled from sun side)
      ctx.save();
      for (var s = 0; s < 6; s++) {
        var sway = Math.sin(t * 0.65 + s * 1.3) * 18;
        var sx = W * (0.12 + s * 0.155) + sway;
        var alpha = (0.09 + 0.05 * Math.sin(t * 0.9 + s * 1.7)) * (weather === "night" ? 0.65 : 1);
        var rayW = 16 + (s % 3) * 9;
        var shaft = ctx.createLinearGradient(sx, waterY, sx - 68, H);
        shaft.addColorStop(0, "rgba(" + pal.ray + ", " + alpha.toFixed(3) + ")");
        shaft.addColorStop(0.55, "rgba(" + pal.ray + ", " + (alpha * 0.42).toFixed(3) + ")");
        shaft.addColorStop(1, "rgba(" + pal.ray + ", 0)");
        ctx.fillStyle = shaft;
        ctx.beginPath();
        ctx.moveTo(sx - rayW, waterY);
        ctx.lineTo(sx + rayW, waterY);
        ctx.lineTo(sx + rayW * 2.5 - 52, H);
        ctx.lineTo(sx - rayW * 2.5 - 78, H);
        ctx.closePath();
        ctx.fill();
      }

      // 4. Subtle Underwater Caustics Water-Light Lattice
      ctx.lineWidth = 1.25;
      for (var cRow = 0; cRow < 4; cRow++) {
        var baseY = waterY + 18 + cRow * 28;
        var cAlpha = (0.17 - cRow * 0.032) * (weather === "night" ? 0.6 : 1);
        ctx.strokeStyle = "rgba(" + pal.ray + ", " + cAlpha.toFixed(3) + ")";
        ctx.beginPath();
        for (var cxp = 0; cxp <= W; cxp += 16) {
          var cyWave =
            baseY +
            Math.sin(cxp * 0.022 + t * 1.55 + cRow * 1.6) * 5.5 +
            Math.cos(cxp * 0.041 - t * 1.15 + cRow) * 3.2;
          if (cxp === 0) ctx.moveTo(cxp, cyWave);
          else ctx.lineTo(cxp, cyWave);
        }
        ctx.stroke();
      }
      for (var n = 0; n < 10; n++) {
        var bx = ((n * 83 + t * (10 + (n % 3) * 5)) % (W - 40)) + 20;
        var by = H - ((n * 47 + t * (18 + (n % 4) * 6)) % (H - waterY - 12));
        ctx.fillStyle = "rgba(" + pal.ray + ", 0.22)";
        ctx.beginPath();
        ctx.arc(bx, by, 1.3 + (n % 3) * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Depth ruler ticks on left edge (10m, 20m, 30m)
      ctx.save();
      ctx.strokeStyle = "rgba(212, 168, 83, 0.38)";
      ctx.fillStyle = "rgba(198, 224, 234, 0.76)";
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = "left";
      var depths = [
        { label: unit === "imperial" ? "30ft" : "10m", y: waterY + (H - waterY) * 0.25 },
        { label: unit === "imperial" ? "65ft" : "20m", y: waterY + (H - waterY) * 0.58 },
        { label: unit === "imperial" ? "95ft" : "30m", y: waterY + (H - waterY) * 0.88 },
      ];
      for (var d = 0; d < depths.length; d++) {
        ctx.beginPath();
        ctx.moveTo(10, depths[d].y);
        ctx.lineTo(24, depths[d].y);
        ctx.stroke();
        ctx.fillText(depths[d].label, 28, depths[d].y + 4);
      }
      ctx.restore();

      // 5. Multi-Layer Animated Ocean Waves + Surface Fresnel Specular Glints
      ctx.save();
      var waveDefs = [
        { amp: 3.4, freq: 0.017, speed: 1.4, off: -3, fill: "rgba(" + pal.glint + ", 0.14)" },
        { amp: 4.2, freq: 0.025, speed: -2.0, off: 1, fill: "rgba(38, 132, 138, 0.32)" },
        { amp: 2.8, freq: 0.036, speed: 2.6, off: 4, fill: "rgba(16, 74, 88, 0.28)" },
      ];
      for (var wl = 0; wl < waveDefs.length; wl++) {
        var wd = waveDefs[wl];
        ctx.fillStyle = wd.fill;
        ctx.beginPath();
        ctx.moveTo(0, waterY + 22);
        for (var wx = 0; wx <= W; wx += 12) {
          var wy = waterY + wd.off + Math.sin(wx * wd.freq + t * wd.speed + wl * 1.4) * wd.amp;
          ctx.lineTo(wx, wy);
        }
        ctx.lineTo(W, waterY + 22);
        ctx.closePath();
        ctx.fill();
      }
      // Crisp Fresnel foam waterline highlight
      ctx.strokeStyle = "rgba(" + pal.glint + ", 0.72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var fx = 0; fx <= W; fx += 10) {
        var fy = waterY + Math.sin(fx * 0.024 + t * 2.3) * 3.1 + Math.cos(fx * 0.052 - t * 1.4) * 1.2;
        if (fx === 0) ctx.moveTo(fx, fy);
        else ctx.lineTo(fx, fy);
      }
      ctx.stroke();
      // Surface Fresnel specular glints shimmering along sun reflection column
      for (var g = 0; g < 16; g++) {
        var spread = (g - 7.5) * 26 + Math.sin(t * 1.4 + g * 2.1) * 14;
        var gx = Math.max(24, Math.min(W - 24, sunX + spread));
        var gy = waterY - 2 + (g % 4) * 4.5 + Math.sin(gx * 0.024 + t * 2.3) * 2.2;
        var ga = 0.2 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 3.4 + g * 1.9), 3);
        var gw = 8 + (g % 3) * 6;
        ctx.fillStyle = "rgba(" + pal.glint + ", " + ga.toFixed(2) + ")";
        ctx.beginPath();
        ctx.ellipse(gx, gy, gw, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Ambient underwater sonar fish silhouettes with natural swim curve
      for (var f = 0; f < state.ambientFish.length; f++) {
        var af = state.ambientFish[f];
        var silColor = af.rare ? "rgba(229, 186, 99, 0.48)" : "rgba(154, 212, 224, 0.30)";
        E.drawVectorFish(
          ctx,
          af.shape,
          af.x * W,
          af.y * H + Math.sin(t * 2.1 + f) * 2.5,
          af.scale,
          { body: silColor, belly: silColor, fin: silColor, accent: silColor },
          true,
          af.vx < 0,
          t * 5.2 + f * 1.4
        );
      }

      // Surface ripples
      for (var rp = 0; rp < state.ripples.length; rp++) {
        var rip = state.ripples[rp];
        ctx.save();
        ctx.strokeStyle = "rgba(245, 212, 140, " + rip.alpha.toFixed(2) + ")";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(rip.x * W, waterY, rip.r, rip.r * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Rod tip anchor (bottom-left angler perspective)
      var rodX = W * 0.16;
      var rodY = waterY - 62;
      ctx.save();
      ctx.strokeStyle = "#D4A853";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(W * 0.02, H * 0.52);
      var flex = state.phase === "reeling" ? (state.tension / 100) * 28 : state.phase === "charging" ? -state.castPower * 16 : 0;
      ctx.quadraticCurveTo(W * 0.09, waterY - 40 + flex * 0.4, rodX, rodY + flex);
      ctx.stroke();
      ctx.restore();

      var tipY = rodY + flex;

      // Cast Power Arc when charging
      if (state.phase === "charging") {
        var cx = W * 0.5;
        var cy = H * 0.72;
        ctx.save();
        ctx.lineWidth = 10;
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(245, 242, 235, 0.16)";
        ctx.beginPath();
        ctx.arc(cx, cy, 62, Math.PI * 0.8, Math.PI * 2.2);
        ctx.stroke();
        ctx.strokeStyle = "#D4A853";
        ctx.beginPath();
        ctx.arc(cx, cy, 62, Math.PI * 0.8, Math.PI * (0.8 + state.castPower * 1.4));
        ctx.stroke();
        ctx.fillStyle = "#F5F2EB";
        ctx.font = '700 18px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(Math.round(state.castPower * 100) + "%", cx, cy + 6);
        ctx.restore();
      }

      // Active Bezier Fishing Line, Lure & Hooked Fish
      if (
        state.phase === "casting" ||
        state.phase === "waiting" ||
        state.phase === "bite" ||
        state.phase === "reeling"
      ) {
        var lx = state.lureX * W;
        var ly = state.lureY * H;

        var midX = (rodX + lx) * 0.5;
        var sag =
          state.phase === "reeling"
            ? Math.max(-12, 34 - state.tension * 0.45)
            : state.phase === "casting"
            ? -64 * Math.sin(state.castAnim * Math.PI)
            : 24;
        var midY = (tipY + ly) * 0.5 + sag;

        ctx.save();
        ctx.strokeStyle =
          state.phase === "reeling" && state.tension > 85
            ? "#EF4444"
            : state.phase === "reeling" && state.tension >= 25 && state.tension <= 75
            ? "#34D399"
            : "rgba(245, 242, 235, 0.82)";
        ctx.lineWidth = state.phase === "reeling" ? 2.2 : 1.5;
        ctx.beginPath();
        ctx.moveTo(rodX, tipY);
        ctx.quadraticCurveTo(midX, midY, lx, ly);
        ctx.stroke();

        // Bobber at waterline
        var bobY = waterY + (state.phase === "bite" ? 8 + Math.sin(t * 26) * 4 : Math.sin(t * 3) * 2.5);
        ctx.fillStyle = "#EF4444";
        ctx.beginPath();
        ctx.arc(lx, bobY - 3, 5.5, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F5F2EB";
        ctx.beginPath();
        ctx.arc(lx, bobY - 3, 5.5, 0, Math.PI);
        ctx.fill();

        if (state.phase === "bite") {
          var pulse = 18 + Math.sin(t * 14) * 8;
          ctx.strokeStyle = "rgba(212, 168, 83, 0.9)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(lx, ly, pulse, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (state.phase === "reeling" && state.specimen) {
          var wiggleY = Math.sin(t * (state.surgeActive ? 22 : 11)) * 6;
          E.drawVectorFish(
            ctx,
            state.specimen.species.shape,
            lx + 18,
            ly + wiggleY,
            0.96,
            state.specimen.species.colors,
            false,
            true,
            t * (state.surgeActive ? 20 : 12)
          );
        } else {
          ctx.fillStyle = "#D4A853";
          ctx.beginPath();
          ctx.arc(lx, ly, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 6. Concentric Rotating Brass Reel + Tension Arc HUD (bottom-right)
      drawConcentricReel(
        W - 68,
        H - 72,
        40,
        state.phase === "reeling" ? state.tension : state.phase === "charging" ? state.castPower * 100 : 0,
        state.spoolAngle,
        state.phase === "reeling" || state.phase === "charging"
      );
    }

    var lastTs = performance.now();
    function tick(now) {
      var dt = Math.min(0.05, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;
      state.clock += dt;

      // Concentric brass reel spool inertia
      var targetVel =
        state.phase === "reeling"
          ? state.holding
            ? 8.8
            : state.surgeActive
            ? -3.6
            : -0.9
          : state.phase === "charging"
          ? 2.2
          : 0.28;
      state.spoolVel += (targetVel - state.spoolVel) * Math.min(1, dt * 8);
      state.spoolAngle += state.spoolVel * dt;

      // Move ambient fish
      for (var f = 0; f < state.ambientFish.length; f++) {
        var af = state.ambientFish[f];
        af.x += af.vx * dt;
        if (af.x < 0.06 || af.x > 0.94) af.vx *= -1;
      }

      // Expand ripples
      for (var rp = state.ripples.length - 1; rp >= 0; rp--) {
        state.ripples[rp].r += 42 * dt;
        state.ripples[rp].alpha -= 0.7 * dt;
        if (state.ripples[rp].alpha <= 0) state.ripples.splice(rp, 1);
      }

      // 60-second session countdown
      if (state.sessionActive && state.phase !== "complete") {
        state.timeLeft = Math.max(0, state.timeLeft - dt);
        if (state.timeLeft <= 0 && state.phase !== "reeling") {
          state.phase = "complete";
          state.holding = false;
          setCue(T.cueTimeUp, "caught");
          updateReelButton();
        }
      }

      if (state.phase === "charging") {
        state.castPower += state.castDir * 0.92 * dt;
        if (state.castPower >= 1) {
          state.castPower = 1;
          state.castDir = -1;
        } else if (state.castPower <= 0.12) {
          state.castPower = 0.12;
          state.castDir = 1;
        }
        updateReelButton();
      } else if (state.phase === "casting") {
        state.castAnim += dt * 2.1;
        var p = Math.min(1, state.castAnim);
        state.lureX = 0.18 + (state.targetLureX - 0.18) * p;
        state.lureY = 0.3 + (state.targetLureY - 0.3) * p - Math.sin(p * Math.PI) * 0.18;
        if (state.castAnim >= 1) {
          state.phase = "waiting";
          state.lureX = state.targetLureX;
          state.lureY = state.targetLureY;
          state.ripples.push({ x: state.lureX, r: 8, alpha: 0.85 });
          E.playSplash();
          setCue(T.cueWaiting, "default");
          updateReelButton();
        }
      } else if (state.phase === "waiting") {
        state.waitTimer -= dt;
        if (state.waitTimer <= 0) {
          state.phase = "bite";
          state.ripples.push({ x: state.lureX, r: 10, alpha: 0.95 });
          E.playBitePlop();
          setCue(T.cueBite, "bite");
          updateReelButton();
        }
      } else if (state.phase === "bite") {
        state.biteTimer -= dt;
        if (state.biteTimer <= 0) {
          state.phase = "escaped";
          E.playSnapPing();
          setCue(T.cueSlipped, "danger");
          updateReelButton();
        }
      } else if (state.phase === "reeling") {
        var res = E.stepFightPhysics(state, state.holding, dt);
        var ratio = Math.max(0.05, Math.min(1, state.distanceM / state.maxDistanceM));
        state.lureX = 0.24 + ratio * 0.56;
        state.lureY = 0.56 + ratio * 0.28;

        if (state.holding) {
          state.ratchetAccum += dt;
          if (state.ratchetAccum >= 0.13) {
            state.ratchetAccum = 0;
            E.playReelClick(state.tension / 100);
          }
        }

        if (res === "caught") {
          state.phase = state.timeLeft <= 0 ? "complete" : "caught";
          state.holding = false;
          state.lastCatch = state.specimen;
          state.catches.push(state.specimen);
          E.playCatchChime();
          setCue(
            T.cueCaught + " " + (state.specimen.species.names[lang] || state.specimen.species.names.en),
            "caught"
          );
          renderTrophyPanel(state.specimen);
          updateReelButton();
        } else if (res === "snapped" || res === "slipped") {
          state.phase = "escaped";
          state.holding = false;
          E.playSnapPing();
          setCue(res === "snapped" ? T.cueSnapped : T.cueSlipped, "danger");
          updateReelButton();
        } else {
          if (state.tension > 85) setCue(T.cueReelingHigh, "danger");
          else if (state.tension < 15) setCue(T.cueReelingLow, "bite");
          else setCue(T.cueReelingSafe, "default");
          updateReelButton();
        }
      }

      updateBadges();
      updateTelemetry();
      renderCanvas();
      window.requestAnimationFrame(tick);
    }

    // Pointer & Keyboard bindings for 1-hand brass reel
    if (reelBtn) {
      reelBtn.addEventListener("pointerdown", function (ev) {
        ev.preventDefault();
        onReelPress();
      });
      window.addEventListener("pointerup", function () {
        onReelRelease();
      });
      reelBtn.addEventListener("keydown", function (ev) {
        if (ev.code === "Space" || ev.code === "Enter") {
          if (!ev.repeat) {
            ev.preventDefault();
            onReelPress();
          }
        }
      });
      reelBtn.addEventListener("keyup", function (ev) {
        if (ev.code === "Space" || ev.code === "Enter") {
          ev.preventDefault();
          onReelRelease();
        }
      });
    }

    // Weather switcher
    for (var w = 0; w < weatherBtns.length; w++) {
      weatherBtns[w].addEventListener("click", function () {
        var nextW = this.getAttribute("data-weather");
        if (!nextW) return;
        weather = nextW;
        for (var j = 0; j < weatherBtns.length; j++) {
          var active = weatherBtns[j].getAttribute("data-weather") === weather;
          weatherBtns[j].classList.toggle("is-active", active);
          weatherBtns[j].setAttribute("aria-pressed", active ? "true" : "false");
        }
        updateTelemetry();
      });
    }

    // Metric / Imperial unit switcher
    for (var u = 0; u < unitBtns.length; u++) {
      unitBtns[u].addEventListener("click", function () {
        var nextU = this.getAttribute("data-unit");
        if (!nextU) return;
        unit = nextU;
        for (var j = 0; j < unitBtns.length; j++) {
          var active = unitBtns[j].getAttribute("data-unit") === unit;
          unitBtns[j].classList.toggle("is-active", active);
          unitBtns[j].setAttribute("aria-pressed", active ? "true" : "false");
        }
        if (state.lastCatch) renderTrophyPanel(state.lastCatch);
        updateTelemetry();
      });
    }

    // Sound toggle
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        var next = !E.isSoundEnabled();
        E.setSoundEnabled(next);
        soundBtn.classList.toggle("is-active", next);
        soundBtn.setAttribute("aria-pressed", next ? "true" : "false");
      });
    }

    if (newSeedBtn) {
      newSeedBtn.addEventListener("click", function () {
        var rand = Math.floor(1000 + Math.random() * 9000);
        resetSession(E.formatTodayUtc() + "-" + rand);
        showToast(T.toastNew);
      });
    }

    if (pngBtn) {
      pngBtn.addEventListener("click", function () {
        exportTrophyPng();
      });
    }

    if (copyLinkBtn) {
      copyLinkBtn.addEventListener("click", function () {
        var url = window.location.origin + window.location.pathname + "?tide=" + encodeURIComponent(tideKey);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            showToast(T.toastCopy);
          }).catch(function () {
            showToast(url);
          });
        } else {
          showToast(url);
        }
      });
    }

    if (castAgainBtn) {
      castAgainBtn.addEventListener("click", function () {
        if (state.phase === "complete") {
          resetSession(tideKey);
        } else {
          state.phase = "idle";
          setCue(T.cueIdle, "default");
          updateReelButton();
        }
      });
    }

    if (hintEl) hintEl.textContent = T.hintKey;
    resetSession(tideKey);

    // Expose read-only state & deterministic hooks for automated E2E verification
    window.ReelynDemo = {
      getState: function () {
        return {
          phase: state.phase,
          tension: state.tension,
          distanceM: state.distanceM,
          catches: state.catches.length,
          tideKey: tideKey,
          lastPngLength: state.lastPngUrl ? state.lastPngUrl.length : 0,
        };
      },
      pressReel: onReelPress,
      releaseReel: onReelRelease,
      exportTrophyPng: exportTrophyPng,
    };

    window.requestAnimationFrame(tick);
  }

  function boot() {
    initThemeToggle();
    initDemo();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
