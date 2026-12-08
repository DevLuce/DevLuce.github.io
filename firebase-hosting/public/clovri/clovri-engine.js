/* Clovri — 60-Second Sunlit Pocket Island Canvas Engine (Zero-XSS, 100% Client-Local) */
(function (root) {
  "use strict";

  var GRID_COLS = 9;
  var GRID_ROWS = 9;
  var MAX_WORLD_TILES = 169; // 13x13 full app scale
  var EXPAND_COIN_COST = 10;
  var EXPAND_WOOD_COST = 2;
  var SESSION_SEC = 60.0;

  var SEASONS = {
    spring: {
      seaTop: "#4EC2E2",
      seaBot: "#2684AC",
      foam: "rgba(255,255,255,0.68)",
      grassA: "#70C65A",
      grassB: "#7FD166",
      cliff: "#C79C5B",
      cliffDark: "#99703B",
      treeLeaf: "#47A447",
      treeHi: "#F6B4C8",
      particle: "#FFD5E5",
      skyGlow: "rgba(255,244,204,0.22)",
    },
    summer: {
      seaTop: "#36B7DC",
      seaBot: "#1B749E",
      foam: "rgba(255,255,255,0.74)",
      grassA: "#5DBB4D",
      grassB: "#6EC859",
      cliff: "#D4AA64",
      cliffDark: "#9E763B",
      treeLeaf: "#2E8B45",
      treeHi: "#62C767",
      particle: "#FFF29C",
      skyGlow: "rgba(255,236,158,0.26)",
    },
    autumn: {
      seaTop: "#4B9FB8",
      seaBot: "#2A6B85",
      foam: "rgba(255,248,236,0.62)",
      grassA: "#A7B552",
      grassB: "#B9C35E",
      cliff: "#BA894C",
      cliffDark: "#875D30",
      treeLeaf: "#D96B43",
      treeHi: "#F0A83B",
      particle: "#E97A42",
      skyGlow: "rgba(255,190,128,0.22)",
    },
    winter: {
      seaTop: "#63A9C8",
      seaBot: "#326B8A",
      foam: "rgba(244,250,255,0.75)",
      grassA: "#D7E8DC",
      grassB: "#E6F2EA",
      cliff: "#A89886",
      cliffDark: "#7C6E60",
      treeLeaf: "#3B7A62",
      treeHi: "#F4FAFD",
      particle: "#FFFFFF",
      skyGlow: "rgba(220,242,255,0.22)",
    },
  };

  function createAudio() {
    var ctx = null;
    var enabled = true;

    function ensureCtx() {
      if (!enabled) return null;
      if (!ctx) {
        var AC = root.AudioContext || root.webkitAudioContext;
        if (AC) {
          try {
            ctx = new AC();
          } catch (_e) {
            ctx = null;
          }
        }
      }
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }

    function tone(freq, dur, type, gainVal, delay) {
      var c = ensureCtx();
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
      setEnabled: function (v) {
        enabled = !!v;
      },
      isEnabled: function () {
        return enabled;
      },
      playHarvest: function () {
        tone(523.25, 0.14, "triangle", 0.09, 0);
        tone(659.25, 0.14, "triangle", 0.08, 0.055);
        tone(783.99, 0.18, "sine", 0.09, 0.11);
      },
      playWater: function () {
        tone(420, 0.1, "sine", 0.06, 0);
        tone(590, 0.13, "sine", 0.05, 0.05);
      },
      playChop: function () {
        tone(170, 0.09, "triangle", 0.12, 0);
        tone(120, 0.08, "sine", 0.08, 0.03);
      },
      playMine: function () {
        tone(880, 0.08, "triangle", 0.07, 0);
        tone(1174, 0.11, "sine", 0.06, 0.03);
      },
      playExpand: function () {
        tone(392.0, 0.14, "triangle", 0.09, 0);
        tone(523.25, 0.16, "triangle", 0.09, 0.07);
        tone(659.25, 0.2, "triangle", 0.1, 0.14);
        tone(783.99, 0.28, "sine", 0.11, 0.21);
      },
      playVillager: function () {
        tone(587.33, 0.1, "sine", 0.07, 0);
        tone(783.99, 0.14, "sine", 0.07, 0.07);
      },
    };
  }

  function createInitialState(seasonKey) {
    var season = SEASONS[seasonKey] ? seasonKey : "spring";
    var tiles = [];
    for (var r = 0; r < GRID_ROWS; r++) {
      var row = [];
      for (var c = 0; c < GRID_COLS; c++) {
        var inStarter = r >= 1 && r <= 7 && c >= 1 && c <= 7;
        row.push({
          r: r,
          c: c,
          land: inStarter,
          kind: inStarter ? "grass" : "sea",
          cropType: null,
          stage: 0, // 0=seed/sprout, 1=growing, 2=ripe
          growTimer: 0,
          hp: 0,
          regrowTimer: 0,
          wobble: 0,
          popScale: 1,
        });
      }
      tiles.push(row);
    }

    // Place Cottage at (3,4) and Workshop/Hearth at (2,5)
    tiles[3][4].kind = "cottage";
    tiles[2][5].kind = "hearth";

    // Pre-planted ripe crops (ready to harvest in 1 tap!)
    var cropLayout = [
      [2, 2, "turnip", 2],
      [2, 3, "strawberry", 2],
      [3, 2, "strawberry", 2],
      [3, 3, "turnip", 2],
      [4, 2, "wheat", 2],
      [4, 3, "turnip", 1],
      [5, 2, "strawberry", 2],
      [5, 3, "wheat", 2],
      [6, 3, "turnip", 2],
      [5, 4, "strawberry", 1],
    ];
    for (var i = 0; i < cropLayout.length; i++) {
      var cl = cropLayout[i];
      var t = tiles[cl[0]][cl[1]];
      t.kind = "crop";
      t.cropType = cl[2];
      t.stage = cl[3];
      t.growTimer = cl[3] === 1 ? 2.0 : 0;
    }

    // Oak & Pine Trees
    var treeCoords = [
      [1, 1], [1, 2], [1, 6], [1, 7],
      [2, 7], [6, 1], [7, 1], [7, 2], [7, 6],
    ];
    for (var j = 0; j < treeCoords.length; j++) {
      var tc = treeCoords[j];
      tiles[tc[0]][tc[1]].kind = "tree";
      tiles[tc[0]][tc[1]].hp = 2;
    }

    // Rocks / Ore nodes
    var rockCoords = [
      [1, 4], [1, 5], [6, 6], [6, 7], [7, 5], [7, 7],
    ];
    for (var k = 0; k < rockCoords.length; k++) {
      var rc = rockCoords[k];
      tiles[rc[0]][rc[1]].kind = "rock";
      tiles[rc[0]][rc[1]].hp = 2;
    }

    // Flower patches for cozy life
    var flowerCoords = [[4, 5], [5, 5], [3, 6], [6, 4]];
    for (var f = 0; f < flowerCoords.length; f++) {
      tiles[flowerCoords[f][0]][flowerCoords[f][1]].kind = "flower";
    }

    return {
      season: season,
      tiles: tiles,
      coins: 12,
      wood: 3,
      stone: 2,
      landCount: 49,
      expandedCount: 0,
      harvestCount: 0,
      gatherCount: 0,
      timeLeft: SESSION_SEC,
      started: false,
      ended: false,
      endless: false,
      clock: 0,
      gardener: { x: 4.0, y: 4.5, tx: 4.0, ty: 4.5, bounce: 0 },
      fox: { x: 5.5, y: 3.4, dir: 1, timer: 0, heartTimer: 0 },
      particles: [],
      floats: [],
      ambient: createAmbientParticles(),
    };
  }

  function createAmbientParticles() {
    var list = [];
    for (var i = 0; i < 14; i++) {
      list.push({
        x: Math.random() * 720,
        y: Math.random() * 500,
        vx: 10 + Math.random() * 14,
        vy: 8 + Math.random() * 12,
        r: 2 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return list;
  }

  function isExpandableBuoy(state, r, c) {
    if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return false;
    if (state.tiles[r][c].land) return false;
    var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (var i = 0; i < dirs.length; i++) {
      var nr = r + dirs[i][0];
      var nc = c + dirs[i][1];
      if (nr >= 0 && nr < GRID_ROWS && nc >= 0 && nc < GRID_COLS && state.tiles[nr][nc].land) {
        return true;
      }
    }
    return false;
  }

  function tileMetrics(w, h) {
    var padX = w * 0.11;
    var padTop = h * 0.08;
    var padBot = h * 0.10;
    var usableW = w - padX * 2;
    var usableH = h - padTop - padBot;
    var cell = Math.floor(Math.min(usableW / GRID_COLS, usableH / GRID_ROWS));
    var ox = Math.floor((w - cell * GRID_COLS) / 2);
    var oy = Math.floor((h - cell * GRID_ROWS) / 2) - 4;
    return { cell: cell, ox: ox, oy: oy };
  }

  function spawnParticles(state, x, y, color, count) {
    for (var i = 0; i < count; i++) {
      var ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      var spd = 45 + Math.random() * 75;
      state.particles.push({
        x: x,
        y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        color: color,
        size: 3 + Math.random() * 3,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8,
      });
    }
  }

  function spawnFloat(state, x, y, text, color) {
    state.floats.push({
      x: x,
      y: y,
      text: text,
      color: color || "#FFF9EC",
      life: 0.95,
      maxLife: 0.95,
    });
  }

  function interactTile(state, r, c, w, h, audio) {
    if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return null;
    if (!state.started) state.started = true;

    var m = tileMetrics(w, h);
    var cx = m.ox + (c + 0.5) * m.cell;
    var cy = m.oy + (r + 0.5) * m.cell;
    var t = state.tiles[r][c];

    state.gardener.tx = c + 0.5;
    state.gardener.ty = r + 0.5;
    state.gardener.bounce = 1;

    // Check Fox tap proximity
    if (Math.hypot(c + 0.5 - state.fox.x, r + 0.5 - state.fox.y) < 0.85) {
      state.fox.heartTimer = 1.6;
      spawnParticles(state, m.ox + state.fox.x * m.cell, m.oy + state.fox.y * m.cell - 12, "#F2B705", 7);
      spawnFloat(state, cx, cy - 16, "+♥", "#FFD166");
      if (audio) audio.playVillager();
      return { action: "villager" };
    }

    // 1. Expandable ocean buoy
    if (!t.land && isExpandableBuoy(state, r, c)) {
      if (state.coins >= EXPAND_COIN_COST && state.wood >= EXPAND_WOOD_COST) {
        state.coins -= EXPAND_COIN_COST;
        state.wood -= EXPAND_WOOD_COST;
        t.land = true;
        t.kind = "crop";
        t.cropType = (r + c) % 2 === 0 ? "turnip" : "strawberry";
        t.stage = 2;
        t.popScale = 0.2;
        state.landCount += 1;
        state.expandedCount += 1;
        spawnParticles(state, cx, cy, "#FFFFFF", 14);
        spawnParticles(state, cx, cy, "#6EC058", 8);
        spawnFloat(state, cx, cy - 12, "+1 TILE", "#E7FCEB");
        if (audio) audio.playExpand();
        return { action: "expand", landCount: state.landCount };
      }
      spawnFloat(state, cx, cy - 10, EXPAND_COIN_COST + "c / " + EXPAND_WOOD_COST + "w", "#FFE0A3");
      return { action: "need_res" };
    }

    if (!t.land) return null;

    // 2. Crop harvest / water / replant
    if (t.kind === "crop") {
      if (t.stage >= 2) {
        var gain = t.cropType === "strawberry" ? 8 : t.cropType === "wheat" ? 7 : 6;
        state.coins += gain;
        state.harvestCount += 1;
        t.stage = 0;
        t.growTimer = 0;
        t.popScale = 1.32;
        spawnParticles(state, cx, cy, "#F2B705", 10);
        spawnFloat(state, cx, cy - 12, "+" + gain + "c", "#FFF3B0");
        if (audio) audio.playHarvest();
        return { action: "harvest", gain: gain };
      } else {
        // Tap sprout -> water to bloom instantly to next stage
        t.stage = Math.min(2, t.stage + 1);
        t.growTimer = 0;
        t.popScale = 1.24;
        spawnParticles(state, cx, cy, "#56CCF2", 8);
        spawnFloat(state, cx, cy - 12, "💧", "#DDF7FF");
        if (audio) audio.playWater();
        return { action: "water" };
      }
    }

    // 3. Tree chopping
    if (t.kind === "tree") {
      t.hp -= 1;
      t.wobble = 1;
      spawnParticles(state, cx, cy - 8, SEASONS[state.season].treeLeaf, 8);
      if (t.hp <= 0) {
        state.wood += 3;
        state.coins += 2;
        state.gatherCount += 1;
        t.kind = "stump";
        t.regrowTimer = 6.5;
        spawnFloat(state, cx, cy - 14, "+3 WOOD", "#F9E3B4");
      } else {
        state.wood += 1;
        spawnFloat(state, cx, cy - 14, "+1 WOOD", "#F9E3B4");
      }
      if (audio) audio.playChop();
      return { action: "chop" };
    }

    // 4. Rock mining
    if (t.kind === "rock") {
      t.hp -= 1;
      t.wobble = 1;
      spawnParticles(state, cx, cy - 4, "#CBD5E1", 8);
      if (t.hp <= 0) {
        state.stone += 3;
        state.coins += 3;
        state.gatherCount += 1;
        t.kind = "pebble";
        t.regrowTimer = 7.0;
        spawnFloat(state, cx, cy - 14, "+3 STONE", "#E2E8F0");
      } else {
        state.stone += 1;
        spawnFloat(state, cx, cy - 14, "+1 STONE", "#E2E8F0");
      }
      if (audio) audio.playMine();
      return { action: "mine" };
    }

    // 5. Empty grass or flower -> plant a fresh seed
    if (t.kind === "grass" || t.kind === "flower") {
      t.kind = "crop";
      t.cropType = (r + c) % 3 === 0 ? "strawberry" : (r + c) % 2 === 0 ? "wheat" : "turnip";
      t.stage = 1;
      t.growTimer = 0;
      t.popScale = 1.2;
      spawnParticles(state, cx, cy, "#8BD468", 6);
      spawnFloat(state, cx, cy - 10, "🌱", "#DCFCE7");
      if (audio) audio.playWater();
      return { action: "plant" };
    }

    return null;
  }

  function stepState(state, dt) {
    state.clock += dt;

    if (state.started && !state.ended && !state.endless) {
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      if (state.timeLeft <= 0) {
        state.ended = true;
      }
    }

    // Smooth gardener movement
    state.gardener.x += (state.gardener.tx - state.gardener.x) * Math.min(1, dt * 10);
    state.gardener.y += (state.gardener.ty - state.gardener.y) * Math.min(1, dt * 10);
    if (state.gardener.bounce > 0) {
      state.gardener.bounce = Math.max(0, state.gardener.bounce - dt * 3.8);
    }

    // Gentle Fox Carpenter patrol near cottage
    state.fox.timer += dt;
    state.fox.x = 5.45 + Math.sin(state.clock * 0.7) * 0.55;
    state.fox.y = 3.55 + Math.cos(state.clock * 0.5) * 0.3;
    if (state.fox.heartTimer > 0) {
      state.fox.heartTimer = Math.max(0, state.fox.heartTimer - dt);
    }

    // Crops grow & trees/rocks regrow so the island never stalls
    for (var r = 0; r < GRID_ROWS; r++) {
      for (var c = 0; c < GRID_COLS; c++) {
        var t = state.tiles[r][c];
        if (t.wobble > 0) t.wobble = Math.max(0, t.wobble - dt * 4.5);
        if (t.popScale !== 1) {
          t.popScale += (1 - t.popScale) * Math.min(1, dt * 8);
          if (Math.abs(1 - t.popScale) < 0.01) t.popScale = 1;
        }
        if (t.kind === "crop" && t.stage < 2) {
          t.growTimer += dt;
          if (t.growTimer >= 2.4) {
            t.growTimer = 0;
            t.stage += 1;
            t.popScale = 1.18;
          }
        } else if (t.kind === "stump") {
          t.regrowTimer -= dt;
          if (t.regrowTimer <= 0) {
            t.kind = "tree";
            t.hp = 2;
            t.popScale = 0.4;
          }
        } else if (t.kind === "pebble") {
          t.regrowTimer -= dt;
          if (t.regrowTimer <= 0) {
            t.kind = "rock";
            t.hp = 2;
            t.popScale = 0.4;
          }
        }
      }
    }

    // Particles
    for (var i = state.particles.length - 1; i >= 0; i--) {
      var p = state.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 150 * dt;
      }
    }

    // Floating gain labels
    for (var j = state.floats.length - 1; j >= 0; j--) {
      var fl = state.floats[j];
      fl.life -= dt;
      if (fl.life <= 0) {
        state.floats.splice(j, 1);
      } else {
        fl.y -= 26 * dt;
      }
    }

    // Ambient seasonal particles
    for (var k = 0; k < state.ambient.length; k++) {
      var a = state.ambient[k];
      a.x += (a.vx + Math.sin(state.clock + a.phase) * 8) * dt;
      a.y += a.vy * dt;
      if (a.x > 730) a.x = -10;
      if (a.y > 510) a.y = -10;
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawScene(ctx, state, w, h) {
    var pal = SEASONS[state.season] || SEASONS.spring;
    var tSec = state.clock;
    var m = tileMetrics(w, h);
    var cell = m.cell;

    // 1. Sunlit Aqua Sea Gradient
    var grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.seaTop);
    grad.addColorStop(1, pal.seaBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Warm sun bloom top-left
    var glow = ctx.createRadialGradient(w * 0.22, h * 0.14, 10, w * 0.22, h * 0.14, w * 0.55);
    glow.addColorStop(0, pal.skyGlow);
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // 2. Animated Wave Lines & Sun Glints
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 2;
    for (var wy = 24; wy < h; wy += 42) {
      ctx.beginPath();
      for (var wx = 0; wx <= w; wx += 36) {
        var dy = Math.sin(wx * 0.025 + tSec * 1.8 + wy * 0.08) * 3.5;
        if (wx === 0) ctx.moveTo(wx, wy + dy);
        else ctx.lineTo(wx, wy + dy);
      }
      ctx.stroke();
    }
    // Sparkles on water
    for (var s = 0; s < 16; s++) {
      var sx = ((s * 97 + 40) % (w - 40)) + 20;
      var sy = ((s * 73 + 28) % (h - 40)) + 20;
      var alpha = 0.2 + 0.5 * Math.max(0, Math.sin(tSec * 2.6 + s * 1.3));
      ctx.fillStyle = "rgba(255,255,255," + alpha.toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(sx, sy, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 3. Coastal Foam Ring beneath Island Land Tiles
    var foamPulse = 3.5 + Math.sin(tSec * 2.4) * 2.2;
    ctx.fillStyle = pal.foam;
    for (var fr = 0; fr < GRID_ROWS; fr++) {
      for (var fc = 0; fc < GRID_COLS; fc++) {
        if (!state.tiles[fr][fc].land) continue;
        var fx = m.ox + fc * cell;
        var fy = m.oy + fr * cell;
        roundRect(ctx, fx - foamPulse, fy - foamPulse + 4, cell + foamPulse * 2, cell + foamPulse * 2 + 5, 14);
        ctx.fill();
      }
    }

    // 4. Island Land Bevel & Meadow Tiles + Ocean Expansion Buoys
    for (var r = 0; r < GRID_ROWS; r++) {
      for (var c = 0; c < GRID_COLS; c++) {
        var tile = state.tiles[r][c];
        var x = m.ox + c * cell;
        var y = m.oy + r * cell;

        if (!tile.land) {
          if (isExpandableBuoy(state, r, c)) {
            drawBuoy(ctx, x, y, cell, tSec, state.coins >= EXPAND_COIN_COST && state.wood >= EXPAND_WOOD_COST, r + c);
          }
          continue;
        }

        // Earth cliff skirt for bottom-exposed tiles
        var belowSea = r === GRID_ROWS - 1 || !state.tiles[r + 1][c].land;
        if (belowSea) {
          ctx.fillStyle = pal.cliffDark;
          roundRect(ctx, x + 1, y + cell * 0.55, cell - 2, cell * 0.56, 8);
          ctx.fill();
          ctx.fillStyle = pal.cliff;
          roundRect(ctx, x + 1, y + cell * 0.55, cell - 2, cell * 0.42, 8);
          ctx.fill();
        }

        // Grass tile top
        ctx.fillStyle = (r + c) % 2 === 0 ? pal.grassA : pal.grassB;
        roundRect(ctx, x + 1, y + 1, cell - 2, cell - 2, 7);
        ctx.fill();

        // Subtle sunlit rim
        ctx.strokeStyle = "rgba(255,255,255,0.16)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Draw tile contents
        drawTileContent(ctx, tile, x, y, cell, pal, tSec);
      }
    }

    // 5. Fox Carpenter Villager
    drawFoxVillager(ctx, m.ox + state.fox.x * cell, m.oy + state.fox.y * cell, cell, tSec, state.fox.heartTimer);

    // 6. Player Gardener
    drawGardener(ctx, m.ox + state.gardener.x * cell, m.oy + state.gardener.y * cell, cell, state.gardener.bounce);

    // 7. Drifting Translucent Cloud Shadow
    ctx.save();
    var cloudX = ((tSec * 22) % (w + 260)) - 130;
    ctx.fillStyle = "rgba(22, 54, 72, 0.08)";
    ctx.beginPath();
    ctx.ellipse(cloudX, h * 0.36, 95, 34, -0.15, 0, Math.PI * 2);
    ctx.ellipse(cloudX + 52, h * 0.39, 68, 26, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 8. Seasonal Ambient Particles
    ctx.save();
    ctx.fillStyle = pal.particle;
    ctx.globalAlpha = 0.72;
    for (var ai = 0; ai < state.ambient.length; ai++) {
      var ap = state.ambient[ai];
      ctx.beginPath();
      ctx.arc((ap.x / 720) * w, (ap.y / 500) * h, ap.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 9. Action Particles
    for (var pi = 0; pi < state.particles.length; pi++) {
      var p = state.particles[pi];
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 10. Floating Resource Popups
    ctx.save();
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    for (var fi = 0; fi < state.floats.length; fi++) {
      var fl = state.floats[fi];
      ctx.globalAlpha = Math.max(0, fl.life / fl.maxLife);
      ctx.fillStyle = "rgba(42,30,20,0.75)";
      ctx.fillText(fl.text, fl.x + 1, fl.y + 1);
      ctx.fillStyle = fl.color;
      ctx.fillText(fl.text, fl.x, fl.y);
    }
    ctx.restore();
  }

  function drawBuoy(ctx, x, y, cell, tSec, canAfford, seed) {
    var bob = Math.sin(tSec * 2.8 + seed) * 2.5;
    var cx = x + cell * 0.5;
    var cy = y + cell * 0.5 + bob;
    var r = cell * 0.28;

    // Water ripple ring
    ctx.save();
    ctx.strokeStyle = canAfford ? "rgba(255,244,180,0.62)" : "rgba(255,255,255,0.3)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 5, r + 4 + Math.sin(tSec * 3 + seed) * 1.5, (r + 4) * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Buoy body
    ctx.fillStyle = canAfford ? "#FFF9EC" : "rgba(255,249,236,0.72)";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = canAfford ? "#D96B43" : "#7F98A8";
    ctx.stroke();

    // Plus sign
    ctx.fillStyle = canAfford ? "#B84E28" : "#5B7484";
    ctx.fillRect(cx - 5, cy - 1.5, 10, 3);
    ctx.fillRect(cx - 1.5, cy - 5, 3, 10);
    ctx.restore();
  }

  function drawTileContent(ctx, tile, x, y, cell, pal, tSec) {
    var cx = x + cell * 0.5;
    var cy = y + cell * 0.5;
    var wobbleX = tile.wobble > 0 ? Math.sin(tile.wobble * 28) * 3.2 : 0;

    ctx.save();
    ctx.translate(cx + wobbleX, cy);
    ctx.scale(tile.popScale, tile.popScale);

    if (tile.kind === "crop") {
      // Tilled soil bed
      ctx.fillStyle = "#8C5A2B";
      roundRect(ctx, -cell * 0.36, -cell * 0.3, cell * 0.72, cell * 0.62, 6);
      ctx.fill();
      ctx.fillStyle = "#734620";
      ctx.fillRect(-cell * 0.28, -cell * 0.14, cell * 0.56, 3);
      ctx.fillRect(-cell * 0.28, cell * 0.08, cell * 0.56, 3);

      if (tile.stage === 0) {
        ctx.fillStyle = "#8BD468";
        ctx.beginPath();
        ctx.arc(-4, -2, 3.5, 0, Math.PI * 2);
        ctx.arc(4, 1, 3.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (tile.stage === 1) {
        ctx.fillStyle = "#48A84C";
        ctx.beginPath();
        ctx.ellipse(-5, -3, 6, 4, -0.4, 0, Math.PI * 2);
        ctx.ellipse(5, -3, 6, 4, 0.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Ripe glowing crop!
        var sway = Math.sin(tSec * 3.2 + tile.c + tile.r) * 1.4;
        ctx.translate(sway, 0);
        if (tile.cropType === "strawberry") {
          ctx.fillStyle = "#E1444D";
          ctx.beginPath();
          ctx.arc(0, 1, cell * 0.19, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#3C9A46";
          ctx.beginPath();
          ctx.ellipse(0, -cell * 0.15, 7, 3.5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (tile.cropType === "wheat") {
          ctx.fillStyle = "#F2B705";
          ctx.beginPath();
          ctx.ellipse(-4, -2, 4, 9, -0.2, 0, Math.PI * 2);
          ctx.ellipse(4, -2, 4, 9, 0.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Golden turnip
          ctx.fillStyle = "#F7C948";
          ctx.beginPath();
          ctx.arc(0, 2, cell * 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#3FA14B";
          ctx.beginPath();
          ctx.ellipse(-4, -cell * 0.16, 5, 3, -0.5, 0, Math.PI * 2);
          ctx.ellipse(4, -cell * 0.16, 5, 3, 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
        // Ripe sparkle star
        var sp = 0.55 + 0.45 * Math.sin(tSec * 4.5 + tile.r * 2);
        ctx.fillStyle = "rgba(255,250,210," + sp.toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(cell * 0.18, -cell * 0.18, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (tile.kind === "tree") {
      // Ground shadow
      ctx.fillStyle = "rgba(35,58,42,0.24)";
      ctx.beginPath();
      ctx.ellipse(0, cell * 0.24, cell * 0.28, cell * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();
      // Trunk
      ctx.fillStyle = "#6F4726";
      ctx.fillRect(-4.5, 0, 9, cell * 0.25);
      // Layered foliage
      ctx.fillStyle = pal.treeLeaf;
      ctx.beginPath();
      ctx.arc(0, -cell * 0.08, cell * 0.29, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.treeHi;
      ctx.beginPath();
      ctx.arc(-4, -cell * 0.16, cell * 0.17, 0, Math.PI * 2);
      ctx.fill();
    } else if (tile.kind === "stump") {
      ctx.fillStyle = "#7D522D";
      ctx.beginPath();
      ctx.ellipse(0, 6, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#D4B185";
      ctx.beginPath();
      ctx.ellipse(0, 4, 6, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (tile.kind === "rock") {
      ctx.fillStyle = "rgba(35,58,42,0.22)";
      ctx.beginPath();
      ctx.ellipse(0, cell * 0.2, cell * 0.26, cell * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#7C8B99";
      ctx.beginPath();
      ctx.moveTo(-13, 10);
      ctx.lineTo(-10, -8);
      ctx.lineTo(3, -12);
      ctx.lineTo(14, -2);
      ctx.lineTo(12, 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#B4C2CF";
      ctx.beginPath();
      ctx.moveTo(-8, -6);
      ctx.lineTo(3, -10);
      ctx.lineTo(6, 0);
      ctx.lineTo(-5, 2);
      ctx.closePath();
      ctx.fill();
      // Ore fleck
      ctx.fillStyle = "#F2B705";
      ctx.fillRect(3, -2, 4, 3);
    } else if (tile.kind === "pebble") {
      ctx.fillStyle = "#94A3B8";
      ctx.beginPath();
      ctx.arc(-4, 5, 4, 0, Math.PI * 2);
      ctx.arc(5, 7, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (tile.kind === "flower") {
      ctx.fillStyle = "#FFF9EC";
      ctx.beginPath();
      ctx.arc(-6, -3, 3.2, 0, Math.PI * 2);
      ctx.arc(6, 4, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F2B705";
      ctx.beginPath();
      ctx.arc(-6, -3, 1.5, 0, Math.PI * 2);
      ctx.arc(6, 4, 1.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (tile.kind === "cottage") {
      // Cozy terracotta-roof cottage
      ctx.fillStyle = "rgba(35,58,42,0.26)";
      ctx.beginPath();
      ctx.ellipse(0, cell * 0.28, cell * 0.4, cell * 0.15, 0, 0, Math.PI * 2);
      ctx.fill();
      // Walls
      ctx.fillStyle = "#F9F2DF";
      roundRect(ctx, -cell * 0.34, -cell * 0.08, cell * 0.68, cell * 0.38, 4);
      ctx.fill();
      // Door
      ctx.fillStyle = "#7D4E27";
      roundRect(ctx, -5, cell * 0.06, 10, cell * 0.24, 3);
      ctx.fill();
      // Chimney & puff
      ctx.fillStyle = "#8C5A2B";
      ctx.fillRect(cell * 0.14, -cell * 0.34, 7, 13);
      var puff = (tSec * 14) % 16;
      ctx.fillStyle = "rgba(255,255,255," + (0.65 - puff / 26).toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(cell * 0.17 + Math.sin(tSec * 2) * 3, -cell * 0.38 - puff, 4 + puff * 0.15, 0, Math.PI * 2);
      ctx.fill();
      // Roof
      ctx.fillStyle = "#D96B43";
      ctx.beginPath();
      ctx.moveTo(-cell * 0.42, -cell * 0.05);
      ctx.lineTo(0, -cell * 0.42);
      ctx.lineTo(cell * 0.42, -cell * 0.05);
      ctx.closePath();
      ctx.fill();
    } else if (tile.kind === "hearth") {
      // Stone Hearth Oven
      ctx.fillStyle = "rgba(35,58,42,0.24)";
      ctx.beginPath();
      ctx.ellipse(0, cell * 0.24, cell * 0.34, cell * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#B09E8B";
      ctx.beginPath();
      ctx.arc(0, 4, cell * 0.3, Math.PI, 0);
      ctx.lineTo(cell * 0.3, cell * 0.22);
      ctx.lineTo(-cell * 0.3, cell * 0.22);
      ctx.closePath();
      ctx.fill();
      // Warm oven glow
      ctx.fillStyle = "#F59E0B";
      ctx.beginPath();
      ctx.arc(0, 12, 6, Math.PI, 0);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFoxVillager(ctx, x, y, cell, tSec, heartTimer) {
    var hop = Math.abs(Math.sin(tSec * 3.5)) * 2.5;
    ctx.save();
    ctx.translate(x, y - hop);
    ctx.fillStyle = "rgba(35,58,42,0.24)";
    ctx.beginPath();
    ctx.ellipse(0, 11 + hop, 10, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Fox body
    ctx.fillStyle = "#E07A38";
    ctx.beginPath();
    ctx.arc(0, 2, 9, 0, Math.PI * 2);
    ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.moveTo(-7, -3);
    ctx.lineTo(-10, -12);
    ctx.lineTo(-2, -6);
    ctx.moveTo(7, -3);
    ctx.lineTo(10, -12);
    ctx.lineTo(2, -6);
    ctx.fill();
    // Cream cheeks
    ctx.fillStyle = "#FFF6E5";
    ctx.beginPath();
    ctx.ellipse(0, 5, 6, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Eyes
    ctx.fillStyle = "#2A1E14";
    ctx.fillRect(-4, 0, 2, 2.5);
    ctx.fillRect(2, 0, 2, 2.5);
    // Heart bubble if tapped
    if (heartTimer > 0) {
      ctx.fillStyle = "#FFF9EC";
      roundRect(ctx, -11, -28, 22, 16, 6);
      ctx.fill();
      ctx.fillStyle = "#E1444D";
      ctx.font = "700 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("♥", 0, -16);
    }
    ctx.restore();
  }

  function drawGardener(ctx, x, y, cell, bounce) {
    var lift = Math.sin(bounce * Math.PI) * 7;
    ctx.save();
    ctx.translate(x, y - lift);
    ctx.fillStyle = "rgba(35,58,42,0.28)";
    ctx.beginPath();
    ctx.ellipse(0, 12 + lift, 11, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Tunic
    ctx.fillStyle = "#2E8B57";
    roundRect(ctx, -7, 1, 14, 11, 4);
    ctx.fill();
    // Head
    ctx.fillStyle = "#FFE1C4";
    ctx.beginPath();
    ctx.arc(0, -4, 7.5, 0, Math.PI * 2);
    ctx.fill();
    // Straw Sun Hat
    ctx.fillStyle = "#F2C94C";
    ctx.beginPath();
    ctx.ellipse(0, -8, 12, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -10, 6.5, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#D96B43";
    ctx.fillRect(-6, -10, 12, 2.2);
    ctx.restore();
  }

  function renderPostcardDataUrl(state, labels) {
    var W = 1080;
    var H = 1920;
    var off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    var ctx = off.getContext("2d");
    var pal = SEASONS[state.season] || SEASONS.spring;

    // Background sunlit sea gradient
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, pal.seaTop);
    bg.addColorStop(0.58, pal.seaBot);
    bg.addColorStop(1, "#3D2717");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Header badge
    ctx.fillStyle = "#5A3B22";
    roundRect(ctx, 72, 84, W - 144, 152, 28);
    ctx.fill();
    ctx.strokeStyle = "#8C5A2B";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = "#FFF9EC";
    ctx.font = '700 62px "Fredoka", sans-serif';
    ctx.textAlign = "left";
    ctx.fillText("Clovri", 120, 178);

    ctx.fillStyle = "#F2C94C";
    ctx.font = '700 34px "JetBrains Mono", monospace';
    ctx.textAlign = "right";
    ctx.fillText(labels.seasonName.toUpperCase() + " · " + state.landCount + "/" + MAX_WORLD_TILES, W - 120, 174);

    // Island Snapshot Frame
    var snap = document.createElement("canvas");
    snap.width = 720;
    snap.height = 500;
    drawScene(snap.getContext("2d"), state, 720, 500);

    ctx.save();
    roundRect(ctx, 72, 286, W - 144, 920, 32);
    ctx.clip();
    ctx.drawImage(snap, 72, 286, W - 144, 920);
    ctx.restore();
    ctx.strokeStyle = "#FFF9EC";
    ctx.lineWidth = 8;
    roundRect(ctx, 72, 286, W - 144, 920, 32);
    ctx.stroke();

    // Honey-Oak Postcard Stats Card
    ctx.fillStyle = "#F9F2DF";
    roundRect(ctx, 72, 1256, W - 144, 460, 30);
    ctx.fill();
    ctx.strokeStyle = "#8C5A2B";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = "#2A1E14";
    ctx.font = '700 44px "Fredoka", sans-serif';
    ctx.textAlign = "left";
    ctx.fillText(labels.postcardTitle, 124, 1344);

    var stats = [
      [labels.coins, String(state.coins)],
      [labels.wood, String(state.wood)],
      [labels.stone, String(state.stone)],
      [labels.tiles, state.landCount + "/" + MAX_WORLD_TILES],
    ];
    for (var i = 0; i < stats.length; i++) {
      var bx = 124 + (i % 2) * 430;
      var by = 1396 + Math.floor(i / 2) * 130;
      ctx.fillStyle = "#FFF9EC";
      roundRect(ctx, bx, by, 392, 102, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(90,59,34,0.22)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#6B5642";
      ctx.font = '600 24px "Instrument Sans", sans-serif';
      ctx.fillText(stats[i][0], bx + 24, by + 38);
      ctx.fillStyle = "#2A1E14";
      ctx.font = '700 40px "JetBrains Mono", monospace';
      ctx.fillText(stats[i][1], bx + 24, by + 84);
    }

    // Footer stamp
    ctx.fillStyle = "#FFF9EC";
    ctx.font = '700 32px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("devluce-studio.web.app/clovri", W / 2, 1824);

    return off.toDataURL("image/png");
  }

  root.ClovriEngine = {
    GRID_COLS: GRID_COLS,
    GRID_ROWS: GRID_ROWS,
    MAX_WORLD_TILES: MAX_WORLD_TILES,
    EXPAND_COIN_COST: EXPAND_COIN_COST,
    EXPAND_WOOD_COST: EXPAND_WOOD_COST,
    SESSION_SEC: SESSION_SEC,
    SEASONS: SEASONS,
    createAudio: createAudio,
    createInitialState: createInitialState,
    tileMetrics: tileMetrics,
    isExpandableBuoy: isExpandableBuoy,
    interactTile: interactTile,
    stepState: stepState,
    drawScene: drawScene,
    renderPostcardDataUrl: renderPostcardDataUrl,
  };
})(window);
