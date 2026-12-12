/* Pokbi Local Engine — 100% Browser-Local 60s Pocket Pet Hatch & Surface Preview
 * Zero external network transmission (0B uploaded), Zero-XSS, HTML5 Canvas + optional Web Audio.
 */
(function (global) {
  "use strict";

  var SPECIES = [
    { id: "mochi-cat", accent: "#D1345B" },
    { id: "yuzu-duck", accent: "#D48A1D" },
    { id: "bean-shiba", accent: "#B8662B" },
    { id: "star-bunny", accent: "#6C56B8" },
    { id: "matcha-frog", accent: "#1F6B57" },
    { id: "galaxy-owl", accent: "#46338A" },
  ];

  var HATS = ["none", "beret", "ribbon", "crown", "sprout", "sunglasses", "wizard"];
  var ROOMS = ["mint-studio", "sunlit-window", "starlight-camp"];
  var SURFACES = ["shell", "island", "standby", "widget"];

  var ASSETS_BASE = "/pokbi/assets/";

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  /* Optional local Web Audio tactile synth (muted until user toggles sound on) */
  function PokbiAudio() {
    this.ctx = null;
    this.enabled = false;
  }

  PokbiAudio.prototype.ensure = function () {
    if (!this.enabled) return null;
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) {
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(function () {});
    }
    return this.ctx;
  };

  PokbiAudio.prototype.playTone = function (freq, duration, type, gainPeak, delay) {
    var ctx = this.ensure();
    if (!ctx) return;
    var start = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak || 0.08, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  PokbiAudio.prototype.playHeartbeat = function (step) {
    var base = 92 + step * 18;
    this.playTone(base, 0.09, "sine", 0.11, 0);
    this.playTone(base * 1.25, 0.08, "sine", 0.09, 0.11);
  };

  PokbiAudio.prototype.playHatch = function () {
    this.playTone(523.25, 0.14, "triangle", 0.09, 0);
    this.playTone(659.25, 0.14, "triangle", 0.09, 0.09);
    this.playTone(783.99, 0.18, "triangle", 0.10, 0.18);
    this.playTone(1046.5, 0.28, "sine", 0.10, 0.28);
  };

  PokbiAudio.prototype.playPurr = function () {
    this.playTone(112, 0.18, "sine", 0.07, 0);
    this.playTone(56, 0.22, "triangle", 0.05, 0.02);
    this.playTone(660, 0.12, "sine", 0.05, 0.06);
  };

  PokbiAudio.prototype.playFeed = function () {
    this.playTone(440, 0.07, "square", 0.04, 0);
    this.playTone(587.33, 0.09, "triangle", 0.06, 0.07);
  };

  PokbiAudio.prototype.playWalk = function () {
    this.playTone(392, 0.1, "triangle", 0.06, 0);
    this.playTone(523.25, 0.14, "triangle", 0.07, 0.09);
  };

  PokbiAudio.prototype.playGift = function () {
    this.playTone(587.33, 0.12, "triangle", 0.08, 0);
    this.playTone(783.99, 0.14, "triangle", 0.08, 0.09);
    this.playTone(1174.66, 0.24, "sine", 0.09, 0.19);
  };

  /* Same-origin WebP Sprite Cache */
  function SpriteStore() {
    this.images = Object.create(null);
    this.onLoadCallback = null;
  }

  SpriteStore.prototype.get = function (fileName) {
    if (!fileName) return null;
    var entry = this.images[fileName];
    if (entry) {
      return entry.loaded ? entry.img : null;
    }
    var img = new Image();
    img.decoding = "async";
    var record = { img: img, loaded: false };
    this.images[fileName] = record;
    var self = this;
    img.onload = function () {
      record.loaded = true;
      if (self.onLoadCallback) self.onLoadCallback();
    };
    img.onerror = function () {
      record.loaded = false;
    };
    img.src = ASSETS_BASE + fileName;
    return null;
  };

  SpriteStore.prototype.preloadDefaults = function () {
    this.get("egg-1.webp");
    this.get("egg-2.webp");
    this.get("egg-3.webp");
    this.get("pet-mochi-cat-idle.webp");
    this.get("pet-mochi-cat-happy.webp");
    this.get("pet-mochi-cat-sleep.webp");
    this.get("pet-yuzu-duck-idle.webp");
    this.get("pet-yuzu-duck-happy.webp");
    this.get("hat-beret.webp");
    this.get("hat-ribbon.webp");
    this.get("room-mint-studio.webp");
  };

  /* Core Pokbi Engine */
  function PokbiEngine(canvas, options) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.labels = (options && options.labels) || {};
    this.onStateChange = (options && options.onStateChange) || function () {};
    this.audio = new PokbiAudio();
    this.sprites = new SpriteStore();
    var self = this;
    this.sprites.onLoadCallback = function () {
      self.render();
    };

    this.state = {
      hatched: false,
      eggTaps: 0,
      species: "mochi-cat",
      hat: "beret",
      room: "mint-studio",
      surface: "shell",
      fullness: 74,
      mood: 78,
      hearts: 120,
      xp: 35,
      level: 1,
      walking: false,
      walkSec: 28800,
      giftReady: false,
      pose: "idle",
      poseUntil: 0,
      soundOn: false,
      lastEvent: "egg",
    };

    this.particles = [];
    this.ripples = [];
    this.hitZones = [];
    this.rafId = 0;
    this.lastFrame = 0;
    this.clockAccum = 0;
    this.bobPhase = 0;
    this.eggShake = 0;

    this.sprites.preloadDefaults();
    this.startLoop();
  }

  PokbiEngine.prototype.getStageKey = function () {
    if (!this.state.hatched) return "egg";
    if (this.state.level >= 4) return "master";
    if (this.state.level >= 2) return "junior";
    return "baby";
  };

  PokbiEngine.prototype.formatWalkTimer = function () {
    var sec = Math.max(0, Math.floor(this.state.walkSec));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }
    return pad(h) + ":" + pad(m) + ":" + pad(s);
  };

  PokbiEngine.prototype.formatClockShort = function () {
    if (this.state.walking) {
      var sec = Math.max(0, Math.floor(this.state.walkSec));
      var h = Math.floor(sec / 3600);
      var m = Math.floor((sec % 3600) / 60);
      return (h < 10 ? "0" + h : String(h)) + ":" + (m < 10 ? "0" + m : String(m));
    }
    var now = new Date();
    var hh = now.getHours();
    var mm = now.getMinutes();
    return (hh < 10 ? "0" + hh : String(hh)) + ":" + (mm < 10 ? "0" + mm : String(mm));
  };

  PokbiEngine.prototype.spawnParticles = function (x, y, kind, count) {
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      var speed = 45 + Math.random() * 95;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 48,
        life: 0.9 + Math.random() * 0.45,
        maxLife: 1.35,
        kind: kind,
        size: kind === "heart" ? 11 + Math.random() * 6 : 6 + Math.random() * 5,
      });
    }
  };

  PokbiEngine.prototype.spawnRipple = function (x, y, color) {
    this.ripples.push({
      x: x,
      y: y,
      r: 20,
      maxR: 138,
      alpha: 0.72,
      color: color || "#D1345B",
    });
  };

  PokbiEngine.prototype.addXp = function (amount) {
    this.state.xp += amount;
    while (this.state.xp >= 100 && this.state.level < 9) {
      this.state.xp -= 100;
      this.state.level += 1;
    }
  };

  PokbiEngine.prototype.tapEgg = function () {
    if (this.state.hatched) {
      return this.petAction();
    }
    this.state.eggTaps = Math.min(3, this.state.eggTaps + 1);
    this.eggShake = 1.0;
    this.spawnRipple(320, 260, "#46338A");

    if (this.state.eggTaps < 3) {
      this.audio.playHeartbeat(this.state.eggTaps);
      this.spawnParticles(320, 250, "spark", 7);
      this.state.lastEvent = "eggTap";
      this.emitState();
      return { hatched: false, taps: this.state.eggTaps };
    }

    this.state.hatched = true;
    this.state.pose = "happy";
    this.state.poseUntil = performance.now() + 2600;
    this.state.hearts += 30;
    this.addXp(45);
    this.audio.playHatch();
    this.spawnRipple(320, 250, "#D1345B");
    this.spawnParticles(320, 240, "heart", 10);
    this.spawnParticles(320, 240, "spark", 14);
    this.state.lastEvent = "hatched";
    this.emitState();
    return { hatched: true, taps: 3 };
  };

  PokbiEngine.prototype.resetEgg = function () {
    this.state.hatched = false;
    this.state.eggTaps = 0;
    this.state.walking = false;
    this.state.giftReady = false;
    this.state.walkSec = 28800;
    this.state.level = 1;
    this.state.xp = 20;
    this.state.fullness = 72;
    this.state.mood = 76;
    this.state.surface = "shell";
    this.state.lastEvent = "reset";
    this.particles = [];
    this.ripples = [];
    this.emitState();
  };

  PokbiEngine.prototype.feedAction = function () {
    if (!this.state.hatched) {
      return this.tapEgg();
    }
    this.state.fullness = clamp(this.state.fullness + 16, 15, 100);
    this.state.mood = clamp(this.state.mood + 6, 15, 100);
    this.state.hearts += 8;
    this.addXp(18);
    this.state.pose = "happy";
    this.state.poseUntil = performance.now() + 1800;
    this.audio.playFeed();
    this.spawnParticles(320, 255, "snack", 10);
    this.spawnRipple(320, 265, "#46338A");
    this.state.lastEvent = "feed";
    this.emitState();
    return { action: "feed" };
  };

  PokbiEngine.prototype.petAction = function () {
    if (!this.state.hatched) {
      return this.tapEgg();
    }
    this.state.mood = clamp(this.state.mood + 16, 15, 100);
    this.state.hearts += 10;
    this.addXp(20);
    this.state.pose = "happy";
    this.state.poseUntil = performance.now() + 2100;
    this.audio.playPurr();
    this.spawnParticles(320, 240, "heart", 9);
    this.spawnRipple(320, 260, "#D1345B");
    this.state.lastEvent = "pet";
    this.emitState();
    return { action: "pet" };
  };

  PokbiEngine.prototype.walkAction = function () {
    if (!this.state.hatched) {
      return this.tapEgg();
    }
    if (!this.state.walking && !this.state.giftReady) {
      this.state.walking = true;
      this.state.walkSec = 28800;
      this.state.pose = "happy";
      this.state.poseUntil = performance.now() + 1600;
      this.audio.playWalk();
      this.spawnParticles(320, 250, "spark", 10);
      this.spawnRipple(320, 260, "#1F6B57");
      this.state.lastEvent = "walkStart";
      this.emitState();
      return { action: "walkStart" };
    }
    if (this.state.walking) {
      this.state.walking = false;
      this.state.giftReady = true;
      this.state.walkSec = 0;
      this.state.hearts += 45;
      this.state.mood = clamp(this.state.mood + 12, 15, 100);
      this.addXp(35);
      this.state.pose = "happy";
      this.state.poseUntil = performance.now() + 2400;
      this.audio.playGift();
      this.spawnParticles(320, 235, "gift", 12);
      this.spawnParticles(320, 235, "heart", 8);
      this.spawnRipple(320, 255, "#1F6B57");
      this.state.lastEvent = "walkReturn";
      this.emitState();
      return { action: "walkReturn" };
    }
    this.state.giftReady = false;
    this.state.walking = true;
    this.state.walkSec = 28800;
    this.audio.playWalk();
    this.state.lastEvent = "walkStart";
    this.emitState();
    return { action: "walkStart" };
  };

  PokbiEngine.prototype.setSpecies = function (speciesId) {
    var valid = SPECIES.some(function (s) {
      return s.id === speciesId;
    });
    if (!valid) return;
    this.state.species = speciesId;
    this.sprites.get("pet-" + speciesId + "-idle.webp");
    this.sprites.get("pet-" + speciesId + "-happy.webp");
    this.sprites.get("pet-" + speciesId + "-sleep.webp");
    if (this.state.hatched) {
      this.state.pose = "happy";
      this.state.poseUntil = performance.now() + 1200;
      this.spawnParticles(320, 245, "spark", 8);
    }
    this.state.lastEvent = "species";
    this.emitState();
  };

  PokbiEngine.prototype.setHat = function (hatId) {
    if (HATS.indexOf(hatId) === -1) return;
    this.state.hat = hatId;
    if (hatId !== "none") {
      this.sprites.get("hat-" + hatId + ".webp");
    }
    this.state.lastEvent = "hat";
    this.emitState();
  };

  PokbiEngine.prototype.setRoom = function (roomId) {
    if (ROOMS.indexOf(roomId) === -1) return;
    this.state.room = roomId;
    this.sprites.get("room-" + roomId + ".webp");
    this.state.lastEvent = "room";
    this.emitState();
  };

  PokbiEngine.prototype.setSurface = function (surfaceId) {
    if (SURFACES.indexOf(surfaceId) === -1) return;
    this.state.surface = surfaceId;
    this.state.lastEvent = "surface";
    this.emitState();
  };

  PokbiEngine.prototype.toggleSound = function () {
    this.state.soundOn = !this.state.soundOn;
    this.audio.enabled = this.state.soundOn;
    if (this.state.soundOn) {
      this.audio.playTone(659.25, 0.1, "sine", 0.06, 0);
    }
    this.state.lastEvent = "sound";
    this.emitState();
    return this.state.soundOn;
  };

  PokbiEngine.prototype.handleCanvasTap = function (clientX, clientY) {
    var rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var x = ((clientX - rect.left) / rect.width) * this.canvas.width;
    var y = ((clientY - rect.top) / rect.height) * this.canvas.height;

    for (var i = 0; i < this.hitZones.length; i++) {
      var z = this.hitZones[i];
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) {
        if (z.action === "feed") return this.feedAction();
        if (z.action === "pet") return this.petAction();
        if (z.action === "walk") return this.walkAction();
      }
    }

    if (!this.state.hatched) {
      return this.tapEgg();
    }
    return this.petAction();
  };

  PokbiEngine.prototype.emitState = function () {
    this.onStateChange(Object.assign({}, this.state, {
      stageKey: this.getStageKey(),
      walkTimerText: this.formatWalkTimer(),
    }));
    this.render();
  };

  PokbiEngine.prototype.startLoop = function () {
    var self = this;
    this.lastFrame = performance.now();
    function tick(now) {
      var dt = Math.min(0.05, Math.max(0.001, (now - self.lastFrame) / 1000));
      self.lastFrame = now;
      self.update(dt, now);
      self.render();
      self.rafId = global.requestAnimationFrame(tick);
    }
    this.rafId = global.requestAnimationFrame(tick);
  };

  PokbiEngine.prototype.update = function (dt, now) {
    this.bobPhase += dt * 3.1;
    if (this.eggShake > 0) {
      this.eggShake = Math.max(0, this.eggShake - dt * 3.4);
    }
    if (this.state.pose === "happy" && now > this.state.poseUntil) {
      this.state.pose = this.state.surface === "standby" ? "sleep" : "idle";
    }
    if (this.state.walking) {
      this.clockAccum += dt;
      if (this.clockAccum >= 1) {
        var whole = Math.floor(this.clockAccum);
        this.clockAccum -= whole;
        this.state.walkSec = Math.max(0, this.state.walkSec - whole);
        this.onStateChange(Object.assign({}, this.state, {
          stageKey: this.getStageKey(),
          walkTimerText: this.formatWalkTimer(),
          tickOnly: true,
        }));
      }
    }
    for (var i = this.particles.length - 1; i >= 0; i--) {
      var p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
    for (var j = this.ripples.length - 1; j >= 0; j--) {
      var r = this.ripples[j];
      r.r += 165 * dt;
      r.alpha -= 1.05 * dt;
      if (r.alpha <= 0 || r.r >= r.maxR) this.ripples.splice(j, 1);
    }
  };

  PokbiEngine.prototype.getPetName = function () {
    var names = this.labels.speciesNames || {};
    return names[this.state.species] || this.state.species;
  };

  PokbiEngine.prototype.getStageLabel = function () {
    var stages = this.labels.stageNames || {};
    var key = this.getStageKey();
    return stages[key] || key.toUpperCase();
  };

  PokbiEngine.prototype.drawPetOrEgg = function (ctx, cx, cy, size, forceSleep) {
    if (!this.state.hatched) {
      var eggIdx = clamp(this.state.eggTaps + 1, 1, 3);
      var eggImg = this.sprites.get("egg-" + eggIdx + ".webp");
      var shakeX = this.eggShake > 0 ? Math.sin(this.eggShake * 28) * 8 * this.eggShake : 0;
      var pulse = 1 + Math.sin(this.bobPhase * 1.15) * 0.032;
      ctx.save();
      ctx.translate(cx + shakeX, cy);
      ctx.scale(pulse, 2 - pulse);
      if (eggImg) {
        ctx.drawImage(eggImg, -size / 2, -size / 2, size, size);
      } else {
        ctx.fillStyle = "#FFFDF8";
        ctx.strokeStyle = "#46338A";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.34, size * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    var pose = forceSleep ? "sleep" : this.state.pose === "happy" ? "happy" : "idle";
    var petImg = this.sprites.get("pet-" + this.state.species + "-" + pose + ".webp") ||
      this.sprites.get("pet-" + this.state.species + "-idle.webp");
    var bobY = forceSleep ? Math.sin(this.bobPhase * 0.7) * 2.5 : Math.sin(this.bobPhase) * 5.5;
    var hopScale = this.state.pose === "happy" ? 1.05 : 1.0;

    ctx.save();
    ctx.translate(cx, cy + bobY);
    ctx.scale(hopScale, hopScale);
    if (petImg) {
      ctx.drawImage(petImg, -size / 2, -size / 2, size, size);
    } else {
      ctx.fillStyle = "#FFF8EE";
      ctx.strokeStyle = "#221A3E";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    if (this.state.hat !== "none") {
      var hatImg = this.sprites.get("hat-" + this.state.hat + ".webp");
      if (hatImg) {
        var hatSize = size * 0.46;
        var hatOffsetY = this.state.hat === "sunglasses" ? -size * 0.06 : -size * 0.43;
        ctx.drawImage(hatImg, -hatSize / 2, hatOffsetY - hatSize * 0.25, hatSize, hatSize);
      }
    }
    ctx.restore();
  };

  PokbiEngine.prototype.drawPips = function (ctx, x, y, pct, fillCol, emptyCol, pipW, pipH, gap) {
    var filled = Math.max(1, Math.round((pct / 100) * 6));
    for (var i = 0; i < 6; i++) {
      ctx.fillStyle = i < filled ? fillCol : emptyCol;
      roundRectPath(ctx, x + i * (pipW + gap), y, pipW, pipH, 2.5);
      ctx.fill();
    }
  };

  PokbiEngine.prototype.drawHeart = function (ctx, x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.6, -s * 0.35, -s * 0.95, s * 0.35, 0, s * 0.95);
    ctx.bezierCurveTo(s * 0.95, s * 0.35, s * 0.6, -s * 0.35, 0, s * 0.3);
    ctx.fill();
    ctx.restore();
  };

  PokbiEngine.prototype.drawParticlesAndRipples = function (ctx) {
    for (var j = 0; j < this.ripples.length; j++) {
      var r = this.ripples[j];
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = clamp(r.alpha, 0, 1);
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (var i = 0; i < this.particles.length; i++) {
      var p = this.particles[i];
      var alpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.kind === "heart") {
        this.drawHeart(ctx, p.x, p.y, p.size, "#D1345B");
      } else if (p.kind === "snack") {
        ctx.fillStyle = "#D48A1D";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.52, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "gift") {
        ctx.fillStyle = "#1F6B57";
        roundRectPath(ctx, p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size, 3);
        ctx.fill();
      } else {
        ctx.fillStyle = "#46338A";
        ctx.fillRect(p.x - p.size * 0.35, p.y - p.size * 0.35, p.size * 0.7, p.size * 0.7);
      }
      ctx.restore();
    }
  };

  PokbiEngine.prototype.renderShellSurface = function (ctx, w, h) {
    // Mint LCD base
    ctx.fillStyle = "#E2F3EC";
    ctx.fillRect(0, 0, w, h);

    // Room background subtle blend
    var roomImg = this.sprites.get("room-" + this.state.room + ".webp");
    if (roomImg) {
      ctx.save();
      ctx.globalAlpha = this.state.room === "starlight-camp" ? 0.88 : 0.92;
      ctx.drawImage(roomImg, 0, 0, w, h);
      ctx.restore();
    } else {
      ctx.strokeStyle = "rgba(19, 54, 44, 0.14)";
      ctx.lineWidth = 2;
      ctx.strokeRect(56, 86, w - 112, h - 148);
    }

    // Subtle LCD dot grid
    ctx.save();
    ctx.fillStyle = "rgba(19, 54, 44, 0.035)";
    for (var gx = 12; gx < w; gx += 16) {
      for (var gy = 12; gy < h; gy += 16) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }
    ctx.restore();

    var isDarkRoom = this.state.room === "starlight-camp";
    var hudInk = isDarkRoom ? "#EAF7F1" : "#13362C";

    // Top LCD HUD strip
    ctx.save();
    roundRectPath(ctx, 18, 16, w - 36, 54, 14);
    ctx.fillStyle = isDarkRoom ? "rgba(11, 18, 16, 0.64)" : "rgba(255, 255, 255, 0.78)";
    ctx.fill();
    ctx.strokeStyle = isDarkRoom ? "rgba(120, 227, 190, 0.25)" : "rgba(70, 51, 138, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = hudInk;
    ctx.font = "700 18px 'Instrument Sans', sans-serif";
    ctx.textBaseline = "middle";
    var titleText = this.state.hatched
      ? this.getPetName()
      : (this.labels.eggTitle || "Mystery Egg");
    ctx.fillText(titleText, 34, 43);

    var stageLabel = this.getStageLabel();
    var titleW = ctx.measureText(titleText).width;
    roundRectPath(ctx, 44 + titleW, 29, 74, 26, 13);
    ctx.fillStyle = isDarkRoom ? "rgba(120, 227, 190, 0.18)" : "#ECE8F8";
    ctx.fill();
    ctx.fillStyle = isDarkRoom ? "#78E3BE" : "#46338A";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(stageLabel, 44 + titleW + 37, 43);
    ctx.textAlign = "left";

    // Right pips (FULL & MOOD)
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = hudInk;
    ctx.fillText(this.labels.hudFull || "FULL", w - 186, 33);
    this.drawPips(
      ctx,
      w - 134,
      27,
      this.state.fullness,
      isDarkRoom ? "#78E3BE" : "#46338A",
      isDarkRoom ? "rgba(255,255,255,0.16)" : "rgba(70,51,138,0.16)",
      14,
      10,
      4
    );
    ctx.fillText(this.labels.hudMood || "MOOD", w - 186, 53);
    this.drawPips(
      ctx,
      w - 134,
      47,
      this.state.mood,
      "#D1345B",
      isDarkRoom ? "rgba(255,255,255,0.16)" : "rgba(209,52,91,0.18)",
      14,
      10,
      4
    );
    ctx.restore();

    // Dashed aura circle behind pet/egg
    ctx.save();
    ctx.strokeStyle = isDarkRoom ? "rgba(120, 227, 190, 0.35)" : "rgba(70, 51, 138, 0.25)";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.arc(w / 2, 265, 102, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Ground shadow
    ctx.save();
    ctx.fillStyle = "rgba(19, 54, 44, 0.14)";
    ctx.beginPath();
    ctx.ellipse(w / 2, 344, 68, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Pet or Egg sprite
    this.drawPetOrEgg(ctx, w / 2, 256, 186, false);

    // Bottom prompt capsule
    var hintMsg;
    if (!this.state.hatched) {
      hintMsg = (this.labels.canvasTapEgg || "Tap egg to hatch ({n}/3)")
        .replace("{n}", String(this.state.eggTaps));
    } else if (this.state.giftReady) {
      hintMsg = this.labels.canvasGiftReady || "8h walk return gift +45 hearts!";
    } else if (this.state.walking) {
      hintMsg = (this.labels.canvasWalking || "On 8h walk · {t}")
        .replace("{t}", this.formatWalkTimer());
    } else {
      hintMsg = this.labels.canvasRubHint || "Tap or rub mint LCD for 28Hz purr";
    }

    ctx.save();
    ctx.font = "600 14px 'Instrument Sans', sans-serif";
    var pillW = clamp(ctx.measureText(hintMsg).width + 44, 240, w - 48);
    var pillX = (w - pillW) / 2;
    roundRectPath(ctx, pillX, h - 56, pillW, 38, 19);
    ctx.fillStyle = isDarkRoom ? "rgba(11, 18, 16, 0.84)" : "rgba(255, 255, 255, 0.90)";
    ctx.fill();
    ctx.strokeStyle = isDarkRoom ? "rgba(120, 227, 190, 0.35)" : "rgba(70, 51, 138, 0.18)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = isDarkRoom ? "#78E3BE" : "#221A3E";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(hintMsg, w / 2, h - 37);
    ctx.restore();
  };

  PokbiEngine.prototype.renderIslandSurface = function (ctx, w, h) {
    // Deep iPhone Lock Screen obsidian violet backdrop
    var grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#120D24");
    grad.addColorStop(1, "#1D1638");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle status bar
    ctx.fillStyle = "#F5F2FF";
    ctx.font = "600 13px 'JetBrains Mono', monospace";
    ctx.textBaseline = "middle";
    ctx.fillText("9:41", 28, 26);
    ctx.fillStyle = "#78E3BE";
    ctx.textAlign = "right";
    ctx.fillText(this.labels.surfaceIslandTag || "DYNAMIC ISLAND · LIVE", w - 28, 26);
    ctx.textAlign = "left";

    // 1. Dynamic Island Expanded Pill
    var exX = 48;
    var exY = 52;
    var exW = w - 96;
    var exH = 166;
    ctx.save();
    roundRectPath(ctx, exX, exY, exW, exH, 36);
    ctx.fillStyle = "#050508";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Pet badge inside Island
    roundRectPath(ctx, exX + 20, exY + 20, 74, 74, 18);
    ctx.fillStyle = "#E2F3EC";
    ctx.fill();
    this.drawPetOrEgg(ctx, exX + 57, exY + 58, 66, false);

    // Name + LV + Timer
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 18px 'Instrument Sans', sans-serif";
    var nameStr = this.state.hatched ? this.getPetName() : (this.labels.eggTitle || "Mystery Egg");
    ctx.fillText(nameStr, exX + 110, exY + 38);

    var lvText = "LV.0" + this.state.level;
    roundRectPath(ctx, exX + 110 + ctx.measureText(nameStr).width + 10, exY + 26, 56, 22, 11);
    ctx.fillStyle = "rgba(120, 227, 190, 0.18)";
    ctx.fill();
    ctx.fillStyle = "#78E3BE";
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillText(lvText, exX + 110 + ctx.measureText(nameStr).width + 20, exY + 37);

    ctx.textAlign = "right";
    ctx.fillStyle = "#78E3BE";
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText(this.formatClockShort(), exX + exW - 24, exY + 38);
    ctx.textAlign = "left";

    // Pips inside Island
    ctx.fillStyle = "#A9A3C4";
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillText(this.labels.hudFull || "FULL", exX + 110, exY + 63);
    this.drawPips(ctx, exX + 162, exY + 57, this.state.fullness, "#78E3BE", "rgba(255,255,255,0.14)", 16, 10, 4);
    ctx.fillText(this.labels.hudMood || "MOOD", exX + 110, exY + 84);
    this.drawPips(ctx, exX + 162, exY + 78, this.state.mood, "#F26B8A", "rgba(255,255,255,0.14)", 16, 10, 4);

    // Interactive Feed & Pet buttons inside Expanded Island
    var btnY = exY + 110;
    var btnW = (exW - 56) / 2;
    var feedBtn = { x: exX + 20, y: btnY, w: btnW, h: 38, action: "feed" };
    var petBtn = { x: exX + 36 + btnW, y: btnY, w: btnW, h: 38, action: "pet" };
    this.hitZones.push(feedBtn, petBtn);

    roundRectPath(ctx, feedBtn.x, feedBtn.y, feedBtn.w, feedBtn.h, 19);
    ctx.fillStyle = "#46338A";
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 14px 'Instrument Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(this.labels.btnFeed || "Feed", feedBtn.x + feedBtn.w / 2, feedBtn.y + 19);

    roundRectPath(ctx, petBtn.x, petBtn.y, petBtn.w, petBtn.h, 19);
    ctx.fillStyle = "#D1345B";
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(this.labels.btnPet || "Pet", petBtn.x + petBtn.w / 2, petBtn.y + 19);
    ctx.textAlign = "left";
    ctx.restore();

    // 2. Dynamic Island Compact Pill
    var cpW = 240;
    var cpX = (w - cpW) / 2;
    var cpY = 238;
    ctx.save();
    roundRectPath(ctx, cpX, cpY, cpW, 44, 22);
    ctx.fillStyle = "#050508";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    this.drawPetOrEgg(ctx, cpX + 30, cpY + 22, 30, false);
    ctx.fillStyle = "#78E3BE";
    ctx.beginPath();
    ctx.arc(cpX + cpW - 72, cpY + 22, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "700 13px 'JetBrains Mono', monospace";
    ctx.fillText(this.formatClockShort(), cpX + cpW - 60, cpY + 23);
    ctx.restore();

    // 3. Lock Screen Live Activity Banner
    ctx.fillStyle = "#78E3BE";
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillText(this.labels.lockScreenHeading || "LOCK SCREEN LIVE ACTIVITY", 52, 314);

    var lsX = 48;
    var lsY = 330;
    var lsW = w - 96;
    var lsH = 114;
    ctx.save();
    roundRectPath(ctx, lsX, lsY, lsW, lsH, 24);
    ctx.fillStyle = "#ECE8F8";
    ctx.fill();
    roundRectPath(ctx, lsX + 18, lsY + 18, 76, 76, 18);
    ctx.fillStyle = "#E2F3EC";
    ctx.fill();
    this.drawPetOrEgg(ctx, lsX + 56, lsY + 56, 68, false);

    ctx.fillStyle = "#221A3E";
    ctx.font = "700 17px 'Instrument Sans', sans-serif";
    ctx.fillText(nameStr + " · " + lvText, lsX + 110, lsY + 38);
    this.drawPips(ctx, lsX + 110, lsY + 54, this.state.fullness, "#46338A", "rgba(70,51,138,0.18)", 12, 8, 3);
    this.drawPips(ctx, lsX + 214, lsY + 54, this.state.mood, "#D1345B", "rgba(209,52,91,0.18)", 12, 8, 3);
    ctx.fillStyle = "#1F6B57";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.fillText(this.state.walking ? (this.labels.walkActiveBadge || "WALK") + " " + this.formatClockShort() : (this.labels.cozyBadge || "COZY"), lsX + 110, lsY + 84);

    var lsFeed = { x: lsX + lsW - 126, y: lsY + 18, w: 108, h: 34, action: "feed" };
    var lsPet = { x: lsX + lsW - 126, y: lsY + 60, w: 108, h: 34, action: "pet" };
    this.hitZones.push(lsFeed, lsPet);

    roundRectPath(ctx, lsFeed.x, lsFeed.y, lsFeed.w, lsFeed.h, 17);
    ctx.fillStyle = "#46338A";
    ctx.fill();
    roundRectPath(ctx, lsPet.x, lsPet.y, lsPet.w, lsPet.h, 17);
    ctx.fillStyle = "#D1345B";
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 13px 'Instrument Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(this.labels.btnFeed || "Feed", lsFeed.x + lsFeed.w / 2, lsFeed.y + 17);
    ctx.fillText(this.labels.btnPet || "Pet", lsPet.x + lsPet.w / 2, lsPet.y + 17);
    ctx.textAlign = "left";
    ctx.restore();
  };

  PokbiEngine.prototype.renderStandBySurface = function (ctx, w, h) {
    // Pitch dark nightstand charging dock
    ctx.fillStyle = "#060B09";
    ctx.fillRect(0, 0, w, h);

    // Subtle mint phosphor halo
    var halo = ctx.createRadialGradient(w * 0.5, h * 0.52, 24, w * 0.5, h * 0.52, 310);
    halo.addColorStop(0, "rgba(120, 227, 190, 0.14)");
    halo.addColorStop(1, "rgba(6, 11, 9, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#78E3BE";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.labels.standbyHeading || "STANDBY NIGHTSTAND · MINT PHOSPHOR", w / 2, 42);
    ctx.textAlign = "left";

    // Landscape StandBy Frame
    var bx = 42;
    var by = 78;
    var bw = w - 84;
    var bh = h - 134;
    ctx.save();
    roundRectPath(ctx, bx, by, bw, bh, 34);
    ctx.fillStyle = "#0B1512";
    ctx.fill();
    ctx.strokeStyle = "rgba(120, 227, 190, 0.32)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Left pet room window
    roundRectPath(ctx, bx + 28, by + 32, 224, bh - 64, 24);
    ctx.fillStyle = "#0E1D18";
    ctx.fill();
    ctx.strokeStyle = "rgba(120, 227, 190, 0.24)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    this.drawPetOrEgg(ctx, bx + 140, by + bh / 2, 168, this.state.hatched && this.state.pose !== "happy");

    // Right phosphor clock & gauges
    var rx = bx + 280;
    ctx.fillStyle = "#78E3BE";
    ctx.beginPath();
    ctx.arc(rx + 6, by + 56, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.fillText(this.labels.standbyRoomTag || "STANDBY ROOM", rx + 18, by + 57);

    ctx.fillStyle = "#9AF2D3";
    ctx.font = "700 72px 'JetBrains Mono', monospace";
    ctx.fillText(this.formatClockShort(), rx, by + 138);

    ctx.fillStyle = "#D0F7E9";
    ctx.font = "700 18px 'Instrument Sans', sans-serif";
    var pName = this.state.hatched ? this.getPetName() : (this.labels.eggTitle || "Mystery Egg");
    ctx.fillText(pName + " · LV.0" + this.state.level, rx, by + 206);

    this.drawPips(ctx, rx, by + 236, this.state.fullness, "#78E3BE", "rgba(120,227,190,0.16)", 18, 12, 5);

    var badgeText = this.state.walking ? (this.labels.walkActiveBadge || "WALK") : (this.labels.cozyBadge || "COZY");
    roundRectPath(ctx, rx + 146, by + 229, 76, 26, 13);
    ctx.fillStyle = "#78E3BE";
    ctx.fill();
    ctx.fillStyle = "#061510";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(badgeText, rx + 184, by + 242);
    ctx.textAlign = "left";
    ctx.restore();
  };

  PokbiEngine.prototype.renderWidgetSurface = function (ctx, w, h) {
    // Soft pastel iOS Home Screen wallpaper
    var grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#DFD9F4");
    grad.addColorStop(0.55, "#ECE8F8");
    grad.addColorStop(1, "#D9EFE6");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#46338A";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.labels.widgetHeading || "HOME SCREEN · SMALL & MEDIUM WIDGETS", w / 2, 34);
    ctx.textAlign = "left";

    var nameStr = this.state.hatched ? this.getPetName() : (this.labels.eggTitle || "Mystery Egg");

    // 1. Small Widget (left)
    var sx = 36;
    var sy = 76;
    var ss = 200;
    ctx.save();
    roundRectPath(ctx, sx, sy, ss, ss, 30);
    ctx.fillStyle = "#FAF8FF";
    ctx.fill();
    ctx.strokeStyle = "rgba(70, 51, 138, 0.16)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    roundRectPath(ctx, sx + 14, sy + 14, ss - 28, 128, 20);
    ctx.fillStyle = "#E2F3EC";
    ctx.fill();
    this.drawPetOrEgg(ctx, sx + ss / 2, sy + 78, 108, false);

    ctx.fillStyle = "#221A3E";
    ctx.font = "700 14px 'Instrument Sans', sans-serif";
    ctx.fillText(nameStr, sx + 18, sy + 166);
    this.drawHeart(ctx, sx + ss - 28, sy + 158, 11, "#D1345B");
    ctx.restore();

    // 2. Medium Interactive Widget (right)
    var mx = 258;
    var my = 76;
    var mw = 346;
    var mh = 200;
    ctx.save();
    roundRectPath(ctx, mx, my, mw, mh, 30);
    ctx.fillStyle = "#FAF8FF";
    ctx.fill();
    ctx.strokeStyle = "rgba(70, 51, 138, 0.16)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    roundRectPath(ctx, mx + 16, my + 16, 134, mh - 32, 22);
    ctx.fillStyle = "#E2F3EC";
    ctx.fill();
    this.drawPetOrEgg(ctx, mx + 83, my + mh / 2, 114, false);

    ctx.fillStyle = "#221A3E";
    ctx.font = "700 17px 'Instrument Sans', sans-serif";
    ctx.fillText(nameStr, mx + 166, my + 42);
    ctx.fillStyle = "#46338A";
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillText("LV.0" + this.state.level + " · " + this.getStageLabel(), mx + 166, my + 64);

    this.drawPips(ctx, mx + 166, my + 84, this.state.fullness, "#46338A", "rgba(70,51,138,0.16)", 20, 9, 4);
    this.drawPips(ctx, mx + 166, my + 104, this.state.mood, "#D1345B", "rgba(209,52,91,0.16)", 20, 9, 4);

    var wFeed = { x: mx + 166, y: my + 134, w: 76, h: 38, action: "feed" };
    var wPet = { x: mx + 250, y: my + 134, w: 76, h: 38, action: "pet" };
    this.hitZones.push(wFeed, wPet);

    roundRectPath(ctx, wFeed.x, wFeed.y, wFeed.w, wFeed.h, 19);
    ctx.fillStyle = "#46338A";
    ctx.fill();
    roundRectPath(ctx, wPet.x, wPet.y, wPet.w, wPet.h, 19);
    ctx.fillStyle = "#D1345B";
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 13px 'Instrument Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(this.labels.btnFeed || "Feed", wFeed.x + wFeed.w / 2, wFeed.y + 19);
    ctx.fillText(this.labels.btnPet || "Pet", wPet.x + wPet.w / 2, wPet.y + 19);
    ctx.textAlign = "left";
    ctx.restore();

    // Decorative app icon dock at bottom for authentic Home Screen context
    var dockY = 330;
    var dockW = 360;
    var dockX = (w - dockW) / 2;
    ctx.save();
    roundRectPath(ctx, dockX, dockY, dockW, 84, 28);
    ctx.fillStyle = "rgba(255, 255, 255, 0.52)";
    ctx.fill();
    var iconColors = ["#E2F3EC", "#D8D1EE", "#F6D5DF", "#D9E8F6"];
    for (var k = 0; k < 4; k++) {
      roundRectPath(ctx, dockX + 26 + k * 82, dockY + 14, 56, 56, 15);
      ctx.fillStyle = iconColors[k];
      ctx.fill();
    }
    this.drawPetOrEgg(ctx, dockX + 54, dockY + 42, 42, false);
    ctx.restore();
  };

  PokbiEngine.prototype.render = function () {
    var ctx = this.ctx;
    var w = this.canvas.width;
    var h = this.canvas.height;
    this.hitZones = [];
    ctx.clearRect(0, 0, w, h);

    if (this.state.surface === "island") {
      this.renderIslandSurface(ctx, w, h);
    } else if (this.state.surface === "standby") {
      this.renderStandBySurface(ctx, w, h);
    } else if (this.state.surface === "widget") {
      this.renderWidgetSurface(ctx, w, h);
    } else {
      this.renderShellSurface(ctx, w, h);
    }

    this.drawParticlesAndRipples(ctx);
  };

  /* 9:16 Shareable Pet Card PNG Local Export (720x1280, 0B uploaded) */
  PokbiEngine.prototype.exportCardPng = function (callback) {
    var card = document.createElement("canvas");
    card.width = 720;
    card.height = 1280;
    var c = card.getContext("2d");

    // Lavender ceramic card background
    var bg = c.createLinearGradient(0, 0, 0, 1280);
    bg.addColorStop(0, "#ECE8F8");
    bg.addColorStop(1, "#DED6F4");
    c.fillStyle = bg;
    c.fillRect(0, 0, 720, 1280);

    // Molded shell frame
    roundRectPath(c, 44, 56, 632, 1168, 48);
    c.fillStyle = "#FAF8FF";
    c.fill();
    c.strokeStyle = "#D8D1EE";
    c.lineWidth = 8;
    c.stroke();

    // Top badge row
    c.fillStyle = "#46338A";
    c.font = "700 28px 'Instrument Sans', sans-serif";
    c.textBaseline = "middle";
    c.fillText("Pokbi", 88, 124);

    roundRectPath(c, 462, 100, 170, 48, 24);
    c.fillStyle = "#13362C";
    c.fill();
    c.fillStyle = "#78E3BE";
    c.font = "700 20px 'JetBrains Mono', monospace";
    c.textAlign = "center";
    c.fillText("LV.0" + this.state.level + " · " + this.getStageLabel(), 547, 124);
    c.textAlign = "left";

    // Mint LCD screen window
    roundRectPath(c, 84, 184, 552, 540, 34);
    c.fillStyle = "#E2F3EC";
    c.fill();
    c.save();
    roundRectPath(c, 84, 184, 552, 540, 34);
    c.clip();
    var roomImg = this.sprites.get("room-" + this.state.room + ".webp");
    if (roomImg) {
      c.drawImage(roomImg, 84, 184, 552, 540);
    }
    this.drawPetOrEgg(c, 360, 476, 290, false);
    c.restore();
    roundRectPath(c, 84, 184, 552, 540, 34);
    c.strokeStyle = "#D8D1EE";
    c.lineWidth = 6;
    c.stroke();

    // Pet identity block
    var petTitle = this.state.hatched ? this.getPetName() : (this.labels.eggTitle || "Mystery Egg");
    c.fillStyle = "#221A3E";
    c.font = "700 44px 'Instrument Sans', sans-serif";
    c.textAlign = "center";
    c.fillText(petTitle, 360, 796);

    c.fillStyle = "#584D7A";
    c.font = "600 22px 'JetBrains Mono', monospace";
    var statusSub = this.state.walking
      ? (this.labels.walkActiveBadge || "WALK") + " · " + this.formatWalkTimer()
      : (this.labels.cardSubtitle || "DYNAMIC ISLAND · STANDBY · HAPTICS");
    c.fillText(statusSub, 360, 844);
    c.textAlign = "left";

    // Stats card
    roundRectPath(c, 84, 898, 552, 180, 26);
    c.fillStyle = "#ECE8F8";
    c.fill();

    c.fillStyle = "#46338A";
    c.font = "700 20px 'JetBrains Mono', monospace";
    c.fillText((this.labels.hudFull || "FULL") + " " + this.state.fullness + "%", 120, 956);
    this.drawPips(c, 340, 944, this.state.fullness, "#46338A", "rgba(70,51,138,0.18)", 34, 22, 8);

    c.fillStyle = "#D1345B";
    c.fillText((this.labels.hudMood || "MOOD") + " " + this.state.mood + "%", 120, 1020);
    this.drawPips(c, 340, 1008, this.state.mood, "#D1345B", "rgba(209,52,91,0.18)", 34, 22, 8);

    // Footer stamp
    c.fillStyle = "#46338A";
    c.font = "700 20px 'JetBrains Mono', monospace";
    c.textAlign = "center";
    c.fillText("devluce-studio.web.app/pokbi/", 360, 1154);

    if (typeof card.toBlob === "function") {
      card.toBlob(function (blob) {
        if (!blob) {
          callback(null);
          return;
        }
        callback(blob);
      }, "image/png");
    } else {
      callback(null);
    }
  };

  global.PokbiEngine = PokbiEngine;
  global.POKBI_SPECIES = SPECIES;
  global.POKBI_HATS = HATS;
  global.POKBI_ROOMS = ROOMS;
})(window);
