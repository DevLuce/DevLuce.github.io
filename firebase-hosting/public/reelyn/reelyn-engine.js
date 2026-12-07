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
    { id: "cb_01", shape: "trout", rarity: "common", fightPattern: "steady_pull", depthZone: "surface", depthMin: 4, depthMax: 11, minCm: 18, maxCm: 36, minKg: 0.14, maxKg: 0.65, strength: 0.72,
      colors: { body: "#5C8FA8", belly: "#DCE9EF", fin: "#3C657B", accent: "#B5D2E0" },
      names: { en: "Silver Mullet", ko: "은빛 숭어", ja: "ギンボラ", es: "Lisa Plateada", de: "Silbermeeräsche", "zh-hant": "銀鯔魚" } },
    { id: "cb_02", shape: "perch", rarity: "common", fightPattern: "head_shake", depthZone: "mid", depthMin: 10, depthMax: 18, minCm: 22, maxCm: 46, minKg: 0.28, maxKg: 1.45, strength: 0.84,
      colors: { body: "#688B72", belly: "#DCE5D7", fin: "#446350", accent: "#2E4739" },
      names: { en: "Harbor Sea Perch", ko: "연안 볼락", ja: "メバル", es: "Perca de Bahía", de: "Hafenbarsch", "zh-hant": "港灣海鱸" } },
    { id: "cb_03", shape: "flounder", rarity: "common", fightPattern: "deep_dive", depthZone: "deep", depthMin: 18, depthMax: 27, minCm: 26, maxCm: 54, minKg: 0.42, maxKg: 2.2, strength: 0.9,
      colors: { body: "#8F7B5E", belly: "#E3DACB", fin: "#6A5840", accent: "#C4AE88" },
      names: { en: "Sand Flounder", ko: "모래 가자미", ja: "スナガレイ", es: "Lenguado de Arena", de: "Sandflunder", "zh-hant": "沙鰈魚" } },
    { id: "cb_07", shape: "perch", rarity: "rare", fightPattern: "surface_leap", depthZone: "surface", depthMin: 5, depthMax: 14, minCm: 42, maxCm: 86, minKg: 1.1, maxKg: 6.2, strength: 1.05,
      colors: { body: "#6F8592", belly: "#E4ECEF", fin: "#4A5F6C", accent: "#B6C9D4" },
      names: { en: "Spotted Sea Bass", ko: "점농어", ja: "スズキ", es: "Lubina Moteada", de: "Wolfsbarsch", "zh-hant": "七星海鱸" } },
    { id: "cb_09", shape: "pelagic", rarity: "rare", fightPattern: "burst_dash", depthZone: "mid", depthMin: 11, depthMax: 22, minCm: 48, maxCm: 92, minKg: 1.6, maxKg: 8.4, strength: 1.16,
      colors: { body: "#D09B3E", belly: "#F5E5B8", fin: "#996D1F", accent: "#F3CA68" },
      names: { en: "Golden Dorado", ko: "황금 도라도", ja: "シイラ", es: "Dorado Áureo", de: "Goldmakrele", "zh-hant": "鬼頭刀" } },
    { id: "cb_11", shape: "pelagic", rarity: "legendary", fightPattern: "surface_leap", depthZone: "deep", depthMin: 16, depthMax: 28, minCm: 66, maxCm: 124, minKg: 4.2, maxKg: 18.5, strength: 1.24,
      colors: { body: "#396B84", belly: "#E0EDF2", fin: "#C99B3B", accent: "#F0C76B" },
      names: { en: "Amberjack King", ko: "대방어", ja: "ブリ", es: "Pez Limón Real", de: "Königs-Makrele", "zh-hant": "青甘鰺" } },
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

  function playTone(type, f0, f1, dur, vol, delay) {
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f0, t0);
      if (f1 && f1 !== f0) osc.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
      g.gain.setValueAtTime(delay ? 0.001 : vol, t0);
      if (delay) g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur + 0.02);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.04);
    } catch (_) {}
  }

  function playBitePlop() { playTone("sine", 520, 190, 0.14, 0.22, 0); }
  function playReelClick(t01) {
    var b = 680 + Math.round(Math.max(0, Math.min(1, t01)) * 460);
    playTone("triangle", b, b * 0.55, 0.028, 0.09, 0);
  }
  function playCatchChime() {
    var notes = [523.25, 659.25, 783.99, 1046.5];
    for (var i = 0; i < notes.length; i++) playTone("sine", notes[i], notes[i], 0.53, 0.14, i * 0.065);
  }
  function playSnapPing() { playTone("sawtooth", 340, 95, 0.22, 0.16, 0); }

  /* Vector Fish Renderer v2 (multi-stop shading, translucent fins & sinusoidal swim curve) */
  function drawVectorFish(ctx, shape, x, y, scale, colors, silhouetteOnly, facingLeft, swimPhase) {
    ctx.save();
    ctx.translate(x, y);
    if (facingLeft) ctx.scale(-1, 1);
    ctx.scale(scale, scale);

    var wag = swimPhase ? Math.sin(swimPhase) * 3.8 : 0;
    var tailW = swimPhase ? Math.sin(swimPhase - 0.85) * 7.5 : 0;
    var finW = swimPhase ? Math.sin(swimPhase - 0.4) * 3.2 : 0;

    if (!silhouetteOnly) {
      // Translucent dorsal & ventral fins drawn behind body
      ctx.save();
      ctx.globalAlpha = 0.86;
      ctx.fillStyle = colors.fin;
      ctx.beginPath();
      if (shape === "pelagic") {
        ctx.moveTo(22, -14);
        ctx.quadraticCurveTo(2, -33 + finW * 0.5, -26, -12 + wag * 0.4);
        ctx.lineTo(-16, -9);
      } else if (shape === "flounder") {
        ctx.moveTo(28, -14);
        ctx.quadraticCurveTo(0, -32 + finW * 0.4, -28, -14 + wag * 0.4);
      } else {
        ctx.moveTo(18, -14);
        ctx.quadraticCurveTo(-2, -33 + finW * 0.5, -22, -13 + wag * 0.4);
      }
      ctx.closePath();
      ctx.fill();

      // Pelvic & anal fins
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(6, 13);
      ctx.quadraticCurveTo(-6, 26 - finW * 0.4, -18, 12 + wag * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (silhouetteOnly) {
      ctx.fillStyle = colors.body;
    } else {
      var bGrad = ctx.createLinearGradient(0, -24, 0, 24);
      bGrad.addColorStop(0, colors.fin);
      bGrad.addColorStop(0.45, colors.body);
      bGrad.addColorStop(0.84, colors.belly);
      bGrad.addColorStop(1, colors.belly);
      ctx.fillStyle = bGrad;
    }

    ctx.beginPath();
    if (shape === "flounder") {
      ctx.moveTo(46, 0);
      ctx.quadraticCurveTo(20, -28, -28, -15 + wag);
      ctx.lineTo(-48, -21 + tailW);
      ctx.quadraticCurveTo(-37, wag, -48, 21 + tailW);
      ctx.lineTo(-28, 15 + wag);
      ctx.quadraticCurveTo(20, 28, 46, 0);
    } else if (shape === "pelagic") {
      ctx.moveTo(57, -2);
      ctx.quadraticCurveTo(32, -23, -22, -12 + wag);
      ctx.lineTo(-55, -28 + tailW);
      ctx.quadraticCurveTo(-40, wag, -37, wag * 0.7);
      ctx.quadraticCurveTo(-40, wag, -55, 28 + tailW);
      ctx.lineTo(-22, 12 + wag);
      ctx.quadraticCurveTo(26, 22, 57, -2);
    } else if (shape === "perch") {
      ctx.moveTo(48, 0);
      ctx.quadraticCurveTo(24, -27, -24, -13 + wag);
      ctx.lineTo(-50, -24 + tailW);
      ctx.lineTo(-39, wag * 0.8);
      ctx.lineTo(-50, 24 + tailW);
      ctx.lineTo(-24, 13 + wag);
      ctx.quadraticCurveTo(22, 27, 48, 0);
    } else {
      ctx.moveTo(52, 0);
      ctx.quadraticCurveTo(22, -19, -24, -9 + wag);
      ctx.lineTo(-51, -20 + tailW);
      ctx.lineTo(-39, wag * 0.8);
      ctx.lineTo(-51, 20 + tailW);
      ctx.lineTo(-24, 9 + wag);
      ctx.quadraticCurveTo(22, 19, 52, 0);
    }
    ctx.closePath();
    ctx.fill();

    if (!silhouetteOnly) {
      // Pearlescent ventral sheen
      ctx.save();
      ctx.globalAlpha = 0.78;
      ctx.fillStyle = colors.belly;
      ctx.beginPath();
      ctx.moveTo(40, 5);
      ctx.quadraticCurveTo(8, 20, -24, 8 + wag * 0.7);
      ctx.quadraticCurveTo(8, 10, 40, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Iridescent lateral line + subtle scale shimmer
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(30, -2);
      ctx.quadraticCurveTo(2, -7, -28, wag * 0.8);
      ctx.stroke();

      // Gill plate curve (operculum)
      ctx.strokeStyle = "rgba(11, 29, 41, 0.34)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(21, -1, 10, -0.75, 0.85);
      ctx.stroke();

      // Pectoral fin sweep
      ctx.save();
      ctx.globalAlpha = 0.75;
      ctx.fillStyle = colors.fin;
      ctx.beginPath();
      ctx.moveTo(16, 4);
      ctx.quadraticCurveTo(4, 15 + finW * 0.5, -5, 11 + finW * 0.4);
      ctx.quadraticCurveTo(4, 5, 16, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Glossy eye with warm brass iris & catchlight
      ctx.fillStyle = "#D4A853";
      ctx.beginPath();
      ctx.arc(33, -5, 4.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0B1D29";
      ctx.beginPath();
      ctx.arc(33.2, -5, 2.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F5F2EB";
      ctx.beginPath();
      ctx.arc(34.3, -6.2, 1.15, 0, Math.PI * 2);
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
