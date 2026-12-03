/**
 * PeakDeck Deterministic Fair-Deal Engine (Browser & Node UMD)
 * 100% bit-for-bit parity with `src/engine/{prng,layouts,solver,dealGenerator}.ts`.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PeakDeckEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  let SUITS = ['spades', 'hearts', 'diamonds', 'clubs'];
  let SUIT_PREFIX = { spades: 'S', hearts: 'H', diamonds: 'D', clubs: 'C' };
  let RANKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

  let LAYOUT_IDS = [
    'three_peaks',
    'twin_arch',
    'cascade_crown',
    'canyon_ridge',
    'sun_spire',
    'diamond_crest',
  ];

  let RAW_LAYOUT_ROWS = {
    three_peaks: [
      [1, 3, 5],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
      [1, 2, 3, 4, 5],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
      [0, 1, 2, 3, 4, 5, 6],
    ],
    twin_arch: [
      [1.5, 4.5],
      [1, 2, 4, 5],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
      [0, 1, 2, 3, 4, 5, 6],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
    ],
    cascade_crown: [
      [0.5, 2, 4, 5.5],
      [1, 2, 3, 4, 5],
      [1.5, 2.5, 3.5, 4.5],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
      [0, 1, 2, 3, 4, 5, 6],
    ],
    canyon_ridge: [
      [0.5, 5.5],
      [0, 1, 5, 6],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
      [0, 1, 2, 4, 5, 6],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
    ],
    sun_spire: [
      [3],
      [1.5, 2.5, 3.5, 4.5],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
      [0, 1, 2, 3, 4, 5, 6],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
    ],
    diamond_crest: [
      [1, 3, 5],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
      [0, 1, 2, 4, 5, 6],
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5],
      [0, 1, 2, 3, 4, 5, 6],
    ],
  };

  function doesCardCover(upper, lower) {
    return lower.row === upper.row + 1 && Math.abs(lower.col - upper.col) <= 0.75;
  }

  function compileLayout(id) {
    let rows = RAW_LAYOUT_ROWS[id];
    let rawSlots = [];
    for (let row = 0; row < rows.length; row += 1) {
      let cols = rows[row];
      for (let i = 0; i < cols.length; i += 1) {
        rawSlots.push({ slotIndex: rawSlots.length, row: row, col: cols[i] });
      }
    }
    let slots = rawSlots.map(function (slot) {
      let coveredBy = [];
      let coverMask = 0;
      for (let j = 0; j < rawSlots.length; j += 1) {
        let candidate = rawSlots[j];
        if (doesCardCover(slot, candidate)) {
          coveredBy.push(candidate.slotIndex);
          coverMask |= 1 << candidate.slotIndex;
        }
      }
      return {
        slotIndex: slot.slotIndex,
        row: slot.row,
        col: slot.col,
        coveredBy: coveredBy,
        coverMask: coverMask,
      };
    });
    return {
      id: id,
      rows: rows,
      slots: slots,
      boardCount: slots.length,
      stockCount: 52 - slots.length - 1,
      initialExposedCount: slots.filter(function (s) {
        return s.coveredBy.length === 0;
      }).length,
    };
  }

  let LAYOUTS = {};
  for (let li = 0; li < LAYOUT_IDS.length; li += 1) {
    LAYOUTS[LAYOUT_IDS[li]] = compileLayout(LAYOUT_IDS[li]);
  }

  function rotl32(x, k) {
    return ((x << k) | (x >>> (32 - k))) >>> 0;
  }

  function hashSeedString(input) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i) & 0xff;
      hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return hash >>> 0;
  }

  function splitMix32Next(ref) {
    ref.v = (ref.v + 0x9e3779b9) >>> 0;
    let z = ref.v;
    z = Math.imul(z ^ (z >>> 16), 0x85ebca6b) >>> 0;
    z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35) >>> 0;
    return (z ^ (z >>> 16)) >>> 0;
  }

  function createXoshiro128StarStar(seed) {
    let ref = { v: seed >>> 0 };
    let s0 = splitMix32Next(ref);
    let s1 = splitMix32Next(ref);
    let s2 = splitMix32Next(ref);
    let s3 = splitMix32Next(ref);

    if ((s0 | s1 | s2 | s3) === 0) {
      s0 = 0x9e3779b9;
      s1 = 0x243f6a88;
      s2 = 0xb7e15162;
      s3 = 0x8aed2a6a;
    }

    function nextUint32() {
      let result = Math.imul(rotl32(Math.imul(s1, 5) >>> 0, 7), 9) >>> 0;
      let t = (s1 << 9) >>> 0;
      s2 = (s2 ^ s0) >>> 0;
      s3 = (s3 ^ s1) >>> 0;
      s1 = (s1 ^ s2) >>> 0;
      s0 = (s0 ^ s3) >>> 0;
      s2 = (s2 ^ t) >>> 0;
      s3 = rotl32(s3, 11);
      return result >>> 0;
    }

    function nextFloat() {
      return nextUint32() / 4294967296;
    }

    function nextInt(maxExclusive) {
      if (maxExclusive <= 1) return 0;
      return Math.floor(nextFloat() * maxExclusive);
    }

    function shuffle(items) {
      for (let i = items.length - 1; i > 0; i -= 1) {
        let j = nextInt(i + 1);
        let tmp = items[i];
        items[i] = items[j];
        items[j] = tmp;
      }
      return items;
    }

    return {
      nextUint32: nextUint32,
      nextFloat: nextFloat,
      nextInt: nextInt,
      shuffle: shuffle,
    };
  }

  function createStandardDeck() {
    let deck = [];
    for (let s = 0; s < SUITS.length; s += 1) {
      let suit = SUITS[s];
      for (let r = 0; r < RANKS.length; r += 1) {
        let rank = RANKS[r];
        deck.push({ cardId: SUIT_PREFIX[suit] + String(rank), rank: rank, suit: suit });
      }
    }
    return deck;
  }

  function isRankAdjacent(a, b) {
    let diff = Math.abs(a - b);
    return diff === 1 || diff === 12;
  }

  function adjacentRanks(rank) {
    return [rank === 1 ? 13 : rank - 1, rank === 13 ? 1 : rank + 1];
  }

  function takeCardByRank(pool, targetRank, prng) {
    let matches = [];
    for (let i = 0; i < pool.length; i += 1) {
      if (pool[i].rank === targetRank) matches.push(i);
    }
    if (matches.length === 0) return null;
    let pickIdx = matches[prng.nextInt(matches.length)];
    return pool.splice(pickIdx, 1)[0] || null;
  }

  function takeNonAdjacentCard(pool, avoidRank, prng) {
    let candidates = [];
    for (let i = 0; i < pool.length; i += 1) {
      if (!isRankAdjacent(pool[i].rank, avoidRank)) candidates.push(i);
    }
    if (candidates.length === 0) {
      if (pool.length === 0) return null;
      return pool.splice(prng.nextInt(pool.length), 1)[0] || null;
    }
    let pickIdx = candidates[prng.nextInt(candidates.length)];
    return pool.splice(pickIdx, 1)[0] || null;
  }

  function sampleTopologicalOrder(layout, prng) {
    let n = layout.boardCount;
    let order = [];
    let clearedMask = 0;

    while (order.length < n) {
      let exposed = [];
      for (let i = 0; i < n; i += 1) {
        let bit = 1 << i;
        if ((clearedMask & bit) !== 0) continue;
        let cm = layout.slots[i].coverMask;
        if ((clearedMask & cm) === cm) exposed.push(i);
      }

      let chosen;
      if (exposed.length > 1 && prng.nextFloat() < 0.65) {
        let minRow = 99;
        for (let e = 0; e < exposed.length; e += 1) {
          let rowVal = layout.slots[exposed[e]].row;
          if (rowVal < minRow) minRow = rowVal;
        }
        let upper = exposed.filter(function (idx) {
          return layout.slots[idx].row === minRow;
        });
        chosen = upper[prng.nextInt(upper.length)];
      } else {
        chosen = exposed[prng.nextInt(exposed.length)];
      }

      order.push(chosen);
      clearedMask |= 1 << chosen;
    }

    return order;
  }

  function partitionIntoChains(totalCards, chainCount, prng) {
    let lengths = new Array(chainCount).fill(3);
    let remaining = totalCards - chainCount * 3;
    while (remaining > 0) {
      let idx = prng.nextInt(chainCount);
      if (lengths[idx] < 7) {
        lengths[idx] += 1;
        remaining -= 1;
      } else {
        for (let k = 0; k < chainCount && remaining > 0; k += 1) {
          if (lengths[k] < 8) {
            lengths[k] += 1;
            remaining -= 1;
          }
        }
      }
    }
    return lengths;
  }

  function solveDealWithBeam(deal, options) {
    let opts = options || {};
    let layout = LAYOUTS[deal.layoutId];
    let n = layout.boardCount;
    let fullMask = (1 << n) - 1;
    let beamWidth = opts.beamWidth || 48;
    let maxDfsNodes = opts.maxDfsNodes || 2400;

    let boardRanks = new Uint8Array(n);
    let coverMasks = new Int32Array(n);
    let rowWeights = new Uint8Array(n);
    for (let i = 0; i < n; i += 1) {
      boardRanks[i] = deal.board[i].rank;
      coverMasks[i] = layout.slots[i].coverMask;
      rowWeights[i] = 5 - layout.slots[i].row;
    }

    let stockLen = deal.stock.length;
    let stockRanks = new Uint8Array(stockLen);
    for (let s = 0; s < stockLen; s += 1) {
      stockRanks[s] = deal.stock[s].rank;
    }

    let initialWasteRank = deal.waste[deal.waste.length - 1].rank;

    function scoreState(clearedMask, clearedCount, stockIndex, wasteRank, streak) {
      let exposedMatches = 0;
      let exposedTotal = 0;
      let peakProgress = 0;
      for (let k = 0; k < n; k += 1) {
        let bit = 1 << k;
        if ((clearedMask & bit) !== 0) {
          peakProgress += rowWeights[k];
        } else if ((clearedMask & coverMasks[k]) === coverMasks[k]) {
          exposedTotal += 1;
          if (isRankAdjacent(boardRanks[k], wasteRank)) exposedMatches += 1;
        }
      }
      return (
        clearedCount * 120 +
        peakProgress * 12 +
        exposedTotal * 14 +
        exposedMatches * 22 +
        streak * 6 -
        stockIndex * 45
      );
    }

    let frontier = [
      {
        clearedMask: 0,
        clearedCount: 0,
        stockIndex: 0,
        wasteRank: initialWasteRank,
        streak: 0,
        maxStreak: 0,
        score: scoreState(0, 0, 0, initialWasteRank, 0),
      },
    ];

    let maxDepth = n + stockLen;
    for (let depth = 0; depth < maxDepth && frontier.length > 0; depth += 1) {
      let nextMap = new Map();

      for (let f = 0; f < frontier.length; f += 1) {
        let st = frontier[f];
        let clearedMask = st.clearedMask;
        let clearedCount = st.clearedCount;
        let stockIndex = st.stockIndex;
        let wasteRank = st.wasteRank;
        let streak = st.streak;
        let maxStreak = st.maxStreak;

        let hadMatch = false;
        for (let idx = 0; idx < n; idx += 1) {
          let b = 1 << idx;
          if ((clearedMask & b) !== 0) continue;
          if ((clearedMask & coverMasks[idx]) !== coverMasks[idx]) continue;
          let r = boardRanks[idx];
          if (!isRankAdjacent(r, wasteRank)) continue;

          hadMatch = true;
          let nextMask = clearedMask | b;
          let nextCleared = clearedCount + 1;
          let nextStreak = streak + 1;
          let nextMaxStreak = nextStreak > maxStreak ? nextStreak : maxStreak;

          if (nextMask === fullMask) {
            return {
              solvable: true,
              stockUsed: stockIndex,
              maxStreak: nextMaxStreak,
              steps: depth + 1,
            };
          }

          let key = (stockIndex * 16 + r) * 268435456 + nextMask;
          let nextScore = scoreState(nextMask, nextCleared, stockIndex, r, nextStreak);
          let existing = nextMap.get(key);
          if (!existing || nextScore > existing.score) {
            nextMap.set(key, {
              clearedMask: nextMask,
              clearedCount: nextCleared,
              stockIndex: stockIndex,
              wasteRank: r,
              streak: nextStreak,
              maxStreak: nextMaxStreak,
              score: nextScore,
            });
          }
        }

        if (stockIndex < stockLen && (!hadMatch || frontier.length <= 16)) {
          let nextRank = stockRanks[stockIndex];
          let nextStock = stockIndex + 1;
          let skey = (nextStock * 16 + nextRank) * 268435456 + clearedMask;
          let sScore = scoreState(clearedMask, clearedCount, nextStock, nextRank, 0);
          let sExisting = nextMap.get(skey);
          if (!sExisting || sScore > sExisting.score) {
            nextMap.set(skey, {
              clearedMask: clearedMask,
              clearedCount: clearedCount,
              stockIndex: nextStock,
              wasteRank: nextRank,
              streak: 0,
              maxStreak: maxStreak,
              score: sScore,
            });
          }
        }
      }

      if (nextMap.size === 0) break;
      let candidates = Array.from(nextMap.values());
      if (candidates.length > beamWidth) {
        candidates.sort(function (a, b) {
          return b.score - a.score;
        });
        candidates.length = beamWidth;
      }
      frontier = candidates;
    }

    let visited = new Set();
    let visitedNodes = 0;

    function dfs(clearedMask, stockIndex, wasteRank, streak, maxStreak, steps) {
      if (clearedMask === fullMask) {
        return { solvable: true, stockUsed: stockIndex, maxStreak: maxStreak, steps: steps };
      }
      if (visitedNodes >= maxDfsNodes) return null;
      let key = (stockIndex * 16 + wasteRank) * 268435456 + clearedMask;
      if (visited.has(key)) return null;
      visited.add(key);
      visitedNodes += 1;

      let moves = [];
      for (let k = 0; k < n; k += 1) {
        let bit = 1 << k;
        if ((clearedMask & bit) !== 0) continue;
        if ((clearedMask & coverMasks[k]) !== coverMasks[k]) continue;
        if (isRankAdjacent(boardRanks[k], wasteRank)) moves.push(k);
      }

      for (let m = 0; m < moves.length; m += 1) {
        let nextIdx = moves[m];
        let ns = streak + 1;
        let res = dfs(
          clearedMask | (1 << nextIdx),
          stockIndex,
          boardRanks[nextIdx],
          ns,
          ns > maxStreak ? ns : maxStreak,
          steps + 1,
        );
        if (res) return res;
      }

      if (stockIndex < stockLen) {
        return dfs(clearedMask, stockIndex + 1, stockRanks[stockIndex], 0, maxStreak, steps + 1);
      }
      return null;
    }

    let dfsRes = dfs(0, 0, initialWasteRank, 0, 0, 0);
    if (dfsRes) return dfsRes;

    return { solvable: false, stockUsed: stockLen, maxStreak: 0, steps: 0 };
  }

  function tryConstructCandidateDeal(layout, seed, seedLabel, attempt) {
    let mixedSeed = (seed ^ Math.imul(attempt + 1, 0x9e3779b1)) >>> 0;
    let prng = createXoshiro128StarStar(mixedSeed);

    let pool = prng.shuffle(createStandardDeck());
    let order = sampleTopologicalOrder(layout, prng);

    let breakCount = 3 + prng.nextInt(3);
    let chainCount = breakCount + 1;
    let chainLengths = partitionIntoChains(layout.boardCount, chainCount, prng);

    let assignedBoard = new Array(layout.boardCount).fill(null);
    let bridgeCards = [];

    let initialWaste = pool.pop();
    if (!initialWaste) return null;

    let orderCursor = 0;
    let prevChainEndRank = initialWaste.rank;

    for (let c = 0; c < chainCount; c += 1) {
      let len = chainLengths[c];
      let anchorRank;
      if (c === 0) {
        anchorRank = initialWaste.rank;
      } else {
        let bridge = takeNonAdjacentCard(pool, prevChainEndRank, prng);
        if (!bridge) return null;
        bridgeCards.push(bridge);
        anchorRank = bridge.rank;
      }

      let currentRank = anchorRank;
      for (let step = 0; step < len; step += 1) {
        let slotIndex = order[orderCursor];
        orderCursor += 1;

        let adj = adjacentRanks(currentRank);
        let preferUp = prng.nextFloat() < 0.5;
        let firstTry = preferUp ? adj[1] : adj[0];
        let secondTry = preferUp ? adj[0] : adj[1];

        let picked =
          takeCardByRank(pool, firstTry, prng) || takeCardByRank(pool, secondTry, prng);
        if (!picked) return null;

        assignedBoard[slotIndex] = picked;
        currentRank = picked.rank;
      }

      prevChainEndRank = currentRank;
    }

    prng.shuffle(pool);
    let tailBufferTarget = Math.min(pool.length, 1 + prng.nextInt(3));
    let totalSpacers = Math.max(0, pool.length - tailBufferTarget);

    let spacersPerBreak = new Array(breakCount).fill(0);
    for (let sp = 0; sp < totalSpacers; sp += 1) {
      let gapIdx = prng.nextInt(breakCount);
      spacersPerBreak[gapIdx] += 1;
    }

    let stock = [];
    let poolCursor = 0;
    for (let b = 0; b < breakCount; b += 1) {
      let count = spacersPerBreak[b];
      for (let k = 0; k < count; k += 1) {
        stock.push(pool[poolCursor]);
        poolCursor += 1;
      }
      stock.push(bridgeCards[b]);
    }
    while (poolCursor < pool.length) {
      stock.push(pool[poolCursor]);
      poolCursor += 1;
    }

    let board = layout.slots.map(function (slot) {
      let card = assignedBoard[slot.slotIndex];
      return {
        cardId: card.cardId,
        rank: card.rank,
        suit: card.suit,
        slotIndex: slot.slotIndex,
        row: slot.row,
        col: slot.col,
        cleared: false,
      };
    });

    let swapCount = 13 + prng.nextInt(4);
    for (let sw = 0; sw < swapCount; sw += 1) {
      let bIdx = prng.nextInt(board.length);
      let stIdx = prng.nextInt(stock.length);
      let bCard = board[bIdx];
      let stCard = stock[stIdx];
      board[bIdx] = {
        cardId: stCard.cardId,
        rank: stCard.rank,
        suit: stCard.suit,
        slotIndex: bCard.slotIndex,
        row: bCard.row,
        col: bCard.col,
        cleared: false,
      };
      stock[stIdx] = {
        cardId: bCard.cardId,
        rank: bCard.rank,
        suit: bCard.suit,
      };
    }

    if (board.length + stock.length + 1 !== 52) return null;

    return {
      layoutId: layout.id,
      seed: seed >>> 0,
      seedLabel: seedLabel,
      attempt: attempt,
      board: board,
      stock: stock,
      waste: [initialWaste],
      breakCount: breakCount,
    };
  }

  function generateFairDeal(seed, layoutId, seedLabel) {
    let layout = LAYOUTS[layoutId];
    let normalizedSeed = seed >>> 0;
    let label = seedLabel || '#' + String(normalizedSeed);

    for (let attempt = 0; attempt < 256; attempt += 1) {
      let candidate = tryConstructCandidateDeal(layout, normalizedSeed, label, attempt);
      if (!candidate) continue;
      if (solveDealWithBeam(candidate, { beamWidth: 48, maxDfsNodes: 2000 }).solvable) {
        return candidate;
      }
    }

    for (let fallback = 256; fallback < 1024; fallback += 1) {
      let cand2 = tryConstructCandidateDeal(layout, normalizedSeed, label, fallback);
      if (!cand2) continue;
      if (solveDealWithBeam(cand2, { beamWidth: 96, maxDfsNodes: 4000 }).solvable) {
        return cand2;
      }
    }

    throw new Error('Failed to generate solvable deal');
  }

  function getDailySeedString(dailyKey) {
    return 'peakdeck-daily-' + dailyKey;
  }

  function getDailySeedNumber(dailyKey) {
    return hashSeedString(getDailySeedString(dailyKey));
  }

  function getDailyLayoutId(dailyKey) {
    let seed = getDailySeedNumber(dailyKey);
    return LAYOUT_IDS[seed % LAYOUT_IDS.length];
  }

  function generateDailyDeal(dailyKey) {
    let seed = getDailySeedNumber(dailyKey);
    let layoutId = getDailyLayoutId(dailyKey);
    return generateFairDeal(seed, layoutId, getDailySeedString(dailyKey));
  }

  function formatDailyKey(date) {
    let d = date || new Date();
    let y = d.getFullYear();
    let m = String(d.getMonth() + 1).padStart(2, '0');
    let day = String(d.getDate()).padStart(2, '0');
    return String(y) + m + day;
  }

  return {
    LAYOUT_IDS: LAYOUT_IDS,
    LAYOUTS: LAYOUTS,
    hashSeedString: hashSeedString,
    createXoshiro128StarStar: createXoshiro128StarStar,
    isRankAdjacent: isRankAdjacent,
    solveDealWithBeam: solveDealWithBeam,
    generateFairDeal: generateFairDeal,
    generateDailyDeal: generateDailyDeal,
    getDailySeedString: getDailySeedString,
    getDailySeedNumber: getDailySeedNumber,
    getDailyLayoutId: getDailyLayoutId,
    formatDailyKey: formatDailyKey,
  };
});
