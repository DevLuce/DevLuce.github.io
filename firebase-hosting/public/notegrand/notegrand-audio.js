/* NoteGrand — Web Audio API Polyphonic Grand Piano Synthesizer
 * 100% client-side harmonic additive synthesis · zero external audio CDN · zero mic permissions.
 * Timbres: Concert Grand ("grand"), Warm Electric Piano ("ep"), Baroque Harpsichord ("harpsichord").
 */
(function (global) {
  "use strict";

  var audioCtx = null;
  var masterGain = null;
  var a4Hz = 440;
  var currentTimbre = "grand";

  function midiToFreq(midi) {
    return a4Hz * Math.pow(2, (midi - 69) / 12);
  }

  function ensureContext() {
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
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.72, audioCtx.currentTime);

      // Gentle master dynamics compressor to keep chords rich without clipping
      if (typeof audioCtx.createDynamicsCompressor === "function") {
        var comp = audioCtx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, audioCtx.currentTime);
        comp.knee.setValueAtTime(16, audioCtx.currentTime);
        comp.ratio.setValueAtTime(4, audioCtx.currentTime);
        comp.attack.setValueAtTime(0.003, audioCtx.currentTime);
        comp.release.setValueAtTime(0.18, audioCtx.currentTime);
        masterGain.connect(comp);
        comp.connect(audioCtx.destination);
      } else {
        masterGain.connect(audioCtx.destination);
      }

      if (audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
        audioCtx.resume().catch(function () {});
      }
    } catch (_) {
      audioCtx = null;
      masterGain = null;
    }
    return audioCtx;
  }

  function getTimbreProfile(name) {
    if (name === "ep") {
      return {
        partials: [
          { mult: 1, gain: 0.72, type: "sine", detune: 0, decay: 1.45 },
          { mult: 2, gain: 0.24, type: "sine", detune: 1.5, decay: 0.85 },
          { mult: 3, gain: 0.09, type: "sine", detune: -1.5, decay: 0.45 },
          { mult: 7, gain: 0.035, type: "sine", detune: 3, decay: 0.12 },
        ],
        attack: 0.007,
        cutoffStart: 2600,
        cutoffEnd: 820,
      };
    }
    if (name === "harpsichord") {
      return {
        partials: [
          { mult: 1, gain: 0.44, type: "sawtooth", detune: 0, decay: 0.95 },
          { mult: 2, gain: 0.28, type: "triangle", detune: 2.2, decay: 0.68 },
          { mult: 3, gain: 0.16, type: "sine", detune: -2.0, decay: 0.48 },
          { mult: 4, gain: 0.11, type: "sine", detune: 3.1, decay: 0.34 },
        ],
        attack: 0.003,
        cutoffStart: 5400,
        cutoffEnd: 1650,
      };
    }
    // Concert Grand default: warm wooden body + clear upper harmonics
    return {
      partials: [
        { mult: 1, gain: 0.56, type: "triangle", detune: 0, decay: 1.65 },
        { mult: 1, gain: 0.22, type: "sine", detune: 1.8, decay: 1.55 },
        { mult: 2, gain: 0.23, type: "sine", detune: -1.4, decay: 1.05 },
        { mult: 3, gain: 0.11, type: "sine", detune: 2.6, decay: 0.68 },
        { mult: 4, gain: 0.055, type: "sine", detune: -2.4, decay: 0.42 },
        { mult: 5, gain: 0.028, type: "sine", detune: 4.0, decay: 0.26 },
      ],
      attack: 0.005,
      cutoffStart: 4200,
      cutoffEnd: 980,
    };
  }

  function scheduleVoice(ctx, midi, startTime, duration, velocity, timbreName) {
    var freq = midiToFreq(midi);
    var profile = getTimbreProfile(timbreName || currentTimbre);
    var vel = typeof velocity === "number" ? Math.max(0.1, Math.min(1, velocity)) : 0.85;
    var dur = typeof duration === "number" ? Math.max(0.18, duration) : 1.15;

    var noteBus = ctx.createGain();
    var filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.setValueAtTime(0.85, startTime);
    filter.frequency.setValueAtTime(Math.min(11000, profile.cutoffStart + freq * 2.2), startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(360, profile.cutoffEnd + freq * 0.85),
      startTime + dur
    );

    noteBus.gain.setValueAtTime(0.0001, startTime);
    noteBus.gain.linearRampToValueAtTime(0.36 * vel, startTime + profile.attack);
    noteBus.gain.exponentialRampToValueAtTime(0.0008, startTime + dur + 0.16);

    noteBus.connect(filter);
    filter.connect(masterGain);

    for (var i = 0; i < profile.partials.length; i++) {
      var p = profile.partials[i];
      var partialFreq = freq * p.mult;
      if (partialFreq > 12500) continue;

      var osc = ctx.createOscillator();
      var pGain = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(partialFreq, startTime);
      if (p.detune) {
        osc.detune.setValueAtTime(p.detune, startTime);
      }
      var pDur = Math.min(dur + 0.14, p.decay * (dur / 1.1));
      pGain.gain.setValueAtTime(p.gain, startTime);
      pGain.gain.exponentialRampToValueAtTime(0.0005, startTime + Math.max(0.09, pDur));

      osc.connect(pGain);
      pGain.connect(noteBus);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.22);
    }
  }

  function playNote(midi, opts) {
    var ctx = ensureContext();
    if (!ctx) return false;
    var options = opts || {};
    var delay = typeof options.delay === "number" ? Math.max(0, options.delay) : 0;
    var dur = typeof options.duration === "number" ? options.duration : 1.05;
    var vel = typeof options.velocity === "number" ? options.velocity : 0.85;
    scheduleVoice(ctx, midi, ctx.currentTime + delay, dur, vel, options.timbre);
    return true;
  }

  function playInterval(rootMidi, targetMidi, mode) {
    var ctx = ensureContext();
    if (!ctx) return false;
    var now = ctx.currentTime + 0.02;
    if (mode === "harmonic") {
      scheduleVoice(ctx, rootMidi, now, 1.35, 0.72, currentTimbre);
      scheduleVoice(ctx, targetMidi, now, 1.35, 0.72, currentTimbre);
    } else {
      scheduleVoice(ctx, rootMidi, now, 0.78, 0.82, currentTimbre);
      scheduleVoice(ctx, targetMidi, now + 0.52, 1.05, 0.86, currentTimbre);
    }
    return true;
  }

  function playChord(midis, mode) {
    var ctx = ensureContext();
    if (!ctx || !Array.isArray(midis) || !midis.length) return false;
    var now = ctx.currentTime + 0.02;
    var vel = Math.min(0.75, 1.65 / midis.length);
    if (mode === "arpeggio") {
      for (var i = 0; i < midis.length; i++) {
        scheduleVoice(ctx, midis[i], now + i * 0.24, 1.15, 0.78, currentTimbre);
      }
      // Resolve with brief unified chord bloom
      var bloomStart = now + midis.length * 0.24 + 0.16;
      for (var j = 0; j < midis.length; j++) {
        scheduleVoice(ctx, midis[j], bloomStart, 1.05, vel * 0.85, currentTimbre);
      }
    } else {
      for (var k = 0; k < midis.length; k++) {
        scheduleVoice(ctx, midis[k], now, 1.45, vel, currentTimbre);
      }
    }
    return true;
  }

  function setA4(hz) {
    if (hz === 440 || hz === 442) {
      a4Hz = hz;
    }
    return a4Hz;
  }

  function getA4() {
    return a4Hz;
  }

  function setTimbre(name) {
    if (name === "grand" || name === "ep" || name === "harpsichord") {
      currentTimbre = name;
    }
    return currentTimbre;
  }

  function getTimbre() {
    return currentTimbre;
  }

  function isSupported() {
    return Boolean(global.AudioContext || global.webkitAudioContext);
  }

  global.NoteGrandAudio = {
    midiToFreq: midiToFreq,
    playNote: playNote,
    playInterval: playInterval,
    playChord: playChord,
    setA4: setA4,
    getA4: getA4,
    setTimbre: setTimbre,
    getTimbre: getTimbre,
    isSupported: isSupported,
  };
})(window);
