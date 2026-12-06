/* GlazeSort Deterministic Puzzle Engine (Web Demo)
 * 100% bit-identical port of src/engine/{prng,board,solver,generator}.ts & src/theme/glazes.ts
 * Zero external dependencies, zero network calls, UMD export for browser + Node verification.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.GlazeSortEngine = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TUBE_CAPACITY = 4;
  const EMPTY_TUBES_COUNT = 2;

  /**
   * 10 Okabe-Ito colorblind-safe ceramic glazes paired with 10 high-contrast embossed emblems.
   * Directly synchronized with 03-design.md & src/theme/glazes.ts.
   */
  const GLAZE_PALETTE = Object.freeze([
    Object.freeze({
      id: 0,
      emblem: "leaf",
      fill: "#1F8A70",
      shadow: "#14614E",
      sheen: "rgba(255, 255, 255, 0.28)",
      ink: "#FAF8F3",
      highContrastRing: "#0B382D",
    }),
    Object.freeze({
      id: 1,
      emblem: "wave",
      fill: "#285199",
      shadow: "#1A376B",
      sheen: "rgba(255, 255, 255, 0.24)",
      ink: "#FAF8F3",
      highContrastRing: "#0F2245",
    }),
    Object.freeze({
      id: 2,
      emblem: "blossom",
      fill: "#C84630",
      shadow: "#962F1E",
      sheen: "rgba(255, 255, 255, 0.26)",
      ink: "#FAF8F3",
      highContrastRing: "#5C190E",
    }),
    Object.freeze({
      id: 3,
      emblem: "sun",
      fill: "#D99B1E",
      shadow: "#A6720E",
      sheen: "rgba(255, 255, 255, 0.32)",
      ink: "#1E2428",
      highContrastRing: "#1E2428",
    }),
    Object.freeze({
      id: 4,
      emblem: "crescent",
      fill: "#7E4499",
      shadow: "#582B6E",
      sheen: "rgba(255, 255, 255, 0.25)",
      ink: "#FAF8F3",
      highContrastRing: "#351545",
    }),
    Object.freeze({
      id: 5,
      emblem: "diamond",
      fill: "#2F3842",
      shadow: "#1C2229",
      sheen: "rgba(255, 255, 255, 0.22)",
      ink: "#FAF8F3",
      highContrastRing: "#0E1217",
    }),
    Object.freeze({
      id: 6,
      emblem: "heart",
      fill: "#D96883",
      shadow: "#AA455D",
      sheen: "rgba(255, 255, 255, 0.28)",
      ink: "#FAF8F3",
      highContrastRing: "#662031",
    }),
    Object.freeze({
      id: 7,
      emblem: "triangle",
      fill: "#5B8A1F",
      shadow: "#3F6312",
      sheen: "rgba(255, 255, 255, 0.28)",
      ink: "#FAF8F3",
      highContrastRing: "#253D08",
    }),
    Object.freeze({
      id: 8,
      emblem: "droplet",
      fill: "#0E85A8",
      shadow: "#085E78",
      sheen: "rgba(255, 255, 255, 0.28)",
      ink: "#FAF8F3",
      highContrastRing: "#043847",
    }),
    Object.freeze({
      id: 9,
      emblem: "hexagon",
      fill: "#99603B",
      shadow: "#6E4225",
      sheen: "rgba(255, 255, 255, 0.26)",
      ink: "#FAF8F3",
      highContrastRing: "#422512",
    }),
  ]);

  function getGlazeSpec(colorId) {
    const safeIdx = ((colorId % GLAZE_PALETTE.length) + GLAZE_PALETTE.length) % GLAZE_PALETTE.length;
    return GLAZE_PALETTE[safeIdx];
  }

  /* ---- PRNG & Date Keys (src/engine/prng.ts) ---- */

  function mulberry32(seed) {
    let state = seed >>> 0;
    return function () {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashStringToSeed(input) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return hash === 0 ? 1 : hash >>> 0;
  }

  function getDailyBaseSeed(dateKey, courseIdx) {
    return hashStringToSeed("glazesort:daily:" + dateKey + ":c" + courseIdx);
  }

  function formatLocalDateKey(date) {
    const d = date instanceof Date ? date : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function offsetDateKey(dateKey, deltaDays) {
    const parts = String(dateKey).split("-");
    const y = Number.parseInt(parts[0] || "2026", 10);
    const m = Number.parseInt(parts[1] || "1", 10);
    const d = Number.parseInt(parts[2] || "1", 10);
    const dt = new Date(y, m - 1, d + deltaDays);
    return formatLocalDateKey(dt);
  }

  function isValidDateKey(str) {
    if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
      return false;
    }
    const parts = str.split("-");
    const y = Number.parseInt(parts[0], 10);
    const m = Number.parseInt(parts[1], 10);
    const d = Number.parseInt(parts[2], 10);
    if (y < 2020 || y > 2099 || m < 1 || m > 12 || d < 1 || d > 31) {
      return false;
    }
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  /* ---- Board Mechanics (src/engine/board.ts) ---- */

  function cloneBoard(state) {
    const res = {
      tubes: state.tubes.map(function (t) {
        return t.slice();
      }),
    };
    if (state.dish !== undefined) {
      res.dish = state.dish;
    }
    return res;
  }

  function isTubeComplete(tube) {
    if (tube.length !== TUBE_CAPACITY) return false;
    const first = tube[0];
    for (let i = 1; i < TUBE_CAPACITY; i += 1) {
      if (tube[i] !== first) return false;
    }
    return true;
  }

  function isTubeMonochrome(tube) {
    if (tube.length <= 1) return true;
    const first = tube[0];
    for (let i = 1; i < tube.length; i += 1) {
      if (tube[i] !== first) return false;
    }
    return true;
  }

  function getTopColor(tube) {
    return tube.length > 0 ? tube[tube.length - 1] : null;
  }

  function getTopRunLength(tube) {
    const len = tube.length;
    if (len === 0) return 0;
    const top = tube[len - 1];
    let count = 1;
    for (let i = len - 2; i >= 0; i -= 1) {
      if (tube[i] === top) count += 1;
      else break;
    }
    return count;
  }

  function isBoardSolved(state) {
    if (state.dish !== undefined && state.dish !== null) {
      return false;
    }
    for (let i = 0; i < state.tubes.length; i += 1) {
      const tube = state.tubes[i];
      if (tube.length !== 0 && !isTubeComplete(tube)) {
        return false;
      }
    }
    return true;
  }

  function countCompletedTubes(state) {
    let completed = 0;
    for (let i = 0; i < state.tubes.length; i += 1) {
      if (isTubeComplete(state.tubes[i])) {
        completed += 1;
      }
    }
    return completed;
  }

  function evaluateMove(state, from, to) {
    if (from === to) {
      return { valid: false, count: 0, color: -1 };
    }

    if (from === "dish") {
      if (state.dish === undefined || state.dish === null) {
        return { valid: false, count: 0, color: -1 };
      }
      if (typeof to !== "number" || to < 0 || to >= state.tubes.length) {
        return { valid: false, count: 0, color: -1 };
      }
      const targetTube = state.tubes[to];
      if (targetTube.length >= TUBE_CAPACITY) {
        return { valid: false, count: 0, color: -1 };
      }
      if (targetTube.length > 0 && targetTube[targetTube.length - 1] !== state.dish) {
        return { valid: false, count: 0, color: -1 };
      }
      return { valid: true, count: 1, color: state.dish };
    }

    if (typeof from !== "number" || from < 0 || from >= state.tubes.length) {
      return { valid: false, count: 0, color: -1 };
    }

    const sourceTube = state.tubes[from];
    if (sourceTube.length === 0 || isTubeComplete(sourceTube)) {
      return { valid: false, count: 0, color: -1 };
    }

    const topColor = sourceTube[sourceTube.length - 1];

    if (to === "dish") {
      if (state.dish !== null) {
        return { valid: false, count: 0, color: -1 };
      }
      return { valid: true, count: 1, color: topColor };
    }

    if (typeof to !== "number" || to < 0 || to >= state.tubes.length) {
      return { valid: false, count: 0, color: -1 };
    }

    const targetTube = state.tubes[to];
    if (targetTube.length >= TUBE_CAPACITY) {
      return { valid: false, count: 0, color: -1 };
    }
    if (targetTube.length > 0 && targetTube[targetTube.length - 1] !== topColor) {
      return { valid: false, count: 0, color: -1 };
    }

    const runLen = getTopRunLength(sourceTube);
    const space = TUBE_CAPACITY - targetTube.length;
    const count = Math.min(runLen, space);
    return { valid: count > 0, count: count, color: topColor };
  }

  function applyMove(state, move) {
    const next = cloneBoard(state);
    if (move.from === "dish") {
      if (typeof move.to !== "number" || next.dish === undefined || next.dish === null) {
        return next;
      }
      next.tubes[move.to].push(next.dish);
      next.dish = null;
      return next;
    }

    const sourceTube = next.tubes[move.from];
    if (move.to === "dish") {
      const popped = sourceTube.pop();
      if (popped !== undefined) {
        next.dish = popped;
      }
      return next;
    }

    const targetTube = next.tubes[move.to];
    for (let i = 0; i < move.count; i += 1) {
      const popped = sourceTube.pop();
      if (popped !== undefined) {
        targetTube.push(popped);
      }
    }
    return next;
  }

  function getValidTargets(state, from) {
    const targets = [];
    for (let i = 0; i < state.tubes.length; i += 1) {
      if (evaluateMove(state, from, i).valid) {
        targets.push(i);
      }
    }
    if (state.dish === null && evaluateMove(state, from, "dish").valid) {
      targets.push("dish");
    }
    return targets;
  }

  function hasAnyLegalMove(state) {
    const n = state.tubes.length;
    for (let from = 0; from < n; from += 1) {
      const src = state.tubes[from];
      if (src.length === 0 || isTubeComplete(src)) continue;
      if (state.dish === null) return true;
      for (let to = 0; to < n; to += 1) {
        if (from !== to && evaluateMove(state, from, to).valid) {
          return true;
        }
      }
    }
    if (state.dish !== undefined && state.dish !== null) {
      for (let to = 0; to < n; to += 1) {
        if (evaluateMove(state, "dish", to).valid) {
          return true;
        }
      }
    }
    return false;
  }

  function canonicalStateKey(state) {
    const serialized = new Array(state.tubes.length);
    for (let i = 0; i < state.tubes.length; i += 1) {
      const t = state.tubes[i];
      if (t.length === 0) {
        serialized[i] = "";
      } else if (t.length === 1) {
        serialized[i] = String(t[0]);
      } else if (t.length === 2) {
        serialized[i] = t[0] + "," + t[1];
      } else if (t.length === 3) {
        serialized[i] = t[0] + "," + t[1] + "," + t[2];
      } else {
        serialized[i] = t[0] + "," + t[1] + "," + t[2] + "," + t[3];
      }
    }
    serialized.sort();
    if (state.dish === undefined) {
      return serialized.join("|");
    }
    return serialized.join("|") + "#" + (state.dish === null ? "_" : state.dish);
  }

  /* ---- Forward Weighted A* Solver (src/engine/solver.ts) ---- */

  function MinHeap() {
    this.items = [];
  }
  MinHeap.prototype.size = function () {
    return this.items.length;
  };
  MinHeap.prototype.push = function (node) {
    this.items.push(node);
    this._bubbleUp(this.items.length - 1);
  };
  MinHeap.prototype.pop = function () {
    const len = this.items.length;
    if (len === 0) return undefined;
    const top = this.items[0];
    const last = this.items.pop();
    if (len > 1) {
      this.items[0] = last;
      this._sinkDown(0);
    }
    return top;
  };
  MinHeap.prototype._bubbleUp = function (idx) {
    let i = idx;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.items[i].f < this.items[parent].f) {
        const tmp = this.items[i];
        this.items[i] = this.items[parent];
        this.items[parent] = tmp;
        i = parent;
      } else {
        break;
      }
    }
  };
  MinHeap.prototype._sinkDown = function (idx) {
    let i = idx;
    const len = this.items.length;
    while (true) {
      const left = (i << 1) + 1;
      const right = left + 1;
      let smallest = i;
      if (left < len && this.items[left].f < this.items[smallest].f) {
        smallest = left;
      }
      if (right < len && this.items[right].f < this.items[smallest].f) {
        smallest = right;
      }
      if (smallest !== i) {
        const tmp = this.items[i];
        this.items[i] = this.items[smallest];
        this.items[smallest] = tmp;
        i = smallest;
      } else {
        break;
      }
    }
  };

  function computeHeuristic(state) {
    let transitions = 0;
    let uncompletedNonEmpty = 0;
    const bottomSeen = new Uint8Array(16);
    let duplicateBottoms = 0;

    const tubes = state.tubes;
    for (let i = 0; i < tubes.length; i += 1) {
      const t = tubes[i];
      const len = t.length;
      if (len === 0) continue;
      const bottom = t[0];
      if (bottom >= 0 && bottom < 16) {
        if (bottomSeen[bottom] === 1) {
          duplicateBottoms += 1;
        } else {
          bottomSeen[bottom] = 1;
        }
      }
      let tubeTransitions = 0;
      for (let j = 1; j < len; j += 1) {
        if (t[j] !== t[j - 1]) {
          tubeTransitions += 1;
        }
      }
      transitions += tubeTransitions;
      if (tubeTransitions > 0 || len < TUBE_CAPACITY) {
        uncompletedNonEmpty += 1;
      }
    }

    const dishPenalty = state.dish !== undefined && state.dish !== null ? 2 : 0;
    return transitions * 3 + duplicateBottoms * 2 + uncompletedNonEmpty + dishPenalty;
  }

  function generatePrunedMoves(state) {
    const moves = [];
    const tubes = state.tubes;
    const n = tubes.length;

    let firstEmptyIdx = -1;
    for (let i = 0; i < n; i += 1) {
      if (tubes[i].length === 0) {
        firstEmptyIdx = i;
        break;
      }
    }

    for (let from = 0; from < n; from += 1) {
      const src = tubes[from];
      if (src.length === 0 || isTubeComplete(src)) continue;
      const srcMono = isTubeMonochrome(src);
      const topColor = src[src.length - 1];
      const runLen = getTopRunLength(src);

      for (let to = 0; to < n; to += 1) {
        if (from === to) continue;
        const dst = tubes[to];
        const dstLen = dst.length;
        if (dstLen >= TUBE_CAPACITY) continue;

        if (dstLen === 0) {
          if (srcMono || to !== firstEmptyIdx) continue;
          moves.push({ from: from, to: to, count: runLen, color: topColor });
          continue;
        }

        if (dst[dstLen - 1] !== topColor) continue;
        const space = TUBE_CAPACITY - dstLen;
        const count = Math.min(runLen, space);

        if (srcMono && isTubeMonochrome(dst) && runLen > space) {
          continue;
        }

        moves.push({ from: from, to: to, count: count, color: topColor });
      }

      if (state.dish === null) {
        moves.push({ from: from, to: "dish", count: 1, color: topColor });
      }
    }

    if (state.dish !== undefined && state.dish !== null) {
      const dishColor = state.dish;
      for (let to = 0; to < n; to += 1) {
        const dst = tubes[to];
        if (dst.length >= TUBE_CAPACITY) continue;
        if (dst.length === 0) {
          if (to !== firstEmptyIdx) continue;
          moves.push({ from: "dish", to: to, count: 1, color: dishColor });
        } else if (dst[dst.length - 1] === dishColor) {
          moves.push({ from: "dish", to: to, count: 1, color: dishColor });
        }
      }
    }

    return moves;
  }

  function reconstructMoves(goalNode) {
    const path = [];
    let cur = goalNode;
    while (cur && cur.move) {
      path.push(cur.move);
      cur = cur.parent;
    }
    path.reverse();
    return path;
  }

  function solveBoard(initialState, maxNodes, heuristicWeight) {
    const limit = maxNodes === undefined ? 15000 : maxNodes;
    const weight = heuristicWeight === undefined ? 2.2 : heuristicWeight;
    const t0 = Date.now();
    const rootState = cloneBoard(initialState);

    if (isBoardSolved(rootState)) {
      return { solvable: true, moves: [], expandedNodes: 0, elapsedMs: Date.now() - t0 };
    }

    const visited = new Set();
    const heap = new MinHeap();
    visited.add(canonicalStateKey(rootState));

    heap.push({
      state: rootState,
      g: 0,
      f: computeHeuristic(rootState) * weight,
      parent: null,
      move: null,
    });

    let expanded = 0;

    while (heap.size() > 0 && expanded < limit) {
      const current = heap.pop();
      expanded += 1;

      const moves = generatePrunedMoves(current.state);
      for (let i = 0; i < moves.length; i += 1) {
        const move = moves[i];
        const nextState = applyMove(current.state, move);
        if (isBoardSolved(nextState)) {
          const goalNode = {
            state: nextState,
            g: current.g + 1,
            f: current.g + 1,
            parent: current,
            move: move,
          };
          return {
            solvable: true,
            moves: reconstructMoves(goalNode),
            expandedNodes: expanded,
            elapsedMs: Date.now() - t0,
          };
        }

        const key = canonicalStateKey(nextState);
        if (visited.has(key)) continue;
        visited.add(key);

        const nextG = current.g + 1;
        const h = computeHeuristic(nextState);
        heap.push({
          state: nextState,
          g: nextG,
          f: nextG + h * weight,
          parent: current,
          move: move,
        });
      }
    }

    return {
      solvable: false,
      moves: [],
      expandedNodes: expanded,
      elapsedMs: Date.now() - t0,
    };
  }

  function diagnoseSafeBranch(history, maxNodes) {
    const limit = maxNodes === undefined ? 15000 : maxNodes;
    if (!history || history.length === 0) {
      return {
        isDeadEnd: false,
        isCurrentSolvable: true,
        safeStepIndex: null,
        rewindMoves: 0,
        solverCalls: 0,
      };
    }

    const lastIdx = history.length - 1;
    const current = history[lastIdx];

    if (isBoardSolved(current)) {
      return {
        isDeadEnd: false,
        isCurrentSolvable: true,
        safeStepIndex: lastIdx,
        rewindMoves: 0,
        solverCalls: 0,
      };
    }

    let solverCalls = 0;
    const hasMoves = hasAnyLegalMove(current);
    let currentSolvable = false;

    if (hasMoves) {
      solverCalls += 1;
      currentSolvable = solveBoard(current, limit).solvable;
    }

    if (currentSolvable) {
      return {
        isDeadEnd: false,
        isCurrentSolvable: true,
        safeStepIndex: lastIdx,
        rewindMoves: 0,
        solverCalls: solverCalls,
      };
    }

    if (lastIdx === 0) {
      return {
        isDeadEnd: true,
        isCurrentSolvable: false,
        safeStepIndex: null,
        rewindMoves: 0,
        solverCalls: solverCalls,
      };
    }

    let lo = 0;
    let hi = lastIdx - 1;
    let bestSafe = null;

    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const stateAtMid = history[mid];
      solverCalls += 1;
      const ok = hasAnyLegalMove(stateAtMid) && solveBoard(stateAtMid, limit).solvable;
      if (ok) {
        bestSafe = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }

    return {
      isDeadEnd: true,
      isCurrentSolvable: false,
      safeStepIndex: bestSafe,
      rewindMoves: bestSafe !== null ? lastIdx - bestSafe : lastIdx,
      solverCalls: solverCalls,
    };
  }

  /* ---- Board Generator (src/engine/generator.ts) ---- */

  function getDailyCourseConfig(courseIdx) {
    if (courseIdx === 1) {
      return { courseIdx: 1, colorCount: 5, tubeCount: 7, minMoves: 10 };
    }
    if (courseIdx === 2) {
      return { courseIdx: 2, colorCount: 7, tubeCount: 9, minMoves: 16 };
    }
    return { courseIdx: 3, colorCount: 9, tubeCount: 11, minMoves: 22 };
  }

  function buildCandidateBoard(seed, colorCount) {
    const rng = mulberry32(seed);
    const totalTubes = colorCount + EMPTY_TUBES_COUNT;
    const tubes = [];

    for (let c = 0; c < colorCount; c += 1) {
      tubes.push([c, c, c, c]);
    }
    for (let e = 0; e < EMPTY_TUBES_COUNT; e += 1) {
      tubes.push([]);
    }

    const mixSteps = Math.max(32, colorCount * 14);
    let lastTo = -1;
    for (let step = 0; step < mixSteps; step += 1) {
      const sources = [];
      for (let i = 0; i < totalTubes; i += 1) {
        if (tubes[i].length > 0 && i !== lastTo) {
          sources.push(i);
        }
      }
      if (sources.length === 0) break;
      const from = sources[Math.floor(rng() * sources.length)];
      const bead = tubes[from][tubes[from].length - 1];

      const dests = [];
      const diffColorDests = [];
      for (let j = 0; j < totalTubes; j += 1) {
        if (j === from || tubes[j].length >= TUBE_CAPACITY) continue;
        dests.push(j);
        if (tubes[j].length === 0 || tubes[j][tubes[j].length - 1] !== bead) {
          diffColorDests.push(j);
        }
      }
      const pool = diffColorDests.length > 0 ? diffColorDests : dests;
      if (pool.length === 0) continue;

      const to = pool[Math.floor(rng() * pool.length)];
      tubes[from].pop();
      tubes[to].push(bead);
      lastTo = to;
    }

    for (let e = colorCount; e < totalTubes; e += 1) {
      while (tubes[e].length > 0) {
        const bead = tubes[e].pop();
        const openSlots = [];
        for (let i = 0; i < colorCount; i += 1) {
          if (tubes[i].length < TUBE_CAPACITY) {
            openSlots.push(i);
          }
        }
        const target = openSlots[Math.floor(rng() * openSlots.length)];
        tubes[target].push(bead);
      }
    }

    for (let i = 0; i < colorCount; i += 1) {
      while (tubes[i].length > TUBE_CAPACITY) {
        const bead = tubes[i].pop();
        for (let j = 0; j < colorCount; j += 1) {
          if (tubes[j].length < TUBE_CAPACITY) {
            tubes[j].push(bead);
            break;
          }
        }
      }
    }

    for (let i = 0; i < colorCount; i += 1) {
      if (isTubeComplete(tubes[i])) {
        const other = (i + 1 + Math.floor(rng() * (colorCount - 1))) % colorCount;
        const a = tubes[i].pop();
        const b = tubes[other].pop();
        tubes[i].push(b);
        tubes[other].push(a);
      }
    }

    return { tubes: tubes };
  }

  function hasZeroCompletedTubes(board) {
    for (let i = 0; i < board.tubes.length; i += 1) {
      if (isTubeComplete(board.tubes[i])) return false;
    }
    return true;
  }

  function generateVerifiedBoard(baseSeed, colorCount, minMoves, maxAttempts, solverMaxNodes) {
    const attempts = maxAttempts === undefined ? 128 : maxAttempts;
    const nodeLimit = solverMaxNodes === undefined ? 25000 : solverMaxNodes;
    const base = baseSeed >>> 0;

    for (let attempt = 0; attempt < attempts; attempt += 1) {
      const seed = (base + attempt) >>> 0;
      const candidate = buildCandidateBoard(seed, colorCount);
      if (!hasZeroCompletedTubes(candidate)) {
        continue;
      }
      const solved = solveBoard(candidate, nodeLimit);
      if (solved.solvable && solved.moves.length >= minMoves) {
        return {
          seed: seed,
          colorCount: colorCount,
          board: candidate,
          solutionLength: solved.moves.length,
          hintMove: solved.moves[0] || null,
        };
      }
    }

    for (let attempt = 0; attempt < attempts; attempt += 1) {
      const seed = (base + attempts + attempt) >>> 0;
      const candidate = buildCandidateBoard(seed, colorCount);
      if (!hasZeroCompletedTubes(candidate)) continue;
      const solved = solveBoard(candidate, nodeLimit * 2);
      if (solved.solvable && solved.moves.length >= Math.max(4, Math.floor(minMoves / 2))) {
        return {
          seed: seed,
          colorCount: colorCount,
          board: candidate,
          solutionLength: solved.moves.length,
          hintMove: solved.moves[0] || null,
        };
      }
    }

    throw new Error(
      "Failed to generate verified solvable board for baseSeed=" + baseSeed + ", colors=" + colorCount
    );
  }

  function generateDailyBoard(dateKey, courseIdx) {
    const idx = courseIdx === undefined ? 1 : courseIdx;
    const cfg = getDailyCourseConfig(idx);
    const baseSeed = getDailyBaseSeed(dateKey, idx);
    return generateVerifiedBoard(baseSeed, cfg.colorCount, cfg.minMoves);
  }

  return {
    TUBE_CAPACITY: TUBE_CAPACITY,
    EMPTY_TUBES_COUNT: EMPTY_TUBES_COUNT,
    GLAZE_PALETTE: GLAZE_PALETTE,
    getGlazeSpec: getGlazeSpec,
    mulberry32: mulberry32,
    hashStringToSeed: hashStringToSeed,
    getDailyBaseSeed: getDailyBaseSeed,
    formatLocalDateKey: formatLocalDateKey,
    offsetDateKey: offsetDateKey,
    isValidDateKey: isValidDateKey,
    cloneBoard: cloneBoard,
    isTubeComplete: isTubeComplete,
    isTubeMonochrome: isTubeMonochrome,
    getTopColor: getTopColor,
    getTopRunLength: getTopRunLength,
    isBoardSolved: isBoardSolved,
    countCompletedTubes: countCompletedTubes,
    evaluateMove: evaluateMove,
    applyMove: applyMove,
    getValidTargets: getValidTargets,
    hasAnyLegalMove: hasAnyLegalMove,
    canonicalStateKey: canonicalStateKey,
    solveBoard: solveBoard,
    diagnoseSafeBranch: diagnoseSafeBranch,
    getDailyCourseConfig: getDailyCourseConfig,
    buildCandidateBoard: buildCandidateBoard,
    generateVerifiedBoard: generateVerifiedBoard,
    generateDailyBoard: generateDailyBoard,
  };
});
