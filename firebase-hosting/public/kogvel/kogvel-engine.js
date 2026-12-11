/* Kogvel — 30-Second HTML5 Canvas Clockwork Gear-Mesh Engine
 * 100% client-side, 0 bytes uploaded, zero external assets, zero-XSS.
 * Exact N=12 orthogonal bipartite parity meshing: theta = (-1)^p * phi + p * (PI / 12)
 */
(function (global) {
  "use strict";

  var COLS = 5;
  var ROWS = 4;
  var TEETH = 12;
  var AXLE_COL = 2;
  var AXLE_ROW = 1;
  var BASE_RPM = 60;
  var RUN_DURATION = 30.0;

  var LOGICAL_W = 540;
  var LOGICAL_H = 684;

  // Battlefield & Board geometry (logical px)
  var ARENA_TOP = 10;
  var ARENA_H = 232;
  var WALL_Y = 206;
  var WALL_H = 38;

  var BOARD_X = 30;
  var BOARD_Y = 264;
  var BOARD_W = 480;
  var BOARD_H = 404;
  var CELL_PITCH = 92; // center-to-center distance = 2 * pitchRadius (46px)
  var GRID_OX = BOARD_X + (BOARD_W - (COLS - 1) * CELL_PITCH) / 2;
  var GRID_OY = BOARD_Y + (BOARD_H - (ROWS - 1) * CELL_PITCH) / 2;

  var GEAR_DEFS = {
    axle: {
      id: "axle",
      isAxle: true,
      isTurret: false,
      isSupport: false,
      rim: "#E0A93E",
      rimDark: "#8B5E16",
      rimHi: "#F8D98A",
      core: "#102845",
      glow: "#38E8FF",
      rpmMult: 1.0,
    },
    bolt: {
      id: "bolt",
      isTurret: true,
      rim: "#E0A93E",
      rimDark: "#8A5E14",
      rimHi: "#F6D482",
      core: "#172E52",
      glow: "#F8D98A",
      fireCooldown: 0.72,
      damage: 16,
      projSpeed: 430,
      projColor: "#F6D482",
      rpmMult: 1.0,
    },
    cannon: {
      id: "cannon",
      isTurret: true,
      rim: "#D97A42",
      rimDark: "#7D3C19",
      rimHi: "#F3AA7A",
      core: "#261B1A",
      glow: "#FF9B5E",
      fireCooldown: 1.48,
      damage: 34,
      splash: 54,
      projSpeed: 310,
      projColor: "#FF964F",
      rpmMult: 0.9, // heavy turret downstream load -10%
    },
    frost: {
      id: "frost",
      isTurret: true,
      rim: "#7FB8DC",
      rimDark: "#396280",
      rimHi: "#BFE8FF",
      core: "#0E2840",
      glow: "#7CD8FF",
      fireCooldown: 0.96,
      damage: 13,
      slowFactor: 0.52,
      slowDuration: 2.3,
      projSpeed: 380,
      projColor: "#7CD8FF",
      rpmMult: 1.0,
    },
    coil: {
      id: "coil",
      isTurret: true,
      rim: "#42C8E8",
      rimDark: "#195E7A",
      rimHi: "#9DF3FF",
      core: "#0B243A",
      glow: "#38E8FF",
      fireCooldown: 1.12,
      damage: 19,
      chainCount: 3,
      projSpeed: 540,
      projColor: "#38E8FF",
      rpmMult: 1.0,
    },
    overdrive: {
      id: "overdrive",
      isTurret: false,
      isSupport: true,
      rim: "#8FA8C6",
      rimDark: "#3E5570",
      rimHi: "#D6EAFF",
      core: "#0D2440",
      glow: "#38E8FF",
      rpmMult: 1.5, // +50% downstream RPM (scales with merge level)
    },
  };

  function cellKey(c, r) {
    return c + "," + r;
  }

  function cellCenter(c, r) {
    return {
      x: GRID_OX + c * CELL_PITCH,
      y: GRID_OY + r * CELL_PITCH,
    };
  }

  function inBounds(c, r) {
    return c >= 0 && c < COLS && r >= 0 && r < ROWS;
  }

  function createEngine(canvas, callbacks) {
    var ctx = canvas.getContext("2d");
    var cb = callbacks || {};

    var state = {
      grid: [],
      edges: [],
      phase: 0,
      timeLeft: RUN_DURATION,
      elapsed: 0,
      started: false,
      finished: false,
      speedMult: 1,
      wallHp: 120,
      wallMaxHp: 120,
      totalRpm: BASE_RPM,
      peakRpm: BASE_RPM,
      poweredCount: 0,
      turretCount: 0,
      maxLevel: 1,
      botsDefeated: 0,
      totalDamage: 0,
      selectedTool: "bolt",
      removeMode: false,
      soundEnabled: false,
      hoverCell: null,
      dragState: null, // { type, fromCell, x, y }
      bots: [],
      projectiles: [],
      arcs: [],
      sparks: [],
      rings: [],
      wallRecoil: [0, 0, 0, 0, 0],
      spawnTimer: 0.4,
      spawnIndex: 0,
      lowMotion: false,
    };

    var rafId = 0;
    var lastTs = 0;
    var lastNotifyTs = 0;
    var audioCtx = null;

    try {
      state.lowMotion =
        global.matchMedia &&
        global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_) {
      state.lowMotion = false;
    }

    function playTick(freq, dur, gainVal) {
      if (!state.soundEnabled) return;
      try {
        var AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === "suspended") audioCtx.resume();
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(80, freq * 0.62),
          audioCtx.currentTime + dur
        );
        g.gain.setValueAtTime(gainVal, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + dur);
      } catch (_) {
        // Ignore audio errors silently
      }
    }

    function initGrid() {
      state.grid = [];
      for (var r = 0; r < ROWS; r++) {
        var row = [];
        for (var c = 0; c < COLS; c++) {
          row.push(null);
        }
        state.grid.push(row);
      }
      state.grid[AXLE_ROW][AXLE_COL] = {
        type: "axle",
        level: 1,
        powered: true,
        rpm: BASE_RPM,
        boosted: false,
        charge: 0,
        pulse: 0,
      };
    }

    function seedPreviewBots() {
      state.bots = [];
      var lanes = [0.22, 0.5, 0.78];
      for (var i = 0; i < lanes.length; i++) {
        state.bots.push({
          id: i + 1,
          kind: i === 1 ? "roller" : "beetle",
          x: 42 + lanes[i] * (LOGICAL_W - 84),
          y: 44 + i * 26,
          vx: (i % 2 === 0 ? 1 : -1) * 14,
          hp: i === 1 ? 42 : 28,
          maxHp: i === 1 ? 42 : 28,
          speed: i === 1 ? 18 : 24,
          radius: i === 1 ? 15 : 12,
          slowTimer: 0,
          hitFlash: 0,
          wobble: i * 1.9,
        });
      }
      state.spawnIndex = 3;
      state.spawnTimer = 0.9;
    }

    function recomputePowerGraph() {
      var r, c, g;
      for (r = 0; r < ROWS; r++) {
        for (c = 0; c < COLS; c++) {
          g = state.grid[r][c];
          if (g) {
            g.powered = false;
            g.rpm = 0;
            g.boosted = false;
          }
        }
      }

      var axle = state.grid[AXLE_ROW][AXLE_COL];
      axle.powered = true;
      axle.rpm = BASE_RPM * state.speedMult;

      var bestRpm = Object.create(null);
      var minDist = Object.create(null);
      var axleKey = cellKey(AXLE_COL, AXLE_ROW);
      bestRpm[axleKey] = axle.rpm;
      minDist[axleKey] = 0;

      var queue = [{ c: AXLE_COL, r: AXLE_ROW, rpm: axle.rpm, depth: 0 }];
      var edges = [];
      var edgeSeen = Object.create(null);
      var dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ];

      while (queue.length > 0) {
        var cur = queue.shift();
        var curGear = state.grid[cur.r][cur.c];
        var curDef = GEAR_DEFS[curGear.type];

        var mult = curDef.rpmMult || 1.0;
        if (curGear.type === "overdrive") {
          mult = 1.5 + (curGear.level - 1) * 0.25; // Lv1: 1.5x, Lv2: 1.75x, Lv3: 2.0x
        }

        var outRpm = Math.min(
          BASE_RPM * state.speedMult * 2.5,
          cur.rpm * mult
        );

        for (var i = 0; i < dirs.length; i++) {
          var nc = cur.c + dirs[i][0];
          var nr = cur.r + dirs[i][1];
          if (!inBounds(nc, nr)) continue;
          var nextGear = state.grid[nr][nc];
          if (!nextGear) continue;

          var ek =
            cur.c < nc || (cur.c === nc && cur.r < nr)
              ? cur.c + "," + cur.r + "-" + nc + "," + nr
              : nc + "," + nr + "-" + cur.c + "," + cur.r;
          if (!edgeSeen[ek]) {
            edgeSeen[ek] = true;
            edges.push({
              c1: cur.c,
              r1: cur.r,
              c2: nc,
              r2: nr,
              boosted: outRpm > BASE_RPM * state.speedMult + 1,
            });
          }

          if (GEAR_DEFS[nextGear.type].isAxle) continue;

          var nk = cellKey(nc, nr);
          var nextDepth = cur.depth + 1;
          var prevDist = minDist[nk];
          var prevBest = bestRpm[nk] || 0;
          if (
            (prevDist === undefined || nextDepth <= prevDist) &&
            outRpm > prevBest + 0.5 &&
            nextDepth < 14
          ) {
            minDist[nk] = nextDepth;
            bestRpm[nk] = outRpm;
            nextGear.powered = true;
            nextGear.rpm = outRpm;
            nextGear.boosted = outRpm > BASE_RPM * state.speedMult + 1;
            queue.push({ c: nc, r: nr, rpm: outRpm, depth: nextDepth });
          }
        }
      }

      var total = 0;
      var poweredCount = 0;
      var turretCount = 0;
      var maxLvl = 1;
      for (r = 0; r < ROWS; r++) {
        for (c = 0; c < COLS; c++) {
          g = state.grid[r][c];
          if (g && g.powered) {
            total += Math.round(g.rpm);
            if (!GEAR_DEFS[g.type].isAxle) {
              poweredCount++;
              if (g.level > maxLvl) maxLvl = g.level;
            }
            if (GEAR_DEFS[g.type].isTurret) {
              turretCount++;
            }
          }
        }
      }

      state.edges = edges;
      state.totalRpm = total;
      if (total > state.peakRpm) state.peakRpm = total;
      state.poweredCount = poweredCount;
      state.turretCount = turretCount;
      state.maxLevel = maxLvl;
    }

    function addRing(x, y, color, maxR) {
      state.rings.push({
        x: x,
        y: y,
        r: 10,
        maxR: maxR || 56,
        alpha: 0.95,
        color: color,
      });
    }

    function addSparks(x, y, color, count) {
      for (var i = 0; i < count; i++) {
        var ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
        var spd = 45 + Math.random() * 115;
        state.sparks.push({
          x: x,
          y: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0.35 + Math.random() * 0.25,
          maxLife: 0.6,
          color: color,
          size: 2 + Math.random() * 2.2,
        });
      }
    }

    function notify(force) {
      if (typeof cb.onStateChange !== "function") return;
      var now = performance.now();
      if (!force && now - lastNotifyTs < 90) return;
      lastNotifyTs = now;
      cb.onStateChange(getSnapshot());
    }

    function getSnapshot() {
      return {
        timeLeft: Math.max(0, state.timeLeft),
        started: state.started,
        finished: state.finished,
        speedMult: state.speedMult,
        totalRpm: state.totalRpm,
        peakRpm: state.peakRpm,
        poweredCount: state.poweredCount,
        turretCount: state.turretCount,
        maxLevel: state.maxLevel,
        botsDefeated: state.botsDefeated,
        totalDamage: Math.round(state.totalDamage),
        wallHp: Math.max(0, Math.round(state.wallHp)),
        wallMaxHp: state.wallMaxHp,
        selectedTool: state.selectedTool,
        removeMode: state.removeMode,
        soundEnabled: state.soundEnabled,
      };
    }

    function placeGear(c, r, type) {
      if (!inBounds(c, r)) return { ok: false, reason: "oob" };
      if (c === AXLE_COL && r === AXLE_ROW) return { ok: false, reason: "axle" };
      if (!GEAR_DEFS[type] || GEAR_DEFS[type].isAxle) return { ok: false, reason: "type" };

      if (state.finished) {
        resetRun(false);
      }

      var existing = state.grid[r][c];
      var pos = cellCenter(c, r);
      var action = "placed";

      if (existing) {
        if (existing.type === type && existing.level < 3) {
          existing.level += 1;
          existing.pulse = 1.0;
          action = "merged";
          addRing(pos.x, pos.y, "#38E8FF", 62);
          addSparks(pos.x, pos.y, "#F6D482", 14);
          playTick(680, 0.14, 0.08);
        } else if (existing.type !== type) {
          state.grid[r][c] = {
            type: type,
            level: 1,
            powered: false,
            rpm: 0,
            boosted: false,
            charge: 0.45,
            pulse: 1.0,
          };
          action = "replaced";
          addRing(pos.x, pos.y, GEAR_DEFS[type].glow, 52);
          addSparks(pos.x, pos.y, GEAR_DEFS[type].rimHi, 10);
          playTick(440, 0.09, 0.06);
        } else {
          existing.pulse = 1.0;
          action = "max";
          addRing(pos.x, pos.y, "#E0A93E", 48);
          playTick(520, 0.08, 0.05);
        }
      } else {
        state.grid[r][c] = {
          type: type,
          level: 1,
          powered: false,
          rpm: 0,
          boosted: false,
          charge: 0.55,
          pulse: 1.0,
        };
        addRing(pos.x, pos.y, GEAR_DEFS[type].glow, 52);
        addSparks(pos.x, pos.y, GEAR_DEFS[type].rimHi, 10);
        playTick(460, 0.09, 0.06);
      }

      if (!state.started) {
        state.started = true;
      }

      recomputePowerGraph();
      notify(true);
      if (typeof cb.onAction === "function") {
        cb.onAction(action, { col: c, row: r, type: type, snapshot: getSnapshot() });
      }
      return { ok: true, action: action };
    }

    function removeGear(c, r) {
      if (!inBounds(c, r)) return false;
      if (c === AXLE_COL && r === AXLE_ROW) return false;
      var existing = state.grid[r][c];
      if (!existing) return false;
      var pos = cellCenter(c, r);
      state.grid[r][c] = null;
      addSparks(pos.x, pos.y, "#94A3B8", 8);
      playTick(240, 0.08, 0.05);
      recomputePowerGraph();
      notify(true);
      if (typeof cb.onAction === "function") {
        cb.onAction("removed", { col: c, row: r, snapshot: getSnapshot() });
      }
      return true;
    }

    function moveOrMergeGear(fc, fr, tc, tr) {
      if (!inBounds(fc, fr) || !inBounds(tc, tr)) return false;
      if (fc === tc && fr === tr) return false;
      if (tc === AXLE_COL && tr === AXLE_ROW) return false;
      var src = state.grid[fr][fc];
      if (!src || GEAR_DEFS[src.type].isAxle) return false;

      var dst = state.grid[tr][tc];
      var pos = cellCenter(tc, tr);
      if (!dst) {
        state.grid[tr][tc] = src;
        state.grid[fr][fc] = null;
        src.pulse = 1.0;
        addRing(pos.x, pos.y, GEAR_DEFS[src.type].glow, 52);
        addSparks(pos.x, pos.y, GEAR_DEFS[src.type].rimHi, 10);
        playTick(470, 0.09, 0.06);
      } else if (dst.type === src.type && dst.level < 3) {
        dst.level = Math.min(3, dst.level + 1);
        dst.pulse = 1.0;
        state.grid[fr][fc] = null;
        addRing(pos.x, pos.y, "#38E8FF", 62);
        addSparks(pos.x, pos.y, "#F6D482", 14);
        playTick(700, 0.14, 0.08);
      } else {
        state.grid[tr][tc] = src;
        state.grid[fr][fc] = dst;
        src.pulse = 1.0;
        dst.pulse = 1.0;
        addRing(pos.x, pos.y, GEAR_DEFS[src.type].glow, 48);
        playTick(400, 0.09, 0.05);
      }

      if (!state.started) state.started = true;
      recomputePowerGraph();
      notify(true);
      return true;
    }

    function setSpeedMult(mult) {
      state.speedMult = mult === 2 ? 2 : 1;
      recomputePowerGraph();
      playTick(state.speedMult === 2 ? 620 : 380, 0.09, 0.06);
      notify(true);
    }

    function toggleSpeed() {
      setSpeedMult(state.speedMult === 1 ? 2 : 1);
      return state.speedMult;
    }

    function setSelectedTool(toolId) {
      if (!GEAR_DEFS[toolId] || GEAR_DEFS[toolId].isAxle) return;
      state.selectedTool = toolId;
      state.removeMode = false;
      notify(true);
    }

    function toggleRemoveMode() {
      state.removeMode = !state.removeMode;
      notify(true);
      return state.removeMode;
    }

    function toggleSound() {
      state.soundEnabled = !state.soundEnabled;
      if (state.soundEnabled) playTick(540, 0.08, 0.05);
      notify(true);
      return state.soundEnabled;
    }

    function loadSampleChain() {
      resetRun(false);
      state.grid[1][1] = { type: "bolt", level: 2, powered: false, rpm: 0, boosted: false, charge: 0.6, pulse: 1 };
      state.grid[1][3] = { type: "overdrive", level: 1, powered: false, rpm: 0, boosted: false, charge: 0, pulse: 1 };
      state.grid[1][4] = { type: "coil", level: 1, powered: false, rpm: 0, boosted: false, charge: 0.7, pulse: 1 };
      state.grid[2][3] = { type: "cannon", level: 1, powered: false, rpm: 0, boosted: false, charge: 0.5, pulse: 1 };
      state.grid[2][1] = { type: "frost", level: 1, powered: false, rpm: 0, boosted: false, charge: 0.6, pulse: 1 };
      state.started = true;
      recomputePowerGraph();
      var p = cellCenter(AXLE_COL, AXLE_ROW);
      addRing(p.x, p.y, "#38E8FF", 110);
      addSparks(p.x, p.y, "#F6D482", 18);
      playTick(640, 0.14, 0.08);
      notify(true);
    }

    function resetRun(keepStarted) {
      initGrid();
      state.timeLeft = RUN_DURATION;
      state.elapsed = 0;
      state.started = Boolean(keepStarted);
      state.finished = false;
      state.wallHp = state.wallMaxHp;
      state.peakRpm = BASE_RPM * state.speedMult;
      state.botsDefeated = 0;
      state.totalDamage = 0;
      state.projectiles = [];
      state.arcs = [];
      state.sparks = [];
      state.rings = [];
      state.wallRecoil = [0, 0, 0, 0, 0];
      seedPreviewBots();
      recomputePowerGraph();
      notify(true);
    }

    function spawnBot() {
      state.spawnIndex++;
      var isTank = state.spawnIndex % 6 === 0;
      var isRoller = !isTank && state.spawnIndex % 3 === 0;
      var laneX = 56 + Math.random() * (LOGICAL_W - 112);
      var waveScale = 1 + Math.min(0.65, state.elapsed / 42);
      var maxHp = isTank
        ? Math.round(74 * waveScale)
        : isRoller
          ? Math.round(42 * waveScale)
          : Math.round(24 * waveScale);

      state.bots.push({
        id: state.spawnIndex,
        kind: isTank ? "tank" : isRoller ? "roller" : "beetle",
        x: laneX,
        y: ARENA_TOP + 12,
        vx: (Math.random() - 0.5) * 18,
        hp: maxHp,
        maxHp: maxHp,
        speed: isTank ? 15 : isRoller ? 21 : 29,
        radius: isTank ? 19 : isRoller ? 14 : 11,
        slowTimer: 0,
        hitFlash: 0,
        wobble: Math.random() * Math.PI * 2,
      });
    }

    function damageBot(bot, dmg, slowSec) {
      bot.hp -= dmg;
      bot.hitFlash = 0.14;
      state.totalDamage += dmg;
      if (slowSec && slowSec > bot.slowTimer) {
        bot.slowTimer = slowSec;
      }
      if (bot.hp <= 0 && !bot.dead) {
        bot.dead = true;
        state.botsDefeated++;
        addSparks(bot.x, bot.y, bot.kind === "tank" ? "#38E8FF" : "#F6D482", bot.kind === "tank" ? 16 : 9);
        addRing(bot.x, bot.y, "#E0A93E", bot.kind === "tank" ? 44 : 26);
        playTick(bot.kind === "tank" ? 310 : 520, 0.08, 0.045);
        notify(false);
      }
    }

    function findTarget(originX) {
      var best = null;
      var bestScore = -1e9;
      for (var i = 0; i < state.bots.length; i++) {
        var b = state.bots[i];
        if (b.dead) continue;
        // Prefer bots closest to rampart wall, slight bias to same column
        var score = b.y * 2.2 - Math.abs(b.x - originX) * 0.28;
        if (score > bestScore) {
          bestScore = score;
          best = b;
        }
      }
      return best;
    }

    function fireTurret(col, gear) {
      var def = GEAR_DEFS[gear.type];
      var muzzleX = GRID_OX + col * CELL_PITCH;
      var muzzleY = WALL_Y + 8;
      var target = findTarget(muzzleX);
      if (!target) return;

      var dmgScale = 1 + (gear.level - 1) * 0.55;
      var dmg = def.damage * dmgScale;
      state.wallRecoil[col] = 1.0;

      if (gear.type === "coil") {
        // Instant electric-cyan chain lightning arc!
        var hitIds = Object.create(null);
        var pts = [{ x: muzzleX, y: muzzleY }];
        var cur = target;
        var chains = (def.chainCount || 3) + (gear.level - 1);
        for (var k = 0; k < chains && cur; k++) {
          hitIds[cur.id] = true;
          pts.push({ x: cur.x, y: cur.y });
          damageBot(cur, dmg * (k === 0 ? 1 : 0.72), 0);
          // Find nearest unhit bot within 130px
          var next = null;
          var bestDist = 140;
          for (var j = 0; j < state.bots.length; j++) {
            var cand = state.bots[j];
            if (cand.dead || hitIds[cand.id]) continue;
            var d = Math.hypot(cand.x - cur.x, cand.y - cur.y);
            if (d < bestDist) {
              bestDist = d;
              next = cand;
            }
          }
          cur = next;
        }
        state.arcs.push({ pts: pts, life: 0.18, maxLife: 0.18 });
        addSparks(muzzleX, muzzleY, "#38E8FF", 4);
      } else {
        var dx = target.x - muzzleX;
        var dy = target.y - muzzleY;
        var dist = Math.max(1, Math.hypot(dx, dy));
        var spd = def.projSpeed;
        state.projectiles.push({
          kind: gear.type,
          x: muzzleX,
          y: muzzleY,
          vx: (dx / dist) * spd,
          vy: (dy / dist) * spd,
          damage: dmg,
          splash: def.splash || 0,
          slowDuration: def.slowDuration || 0,
          color: def.projColor,
          radius: gear.type === "cannon" ? 6.5 : 4.2,
          life: 1.5,
        });
        addSparks(muzzleX, muzzleY, def.projColor, 3);
      }
    }

    function step(dt) {
      var simDt = dt * state.speedMult;

      // Advance base gear phase (60 RPM = 1 rev/sec = 2*PI rad/sec)
      var angularSpeed = (BASE_RPM / 60) * Math.PI * 2 * (state.lowMotion ? 0.35 : 1);
      state.phase += angularSpeed * simDt;

      // Decay visual pulses & recoil
      for (var c = 0; c < COLS; c++) {
        if (state.wallRecoil[c] > 0) {
          state.wallRecoil[c] = Math.max(0, state.wallRecoil[c] - dt * 6);
        }
      }
      for (var r = 0; r < ROWS; r++) {
        for (var col = 0; col < COLS; col++) {
          var g = state.grid[r][col];
          if (g && g.pulse > 0) {
            g.pulse = Math.max(0, g.pulse - dt * 3.2);
          }
        }
      }

      // Active run simulation
      if (state.started && !state.finished) {
        state.elapsed += dt;
        state.timeLeft -= dt;
        if (state.timeLeft <= 0) {
          state.timeLeft = 0;
          state.finished = true;
          notify(true);
          if (typeof cb.onFinish === "function") {
            cb.onFinish(getSnapshot());
          }
        }

        // Spawn wind-up bots continuously
        state.spawnTimer -= simDt;
        if (state.spawnTimer <= 0 && state.bots.length < 18) {
          spawnBot();
          state.spawnTimer = Math.max(0.65, 1.35 - state.elapsed * 0.018);
        }

        // Charge and fire powered turret gears
        for (var tr = 0; tr < ROWS; tr++) {
          for (var tc = 0; tc < COLS; tc++) {
            var tg = state.grid[tr][tc];
            if (!tg || !tg.powered) continue;
            var def = GEAR_DEFS[tg.type];
            if (!def.isTurret) continue;
            var rpmRatio = tg.rpm / BASE_RPM;
            tg.charge += (dt * rpmRatio) / def.fireCooldown;
            if (tg.charge >= 1.0) {
              if (state.bots.length > 0) {
                tg.charge -= 1.0;
                fireTurret(tc, tg);
              } else {
                tg.charge = 1.0;
              }
            }
          }
        }
      }

      // Move bots
      for (var bi = state.bots.length - 1; bi >= 0; bi--) {
        var b = state.bots[bi];
        if (b.dead) {
          state.bots.splice(bi, 1);
          continue;
        }
        b.wobble += simDt * 5.2;
        if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt);
        if (b.slowTimer > 0) b.slowTimer = Math.max(0, b.slowTimer - dt);

        var spdFactor = b.slowTimer > 0 ? 0.5 : 1.0;
        if (!state.started) {
          // Ambient patrol before first gear is meshed
          b.x += b.vx * dt;
          if (b.x < 46 || b.x > LOGICAL_W - 46) b.vx *= -1;
          b.y = Math.min(130, b.y + 4 * dt);
        } else if (!state.finished) {
          b.y += b.speed * spdFactor * simDt;
          b.x += Math.sin(b.wobble) * 10 * dt;
          b.x = Math.max(36, Math.min(LOGICAL_W - 36, b.x));

          if (b.y + b.radius >= WALL_Y) {
            var wallDmg = b.kind === "tank" ? 14 : b.kind === "roller" ? 8 : 5;
            state.wallHp = Math.max(10, state.wallHp - wallDmg);
            addSparks(b.x, WALL_Y, "#E85D5D", 8);
            state.bots.splice(bi, 1);
            notify(false);
          }
        }
      }

      // Move projectiles & check hits
      for (var pi = state.projectiles.length - 1; pi >= 0; pi--) {
        var p = state.projectiles[pi];
        p.x += p.vx * simDt;
        p.y += p.vy * simDt;
        p.life -= simDt;

        var hit = false;
        for (var j = 0; j < state.bots.length; j++) {
          var bt = state.bots[j];
          if (bt.dead) continue;
          if (Math.hypot(bt.x - p.x, bt.y - p.y) <= bt.radius + p.radius + 4) {
            hit = true;
            if (p.splash > 0) {
              addRing(p.x, p.y, "#FF964F", p.splash);
              addSparks(p.x, p.y, "#FF964F", 10);
              for (var s = 0; s < state.bots.length; s++) {
                var sb = state.bots[s];
                if (!sb.dead && Math.hypot(sb.x - p.x, sb.y - p.y) <= p.splash + sb.radius) {
                  damageBot(sb, p.damage, p.slowDuration);
                }
              }
            } else {
              addSparks(p.x, p.y, p.color, 5);
              damageBot(bt, p.damage, p.slowDuration);
            }
            break;
          }
        }

        if (hit || p.life <= 0 || p.y < 0 || p.x < 0 || p.x > LOGICAL_W) {
          state.projectiles.splice(pi, 1);
        }
      }

      // Decay arcs, rings, sparks
      for (var ai = state.arcs.length - 1; ai >= 0; ai--) {
        state.arcs[ai].life -= dt;
        if (state.arcs[ai].life <= 0) state.arcs.splice(ai, 1);
      }
      for (var ri = state.rings.length - 1; ri >= 0; ri--) {
        var rg = state.rings[ri];
        rg.r += (rg.maxR - rg.r) * Math.min(1, dt * 11);
        rg.alpha -= dt * 2.4;
        if (rg.alpha <= 0) state.rings.splice(ri, 1);
      }
      for (var si = state.sparks.length - 1; si >= 0; si--) {
        var sp = state.sparks[si];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 0.94;
        sp.vy *= 0.94;
        sp.life -= dt;
        if (sp.life <= 0) state.sparks.splice(si, 1);
      }

      if (state.started && !state.finished) {
        notify(false);
      }
    }

    function drawRoundedRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function drawGearShape(x, y, angle, gear, ghostAlpha) {
      var def = GEAR_DEFS[gear.type];
      var outerR = 45.5;
      var rootR = 36.2;
      var innerR = 25.5;
      var alpha = ghostAlpha != null ? ghostAlpha : gear.powered ? 1.0 : 0.48;

      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;

      // Soft ambient glow when powered & boosted
      if (gear.powered && (gear.boosted || gear.type === "axle" || gear.type === "coil")) {
        var gGlow = ctx.createRadialGradient(0, 0, innerR * 0.6, 0, 0, outerR + 10);
        gGlow.addColorStop(0, "rgba(56, 232, 255, 0.28)");
        gGlow.addColorStop(1, "rgba(56, 232, 255, 0)");
        ctx.fillStyle = gGlow;
        ctx.beginPath();
        ctx.arc(0, 0, outerR + 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rotating gear teeth (exact N=12 trapezoidal involute profile)
      ctx.save();
      ctx.rotate(angle);

      ctx.beginPath();
      var stepAng = (Math.PI * 2) / TEETH;
      for (var t = 0; t < TEETH; t++) {
        var a0 = t * stepAng;
        var a1 = a0 + stepAng * 0.20;
        var a2 = a0 + stepAng * 0.30;
        var a3 = a0 + stepAng * 0.50;
        var a4 = a0 + stepAng * 0.60;
        if (t === 0) {
          ctx.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
        } else {
          ctx.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
        }
        ctx.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
        ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
        ctx.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
        ctx.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
      }
      ctx.closePath();

      var rimGrad = ctx.createLinearGradient(-outerR, -outerR, outerR, outerR);
      rimGrad.addColorStop(0, def.rimHi);
      rimGrad.addColorStop(0.5, def.rim);
      rimGrad.addColorStop(1, def.rimDark);
      ctx.fillStyle = rimGrad;
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(8, 16, 30, 0.85)";
      ctx.stroke();

      // Inner metallic ring + 6 brass rivets
      ctx.beginPath();
      ctx.arc(0, 0, rootR - 4.5, 0, Math.PI * 2);
      ctx.strokeStyle = gear.boosted ? "#38E8FF" : "rgba(255, 245, 220, 0.35)";
      ctx.lineWidth = gear.boosted ? 2.1 : 1.2;
      ctx.stroke();

      for (var rv = 0; rv < 6; rv++) {
        var ra = (rv * Math.PI) / 3;
        ctx.beginPath();
        ctx.arc(Math.cos(ra) * (rootR - 8), Math.sin(ra) * (rootR - 8), 1.9, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(11, 22, 40, 0.65)";
        ctx.fill();
      }
      ctx.restore();

      // Non-rotating inner hub emblem for instant legibility
      ctx.beginPath();
      ctx.arc(0, 0, innerR, 0, Math.PI * 2);
      ctx.fillStyle = def.core;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = gear.powered ? def.glow : "rgba(148, 163, 184, 0.35)";
      ctx.stroke();

      // Draw distinct crisp icon per gear type
      ctx.save();
      if (gear.type === "axle") {
        // Concentric cyan-brass drive core
        var coreGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 17);
        coreGrad.addColorStop(0, "#E8FCFF");
        coreGrad.addColorStop(0.45, "#38E8FF");
        coreGrad.addColorStop(1, "#0B3B5E");
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#F6D482";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
        ctx.stroke();
      } else if (gear.type === "bolt") {
        // Crossbow arc + arrow
        ctx.strokeStyle = "#F6D482";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 3, 11, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, 11);
        ctx.lineTo(0, -11);
        ctx.lineTo(-4.5, -5.5);
        ctx.moveTo(0, -11);
        ctx.lineTo(4.5, -5.5);
        ctx.stroke();
      } else if (gear.type === "cannon") {
        // Heavy copper cannon barrel
        ctx.fillStyle = "#F3AA7A";
        ctx.beginPath();
        ctx.arc(0, 6, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#D97A42";
        ctx.fillRect(-5.5, -12, 11, 16);
        ctx.fillStyle = "#0B1628";
        ctx.beginPath();
        ctx.arc(0, -12, 4.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (gear.type === "frost") {
        // 6-point cryo crystal
        ctx.strokeStyle = "#9BE6FF";
        ctx.lineWidth = 2.2;
        for (var f = 0; f < 3; f++) {
          var fa = (f * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(-Math.cos(fa) * 12, -Math.sin(fa) * 12);
          ctx.lineTo(Math.cos(fa) * 12, Math.sin(fa) * 12);
          ctx.stroke();
        }
        ctx.fillStyle = "#E4F8FF";
        ctx.beginPath();
        ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (gear.type === "coil") {
        // Electric-cyan lightning bolt
        ctx.fillStyle = "#38E8FF";
        ctx.beginPath();
        ctx.moveTo(3, -13);
        ctx.lineTo(-7, 1);
        ctx.lineTo(0, 1);
        ctx.lineTo(-3, 13);
        ctx.lineTo(8, -2);
        ctx.lineTo(1, -2);
        ctx.closePath();
        ctx.fill();
      } else if (gear.type === "overdrive") {
        // Double brass-cyan chevron (speed boost)
        ctx.strokeStyle = "#F6D482";
        ctx.lineWidth = 2.6;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (var ch = -4; ch <= 4; ch += 8) {
          ctx.beginPath();
          ctx.moveTo(ch - 4, -8);
          ctx.lineTo(ch + 4, 0);
          ctx.lineTo(ch - 4, 8);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Level pill badge for placed gears (L1 / L2 / L3)
      if (!def.isAxle && ghostAlpha == null) {
        drawRoundedRect(-24, 15, 24, 15, 4);
        ctx.fillStyle = "#081222";
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = gear.level >= 2 ? "#38E8FF" : "#E0A93E";
        ctx.stroke();
        ctx.fillStyle = gear.level >= 2 ? "#38E8FF" : "#F6D482";
        ctx.font = "700 10px 'Share Tech Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("L" + gear.level, -12, 23);
      }

      ctx.restore();
    }

    function drawArena() {
      // Upper battlefield recessed metal floor
      drawRoundedRect(16, ARENA_TOP, LOGICAL_W - 32, ARENA_H, 14);
      var floorGrad = ctx.createLinearGradient(0, ARENA_TOP, 0, ARENA_TOP + ARENA_H);
      floorGrad.addColorStop(0, "#0A1424");
      floorGrad.addColorStop(0.55, "#13223A");
      floorGrad.addColorStop(1, "#182C4A");
      ctx.fillStyle = floorGrad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(224, 169, 62, 0.34)";
      ctx.stroke();

      // Subtle industrial furnace rail lanes
      ctx.save();
      ctx.beginPath();
      drawRoundedRect(17, ARENA_TOP + 1, LOGICAL_W - 34, ARENA_H - 2, 13);
      ctx.clip();

      ctx.strokeStyle = "rgba(56, 232, 255, 0.06)";
      ctx.lineWidth = 1;
      for (var gx = 60; gx < LOGICAL_W - 40; gx += 46) {
        ctx.beginPath();
        ctx.moveTo(gx, ARENA_TOP);
        ctx.lineTo(gx, WALL_Y);
        ctx.stroke();
      }
      for (var gy = ARENA_TOP + 34; gy < WALL_Y; gy += 36) {
        ctx.beginPath();
        ctx.moveTo(16, gy);
        ctx.lineTo(LOGICAL_W - 16, gy);
        ctx.stroke();
      }

      // Top spawn portal arch
      ctx.fillStyle = "#060D1A";
      ctx.beginPath();
      ctx.arc(LOGICAL_W / 2, ARENA_TOP + 2, 54, 0, Math.PI);
      ctx.fill();
      ctx.strokeStyle = "rgba(224, 169, 62, 0.45)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Center rail track
      ctx.fillStyle = "rgba(11, 22, 40, 0.48)";
      ctx.fillRect(LOGICAL_W / 2 - 36, ARENA_TOP, 72, WALL_Y - ARENA_TOP);
      ctx.strokeStyle = "rgba(224, 169, 62, 0.24)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(LOGICAL_W / 2 - 36, ARENA_TOP);
      ctx.lineTo(LOGICAL_W / 2 - 36, WALL_Y);
      ctx.moveTo(LOGICAL_W / 2 + 36, ARENA_TOP);
      ctx.lineTo(LOGICAL_W / 2 + 36, WALL_Y);
      ctx.stroke();

      // Draw incoming wind-up clockwork bots
      for (var i = 0; i < state.bots.length; i++) {
        var b = state.bots[i];
        ctx.save();
        ctx.translate(b.x, b.y);

        // Ground shadow
        ctx.fillStyle = "rgba(3, 8, 18, 0.5)";
        ctx.beginPath();
        ctx.ellipse(0, b.radius * 0.72, b.radius * 0.95, b.radius * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();

        // Frost slow aura
        if (b.slowTimer > 0) {
          ctx.strokeStyle = "rgba(124, 216, 255, 0.85)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, b.radius + 4, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Rotating wind-up key on back
        ctx.save();
        ctx.translate(0, -b.radius - 3);
        ctx.scale(Math.cos(b.wobble * 1.3), 1);
        ctx.strokeStyle = "#F6D482";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(-3.5, 0, 3, 0, Math.PI * 2);
        ctx.arc(3.5, 0, 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Chassis body
        var bodyFill =
          b.hitFlash > 0
            ? "#FFFFFF"
            : b.kind === "tank"
              ? "#47607E"
              : b.kind === "roller"
                ? "#B56E3A"
                : "#C79238";
        ctx.fillStyle = bodyFill;
        ctx.beginPath();
        if (b.kind === "tank") {
          drawRoundedRect(-b.radius, -b.radius * 0.85, b.radius * 2, b.radius * 1.7, 6);
        } else {
          ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "#081222";
        ctx.stroke();

        // Friendly clockwork visor eyes (non-violent toy-bot look)
        ctx.fillStyle = "#38E8FF";
        ctx.beginPath();
        ctx.arc(-b.radius * 0.34, 2, 2.3, 0, Math.PI * 2);
        ctx.arc(b.radius * 0.34, 2, 2.3, 0, Math.PI * 2);
        ctx.fill();

        // Mini HP bar above bot
        var bw = b.radius * 2.1;
        var ratio = Math.max(0, b.hp / b.maxHp);
        ctx.fillStyle = "rgba(6, 12, 24, 0.85)";
        ctx.fillRect(-bw / 2, -b.radius - 12, bw, 4);
        ctx.fillStyle = ratio > 0.5 ? "#3CD68C" : ratio > 0.25 ? "#F5A623" : "#E85D5D";
        ctx.fillRect(-bw / 2, -b.radius - 12, bw * ratio, 4);

        ctx.restore();
      }

      // Draw projectiles
      for (var pi = 0; pi < state.projectiles.length; pi++) {
        var pr = state.projectiles[pi];
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.fillStyle = pr.color;
        ctx.shadowColor = pr.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(0, 0, pr.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw electric-cyan lightning arcs
      for (var ai = 0; ai < state.arcs.length; ai++) {
        var arc = state.arcs[ai];
        ctx.save();
        ctx.globalAlpha = Math.max(0, arc.life / arc.maxLife);
        ctx.strokeStyle = "#38E8FF";
        ctx.shadowColor = "#38E8FF";
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (var k = 0; k < arc.pts.length - 1; k++) {
          var p0 = arc.pts[k];
          var p1 = arc.pts[k + 1];
          var mx = (p0.x + p1.x) / 2 + (Math.random() - 0.5) * 14;
          var my = (p0.y + p1.y) / 2 + (Math.random() - 0.5) * 14;
          if (k === 0) ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(mx, my);
          ctx.lineTo(p1.x, p1.y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Draw stone & brass Rampart Wall
      var wallGrad = ctx.createLinearGradient(0, WALL_Y, 0, WALL_Y + WALL_H);
      wallGrad.addColorStop(0, "#3A4F6B");
      wallGrad.addColorStop(0.5, "#253852");
      wallGrad.addColorStop(1, "#16243A");
      ctx.fillStyle = wallGrad;
      ctx.fillRect(16, WALL_Y, LOGICAL_W - 32, WALL_H);

      // Brass trim strips on rampart
      ctx.fillStyle = "#E0A93E";
      ctx.fillRect(16, WALL_Y, LOGICAL_W - 32, 3);
      ctx.fillRect(16, WALL_Y + WALL_H - 4, LOGICAL_W - 32, 3);

      // 5 wall turret embrasures synced with columns 0..4
      for (var col = 0; col < COLS; col++) {
        var ex = GRID_OX + col * CELL_PITCH;
        var ey = WALL_Y + WALL_H / 2 + 1;
        // Find strongest powered turret in this column
        var colTurret = null;
        for (var r = 0; r < ROWS; r++) {
          var cellG = state.grid[r][col];
          if (cellG && cellG.powered && GEAR_DEFS[cellG.type].isTurret) {
            colTurret = cellG;
            break;
          }
        }

        ctx.save();
        ctx.translate(ex, ey + state.wallRecoil[col] * 3.5);
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fillStyle = colTurret ? "#0C1D35" : "#152338";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = colTurret ? GEAR_DEFS[colTurret.type].rim : "rgba(148, 163, 184, 0.3)";
        ctx.stroke();

        if (colTurret) {
          ctx.fillStyle = GEAR_DEFS[colTurret.type].glow;
          ctx.fillRect(-3.5, -13, 7, 13);
          ctx.beginPath();
          ctx.arc(0, 1, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();
    }

    function drawBoard() {
      // Cobalt blueprint steel plate
      drawRoundedRect(BOARD_X - 14, BOARD_Y - 10, BOARD_W + 28, BOARD_H + 20, 16);
      var plateGrad = ctx.createLinearGradient(0, BOARD_Y, 0, BOARD_Y + BOARD_H);
      plateGrad.addColorStop(0, "#10203A");
      plateGrad.addColorStop(1, "#0A1527");
      ctx.fillStyle = plateGrad;
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = "rgba(56, 232, 255, 0.3)";
      ctx.stroke();

      // Corner brass rivets
      var rivets = [
        [BOARD_X - 4, BOARD_Y],
        [BOARD_X + BOARD_W + 4, BOARD_Y],
        [BOARD_X - 4, BOARD_Y + BOARD_H],
        [BOARD_X + BOARD_W + 4, BOARD_Y + BOARD_H],
      ];
      ctx.fillStyle = "#E0A93E";
      for (var rv = 0; rv < rivets.length; rv++) {
        ctx.beginPath();
        ctx.arc(rivets[rv][0], rivets[rv][1], 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Compute orthogonal empty sockets adjacent to powered gears (for glowing placement cue)
      var hintMap = Object.create(null);
      var dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ];
      for (var hr = 0; hr < ROWS; hr++) {
        for (var hc = 0; hc < COLS; hc++) {
          var hg = state.grid[hr][hc];
          if (hg && hg.powered) {
            for (var d = 0; d < dirs.length; d++) {
              var nc = hc + dirs[d][0];
              var nr = hr + dirs[d][1];
              if (inBounds(nc, nr) && !state.grid[nr][nc]) {
                hintMap[cellKey(nc, nr)] = true;
              }
            }
          }
        }
      }

      // Draw 5x4 recessed sockets
      var pulseWave = 0.5 + 0.5 * Math.sin(performance.now() * 0.005);
      for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
          var pos = cellCenter(c, r);
          var isHover =
            state.hoverCell && state.hoverCell.c === c && state.hoverCell.r === r;
          var isHint = Boolean(hintMap[cellKey(c, r)]);

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 39, 0, Math.PI * 2);
          ctx.fillStyle = isHover ? "#152B4D" : "#091324";
          ctx.fill();

          ctx.lineWidth = isHover ? 2 : isHint ? 1.6 : 1.1;
          if (isHover) {
            ctx.strokeStyle = state.removeMode ? "#E85D5D" : "#38E8FF";
          } else if (isHint && !state.removeMode) {
            ctx.strokeStyle =
              "rgba(224, 169, 62, " + (0.35 + pulseWave * 0.42).toFixed(2) + ")";
          } else {
            ctx.strokeStyle = "rgba(120, 160, 210, 0.18)";
          }
          ctx.stroke();

          // Center spindle pin
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = isHint ? "rgba(224, 169, 62, 0.65)" : "rgba(148, 163, 184, 0.25)";
          ctx.fill();
        }
      }

      // Draw powered conduit lines between meshed orthogonal gears
      for (var ei = 0; ei < state.edges.length; ei++) {
        var e = state.edges[ei];
        var p1 = cellCenter(e.c1, e.r1);
        var p2 = cellCenter(e.c2, e.r2);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = e.boosted
          ? "rgba(56, 232, 255, 0.62)"
          : "rgba(224, 169, 62, 0.34)";
        ctx.lineWidth = e.boosted ? 4.5 : 3;
        ctx.stroke();
        ctx.restore();
      }

      // Draw placed gears with exact N=12 bipartite parity angle: (-1)^p * phi + p * PI/12
      for (var gr = 0; gr < ROWS; gr++) {
        for (var gc = 0; gc < COLS; gc++) {
          var gear = state.grid[gr][gc];
          if (!gear) continue;
          var gpos = cellCenter(gc, gr);
          var parity = (gc + gr) % 2;
          var dir = parity === 0 ? 1 : -1;
          var theta = gear.powered
            ? dir * state.phase + parity * (Math.PI / TEETH)
            : parity * (Math.PI / TEETH);
          drawGearShape(gpos.x, gpos.y, theta, gear, null);
        }
      }

      // Draw drag ghost preview
      if (state.dragState) {
        var dg = { type: state.dragState.type, level: 1, powered: true, boosted: false };
        var snap = state.hoverCell;
        var gx = snap ? cellCenter(snap.c, snap.r).x : state.dragState.x;
        var gy = snap ? cellCenter(snap.c, snap.r).y : state.dragState.y;
        var gp = snap ? (snap.c + snap.r) % 2 : 0;
        var gtheta = (gp === 0 ? 1 : -1) * state.phase + gp * (Math.PI / TEETH);
        drawGearShape(gx, gy, gtheta, dg, 0.72);
      }
    }

    function drawVfx() {
      for (var ri = 0; ri < state.rings.length; ri++) {
        var rg = state.rings[ri];
        ctx.save();
        ctx.globalAlpha = Math.max(0, rg.alpha);
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      for (var si = 0; si < state.sparks.length; si++) {
        var sp = state.sparks[si];
        ctx.save();
        ctx.globalAlpha = Math.max(0, sp.life / sp.maxLife);
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function render() {
      ctx.save();
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.fillStyle = "#081120";
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      drawArena();
      drawBoard();
      drawVfx();
      ctx.restore();
    }

    function resizeCanvas() {
      var dpr = Math.min(2, global.devicePixelRatio || 1);
      canvas.width = Math.round(LOGICAL_W * dpr);
      canvas.height = Math.round(LOGICAL_H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function clientToLogical(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { x: -1, y: -1 };
      return {
        x: ((clientX - rect.left) / rect.width) * LOGICAL_W,
        y: ((clientY - rect.top) / rect.height) * LOGICAL_H,
      };
    }

    function logicalToCell(x, y) {
      var c = Math.round((x - GRID_OX) / CELL_PITCH);
      var r = Math.round((y - GRID_OY) / CELL_PITCH);
      if (!inBounds(c, r)) return null;
      var center = cellCenter(c, r);
      if (Math.hypot(x - center.x, y - center.y) <= CELL_PITCH * 0.49) {
        return { c: c, r: r };
      }
      return null;
    }

    function loop(ts) {
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      step(dt);
      render();
      rafId = global.requestAnimationFrame(loop);
    }

    function start() {
      resizeCanvas();
      resetRun(false);
      if (!rafId) {
        lastTs = 0;
        rafId = global.requestAnimationFrame(loop);
      }
    }

    function stop() {
      if (rafId) {
        global.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    return {
      LOGICAL_W: LOGICAL_W,
      LOGICAL_H: LOGICAL_H,
      COLS: COLS,
      ROWS: ROWS,
      AXLE_COL: AXLE_COL,
      AXLE_ROW: AXLE_ROW,
      GEAR_DEFS: GEAR_DEFS,
      start: start,
      stop: stop,
      resize: resizeCanvas,
      resetRun: resetRun,
      loadSampleChain: loadSampleChain,
      placeGear: placeGear,
      removeGear: removeGear,
      moveOrMergeGear: moveOrMergeGear,
      setSpeedMult: setSpeedMult,
      toggleSpeed: toggleSpeed,
      setSelectedTool: setSelectedTool,
      toggleRemoveMode: toggleRemoveMode,
      toggleSound: toggleSound,
      clientToLogical: clientToLogical,
      logicalToCell: logicalToCell,
      getCellGear: function (c, r) {
        return inBounds(c, r) ? state.grid[r][c] : null;
      },
      setHoverCell: function (cell) {
        state.hoverCell = cell;
      },
      setDragState: function (ds) {
        state.dragState = ds;
      },
      getSnapshot: getSnapshot,
    };
  }

  global.KogvelEngine = {
    create: createEngine,
    GEAR_DEFS: GEAR_DEFS,
    COLS: COLS,
    ROWS: ROWS,
    AXLE_COL: AXLE_COL,
    AXLE_ROW: AXLE_ROW,
  };
})(window);
