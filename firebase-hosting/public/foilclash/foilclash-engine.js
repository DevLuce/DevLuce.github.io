/* FoilClash Deterministic Engine (mulberry32) — 100% Client-Side, Zero XSS
 * Shared 24 Original Enamel Crest Tokens, 4 Foil Grades, 2x3 Synergy & 4v4 10Hz Battle Sim
 */
(function (global) {
  "use strict";

  var FACTION_ORDER = ["vanguard", "arcana", "wild", "forge"];
  var RARITY_ORDER = ["common", "rare", "epic", "prismatic"];
  var RARITY_RANK = { common: 0, rare: 1, epic: 2, prismatic: 3 };

  var RARITY_SPECS = {
    common: { id: "common", weight: 60, golden: 0, mult: 1.0, mergeGain: 1, stars: 1, hex: "#CBD5E1" },
    rare: { id: "rare", weight: 27, golden: 62, mult: 1.35, mergeGain: 2, stars: 2, hex: "#38BDF8" },
    epic: { id: "epic", weight: 10, golden: 30, mult: 1.85, mergeGain: 4, stars: 3, hex: "#C084FC" },
    prismatic: { id: "prismatic", weight: 3, golden: 8, mult: 2.6, mergeGain: 8, stars: 4, hex: "#F5C451" },
  };

  var FACTION_COLORS = {
    vanguard: "#38BDF8",
    arcana: "#C084FC",
    wild: "#34D399",
    forge: "#F5C451",
  };

  var TOKEN_ROSTER = [
    { id: "iron_bastion", faction: "vanguard", role: "front", glyph: "shield_bastion", baseHp: 175, baseAtk: 17, baseSpd: 0.78, crit: 0.08, trait: "tank" },
    { id: "aegis_owl", faction: "vanguard", role: "front", glyph: "owl_aegis", baseHp: 158, baseAtk: 19, baseSpd: 0.86, crit: 0.10, trait: "tank" },
    { id: "prism_crest", faction: "vanguard", role: "front", glyph: "prism_crest", baseHp: 165, baseAtk: 20, baseSpd: 0.82, crit: 0.12, trait: "tank" },
    { id: "bulwark_tower", faction: "vanguard", role: "front", glyph: "tower_bulwark", baseHp: 190, baseAtk: 16, baseSpd: 0.74, crit: 0.06, trait: "tank" },
    { id: "sentinel_crown", faction: "vanguard", role: "back", glyph: "crown_sentinel", baseHp: 122, baseAtk: 23, baseSpd: 0.92, crit: 0.12, trait: "healer" },
    { id: "cobalt_lance", faction: "vanguard", role: "front", glyph: "lance_cobalt", baseHp: 146, baseAtk: 24, baseSpd: 0.90, crit: 0.15, trait: "striker" },
    { id: "astral_eye", faction: "arcana", role: "back", glyph: "eye_astral", baseHp: 112, baseAtk: 28, baseSpd: 0.94, crit: 0.16, trait: "striker" },
    { id: "eclipse_orb", faction: "arcana", role: "back", glyph: "orb_eclipse", baseHp: 118, baseAtk: 26, baseSpd: 0.90, crit: 0.14, trait: "aoe" },
    { id: "chrono_glass", faction: "arcana", role: "back", glyph: "hourglass_chrono", baseHp: 114, baseAtk: 24, baseSpd: 1.08, crit: 0.14, trait: "striker" },
    { id: "rune_prism", faction: "arcana", role: "back", glyph: "rune_prism", baseHp: 120, baseAtk: 27, baseSpd: 0.92, crit: 0.18, trait: "aoe" },
    { id: "nebula_moth", faction: "arcana", role: "back", glyph: "moth_nebula", baseHp: 124, baseAtk: 21, baseSpd: 0.96, crit: 0.10, trait: "healer" },
    { id: "void_chalice", faction: "arcana", role: "front", glyph: "chalice_void", baseHp: 152, baseAtk: 22, baseSpd: 0.88, crit: 0.12, trait: "lifesteal" },
    { id: "volt_falcon", faction: "wild", role: "back", glyph: "falcon_volt", baseHp: 110, baseAtk: 24, baseSpd: 1.18, crit: 0.20, trait: "striker" },
    { id: "gale_stag", faction: "wild", role: "front", glyph: "stag_gale", baseHp: 148, baseAtk: 22, baseSpd: 1.02, crit: 0.16, trait: "evade" },
    { id: "thorn_viper", faction: "wild", role: "back", glyph: "viper_thorn", baseHp: 114, baseAtk: 26, baseSpd: 1.08, crit: 0.18, trait: "striker" },
    { id: "ember_fox", faction: "wild", role: "front", glyph: "fox_ember", baseHp: 138, baseAtk: 25, baseSpd: 1.06, crit: 0.24, trait: "striker" },
    { id: "canopy_lynx", faction: "wild", role: "front", glyph: "lynx_canopy", baseHp: 142, baseAtk: 23, baseSpd: 1.10, crit: 0.18, trait: "evade" },
    { id: "tide_fang", faction: "wild", role: "back", glyph: "fang_tide", baseHp: 118, baseAtk: 25, baseSpd: 1.12, crit: 0.19, trait: "lifesteal" },
    { id: "clockwork_gear", faction: "forge", role: "back", glyph: "gear_clockwork", baseHp: 122, baseAtk: 25, baseSpd: 0.96, crit: 0.14, trait: "striker" },
    { id: "anvil_core", faction: "forge", role: "front", glyph: "anvil_core", baseHp: 184, baseAtk: 19, baseSpd: 0.78, crit: 0.10, trait: "tank" },
    { id: "solar_hammer", faction: "forge", role: "front", glyph: "hammer_solar", baseHp: 156, baseAtk: 27, baseSpd: 0.84, crit: 0.16, trait: "aoe" },
    { id: "brass_golem", faction: "forge", role: "front", glyph: "golem_brass", baseHp: 178, baseAtk: 21, baseSpd: 0.80, crit: 0.10, trait: "tank" },
    { id: "molten_spark", faction: "forge", role: "back", glyph: "spark_molten", baseHp: 116, baseAtk: 29, baseSpd: 0.92, crit: 0.17, trait: "aoe" },
    { id: "meridian_compass", faction: "forge", role: "back", glyph: "compass_meridian", baseHp: 120, baseAtk: 26, baseSpd: 0.98, crit: 0.24, trait: "striker" },
  ];

  var TOKEN_MAP = {};
  for (var i = 0; i < TOKEN_ROSTER.length; i += 1) {
    TOKEN_MAP[TOKEN_ROSTER[i].id] = TOKEN_ROSTER[i];
  }

  function mulberry32Next(state) {
    var next = (state + 0x6d2b79f5) | 0;
    var t = Math.imul(next ^ (next >>> 15), 1 | next);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    var value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return { value: value, nextState: next };
  }

  function createMulberry32(seed) {
    var state = seed | 0;
    return function () {
      var step = mulberry32Next(state);
      state = step.nextState;
      return step.value;
    };
  }

  function hashStringToSeed(input) {
    var hash = 2166136261;
    for (var j = 0; j < input.length; j += 1) {
      hash ^= input.charCodeAt(j);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function getLocalDateKey(now) {
    var d = now || new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function getDailySeed(dateKey) {
    return hashStringToSeed("foilclash-daily-" + dateKey);
  }

  function getTokenSpec(tokenId) {
    return TOKEN_MAP[tokenId] || TOKEN_ROSTER[0];
  }

  function getCardStats(tokenId, rarity, level) {
    var spec = getTokenSpec(tokenId);
    var rMult = RARITY_SPECS[rarity].mult;
    var lv = Math.max(1, Math.floor(level || 1));
    var lvMult = 1 + (lv - 1) * 0.15;
    var total = rMult * lvMult;
    var hp = Math.round(spec.baseHp * total);
    var atk = Math.round(spec.baseAtk * total);
    var spd = Number(spec.baseSpd.toFixed(2));
    var power = Math.round(hp * 0.45 + atk * spd * 4.5);
    return { hp: hp, atk: atk, spd: spd, crit: spec.crit, power: power };
  }

  function rollRarity(rand, isGolden) {
    var pct = rand * 100;
    var pris = isGolden ? RARITY_SPECS.prismatic.golden : RARITY_SPECS.prismatic.weight;
    var epic = isGolden ? RARITY_SPECS.epic.golden : RARITY_SPECS.epic.weight;
    var rare = isGolden ? RARITY_SPECS.rare.golden : RARITY_SPECS.rare.weight;
    if (pct < pris) return "prismatic";
    if (pct < pris + epic) return "epic";
    if (pct < pris + epic + rare) return "rare";
    return "common";
  }

  /**
   * Generates a 3-pack demo draft (Packs 1-2 Standard 60/27/10/3%, Pack 3 Golden Foil).
   * Guarantees at least 1 Epic or Prismatic card across the 3-pack demo so every visitor
   * experiences the signature holographic prism reveal.
   */
  function generateThreePackDraft(baseSeed) {
    var packs = [];
    var hadEpicPlus = false;

    for (var p = 0; p < 3; p += 1) {
      var isGolden = p === 2;
      var rng = createMulberry32((baseSeed + p * 7919) >>> 0);
      var cards = [];
      for (var c = 0; c < 3; c += 1) {
        var idx = Math.floor(rng() * TOKEN_ROSTER.length);
        var token = TOKEN_ROSTER[idx] || TOKEN_ROSTER[0];
        var rarity = rollRarity(rng(), isGolden);
        var guaranteed = false;
        if (p === 2 && c === 2 && !hadEpicPlus && rarity !== "epic" && rarity !== "prismatic") {
          rarity = rng() < 0.35 ? "prismatic" : "epic";
          guaranteed = true;
        }
        if (rarity === "epic" || rarity === "prismatic") {
          hadEpicPlus = true;
        }
        cards.push({
          tokenId: token.id,
          rarity: rarity,
          guaranteed: guaranteed,
        });
      }
      packs.push({
        index: p,
        type: isGolden ? "golden" : "standard",
        cards: cards,
      });
    }
    return packs;
  }

  function mergePackIntoCollection(collection, packCards) {
    var next = {};
    var keys = Object.keys(collection);
    for (var k = 0; k < keys.length; k += 1) {
      var id = keys[k];
      next[id] = Object.assign({}, collection[id]);
    }

    var revealed = [];
    for (var c = 0; c < packCards.length; c += 1) {
      var pull = packCards[c];
      var existing = next[pull.tokenId];
      var gain = RARITY_SPECS[pull.rarity].mergeGain;
      var isNew = !existing;
      var prevLevel = existing ? existing.level : 0;
      var bestRarity = pull.rarity;
      if (existing && RARITY_RANK[existing.rarity] > RARITY_RANK[pull.rarity]) {
        bestRarity = existing.rarity;
      }
      var newLevel = isNew ? 1 : prevLevel + gain;
      next[pull.tokenId] = {
        tokenId: pull.tokenId,
        rarity: bestRarity,
        level: newLevel,
        copies: existing ? existing.copies + 1 : 1,
      };
      revealed.push({
        tokenId: pull.tokenId,
        rarity: pull.rarity,
        isNew: isNew,
        prevLevel: prevLevel,
        newLevel: newLevel,
        guaranteed: Boolean(pull.guaranteed),
      });
    }

    return { collection: next, revealed: revealed };
  }

  function computeSynergies(units) {
    var counts = { vanguard: 0, arcana: 0, wild: 0, forge: 0 };
    for (var i = 0; i < units.length; i += 1) {
      var spec = getTokenSpec(units[i].tokenId);
      counts[spec.faction] += 1;
    }
    return FACTION_ORDER.map(function (f) {
      var n = counts[f];
      var tier = n >= 4 ? 4 : n >= 2 ? 2 : 0;
      return { faction: f, count: n, tier: tier };
    });
  }

  function buildAutoBestSquad(collection, maxUnits) {
    var limit = Math.max(1, Math.min(4, maxUnits || 4));
    var entries = Object.keys(collection).map(function (id) {
      var card = collection[id];
      var stats = getCardStats(card.tokenId, card.rarity, card.level);
      return { card: card, power: stats.power };
    });
    entries.sort(function (a, b) {
      return b.power - a.power;
    });
    var picked = entries.slice(0, limit);
    var frontSpots = [0, 1, 2];
    var backSpots = [3, 4, 5];
    var board = [null, null, null, null, null, null];

    for (var i = 0; i < picked.length; i += 1) {
      var card = picked[i].card;
      var spec = getTokenSpec(card.tokenId);
      var spot = spec.role === "front" && frontSpots.length
        ? frontSpots.shift()
        : spec.role === "back" && backSpots.length
          ? backSpots.shift()
          : (frontSpots.length ? frontSpots.shift() : backSpots.shift());
      if (spot !== undefined) {
        board[spot] = card.tokenId;
      }
    }
    return board;
  }

  function createBattleSession(board, collection, seed) {
    var deployed = [];
    for (var i = 0; i < board.length; i += 1) {
      if (board[i] && collection[board[i]]) {
        deployed.push({ pos: i, card: collection[board[i]] });
      }
    }
    var synergies = computeSynergies(deployed.map(function (d) { return d.card; }));
    var synMap = {};
    for (var s = 0; s < synergies.length; s += 1) {
      synMap[synergies[s].faction] = synergies[s].tier;
    }

    var allies = deployed.map(function (d, idx) {
      var spec = getTokenSpec(d.card.tokenId);
      var st = getCardStats(d.card.tokenId, d.card.rarity, d.card.level);
      var shieldPct = synMap.vanguard === 4 ? 0.45 : synMap.vanguard === 2 ? 0.20 : 0;
      var spdBonus = synMap.wild === 4 ? 1.40 : synMap.wild === 2 ? 1.20 : 1.0;
      var atkBonus = synMap.arcana >= 2 ? 1.22 : 1.0;
      var critBonus = synMap.wild >= 2 ? 0.10 : 0;
      var maxHp = st.hp;
      return {
        uid: "ally-" + idx,
        side: "ally",
        tokenId: d.card.tokenId,
        faction: spec.faction,
        rarity: d.card.rarity,
        level: d.card.level,
        row: d.pos < 3 ? "front" : "back",
        trait: spec.trait,
        maxHp: maxHp,
        hp: maxHp,
        shield: Math.round(maxHp * shieldPct),
        atk: Math.round(st.atk * atkBonus),
        spd: Number((st.spd * spdBonus).toFixed(2)),
        crit: Math.min(0.7, st.crit + critBonus),
        cooldown: 0.25 + idx * 0.14,
        hits: 0,
        damageDealt: 0,
      };
    });

    // Calibrated 4-unit Demo Wave so player 4-unit squad has an exciting ~8-11s fight
    var allyAvgPower = 0;
    for (var a = 0; a < allies.length; a += 1) {
      allyAvgPower += allies[a].maxHp * 0.4 + allies[a].atk * 4;
    }
    allyAvgPower = allies.length ? allyAvgPower / allies.length : 140;
    var enemyScale = Math.max(0.68, Math.min(1.18, (allyAvgPower / 240) * 0.84));

    var rng = createMulberry32((seed ^ 0x9e3779b9) >>> 0);
    var enemies = [];
    for (var e = 0; e < 4; e += 1) {
      var specE = TOKEN_ROSTER[Math.floor(rng() * TOKEN_ROSTER.length)] || TOKEN_ROSTER[0];
      var isLead = e === 0;
      var eHp = Math.round(specE.baseHp * enemyScale * (isLead ? 1.25 : 0.82));
      var eAtk = Math.round(specE.baseAtk * enemyScale * (isLead ? 1.02 : 0.78));
      enemies.push({
        uid: "enemy-" + e,
        side: "enemy",
        tokenId: specE.id,
        faction: specE.faction,
        rarity: isLead ? "epic" : e === 1 ? "rare" : "common",
        level: isLead ? 3 : 1,
        row: e < 2 ? "front" : "back",
        trait: specE.trait,
        maxHp: eHp,
        hp: eHp,
        shield: 0,
        atk: Math.max(8, eAtk),
        spd: Number((specE.baseSpd * 0.92).toFixed(2)),
        crit: specE.crit * 0.6,
        cooldown: 0.4 + e * 0.18,
        hits: 0,
        damageDealt: 0,
      });
    }

    return {
      tick: 0,
      rng: createMulberry32((seed ^ 0x517cc1b7) >>> 0),
      synergies: synergies,
      synMap: synMap,
      allies: allies,
      enemies: enemies,
      finished: false,
      victory: false,
    };
  }

  function pickTarget(opponents) {
    var alive = opponents.filter(function (u) { return u.hp > 0; });
    if (!alive.length) return null;
    var front = alive.filter(function (u) { return u.row === "front"; });
    var pool = front.length ? front : alive;
    return pool[0];
  }

  function applyDamage(target, rawDmg) {
    var dmg = Math.max(1, Math.round(rawDmg));
    var absorbed = Math.min(target.shield, dmg);
    target.shield -= absorbed;
    var rem = dmg - absorbed;
    target.hp = Math.max(0, target.hp - rem);
    return dmg;
  }

  function stepBattle(state, dt) {
    if (state.finished) return [];
    state.tick += 1;
    var events = [];
    var allUnits = state.allies.concat(state.enemies);

    for (var i = 0; i < allUnits.length; i += 1) {
      var unit = allUnits[i];
      if (unit.hp <= 0) continue;
      unit.cooldown -= dt * unit.spd;
      if (unit.cooldown > 0) continue;
      unit.cooldown += 1.0;

      var foes = unit.side === "ally" ? state.enemies : state.allies;
      var friends = unit.side === "ally" ? state.allies : state.enemies;
      var target = pickTarget(foes);
      if (!target) break;

      unit.hits += 1;
      var isCrit = state.rng() < unit.crit;
      var mult = isCrit ? 1.65 : 1.0;
      var dealt = applyDamage(target, unit.atk * mult);
      unit.damageDealt += dealt;
      events.push({
        type: isCrit ? "crit" : "hit",
        actorUid: unit.uid,
        actorSide: unit.side,
        targetUid: target.uid,
        amount: dealt,
      });

      // Vanguard reflect when enemy hits ally
      if (target.side === "ally" && state.synMap.vanguard >= 2 && unit.hp > 0) {
        var refDmg = Math.max(2, Math.round(dealt * (state.synMap.vanguard === 4 ? 0.28 : 0.16)));
        applyDamage(unit, refDmg);
        target.damageDealt += refDmg;
      }

      // Arcana 3rd-hit chain arc
      if (unit.side === "ally" && state.synMap.arcana >= 2 && unit.hits % 3 === 0) {
        var arcTargets = foes.filter(function (f) { return f.hp > 0 && f.uid !== target.uid; }).slice(0, 2);
        for (var a = 0; a < arcTargets.length; a += 1) {
          var arcDmg = applyDamage(arcTargets[a], unit.atk * 0.65);
          unit.damageDealt += arcDmg;
          events.push({ type: "arc", actorUid: unit.uid, actorSide: unit.side, targetUid: arcTargets[a].uid, amount: arcDmg });
        }
      }

      // Forge 4th-hit or AoE trait slam
      if ((unit.side === "ally" && state.synMap.forge >= 2 && unit.hits % 4 === 0) || unit.trait === "aoe") {
        var splashFoes = foes.filter(function (f) { return f.hp > 0 && f.uid !== target.uid; }).slice(0, 2);
        for (var sp = 0; sp < splashFoes.length; sp += 1) {
          var spDmg = applyDamage(splashFoes[sp], unit.atk * 0.45);
          unit.damageDealt += spDmg;
          events.push({ type: "slam", actorUid: unit.uid, actorSide: unit.side, targetUid: splashFoes[sp].uid, amount: spDmg });
        }
      }

      // Healer / lifesteal support
      if (unit.trait === "healer") {
        var hurt = friends.filter(function (fr) { return fr.hp > 0 && fr.hp < fr.maxHp; });
        hurt.sort(function (x, y) { return (x.hp / x.maxHp) - (y.hp / y.maxHp); });
        if (hurt.length) {
          var healAmt = Math.max(6, Math.round(unit.atk * 0.55));
          hurt[0].hp = Math.min(hurt[0].maxHp, hurt[0].hp + healAmt);
          events.push({ type: "heal", actorUid: unit.uid, actorSide: unit.side, targetUid: hurt[0].uid, amount: healAmt });
        }
      } else if (unit.trait === "lifesteal") {
        var ls = Math.max(4, Math.round(dealt * 0.25));
        unit.hp = Math.min(unit.maxHp, unit.hp + ls);
      }
    }

    var alliesAlive = state.allies.some(function (u) { return u.hp > 0; });
    var enemiesAlive = state.enemies.some(function (u) { return u.hp > 0; });
    if (!enemiesAlive || !alliesAlive || state.tick >= 200) {
      state.finished = true;
      state.victory = alliesAlive && !enemiesAlive;
    }

    return events;
  }

  global.FoilClashEngine = {
    FACTION_ORDER: FACTION_ORDER,
    RARITY_ORDER: RARITY_ORDER,
    RARITY_RANK: RARITY_RANK,
    RARITY_SPECS: RARITY_SPECS,
    FACTION_COLORS: FACTION_COLORS,
    TOKEN_ROSTER: TOKEN_ROSTER,
    getLocalDateKey: getLocalDateKey,
    getDailySeed: getDailySeed,
    hashStringToSeed: hashStringToSeed,
    getTokenSpec: getTokenSpec,
    getCardStats: getCardStats,
    generateThreePackDraft: generateThreePackDraft,
    mergePackIntoCollection: mergePackIntoCollection,
    computeSynergies: computeSynergies,
    buildAutoBestSquad: buildAutoBestSquad,
    createBattleSession: createBattleSession,
    stepBattle: stepBattle,
  };
})(window);
