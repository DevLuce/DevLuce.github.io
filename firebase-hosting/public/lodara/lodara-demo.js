/* Lodara — 8×20 lantern-mining browser demo (strata 1–2 only).
 * Vanilla Canvas 2D, no libraries, no network calls, no cookies, no storage.
 * Rules mirror the app engine (5be2e8c): Mossy Loam 3 hits, Slate Shale 6 hits with a T1 pickaxe,
 * veins take ceil(1.5 × rock), each vein yields 1–2 ore, 3 ore smelt into 1 ingot.
 * The cutaway poster follows src/poster/posterLayout.ts (1080 × 1920, 180 px safe margins).
 */
(function () {
  'use strict';

  var root = document.getElementById('lodara-demo');
  if (!root) return;
  var T = {};
  try { T = JSON.parse(document.getElementById('lodara-i18n').textContent); } catch (e) { T = {}; }
  function t(key, p) {
    var s = T[key] != null ? String(T[key]) : key;
    if (p) for (var k in p) s = s.split('{' + k + '}').join(p[k]);
    return s;
  }
  var LANG = document.documentElement.lang || 'en';
  function nf(n) { try { return new Intl.NumberFormat(LANG).format(n); } catch (e) { return String(n); } }

  /* ---------- constants (app tokens) ---------- */
  var COLS = 8, ROWS = 20, ENTRY = 3, SKY_ROWS = 3, LOCK_ROWS = 2;
  var OIL_MS = 60000;
  var STRATA = [
    { first: 0, last: 11, hp: 3, ambient: 0.22, base: '#5B4330', shade: '#46331F', accent: '#D9804A', glow: '#FFB27A', tile: 'tile-s1-loam' },
    { first: 12, last: 23, hp: 6, ambient: 0.15, base: '#3D4552', shade: '#2E343E', accent: '#B06A4B', glow: '#C8CDD4', tile: 'tile-s2-slate' },
    { first: 24, last: 35, hp: 12, ambient: 0.10, base: '#23332F', shade: '#18241F', accent: '#2FD08A', glow: '#8CF5C6', tile: 'tile-s3-geode' }
  ];
  var W = {
    skyTop: '#2A2140', skyHorizon: '#8A4E5A', sunset: '#E79A6B', star: '#F2E8DA', dark: '#0A0705', soot: '#2B1A14',
    bone: '#F2E8DA', ash: '#B8A693', lantern: '#FFB648', lanternDeep: '#E08A1E', slab: '#221A15', chisel: '#4A3A2E', starlight: '#B9C6FF'
  };
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function stratumOf(row) { return row < 12 ? 0 : row < 24 ? 1 : 2; }

  /* ---------- images ---------- */
  var IMG_BASE = root.getAttribute('data-img') || '/lodara/img/';
  var NAMES = ['tile-s1-loam', 'tile-s2-slate', 'tile-s3-geode', 'vein-copper', 'vein-iron', 'prop-ladder', 'prop-wall-lantern',
    'miner-idle', 'miner-dig-down', 'miner-dig-side-a', 'miner-climb', 'item-ore-copper', 'item-ore-iron', 'item-ingot-copper',
    'item-ingot-iron', 'surface-glasshouse', 'surface-headframe', 'surface-forge'];
  var IM = {};
  var loaded = 0;
  NAMES.forEach(function (n) {
    var im = new Image();
    im.decoding = 'async';
    im.onload = im.onerror = function () { loaded += 1; if (loaded === NAMES.length) requestDraw(); };
    im.src = IMG_BASE + n + '.webp';
    IM[n] = im;
  });
  function ok(im) { return im && im.complete && im.naturalWidth > 0; }

  /* ---------- seeded shaft (fixed seed) ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var x = Math.imul(a ^ (a >>> 15), 1 | a);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  var cells;
  function buildShaft() {
    var rng = mulberry32(0x10da7a);
    cells = [];
    for (var i = 0; i < COLS * ROWS; i++) cells.push({ ore: 0, qty: 0, hp: 0, max: 0, dug: false, ladder: false, lamp: false, variant: 0 });
    // composition: loam 96 cells → 14 copper veins; slate rows 12–19 (64 cells) → 8 iron + 3 copper
    function place(r0, r1, ore, count) {
      var n = 0, guard = 0;
      while (n < count && guard++ < 999) {
        var r = r0 + Math.floor(rng() * (r1 - r0 + 1));
        var c = Math.floor(rng() * COLS);
        var cell = cells[r * COLS + c];
        if (cell.ore || (c === ENTRY && r < 2)) continue;
        cell.ore = ore; cell.qty = 1 + Math.floor(rng() * 2); n++;
      }
    }
    place(0, 11, 1, 14);
    place(12, 19, 2, 8);
    place(12, 19, 1, 3);
    for (var j = 0; j < cells.length; j++) {
      var row = Math.floor(j / COLS);
      var base = STRATA[stratumOf(row)].hp;
      var hp = cells[j].ore ? Math.ceil(base * 1.5) : base;
      cells[j].hp = cells[j].max = hp;
      cells[j].variant = Math.floor(rng() * 8);
    }
  }

  /* ---------- state ---------- */
  var S;
  var day = 1, pickTier = 1;
  function reset() {
    buildShaft();
    S = {
      phase: 'ready', col: ENTRY, row: -1, fromCol: ENTRY, fromRow: -1, moveT: 1, pose: 'idle', face: 1,
      oil: OIL_MS, started: false, deepest: -1, ore: { copper: 0, iron: 0 }, bars: { copper: 0, iron: 0 },
      lamps: [], parts: [], shake: 0, toast: '', toastT: 0, lastHit: 0, hitAnim: 0, camY: -SKY_ROWS, climbing: false
    };
    setPhase('ready');
    updateHud(true);
  }

  /* ---------- DOM ---------- */
  var canvas = root.querySelector('canvas');
  var ctx = canvas.getContext('2d');
  var hudOil = root.querySelector('[data-hud="oil"]');
  var hudOilBar = root.querySelector('[data-hud="oilbar"]');
  var hudDepth = root.querySelector('[data-hud="depth"]');
  var hudCu = root.querySelector('[data-hud="copper"]');
  var hudFe = root.querySelector('[data-hud="iron"]');
  var hudTier = root.querySelector('[data-hud="tier"]');
  var live = root.querySelector('[data-role="live"]');
  var upBtn = root.querySelector('[data-role="go-up"]');
  var panels = {
    ready: root.querySelector('[data-panel="ready"]'),
    forge: root.querySelector('[data-panel="forge"]'),
    poster: root.querySelector('[data-panel="poster"]')
  };
  var toastEl = root.querySelector('[data-role="toast"]');

  function setPhase(p) {
    S.phase = p;
    root.setAttribute('data-phase', p);
    for (var k in panels) if (panels[k]) panels[k].hidden = k !== p;
    if (upBtn) upBtn.disabled = p !== 'dig' || S.row < 0;
  }

  var lastLive = '';
  function updateHud(force) {
    var secs = Math.ceil(S.oil / 1000);
    if (hudOil) hudOil.textContent = t('oil_s', { s: nf(secs) });
    if (hudOilBar) hudOilBar.style.transform = 'scaleX(' + Math.max(0, S.oil / OIL_MS).toFixed(3) + ')';
    if (hudDepth) hudDepth.textContent = '−' + nf(Math.max(0, S.row + 1)) + ' m';
    if (hudCu) hudCu.textContent = nf(S.ore.copper);
    if (hudFe) hudFe.textContent = nf(S.ore.iron);
    if (hudTier) hudTier.textContent = 'T' + pickTier;
    root.classList.toggle('is-low-oil', S.phase === 'dig' && S.started && S.oil < 10000);
    if (upBtn) upBtn.disabled = S.phase !== 'dig' || S.row < 0;
    var msg = t('live', { m: nf(Math.max(0, S.deepest + 1)), cu: nf(S.ore.copper), fe: nf(S.ore.iron) });
    if (live && (force || msg !== lastLive)) { live.textContent = msg; lastLive = msg; }
  }

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    S.toastT = performance.now() + 2600;
  }

  /* ---------- sizing ---------- */
  var tile = 48, viewRows = 12, dpr = 1, cw = 384, ch = 576;
  var scene = document.createElement('canvas'), sctx = scene.getContext('2d');
  var mask = document.createElement('canvas'), mctx = mask.getContext('2d');
  var lit = document.createElement('canvas'), lctx = lit.getContext('2d');
  function resize() {
    var w = canvas.parentNode.clientWidth || 384;
    tile = Math.max(32, Math.min(60, Math.floor(w / COLS)));
    cw = tile * COLS;
    ch = tile * viewRows;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.width = cw + 'px';
    canvas.style.height = ch + 'px';
    [canvas, scene, mask, lit].forEach(function (c) { c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); });
    requestDraw();
  }

  /* ---------- input ---------- */
  var holdTimer = null, holdDir = null;
  function dirTo(c, r) {
    var dc = c - S.col, dr = r - S.row;
    if (dc === 0 && dr === 0) return null;
    if (S.row < 0) return dr > 0 ? [0, 1] : null; // from the surface you can only dig down the shaft mouth
    if (Math.abs(dr) >= Math.abs(dc)) return [0, dr > 0 ? 1 : -1];
    return [dc > 0 ? 1 : -1, 0];
  }
  function cellFromEvent(ev) {
    var rect = canvas.getBoundingClientRect();
    var x = (ev.clientX - rect.left) / rect.width * cw;
    var y = (ev.clientY - rect.top) / rect.height * ch;
    return { c: Math.floor(x / tile), r: Math.floor(y / tile + S.camY) };
  }
  function startPlay() {
    if (S.phase !== 'ready') return;
    setPhase('dig');
    canvas.focus({ preventScroll: true });
    toast(t('hint_dig'));
  }
  canvas.addEventListener('pointerdown', function (ev) {
    if (S.phase === 'ready') { startPlay(); }
    if (S.phase !== 'dig') return;
    ev.preventDefault();
    try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
    var p = cellFromEvent(ev);
    var d = dirTo(p.c, p.r);
    if (!d) return;
    holdDir = d;
    act(d);
    clearInterval(holdTimer);
    holdTimer = setInterval(function () { if (holdDir && S.phase === 'dig') act(holdDir); }, 140);
  });
  function endHold() { clearInterval(holdTimer); holdTimer = null; holdDir = null; }
  canvas.addEventListener('pointerup', endHold);
  canvas.addEventListener('pointercancel', endHold);
  canvas.addEventListener('lostpointercapture', endHold);
  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  canvas.addEventListener('keydown', function (ev) {
    var k = ev.key, d = null;
    if (k === 'ArrowDown' || k === ' ' || k === 'Spacebar') d = [0, 1];
    else if (k === 'ArrowUp') d = [0, -1];
    else if (k === 'ArrowLeft') d = [-1, 0];
    else if (k === 'ArrowRight') d = [1, 0];
    else if (k === 'Enter' && S.phase === 'ready') { startPlay(); ev.preventDefault(); return; }
    if (!d) return;
    ev.preventDefault();
    if (S.phase === 'ready') startPlay();
    if (S.phase !== 'dig') return;
    if (S.row < 0 && d[1] !== 1) return;
    act(d);
  });
  root.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-action]');
    if (!b) return;
    var a = b.getAttribute('data-action');
    if (a === 'start') startPlay();
    else if (a === 'go-up') goUp(false);
    else if (a === 'poster') makePoster();
    else if (a === 'again') { day += 1; reset(); startPlay(); }
  });

  /* ---------- actions ---------- */
  function act(d) {
    var now = performance.now();
    if (S.moveT < 1 || S.climbing) return;
    if (now - S.lastHit < 115) return;
    var nc = S.col + d[0], nr = S.row + d[1];
    if (nc < 0 || nc >= COLS || nr < -1) return;
    if (nr === -1) { if (S.row === 0 && S.col === ENTRY) { goUp(false); } return; }
    if (S.row === -1 && !(nc === ENTRY && nr === 0)) return;
    if (nr >= ROWS) { S.lastHit = now; toast(t('toast_locked')); bump(); return; }
    if (!S.started) { S.started = true; S.startAt = now; }
    S.face = d[0] !== 0 ? d[0] : S.face;
    var cell = cells[nr * COLS + nc];
    if (cell.dug) { move(nc, nr, d); return; }
    S.lastHit = now;
    S.pose = d[1] > 0 ? 'dig-down' : d[1] < 0 ? 'climb' : 'dig-side';
    S.hitAnim = now;
    var power = pickTier >= 2 ? 2 : 1;
    cell.hp = Math.max(0, cell.hp - power);
    shards(nc, nr, 3);
    if (!reduceMotion) S.shake = 3;
    if (cell.hp === 0) breakCell(nc, nr, cell, d);
    requestDraw();
  }
  function bump() { if (!reduceMotion) S.shake = 4; requestDraw(); }
  function breakCell(c, r, cell, d) {
    cell.dug = true;
    shards(c, r, 8);
    if (cell.ore) {
      var key = cell.ore === 1 ? 'copper' : 'iron';
      S.ore[key] += cell.qty;
      S.parts.push({ kind: 'pick', x: c + 0.5, y: r + 0.4, vy: -1.2, life: 900, born: performance.now(), ore: key, qty: cell.qty });
    }
    if (d[1] > 0) move(c, r, d); // gravity: step into the hole you opened below you
    updateHud();
  }
  function move(c, r, d) {
    S.fromCol = S.col; S.fromRow = S.row; S.col = c; S.row = r; S.moveT = 0; S.moveStart = performance.now();
    if (d[1] !== 0) {
      cells[r * COLS + c].ladder = true;
      if (S.fromRow >= 0) cells[S.fromRow * COLS + S.fromCol].ladder = true;
    }
    S.pose = d[1] !== 0 ? 'climb' : 'idle';
    if (r > S.deepest) {
      S.deepest = r;
      if ((r + 1) % 4 === 0 && !cells[r * COLS + c].lamp) { cells[r * COLS + c].lamp = true; S.lamps.push(r * COLS + c); }
      if (r === 12) toast(t('toast_layer2'));
    }
    if (upBtn) upBtn.disabled = false;
    updateHud();
  }
  function shards(c, r, n) {
    if (reduceMotion) return;
    var st = STRATA[stratumOf(r)];
    for (var i = 0; i < n; i++) {
      S.parts.push({ kind: 'shard', x: c + 0.5, y: r + 0.5, vx: (Math.random() - 0.5) * 4, vy: -Math.random() * 3.5, life: 420 + Math.random() * 260, born: performance.now(), color: Math.random() < 0.5 ? st.accent : st.glow });
    }
    if (S.parts.length > 120) S.parts.splice(0, S.parts.length - 120);
  }

  /* ---------- return & forge ---------- */
  function goUp(dry) {
    if (S.phase !== 'dig' || S.climbing) return;
    endHold();
    S.climbing = true;
    S.climbFrom = S.row;
    S.climbStart = performance.now();
    S.pose = 'climb';
    if (dry) toast(t('toast_dry'));
    if (upBtn) upBtn.disabled = true;
  }
  function finishClimb() {
    S.climbing = false; S.row = -1; S.col = ENTRY; S.moveT = 1; S.pose = 'idle';
    openForge();
  }
  var forgeTimer = null;
  function openForge() {
    setPhase('forge');
    var f = panels.forge;
    var cuIn = S.ore.copper, feIn = S.ore.iron;
    var cuBars = Math.floor(cuIn / 3), feBars = Math.floor(feIn / 3);
    var steps = [];
    for (var i = 0; i < feBars; i++) steps.push('iron');
    for (var j = 0; j < cuBars; j++) steps.push('copper');
    var oreLeft = { copper: cuIn, iron: feIn };
    var set = function (sel, v) { var el = f.querySelector(sel); if (el) el.textContent = v; };
    var renderForge = function () {
      set('[data-f="ore-copper"]', nf(oreLeft.copper));
      set('[data-f="ore-iron"]', nf(oreLeft.iron));
      set('[data-f="bar-copper"]', nf(S.bars.copper));
      set('[data-f="bar-iron"]', nf(S.bars.iron));
    };
    S.bars = { copper: 0, iron: 0 };
    renderForge();
    var tierEl = f.querySelector('[data-f="tier"]');
    var noteEl = f.querySelector('[data-f="note"]');
    var actions = f.querySelector('[data-f="actions"]');
    if (actions) actions.hidden = true;
    if (tierEl) { tierEl.textContent = t('pick_tier', { a: pickTier, b: pickTier }); tierEl.classList.remove('is-up'); }
    if (noteEl) noteEl.textContent = t('forge_smelting');
    f.classList.add('is-burning');
    clearInterval(forgeTimer);
    var k = 0;
    var gap = reduceMotion ? 60 : 420;
    forgeTimer = setInterval(function () {
      if (k < steps.length) {
        var o = steps[k++];
        oreLeft[o] -= 3; S.bars[o] += 1;
        renderForge();
        return;
      }
      clearInterval(forgeTimer);
      f.classList.remove('is-burning');
      var made = S.bars.copper + S.bars.iron;
      if (made > 0 && pickTier < 5) {
        var before = pickTier;
        pickTier += 1;
        if (tierEl) { tierEl.textContent = t('pick_tier', { a: before, b: pickTier }); tierEl.classList.add('is-up'); }
        if (noteEl) noteEl.textContent = t('forge_up', { n: nf(made) });
      } else if (noteEl) {
        noteEl.textContent = made > 0 ? t('forge_up', { n: nf(made) }) : t('forge_none');
      }
      S.ore = oreLeft;
      updateHud(true);
      if (actions) actions.hidden = false;
      var pb = f.querySelector('[data-action="poster"]');
      if (pb) pb.focus({ preventScroll: true });
    }, gap);
  }

  /* ---------- poster (1080 × 1920, app CutawayPoster layout) ---------- */
  var posterURL = null;
  function posterLayout(deepestRow) {
    var rowsShown = Math.max(4, Math.min(60, deepestRow + 1 + 2));
    var cell = Math.min(60, Math.floor(1200 / Math.max(1, rowsShown)));
    var rowsDrawn = Math.max(rowsShown, Math.min(60, Math.ceil(1200 / cell)));
    var shaftW = cell * COLS;
    var shaftX = Math.floor((1080 - shaftW) / 2);
    var surfaceTop = 180 + 96, surfaceH = 150, shaftTop = surfaceTop + surfaceH;
    return { rowsShown: rowsShown, rowsDrawn: rowsDrawn, cell: cell, shaftW: shaftW, shaftX: shaftX, headerY: 180, headerH: 64,
      signatureY: 246, signatureH: 30, surfaceTop: surfaceTop, surfaceH: surfaceH, shaftTop: shaftTop, shaftBottom: shaftTop + 1200,
      unexploredTop: Math.min(shaftTop + 1200, shaftTop + rowsShown * cell), panelTop: 1920 - 180 - 112, panelH: 112 };
  }
  function fontReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load('800 54px LodaraDisplay', t('poster_title')),
      document.fonts.load('500 26px LodaraMono', '0123456789m')
    ]).catch(function () {});
  }
  function makePoster() {
    var btn = panels.forge.querySelector('[data-action="poster"]');
    if (btn) btn.disabled = true;
    fontReady().then(function () {
      var pc = document.createElement('canvas');
      pc.width = 1080; pc.height = 1920;
      drawPoster(pc.getContext('2d'));
      var done = function (blob) {
        if (btn) btn.disabled = false;
        if (!blob) return;
        if (posterURL) URL.revokeObjectURL(posterURL);
        posterURL = URL.createObjectURL(blob);
        setPhase('poster');
        var img = panels.poster.querySelector('img');
        var a = panels.poster.querySelector('a[data-role="save"]');
        var depth = Math.max(0, S.deepest + 1);
        if (img) { img.src = posterURL; img.alt = t('poster_alt', { day: nf(day), m: nf(depth) }); }
        if (a) { a.href = posterURL; a.setAttribute('download', 'lodara-day' + day + '-' + depth + 'm.png'); a.focus({ preventScroll: true }); }
      };
      if (pc.toBlob) pc.toBlob(done, 'image/png');
      else done(null);
    });
  }
  function drawImg(g, im, x, y, w, h) { if (ok(im)) g.drawImage(im, x, y, w, h); }
  function drawPoster(g) {
    var L = posterLayout(Math.max(0, S.deepest));
    var c = L.cell;
    g.fillStyle = W.dark; g.fillRect(0, 0, 1080, 1920);
    var sky = g.createLinearGradient(0, 0, 0, L.shaftTop);
    sky.addColorStop(0, W.skyTop); sky.addColorStop(1, W.skyHorizon);
    g.fillStyle = sky; g.fillRect(0, 0, 1080, L.shaftTop);
    var rs = mulberry32(0x57a2 + day);
    g.fillStyle = 'rgba(242,232,218,0.45)';
    for (var i = 0; i < 46; i++) g.fillRect(rs() * 1080, rs() * L.surfaceTop * 0.9, 3, 3);
    var ground = L.shaftTop, hfH = L.surfaceH, hfW = hfH * (384 / 960);
    var ghH = L.surfaceH * 0.92, ghW = ghH * (576 / 960), fgH = L.surfaceH * 0.86, fgW = fgH * (576 / 864);
    drawImg(g, IM['surface-glasshouse'], Math.max(40, L.shaftX - ghW - 40), ground - ghH, ghW, ghH);
    drawImg(g, IM['surface-headframe'], L.shaftX + (ENTRY + 0.5) * c - hfW / 2, ground - hfH, hfW, hfH);
    drawImg(g, IM['surface-forge'], Math.min(1080 - 40 - fgW, L.shaftX + L.shaftW + 40), ground - fgH, fgW, fgH);
    var startCol = -Math.ceil(L.shaftX / c), endCol = COLS + Math.ceil((1080 - L.shaftX - L.shaftW) / c);
    g.save();
    g.beginPath(); g.rect(0, L.shaftTop, 1080, 1200); g.clip();
    for (var row = 0; row < L.rowsDrawn; row++) {
      var st = stratumOf(row), y = L.shaftTop + row * c, tl = IM[STRATA[st].tile];
      var unexplored = row >= L.rowsShown || row >= ROWS;
      for (var col = startCol; col < endCol; col++) {
        var x = L.shaftX + col * c;
        drawImg(g, tl, x, y, c, c);
        if (unexplored) continue;
        var inShaft = col >= 0 && col < COLS;
        var cell = inShaft ? cells[row * COLS + col] : null;
        if (cell && cell.dug) {
          g.fillStyle = 'rgba(10,7,5,0.62)'; g.fillRect(x, y, c, c);
          if (cell.ladder) drawImg(g, IM['prop-ladder'], x + c * 0.18, y, c * 0.64, c);
        }
      }
      if (unexplored) { g.fillStyle = 'rgba(10,7,5,0.8)'; g.fillRect(0, y, 1080, c); }
      if (row > 0 && stratumOf(row - 1) !== st) {
        g.fillStyle = hexA(STRATA[st].accent, unexplored ? 0.35 : 0.8); g.fillRect(0, y - 1.5, 1080, 3);
      }
    }
    if (L.unexploredTop < L.shaftBottom) {
      var eg = g.createLinearGradient(0, L.unexploredTop - c, 0, L.unexploredTop);
      eg.addColorStop(0, 'rgba(10,7,5,0)'); eg.addColorStop(1, 'rgba(10,7,5,0.8)');
      g.fillStyle = eg; g.fillRect(0, L.unexploredTop - c, 1080, c);
      g.fillStyle = 'rgba(242,232,218,0.28)';
      for (var sx = 0; sx < 1080; sx += 24) g.fillRect(sx, L.unexploredTop - 1, 12, 2);
    }
    g.restore();
    var side = L.shaftX;
    if (side > 0) {
      var lg = g.createLinearGradient(0, 0, side, 0);
      lg.addColorStop(0, 'rgba(10,7,5,0.9)'); lg.addColorStop(1, 'rgba(10,7,5,0.2)');
      g.fillStyle = lg; g.fillRect(0, L.shaftTop, side, 1200);
      var rx = L.shaftX + L.shaftW, rg = g.createLinearGradient(rx, 0, 1080, 0);
      rg.addColorStop(0, 'rgba(10,7,5,0.2)'); rg.addColorStop(1, 'rgba(10,7,5,0.9)');
      g.fillStyle = rg; g.fillRect(rx, L.shaftTop, 1080 - rx, 1200);
    }
    g.fillStyle = hexA(W.soot, 0.9);
    g.fillRect(L.shaftX - 3, L.shaftTop, 3, 1200); g.fillRect(L.shaftX + L.shaftW, L.shaftTop, 3, 1200);
    g.fillStyle = hexA(W.sunset, 0.85); g.fillRect(0, ground - 2, 1080, 4);
    g.save(); g.globalCompositeOperation = 'lighter';
    S.lamps.forEach(function (idx) {
      var r = Math.floor(idx / COLS); if (r >= L.rowsShown) return;
      var x = L.shaftX + (idx % COLS) * c, y = L.shaftTop + r * c;
      var rad = g.createRadialGradient(x + c * 0.3, y + c * 0.45, 0, x + c * 0.3, y + c * 0.45, c * 1.6);
      rad.addColorStop(0, 'rgba(255,178,74,0.4)'); rad.addColorStop(1, 'rgba(255,178,74,0)');
      g.fillStyle = rad; g.fillRect(x - c * 1.4, y - c * 1.2, c * 3.4, c * 3.4);
    });
    if (S.deepest >= 0) {
      var dc = deepestCol(S.deepest), dx = L.shaftX + (dc + 0.5) * c, dy = L.shaftTop + (S.deepest + 0.5) * c;
      var dg = g.createRadialGradient(dx, dy, 0, dx, dy, c * 2.2);
      dg.addColorStop(0, 'rgba(255,214,140,0.55)'); dg.addColorStop(1, 'rgba(255,182,72,0)');
      g.fillStyle = dg; g.fillRect(dx - c * 2.2, dy - c * 2.2, c * 4.4, c * 4.4);
    }
    g.restore();
    S.lamps.forEach(function (idx) {
      var r = Math.floor(idx / COLS); if (r >= L.rowsShown) return;
      drawImg(g, IM['prop-wall-lantern'], L.shaftX + (idx % COLS) * c + c * 0.04, L.shaftTop + r * c + c * 0.05, c * 0.5, c * 0.75);
    });

    // --- text layer ---
    var DISP = '"LodaraDisplay", "Zilla Slab", Georgia, serif';
    var MONO = '"LodaraMono", ui-monospace, Menlo, monospace';
    var SANS = 'system-ui, -apple-system, "Segoe UI", "Apple SD Gothic Neo", "Hiragino Sans", "PingFang TC", "Noto Sans CJK", sans-serif';
    g.textBaseline = 'middle';
    g.textAlign = 'left'; g.fillStyle = W.bone; g.font = '800 54px ' + DISP;
    g.fillText(t('poster_title'), 72, L.headerY + 32, 560);
    g.textAlign = 'right'; g.fillStyle = W.lantern; g.font = '800 46px ' + DISP;
    g.fillText(t('poster_day', { day: nf(day) }), 1008, L.headerY + 32, 340);
    g.textAlign = 'left'; g.fillStyle = W.ash; g.font = '500 24px ' + MONO;
    g.fillText('devluce-studio.web.app/lodara', 72, L.signatureY + 15);
    var labelW = Math.max(160, L.shaftX - 36);
    for (var s = 0; s < STRATA.length; s++) {
      var sd = STRATA[s];
      if (sd.first >= L.rowsDrawn) continue;
      var ty = L.shaftTop + sd.first * c + 10;
      if (ty + 46 > L.shaftBottom) continue;
      var known = sd.first <= S.deepest && sd.first < ROWS;
      g.font = '700 30px ' + SANS;
      var label = known ? t('stratum_' + (s + 1)) : t('poster_unexplored');
      var lw = Math.min(labelW, g.measureText(label).width) + 24;
      tag(g, 24, ty, lw, 48);
      g.fillStyle = known ? sd.glow : W.ash; g.fillText(label, 36, ty + 24, labelW - 24);
      g.font = '500 26px ' + MONO;
      var range = t('range', { from: sd.first, to: sd.last + 1 });
      var rw = g.measureText(range).width + 24;
      tag(g, 1080 - 24 - rw, ty, rw, 44);
      g.fillStyle = W.ash; g.fillText(range, 1080 - 24 - rw + 12, ty + 22);
    }
    if (S.deepest >= 0) {
      var centre = L.shaftTop + (S.deepest + 0.5) * c;
      var top = Math.max(L.shaftTop + 4, Math.min(centre - 27, L.shaftBottom - 54 - 8));
      var lx = L.shaftX + L.shaftW + 16;
      g.font = '500 34px ' + MONO;
      var depthTxt = '−' + nf(S.deepest + 1) + 'm';
      var w1 = g.measureText(depthTxt).width;
      g.font = '700 24px ' + SANS;
      var deepTxt = t('poster_deepest');
      var w2 = g.measureText(deepTxt).width;
      var tw = Math.min(1080 - lx - 8, 12 + 16 + 10 + w1 + 10 + w2 + 12);
      tag(g, lx, top, tw, 54);
      g.fillStyle = W.lantern;
      g.beginPath(); g.moveTo(lx + 12, top + 27); g.lineTo(lx + 28, top + 15); g.lineTo(lx + 28, top + 39); g.closePath(); g.fill();
      g.font = '500 34px ' + MONO; g.fillText(depthTxt, lx + 38, top + 28);
      g.fillStyle = W.bone; g.font = '700 24px ' + SANS; g.fillText(deepTxt, lx + 48 + w1, top + 28, Math.max(40, tw - 60 - w1));
    }
    // gear + haul panel
    g.fillStyle = W.slab; g.fillRect(60, L.panelTop, 960, L.panelH);
    g.strokeStyle = W.chisel; g.lineWidth = 3; g.strokeRect(61.5, L.panelTop + 1.5, 957, L.panelH - 3);
    var gear = [['gear_pickaxe', pickTier], ['gear_lantern', 1], ['gear_satchel', 1], ['gear_rope', 1]];
    g.textAlign = 'center';
    gear.forEach(function (gr, i) {
      var cx = 84 + i * 126 + 58;
      g.fillStyle = W.bone; g.font = '700 22px ' + SANS; g.fillText(t(gr[0]), cx, L.panelTop + 26, 116);
      g.fillStyle = W.lantern; g.font = '500 34px ' + MONO; g.fillText('T' + gr[1], cx, L.panelTop + 62);
      for (var p = 0; p < 5; p++) { g.fillStyle = p < gr[1] ? W.lantern : W.chisel; g.fillRect(cx - 48 + p * 20, L.panelTop + 88, 16, 6); }
    });
    var haul = [];
    if (S.bars.iron) haul.push(['item-ingot-iron', S.bars.iron]);
    if (S.bars.copper) haul.push(['item-ingot-copper', S.bars.copper]);
    if (S.ore.iron) haul.push(['item-ore-iron', S.ore.iron]);
    if (S.ore.copper) haul.push(['item-ore-copper', S.ore.copper]);
    g.textAlign = 'left'; g.font = '500 26px ' + MONO;
    var hx = 996;
    haul.slice(0, 4).reverse().forEach(function (h) {
      var q = nf(h[1]); var qw = g.measureText(q).width;
      hx -= qw; g.fillStyle = W.bone; g.fillText(q, hx, L.panelTop + 58);
      hx -= 44; drawImg(g, IM[h[0]], hx, L.panelTop + 36, 40, 40); hx -= 12;
    });
  }
  function tag(g, x, y, w, h) { g.fillStyle = 'rgba(10,7,5,0.78)'; g.fillRect(x, y, w, h); }
  function hexA(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function deepestCol(row) {
    var best = ENTRY, bd = 99;
    for (var c = 0; c < COLS; c++) if (cells[row * COLS + c].dug && Math.abs(c - 3.5) < bd) { best = c; bd = Math.abs(c - 3.5); }
    return best;
  }

  /* ---------- render ---------- */
  var raf = 0, visible = true, lastT = 0;
  function requestDraw() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    var dt = lastT ? Math.min(64, now - lastT) : 16;
    lastT = now;
    var busy = false;
    if (S.phase === 'dig' && S.started && !S.climbing) {
      S.oil = Math.max(0, OIL_MS - (now - S.startAt));
      if (S.oil <= 0) goUp(true);
      busy = true;
    }
    if (S.moveT < 1) { S.moveT = Math.min(1, (now - S.moveStart) / 110); busy = true; if (S.moveT >= 1 && S.pose === 'climb' && !S.climbing) S.pose = 'idle'; }
    if (S.climbing) {
      var k = Math.min(1, (now - S.climbStart) / (reduceMotion ? 200 : 900));
      S.climbY = S.climbFrom + (-1 - S.climbFrom) * easeInOut(k);
      busy = true;
      if (k >= 1) finishClimb();
    }
    if (S.pose !== 'idle' && S.pose !== 'climb' && now - S.hitAnim > 260) S.pose = 'idle';
    if (S.toastT && now > S.toastT) { S.toastT = 0; if (toastEl) toastEl.hidden = true; }
    S.parts = S.parts.filter(function (p) { return now - p.born < p.life; });
    if (S.parts.length || S.shake > 0.1 || S.phase === 'dig') busy = true;
    S.shake *= 0.82;
    // camera
    var py = playerY();
    var target = Math.max(-SKY_ROWS, Math.min(ROWS + LOCK_ROWS - viewRows, py - 4));
    S.camY += (target - S.camY) * Math.min(1, dt / 120);
    if (Math.abs(target - S.camY) > 0.002) busy = true;
    draw(now);
    if (S.phase === 'dig' || S.phase === 'ready') updateHud();
    if (busy && visible) requestDraw();
  }
  function easeInOut(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function playerX() { return S.fromCol + (S.col - S.fromCol) * S.moveT; }
  function playerY() { return S.climbing ? S.climbY : S.fromRow + (S.row - S.fromRow) * S.moveT; }

  function draw(now) {
    var g = sctx;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var ox = S.shake > 0.2 ? (Math.random() - 0.5) * S.shake : 0;
    var oy = S.shake > 0.2 ? (Math.random() - 0.5) * S.shake : 0;
    g.save();
    g.translate(ox, oy - S.camY * tile);
    var r0 = Math.floor(S.camY) - 1, r1 = r0 + viewRows + 2;
    // sky + surface
    if (r0 < 0) {
      var sky = g.createLinearGradient(0, -SKY_ROWS * tile, 0, 0);
      sky.addColorStop(0, W.skyTop); sky.addColorStop(1, W.skyHorizon);
      g.fillStyle = sky; g.fillRect(-8, -SKY_ROWS * tile - 8, cw + 16, SKY_ROWS * tile + 8);
      var rs = mulberry32(77);
      g.fillStyle = 'rgba(242,232,218,0.5)';
      for (var i = 0; i < 26; i++) g.fillRect(rs() * cw, -SKY_ROWS * tile + rs() * tile * 1.6, 2, 2);
      var gh = tile * 2.6;
      drawImg(g, IM['surface-glasshouse'], tile * 0.1, -gh, gh * 0.6, gh);
      drawImg(g, IM['surface-headframe'], (ENTRY + 0.5) * tile - tile * 1.1, -tile * 2.75, tile * 1.1, tile * 2.75);
      var fh = tile * 2.3;
      drawImg(g, IM['surface-forge'], cw - fh * 0.667 - tile * 0.1, -fh, fh * 0.667, fh);
      g.fillStyle = hexA(W.sunset, 0.85); g.fillRect(0, -2, cw, 3);
    }
    // ground cells
    for (var r = Math.max(0, r0); r < Math.min(ROWS + LOCK_ROWS, r1); r++) {
      var st = stratumOf(r), tl = IM[STRATA[st].tile];
      for (var c = 0; c < COLS; c++) {
        var x = c * tile, y = r * tile;
        drawImg(g, tl, x, y, tile, tile);
        if (r >= ROWS) { g.fillStyle = 'rgba(10,7,5,0.55)'; g.fillRect(x, y, tile, tile); continue; }
        var cell = cells[r * COLS + c];
        if (cell.dug) {
          g.fillStyle = 'rgba(10,7,5,0.62)'; g.fillRect(x, y, tile, tile);
          if (cell.ladder) drawImg(g, IM['prop-ladder'], x + tile * 0.18, y, tile * 0.64, tile);
          continue;
        }
        if (cell.ore) drawImg(g, IM[cell.ore === 1 ? 'vein-copper' : 'vein-iron'], x, y, tile, tile);
        if (cell.hp < cell.max) cracks(g, x, y, 1 - cell.hp / cell.max, cell.variant);
      }
      if (r > 0 && stratumOf(r - 1) !== st) { g.fillStyle = hexA(STRATA[st].accent, 0.8); g.fillRect(0, r * tile - 1.5, cw, 3); }
    }
    if (ROWS >= r0 && ROWS <= r1) {
      g.fillStyle = 'rgba(242,232,218,0.3)';
      for (var sx = 0; sx < cw; sx += 16) g.fillRect(sx, ROWS * tile - 1, 8, 2);
    }
    S.lamps.forEach(function (idx) {
      var lr = Math.floor(idx / COLS), lc = idx % COLS;
      drawImg(g, IM['prop-wall-lantern'], lc * tile + tile * 0.04, lr * tile + tile * 0.06, tile * 0.42, tile * 0.63);
    });
    // miner
    var mx = playerX() * tile, my = playerY() * tile;
    var poseImg = S.pose === 'dig-down' ? IM['miner-dig-down'] : S.pose === 'dig-side' ? IM['miner-dig-side-a'] : S.pose === 'climb' ? IM['miner-climb'] : IM['miner-idle'];
    var mh = tile * 1.05, mw = mh * 0.8;
    g.save();
    if (S.face < 0 && S.pose === 'dig-side') { g.translate(mx + tile / 2, 0); g.scale(-1, 1); g.translate(-(mx + tile / 2), 0); }
    drawImg(g, poseImg, mx + (tile - mw) / 2, my + tile - mh, mw, mh);
    g.restore();
    g.restore();

    // --- lantern mask: radialGradient lights → destination-in over the lit copy ---
    var m = mctx;
    m.setTransform(dpr, 0, 0, dpr, 0, 0);
    m.globalCompositeOperation = 'source-over';
    m.clearRect(0, 0, cw, ch);
    m.globalCompositeOperation = 'lighter';
    var skyBottom = (0 - S.camY) * tile;
    if (skyBottom > 0) { m.fillStyle = '#fff'; m.fillRect(0, 0, cw, skyBottom); }
    var oilK = S.phase === 'dig' && S.started ? Math.max(0.55, Math.min(1, S.oil / 15000 + 0.55)) : 1;
    var flick = reduceMotion ? 0 : Math.sin(now / 90) * 0.04 + Math.sin(now / 37) * 0.02;
    var pr = tile * 2.5 * (oilK + flick);
    var pcx = mx + tile / 2, pcy = (playerY() - S.camY) * tile + tile * 0.4;
    light(m, pcx, pcy, pr, 1);
    S.lamps.forEach(function (idx) {
      var lr = Math.floor(idx / COLS), lc = idx % COLS;
      light(m, lc * tile + tile * 0.25, (lr - S.camY) * tile + tile * 0.4, tile * 1.6, 0.85);
    });
    var L = lctx;
    L.setTransform(1, 0, 0, 1, 0, 0);
    L.globalCompositeOperation = 'source-over';
    L.clearRect(0, 0, lit.width, lit.height);
    L.drawImage(scene, 0, 0);
    L.globalCompositeOperation = 'destination-in';
    L.drawImage(mask, 0, 0);

    var out = ctx;
    out.setTransform(1, 0, 0, 1, 0, 0);
    out.globalCompositeOperation = 'source-over';
    out.drawImage(scene, 0, 0);
    out.setTransform(dpr, 0, 0, dpr, 0, 0);
    var amb = STRATA[stratumOf(Math.max(0, Math.round(playerY())))].ambient;
    if (skyBottom < ch) { out.fillStyle = 'rgba(10,7,5,' + (1 - amb).toFixed(2) + ')'; out.fillRect(0, Math.max(0, skyBottom), cw, ch - Math.max(0, skyBottom)); }
    out.setTransform(1, 0, 0, 1, 0, 0);
    out.drawImage(lit, 0, 0);
    out.setTransform(dpr, 0, 0, dpr, 0, 0);
    // warm lantern tint
    out.globalCompositeOperation = 'lighter';
    var warm = out.createRadialGradient(pcx, pcy, 0, pcx, pcy, pr);
    warm.addColorStop(0, 'rgba(255,182,72,0.16)'); warm.addColorStop(1, 'rgba(255,182,72,0)');
    out.fillStyle = warm; out.fillRect(pcx - pr, pcy - pr, pr * 2, pr * 2);
    out.globalCompositeOperation = 'source-over';
    // vein glints at the edge of the light
    for (var gr = Math.max(0, r0); gr < Math.min(ROWS, r1); gr++) {
      for (var gc = 0; gc < COLS; gc++) {
        var cl = cells[gr * COLS + gc];
        if (!cl.ore || cl.dug) continue;
        var gx = gc * tile + tile / 2, gy = (gr - S.camY) * tile + tile / 2;
        var d = Math.hypot(gx - pcx, gy - pcy) / tile;
        if (d < 1.9 || d > 4.2) continue;
        var tw = reduceMotion ? 0.7 : 0.45 + 0.55 * Math.abs(Math.sin(now / 260 + gc * 1.7 + gr * 0.9));
        sparkle(out, gx + (cl.variant - 4) * tile * 0.05, gy - tile * 0.08, tile * 0.16, cl.ore === 1 ? '#FFB27A' : '#C8CDD4', tw * (1 - (d - 1.9) / 2.6));
      }
    }
    // particles
    S.parts.forEach(function (p) {
      var a = (now - p.born) / p.life;
      if (p.kind === 'shard') {
        var px = (p.x + p.vx * a * 0.5) * tile, py = (p.y + p.vy * a * 0.5 + 2.2 * a * a) * tile - S.camY * tile;
        out.globalAlpha = 1 - a; out.fillStyle = p.color; out.fillRect(px, py, tile * 0.07, tile * 0.07);
      } else {
        var qy = (p.y - a * 0.8 - S.camY) * tile;
        out.globalAlpha = 1 - a * a;
        drawImg(out, IM[p.ore === 'copper' ? 'item-ore-copper' : 'item-ore-iron'], p.x * tile - tile * 0.32, qy - tile * 0.32, tile * 0.48, tile * 0.48);
        out.fillStyle = W.bone; out.font = '700 ' + Math.round(tile * 0.3) + 'px LodaraMono, ui-monospace, monospace';
        out.textBaseline = 'middle'; out.fillText('+' + p.qty, p.x * tile + tile * 0.18, qy - tile * 0.08);
      }
      out.globalAlpha = 1;
    });
  }
  function light(m, x, y, r, a) {
    var gr = m.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(255,255,255,' + a + ')');
    gr.addColorStop(0.55, 'rgba(255,255,255,' + (a * 0.8) + ')');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    m.fillStyle = gr; m.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function sparkle(g, x, y, s, color, a) {
    if (a <= 0) return;
    g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = color;
    g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.25, y - s * 0.25); g.lineTo(x + s, y); g.lineTo(x + s * 0.25, y + s * 0.25);
    g.lineTo(x, y + s); g.lineTo(x - s * 0.25, y + s * 0.25); g.lineTo(x - s, y); g.lineTo(x - s * 0.25, y - s * 0.25); g.closePath(); g.fill();
    g.restore();
  }
  function cracks(g, x, y, k, v) {
    var rs = mulberry32(v * 97 + 13);
    g.save(); g.strokeStyle = 'rgba(10,7,5,0.85)'; g.lineWidth = Math.max(1, tile * 0.035);
    var n = 1 + Math.floor(k * 4);
    for (var i = 0; i < n; i++) {
      var cx = x + tile * (0.3 + rs() * 0.4), cy = y + tile * (0.3 + rs() * 0.4);
      g.beginPath(); g.moveTo(cx, cy);
      for (var j = 0; j < 3; j++) { cx += (rs() - 0.5) * tile * 0.45 * k + 2; cy += (rs() - 0.5) * tile * 0.45 * k; g.lineTo(cx, cy); }
      g.stroke();
    }
    g.restore();
  }

  /* ---------- boot ---------- */
  reset();
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', function () { visible = !document.hidden; if (visible) { lastT = 0; requestDraw(); } });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting && !document.hidden; if (visible) { lastT = 0; requestDraw(); } }).observe(canvas);
  }
  window.__lodaraDemo = { state: function () { return S; }, cells: function () { return cells; }, act: function (dx, dy) { act([dx, dy]); }, goUp: function () { goUp(false); } };
})();
