/* AkeFuda — 100% Client-Side Hanafuda Koi-Koi & SHA-256 Fair Seed Engine
 * Bit-identical mulberry32 + FIPS 180-4 SHA-256 + WebCrypto SHA-256 verification
 * Synced with AkeFuda mobile app (com.devluce.akefuda) — Zero hidden peeking AI
 */
(function (global) {
  "use strict";

  var HANAFUDA_DECK = Object.freeze([
    { id: "m01_hikari", index: 0, month: 1, plant: "pine", rank: "hikari", symbol: "crane" },
    { id: "m01_tanzaku", index: 1, month: 1, plant: "pine", rank: "tanzaku", symbol: "none", ribbonType: "akatan" },
    { id: "m01_kasu_1", index: 2, month: 1, plant: "pine", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m01_kasu_2", index: 3, month: 1, plant: "pine", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m02_tane", index: 4, month: 2, plant: "plum", rank: "tane", symbol: "warbler" },
    { id: "m02_tanzaku", index: 5, month: 2, plant: "plum", rank: "tanzaku", symbol: "none", ribbonType: "akatan" },
    { id: "m02_kasu_1", index: 6, month: 2, plant: "plum", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m02_kasu_2", index: 7, month: 2, plant: "plum", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m03_hikari", index: 8, month: 3, plant: "cherry", rank: "hikari", symbol: "curtain" },
    { id: "m03_tanzaku", index: 9, month: 3, plant: "cherry", rank: "tanzaku", symbol: "none", ribbonType: "akatan" },
    { id: "m03_kasu_1", index: 10, month: 3, plant: "cherry", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m03_kasu_2", index: 11, month: 3, plant: "cherry", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m04_tane", index: 12, month: 4, plant: "wisteria", rank: "tane", symbol: "cuckoo" },
    { id: "m04_tanzaku", index: 13, month: 4, plant: "wisteria", rank: "tanzaku", symbol: "none", ribbonType: "plain" },
    { id: "m04_kasu_1", index: 14, month: 4, plant: "wisteria", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m04_kasu_2", index: 15, month: 4, plant: "wisteria", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m05_tane", index: 16, month: 5, plant: "iris", rank: "tane", symbol: "bridge" },
    { id: "m05_tanzaku", index: 17, month: 5, plant: "iris", rank: "tanzaku", symbol: "none", ribbonType: "plain" },
    { id: "m05_kasu_1", index: 18, month: 5, plant: "iris", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m05_kasu_2", index: 19, month: 5, plant: "iris", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m06_tane", index: 20, month: 6, plant: "peony", rank: "tane", symbol: "butterflies", isInoShikaCho: true },
    { id: "m06_tanzaku", index: 21, month: 6, plant: "peony", rank: "tanzaku", symbol: "none", ribbonType: "aotan" },
    { id: "m06_kasu_1", index: 22, month: 6, plant: "peony", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m06_kasu_2", index: 23, month: 6, plant: "peony", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m07_tane", index: 24, month: 7, plant: "bush_clover", rank: "tane", symbol: "boar", isInoShikaCho: true },
    { id: "m07_tanzaku", index: 25, month: 7, plant: "bush_clover", rank: "tanzaku", symbol: "none", ribbonType: "plain" },
    { id: "m07_kasu_1", index: 26, month: 7, plant: "bush_clover", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m07_kasu_2", index: 27, month: 7, plant: "bush_clover", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m08_hikari", index: 28, month: 8, plant: "susuki", rank: "hikari", symbol: "moon" },
    { id: "m08_tane", index: 29, month: 8, plant: "susuki", rank: "tane", symbol: "geese" },
    { id: "m08_kasu_1", index: 30, month: 8, plant: "susuki", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m08_kasu_2", index: 31, month: 8, plant: "susuki", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m09_tane", index: 32, month: 9, plant: "chrysanthemum", rank: "tane", symbol: "autumn_cup", isDualCup: true },
    { id: "m09_tanzaku", index: 33, month: 9, plant: "chrysanthemum", rank: "tanzaku", symbol: "none", ribbonType: "aotan" },
    { id: "m09_kasu_1", index: 34, month: 9, plant: "chrysanthemum", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m09_kasu_2", index: 35, month: 9, plant: "chrysanthemum", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m10_tane", index: 36, month: 10, plant: "maple", rank: "tane", symbol: "deer", isInoShikaCho: true },
    { id: "m10_tanzaku", index: 37, month: 10, plant: "maple", rank: "tanzaku", symbol: "none", ribbonType: "aotan" },
    { id: "m10_kasu_1", index: 38, month: 10, plant: "maple", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m10_kasu_2", index: 39, month: 10, plant: "maple", rank: "kasu", symbol: "none", kasuVariant: 2 },

    { id: "m11_hikari", index: 40, month: 11, plant: "willow", rank: "hikari", symbol: "rainman", isRainHikari: true },
    { id: "m11_tane", index: 41, month: 11, plant: "willow", rank: "tane", symbol: "swallow" },
    { id: "m11_tanzaku", index: 42, month: 11, plant: "willow", rank: "tanzaku", symbol: "none", ribbonType: "plain" },
    { id: "m11_kasu_1", index: 43, month: 11, plant: "willow", rank: "kasu", symbol: "none", kasuVariant: 1 },

    { id: "m12_hikari", index: 44, month: 12, plant: "paulownia", rank: "hikari", symbol: "phoenix" },
    { id: "m12_kasu_1", index: 45, month: 12, plant: "paulownia", rank: "kasu", symbol: "none", kasuVariant: 1 },
    { id: "m12_kasu_2", index: 46, month: 12, plant: "paulownia", rank: "kasu", symbol: "none", kasuVariant: 2 },
    { id: "m12_kasu_3", index: 47, month: 12, plant: "paulownia", rank: "kasu", symbol: "none", kasuVariant: 3 },
  ]);

  var CARD_BY_ID = Object.freeze(
    HANAFUDA_DECK.reduce(function (acc, c) {
      acc[c.id] = c;
      return acc;
    }, {})
  );
  var ALL_CARD_IDS = Object.freeze(HANAFUDA_DECK.map(function (c) { return c.id; }));

  var DEFAULT_RULES = Object.freeze({
    enableDoubleSeven: true,
    enableViewingYaku: true,
  });

  // FIPS 180-4 SHA-256 constants
  var SHA256_H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  var SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);

  function utf8ToBytes(str) {
    var out = [];
    for (var i = 0; i < str.length; i += 1) {
      var code = str.charCodeAt(i);
      if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
        var next = str.charCodeAt(i + 1);
        if (next >= 0xdc00 && next <= 0xdfff) {
          code = ((code - 0xd800) << 10) + (next - 0xdc00) + 0x10000;
          i += 1;
        }
      }
      if (code < 0x80) {
        out.push(code);
      } else if (code < 0x800) {
        out.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      } else if (code < 0x10000) {
        out.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
      } else {
        out.push(
          0xf0 | (code >> 18),
          0x80 | ((code >> 12) & 0x3f),
          0x80 | ((code >> 6) & 0x3f),
          0x80 | (code & 0x3f)
        );
      }
    }
    return new Uint8Array(out);
  }

  function rotr(value, bits) {
    return (value >>> bits) | (value << (32 - bits));
  }

  function sha256Hex(message) {
    var bytes = utf8ToBytes(message);
    var bitLen = bytes.length * 8;
    var paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
    var padded = new Uint8Array(paddedLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;

    var view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);

    var h0 = SHA256_H[0], h1 = SHA256_H[1], h2 = SHA256_H[2], h3 = SHA256_H[3];
    var h4 = SHA256_H[4], h5 = SHA256_H[5], h6 = SHA256_H[6], h7 = SHA256_H[7];
    var w = new Uint32Array(64);

    for (var offset = 0; offset < paddedLen; offset += 64) {
      var i;
      for (i = 0; i < 16; i += 1) {
        w[i] = view.getUint32(offset + i * 4, false);
      }
      for (i = 16; i < 64; i += 1) {
        var s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        var s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (i = 0; i < 64; i += 1) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) >>> 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0;
      h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0;
      h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0;
      h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0;
      h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map(function (n) { return n.toString(16).padStart(8, "0"); })
      .join("");
  }

  function sha256WebCrypto(message) {
    if (global.crypto && global.crypto.subtle && typeof global.TextEncoder === "function") {
      var data = new global.TextEncoder().encode(message);
      return global.crypto.subtle.digest("SHA-256", data).then(function (buf) {
        var arr = new Uint8Array(buf);
        var hex = "";
        for (var i = 0; i < arr.length; i += 1) {
          hex += arr[i].toString(16).padStart(2, "0");
        }
        return hex;
      });
    }
    return Promise.resolve(sha256Hex(message));
  }

  function mulberry32(seed) {
    var state = seed >>> 0;
    return function () {
      state = (state + 0x6d2b79f5) >>> 0;
      var t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createDailySeed(dateKey) {
    var hash = sha256Hex("akefuda-daily-v1:" + dateKey);
    return parseInt(hash.slice(0, 8), 16) >>> 0;
  }

  function createRandomSeed() {
    if (global.crypto && typeof global.crypto.getRandomValues === "function") {
      var arr = new Uint32Array(1);
      global.crypto.getRandomValues(arr);
      return arr[0] >>> 0;
    }
    return ((Date.now() & 0xffffffff) ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
  }

  function shuffleDeckWithSeed(seed) {
    var deck = ALL_CARD_IDS.slice();
    var rng = mulberry32(seed >>> 0);
    for (var i = deck.length - 1; i > 0; i -= 1) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = deck[i];
      deck[i] = deck[j];
      deck[j] = tmp;
    }
    return deck;
  }

  function hasFourOfSameMonth(cardIds) {
    var counts = {};
    for (var i = 0; i < cardIds.length; i += 1) {
      var m = CARD_BY_ID[cardIds[i]].month;
      counts[m] = (counts[m] || 0) + 1;
      if (counts[m] >= 4) return true;
    }
    return false;
  }

  function buildFairSeedPayload(params) {
    return (
      "v1|mode=" + params.mode +
      "|round=" + params.round +
      "|seed=" + (params.effectiveSeed >>> 0) +
      "|deck=" + params.deckIds.join(",")
    );
  }

  function createRoundFairDeal(params) {
    var roundSeedBase = ((params.baseSeed >>> 0) + Math.imul(params.round, 2654435761)) >>> 0;
    var redealCount = 0;
    var effectiveSeed = roundSeedBase;
    var deckIds = shuffleDeckWithSeed(effectiveSeed);

    while (hasFourOfSameMonth(deckIds.slice(16, 24)) && redealCount < 32) {
      redealCount += 1;
      effectiveSeed = (roundSeedBase + redealCount) >>> 0;
      deckIds = shuffleDeckWithSeed(effectiveSeed);
    }

    var payload = buildFairSeedPayload({
      mode: params.mode,
      round: params.round,
      effectiveSeed: effectiveSeed,
      deckIds: deckIds,
    });
    var commitHash = sha256Hex(payload);

    return {
      mode: params.mode,
      round: params.round,
      baseSeed: params.baseSeed >>> 0,
      effectiveSeed: effectiveSeed,
      redealCount: redealCount,
      deckIds: deckIds,
      payload: payload,
      commitHash: commitHash,
      playerHandIds: deckIds.slice(0, 8),
      aiHandIds: deckIds.slice(8, 16),
      fieldIds: deckIds.slice(16, 24),
      drawPileIds: deckIds.slice(24, 48),
    };
  }

  function verifyFairDealProofAsync(proof) {
    var recomputedDeck = shuffleDeckWithSeed(proof.effectiveSeed);
    var expectedDeckMatches =
      recomputedDeck.length === proof.deckIds.length &&
      recomputedDeck.every(function (id, idx) { return id === proof.deckIds[idx]; });
    var recomputedPayload = buildFairSeedPayload({
      mode: proof.mode,
      round: proof.round,
      effectiveSeed: proof.effectiveSeed,
      deckIds: recomputedDeck,
    });
    var uniqueCount = new Set(proof.deckIds).size;
    return sha256WebCrypto(recomputedPayload).then(function (webCryptoHash) {
      var syncHash = sha256Hex(recomputedPayload);
      var verified =
        expectedDeckMatches &&
        recomputedPayload === proof.payload &&
        webCryptoHash === proof.commitHash &&
        syncHash === proof.commitHash &&
        proof.deckIds.length === 48 &&
        uniqueCount === 48;
      return {
        verified: verified,
        recomputedHash: webCryptoHash,
        expectedDeckMatches: expectedDeckMatches,
        cardCount: proof.deckIds.length,
        uniqueCount: uniqueCount,
      };
    });
  }

  function formatShortHash(hash) {
    return hash.length <= 8 ? hash : hash.slice(0, 8) + "…";
  }

  // Yaku evaluation (synced with src/engine/yaku.ts)
  var AKATAN_IDS = ["m01_tanzaku", "m02_tanzaku", "m03_tanzaku"];
  var AOTAN_IDS = ["m06_tanzaku", "m09_tanzaku", "m10_tanzaku"];
  var INOSHIKACHO_IDS = ["m07_tane", "m10_tane", "m06_tane"];
  var NON_RAIN_HIKARI_IDS = ["m01_hikari", "m03_hikari", "m08_hikari", "m12_hikari"];
  var ALL_HIKARI_IDS = ["m01_hikari", "m03_hikari", "m08_hikari", "m11_hikari", "m12_hikari"];

  function evaluateYaku(capturedIds, rules) {
    var r = rules || DEFAULT_RULES;
    var set = new Set(capturedIds);
    var hikari = [], tane = [], tanzaku = [], kasu = [];

    for (var i = 0; i < capturedIds.length; i += 1) {
      var id = capturedIds[i];
      var card = CARD_BY_ID[id];
      if (!card) continue;
      if (card.rank === "hikari") hikari.push(id);
      else if (card.rank === "tane") {
        tane.push(id);
        if (card.isDualCup) kasu.push(id);
      } else if (card.rank === "tanzaku") tanzaku.push(id);
      else kasu.push(id);
    }

    var yakuList = [];
    var hasRain = set.has("m11_hikari");

    if (hikari.length === 5) yakuList.push({ id: "goko", points: 10, cardIds: hikari });
    else if (hikari.length === 4 && !hasRain) yakuList.push({ id: "shiko", points: 8, cardIds: hikari });
    else if (hikari.length === 4 && hasRain) yakuList.push({ id: "ameshiko", points: 7, cardIds: hikari });
    else if (hikari.length === 3 && !hasRain) yakuList.push({ id: "sanko", points: 5, cardIds: hikari });

    var hasIno = INOSHIKACHO_IDS.every(function (id) { return set.has(id); });
    if (hasIno) {
      yakuList.push({ id: "inoshikacho", points: 5 + Math.max(0, tane.length - 3), cardIds: INOSHIKACHO_IDS.slice() });
    }

    if (r.enableViewingYaku) {
      if (set.has("m03_hikari") && set.has("m09_tane")) {
        yakuList.push({ id: "hanami", points: 5, cardIds: ["m03_hikari", "m09_tane"] });
      }
      if (set.has("m08_hikari") && set.has("m09_tane")) {
        yakuList.push({ id: "tsukimi", points: 5, cardIds: ["m08_hikari", "m09_tane"] });
      }
    }

    var hasAka = AKATAN_IDS.every(function (id) { return set.has(id); });
    var hasAo = AOTAN_IDS.every(function (id) { return set.has(id); });
    if (hasAka && hasAo) {
      yakuList.push({ id: "akatan", points: 5, cardIds: AKATAN_IDS.slice() });
      yakuList.push({ id: "aotan", points: 5 + Math.max(0, tanzaku.length - 6), cardIds: AOTAN_IDS.slice() });
    } else if (hasAka) {
      yakuList.push({ id: "akatan", points: 5 + Math.max(0, tanzaku.length - 3), cardIds: AKATAN_IDS.slice() });
    } else if (hasAo) {
      yakuList.push({ id: "aotan", points: 5 + Math.max(0, tanzaku.length - 3), cardIds: AOTAN_IDS.slice() });
    }

    if (!hasIno && tane.length >= 5) yakuList.push({ id: "tane", points: 1 + (tane.length - 5), cardIds: tane });
    if (!hasAka && !hasAo && tanzaku.length >= 5) yakuList.push({ id: "tanzaku", points: 1 + (tanzaku.length - 5), cardIds: tanzaku });
    if (kasu.length >= 10) yakuList.push({ id: "kasu", points: 1 + (kasu.length - 10), cardIds: kasu });

    var basePoints = yakuList.reduce(function (s, y) { return s + y.points; }, 0);
    return {
      yakuList: yakuList,
      basePoints: basePoints,
      hikariCount: hikari.length,
      taneCount: tane.length,
      tanzakuCount: tanzaku.length,
      kasuCount: kasu.length,
    };
  }

  function calculateFinalRoundPoints(basePoints, options) {
    var safeBase = Number.isFinite(basePoints) && basePoints > 0 ? Math.floor(basePoints) : 0;
    if (safeBase === 0) {
      return { basePoints: 0, multiplier: 1, finalPoints: 0, doubledBySeven: false, doubledByKoiKoi: false };
    }
    var doubledBySeven = Boolean(options.enableDoubleSeven) && safeBase >= 7;
    var doubledByKoiKoi = Boolean(options.opponentCalledKoiKoi);
    var multiplier = (doubledBySeven ? 2 : 1) * (doubledByKoiKoi ? 2 : 1);
    return {
      basePoints: safeBase,
      multiplier: multiplier,
      finalPoints: safeBase * multiplier,
      doubledBySeven: doubledBySeven,
      doubledByKoiKoi: doubledByKoiKoi,
    };
  }

  function computeYakuRadar(capturedIds, ownHandIds, fieldIds, rules) {
    var r = rules || DEFAULT_RULES;
    var set = new Set(capturedIds);
    var visible = new Set(ownHandIds.concat(fieldIds));
    var ev = evaluateYaku(capturedIds, r);
    var items = [];

    var nonRain = NON_RAIN_HIKARI_IDS.filter(function (id) { return set.has(id); });
    var allH = ALL_HIKARI_IDS.filter(function (id) { return set.has(id); });
    if (allH.length >= 4) {
      var missG = ALL_HIKARI_IDS.filter(function (id) { return !set.has(id); });
      items.push({ id: "goko", current: allH.length, target: 5, points: 10, completed: allH.length === 5, actionableOnBoard: missG.some(function (id) { return visible.has(id); }) });
    } else if (nonRain.length >= 1) {
      var missH = NON_RAIN_HIKARI_IDS.filter(function (id) { return !set.has(id); });
      items.push({
        id: nonRain.length >= 3 ? "shiko" : "sanko",
        current: nonRain.length,
        target: nonRain.length >= 3 ? 4 : 3,
        points: nonRain.length >= 3 ? 8 : 5,
        completed: nonRain.length >= 4,
        actionableOnBoard: missH.some(function (id) { return visible.has(id); }),
      });
    }

    var ino = INOSHIKACHO_IDS.filter(function (id) { return set.has(id); });
    if (ino.length >= 1) {
      var missIno = INOSHIKACHO_IDS.filter(function (id) { return !set.has(id); });
      items.push({ id: "inoshikacho", current: ino.length, target: 3, points: 5, completed: ino.length === 3, actionableOnBoard: missIno.some(function (id) { return visible.has(id); }) });
    }

    if (r.enableViewingYaku) {
      [["hanami", ["m03_hikari", "m09_tane"]], ["tsukimi", ["m08_hikari", "m09_tane"]]].forEach(function (pair) {
        var cnt = pair[1].filter(function (id) { return set.has(id); }).length;
        if (cnt >= 1) {
          var miss = pair[1].filter(function (id) { return !set.has(id); });
          items.push({ id: pair[0], current: cnt, target: 2, points: 5, completed: cnt === 2, actionableOnBoard: miss.some(function (id) { return visible.has(id); }) });
        }
      });
    }

    var aka = AKATAN_IDS.filter(function (id) { return set.has(id); }).length;
    if (aka >= 1) {
      var missAka = AKATAN_IDS.filter(function (id) { return !set.has(id); });
      items.push({ id: "akatan", current: aka, target: 3, points: 5, completed: aka === 3, actionableOnBoard: missAka.some(function (id) { return visible.has(id); }) });
    }
    var ao = AOTAN_IDS.filter(function (id) { return set.has(id); }).length;
    if (ao >= 1) {
      var missAo = AOTAN_IDS.filter(function (id) { return !set.has(id); });
      items.push({ id: "aotan", current: ao, target: 3, points: 5, completed: ao === 3, actionableOnBoard: missAo.some(function (id) { return visible.has(id); }) });
    }

    if (ino.length < 3 && ev.taneCount >= 2) {
      items.push({ id: "tane", current: ev.taneCount, target: 5, points: Math.max(1, ev.taneCount - 4), completed: ev.taneCount >= 5, actionableOnBoard: fieldIds.some(function (id) { return CARD_BY_ID[id].rank === "tane"; }) });
    }
    if (aka < 3 && ao < 3 && ev.tanzakuCount >= 2) {
      items.push({ id: "tanzaku", current: ev.tanzakuCount, target: 5, points: Math.max(1, ev.tanzakuCount - 4), completed: ev.tanzakuCount >= 5, actionableOnBoard: fieldIds.some(function (id) { return CARD_BY_ID[id].rank === "tanzaku"; }) });
    }
    if (ev.kasuCount >= 4) {
      items.push({ id: "kasu", current: ev.kasuCount, target: 10, points: Math.max(1, ev.kasuCount - 9), completed: ev.kasuCount >= 10, actionableOnBoard: fieldIds.some(function (id) { return CARD_BY_ID[id].rank === "kasu" || CARD_BY_ID[id].isDualCup; }) });
    }

    return items.sort(function (a, b) {
      if (a.completed !== b.completed) return a.completed ? -1 : 1;
      var ra = a.current / a.target;
      var rb = b.current / b.target;
      if (Math.abs(rb - ra) > 0.001) return rb - ra;
      if (a.actionableOnBoard !== b.actionableOnBoard) return a.actionableOnBoard ? -1 : 1;
      return b.points - a.points;
    });
  }

  // Zero-Peeking AI (synced with src/engine/ai.ts)
  function cardIntrinsicValue(id) {
    var c = CARD_BY_ID[id];
    if (c.rank === "hikari") return c.isRainHikari ? 18 : 26;
    if (c.rank === "tane") return c.isDualCup ? 22 : (c.isInoShikaCho ? 16 : 10);
    if (c.rank === "tanzaku") return (c.ribbonType === "akatan" || c.ribbonType === "aotan") ? 12 : 7;
    return 4;
  }

  function computeThreatBlockingBonus(cardId, opponentCaptured, rules) {
    var oppSet = new Set(opponentCaptured);
    var c = CARD_BY_ID[cardId];
    var bonus = 0;
    if (c.rank === "hikari" && opponentCaptured.filter(function (x) { return CARD_BY_ID[x].rank === "hikari"; }).length >= 2) bonus += 24;
    if (c.isInoShikaCho) {
      var oppIno = INOSHIKACHO_IDS.filter(function (x) { return oppSet.has(x); }).length;
      if (oppIno >= 2) bonus += 28;
      else if (oppIno === 1) bonus += 8;
    }
    if (c.ribbonType === "akatan" && AKATAN_IDS.filter(function (x) { return oppSet.has(x); }).length >= 2) bonus += 25;
    if (c.ribbonType === "aotan" && AOTAN_IDS.filter(function (x) { return oppSet.has(x); }).length >= 2) bonus += 25;
    if (rules.enableViewingYaku) {
      if (cardId === "m09_tane" && (oppSet.has("m03_hikari") || oppSet.has("m08_hikari"))) bonus += 30;
      if ((cardId === "m03_hikari" || cardId === "m08_hikari") && oppSet.has("m09_tane")) bonus += 26;
    }
    return bonus;
  }

  function evaluateCandidateCapture(obs, handCardId, capturedFromField, diff) {
    var beforeEv = evaluateYaku(obs.aiCaptured, obs.rules);
    var nextCap = obs.aiCaptured.concat([handCardId], capturedFromField);
    var afterEv = evaluateYaku(nextCap, obs.rules);
    var yakuDelta = afterEv.basePoints - beforeEv.basePoints;
    var baseCardScore = cardIntrinsicValue(handCardId) + capturedFromField.reduce(function (s, id) { return s + cardIntrinsicValue(id); }, 0);
    if (diff === "ume") return baseCardScore * 0.65 + yakuDelta * 6 + capturedFromField.length * 4;

    var nextSet = new Set(nextCap);
    var synergy = 0;
    if (INOSHIKACHO_IDS.filter(function (x) { return nextSet.has(x); }).length === 2) synergy += 14;
    if (AKATAN_IDS.filter(function (x) { return nextSet.has(x); }).length === 2) synergy += 12;
    if (AOTAN_IDS.filter(function (x) { return nextSet.has(x); }).length === 2) synergy += 12;
    if (diff === "take") return baseCardScore + yakuDelta * 16 + synergy;

    var blockBonus = computeThreatBlockingBonus(handCardId, obs.playerCaptured, obs.rules) +
      capturedFromField.reduce(function (s, id) { return s + computeThreatBlockingBonus(id, obs.playerCaptured, obs.rules); }, 0);
    return baseCardScore * 1.1 + yakuDelta * 22 + synergy * 1.35 + blockBonus;
  }

  function evaluateCandidateDiscard(obs, handCardId, diff) {
    var value = cardIntrinsicValue(handCardId);
    if (diff === "ume") return -value;
    var month = CARD_BY_ID[handCardId].month;
    var seen =
      obs.aiCaptured.filter(function (c) { return CARD_BY_ID[c].month === month; }).length +
      obs.playerCaptured.filter(function (c) { return CARD_BY_ID[c].month === month; }).length +
      obs.field.filter(function (c) { return CARD_BY_ID[c].month === month; }).length +
      obs.aiHand.filter(function (c) { return CARD_BY_ID[c].month === month; }).length;
    var safety = seen >= 3 ? 12 : (seen === 2 ? 4 : 0);
    if (diff === "take") return -value + safety;
    return -value * 1.2 + safety - computeThreatBlockingBonus(handCardId, obs.playerCaptured, obs.rules) * 1.1;
  }

  function chooseAiMove(obs, diff) {
    var best = null;
    for (var i = 0; i < obs.aiHand.length; i += 1) {
      var handCardId = obs.aiHand[i];
      var m = CARD_BY_ID[handCardId].month;
      var matches = obs.field.filter(function (fid) { return CARD_BY_ID[fid].month === m; });
      var score;
      if (matches.length === 0) {
        score = evaluateCandidateDiscard(obs, handCardId, diff);
        if (!best || score > best.scoreEstimate) best = { handCardId: handCardId, targetFieldCardId: null, scoreEstimate: score };
      } else if (matches.length === 3) {
        score = evaluateCandidateCapture(obs, handCardId, matches, diff) + 18;
        if (!best || score > best.scoreEstimate) best = { handCardId: handCardId, targetFieldCardId: matches[0], scoreEstimate: score };
      } else {
        for (var k = 0; k < matches.length; k += 1) {
          score = evaluateCandidateCapture(obs, handCardId, [matches[k]], diff);
          if (!best || score > best.scoreEstimate) best = { handCardId: handCardId, targetFieldCardId: matches[k], scoreEstimate: score };
        }
      }
    }
    return best || { handCardId: obs.aiHand[0], targetFieldCardId: null, scoreEstimate: 0 };
  }

  function chooseAiDrawMatch(obs, drawnCardId, candidates, diff) {
    var bestId = candidates[0];
    var bestScore = -Infinity;
    for (var i = 0; i < candidates.length; i += 1) {
      var s = evaluateCandidateCapture(obs, drawnCardId, [candidates[i]], diff);
      if (s > bestScore) {
        bestScore = s;
        bestId = candidates[i];
      }
    }
    return bestId;
  }

  function chooseAiKoiKoi(obs, currentBasePoints, diff) {
    if (obs.aiHand.length === 0 || obs.playerCalledKoiKoi || currentBasePoints >= 7) return "agari";
    if (diff === "ume") return currentBasePoints <= 1 && obs.aiHand.length >= 6 ? "koikoi" : "agari";
    var oppEv = evaluateYaku(obs.playerCaptured, obs.rules);
    var oppDanger = oppEv.hikariCount >= 2 || oppEv.taneCount >= 4 || oppEv.tanzakuCount >= 4 || oppEv.kasuCount >= 8;
    if (diff === "take") {
      if (oppDanger) return "agari";
      return currentBasePoints <= 3 && obs.aiHand.length >= 4 ? "koikoi" : "agari";
    }
    if (oppDanger || obs.aiHand.length <= 2 || currentBasePoints >= 5) return "agari";
    var hasMatch = obs.aiHand.some(function (hid) {
      return obs.field.some(function (fid) { return CARD_BY_ID[fid].month === CARD_BY_ID[hid].month; });
    });
    return hasMatch && obs.aiHand.length >= 3 && currentBasePoints <= 4 ? "koikoi" : "agari";
  }

  // Round State Machine
  function getMatchingFieldCards(field, cardId) {
    var m = CARD_BY_ID[cardId].month;
    return field.filter(function (fid) { return CARD_BY_ID[fid].month === m; });
  }

  function extractPublicAiObservation(state) {
    return Object.freeze({
      aiHand: Object.freeze(state.aiHand.slice()),
      field: Object.freeze(state.field.slice()),
      aiCaptured: Object.freeze(state.aiCaptured.slice()),
      playerCaptured: Object.freeze(state.playerCaptured.slice()),
      drawPileCount: state.drawPile.length,
      playerHandCount: state.playerHand.length,
      aiCalledKoiKoi: state.aiCalledKoiKoi,
      playerCalledKoiKoi: state.playerCalledKoiKoi,
      aiLastYakuPoints: state.aiLastYakuPoints,
      playerLastYakuPoints: state.playerLastYakuPoints,
      rules: state.rules,
    });
  }

  function resolveCardPlacement(field, playedCardId, targetFieldId) {
    var matches = getMatchingFieldCards(field, playedCardId);
    if (matches.length === 0) {
      return { nextField: field.concat([playedCardId]), captured: [] };
    }
    if (matches.length === 3) {
      var rem = new Set(matches);
      return {
        nextField: field.filter(function (id) { return !rem.has(id); }),
        captured: [playedCardId].concat(matches),
      };
    }
    var target = targetFieldId && matches.indexOf(targetFieldId) >= 0 ? targetFieldId : matches[0];
    return {
      nextField: field.filter(function (id) { return id !== target; }),
      captured: [playedCardId, target],
    };
  }

  function createDemoRound(params) {
    var opts = params || {};
    var mode = opts.mode || "daily";
    var difficulty = opts.difficulty || "take";
    var baseSeed = typeof opts.seed === "number" ? (opts.seed >>> 0) : createRandomSeed();
    var deal = createRoundFairDeal({ mode: mode, round: 1, baseSeed: baseSeed });
    return {
      mode: mode,
      difficulty: difficulty,
      rules: DEFAULT_RULES,
      dailyDateKey: opts.dailyDateKey || null,
      phase: "player_play_hand",
      turnNumber: 1,
      fairProof: {
        mode: deal.mode,
        round: deal.round,
        baseSeed: deal.baseSeed,
        effectiveSeed: deal.effectiveSeed,
        redealCount: deal.redealCount,
        deckIds: deal.deckIds,
        payload: deal.payload,
        commitHash: deal.commitHash,
      },
      playerHand: deal.playerHandIds,
      aiHand: deal.aiHandIds,
      field: deal.fieldIds,
      drawPile: deal.drawPileIds,
      playerCaptured: [],
      aiCaptured: [],
      playerCalledKoiKoi: false,
      aiCalledKoiKoi: false,
      playerLastYakuPoints: 0,
      aiLastYakuPoints: 0,
      pendingHandCardId: null,
      pendingDrawnCardId: null,
      pendingMatchCandidates: [],
      lastAction: null,
      roundSummary: null,
    };
  }

  function finalizeRound(state, winner, yakuList, basePoints) {
    var oppKoi = winner === "player" ? state.aiCalledKoiKoi : (winner === "ai" ? state.playerCalledKoiKoi : false);
    var breakdown = calculateFinalRoundPoints(basePoints, {
      opponentCalledKoiKoi: oppKoi,
      enableDoubleSeven: state.rules.enableDoubleSeven,
    });
    return Object.assign({}, state, {
      phase: "round_over",
      pendingHandCardId: null,
      pendingDrawnCardId: null,
      pendingMatchCandidates: [],
      roundSummary: {
        winner: winner,
        yakuList: yakuList,
        breakdown: breakdown,
        fairProof: state.fairProof,
      },
    });
  }

  function advanceToNextTurn(state, justFinished) {
    if (state.playerHand.length === 0 && state.aiHand.length === 0) {
      return finalizeRound(state, "draw", [], 0);
    }
    var nextActor = justFinished === "player" ? "ai" : "player";
    var nextHas = nextActor === "player" ? state.playerHand.length > 0 : state.aiHand.length > 0;
    if (!nextHas) {
      return Object.assign({}, state, {
        phase: justFinished === "player" ? "player_play_hand" : "ai_turn",
        turnNumber: state.turnNumber + 1,
      });
    }
    return Object.assign({}, state, {
      phase: nextActor === "player" ? "player_play_hand" : "ai_turn",
      turnNumber: state.turnNumber + 1,
    });
  }

  function finishTurnAfterDraw(state, actor, handCardId, drawnCardId, capturedThisTurn) {
    var updated = Object.assign({}, state, {
      pendingHandCardId: null,
      pendingDrawnCardId: null,
      pendingMatchCandidates: [],
      lastAction: {
        actor: actor,
        handCardId: handCardId,
        drawnCardId: drawnCardId,
        capturedIds: capturedThisTurn,
        koikoiCalled: false,
      },
    });

    var cap = actor === "player" ? updated.playerCaptured : updated.aiCaptured;
    var hand = actor === "player" ? updated.playerHand : updated.aiHand;
    var prevBest = actor === "player" ? updated.playerLastYakuPoints : updated.aiLastYakuPoints;
    var ev = evaluateYaku(cap, updated.rules);

    if (ev.basePoints > prevBest) {
      if (hand.length === 0) {
        return finalizeRound(updated, actor, ev.yakuList, ev.basePoints);
      }
      if (actor === "player") {
        return Object.assign({}, updated, { phase: "player_koikoi_decision" });
      }
      var aiDec = chooseAiKoiKoi(extractPublicAiObservation(updated), ev.basePoints, updated.difficulty);
      if (aiDec === "agari") {
        return finalizeRound(updated, "ai", ev.yakuList, ev.basePoints);
      }
      return advanceToNextTurn(
        Object.assign({}, updated, {
          aiCalledKoiKoi: true,
          aiLastYakuPoints: ev.basePoints,
          lastAction: Object.assign({}, updated.lastAction, { koikoiCalled: true }),
        }),
        "ai"
      );
    }

    return advanceToNextTurn(updated, actor);
  }

  function performPlayerDrawStep(state, handCardId, capturedFromHand) {
    if (state.drawPile.length === 0) {
      return finishTurnAfterDraw(state, "player", handCardId, null, capturedFromHand);
    }
    var drawn = state.drawPile[0];
    var rest = state.drawPile.slice(1);
    var matches = getMatchingFieldCards(state.field, drawn);
    if (matches.length === 2) {
      return Object.assign({}, state, {
        drawPile: rest,
        phase: "player_choose_draw_match",
        pendingHandCardId: handCardId,
        pendingDrawnCardId: drawn,
        pendingMatchCandidates: matches,
      });
    }
    var resolved = resolveCardPlacement(state.field, drawn, matches[0] || null);
    var next = Object.assign({}, state, {
      drawPile: rest,
      field: resolved.nextField,
      playerCaptured: state.playerCaptured.concat(resolved.captured),
    });
    return finishTurnAfterDraw(next, "player", handCardId, drawn, capturedFromHand.concat(resolved.captured));
  }

  function playPlayerHandCard(state, handCardId, targetFieldId) {
    if (state.phase !== "player_play_hand" || state.playerHand.indexOf(handCardId) < 0) return state;
    var matches = getMatchingFieldCards(state.field, handCardId);
    if (matches.length === 2 && (!targetFieldId || matches.indexOf(targetFieldId) < 0)) {
      return Object.assign({}, state, {
        phase: "player_choose_hand_match",
        pendingHandCardId: handCardId,
        pendingMatchCandidates: matches,
      });
    }
    var nextHand = state.playerHand.filter(function (id) { return id !== handCardId; });
    var resolved = resolveCardPlacement(state.field, handCardId, targetFieldId || null);
    var afterHand = Object.assign({}, state, {
      playerHand: nextHand,
      field: resolved.nextField,
      playerCaptured: state.playerCaptured.concat(resolved.captured),
    });
    return performPlayerDrawStep(afterHand, handCardId, resolved.captured);
  }

  function selectPlayerFieldMatch(state, targetFieldId) {
    if (state.phase === "player_choose_hand_match" && state.pendingHandCardId && state.pendingMatchCandidates.indexOf(targetFieldId) >= 0) {
      var reverted = Object.assign({}, state, {
        phase: "player_play_hand",
        pendingHandCardId: null,
        pendingMatchCandidates: [],
      });
      return playPlayerHandCard(reverted, state.pendingHandCardId, targetFieldId);
    }
    if (state.phase === "player_choose_draw_match" && state.pendingDrawnCardId && state.pendingHandCardId && state.pendingMatchCandidates.indexOf(targetFieldId) >= 0) {
      var resolved = resolveCardPlacement(state.field, state.pendingDrawnCardId, targetFieldId);
      var next = Object.assign({}, state, {
        field: resolved.nextField,
        playerCaptured: state.playerCaptured.concat(resolved.captured),
      });
      return finishTurnAfterDraw(next, "player", state.pendingHandCardId, state.pendingDrawnCardId, resolved.captured);
    }
    return state;
  }

  function cancelPlayerHandChoice(state) {
    if (state.phase !== "player_choose_hand_match") return state;
    return Object.assign({}, state, {
      phase: "player_play_hand",
      pendingHandCardId: null,
      pendingMatchCandidates: [],
    });
  }

  function resolvePlayerKoiKoiDecision(state, decision) {
    if (state.phase !== "player_koikoi_decision") return state;
    var ev = evaluateYaku(state.playerCaptured, state.rules);
    if (decision === "agari") {
      return finalizeRound(state, "player", ev.yakuList, ev.basePoints);
    }
    return advanceToNextTurn(
      Object.assign({}, state, {
        playerCalledKoiKoi: true,
        playerLastYakuPoints: ev.basePoints,
        lastAction: state.lastAction ? Object.assign({}, state.lastAction, { koikoiCalled: true }) : null,
      }),
      "player"
    );
  }

  function executeAiTurn(state) {
    if (state.phase !== "ai_turn" || state.aiHand.length === 0) return state;
    var move = chooseAiMove(extractPublicAiObservation(state), state.difficulty);
    var nextAiHand = state.aiHand.filter(function (id) { return id !== move.handCardId; });
    var resolvedHand = resolveCardPlacement(state.field, move.handCardId, move.targetFieldCardId);
    var working = Object.assign({}, state, {
      aiHand: nextAiHand,
      field: resolvedHand.nextField,
      aiCaptured: state.aiCaptured.concat(resolvedHand.captured),
    });

    var drawn = null;
    var capDraw = [];
    if (working.drawPile.length > 0) {
      drawn = working.drawPile[0];
      var rest = working.drawPile.slice(1);
      var matches = getMatchingFieldCards(working.field, drawn);
      var chosen = matches[0] || null;
      if (matches.length === 2) {
        chosen = chooseAiDrawMatch(
          extractPublicAiObservation(Object.assign({}, working, { drawPile: rest })),
          drawn,
          matches,
          working.difficulty
        );
      }
      var resolvedDraw = resolveCardPlacement(working.field, drawn, chosen);
      capDraw = resolvedDraw.captured;
      working = Object.assign({}, working, {
        drawPile: rest,
        field: resolvedDraw.nextField,
        aiCaptured: working.aiCaptured.concat(resolvedDraw.captured),
      });
    }
    return finishTurnAfterDraw(working, "ai", move.handCardId, drawn, resolvedHand.captured.concat(capDraw));
  }

  global.AkeFudaEngine = {
    HANAFUDA_DECK: HANAFUDA_DECK,
    CARD_BY_ID: CARD_BY_ID,
    ALL_CARD_IDS: ALL_CARD_IDS,
    DEFAULT_RULES: DEFAULT_RULES,
    sha256Hex: sha256Hex,
    sha256WebCrypto: sha256WebCrypto,
    mulberry32: mulberry32,
    createDailySeed: createDailySeed,
    createRandomSeed: createRandomSeed,
    shuffleDeckWithSeed: shuffleDeckWithSeed,
    createRoundFairDeal: createRoundFairDeal,
    verifyFairDealProofAsync: verifyFairDealProofAsync,
    formatShortHash: formatShortHash,
    evaluateYaku: evaluateYaku,
    calculateFinalRoundPoints: calculateFinalRoundPoints,
    computeYakuRadar: computeYakuRadar,
    getMatchingFieldCards: getMatchingFieldCards,
    createDemoRound: createDemoRound,
    playPlayerHandCard: playPlayerHandCard,
    selectPlayerFieldMatch: selectPlayerFieldMatch,
    cancelPlayerHandChoice: cancelPlayerHandChoice,
    resolvePlayerKoiKoiDecision: resolvePlayerKoiKoiDecision,
    executeAiTurn: executeAiTurn,
  };
})(typeof window !== "undefined" ? window : globalThis);
