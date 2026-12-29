/* Kasom Mail — turns bytes into text. The declared encoding wins unless it clearly does not fit the bytes. */
const CODE_PAGES = {
  874: "windows-874", 932: "shift_jis", 936: "gbk", 949: "euc-kr", 950: "big5", 1200: "utf-16le", 1201: "utf-16be", 10000: "macintosh", 20127: "windows-1252",
  20866: "koi8-r", 20932: "euc-jp", 21866: "koi8-u", 28591: "windows-1252", 28599: "windows-1254", 50220: "iso-2022-jp", 50221: "iso-2022-jp", 50222: "iso-2022-jp", 50225: "iso-2022-kr",
  51932: "euc-jp", 51936: "gbk", 51949: "euc-kr", 54936: "gb18030", 65001: "utf-8",
};
/** Windows code page number to an encoding name, or null. */
export function pageLabel(n) {
  if (CODE_PAGES[n]) return CODE_PAGES[n];
  if (n >= 1250 && n <= 1258) return `windows-${n}`;
  if (n >= 28592 && n <= 28606) return charsetLabel(`iso-8859-${n - 28590}`);
  return null;
}
const LANGUAGE_PAGES = { 1: 1256, 2: 1251, 5: 1250, 8: 1253, 13: 1255, 14: 1250, 17: 932, 18: 949, 21: 1250, 24: 1250, 25: 1251, 26: 1250, 27: 1250, 30: 874, 31: 1254, 34: 1251, 35: 1251, 36: 1250, 37: 1257, 38: 1257, 39: 1257, 42: 1258 };
/** Windows language number to the code page of its script. */
export const localeLabel = (lcid) => ((lcid & 0x3ff) === 4 ? ([0x0404, 0x0c04, 0x1404].includes(lcid) ? "big5" : "gbk") : pageLabel(LANGUAGE_PAGES[lcid & 0x3ff] || 1252));

/** Charset name from a header or a <meta> tag to an encoding name, or null. */
export function charsetLabel(name) {
  const s = String(name || "").trim().replace(/^["']|["']$/g, "").toLowerCase();
  if (!s) return null;
  if (s === "iso-2022-kr" || s === "csiso2022kr") return "iso-2022-kr";
  const page = /^(?:cp|ms|windows-|x-ms-cp)(\d{3,5})$/.exec(s);
  if (page && pageLabel(+page[1])) return pageLabel(+page[1]);
  try {
    return new TextDecoder(s).encoding;
  } catch {
    return null;
  }
}

/** Old Korean mail encoding that browsers no longer read: EUC-KR with the high bits removed, between SO and SI. */
function from2022kr(bytes) {
  const out = new Uint8Array(bytes.length);
  let n = 0;
  let high = 0;
  for (let i = 0; i < bytes.length; i++) {
    const c = bytes[i];
    if (c === 0x0e) high = 0x80;
    else if (c === 0x0f || c === 10) (high = 0), c === 10 && (out[n++] = c);
    else if (c === 0x1b && bytes[i + 1] === 0x24) i += 3;
    else out[n++] = c > 0x20 ? c | high : c;
  }
  return out.subarray(0, n);
}

export function decode(bytes, label, fatal = false) {
  if (label === "iso-2022-kr") return decode(from2022kr(bytes), "euc-kr", fatal);
  return new TextDecoder(label || "windows-1252", { fatal }).decode(bytes);
}
export function decodeStrict(bytes, label) {
  try {
    return decode(bytes, label, true);
  } catch {
    return null;
  }
}
export const utf16 = (bytes) => new TextDecoder("utf-16le").decode(bytes.subarray(0, bytes.length & ~1)).replace(/\0+$/, "");

export const isAscii = (bytes) => {
  for (let i = 0; i < bytes.length; i++) if (bytes[i] > 127) return false;
  return true;
};

const between = (v, a, b) => v >= a && v <= b;
/* Two-byte encodings: which pairs exist (else null), and whether a pair is an everyday character ("common"),
 * a character typical of only this encoding ("mark"), or punctuation that says nothing ("skip"). */
const PAIRS = {
  "euc-kr": (a, b) => (!between(a, 0x81, 0xfe) || !(between(b, 0x41, 0x5a) || between(b, 0x61, 0x7a) || between(b, 0x81, 0xfe)) ? null : b >= 0xa1 && (a === 0xa1 || a === 0xa3) ? "skip" : b >= 0xa1 && between(a, 0xb0, 0xc8) ? "mark" : "rare"),
  gbk: (a, b) => (!between(a, 0x81, 0xfe) || b < 0x40 || b === 0x7f || b === 0xff ? null : b >= 0xa1 && between(a, 0xa1, 0xa3) ? "skip" : b >= 0xa1 && between(a, 0xb0, 0xd7) ? (a > 0xc8 ? "mark" : "common") : "rare"),
  big5: (a, b) => (!between(a, 0xa1, 0xf9) || !(between(b, 0x40, 0x7e) || between(b, 0xa1, 0xfe)) ? null : a < 0xa4 ? "skip" : a <= 0xc6 ? (b < 0xa1 ? "mark" : "common") : "rare"),
  shift_jis: (a, b) => (!(between(a, 0x81, 0x9f) || between(a, 0xe0, 0xfc)) || b < 0x40 || b === 0x7f || b > 0xfc ? null : (a === 0x82 && between(b, 0x9f, 0xf1)) || (a === 0x83 && between(b, 0x40, 0x96)) ? "mark" : a === 0x81 || a === 0x82 ? "skip" : between(a, 0x88, 0x97) ? "common" : "rare"),
  "euc-jp": (a, b) => (!between(a, 0xa1, 0xfe) || b < 0xa1 || b === 0xff ? null : a === 0xa1 || a === 0xa3 ? "skip" : a === 0xa4 || a === 0xa5 ? "mark" : between(a, 0xb0, 0xcf) ? "common" : "rare"),
};
const NEEDED = { "euc-kr": 0.95, gbk: 0.1, big5: 0.15, shift_jis: 0.2, "euc-jp": 0.2 }; // smallest share of "mark" pairs
const family = (label) => (label === "gb18030" ? "gbk" : label === "iso-2022-kr" ? "euc-kr" : label === "iso-2022-jp" ? "shift_jis" : label);

function weigh(bytes, label) {
  const kind = PAIRS[label];
  const seen = { skip: 0, common: 0, mark: 0, rare: 0 };
  for (let i = 0; i < bytes.length; i++) {
    const a = bytes[i];
    if (a < 0x80) continue;
    if (label === "shift_jis" && between(a, 0xa1, 0xdf)) {
      seen.rare++; // half-width katakana
      continue;
    }
    const what = i + 1 < bytes.length ? kind(a, bytes[++i]) : null;
    if (!what) return null;
    seen[what]++;
  }
  const n = seen.common + seen.mark + seen.rare;
  return { n, usual: n ? (seen.common + seen.mark) / n : 0, mark: n ? seen.mark / n : 0, marks: seen.mark };
}

const WESTERN = /^(?:windows-1252|iso-8859-15|macintosh)$/;
/** The encoding to use for a sample of a message's 8-bit text.
 *  hints: encodings named elsewhere in the same message (body charset, language number).
 *  Returns the declared one whenever the evidence for another is not clear. */
export function chooseLabel(bytes, declared, hints = []) {
  const stated = declared || "windows-1252";
  if (isAscii(bytes)) return stated;
  const fits = decodeStrict(bytes, stated) !== null && !(stated === "windows-1252" && bytes.some((c) => [0x81, 0x8d, 0x8f, 0x90, 0x9d].includes(c)));
  if (fits && declared && !WESTERN.test(stated)) return stated;
  if (stated !== "utf-8" && decodeStrict(bytes, "utf-8") !== null) return "utf-8";
  for (const hint of new Set(hints.map(family))) {
    if (!PAIRS[hint] || decodeStrict(bytes, hint) === null) continue;
    const w = weigh(bytes, hint);
    if (w && w.n >= 2 && w.usual >= 0.7) return hint;
  }
  let high = 0;
  let letters = 0;
  for (const c of bytes) if (c > 127) high++, c >= 0xc0 && letters++;
  const winners = Object.keys(PAIRS).filter((label) => {
    // Words made only of 0xC0-0xFF bytes may just as well be Cyrillic or Greek.
    if ((label === "gbk" || label === "euc-kr" || label === "euc-jp") && letters / high > 0.95) return false;
    const w = weigh(bytes, label);
    return w && w.n >= 6 && w.marks >= 2 && w.usual >= 0.9 && w.mark >= NEEDED[label] && decodeStrict(bytes, label) !== null;
  });
  if (winners.length === 1) return winners[0];
  if (fits) return stated;
  // A few broken characters in a long text do not mean the whole label is wrong.
  if (stated !== "utf-8" || high > 200) {
    const lost = decode(bytes, stated).match(/\ufffd/g)?.length || 0;
    if (lost <= high * 0.02) return stated;
  }
  return hints.find((h) => h && h !== "utf-8" && decodeStrict(bytes, h) !== null) || "windows-1252";
}

/** Text of an HTML part: byte order mark, then the declared charset, then <meta>, then a guess. */
export function decodeHtml(bytes, declared) {
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) return { text: decode(bytes, "utf-8"), label: "utf-8" };
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return { text: decode(bytes, "utf-16le"), label: "utf-16le" };
  const head = decode(bytes.subarray(0, 4096), "windows-1252");
  const meta = charsetLabel(/<meta[^>]{0,300}?charset\s*=\s*["']?\s*([\w.:-]{2,40})/i.exec(head)?.[1]);
  const named = [declared, meta && !meta.startsWith("utf-16") ? meta : null].filter(Boolean);
  for (const label of named) {
    const text = decodeStrict(bytes, label);
    if (text !== null && !(WESTERN.test(label) && named.length > 1 && label === declared && !WESTERN.test(meta) && decodeStrict(bytes, meta) !== null)) return { text, label };
  }
  const label = chooseLabel(bytes.subarray(0, 262_144), named[0] || null, named);
  return { text: decode(bytes, label), label };
}

/** One line for display: no control characters, nothing that changes the reading direction. */
export const cleanLine = (s) =>
  String(s ?? "")
    .replace(/[\u202a-\u202e\u2066-\u2069\u200b\u200e\u200f\u2060\u061c\ufeff\ufff9-\ufffb]/g, "")
    .replace(/[\0-\x1f\x7f-\x9f\u2028\u2029]+/g, " ")
    .replace(/ {2,}/g, " ")
    .trim()
    .slice(0, 100_000);
