/* Pokbi Local UI Controller — 100% Zero-XSS DOM binding + 6-language localized strings
 * Runs exclusively in browser memory with 0 bytes uploaded.
 */
(function () {
  "use strict";

  var I18N = {
    en: {
      eggTitle: "Mystery Egg",
      hudFull: "FULL",
      hudMood: "MOOD",
      btnFeed: "Feed",
      btnPet: "Pet",
      btnWalk: "8h Walk",
      btnWalkReturn: "Return Gift",
      btnHatch: "Hatch",
      soundOn: "Sound On",
      soundOff: "Sound Off",
      surfaceIslandTag: "DYNAMIC ISLAND · LIVE",
      lockScreenHeading: "LOCK SCREEN LIVE ACTIVITY",
      standbyHeading: "STANDBY NIGHTSTAND · MINT PHOSPHOR",
      standbyRoomTag: "STANDBY ROOM",
      widgetHeading: "HOME SCREEN · SMALL & MEDIUM WIDGETS",
      walkActiveBadge: "WALK",
      cozyBadge: "COZY",
      cardSubtitle: "DYNAMIC ISLAND · STANDBY · HAPTICS",
      canvasTapEgg: "Tap egg to hatch ({n}/3)",
      canvasGiftReady: "8h walk return gift +45 hearts!",
      canvasWalking: "On 8h walk · {t}",
      canvasRubHint: "Tap or rub mint LCD for 28Hz purr",
      statusEgg: "Tap egg ({n}/3) · 0B uploaded",
      statusHatched: "{pet} hatched! Try Feed, Pet & Surfaces",
      statusFeed: "Fed {pet} · Fullness {f}%",
      statusPet: "28Hz purr for {pet} · Mood {m}%",
      statusWalkStart: "8h walk live on Dynamic Island · {t}",
      statusWalkReturn: "Walk return gift! +45 hearts collected",
      statusSurface: "Previewing {surface} · live synced",
      statusExported: "Saved 9:16 PNG locally · 0B uploaded",
      statusReset: "Egg reset · tap 3 times to hatch",
      surfaceNames: {
        shell: "Shell LCD",
        island: "Dynamic Island",
        standby: "StandBy",
        widget: "Home Widget",
      },
      stageNames: {
        egg: "EGG",
        baby: "BABY",
        junior: "JUNIOR",
        master: "MASTER",
      },
      speciesNames: {
        "mochi-cat": "Mochi Cat",
        "yuzu-duck": "Yuzu Duck",
        "bean-shiba": "Bean Shiba",
        "star-bunny": "Star Bunny",
        "matcha-frog": "Matcha Frog",
        "galaxy-owl": "Galaxy Owl",
      },
    },
    ko: {
      eggTitle: "신비한 알",
      hudFull: "포만",
      hudMood: "기분",
      btnFeed: "먹이",
      btnPet: "쓰다듬기",
      btnWalk: "8시간 산책",
      btnWalkReturn: "선물 받기",
      btnHatch: "부화",
      soundOn: "소리 켜짐",
      soundOff: "소리 꺼짐",
      surfaceIslandTag: "DYNAMIC ISLAND · 실시간",
      lockScreenHeading: "잠금화면 실시간 현황",
      standbyHeading: "STANDBY 나이트스탠드 · 민트 인광",
      standbyRoomTag: "STANDBY 룸",
      widgetHeading: "홈 화면 · SMALL · MEDIUM 위젯",
      walkActiveBadge: "산책 중",
      cozyBadge: "휴식 중",
      cardSubtitle: "DYNAMIC ISLAND · STANDBY · 촉각 햅틱",
      canvasTapEgg: "알을 3번 탭해 부화시키세요 ({n}/3)",
      canvasGiftReady: "8시간 산책 귀환 선물 +45 하트!",
      canvasWalking: "8시간 산책 진행 중 · {t}",
      canvasRubHint: "민트 LCD를 탭해 28Hz 골골송 반응 체험",
      statusEgg: "알 탭 ({n}/3) · 서버 전송 0B",
      statusHatched: "{pet} 부화 완료! 먹이·쓰다듬기·서페이스 전환",
      statusFeed: "{pet} 간식 완료 · 포만감 {f}%",
      statusPet: "{pet} 28Hz 골골송 · 기분 {m}%",
      statusWalkStart: "8시간 산책 시작 · {t}",
      statusWalkReturn: "산책 선물 수령 완료! +45 하트",
      statusSurface: "{surface} 실시간 동기화 프리뷰",
      statusExported: "9:16 PNG 로컬 저장 완료 · 서버 전송 0B",
      statusReset: "알 초기화 · 3번 탭해 다시 부화",
      surfaceNames: {
        shell: "쉘 LCD",
        island: "Dynamic Island",
        standby: "StandBy",
        widget: "홈 위젯",
      },
      stageNames: {
        egg: "알",
        baby: "베이비",
        junior: "주니어",
        master: "마스터",
      },
      speciesNames: {
        "mochi-cat": "모찌냥",
        "yuzu-duck": "유자덕",
        "bean-shiba": "콩시바",
        "star-bunny": "별토끼",
        "matcha-frog": "말차개굴",
        "galaxy-owl": "은하부엉",
      },
    },
    ja: {
      eggTitle: "ふしぎなタマゴ",
      hudFull: "満腹",
      hudMood: "きぶん",
      btnFeed: "ごはん",
      btnPet: "なでなで",
      btnWalk: "8時間散歩",
      btnWalkReturn: "おみやげ",
      btnHatch: "ふ化",
      soundOn: "サウンドON",
      soundOff: "ミュート",
      surfaceIslandTag: "DYNAMIC ISLAND・ライブ",
      lockScreenHeading: "ロック画面ライブアクティビティ",
      standbyHeading: "STANDBY ナイトスタンド・ミント発光",
      standbyRoomTag: "STANDBY ルーム",
      widgetHeading: "ホーム画面・SMALL・MEDIUM ウィジェット",
      walkActiveBadge: "お散歩",
      cozyBadge: "リラックス",
      cardSubtitle: "DYNAMIC ISLAND・STANDBY・触覚ハプティクス",
      canvasTapEgg: "タマゴを3回タップしてふ化 ({n}/3)",
      canvasGiftReady: "8時間お散歩のおみやげ +45ハート！",
      canvasWalking: "8時間お散歩中・{t}",
      canvasRubHint: "ミントLCDをタップして28Hzゴロゴロ体験",
      statusEgg: "タマゴ ({n}/3)・送信 0B",
      statusHatched: "{pet}が誕生！お世話や表示切替を体験",
      statusFeed: "{pet}にごはん・満腹度 {f}%",
      statusPet: "{pet}に28Hzなでなで・きぶん {m}%",
      statusWalkStart: "8時間お散歩スタート・{t}",
      statusWalkReturn: "お散歩おみやげ獲得！+45ハート",
      statusSurface: "{surface}をリアルタイム同期表示中",
      statusExported: "9:16 PNGを端末へ保存・送信 0B",
      statusReset: "タマゴに戻しました・3回タップでふ化",
      surfaceNames: {
        shell: "シェルLCD",
        island: "Dynamic Island",
        standby: "StandBy",
        widget: "ホームウィジェット",
      },
      stageNames: {
        egg: "タマゴ",
        baby: "ベビー",
        junior: "ジュニア",
        master: "マスター",
      },
      speciesNames: {
        "mochi-cat": "もちネコ",
        "yuzu-duck": "ゆずダック",
        "bean-shiba": "豆しば",
        "star-bunny": "星うさぎ",
        "matcha-frog": "抹茶ガエル",
        "galaxy-owl": "銀河フクロウ",
      },
    },
    es: {
      eggTitle: "Huevo Misterioso",
      hudFull: "HAMBRE",
      hudMood: "ÁNIMO",
      btnFeed: "Comida",
      btnPet: "Acariciar",
      btnWalk: "Paseo 8h",
      btnWalkReturn: "Regalo",
      btnHatch: "Incubar",
      soundOn: "Sonido Sí",
      soundOff: "Silencio",
      surfaceIslandTag: "DYNAMIC ISLAND · EN VIVO",
      lockScreenHeading: "ACTIVIDAD EN PANTALLA DE BLOQUEO",
      standbyHeading: "STANDBY NOCTURNO · BRILLO MENTA",
      standbyRoomTag: "SALA STANDBY",
      widgetHeading: "INICIO · WIDGETS PEQUEÑO Y MEDIANO",
      walkActiveBadge: "PASEO",
      cozyBadge: "CALMA",
      cardSubtitle: "DYNAMIC ISLAND · STANDBY · HÁPTICA",
      canvasTapEgg: "Toca el huevo 3 veces para incubar ({n}/3)",
      canvasGiftReady: "¡Regalo de paseo 8h +45 corazones!",
      canvasWalking: "De paseo 8h · {t}",
      canvasRubHint: "Toca el LCD menta para sentir ronroneo 28Hz",
      statusEgg: "Toques al huevo ({n}/3) · 0B enviados",
      statusHatched: "¡Nació {pet}! Prueba Comida y vistas",
      statusFeed: "Comida para {pet} · Saciedad {f}%",
      statusPet: "Ronroneo 28Hz · Ánimo {m}%",
      statusWalkStart: "Paseo de 8h activo · {t}",
      statusWalkReturn: "¡Regalo recogido! +45 corazones",
      statusSurface: "Vista previa {surface} sincronizada",
      statusExported: "Tarjeta 9:16 PNG guardada · 0B enviados",
      statusReset: "Huevo reiniciado · toca 3 veces",
      surfaceNames: {
        shell: "LCD Carcasa",
        island: "Dynamic Island",
        standby: "StandBy",
        widget: "Widget Inicio",
      },
      stageNames: {
        egg: "HUEVO",
        baby: "BEBÉ",
        junior: "JUNIOR",
        master: "MAESTRO",
      },
      speciesNames: {
        "mochi-cat": "Gato Mochi",
        "yuzu-duck": "Pato Yuzu",
        "bean-shiba": "Shiba Frijol",
        "star-bunny": "Conejo Astro",
        "matcha-frog": "Rana Matcha",
        "galaxy-owl": "Búho Galaxia",
      },
    },
    de: {
      eggTitle: "Geheimnis-Ei",
      hudFull: "SATT",
      hudMood: "LAUNE",
      btnFeed: "Füttern",
      btnPet: "Streicheln",
      btnWalk: "8h-Gang",
      btnWalkReturn: "Geschenk",
      btnHatch: "Schlüpfen",
      soundOn: "Ton Ein",
      soundOff: "Stumm",
      surfaceIslandTag: "DYNAMIC ISLAND · LIVE",
      lockScreenHeading: "SPERRBILDSCHIRM LIVE-AKTIVITÄT",
      standbyHeading: "STANDBY-NACHTTISCH · MINT-LEUCHTEN",
      standbyRoomTag: "STANDBY-RAUM",
      widgetHeading: "HOME-BILDSCHIRM · KLEIN & MITTEL",
      walkActiveBadge: "GANG",
      cozyBadge: "RUHIG",
      cardSubtitle: "DYNAMIC ISLAND · STANDBY · HAPTIK",
      canvasTapEgg: "Ei 3× antippen zum Schlüpfen ({n}/3)",
      canvasGiftReady: "8h-Spaziergang-Geschenk +45 Herzen!",
      canvasWalking: "8h-Spaziergang aktiv · {t}",
      canvasRubHint: "Mint-LCD antippen für 28-Hz-Schnurren",
      statusEgg: "Ei-Tipp ({n}/3) · 0B Upload",
      statusHatched: "{pet} geschlüpft! Teste Pflege & Ansichten",
      statusFeed: "{pet} gefüttert · Satt {f}%",
      statusPet: "28-Hz-Schnurren · Laune {m}%",
      statusWalkStart: "8h-Spaziergang gestartet · {t}",
      statusWalkReturn: "Rückkehr-Geschenk! +45 Herzen",
      statusSurface: "{surface} live synchronisiert",
      statusExported: "9:16-PNG lokal gespeichert · 0B Upload",
      statusReset: "Ei zurückgesetzt · 3× tippen",
      surfaceNames: {
        shell: "Gehäuse-LCD",
        island: "Dynamic Island",
        standby: "StandBy",
        widget: "Home-Widget",
      },
      stageNames: {
        egg: "EI",
        baby: "BABY",
        junior: "JUNIOR",
        master: "MEISTER",
      },
      speciesNames: {
        "mochi-cat": "Mochi-Katze",
        "yuzu-duck": "Yuzu-Ente",
        "bean-shiba": "Bohnen-Shiba",
        "star-bunny": "Stern-Hase",
        "matcha-frog": "Matcha-Frosch",
        "galaxy-owl": "Galaxie-Eule",
      },
    },
    "zh-hant": {
      eggTitle: "神秘寵物蛋",
      hudFull: "飽足",
      hudMood: "心情",
      btnFeed: "餵食",
      btnPet: "撫摸",
      btnWalk: "8小時散步",
      btnWalkReturn: "領取禮物",
      btnHatch: "孵化",
      soundOn: "音效開啟",
      soundOff: "靜音",
      surfaceIslandTag: "DYNAMIC ISLAND・即時",
      lockScreenHeading: "鎖定畫面即時動態",
      standbyHeading: "STANDBY 夜間待機・薄荷微光",
      standbyRoomTag: "STANDBY 寵物房",
      widgetHeading: "主畫面・小型與中型互動小工具",
      walkActiveBadge: "散步中",
      cozyBadge: "放鬆中",
      cardSubtitle: "DYNAMIC ISLAND・STANDBY・觸覺回饋",
      canvasTapEgg: "輕敲寵物蛋 3 下孵化夥伴 ({n}/3)",
      canvasGiftReady: "8 小時散步歸來禮物 +45 愛心！",
      canvasWalking: "8 小時散步進行中・{t}",
      canvasRubHint: "點擊薄荷 LCD 體驗 28Hz 呼嚕互動",
      statusEgg: "輕敲蛋 ({n}/3)・傳輸 0B",
      statusHatched: "{pet} 孵化完成！試試餵食與切換預覽",
      statusFeed: "已餵食 {pet}・飽足度 {f}%",
      statusPet: "{pet} 28Hz 呼嚕中・心情 {m}%",
      statusWalkStart: "8 小時散步已出發・{t}",
      statusWalkReturn: "已領取散步禮物！+45 愛心",
      statusSurface: "即時同步預覽：{surface}",
      statusExported: "9:16 PNG 已儲存在本機・傳輸 0B",
      statusReset: "已重設寵物蛋・輕敲 3 下孵化",
      surfaceNames: {
        shell: "主機 LCD",
        island: "Dynamic Island",
        standby: "StandBy",
        widget: "桌面小工具",
      },
      stageNames: {
        egg: "蛋",
        baby: "寶寶",
        junior: "少年",
        master: "大師",
      },
      speciesNames: {
        "mochi-cat": "麻糬貓",
        "yuzu-duck": "柚子鴨",
        "bean-shiba": "豆柴",
        "star-bunny": "星星兔",
        "matcha-frog": "抹茶蛙",
        "galaxy-owl": "銀河貓頭鷹",
      },
    },
  };

  function fmt(tpl, map) {
    var out = String(tpl || "");
    for (var k in map) {
      if (Object.prototype.hasOwnProperty.call(map, k)) {
        out = out.split("{" + k + "}").join(String(map[k]));
      }
    }
    return out;
  }

  function initPokbiTool() {
    var root = document.getElementById("pokbi-tool");
    if (!root || typeof window.PokbiEngine !== "function") return;

    var langKey = root.getAttribute("data-lang") || "en";
    var T = I18N[langKey] || I18N.en;

    var canvas = root.querySelector('[data-role="canvas"]');
    if (!canvas) return;

    var statusBadge = root.querySelector('[data-role="status-badge"]');
    var heartsVal = root.querySelector('[data-role="hearts-val"]');
    var levelVal = root.querySelector('[data-role="level-val"]');
    var walkPill = root.querySelector('[data-role="walk-pill"]');
    var fullVal = root.querySelector('[data-role="full-val"]');
    var fullBar = root.querySelector('[data-role="full-bar"]');
    var moodVal = root.querySelector('[data-role="mood-val"]');
    var moodBar = root.querySelector('[data-role="mood-bar"]');

    var feedBtn = root.querySelector('[data-role="key-feed"]');
    var petBtn = root.querySelector('[data-role="key-pet"]');
    var walkBtn = root.querySelector('[data-role="key-walk"]');
    var petBtnLabel = root.querySelector('[data-role="key-pet-label"]');
    var walkBtnLabel = root.querySelector('[data-role="key-walk-label"]');

    var soundBtn = root.querySelector('[data-role="sound-btn"]');
    var resetBtn = root.querySelector('[data-role="reset-btn"]');
    var exportBtn = root.querySelector('[data-role="export-btn"]');
    var toastEl = root.querySelector('[data-role="toast"]');

    var surfaceTabs = Array.prototype.slice.call(root.querySelectorAll("[data-surface-tab]"));
    var speciesBtns = Array.prototype.slice.call(root.querySelectorAll("[data-species-pick]"));
    var hatBtns = Array.prototype.slice.call(root.querySelectorAll("[data-hat-pick]"));
    var roomBtns = Array.prototype.slice.call(root.querySelectorAll("[data-room-pick]"));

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

    function setGroupActive(btns, attr, value) {
      for (var i = 0; i < btns.length; i++) {
        var active = btns[i].getAttribute(attr) === value;
        btns[i].classList.toggle("is-active", active);
        if (btns[i].getAttribute("role") === "tab") {
          btns[i].setAttribute("aria-selected", active ? "true" : "false");
        } else {
          btns[i].setAttribute("aria-pressed", active ? "true" : "false");
        }
      }
    }

    function syncDom(st) {
      var petName = (T.speciesNames && T.speciesNames[st.species]) || st.species;

      root.setAttribute("data-hatched", st.hatched ? "true" : "false");
      root.setAttribute("data-egg-taps", String(st.eggTaps));
      root.setAttribute("data-surface", st.surface);
      root.setAttribute("data-species", st.species);
      root.setAttribute("data-hat", st.hat);
      root.setAttribute("data-room", st.room);
      root.setAttribute("data-walking", st.walking ? "true" : "false");
      root.setAttribute("data-fullness", String(st.fullness));
      root.setAttribute("data-mood", String(st.mood));
      root.setAttribute("data-hearts", String(st.hearts));

      if (heartsVal) heartsVal.textContent = String(st.hearts);
      if (levelVal) levelVal.textContent = "LV.0" + st.level;
      if (walkPill) {
        walkPill.textContent = st.walking
          ? T.walkActiveBadge + " " + st.walkTimerText
          : T.cozyBadge;
      }

      if (fullVal) fullVal.textContent = st.fullness + "%";
      if (fullBar) fullBar.style.width = st.fullness + "%";
      if (moodVal) moodVal.textContent = st.mood + "%";
      if (moodBar) moodBar.style.width = st.mood + "%";

      if (petBtnLabel) {
        petBtnLabel.textContent = st.hatched ? T.btnPet : T.btnHatch;
      }
      if (walkBtnLabel) {
        walkBtnLabel.textContent = st.walking ? T.btnWalkReturn : T.btnWalk;
      }
      if (walkBtn) {
        walkBtn.classList.toggle("is-walking", st.walking);
      }
      if (soundBtn) {
        soundBtn.textContent = st.soundOn ? T.soundOn : T.soundOff;
        soundBtn.classList.toggle("is-active", st.soundOn);
        soundBtn.setAttribute("aria-pressed", st.soundOn ? "true" : "false");
      }

      setGroupActive(surfaceTabs, "data-surface-tab", st.surface);
      setGroupActive(speciesBtns, "data-species-pick", st.species);
      setGroupActive(hatBtns, "data-hat-pick", st.hat);
      setGroupActive(roomBtns, "data-room-pick", st.room);

      if (st.tickOnly) return;

      var statusMsg = "";
      if (st.lastEvent === "egg" || st.lastEvent === "eggTap") {
        statusMsg = fmt(T.statusEgg, { n: st.eggTaps });
      } else if (st.lastEvent === "hatched") {
        statusMsg = fmt(T.statusHatched, { pet: petName });
        showToast(statusMsg);
      } else if (st.lastEvent === "feed") {
        statusMsg = fmt(T.statusFeed, { pet: petName, f: st.fullness });
      } else if (st.lastEvent === "pet") {
        statusMsg = fmt(T.statusPet, { pet: petName, m: st.mood });
      } else if (st.lastEvent === "walkStart") {
        statusMsg = fmt(T.statusWalkStart, { t: st.walkTimerText });
      } else if (st.lastEvent === "walkReturn") {
        statusMsg = T.statusWalkReturn;
        showToast(statusMsg);
      } else if (st.lastEvent === "surface") {
        var surfName = (T.surfaceNames && T.surfaceNames[st.surface]) || st.surface;
        statusMsg = fmt(T.statusSurface, { surface: surfName });
      } else if (st.lastEvent === "reset") {
        statusMsg = T.statusReset;
      }

      if (statusMsg && statusBadge) {
        statusBadge.textContent = statusMsg;
      }
    }

    var engine = new window.PokbiEngine(canvas, {
      labels: T,
      onStateChange: syncDom,
    });

    canvas.addEventListener("click", function (ev) {
      engine.handleCanvasTap(ev.clientX, ev.clientY);
    });

    if (feedBtn) {
      feedBtn.addEventListener("click", function () {
        engine.feedAction();
      });
    }
    if (petBtn) {
      petBtn.addEventListener("click", function () {
        engine.petAction();
      });
    }
    if (walkBtn) {
      walkBtn.addEventListener("click", function () {
        engine.walkAction();
      });
    }
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        engine.toggleSound();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        engine.resetEgg();
      });
    }

    for (var s = 0; s < surfaceTabs.length; s++) {
      surfaceTabs[s].addEventListener("click", function (ev) {
        var target = ev.currentTarget.getAttribute("data-surface-tab");
        if (target) engine.setSurface(target);
      });
    }

    for (var p = 0; p < speciesBtns.length; p++) {
      speciesBtns[p].addEventListener("click", function (ev) {
        var sp = ev.currentTarget.getAttribute("data-species-pick");
        if (sp) engine.setSpecies(sp);
      });
    }

    for (var h = 0; h < hatBtns.length; h++) {
      hatBtns[h].addEventListener("click", function (ev) {
        var ht = ev.currentTarget.getAttribute("data-hat-pick");
        if (ht) engine.setHat(ht);
      });
    }

    for (var r = 0; r < roomBtns.length; r++) {
      roomBtns[r].addEventListener("click", function (ev) {
        var rm = ev.currentTarget.getAttribute("data-room-pick");
        if (rm) engine.setRoom(rm);
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        engine.exportCardPng(function (blob) {
          if (!blob) return;
          var url = URL.createObjectURL(blob);
          var link = document.createElement("a");
          link.href = url;
          link.download = "pokbi-" + engine.state.species + "-card-9x16.png";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.setTimeout(function () {
            URL.revokeObjectURL(url);
          }, 1500);
          root.setAttribute("data-last-export-bytes", String(blob.size));
          if (statusBadge) statusBadge.textContent = T.statusExported;
          showToast(T.statusExported);
        });
      });
    }

    root.setAttribute("data-ready", "true");
    syncDom(Object.assign({}, engine.state, {
      stageKey: engine.getStageKey(),
      walkTimerText: engine.formatWalkTimer(),
    }));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPokbiTool);
  } else {
    initPokbiTool();
  }
})();
