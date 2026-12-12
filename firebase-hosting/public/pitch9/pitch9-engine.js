/* Pitch9 — 30-Second 2026 ABS & Walk-Off HTML5 Canvas Engine
 * 100% browser-local execution (0 bytes uploaded), Zero-XSS, 6-language localized canvas & 9:16 PNG poster.
 */
(function (global) {
  "use strict";

  var W = 540;
  var H = 680;

  var ZONE = { x: 138, y: 214, w: 264, h: 256 };
  var MOUND = { x: 270, y: 146 };

  var QUADRANTS = [
    { id: "high-in", col: 0, row: 0, targetX: 204, targetY: 278 },
    { id: "high-out", col: 1, row: 0, targetX: 336, targetY: 278 },
    { id: "low-in", col: 0, row: 1, targetX: 204, targetY: 406 },
    { id: "low-out", col: 1, row: 1, targetX: 336, targetY: 406 },
  ];

  // Pitch 1: borderline slider landing -0.4cm outside the right chalk edge
  var PITCH1_END = { x: 414, y: 378 };

  var I18N = {
    en: {
      inningShort: "BOT 9TH",
      outsText: "2 OUT",
      scoreBase: "P9 3 - 4 CMT",
      scoreWalkoff: "P9 5 - 4 CMT",
      absTag: "ABS ×2",
      lockTag: "LOCK",
      tapZonePrompt: "TAP 2×2 ZONE TO LOCK",
      pitch1Banner: "139 km/h SLIDER · TUNNEL",
      calledStrike: "CALLED STRIKE?!",
      borderlineSub: "BORDERLINE -0.4 cm · TAP ABS!",
      absCapPrompt: "CAP TAP · ABS CHALLENGE",
      absScanning: "2026 ABS 3D K-ZONE SCAN",
      absOverturned: "CALL OVERTURNED!",
      absOutMargin: "BALL · OUT BY 0.4 cm",
      absBonus: "ABS KEPT · MOMENTUM +20%",
      pitch2Banner: "154 km/h 4-SEAM · BARREL READY!",
      swingNow: "SWING NOW!",
      walkoffBanner: "WALK-OFF VICTORY!",
      walkoffSub: "174 km/h · 2-RUN BARREL",
      chartTitle: "ABS PITCH CHART",
      p1Tag: "#1 SLD -0.4cm",
      p2Tag: "#2 4SM 154",
      statusGuess: "Pick a 2×2 Guess Zone to start Pitch 1 · 0B uploaded",
      statusPitch1: "Pitch 1: 139 km/h Slider incoming (0.55s tunnel)...",
      statusAbsReady: "Called Strike on -0.4cm slider! Tap ABS Challenge!",
      statusAbsReplay: "2026 ABS 3D electronic K-Zone scanning (0.1cm)...",
      statusPitch2: "Overturned to 3-2! 154 km/h 4-Seam incoming — SWING!",
      statusWalkoff: "WALK-OFF 5-4! Save your 9:16 ABS Card PNG locally.",
      soundOn: "Sound On",
      soundOff: "Sound Off",
      toastSaved: "Saved 720×1280 9:16 ABS Card PNG locally (0B uploaded).",
      posterBadge: "BOT 9TH · 2 OUTS · WALK-OFF",
      posterExit: "EXIT VELOCITY",
      posterAbs: "ABS OVERTURN",
      posterScore: "CLUTCH SCORE",
      posterFoot: "LOCAL 30s DEMO · devluce-studio.web.app/pitch9/",
    },
    ko: {
      inningShort: "9회말",
      outsText: "2아웃",
      scoreBase: "P9 3 - 4 CMT",
      scoreWalkoff: "P9 5 - 4 CMT",
      absTag: "ABS ×2",
      lockTag: "노림수",
      tapZonePrompt: "2×2 노림수 구역을 탭하세요",
      pitch1Banner: "139 km/h 슬라이더 · 피치 터널",
      calledStrike: "루킹 스트라이크?!",
      borderlineSub: "바깥쪽 -0.4 cm · ABS 판독 요청!",
      absCapPrompt: "모자 톡 · ABS 판독",
      absScanning: "2026 ABS 3D 전자존 스캔",
      absOverturned: "판정 번복 성공!",
      absOutMargin: "볼 · 0.4 cm 벗어남",
      absBonus: "기회 유지 · 기세 +20%",
      pitch2Banner: "154 km/h 포심 · 노림수 진입!",
      swingNow: "지금 스윙!",
      walkoffBanner: "끝내기 승리!",
      walkoffSub: "174 km/h · 역전 투런 배럴",
      chartTitle: "ABS 투구 차트",
      p1Tag: "#1 슬라이더 -0.4cm",
      p2Tag: "#2 포심 154",
      statusGuess: "2×2 노림수 구역을 선택해 1구를 시작하세요 · 서버 전송 0B",
      statusPitch1: "1구째: 139 km/h 슬라이더 0.55초 피치 터널 비행 중...",
      statusAbsReady: "-0.4cm 보더라인 스트라이크 오심! ABS 모자 톡 판독을 요청하세요!",
      statusAbsReplay: "2026 ABS 0.1cm 3D 전자 K-Zone 레이저 스캔 리플레이 중...",
      statusPitch2: "볼 판독 번복(3-2)! 154 km/h 포심 진입 — 스윙하세요!",
      statusWalkoff: "5-4 끝내기 역전! 9:16 ABS 카드를 로컬 PNG로 저장하세요.",
      soundOn: "소리 켜짐",
      soundOff: "소리 꺼짐",
      toastSaved: "720×1280 9:16 ABS 투구 카드 PNG를 로컬에 저장했습니다(서버 전송 0B).",
      posterBadge: "9회말 2아웃 · 끝내기 역전승",
      posterExit: "타구 속도",
      posterAbs: "ABS 판독 번복",
      posterScore: "클러치 점수",
      posterFoot: "로컬 30초 체험 · devluce-studio.web.app/pitch9/",
    },
    ja: {
      inningShort: "9回裏",
      outsText: "2アウト",
      scoreBase: "P9 3 - 4 CMT",
      scoreWalkoff: "P9 5 - 4 CMT",
      absTag: "ABS ×2",
      lockTag: "狙い固定",
      tapZonePrompt: "2×2狙いゾーンをタップ",
      pitch1Banner: "139 km/h スライダー・軌道",
      calledStrike: "見逃しストライク?!",
      borderlineSub: "外角 -0.4 cm・ABS判定要求！",
      absCapPrompt: "キャップタップ・ABS要求",
      absScanning: "2026 ABS 3D電子ゾーン解析",
      absOverturned: "判定覆し成功！",
      absOutMargin: "ボール・外角 0.4 cm",
      absBonus: "回数維持・勢い +20%",
      pitch2Banner: "154 km/h フォーシーム・好機！",
      swingNow: "今スイング！",
      walkoffBanner: "サヨナラ勝利！",
      walkoffSub: "174 km/h・逆転2ラン強打",
      chartTitle: "ABS配球チャート",
      p1Tag: "#1 SLD -0.4cm",
      p2Tag: "#2 4SM 154",
      statusGuess: "2×2狙いゾーンを選んで第1球を開始・送信 0B",
      statusPitch1: "第1球：139 km/hスライダー0.55秒トンネル投球中…",
      statusAbsReady: "-0.4cm際どい球がストライク判定！ABS判定を要求しよう！",
      statusAbsReplay: "2026 ABS 0.1cm 3D電子ゾーンリプレイ解析中…",
      statusPitch2: "ボールに判定覆し（3-2）！154 km/h直球へスイング！",
      statusWalkoff: "5-4サヨナラ逆転！9:16 ABS配球カードをPNG保存できます。",
      soundOn: "音声オン",
      soundOff: "消音中",
      toastSaved: "720×1280の9:16 ABS配球カードPNGを端末に保存しました（通信0B）。",
      posterBadge: "9回裏2アウト・サヨナラ逆転",
      posterExit: "打球速度",
      posterAbs: "ABS判定覆し",
      posterScore: "クラッチ得点",
      posterFoot: "ローカル30秒体験・devluce-studio.web.app/pitch9/",
    },
    es: {
      inningShort: "9ª BAJA",
      outsText: "2 OUTS",
      scoreBase: "P9 3 - 4 CMT",
      scoreWalkoff: "P9 5 - 4 CMT",
      absTag: "ABS ×2",
      lockTag: "FIJO",
      tapZonePrompt: "TOCA UN CUADRANTE 2×2",
      pitch1Banner: "139 km/h SLIDER · TÚNEL",
      calledStrike: "¿STRIKE CANTADO?!",
      borderlineSub: "BORDE -0.4 cm · ¡RETO ABS!",
      absCapPrompt: "TOQUE GORRA · RETO ABS",
      absScanning: "ESCANEO 3D ABS 2026",
      absOverturned: "¡CANTO REVERTIDO!",
      absOutMargin: "BOLA · FUERA POR 0.4 cm",
      absBonus: "RETO CONSERVADO · +20%",
      pitch2Banner: "154 km/h RECTA · ¡EN ZONA!",
      swingNow: "¡SWING AHORA!",
      walkoffBanner: "¡TRIUNFO WALK-OFF!",
      walkoffSub: "174 km/h · IMPULSORA DE 2",
      chartTitle: "GRÁFICO ABS",
      p1Tag: "#1 SLD -0.4cm",
      p2Tag: "#2 4SM 154",
      statusGuess: "Elige un cuadrante 2×2 para lanzar el pitcheo 1 · 0B enviados",
      statusPitch1: "Pitcheo 1: Slider de 139 km/h en túnel de 0.55s...",
      statusAbsReady: "¡Strike dudoso a -0.4cm! Pulsa Reto ABS para revisar.",
      statusAbsReplay: "Repetición electrónica 3D ABS 2026 midiendo a 0.1cm...",
      statusPitch2: "¡Revertido a 3-2! Recta de 154 km/h en camino — ¡SWING!",
      statusWalkoff: "¡VICTORIA 5-4! Guarda tu tarjeta 9:16 ABS PNG en local.",
      soundOn: "Sonido: Sí",
      soundOff: "Silencio",
      toastSaved: "Tarjeta 720×1280 9:16 ABS PNG guardada en local (0B enviados).",
      posterBadge: "9ª BAJA · 2 OUTS · WALK-OFF",
      posterExit: "VEL. SALIDA",
      posterAbs: "REVERSIÓN ABS",
      posterScore: "PUNTOS CLUTCH",
      posterFoot: "DEMO LOCAL 30s · devluce-studio.web.app/pitch9/",
    },
    de: {
      inningShort: "9. INN",
      outsText: "2 OUTS",
      scoreBase: "P9 3 - 4 CMT",
      scoreWalkoff: "P9 5 - 4 CMT",
      absTag: "ABS ×2",
      lockTag: "GESPERRT",
      tapZonePrompt: "2×2-ZONE ANTIPPEN",
      pitch1Banner: "139 km/h SLIDER · TUNNEL",
      calledStrike: "STRIKE GECALLT?!",
      borderlineSub: "KANTE -0,4 cm · ABS-REVIEW!",
      absCapPrompt: "KAPPEN-TIPP · ABS-REVIEW",
      absScanning: "2026 ABS 3D-ZONEN-SCAN",
      absOverturned: "CALL GEDREHT!",
      absOutMargin: "BALL · 0,4 cm AUSSEN",
      absBonus: "VERSUCH BLEIBT · +20%",
      pitch2Banner: "154 km/h FASTBALL · TREFFERZONE!",
      swingNow: "JETZT SCHWINGEN!",
      walkoffBanner: "WALK-OFF-SIEG!",
      walkoffSub: "174 km/h · 2-RUN-TREFFER",
      chartTitle: "ABS-WURFKARTE",
      p1Tag: "#1 SLD -0,4cm",
      p2Tag: "#2 4SM 154",
      statusGuess: "Wähle eine 2×2-Zone für Wurf 1 · 0B Upload",
      statusPitch1: "Wurf 1: 139 km/h Slider fliegt im 0,55s-Tunnel...",
      statusAbsReady: "Knapper Strike (-0,4 cm)! Tippe jetzt auf ABS-Review!",
      statusAbsReplay: "2026 ABS 3D-Elektronikzone scannt auf 0,1 cm genau...",
      statusPitch2: "Auf 3-2 gedreht! 154 km/h Fastball kommt — SCHWUNG!",
      statusWalkoff: "5-4 WALK-OFF! Speichere deine 9:16 ABS-Karte lokal als PNG.",
      soundOn: "Ton: An",
      soundOff: "Stumm",
      toastSaved: "720×1280 9:16 ABS-Karte lokal als PNG gesichert (0B Upload).",
      posterBadge: "9. INN · 2 OUTS · WALK-OFF",
      posterExit: "SCHLAGTEMPO",
      posterAbs: "ABS-DREHUNG",
      posterScore: "CLUTCH-WERT",
      posterFoot: "LOKALE 30s-DEMO · devluce-studio.web.app/pitch9/",
    },
    "zh-hant": {
      inningShort: "9局下",
      outsText: "2出局",
      scoreBase: "P9 3 - 4 CMT",
      scoreWalkoff: "P9 5 - 4 CMT",
      absTag: "ABS ×2",
      lockTag: "已鎖定",
      tapZonePrompt: "點擊 2×2 猜球象限",
      pitch1Banner: "139 km/h 滑球 · 球路隧道",
      calledStrike: "主審拉弓好球?!",
      borderlineSub: "外角 -0.4 cm · 提出 ABS 挑戰！",
      absCapPrompt: "點帽沿 · ABS 挑戰",
      absScanning: "2026 ABS 3D 電子好球帶掃描",
      absOverturned: "改判成功！",
      absOutMargin: "壞球 · 偏外 0.4 cm",
      absBonus: "保留次數 · 氣勢 +20%",
      pitch2Banner: "154 km/h 四縫線 · 鎖定紅中！",
      swingNow: "立刻揮棒！",
      walkoffBanner: "再見逆轉勝！",
      walkoffSub: "174 km/h · 兩分逆轉安打",
      chartTitle: "ABS 球路圖",
      p1Tag: "#1 滑球 -0.4cm",
      p2Tag: "#2 速球 154",
      statusGuess: "請選擇 2×2 猜球區以開始第 1 球 · 外部傳輸 0B",
      statusPitch1: "第 1 球：139 km/h 滑球 0.55 秒隧道飛行中…",
      statusAbsReady: "外角 -0.4cm 滑球被判好球！點擊帽沿申請 ABS 重播！",
      statusAbsReplay: "2026 ABS 0.1cm 3D 電子好球帶雷射掃描重播中…",
      statusPitch2: "改判壞球（3-2 滿球數）！154 km/h 速球進壘 — 揮棒！",
      statusWalkoff: "5-4 再見逆轉！可於本機儲存 9:16 ABS 球路海報 PNG。",
      soundOn: "音效開啟",
      soundOff: "靜音中",
      toastSaved: "已於本機儲存 720×1280 9:16 ABS 球路卡 PNG（傳輸 0B）。",
      posterBadge: "9局下 2出局 · 再見逆轉",
      posterExit: "擊球初速",
      posterAbs: "ABS 改判幅度",
      posterScore: "關鍵得分",
      posterFoot: "本機 30 秒體驗 · devluce-studio.web.app/pitch9/",
    },
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function createAudio() {
    var ctx = null;
    function ensure() {
      if (!ctx) {
        var Ctor = global.AudioContext || global.webkitAudioContext;
        if (Ctor) ctx = new Ctor();
      }
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }

    function tone(freq, dur, type, gainVal, delay) {
      var c = ensure();
      if (!c) return;
      var t0 = c.currentTime + (delay || 0);
      var osc = c.createOscillator();
      var g = c.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gainVal || 0.08, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    return {
      lock: function () {
        tone(520, 0.09, "triangle", 0.07, 0);
        tone(740, 0.08, "triangle", 0.05, 0.04);
      },
      mitt: function () {
        tone(130, 0.11, "triangle", 0.14, 0);
        tone(85, 0.14, "sine", 0.12, 0.02);
      },
      absScan: function () {
        tone(660, 0.12, "sine", 0.07, 0);
        tone(880, 0.14, "sine", 0.07, 0.14);
        tone(1180, 0.2, "triangle", 0.08, 0.3);
      },
      overturn: function () {
        tone(587.3, 0.14, "triangle", 0.09, 0);
        tone(880, 0.18, "triangle", 0.1, 0.12);
        tone(1174.6, 0.28, "sine", 0.1, 0.24);
      },
      crack: function () {
        tone(220, 0.07, "sawtooth", 0.16, 0);
        tone(960, 0.09, "square", 0.1, 0.01);
        tone(523.25, 0.22, "triangle", 0.09, 0.08);
        tone(659.25, 0.22, "triangle", 0.09, 0.16);
        tone(783.99, 0.34, "triangle", 0.1, 0.24);
      },
    };
  }

  function createEngine(canvas, langKey, onStateChange) {
    var lang = I18N[langKey] ? langKey : "en";
    var T = I18N[lang];
    var SEP = lang === "ja" ? "・" : " · ";
    var ctx = canvas.getContext("2d");
    var audio = createAudio();

    var state = {
      phase: "guess", // guess | pitch1 | abs-ready | abs-replay | pitch2 | swing-window | walkoff
      guessId: "",
      balls: 2,
      strikes: 2,
      absLeft: 2,
      momentum: 0,
      soundOn: false,
      absOverturned: false,
      walkoff: false,
      exitVel: 174,
      clutchScore: 4820,
      phaseElapsed: 0,
      clock: 0,
      pitch2Target: { x: 204, y: 278 },
      particles: [],
      lastTime: 0,
      rafId: 0,
    };

    var crowdLights = [];
    for (var i = 0; i < 42; i++) {
      crowdLights.push({
        x: 24 + ((i * 53) % (W - 48)),
        y: 266 + ((i * 29) % 104),
        r: 1.1 + (i % 3) * 0.6,
        phase: i * 0.7,
      });
    }

    function emit() {
      if (typeof onStateChange === "function") {
        onStateChange({
          phase: state.phase,
          guessId: state.guessId,
          balls: state.balls,
          strikes: state.strikes,
          absLeft: state.absLeft,
          momentum: state.momentum,
          soundOn: state.soundOn,
          absOverturned: state.absOverturned,
          walkoff: state.walkoff,
          exitVel: state.exitVel,
          clutchScore: state.clutchScore,
          strings: T,
        });
      }
    }

    function getQuadById(id) {
      for (var q = 0; q < QUADRANTS.length; q++) {
        if (QUADRANTS[q].id === id) return QUADRANTS[q];
      }
      return QUADRANTS[0];
    }

    function spawnSparks(cx, cy, color, count) {
      for (var k = 0; k < count; k++) {
        var ang = (Math.PI * 2 * k) / count + (k % 3) * 0.14;
        var spd = 70 + (k % 5) * 42;
        state.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 40,
          life: 1,
          decay: 0.9 + (k % 4) * 0.25,
          size: 2.5 + (k % 3) * 1.4,
          color: color,
        });
      }
    }

    function selectGuess(quadId, autoStartPitch) {
      if (state.phase !== "guess") return;
      var q = getQuadById(quadId);
      state.guessId = q.id;
      state.pitch2Target = { x: q.targetX, y: q.targetY };
      if (state.soundOn) audio.lock();
      if (autoStartPitch) {
        startPitch1();
      } else {
        emit();
      }
    }

    function startPitch1() {
      if (state.phase !== "guess") return;
      if (!state.guessId) {
        var def = QUADRANTS[0];
        state.guessId = def.id;
        state.pitch2Target = { x: def.targetX, y: def.targetY };
      }
      state.phase = "pitch1";
      state.phaseElapsed = 0;
      if (state.soundOn) audio.lock();
      emit();
    }

    function triggerAbsChallenge() {
      if (state.phase !== "abs-ready") return;
      state.phase = "abs-replay";
      state.phaseElapsed = 0;
      if (state.soundOn) audio.absScan();
      emit();
    }

    function triggerSwing() {
      if (state.phase !== "pitch2" && state.phase !== "swing-window") return;
      var precisionBonus = state.phase === "pitch2" && state.phaseElapsed >= 0.36 ? 4 : 0;
      state.exitVel = 174 + precisionBonus;
      state.clutchScore = 4820 + precisionBonus * 75;
      state.phase = "walkoff";
      state.phaseElapsed = 0;
      state.walkoff = true;
      if (state.soundOn) audio.crack();
      spawnSparks(state.pitch2Target.x, state.pitch2Target.y, "#F5B731", 20);
      spawnSparks(state.pitch2Target.x, state.pitch2Target.y, "#6EE73C", 16);
      spawnSparks(270, 175, "#F7F5EE", 18);
      emit();
    }

    function reset() {
      state.phase = "guess";
      state.guessId = "";
      state.balls = 2;
      state.strikes = 2;
      state.absLeft = 2;
      state.momentum = 0;
      state.absOverturned = false;
      state.walkoff = false;
      state.exitVel = 174;
      state.clutchScore = 4820;
      state.phaseElapsed = 0;
      state.particles = [];
      emit();
    }

    function toggleSound() {
      state.soundOn = !state.soundOn;
      if (state.soundOn) audio.lock();
      emit();
      return state.soundOn;
    }

    function handleCanvasTap(normX, normY) {
      var x = normX * W;
      var y = normY * H;

      if (state.phase === "guess") {
        if (x >= ZONE.x && x <= ZONE.x + ZONE.w && y >= ZONE.y && y <= ZONE.y + ZONE.h) {
          var col = x < ZONE.x + ZONE.w / 2 ? 0 : 1;
          var row = y < ZONE.y + ZONE.h / 2 ? 0 : 1;
          var idx = row * 2 + col;
          selectGuess(QUADRANTS[idx].id, true);
          return true;
        }
        return false;
      }

      if (state.phase === "abs-ready") {
        triggerAbsChallenge();
        return true;
      }

      if (state.phase === "pitch2" || state.phase === "swing-window") {
        triggerSwing();
        return true;
      }

      return false;
    }

    function update(dt) {
      state.clock += dt;
      state.phaseElapsed += dt;

      for (var i = state.particles.length - 1; i >= 0; i--) {
        var p = state.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 210 * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) state.particles.splice(i, 1);
      }

      if (state.phase === "pitch1" && state.phaseElapsed >= 0.55) {
        state.phase = "abs-ready";
        state.phaseElapsed = 0;
        if (state.soundOn) audio.mitt();
        emit();
      } else if (state.phase === "abs-replay" && state.phaseElapsed >= 1.35) {
        state.absOverturned = true;
        state.balls = 3;
        state.strikes = 2;
        state.momentum = 20;
        state.phase = "pitch2";
        state.phaseElapsed = 0;
        if (state.soundOn) audio.overturn();
        spawnSparks(PITCH1_END.x, PITCH1_END.y, "#6EE73C", 14);
        emit();
      } else if (state.phase === "pitch2" && state.phaseElapsed >= 0.55) {
        state.phase = "swing-window";
        state.phaseElapsed = 0;
        emit();
      }
    }

    function drawBackground() {
      // Night stadium sky gradient
      var sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#07120E");
      sky.addColorStop(0.54, "#0E2019");
      sky.addColorStop(0.76, "#162A21");
      sky.addColorStop(1, "#3A2218");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Stadium floodlight volumetric cones
      var flare = state.phase === "walkoff" ? 0.22 + 0.08 * Math.sin(state.clock * 8) : 0.13;
      ctx.save();
      var cones = [
        [72, 118, 220, 440],
        [468, 118, 320, 440],
      ];
      for (var c = 0; c < cones.length; c++) {
        var g = ctx.createRadialGradient(cones[c][0], cones[c][1], 8, cones[c][0], cones[c][1], 280);
        g.addColorStop(0, "rgba(247, 245, 238, " + flare + ")");
        g.addColorStop(0.45, "rgba(245, 183, 49, " + flare * 0.42 + ")");
        g.addColorStop(1, "rgba(12, 24, 20, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 60, W, 460);
      }

      // Floodlight towers
      drawFloodlight(56, 108);
      drawFloodlight(438, 108);
      ctx.restore();

      // Stadium upper deck & outfield stands silhouette
      ctx.fillStyle = "rgba(8, 18, 14, 0.85)";
      ctx.beginPath();
      ctx.moveTo(0, 260);
      ctx.quadraticCurveTo(W / 2, 230, W, 260);
      ctx.lineTo(W, 430);
      ctx.lineTo(0, 430);
      ctx.closePath();
      ctx.fill();

      // Subtle crowd camera flashes
      for (var i = 0; i < crowdLights.length; i++) {
        var cl = crowdLights[i];
        var alpha = 0.14 + 0.22 * Math.max(0, Math.sin(state.clock * 2.4 + cl.phase));
        ctx.fillStyle = "rgba(247, 245, 238, " + alpha.toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(cl.x, cl.y, cl.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Infield clay dirt + white chalk batter's box + home plate
      var dirt = ctx.createLinearGradient(0, 450, 0, H);
      dirt.addColorStop(0, "#6E3A24");
      dirt.addColorStop(0.5, "#8E4A2D");
      dirt.addColorStop(1, "#5A2E1B");
      ctx.fillStyle = dirt;
      ctx.beginPath();
      ctx.moveTo(0, 475);
      ctx.quadraticCurveTo(W / 2, 438, W, 475);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Chalk batter box lines
      ctx.strokeStyle = "rgba(247, 245, 238, 0.42)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(64, 650);
      ctx.lineTo(156, 514);
      ctx.lineTo(384, 514);
      ctx.lineTo(476, 650);
      ctx.stroke();

      // Home plate pentagon
      ctx.fillStyle = "rgba(247, 245, 238, 0.82)";
      ctx.beginPath();
      ctx.moveTo(234, 540);
      ctx.lineTo(306, 540);
      ctx.lineTo(312, 558);
      ctx.lineTo(270, 576);
      ctx.lineTo(228, 558);
      ctx.closePath();
      ctx.fill();
    }

    function drawFloodlight(x, y) {
      ctx.fillStyle = "rgba(247, 245, 238, 0.14)";
      drawRoundRect(ctx, x, y, 46, 26, 4);
      ctx.fill();
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 5; c++) {
          ctx.fillStyle = "#FFF7DC";
          ctx.fillRect(x + 5 + c * 8, y + 4 + r * 7, 5, 4);
        }
      }
    }

    function drawScorebug() {
      ctx.save();
      drawRoundRect(ctx, 16, 14, W - 32, 62, 12);
      ctx.fillStyle = "rgba(7, 17, 14, 0.92)";
      ctx.fill();
      ctx.strokeStyle = "rgba(245, 183, 49, 0.42)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Inning + score
      ctx.fillStyle = "#F5B731";
      ctx.font = "700 13px 'JetBrains Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText(T.inningShort + SEP + T.outsText, 30, 36);

      ctx.fillStyle = state.walkoff ? "#6EE73C" : "#F7F5EE";
      ctx.font = "800 22px 'Saira Condensed', sans-serif";
      ctx.fillText(state.walkoff ? T.scoreWalkoff : T.scoreBase, 30, 62);

      // Base runners diamond (1st & 2nd occupied, cleared on walkoff)
      var bx = 258;
      var by = 46;
      var bases = [
        { dx: 16, dy: 0, on: !state.walkoff }, // 1st
        { dx: 0, dy: -16, on: !state.walkoff }, // 2nd
        { dx: -16, dy: 0, on: false }, // 3rd
      ];
      for (var b = 0; b < bases.length; b++) {
        ctx.save();
        ctx.translate(bx + bases[b].dx, by + bases[b].dy);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = bases[b].on ? "#F5B731" : "rgba(247, 245, 238, 0.16)";
        ctx.strokeStyle = "rgba(247, 245, 238, 0.5)";
        ctx.lineWidth = 1;
        ctx.fillRect(-6, -6, 12, 12);
        ctx.strokeRect(-6, -6, 12, 12);
        ctx.restore();
      }

      // Count B / S / O LEDs
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#A9C0B5";
      ctx.fillText("B", 312, 37);
      for (var i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(332 + i * 14, 33, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = i < state.balls ? "#6EE73C" : "rgba(247, 245, 238, 0.15)";
        ctx.fill();
      }
      ctx.fillStyle = "#A9C0B5";
      ctx.fillText("S", 312, 57);
      for (var j = 0; j < 2; j++) {
        ctx.beginPath();
        ctx.arc(332 + j * 14, 53, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = j < state.strikes ? "#F5B731" : "rgba(247, 245, 238, 0.15)";
        ctx.fill();
      }

      // ABS badge
      drawRoundRect(ctx, W - 114, 27, 86, 36, 8);
      ctx.fillStyle = state.phase === "abs-ready" ? "#F5B731" : "rgba(245, 183, 49, 0.14)";
      ctx.fill();
      ctx.strokeStyle = "#F5B731";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = state.phase === "abs-ready" ? "#07110E" : "#F5B731";
      ctx.font = "700 13px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(T.absTag, W - 71, 50);
      ctx.restore();
    }

    function drawPitcherAndBatter() {
      // Stylized pitcher on mound
      var wind = state.phase === "pitch1" || state.phase === "pitch2" ? Math.sin(clamp(state.phaseElapsed / 0.25, 0, 1) * Math.PI) * 7 : 0;
      ctx.save();
      ctx.translate(MOUND.x, MOUND.y);
      ctx.fillStyle = "rgba(142, 74, 45, 0.55)";
      ctx.beginPath();
      ctx.ellipse(0, 32, 34, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      // Body
      ctx.fillStyle = "#F7F5EE";
      ctx.beginPath();
      ctx.arc(0, -14, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#18392D";
      ctx.fillRect(-10, -22, 20, 6);
      ctx.fillStyle = "#F7F5EE";
      drawRoundRect(ctx, -10, -4, 20, 22, 5);
      ctx.fill();
      ctx.fillStyle = "#C8633B";
      ctx.fillRect(-9, 16, 7, 14);
      ctx.fillRect(2, 16 - wind * 0.5, 7, 14);
      ctx.restore();

      // Stylized batter on left side
      var swingRot = state.phase === "walkoff" ? -1.25 : 0.25;
      ctx.save();
      ctx.translate(78, 354);
      ctx.fillStyle = "rgba(7, 17, 14, 0.45)";
      ctx.beginPath();
      ctx.ellipse(0, 56, 26, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#18392D";
      ctx.beginPath();
      ctx.arc(4, -22, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F7F5EE";
      drawRoundRect(ctx, -10, -10, 26, 36, 7);
      ctx.fill();
      ctx.fillStyle = "#C8633B";
      ctx.fillRect(-8, 24, 9, 28);
      ctx.fillRect(6, 24, 9, 28);
      // Bat
      ctx.save();
      ctx.translate(10, -4);
      ctx.rotate(swingRot);
      ctx.fillStyle = "#E8B976";
      drawRoundRect(ctx, -3, -52, 7, 54, 3);
      ctx.fill();
      ctx.restore();
      ctx.restore();

      // Catcher's mitt under zone
      ctx.save();
      ctx.translate(270, 502);
      ctx.fillStyle = "#8C4220";
      ctx.strokeStyle = "#C8633B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(7, 17, 14, 0.35)";
      ctx.beginPath();
      ctx.arc(0, 2, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawKZone() {
      ctx.save();
      var halfW = ZONE.w / 2;
      var halfH = ZONE.h / 2;

      // Subtle dark glass backing
      ctx.fillStyle = "rgba(7, 17, 14, 0.44)";
      ctx.fillRect(ZONE.x, ZONE.y, ZONE.w, ZONE.h);

      // Highlight selected 2x2 guess quadrant
      for (var i = 0; i < QUADRANTS.length; i++) {
        var q = QUADRANTS[i];
        var qx = ZONE.x + q.col * halfW;
        var qy = ZONE.y + q.row * halfH;
        var isSelected = state.guessId === q.id;
        if (isSelected) {
          ctx.fillStyle = "rgba(110, 231, 60, 0.22)";
          ctx.fillRect(qx, qy, halfW, halfH);
          ctx.strokeStyle = "#6EE73C";
          ctx.lineWidth = 3;
          ctx.strokeRect(qx + 1.5, qy + 1.5, halfW - 3, halfH - 3);

          // LOCK pill
          drawRoundRect(ctx, qx + halfW / 2 - 38, qy + halfH / 2 - 14, 76, 28, 7);
          ctx.fillStyle = "rgba(7, 17, 14, 0.88)";
          ctx.fill();
          ctx.strokeStyle = "#6EE73C";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = "#6EE73C";
          ctx.font = "700 12px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText(T.lockTag, qx + halfW / 2, qy + halfH / 2 + 4);
        } else if (state.phase === "guess") {
          ctx.fillStyle = "rgba(247, 245, 238, 0.04)";
          ctx.fillRect(qx + 4, qy + 4, halfW - 8, halfH - 8);
          ctx.fillStyle = "rgba(247, 245, 238, 0.36)";
          ctx.font = "700 15px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText(String(i + 1), qx + halfW / 2, qy + halfH / 2 + 5);
        }
      }

      // Chalk outer frame and crosshair
      ctx.strokeStyle = "rgba(247, 245, 238, 0.84)";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(ZONE.x, ZONE.y, ZONE.w, ZONE.h);
      ctx.strokeStyle = "rgba(247, 245, 238, 0.34)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ZONE.x + halfW, ZONE.y);
      ctx.lineTo(ZONE.x + halfW, ZONE.y + ZONE.h);
      ctx.moveTo(ZONE.x, ZONE.y + halfH);
      ctx.lineTo(ZONE.x + ZONE.w, ZONE.y + halfH);
      ctx.stroke();

      if (state.phase === "guess") {
        var pulse = 0.72 + 0.28 * Math.sin(state.clock * 4);
        drawRoundRect(ctx, ZONE.x + 14, ZONE.y - 38, ZONE.w - 28, 28, 8);
        ctx.fillStyle = "rgba(7, 17, 14, 0.86)";
        ctx.fill();
        ctx.strokeStyle = "rgba(110, 231, 60, " + pulse.toFixed(2) + ")";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = "#6EE73C";
        ctx.font = "700 12px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(T.tapZonePrompt, W / 2, ZONE.y - 20);
      }

      ctx.restore();
    }

    function drawBaseball(x, y, r, spinAngle) {
      ctx.save();
      ctx.translate(x, y);
      // Soft halo
      var glow = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 1.9);
      glow.addColorStop(0, "rgba(247, 245, 238, 0.45)");
      glow.addColorStop(1, "rgba(247, 245, 238, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Ball sphere
      ctx.fillStyle = "#F7F5EE";
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      // Red stitches
      ctx.rotate(spinAngle);
      ctx.strokeStyle = "#D43B2C";
      ctx.lineWidth = Math.max(1.2, r * 0.14);
      ctx.beginPath();
      ctx.arc(-r * 0.65, 0, r * 0.75, -0.75, 0.75);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(r * 0.65, 0, r * 0.75, Math.PI - 0.75, Math.PI + 0.75);
      ctx.stroke();
      ctx.restore();
    }

    function drawPitch1AndAbs() {
      if (state.phase === "pitch1") {
        var t = clamp(state.phaseElapsed / 0.55, 0, 1);
        // Slider curve: tunnels straight first 55%, then breaks sharply off outer edge
        var bx = lerp(MOUND.x, PITCH1_END.x, Math.pow(t, 1.35)) + Math.sin(t * Math.PI) * -14;
        var by = lerp(MOUND.y, PITCH1_END.y, easeOutCubic(t));
        var br = lerp(5, 16, t);

        // Tunnel trail
        ctx.save();
        ctx.strokeStyle = "rgba(245, 183, 49, 0.55)";
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(MOUND.x, MOUND.y);
        ctx.quadraticCurveTo(300, 260, bx, by);
        ctx.stroke();
        ctx.restore();

        drawBaseball(bx, by, br, state.clock * 26);
        drawTopCallout(T.pitch1Banner, "#F5B731", "#07110E");
      }

      if (state.phase === "abs-ready") {
        // Ball resting outside right edge with pulsing warning ring
        var pulse = 1 + 0.18 * Math.sin(state.clock * 9);
        ctx.save();
        ctx.strokeStyle = "#F5B731";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(PITCH1_END.x, PITCH1_END.y, 24 * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        drawBaseball(PITCH1_END.x, PITCH1_END.y, 16, 0.5);

        // Umpire mis-call banner + Cap Tap ABS callout
        drawCenterBanner(T.calledStrike, T.borderlineSub, "#C8633B", "#F7F5EE");
        drawBottomActionTag(T.absCapPrompt, "#F5B731", "#07110E");
      }

      if (state.phase === "abs-replay") {
        var rt = clamp(state.phaseElapsed / 1.35, 0, 1);
        // Dim stadium for 3D ABS broadcast replay
        ctx.fillStyle = "rgba(5, 12, 9, 0.72)";
        ctx.fillRect(0, 82, W, H - 82);

        // 3D wireframe K-Zone prism
        var depthX = 22;
        var depthY = -20;
        ctx.save();
        ctx.strokeStyle = "rgba(77, 230, 255, 0.45)";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(ZONE.x + depthX, ZONE.y + depthY, ZONE.w - depthX * 2, ZONE.h);
        var corners = [
          [ZONE.x, ZONE.y, ZONE.x + depthX, ZONE.y + depthY],
          [ZONE.x + ZONE.w, ZONE.y, ZONE.x + ZONE.w - depthX, ZONE.y + depthY],
          [ZONE.x, ZONE.y + ZONE.h, ZONE.x + depthX, ZONE.y + ZONE.h + depthY],
          [ZONE.x + ZONE.w, ZONE.y + ZONE.h, ZONE.x + ZONE.w - depthX, ZONE.y + ZONE.h + depthY],
        ];
        for (var c = 0; c < corners.length; c++) {
          ctx.beginPath();
          ctx.moveTo(corners[c][0], corners[c][1]);
          ctx.lineTo(corners[c][2], corners[c][3]);
          ctx.stroke();
        }
        ctx.strokeStyle = "#4DE6FF";
        ctx.lineWidth = 3;
        ctx.strokeRect(ZONE.x, ZONE.y, ZONE.w, ZONE.h);

        // Sweeping amber laser scanner
        var scanY = ZONE.y + clamp(rt * 1.5, 0, 1) * ZONE.h;
        ctx.strokeStyle = "#F5B731";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ZONE.x - 18, scanY);
        ctx.lineTo(ZONE.x + ZONE.w + 36, scanY);
        ctx.stroke();

        // Impact ball + 0.4cm lime caliper
        ctx.strokeStyle = "#6EE73C";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(PITCH1_END.x, PITCH1_END.y, 24, 0, Math.PI * 2);
        ctx.stroke();
        drawBaseball(PITCH1_END.x, PITCH1_END.y, 16, 0.4);

        // Caliper arrow between chalk edge (ZONE.x + ZONE.w = 402) and ball (414)
        ctx.strokeStyle = "#6EE73C";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ZONE.x + ZONE.w, PITCH1_END.y - 26);
        ctx.lineTo(ZONE.x + ZONE.w, PITCH1_END.y + 26);
        ctx.stroke();

        drawTopCallout(T.absScanning, "#4DE6FF", "#07110E");

        if (rt >= 0.42) {
          drawCenterBanner(T.absOverturned, T.absOutMargin + SEP + T.absBonus, "#6EE73C", "#07110E");
        }
        ctx.restore();
      }
    }

    function drawPitch2AndWalkoff() {
      if (state.phase === "pitch2" || state.phase === "swing-window") {
        var t = state.phase === "pitch2" ? clamp(state.phaseElapsed / 0.55, 0, 1) : 1;
        var tx = state.pitch2Target.x;
        var ty = state.pitch2Target.y;
        var bx = lerp(MOUND.x, tx, t);
        var by = lerp(MOUND.y, ty, easeOutCubic(t));
        var br = lerp(5, 17, t);

        // High-heat 4-seam laser trail
        ctx.save();
        ctx.strokeStyle = "rgba(200, 99, 59, 0.72)";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(MOUND.x, MOUND.y);
        ctx.lineTo(bx, by);
        ctx.stroke();

        // Contracting barrel ring
        var ringScale = state.phase === "pitch2" ? lerp(2.8, 1.15, t) : 1.08 + 0.14 * Math.sin(state.clock * 10);
        ctx.strokeStyle = "#6EE73C";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(tx, ty, 22 * ringScale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        drawBaseball(bx, by, br, state.clock * 36);
        drawTopCallout(T.pitch2Banner, "#6EE73C", "#07110E");
        drawBottomActionTag(T.swingNow, "#C8633B", "#FFFFFF");
      }

      if (state.phase === "walkoff") {
        var wt = clamp(state.phaseElapsed / 1.1, 0, 1);
        // Home run arc soaring into the night sky
        var hx = lerp(state.pitch2Target.x, 456, wt);
        var hy = lerp(state.pitch2Target.y, 108, wt) - Math.sin(wt * Math.PI) * 140;
        var hr = lerp(16, 4.5, wt);

        ctx.save();
        ctx.strokeStyle = "rgba(245, 183, 49, 0.85)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(state.pitch2Target.x, state.pitch2Target.y);
        ctx.quadraticCurveTo(330, 62, hx, hy);
        ctx.stroke();
        if (wt < 0.96) drawBaseball(hx, hy, hr, state.clock * 40);

        // Walk-off celebration card + mini ABS pitch chart
        drawRoundRect(ctx, 36, 178, W - 72, 232, 16);
        ctx.fillStyle = "rgba(7, 17, 14, 0.92)";
        ctx.fill();
        ctx.strokeStyle = "#6EE73C";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = "#6EE73C";
        ctx.font = "800 34px 'Saira Condensed', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(T.walkoffBanner, W / 2, 224);

        ctx.fillStyle = "#F5B731";
        ctx.font = "700 15px 'JetBrains Mono', monospace";
        ctx.fillText(state.exitVel + " km/h" + SEP + T.scoreWalkoff, W / 2, 250);

        // Mini ABS pitch chart inside the card
        var mx = 66;
        var my = 272;
        var mw = 124;
        var mh = 112;
        ctx.fillStyle = "#0C1814";
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeStyle = "#F7F5EE";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(mx, my, mw, mh);
        ctx.strokeStyle = "rgba(247, 245, 238, 0.25)";
        ctx.beginPath();
        ctx.moveTo(mx + mw / 2, my);
        ctx.lineTo(mx + mw / 2, my + mh);
        ctx.moveTo(mx, my + mh / 2);
        ctx.lineTo(mx + mw, my + mh / 2);
        ctx.stroke();

        // Pitch #1 dot (outside right edge -0.4cm)
        ctx.fillStyle = "#6EE73C";
        ctx.beginPath();
        ctx.arc(mx + mw + 8, my + mh * 0.64, 6, 0, Math.PI * 2);
        ctx.fill();

        // Pitch #2 dot (inside locked quadrant)
        var q = getQuadById(state.guessId);
        var p2mx = mx + (q.col === 0 ? mw * 0.28 : mw * 0.72);
        var p2my = my + (q.row === 0 ? mh * 0.28 : mh * 0.72);
        ctx.fillStyle = "#C8633B";
        ctx.beginPath();
        ctx.arc(p2mx, p2my, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#F7F5EE";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Right side pitch breakdown
        ctx.textAlign = "left";
        ctx.fillStyle = "#A9C0B5";
        ctx.font = "700 12px 'JetBrains Mono', monospace";
        ctx.fillText(T.chartTitle, 224, 294);

        ctx.fillStyle = "#6EE73C";
        ctx.font = "700 14px 'JetBrains Mono', monospace";
        ctx.fillText("● " + T.p1Tag, 224, 326);

        ctx.fillStyle = "#F5B731";
        ctx.fillText("● " + T.p2Tag, 224, 354);

        ctx.fillStyle = "#F7F5EE";
        ctx.font = "700 13px 'JetBrains Mono', monospace";
        ctx.fillText("ABS 1/1" + SEP + T.absTag, 224, 382);
        ctx.restore();
      }
    }

    function drawTopCallout(text, bgColor, inkColor) {
      ctx.save();
      drawRoundRect(ctx, 74, 92, W - 148, 30, 8);
      ctx.fillStyle = bgColor;
      ctx.fill();
      ctx.fillStyle = inkColor;
      ctx.font = "700 13px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(text, W / 2, 112);
      ctx.restore();
    }

    function drawCenterBanner(title, sub, borderColor, badgeInk) {
      ctx.save();
      drawRoundRect(ctx, 56, 488, W - 112, 80, 14);
      ctx.fillStyle = "rgba(7, 17, 14, 0.94)";
      ctx.fill();
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = borderColor;
      ctx.font = "800 26px 'Saira Condensed', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(title, W / 2, 522);

      ctx.fillStyle = badgeInk === "#07110E" ? "#F7F5EE" : badgeInk;
      ctx.font = "700 13px 'JetBrains Mono', monospace";
      ctx.fillText(sub, W / 2, 549);
      ctx.restore();
    }

    function drawBottomActionTag(text, bgColor, inkColor) {
      ctx.save();
      var pulse = 1 + 0.03 * Math.sin(state.clock * 8);
      ctx.translate(W / 2, 622);
      ctx.scale(pulse, pulse);
      drawRoundRect(ctx, -166, -24, 332, 48, 12);
      ctx.fillStyle = bgColor;
      ctx.fill();
      ctx.fillStyle = inkColor;
      ctx.font = "800 20px 'Saira Condensed', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(text, 0, 7);
      ctx.restore();
    }

    function drawParticles() {
      for (var i = 0; i < state.particles.length; i++) {
        var p = state.particles[i];
        ctx.save();
        ctx.globalAlpha = clamp(p.life, 0, 1);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function render() {
      ctx.clearRect(0, 0, W, H);
      drawBackground();
      drawPitcherAndBatter();
      drawKZone();
      drawPitch1AndAbs();
      drawPitch2AndWalkoff();
      drawParticles();
      drawScorebug();
    }

    function loop(ts) {
      if (!state.lastTime) state.lastTime = ts;
      var dt = clamp((ts - state.lastTime) / 1000, 0, 0.05);
      state.lastTime = ts;
      update(dt);
      render();
      state.rafId = global.requestAnimationFrame(loop);
    }

    function start() {
      render();
      emit();
      state.rafId = global.requestAnimationFrame(loop);
    }

    function destroy() {
      if (state.rafId) global.cancelAnimationFrame(state.rafId);
    }

    function exportPosterPng() {
      var off = global.document.createElement("canvas");
      off.width = 720;
      off.height = 1280;
      var c = off.getContext("2d");

      // Night stadium poster backdrop
      var bg = c.createLinearGradient(0, 0, 0, 1280);
      bg.addColorStop(0, "#07120E");
      bg.addColorStop(0.55, "#0E221B");
      bg.addColorStop(1, "#2A1811");
      c.fillStyle = bg;
      c.fillRect(0, 0, 720, 1280);

      // Header badge
      drawRoundRect(c, 52, 58, 616, 56, 28);
      c.fillStyle = "rgba(245, 183, 49, 0.16)";
      c.fill();
      c.strokeStyle = "#F5B731";
      c.lineWidth = 2;
      c.stroke();
      c.fillStyle = "#F5B731";
      c.font = "700 22px 'JetBrains Mono', monospace";
      c.textAlign = "center";
      c.fillText(T.posterBadge, 360, 94);

      // Brand & headline
      c.fillStyle = "#F7F5EE";
      c.font = "800 76px 'Saira Condensed', sans-serif";
      c.fillText("PITCH9", 360, 210);
      c.fillStyle = "#6EE73C";
      c.font = "800 54px 'Saira Condensed', sans-serif";
      c.fillText(T.walkoffBanner, 360, 282);
      c.fillStyle = "#F5B731";
      c.font = "700 32px 'JetBrains Mono', monospace";
      c.fillText(T.scoreWalkoff, 360, 336);

      // Enlarged 3D ABS Pitch Chart
      var zx = 160;
      var zy = 404;
      var zw = 400;
      var zh = 380;
      c.fillStyle = "rgba(7, 17, 14, 0.84)";
      c.fillRect(zx, zy, zw, zh);
      c.strokeStyle = "#4DE6FF";
      c.lineWidth = 4;
      c.strokeRect(zx, zy, zw, zh);
      c.strokeStyle = "rgba(247, 245, 238, 0.25)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(zx + zw / 2, zy);
      c.lineTo(zx + zw / 2, zy + zh);
      c.moveTo(zx, zy + zh / 2);
      c.lineTo(zx + zw, zy + zh / 2);
      c.stroke();

      // Pitch #1 overturned borderline ball
      c.strokeStyle = "#6EE73C";
      c.lineWidth = 4;
      c.beginPath();
      c.arc(zx + zw + 22, zy + zh * 0.64, 28, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = "#F7F5EE";
      c.beginPath();
      c.arc(zx + zw + 22, zy + zh * 0.64, 18, 0, Math.PI * 2);
      c.fill();

      // Pitch #2 walk-off barrel ball
      var q = getQuadById(state.guessId);
      var px2 = zx + (q.col === 0 ? zw * 0.28 : zw * 0.72);
      var py2 = zy + (q.row === 0 ? zh * 0.28 : zh * 0.72);
      c.fillStyle = "#C8633B";
      c.beginPath();
      c.arc(px2, py2, 22, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "#F7F5EE";
      c.lineWidth = 3;
      c.stroke();

      // Overturn strip under chart
      drawRoundRect(c, 92, 816, 536, 72, 14);
      c.fillStyle = "rgba(110, 231, 60, 0.16)";
      c.fill();
      c.strokeStyle = "#6EE73C";
      c.lineWidth = 2.5;
      c.stroke();
      c.fillStyle = "#6EE73C";
      c.font = "700 26px 'JetBrains Mono', monospace";
      c.fillText(T.absOutMargin, 360, 862);

      // 3 Metrics cards
      var metrics = [
        [T.posterExit, state.exitVel + " km/h", "#F7F5EE"],
        [T.posterAbs, "0.4 cm", "#6EE73C"],
        [T.posterScore, state.clutchScore.toLocaleString("en-US"), "#F5B731"],
      ];
      for (var m = 0; m < metrics.length; m++) {
        var mx = 52 + m * 212;
        drawRoundRect(c, mx, 932, 192, 148, 16);
        c.fillStyle = "#132620";
        c.fill();
        c.strokeStyle = "rgba(247, 245, 238, 0.18)";
        c.lineWidth = 2;
        c.stroke();
        c.fillStyle = "#A9C0B5";
        c.font = "700 18px 'JetBrains Mono', monospace";
        c.fillText(metrics[m][0], mx + 96, 982);
        c.fillStyle = metrics[m][2];
        c.font = "800 36px 'Saira Condensed', sans-serif";
        c.fillText(metrics[m][1], mx + 96, 1044);
      }

      // Footer
      c.fillStyle = "#A9C0B5";
      c.font = "600 20px 'JetBrains Mono', monospace";
      c.fillText(T.posterFoot, 360, 1214);

      var dataUrl = off.toDataURL("image/png");
      var link = global.document.createElement("a");
      link.href = dataUrl;
      link.download = "pitch9-abs-walkoff-card.png";
      global.document.body.appendChild(link);
      link.click();
      global.document.body.removeChild(link);
      return dataUrl;
    }

    return {
      start: start,
      destroy: destroy,
      selectGuess: selectGuess,
      startPitch1: startPitch1,
      triggerAbsChallenge: triggerAbsChallenge,
      triggerSwing: triggerSwing,
      reset: reset,
      toggleSound: toggleSound,
      handleCanvasTap: handleCanvasTap,
      exportPosterPng: exportPosterPng,
      getStrings: function () {
        return T;
      },
    };
  }

  global.Pitch9Engine = {
    createEngine: createEngine,
    I18N: I18N,
  };
})(window);
