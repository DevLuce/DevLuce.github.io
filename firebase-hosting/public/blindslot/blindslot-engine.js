/* BlindSlot Deterministic Ranking, 16-Bracket, S-D Tier & ?d= Challenge Codec
 * 100% Bit-Compatible with BlindSlot Mobile App (src/engine/dailySeed.ts, rankingEngine.ts, challengeCodec.ts)
 */
(function (root) {
  "use strict";

  var DAILY_EPOCH = "2026-12-01";
  var OFFICIAL_WEB_BASE = "https://devluce-studio.web.app/blindslot/";
  var BASE64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var BASE64_LOOKUP = new Uint8Array(128);
  for (var k = 0; k < 128; k += 1) BASE64_LOOKUP[k] = 255;
  for (var i = 0; i < BASE64_CHARS.length; i += 1) {
    BASE64_LOOKUP[BASE64_CHARS.charCodeAt(i)] = i;
  }

  function hashString(input) {
    var hash = 2166136261;
    for (var i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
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

  function seededShuffle(items, seed) {
    var copy = items.slice();
    var rand = mulberry32(seed);
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getLocalDateKey(date) {
    var dObj = date || new Date();
    var y = dObj.getFullYear();
    var m = String(dObj.getMonth() + 1).padStart(2, "0");
    var d = String(dObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function parseUtcDateKeyMs(dateKey) {
    var parts = String(dateKey).split("-").map(function (p) { return parseInt(p, 10); });
    if (parts.length !== 3 || parts.some(function (n) { return !Number.isFinite(n); })) {
      return Date.UTC(2026, 11, 1);
    }
    return Date.UTC(parts[0], parts[1] - 1, parts[2]);
  }

  function daysBetweenDateKeys(startDateKey, endDateKey) {
    return Math.floor((parseUtcDateKeyMs(endDateKey) - parseUtcDateKeyMs(startDateKey)) / 86400000);
  }

  function getDailyNumber(dateKey) {
    return Math.max(1, daysBetweenDateKeys(DAILY_EPOCH, dateKey) + 1);
  }

  function getDailySeed(dateKey) {
    return hashString("blind5:" + dateKey);
  }

  function pickDailyBlind5(dateKey, globalDecks) {
    if (!globalDecks || globalDecks.length === 0) {
      throw new Error("Cannot pick Daily Blind 5 from empty deck list.");
    }
    var seed = getDailySeed(dateKey);
    var rand = mulberry32(seed);
    var deckIndex = Math.floor(rand() * globalDecks.length);
    var deck = globalDecks[deckIndex];
    var shuffled = seededShuffle(deck.items, (seed ^ 0x9e3779b9) >>> 0);
    var drawOrder = shuffled.slice(0, Math.min(5, shuffled.length));
    return {
      dailyNumber: getDailyNumber(dateKey),
      dateKey: dateKey,
      seed: seed,
      deck: deck,
      drawOrder: drawOrder
    };
  }

  function createBlindSession(input) {
    var targetCount = input.mode === "blind10" ? 10 : 5;
    var drawOrder = input.exactDrawOrder
      ? input.exactDrawOrder.slice(0, targetCount)
      : seededShuffle(input.items, (input.seed ^ 0x9e3779b9) >>> 0).slice(
          0,
          Math.min(targetCount, input.items.length)
        );
    var slotCount = drawOrder.length;
    var slots = [];
    for (var i = 0; i < slotCount; i += 1) slots.push(null);

    return {
      kind: "blind",
      mode: input.mode === "blind10" ? "blind10" : "daily5",
      deckId: input.deckId,
      deckTitle: input.deckTitle,
      isDaily: Boolean(input.isDaily),
      dailyDate: input.dailyDate || null,
      dailyNumber: input.dailyNumber || null,
      seed: input.seed >>> 0,
      slotCount: slotCount,
      drawOrder: drawOrder,
      currentDrawIndex: 0,
      slots: slots,
      swappedOnce: false,
      challengerRanks: input.challengerRanks || null,
      challengerTopLabel: input.challengerTopLabel || null
    };
  }

  function getCurrentBlindCard(session) {
    if (session.currentDrawIndex >= session.drawOrder.length) return null;
    return session.drawOrder[session.currentDrawIndex] || null;
  }

  function getLockedSlotCount(session) {
    var count = 0;
    for (var i = 0; i < session.slots.length; i += 1) {
      if (session.slots[i]) count += 1;
    }
    return count;
  }

  function isBlindSessionComplete(session) {
    return (
      session.slots.length > 0 &&
      getLockedSlotCount(session) === session.slots.length &&
      session.currentDrawIndex >= session.drawOrder.length
    );
  }

  function placeCardInSlot(session, slotIndex) {
    if (slotIndex < 0 || slotIndex >= session.slots.length) return session;
    if (session.slots[slotIndex] !== null) return session;
    var card = getCurrentBlindCard(session);
    if (!card) return session;
    var nextSlots = session.slots.slice();
    nextSlots[slotIndex] = card;
    return Object.assign({}, session, {
      slots: nextSlots,
      currentDrawIndex: session.currentDrawIndex + 1
    });
  }

  function canUseBlindSwap(session) {
    return !session.swappedOnce && getLockedSlotCount(session) >= 2;
  }

  function swapLockedSlots(session, indexA, indexB) {
    if (!canUseBlindSwap(session)) return session;
    if (
      indexA === indexB ||
      indexA < 0 ||
      indexB < 0 ||
      indexA >= session.slots.length ||
      indexB >= session.slots.length
    ) {
      return session;
    }
    var itemA = session.slots[indexA];
    var itemB = session.slots[indexB];
    if (!itemA || !itemB) return session;
    var nextSlots = session.slots.slice();
    nextSlots[indexA] = itemB;
    nextSlots[indexB] = itemA;
    return Object.assign({}, session, {
      slots: nextSlots,
      swappedOnce: true
    });
  }

  function resolveBracketSize(itemCount) {
    if (itemCount >= 16) return 16;
    if (itemCount >= 8) return 8;
    return 4;
  }

  function createBracketSession(input) {
    var bracketSize = resolveBracketSize(input.items.length);
    var pool = seededShuffle(input.items, (input.seed ^ 0x85ebca6b) >>> 0).slice(0, bracketSize);
    return {
      kind: "bracket",
      mode: "bracket16",
      deckId: input.deckId,
      deckTitle: input.deckTitle,
      seed: input.seed >>> 0,
      bracketSize: bracketSize,
      currentRoundSize: bracketSize,
      currentRoundPool: pool,
      nextRoundWinners: [],
      matchIndex: 0,
      eliminatedByRound: {},
      champion: null,
      challengerRanks: input.challengerRanks || null,
      challengerTopLabel: input.challengerTopLabel || null
    };
  }

  function getCurrentBracketMatch(session) {
    if (session.champion) return null;
    var idx = session.matchIndex * 2;
    var a = session.currentRoundPool[idx];
    var b = session.currentRoundPool[idx + 1];
    if (!a || !b) return null;
    return [a, b];
  }

  function getBracketProgress(session) {
    var totalMatchesOverall = session.bracketSize - 1;
    var totalMatchesInRound = Math.max(1, session.currentRoundSize / 2);
    var completedBeforeRound = 0;
    var r = session.bracketSize;
    while (r > session.currentRoundSize) {
      completedBeforeRound += r / 2;
      r = r / 2;
    }
    var completedMatches = session.champion
      ? totalMatchesOverall
      : completedBeforeRound + session.matchIndex;
    return {
      roundSize: session.currentRoundSize,
      matchNumber: Math.min(totalMatchesInRound, session.matchIndex + 1),
      totalMatchesInRound: totalMatchesInRound,
      completedMatches: completedMatches,
      totalMatchesOverall: totalMatchesOverall
    };
  }

  function pickBracketWinner(session, side) {
    var match = getCurrentBracketMatch(session);
    if (!match) return session;
    var winner = side === "A" ? match[0] : match[1];
    var loser = side === "A" ? match[1] : match[0];

    var nextEliminated = Object.assign({}, session.eliminatedByRound);
    var existing = nextEliminated[session.currentRoundSize]
      ? nextEliminated[session.currentRoundSize].slice()
      : [];
    existing.push(loser);
    nextEliminated[session.currentRoundSize] = existing;

    var nextWinners = session.nextRoundWinners.concat([winner]);
    var matchesInRound = session.currentRoundSize / 2;

    if (session.matchIndex + 1 < matchesInRound) {
      return Object.assign({}, session, {
        nextRoundWinners: nextWinners,
        matchIndex: session.matchIndex + 1,
        eliminatedByRound: nextEliminated
      });
    }

    if (nextWinners.length === 1) {
      return Object.assign({}, session, {
        nextRoundWinners: [],
        eliminatedByRound: nextEliminated,
        champion: nextWinners[0]
      });
    }

    return Object.assign({}, session, {
      currentRoundSize: session.currentRoundSize / 2,
      currentRoundPool: nextWinners,
      nextRoundWinners: [],
      matchIndex: 0,
      eliminatedByRound: nextEliminated
    });
  }

  function buildRankedItemsFromBlind(session) {
    var out = [];
    for (var i = 0; i < session.slots.length; i += 1) {
      var item = session.slots[i];
      if (item) {
        out.push({
          id: item.id,
          label: item.label,
          emoji: item.emoji || "",
          rank: i + 1
        });
      }
    }
    return out;
  }

  function buildRankedItemsFromBracket(session) {
    var ordered = [];
    if (session.champion) ordered.push(session.champion);
    var roundOrder = [2, 4, 8, 16];
    for (var i = 0; i < roundOrder.length; i += 1) {
      var eliminated = session.eliminatedByRound[roundOrder[i]];
      if (eliminated && eliminated.length) {
        for (var j = 0; j < eliminated.length; j += 1) ordered.push(eliminated[j]);
      }
    }
    return ordered.map(function (item, idx) {
      return {
        id: item.id,
        label: item.label,
        emoji: item.emoji || "",
        rank: idx + 1
      };
    });
  }

  function computeTierMap(mode, rankedItems, eliminatedByRound) {
    var map = { S: [], A: [], B: [], C: [], D: [] };
    if (mode === "daily5") {
      var order = ["S", "A", "B", "C", "D"];
      for (var i = 0; i < rankedItems.length; i += 1) {
        map[order[Math.min(i, order.length - 1)]].push(rankedItems[i]);
      }
      return map;
    }
    if (mode === "blind10") {
      for (var j = 0; j < rankedItems.length; j += 1) {
        if (j < 2) map.S.push(rankedItems[j]);
        else if (j < 4) map.A.push(rankedItems[j]);
        else if (j < 6) map.B.push(rankedItems[j]);
        else if (j < 8) map.C.push(rankedItems[j]);
        else map.D.push(rankedItems[j]);
      }
      return map;
    }
    if (eliminatedByRound && rankedItems.length > 0) {
      var byId = {};
      for (var k = 0; k < rankedItems.length; k += 1) {
        byId[rankedItems[k].id] = rankedItems[k];
      }
      var pushBy = function (grade, list) {
        if (!list) return;
        for (var m = 0; m < list.length; m += 1) {
          var found = byId[list[m].id];
          if (found) map[grade].push(found);
        }
      };
      map.S.push(rankedItems[0]);
      pushBy("A", eliminatedByRound[2]);
      pushBy("B", eliminatedByRound[4]);
      pushBy("C", eliminatedByRound[8]);
      pushBy("D", eliminatedByRound[16]);
      return map;
    }
    for (var n = 0; n < rankedItems.length; n += 1) {
      if (n === 0) map.S.push(rankedItems[n]);
      else if (n === 1) map.A.push(rankedItems[n]);
      else if (n < 4) map.B.push(rankedItems[n]);
      else if (n < 8) map.C.push(rankedItems[n]);
      else map.D.push(rankedItems[n]);
    }
    return map;
  }

  function computeChallengeMatch(myRankedIds, challengerRankedIds) {
    var total = Math.max(myRankedIds.length, challengerRankedIds.length);
    if (total === 0) return { matchPct: 0, exactMatches: 0, nearMatches: 0 };
    var idxMap = {};
    for (var i = 0; i < challengerRankedIds.length; i += 1) {
      idxMap[challengerRankedIds[i]] = i;
    }
    var score = 0;
    var exactMatches = 0;
    var nearMatches = 0;
    for (var j = 0; j < myRankedIds.length; j += 1) {
      var otherIdx = idxMap[myRankedIds[j]];
      if (otherIdx === undefined) continue;
      var dist = Math.abs(j - otherIdx);
      if (dist === 0) {
        score += 1;
        exactMatches += 1;
      } else if (dist === 1) {
        score += 0.5;
        nearMatches += 1;
      }
    }
    return {
      matchPct: Math.max(0, Math.min(100, Math.round((score / total) * 100))),
      exactMatches: exactMatches,
      nearMatches: nearMatches
    };
  }

  function playModeToChallengeToken(mode) {
    if (mode === "blind10") return "b10";
    if (mode === "bracket16") return "brk16";
    return "b5";
  }

  function challengeTokenToPlayMode(token) {
    if (token === "b10") return "blind10";
    if (token === "brk16") return "bracket16";
    return "daily5";
  }

  function utf8ToBytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    var encoded = encodeURIComponent(str);
    var bytes = [];
    for (var i = 0; i < encoded.length; i += 1) {
      if (encoded[i] === "%") {
        bytes.push(parseInt(encoded.slice(i + 1, i + 3), 16));
        i += 2;
      } else {
        bytes.push(encoded.charCodeAt(i));
      }
    }
    return new Uint8Array(bytes);
  }

  function bytesToUtf8(bytes) {
    if (typeof TextDecoder !== "undefined") {
      return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
    }
    var pct = "";
    for (var i = 0; i < bytes.length; i += 1) {
      pct += "%" + bytes[i].toString(16).padStart(2, "0");
    }
    return decodeURIComponent(pct);
  }

  function encodeBase64Url(input) {
    var bytes = utf8ToBytes(input);
    var out = "";
    for (var i = 0; i < bytes.length; i += 3) {
      var b0 = bytes[i];
      var b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
      var b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
      var triple = (b0 << 16) | (b1 << 8) | b2;
      out += BASE64_CHARS[(triple >> 18) & 63];
      out += BASE64_CHARS[(triple >> 12) & 63];
      out += i + 1 < bytes.length ? BASE64_CHARS[(triple >> 6) & 63] : "";
      out += i + 2 < bytes.length ? BASE64_CHARS[triple & 63] : "";
    }
    return out.replace(/\+/g, "-").replace(/\//g, "_");
  }

  function decodeBase64Url(encoded) {
    var clean = String(encoded).trim().replace(/-/g, "+").replace(/_/g, "/");
    if (!clean || !/^[A-Za-z0-9+/]+={0,2}$/.test(clean)) return null;
    var padded = clean.length % 4 === 0 ? clean : clean + "=".repeat(4 - (clean.length % 4));
    var out = [];
    for (var i = 0; i < padded.length; i += 4) {
      var c0 = padded.charCodeAt(i);
      var c1 = padded.charCodeAt(i + 1);
      var c2 = padded.charCodeAt(i + 2);
      var c3 = padded.charCodeAt(i + 3);
      if (c0 >= 128 || c1 >= 128 || c2 >= 128 || c3 >= 128) return null;
      var v0 = BASE64_LOOKUP[c0];
      var v1 = BASE64_LOOKUP[c1];
      var v2 = c2 === 61 ? 0 : BASE64_LOOKUP[c2];
      var v3 = c3 === 61 ? 0 : BASE64_LOOKUP[c3];
      if (v0 === 255 || v1 === 255 || v2 === 255 || v3 === 255) return null;
      var triple = (v0 << 18) | (v1 << 12) | (v2 << 6) | v3;
      out.push((triple >> 16) & 255);
      if (c2 !== 61) out.push((triple >> 8) & 255);
      if (c3 !== 61) out.push(triple & 255);
    }
    try {
      return bytesToUtf8(new Uint8Array(out));
    } catch (_e) {
      return null;
    }
  }

  function buildChallengePayloadFromResult(result) {
    var modeToken = playModeToChallengeToken(result.mode);
    var isCustomDeck =
      String(result.deckId).indexOf("custom:") === 0 ||
      String(result.deckId).indexOf("shared:") === 0;
    if (isCustomDeck) {
      return {
        v: 1,
        t: "d",
        title: String(result.deckTitle || "Custom Deck").slice(0, 40),
        mode: modeToken,
        seed: result.seed >>> 0,
        items: result.rankedItems.map(function (it) { return String(it.label).slice(0, 48); }),
        ranks: result.rankedItems.map(function (_it, idx) { return "c" + idx; })
      };
    }
    return {
      v: 1,
      t: "c",
      deckId: result.deckId,
      mode: modeToken,
      seed: result.seed >>> 0,
      ranks: result.rankedItems.map(function (it) { return it.id; })
    };
  }

  function buildSyntheticDeckFromCustomChallenge(payload) {
    var items = payload.items.map(function (label, idx) {
      return { id: "c" + idx, emoji: "\uD83C\uDFB4", label: label };
    });
    var deck = {
      id: "shared:" + payload.seed,
      category: "local",
      accentColor: "vermilion",
      isCustom: true,
      isLocalSpecial: false,
      title: payload.title,
      items: items
    };
    var firstRank = payload.ranks && payload.ranks[0];
    var challengerTopLabel = null;
    if (firstRank) {
      for (var i = 0; i < items.length; i += 1) {
        if (items[i].id === firstRank) {
          challengerTopLabel = items[i].label;
          break;
        }
      }
      if (!challengerTopLabel && items[0]) challengerTopLabel = items[0].label;
    }
    return { deck: deck, challengerTopLabel: challengerTopLabel };
  }

  function encodeChallengePayload(payload) {
    return encodeBase64Url(JSON.stringify(payload));
  }

  function encodeChallengeWebUrl(payload, baseUrl) {
    var base = baseUrl || OFFICIAL_WEB_BASE;
    return base + "?d=" + encodeChallengePayload(payload);
  }

  function validatePayload(parsed) {
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    if (parsed.v !== 1) return null;
    if (parsed.mode !== "b5" && parsed.mode !== "b10" && parsed.mode !== "brk16") return null;
    if (typeof parsed.seed !== "number" || !Number.isFinite(parsed.seed)) return null;

    if (parsed.t === "c") {
      if (typeof parsed.deckId !== "string" || !parsed.deckId.trim()) return null;
      if (
        !Array.isArray(parsed.ranks) ||
        parsed.ranks.length === 0 ||
        parsed.ranks.length > 32 ||
        !parsed.ranks.every(function (r) { return typeof r === "string" && r.trim().length > 0; })
      ) {
        return null;
      }
      return {
        v: 1,
        t: "c",
        deckId: parsed.deckId.trim(),
        mode: parsed.mode,
        seed: Math.floor(parsed.seed) >>> 0,
        ranks: parsed.ranks.map(function (r) { return r.trim(); })
      };
    }

    if (parsed.t === "d") {
      if (typeof parsed.title !== "string" || !parsed.title.trim()) return null;
      if (
        !Array.isArray(parsed.items) ||
        parsed.items.length < 4 ||
        parsed.items.length > 32 ||
        !parsed.items.every(function (it) { return typeof it === "string" && it.trim().length > 0; })
      ) {
        return null;
      }
      var ranks =
        Array.isArray(parsed.ranks) &&
        parsed.ranks.every(function (r) { return typeof r === "string" && r.trim().length > 0; })
          ? parsed.ranks.map(function (r) { return r.trim(); })
          : undefined;
      var out = {
        v: 1,
        t: "d",
        title: parsed.title.trim().slice(0, 40),
        mode: parsed.mode,
        seed: Math.floor(parsed.seed) >>> 0,
        items: parsed.items.map(function (it) { return it.trim().slice(0, 48); })
      };
      if (ranks) out.ranks = ranks;
      return out;
    }
    return null;
  }

  function parseChallengeInput(raw) {
    if (typeof raw !== "string") return null;
    var trimmed = raw.trim();
    if (!trimmed) return null;
    var code = trimmed;
    var queryMatch = /[?&]d=([A-Za-z0-9_-]+)/.exec(trimmed);
    if (queryMatch && queryMatch[1]) {
      code = queryMatch[1];
    } else if (/^d=([A-Za-z0-9_-]+)$/.test(trimmed)) {
      code = trimmed.slice(2);
    } else {
      var urlMatch = /(?:blindslot:\/\/play|devluce-studio\.web\.app\/blindslot\/(?:(?:ko|ja|es|de|zh-hant)\/)?)\?d=([A-Za-z0-9_-]+)/.exec(trimmed);
      if (urlMatch && urlMatch[1]) code = urlMatch[1];
    }
    var decoded = decodeBase64Url(code);
    if (!decoded) return null;
    try {
      return validatePayload(JSON.parse(decoded));
    } catch (_e) {
      return null;
    }
  }

  var api = {
    DAILY_EPOCH: DAILY_EPOCH,
    hashString: hashString,
    mulberry32: mulberry32,
    seededShuffle: seededShuffle,
    getLocalDateKey: getLocalDateKey,
    getDailyNumber: getDailyNumber,
    getDailySeed: getDailySeed,
    pickDailyBlind5: pickDailyBlind5,
    createBlindSession: createBlindSession,
    getCurrentBlindCard: getCurrentBlindCard,
    getLockedSlotCount: getLockedSlotCount,
    isBlindSessionComplete: isBlindSessionComplete,
    placeCardInSlot: placeCardInSlot,
    canUseBlindSwap: canUseBlindSwap,
    swapLockedSlots: swapLockedSlots,
    resolveBracketSize: resolveBracketSize,
    createBracketSession: createBracketSession,
    getCurrentBracketMatch: getCurrentBracketMatch,
    getBracketProgress: getBracketProgress,
    pickBracketWinner: pickBracketWinner,
    buildRankedItemsFromBlind: buildRankedItemsFromBlind,
    buildRankedItemsFromBracket: buildRankedItemsFromBracket,
    computeTierMap: computeTierMap,
    computeChallengeMatch: computeChallengeMatch,
    playModeToChallengeToken: playModeToChallengeToken,
    challengeTokenToPlayMode: challengeTokenToPlayMode,
    encodeBase64Url: encodeBase64Url,
    decodeBase64Url: decodeBase64Url,
    buildChallengePayloadFromResult: buildChallengePayloadFromResult,
    buildSyntheticDeckFromCustomChallenge: buildSyntheticDeckFromCustomChallenge,
    encodeChallengePayload: encodeChallengePayload,
    encodeChallengeWebUrl: encodeChallengeWebUrl,
    parseChallengeInput: parseChallengeInput
  };

  root.BlindSlotEngine = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
