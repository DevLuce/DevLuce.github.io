/* Kasom Compare — text comparison engine (pure functions, no DOM, no network).
 * Whole-document token diff: never compares page by page or line by line.
 */

export const LIMITS = Object.freeze({
  chars: 6_000_000, // characters per document
  tokens: 600_000, // tokens per document
  changes: 3_000, // changes rendered on screen (the summary always counts all of them)
});

/** Error with a code from a fixed list. Raw messages never leave the worker. */
export class CompareError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

const CJK_CLASS = "\\p{scx=Hang}\\p{scx=Han}\\p{scx=Hira}\\p{scx=Kana}\\p{scx=Bopo}";
const CJK = new RegExp(`[${CJK_CLASS}]`, "u");
const HANGUL = /\p{Script=Hangul}/u;
const NO_SPACE_SCRIPT = /[\p{scx=Han}\p{scx=Hira}\p{scx=Kana}\p{scx=Bopo}]/u;
const SENTENCE_END = /[.!?。！？;:]/u;

/* ---------- 1. Running headers, footers and page numbers ---------- */

const squash = (s) => s.normalize("NFKC").replace(/\s+/gu, " ").trim();

function edgeInfo(line) {
  const text = squash(line.text);
  return {
    key: `${line.zone}|${text.replace(/\d+/g, "#")}`,
    nums: (text.match(/\d+/g) || []).map(Number),
  };
}

const near = (line, rule) => line.apart || Math.abs(line.y - rule.y) <= 2;

/** Lines in the top/bottom two rows that repeat on >= 60% of pages. Body text can repeat there too
 *  (standard clauses), so a line must also stand apart from the body, or in documents of five or more
 *  pages sit at the same height. Digits may differ only when they count up with the page, so a changed
 *  amount is never taken for a page number. */
function findRunningLines(pages) {
  const need = pages.length * 0.6;
  const groups = new Map();
  pages.forEach((lines, page) => {
    for (const line of lines) {
      if (!line.zone || !line.text.trim()) continue;
      const { key, nums } = edgeInfo(line);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ page, nums, y: line.y, apart: line.apart });
    }
  });
  const rules = new Map();
  for (const [key, found] of groups) {
    const heights = found.map((h) => h.y).sort((p, q) => p - q);
    const rule = { y: pages.length >= 5 ? heights[heights.length >> 1] : NaN, slots: [] };
    const hits = found.filter((h) => near(h, rule));
    if (new Set(hits.map((h) => h.page)).size < need) continue;
    const { slots } = rule;
    const ok = hits[0].nums.every((_, slot) => {
      for (const step of [0, 1]) {
        const tally = new Map();
        for (const h of hits) {
          const v = h.nums[slot] - step * h.page;
          if (!tally.has(v)) tally.set(v, new Set());
          tally.get(v).add(h.page);
        }
        for (const [value, seen] of tally) {
          if (seen.size >= need) {
            slots.push({ step, value });
            return true;
          }
        }
      }
      return false;
    });
    if (!ok) continue;
    // Known header now: on nearly empty pages the height is a better sign than the spacing.
    rule.y = hits.map((h) => h.y).sort((p, q) => p - q)[hits.length >> 1];
    rules.set(key, rule);
  }
  return rules;
}

function dropRunningLines(pages, rules) {
  let removed = 0;
  const kept = pages.map((lines, page) =>
    lines.filter((line) => {
      if (!line.zone || !line.text.trim()) return true;
      const { key, nums } = edgeInfo(line);
      const rule = rules.get(key);
      const hit = rule && near(line, rule) && rule.slots.every((s, i) => nums[i] - s.step * page === s.value);
      if (hit) removed++;
      return !hit;
    })
  );
  return { pages: kept, removed };
}

/** Pages: array of arrays of { text, y, zone: "top" | "bottom" | null, apart }. */
export function stripHeaders(pagesA, pagesB) {
  const longA = pagesA && pagesA.length >= 3;
  const longB = pagesB && pagesB.length >= 3;
  const rulesA = longA ? findRunningLines(pagesA) : null;
  const rulesB = longB ? findRunningLines(pagesB) : null;
  // A document under three pages has too little repetition of its own, so it borrows the other side's rules.
  const run = (pages, rules) => (pages && rules ? dropRunningLines(pages, rules) : { pages, removed: 0 });
  return { a: run(pagesA, rulesA || rulesB), b: run(pagesB, rulesB || rulesA) };
}

/* ---------- 2. Normalization ---------- */

// NFKC for everything except: full-width punctuation (kept so Chinese and Japanese text looks right on
// screen, folded in the token key instead) and superscripts or fractions, where folding would turn
// 10\u00b2 into 102 and hide a real change.
const KEEP = "\\uff01-\\uff0f\\uff1a-\\uff20\\uff3b-\\uff40\\uff5b-\\uff65\\u00b2\\u00b3\\u00b9\\u00bc-\\u00be\\u2070-\\u2079\\u2080-\\u2089";
const FOLDABLE = new RegExp(`[^${KEEP}]+`, "gu");

export function normalizeText(text) {
  return text
    .replace(FOLDABLE, (s) => s.normalize("NFKC"))
    .replace(/(\d)([\uff0c\uff0e])(?=\d)/g, (_, d, p) => d + (p === "\uff0c" ? "," : "."))
    .replace(/\r\n?|[\u2028\u2029\u000b\u000c\u0085]/g, "\n")
    // Soft hyphens, zero-width and direction controls, other control characters
    .replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff\u0000-\u0008\u000e-\u001f\u007f]/g, "")
    .replace(/[\u2010\u2011]/g, "-")
    .replace(/\u2212/g, "-");
}

const BREAK_HYPHEN = /(\p{L}+)-[ \t]*\n[ \t]*(\p{L}+)/gu;

/** Rejoins words split by a line-end hyphen. If the other document shows the pair as a real
 *  hyphenated word ("well-known") and never as one word, the hyphen stays. */
function joinHyphens(text, other) {
  if (!/-[ \t]*\n/.test(text)) return text;
  const words = new Set();
  const pairs = new Set();
  for (const m of other.toLowerCase().matchAll(/\p{L}+(?:-\p{L}+)*/gu)) {
    const parts = m[0].split("-");
    for (let i = 0; i < parts.length; i++) {
      words.add(parts[i]);
      if (i) pairs.add(`${parts[i - 1]}-${parts[i]}`);
    }
  }
  return text.replace(BREAK_HYPHEN, (all, left, right) => {
    if (CJK.test(left) || CJK.test(right)) return all;
    const l = left.toLowerCase();
    const r = right.toLowerCase();
    return pairs.has(`${l}-${r}`) && !words.has(l + r) ? `${left}-${right}` : left + right;
  });
}

/** Turns visual line wraps of a PDF back into paragraphs. Display only: whitespace is ignored in this mode. */
function reflow(text) {
  const width = (s) => {
    let n = 0;
    for (const ch of s) n += CJK.test(ch) ? 2 : 1;
    return n;
  };
  const lines = text.split("\n").map((s) => s.trim());
  const widths = lines.filter(Boolean).map(width).sort((x, y) => x - y);
  const full = widths[Math.floor(widths.length * 0.9)] || 0;
  let out = "";
  lines.forEach((line, i) => {
    if (i) {
      const prev = lines[i - 1];
      const newBlock =
        !line || !prev || width(prev) < full * 0.72 || /^(\d+[.)]\s|[•▪◦\-–*]\s|[(（]\d+[)）]|제\s*\d+\s*조|第\s*[\d一二三四五六七八九十百]+\s*[条條章])/u.test(line);
      const tight = NO_SPACE_SCRIPT.test(prev.slice(-1)) && NO_SPACE_SCRIPT.test(line.slice(0, 1));
      out += newBlock ? "\n" : tight ? "" : " ";
    }
    out += line;
  });
  return out;
}

/* ---------- 3. Tokens ---------- */

// whitespace | number (1,000.50) | word (with inner apostrophe) | any single character (CJK is always single)
const LETTER = `(?:(?![${CJK_CLASS}])[\\p{L}\\p{M}\\p{N}])`;
const TOKEN_SRC = `(\\s+)|(\\d+(?:[.,]\\d+)*)|(${LETTER}+(?:['\u2019]${LETTER}+)*)|(.)`;

export function tokenize(text, opts, dictionary) {
  const re = new RegExp(TOKEN_SRC, "gsu");
  const starts = [];
  const ends = [];
  const keys = [];
  let prevEnd = -1;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    let key = m[4] === undefined ? m[0] : m[0].normalize("NFKC");
    if (m[1] !== undefined) {
      if (opts.ignoreWhitespace) continue;
    } else if (opts.ignorePunctuationCase) {
      if (m[4] !== undefined && /[\p{P}`´^¨]/u.test(key) && key !== "%") {
        // A minus sign in front of a number changes its value, so it is not "just punctuation".
        const next = text[re.lastIndex];
        const before = m.index ? text[m.index - 1] : " ";
        const minus = key === "-" && /\d/.test(next || "") && prevEnd !== m.index && /[\s(:]/.test(before);
        if (!minus) continue;
      }
      key = key.toLowerCase().replace(/\u2019/g, "'");
    }
    let id = dictionary.get(key);
    if (id === undefined) {
      id = dictionary.size;
      dictionary.set(key, id);
    }
    keys.push(id);
    starts.push(m.index);
    prevEnd = re.lastIndex;
    ends.push(prevEnd);
    if (keys.length > LIMITS.tokens) throw new CompareError("too_long");
  }
  return { text, keys: Int32Array.from(keys), starts: Int32Array.from(starts), ends: Int32Array.from(ends) };
}

/* ---------- 4. Myers O(ND), linear space, bounded work ---------- */

/** Marks deleted tokens of a and inserted tokens of b. When a region is too different, the search
 *  is cut short: every change is still marked, but the marked area may be wider than necessary. */
export function myers(a, b, budget = {}) {
  const work = { steps: 0, max: budget.maxCost || 4096, soft: budget.softSteps || 4e8 };
  const del = new Uint8Array(a.length);
  const ins = new Uint8Array(b.length);
  const base = b.length + 1;
  const fd = new Int32Array(a.length + b.length + 3);
  const bd = new Int32Array(a.length + b.length + 3);
  let approximate = false;

  function split(xoff, xlim, yoff, ylim) {
    const dmin = xoff - ylim;
    const dmax = xlim - yoff;
    const fmid = xoff - yoff;
    const bmid = xlim - ylim;
    const odd = ((fmid - bmid) & 1) !== 0;
    let fmin = fmid;
    let fmax = fmid;
    let bmin = bmid;
    let bmax = bmid;
    fd[base + fmid] = xoff;
    bd[base + bmid] = xlim;
    const cap = work.steps > work.soft * 3 ? 64 : work.steps > work.soft ? 512 : work.max;
    for (let c = 1; ; c++) {
      if (fmin > dmin) fd[base + --fmin - 1] = -1;
      else ++fmin;
      if (fmax < dmax) fd[base + ++fmax + 1] = -1;
      else --fmax;
      for (let d = fmax; d >= fmin; d -= 2) {
        const lo = fd[base + d - 1];
        const hi = fd[base + d + 1];
        let x = lo < hi ? hi : lo + 1;
        let y = x - d;
        while (x < xlim && y < ylim && a[x] === b[y]) {
          x++;
          y++;
        }
        fd[base + d] = x;
        if (odd && bmin <= d && d <= bmax && bd[base + d] <= x) return [x, y];
      }
      if (bmin > dmin) bd[base + --bmin - 1] = 0x7fffffff;
      else ++bmin;
      if (bmax < dmax) bd[base + ++bmax + 1] = 0x7fffffff;
      else --bmax;
      for (let d = bmax; d >= bmin; d -= 2) {
        const lo = bd[base + d - 1];
        const hi = bd[base + d + 1];
        let x = lo < hi ? lo : hi - 1;
        let y = x - d;
        while (xoff < x && yoff < y && a[x - 1] === b[y - 1]) {
          x--;
          y--;
        }
        bd[base + d] = x;
        if (!odd && fmin <= d && d <= fmax && x <= fd[base + d]) return [x, y];
      }
      work.steps += fmax - fmin + bmax - bmin + 4;
      if (c >= cap) {
        approximate = true;
        let fBest = -1;
        let fx = xoff;
        for (let d = fmax; d >= fmin; d -= 2) {
          let x = Math.min(fd[base + d], xlim);
          let y = x - d;
          if (ylim < y) {
            x = ylim + d;
            y = ylim;
          }
          if (fBest < x + y) {
            fBest = x + y;
            fx = x;
          }
        }
        let bBest = Infinity;
        let bx = xlim;
        for (let d = bmax; d >= bmin; d -= 2) {
          let x = Math.max(xoff, bd[base + d]);
          let y = x - d;
          if (y < yoff) {
            x = yoff + d;
            y = yoff;
          }
          if (x + y < bBest) {
            bBest = x + y;
            bx = x;
          }
        }
        return xlim + ylim - bBest < fBest - (xoff + yoff) ? [fx, fBest - fx] : [bx, bBest - bx];
      }
    }
  }

  const stack = [[0, a.length, 0, b.length]];
  while (stack.length) {
    let [xoff, xlim, yoff, ylim] = stack.pop();
    while (xoff < xlim && yoff < ylim && a[xoff] === b[yoff]) {
      xoff++;
      yoff++;
    }
    while (xoff < xlim && yoff < ylim && a[xlim - 1] === b[ylim - 1]) {
      xlim--;
      ylim--;
    }
    if (xoff === xlim) ins.fill(1, yoff, ylim);
    else if (yoff === ylim) del.fill(1, xoff, xlim);
    else {
      const [x, y] = split(xoff, xlim, yoff, ylim);
      stack.push([x, xlim, y, ylim], [xoff, x, yoff, y]);
    }
  }
  return { del, ins, approximate };
}

/* ---------- 5. Hunks: group neighbouring edits so people can read them ---------- */

function toHunks(del, ins) {
  const hunks = [];
  let i = 0;
  let j = 0;
  while (i < del.length || j < ins.length) {
    if (del[i] || ins[j]) {
      const h = { a0: i, a1: i, b0: j, b1: j };
      while (del[i] || ins[j]) {
        if (del[i]) i++;
        else j++;
      }
      h.a1 = i;
      h.b1 = j;
      hunks.push(h);
    } else {
      i++;
      j++;
    }
  }
  return hunks;
}

const gapBefore = (t, i) => t.text.slice(i ? t.ends[i - 1] : 0, i < t.starts.length ? t.starts[i] : t.text.length);
const tokenText = (t, i) => t.text.slice(t.starts[i], t.ends[i]);

function boundaryScore(t, i) {
  if (i <= 0 || i >= t.starts.length) return 4;
  const gap = gapBefore(t, i);
  if (gap.includes("\n")) return 4;
  if (SENTENCE_END.test(tokenText(t, i - 1))) return 3;
  return gap ? 1 : 0;
}

/** A pure insertion or deletion can often slide ("[B. ]C" vs "B[. C]"). Prefer paragraph and sentence edges. */
function slide(hunks, A, B) {
  hunks.forEach((h, n) => {
    const pureIns = h.a0 === h.a1;
    if (!pureIns && h.b0 !== h.b1) return;
    const t = pureIns ? B : A;
    const s = pureIns ? h.b0 : h.a0;
    const e = pureIns ? h.b1 : h.a1;
    const prev = hunks[n - 1];
    const next = hunks[n + 1];
    // Keep at least one unchanged token between neighbours, or two edits would fuse into one.
    // Two insertions (or two deletions) that can slide together are really one.
    const twin = (o) => o && (pureIns ? o.a0 === o.a1 : o.b0 === o.b1);
    const reach = (gap, dir) => {
      for (let k = 1; k <= gap; k++) if (dir < 0 ? t.keys[s - k] !== t.keys[e - k] : t.keys[s + k - 1] !== t.keys[e + k - 1]) return false;
      return gap > 0 && gap <= 200;
    };
    const shift = (k) => {
      h.a0 += k;
      h.a1 += k;
      h.b0 += k;
      h.b1 += k;
    };
    if (twin(prev) && reach(h.a0 - prev.a1, -1)) return shift(prev.a1 - h.a0);
    if (twin(next) && reach(next.a0 - h.a1, 1)) return shift(next.a0 - h.a1);
    const maxLeft = Math.min(200, prev ? h.a0 - prev.a1 - 1 : h.a0, prev ? h.b0 - prev.b1 - 1 : h.b0);
    const maxRight = Math.min(200, (next ? next.a0 - 1 : A.keys.length) - h.a1, (next ? next.b0 - 1 : B.keys.length) - h.b1);
    let best = 0;
    let score = boundaryScore(t, s) + boundaryScore(t, e);
    for (let k = 1; k <= maxLeft && t.keys[s - k] === t.keys[e - k]; k++) {
      const v = boundaryScore(t, s - k) + boundaryScore(t, e - k);
      if (v > score) [score, best] = [v, -k];
    }
    for (let k = 1; k <= maxRight && t.keys[s + k - 1] === t.keys[e + k - 1]; k++) {
      const v = boundaryScore(t, s + k) + boundaryScore(t, e + k);
      if (v > score) [score, best] = [v, k];
    }
    shift(best);
  });
}

/** After a merge, drops tokens that are equal at both ends of an edit. */
function trim(hunks, A, B) {
  for (const h of hunks) {
    while (h.a0 < h.a1 && h.b0 < h.b1 && A.keys[h.a0] === B.keys[h.b0]) {
      h.a0++;
      h.b0++;
    }
    while (h.a0 < h.a1 && h.b0 < h.b1 && A.keys[h.a1 - 1] === B.keys[h.b1 - 1]) {
      h.a1--;
      h.b1--;
    }
  }
}

const span = (t, i, j) => (j > i ? t.ends[j - 1] - t.starts[i] : 0);

/** Joins two edits separated only by a coincidental match of a few characters. Edits of one or two
 *  words stay separate, so "10 to 20" -> "15 to 25" is still two changes. */
function mergeClose(hunks, A, B, touchingOnly = false) {
  const out = [];
  for (const h of hunks) {
    const p = out[out.length - 1];
    if (p) {
      const gap = span(A, p.a1, h.a0);
      const text = A.text.slice(A.ends[p.a1 - 1] ?? 0, A.starts[h.a0] ?? A.text.length);
      const size = (x) => Math.max(span(A, x.a0, x.a1), span(B, x.b0, x.b1));
      const long = (x) => Math.max(x.a1 - x.a0, x.b1 - x.b0) >= 3;
      const small =
        !touchingOnly && gap <= 4 && gap <= size(p) && gap <= size(h) && !/[\n.!?。！？]/u.test(text) && (!/\s/.test(text) || (long(p) && long(h)));
      if (h.a0 === p.a1 || small) {
        p.a1 = h.a1;
        p.b1 = h.b1;
        continue;
      }
    }
    out.push({ ...h });
  }
  return out;
}

/** Korean is compared per syllable but read per word: widen an edit to the word it sits in. */
function widenHangul(hunks, A, B) {
  const inWord = (t, i) => i > 0 && i < t.starts.length && t.starts[i] === t.ends[i - 1];
  const wordy = (t, i) => /[\p{L}\p{N}]/u.test(tokenText(t, i));
  hunks.forEach((h, n) => {
    const own = A.text.slice(A.starts[h.a0] ?? 0, h.a1 > h.a0 ? A.ends[h.a1 - 1] : 0) + B.text.slice(B.starts[h.b0] ?? 0, h.b1 > h.b0 ? B.ends[h.b1 - 1] : 0);
    if (own.length > 40) return;
    const floor = n ? hunks[n - 1] : { a1: 0, b1: 0 };
    const ceil = hunks[n + 1] || { a0: A.starts.length, b0: B.starts.length };
    let left = 0;
    while (left < 12 && h.a0 - left > floor.a1 && h.b0 - left > floor.b1 && inWord(A, h.a0 - left) && inWord(B, h.b0 - left) && wordy(A, h.a0 - left - 1)) left++;
    let right = 0;
    while (right < 12 && h.a1 + right < ceil.a0 && h.b1 + right < ceil.b0 && inWord(A, h.a1 + right) && inWord(B, h.b1 + right) && wordy(A, h.a1 + right)) right++;
    const added = A.text.slice(A.starts[h.a0 - left] ?? 0, A.starts[h.a0] ?? A.text.length) + (right ? A.text.slice(A.starts[h.a1], A.ends[h.a1 + right - 1]) : "");
    if (!HANGUL.test(own + added)) return;
    h.a0 -= left;
    h.b0 -= left;
    h.a1 += right;
    h.b1 += right;
  });
  return hunks;
}

/* ---------- 6. Rows for display ---------- */

const EQ = 0;
const MOD = 1;
const INS = 2;
const DEL = 3;

function buildRows(hunks, A, B) {
  const rows = [];
  let row = { s: [] };
  let size = 0;
  const flush = () => {
    if (row.s.length) rows.push(row);
    row = { s: [] };
    size = 0;
  };
  const breakAt = (t, i) => gapBefore(t, i).includes("\n");
  const shown = Math.min(hunks.length, LIMITS.changes);
  let i = 0;
  let j = 0;
  for (let n = 0; n <= shown; n++) {
    const h = hunks[n] || { a0: A.starts.length, b0: B.starts.length };
    let i0 = i;
    let j0 = j;
    const push = () => {
      if (i > i0) row.s.push({ k: EQ, a: sliceFrom(A, i0, i, row), b: sliceFrom(B, j0, j, row) });
      i0 = i;
      j0 = j;
    };
    while (i < h.a0) {
      const both = breakAt(A, i) && breakAt(B, j);
      const long = size > 1200 && (size > 4000 || SENTENCE_END.test(tokenText(A, i ? i - 1 : 0)));
      if ((i || j) && (both || long)) {
        push();
        flush();
      }
      size += A.ends[i] - A.starts[i];
      i++;
      j++;
    }
    push();
    if (n === shown) break;
    const k = h.a0 === h.a1 ? INS : h.b0 === h.b1 ? DEL : MOD;
    const startsBlock = (k === INS || breakAt(A, h.a0)) && (k === DEL || breakAt(B, h.b0));
    if (startsBlock) flush();
    row.s.push({ k, h: n, a: sliceFrom(A, h.a0, h.a1, row), b: sliceFrom(B, h.b0, h.b1, row) });
    size += span(A, h.a0, h.a1) + span(B, h.b0, h.b1);
    i = h.a1;
    j = h.b1;
  }
  flush();
  return rows;
}

/** Text of tokens [i, j) including the gap in front (dropped at the start of a row). */
function sliceFrom(t, i, j, row) {
  if (j <= i) return "";
  const from = row.s.length && i ? t.ends[i - 1] : t.starts[i];
  // Punctuation skipped by the ignore option still belongs to the visible text.
  const lead = row.s.length ? "" : gapBefore(t, i).replace(/^[\s\S]*\n/, "").trimStart();
  const tail = j === t.ends.length ? t.text.slice(t.ends[j - 1]).trimEnd() : "";
  return lead + t.text.slice(from, t.ends[j - 1]) + tail;
}

/* ---------- 7. Entry point ---------- */

export const DEFAULT_OPTIONS = Object.freeze({ ignoreHeaders: true, ignoreWhitespace: true, ignorePunctuationCase: false });

/** docs: { text } or { pages: [[{ text, zone }]], extra: "form values" } */
export function compareDocs(docA, docB, options = {}) {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const heads = opts.ignoreHeaders ? stripHeaders(docA.pages, docB.pages) : null;
  const flat = (doc, part) => {
    if (!doc.pages) return doc.text;
    const pages = part ? part.pages : doc.pages;
    return pages.map((lines) => lines.map((l) => l.text).join("\n")).join("\n") + (doc.extra ? `\n${doc.extra}` : "");
  };
  let a = normalizeText(flat(docA, heads && heads.a));
  let b = normalizeText(flat(docB, heads && heads.b));
  if (a.length > LIMITS.chars || b.length > LIMITS.chars) throw new CompareError("too_long");
  if (opts.ignoreWhitespace) {
    const rawA = a;
    a = joinHyphens(a, b);
    b = joinHyphens(b, rawA);
    if (docA.pages) a = reflow(a);
    if (docB.pages) b = reflow(b);
  }
  const dictionary = new Map();
  const A = tokenize(a, opts, dictionary);
  const B = tokenize(b, opts, dictionary);
  const { del, ins, approximate } = myers(A.keys, B.keys);
  let hunks = toHunks(del, ins);
  slide(hunks, A, B);
  hunks = mergeClose(hunks, A, B);
  trim(hunks, A, B);
  slide(hunks, A, B);
  hunks = mergeClose(widenHangul(hunks, A, B), A, B, true);

  const counts = { total: hunks.length, mod: 0, ins: 0, del: 0 };
  const clip = (t, i, j) => {
    const s = t.text.slice(t.starts[i], j > i ? t.ends[j - 1] : t.starts[i]).replace(/\s+/gu, " ");
    return s.length > 300 ? `${s.slice(0, 300)}…` : s;
  };
  const changes = [];
  for (const h of hunks) {
    const kind = h.a0 === h.a1 ? "ins" : h.b0 === h.b1 ? "del" : "mod";
    counts[kind]++;
    if (changes.length < LIMITS.changes) {
      changes.push({ kind, a: kind === "ins" ? "" : clip(A, h.a0, h.a1), b: kind === "del" ? "" : clip(B, h.b0, h.b1) });
    }
  }
  return {
    counts,
    changes,
    rows: buildRows(hunks, A, B),
    approximate,
    truncated: hunks.length > LIMITS.changes,
    removed: heads ? [heads.a.removed, heads.b.removed] : [0, 0],
    empty: [A.keys.length === 0, B.keys.length === 0],
  };
}

/** In-memory fingerprint used only to tell "another pair of files" from "the same pair again". */
export function fingerprint(text) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  return `${(h1 >>> 0).toString(36)}${(h2 >>> 0).toString(36)}${text.length.toString(36)}`;
}
