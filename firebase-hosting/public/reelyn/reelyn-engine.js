/* Reelyn — Deterministic mulberry32 Fishing Engine, Tension Physics & Web Audio Marine Synthesizer
 * 100% client-side · zero external assets · zero network calls · Zero-XSS (no DOM HTML injection).
 * Synced with app Coastal Bay species & mulberry32 daily tide seed (?tide=YYYY-MM-DD).
 */
(function (global) {
  "use strict";

  function hashSeed(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function formatTodayUtc() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function sanitizeTideKey(raw) {
    if (!raw || typeof raw !== "string") return formatTodayUtc();
    var trimmed = raw.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
    if (/^[a-zA-Z0-9_-]{3,24}$/.test(trimmed)) return trimmed;
    return formatTodayUtc();
  }

  var COASTAL_SPECIES = [
    {
      id: "cb_01",
      shape: "trout",
      rarity: "common",
      fightPattern: "steady_pull",
      depthZone: "surface",
      depthMin: 4,
      depthMax: 11,
      minCm: 18,
      maxCm: 36,
      minKg: 0.14,
      maxKg: 0.65,
      strength: 0.72,
      colors: { body: "#5C8FA8", belly: "#DCE9EF", fin: "#3C657B", accent: "#B5D2E0" },
      names: {
        en: "Silver Mullet",
        ko: "은빛 숭어",
        ja: "ギンボラ",
        es: "Lisa Plateada",
        de: "Silbermeeräsche",
        "zh-hant": "銀鯔魚",
      },
    },
    {
      id: "cb_02",
      shape: "perch",
      rarity: "common",
      fightPattern: "head_shake",
      depthZone: "mid",
      depthMin: 10,
      depthMax: 18,
      minCm: 22,
      maxCm: 46,
      minKg: 0.28,
      maxKg: 1.45,
      strength: 0.84,
      colors: { body: "#688B72", belly: "#DCE5D7", fin: "#446350", accent: "#2E4739" },
      names: {
        en: "Harbor Sea Perch",
        ko: "연안 볼락",
        ja: "メバル",
        es: "Perca de Bahía",
        de: "Hafenbarsch",
        "zh-hant": "港灣海鱸",
      },
    },
    {
      id: "cb_03",
      shape: "flounder",
      rarity: "common",
      fightPattern: "deep_dive",
      depthZone: "deep",
      depthMin: 18,
      depthMax: 27,
      minCm: 26,
      maxCm: 54,
      minKg: 0.42,
      maxKg: 2.2,
      strength: 0.9,
      colors: { body: "#8F7B5E", belly: "#E3DACB", fin: "#6A5840", accent: "#C4AE88" },
      names: {
        en: "Sand Flounder",
        ko: "모래 가자미",
        ja: "スナガレイ",
        es: "Lenguado de Arena",
        de: "Sandflunder",
        "zh-hant": "沙鰈魚",
      },
    },
    {
      id: "cb_07",
      shape: "perch",
      rarity: "rare",
      fightPattern: "surface_leap",
      depthZone: "surface",
      depthMin: 5,
      depthMax: 14,
      minCm: 42,
      maxCm: 86,
      minKg: 1.1,
      maxKg: 6.2,
      strength: 1.05,
      colors: { body: "#6F8592", belly: "#E4ECEF", fin: "#4A5F6C", accent: "#B6C9D4" },
      names: {
        en: "Spotted Sea Bass",
        ko: "점농어",
        ja: "スズキ",
        es: "Lubina Moteada",
        de: "Wolfsbarsch",
        "zh-hant": "七星海鱸",
      },
    },
    {
      id: "cb_09",
      shape: "pelagic",
      rarity: "rare",
      fightPattern: "burst_dash",
      depthZone: "mid",
      depthMin: 11,
      depthMax: 22,
      minCm: 48,
      maxCm: 92,
      minKg: 1.6,
      maxKg: 8.4,
      strength: 1.16,
      colors: { body: "#D09B3E", belly: "#F5E5B8", fin: "#996D1F", accent: "#F3CA68" },
      names: {
        en: "Golden Dorado",
        ko: "황금 도라도",
        ja: "シイラ",
        es: "Dorado Áureo",
        de: "Goldmakrele",
        "zh-hant": "鬼頭刀",
      },
    },
    {
      id: "cb_11",
      shape: "pelagic",
      rarity: "legendary",
      fightPattern: "surface_leap",
      depthZone: "deep",
      depthMin: 16,
      depthMax: 28,
      minCm: 66,
      maxCm: 124,
      minKg: 4.2,
      maxKg: 18.5,
      strength: 1.24,
      colors: { body: "#396B84", belly: "#E0EDF2", fin: "#C99B3B", accent: "#F0C76B" },
      names: {
        en: "Amberjack King",
        ko: "대방어",
        ja: "ブリ",
        es: "Pez Limón Real",
        de: "Königs-Makrele",
        "zh-hant": "青甘鰺",
      },
    },
  ];

  function depthZoneFromPower(power01) {
    if (power01 < 0.36) return "surface";
    if (power01 < 0.72) return "mid";
    return "deep";
  }

  function pickSpeciesForCast(rng, depthZone, weather) {
    var pool = [];
    for (var i = 0; i < COASTAL_SPECIES.length; i++) {
      var sp = COASTAL_SPECIES[i];
      var weight = sp.rarity === "common" ? 10 : sp.rarity === "rare" ? 6 : 3;
      if (sp.depthZone === depthZone) weight *= 2.4;
      if (weather === "dusk" && sp.rarity !== "common") weight *= 1.3;
      if (weather === "night" && sp.depthZone === "deep") weight *= 1.3;
      pool.push({ sp: sp, w: weight });
    }
    var total = 0;
    for (var j = 0; j < pool.length; j++) total += pool[j].w;
    var roll = rng() * total;
    var acc = 0;
    for (var k = 0; k < pool.length; k++) {
      acc += pool[k].w;
      if (roll <= acc) return pool[k].sp;
    }
    return COASTAL_SPECIES[0];
  }

  function rollSpecimen(sp, rng) {
    // Bell-like roll via average of two uniforms so S-Rank feels earned
    var t = (rng() + rng()) * 0.5;
    if (sp.rarity === "legendary") t = Math.min(1, t + 0.14);
    var cm = +(sp.minCm + (sp.maxCm - sp.minCm) * t).toFixed(1);
    var kg = +(sp.minKg + (sp.maxKg - sp.minKg) * Math.pow(t, 1.35)).toFixed(2);
    var rank = "Bronze";
    if (t >= 0.84) rank = "S-RANK";
    else if (t >= 0.65) rank = "Gold";
    else if (t >= 0.4) rank = "Silver";
    var depthM = +(sp.depthMin + (sp.depthMax - sp.depthMin) * rng()).toFixed(1);
    var coins = Math.round(
      (sp.rarity === "legendary" ? 180 : sp.rarity === "rare" ? 95 : 42) *
        (rank === "S-RANK" ? 1.5 : rank === "Gold" ? 1.25 : 1)
    );
    return {
      species: sp,
      lengthCm: cm,
      weightKg: kg,
      rank: rank,
      depthM: depthM,
      coins: coins,
    };
  }

  function stepFightPhysics(state, isHolding, dt) {
    var clampedDt = Math.max(0.004, Math.min(0.05, dt));
    state.fightClock += clampedDt;
    var sp = state.specimen.species;
    var str = sp.strength;
    var pat = sp.fightPattern;

    // Modulated fish resistance wave by fighting AI
    var wave = 0;
    var surgeActive = false;
    if (pat === "steady_pull") {
      wave = 0.25 + 0.2 * Math.sin(state.fightClock * 2.4);
    } else if (pat === "burst_dash") {
      var cyc = state.fightClock % 3.2;
      surgeActive = cyc > 1.7 && cyc < 2.55;
      wave = surgeActive ? 0.92 : 0.22;
    } else if (pat === "head_shake") {
      wave = 0.35 + 0.35 * Math.abs(Math.sin(state.fightClock * 6.8));
    } else if (pat === "deep_dive") {
      var dcyc = state.fightClock % 3.6;
      surgeActive = dcyc > 2.0 && dcyc < 2.9;
      wave = surgeActive ? 0.85 : 0.28;
    } else if (pat === "surface_leap") {
      var lcyc = state.fightClock % 3.4;
      surgeActive = lcyc > 1.8 && lcyc < 2.45;
      wave = surgeActive ? 0.78 : 0.24;
    }

    state.surgeActive = surgeActive;

    var tensionDelta = isHolding
      ? (34 + 28 * wave * str) * clampedDt
      : -(42 - 14 * wave) * clampedDt;

    state.tension = Math.max(0, Math.min(100, state.tension + tensionDelta));

    var inSweetSpot = state.tension >= 25 && state.tension <= 75;
    if (isHolding) {
      var pullRate = inSweetSpot ? 5.6 / str : state.tension > 75 ? 3.2 / str : 3.6 / str;
      if (surgeActive) pullRate *= 0.45;
      state.distanceM = Math.max(0, state.distanceM - pullRate * clampedDt);
    } else {
      var drift = (1.1 + 1.5 * wave * str) * clampedDt;
      state.distanceM = Math.min(state.maxDistanceM, state.distanceM + drift);
    }

    if (state.tension > 85) {
      state.snapMeter = Math.min(100, state.snapMeter + 48 * clampedDt);
    } else {
      state.snapMeter = Math.max(0, state.snapMeter - 28 * clampedDt);
    }

    if (state.tension < 12 && !isHolding) {
      state.slackMeter = Math.min(100, state.slackMeter + 26 * clampedDt);
    } else {
      state.slackMeter = Math.max(0, state.slackMeter - 36 * clampedDt);
    }

    if (state.distanceM <= 0.65) {
      return "caught";
    }
    if (state.snapMeter >= 100) {
      return "snapped";
    }
    if (state.slackMeter >= 100) {
      return "slipped";
    }
    return "reeling";
  }

  /* ============================================================
   * WEB AUDIO MARINE SYNTHESIZER (0 external files · 0 mic)
   * ============================================================ */
  var audioCtx = null;
  var soundEnabled = true;

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (audioCtx) {
      if (audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    }
    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch (_) {
      audioCtx = null;
    }
    return audioCtx;
  }

  function playSplash() {
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var len = Math.floor(ctx.sampleRate * 0.24);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.34));
      }
      var src = ctx.createBufferSource();
      src.buffer = buf;
      var filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(920, now);
      filter.frequency.exponentialRampToValueAtTime(320, now + 0.22);
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    } catch (_) {}
  }

  function playBitePlop() {
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.14);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (_) {}
  }

  function playReelClick(tension01) {
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "triangle";
      var base = 680 + Math.round(Math.max(0, Math.min(1, tension01)) * 460);
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 0.55, now + 0.028);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    } catch (_) {}
  }

  function playCatchChime() {
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var notes = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < notes.length; i++) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "sine";
        var t0 = now + i * 0.065;
        osc.frequency.setValueAtTime(notes[i], t0);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(0.14, t0 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.58);
      }
    } catch (_) {}
  }

  function playSnapPing() {
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.22);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    } catch (_) {}
  }

  /* Vector Fish Renderer (used both on Underwater Sonar Canvas & 9:16 Trophy PNG Export) */
  function drawVectorFish(ctx, shape, x, y, scale, colors, silhouetteOnly, facingLeft) {
    ctx.save();
    ctx.translate(x, y);
    if (facingLeft) ctx.scale(-1, 1);
    ctx.scale(scale, scale);

    var bodyColor = silhouetteOnly ? colors.body : colors.body;
    ctx.fillStyle = bodyColor;

    if (shape === "flounder") {
      // Wide oval flatfish silhouette
      ctx.beginPath();
      ctx.moveTo(46, 0);
      ctx.quadraticCurveTo(20, -28, -28, -16);
      ctx.lineTo(-48, -22);
      ctx.quadraticCurveTo(-38, 0, -48, 22);
      ctx.lineTo(-28, 16);
      ctx.quadraticCurveTo(20, 28, 46, 0);
      ctx.closePath();
      ctx.fill();
    } else if (shape === "pelagic") {
      // Sleek forked-tail dorado / amberjack
      ctx.beginPath();
      ctx.moveTo(56, -2);
      ctx.quadraticCurveTo(32, -24, -22, -13);
      ctx.lineTo(-54, -28);
      ctx.lineTo(-38, 0);
      ctx.lineTo(-54, 28);
      ctx.lineTo(-22, 13);
      ctx.quadraticCurveTo(26, 22, 56, -2);
      ctx.closePath();
      ctx.fill();
    } else if (shape === "perch") {
      // Deep-bodied sea perch / sea bass
      ctx.beginPath();
      ctx.moveTo(48, 0);
      ctx.quadraticCurveTo(24, -27, -24, -14);
      ctx.lineTo(-50, -24);
      ctx.lineTo(-39, 0);
      ctx.lineTo(-50, 24);
      ctx.lineTo(-24, 14);
      ctx.quadraticCurveTo(22, 27, 48, 0);
      ctx.closePath();
      ctx.fill();
    } else {
      // Streamlined mullet / trout
      ctx.beginPath();
      ctx.moveTo(52, 0);
      ctx.quadraticCurveTo(22, -19, -24, -10);
      ctx.lineTo(-50, -20);
      ctx.lineTo(-39, 0);
      ctx.lineTo(-50, 20);
      ctx.lineTo(-24, 10);
      ctx.quadraticCurveTo(22, 19, 52, 0);
      ctx.closePath();
      ctx.fill();
    }

    if (!silhouetteOnly) {
      // Belly highlight
      ctx.fillStyle = colors.belly;
      ctx.beginPath();
      ctx.moveTo(42, 4);
      ctx.quadraticCurveTo(8, 20, -26, 9);
      ctx.quadraticCurveTo(8, 10, 42, 4);
      ctx.closePath();
      ctx.fill();

      // Dorsal fin
      ctx.fillStyle = colors.fin;
      ctx.beginPath();
      ctx.moveTo(16, -15);
      ctx.quadraticCurveTo(-2, -31, -20, -14);
      ctx.closePath();
      ctx.fill();

      // Lateral accent stripe
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(28, -2);
      ctx.quadraticCurveTo(0, -6, -28, 0);
      ctx.stroke();

      // Eye
      ctx.fillStyle = "#0B1D29";
      ctx.beginPath();
      ctx.arc(32, -5, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F5F2EB";
      ctx.beginPath();
      ctx.arc(33.2, -6.2, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  global.ReelynEngine = {
    COASTAL_SPECIES: COASTAL_SPECIES,
    hashSeed: hashSeed,
    mulberry32: mulberry32,
    formatTodayUtc: formatTodayUtc,
    sanitizeTideKey: sanitizeTideKey,
    depthZoneFromPower: depthZoneFromPower,
    pickSpeciesForCast: pickSpeciesForCast,
    rollSpecimen: rollSpecimen,
    stepFightPhysics: stepFightPhysics,
    drawVectorFish: drawVectorFish,
    setSoundEnabled: function (on) {
      soundEnabled = Boolean(on);
    },
    isSoundEnabled: function () {
      return soundEnabled;
    },
    playSplash: playSplash,
    playBitePlop: playBitePlop,
    playReelClick: playReelClick,
    playCatchChime: playCatchChime,
    playSnapPing: playSnapPing,
  };
})(window);
