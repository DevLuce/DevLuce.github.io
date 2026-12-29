/* Kasom Mail — compressed RTF (LZFu) and the HTML or text kept inside RTF bodies. */
import { fail, LIMITS, u32 } from "./limits.js";
import { decode, pageLabel } from "./text.js";

const START = "{\\rtf1\\ansi\\mac\\deff0\\deftab720{\\fonttbl;}{\\f0\\fnil \\froman \\fswiss \\fmodern \\fscript \\fdecor MS Sans SerifSymbolArialTimes New RomanCourier{\\colortbl\\red0\\green0\\blue0\r\n\\par \\pard\\plain\\f0\\fs20\\b\\i\\u\\tab\\tx";

/** Unpacks compressed RTF. The first pass only measures; the stated size is ignored. */
export function unpackRtf(b, budget) {
  const kind = u32(b, 8);
  if (kind === 0x414c454d) return budget.copy(b, 16);
  if (kind !== 0x75465a4c) fail();
  const run = (literal, copy) => {
    let pos = START.length;
    for (let i = 16; i < b.length; ) {
      const flags = b[i++];
      for (let bit = 0; bit < 8 && i < b.length; bit++) {
        if (flags & (1 << bit)) {
          if (i + 1 >= b.length) return;
          const v = (b[i] << 8) | b[i + 1];
          i += 2;
          if (v >> 4 === (pos & 4095)) return;
          const n = (v & 15) + 2;
          copy(v >> 4, n);
          pos += n;
        } else {
          literal(b[i++]);
          pos++;
        }
      }
    }
  };
  let size = 0;
  run(() => size++, (_, n) => (size += n));
  budget.charge(size);
  const out = new Uint8Array(size);
  const ring = new Uint8Array(4096);
  for (let i = 0; i < START.length; i++) ring[i] = START.charCodeAt(i);
  let w = START.length;
  let n = 0;
  const put = (c) => {
    out[n++] = c;
    ring[w] = c;
    w = (w + 1) & 4095;
  };
  run(put, (from, len) => {
    for (let k = 0; k < len; k++) put(ring[(from + k) & 4095]);
  });
  return out;
}

const FONT_PAGES = { 128: 932, 129: 949, 134: 936, 136: 950, 161: 1253, 162: 1254, 163: 1258, 177: 1255, 178: 1256, 186: 1257, 204: 1251, 222: 874, 238: 1250 };
const SKIP = new Set("fonttbl colortbl stylesheet info pntext pntxta pntxtb pict object objdata header headerl headerr headerf footer footerl footerr footerf listtable listoverridetable rsidtbl themedata datastore latentstyles generator xmlnstbl filetbl revtbl".split(" "));
const SPECIAL = { lquote: "\u2018", rquote: "\u2019", ldblquote: "\u201c", rdblquote: "\u201d", bullet: "\u2022", endash: "\u2013", emdash: "\u2014", enspace: " ", emspace: " " };
const alpha = (c) => (c >= 97 && c <= 122) || (c >= 65 && c <= 90);

/** Returns { html } when the RTF wraps an HTML mail, otherwise { text }. */
export function readRtf(r) {
  const head = decode(r.subarray(0, 4000), "windows-1252");
  if (!head.trimStart().startsWith("{\\rtf")) fail();
  const html = /\\fromhtml/.test(head);
  const page = +(/\\ansicpg(\d{1,5})/.exec(head)?.[1] || 1252);
  const out = [];
  let pending = [];
  let state = { skip: false, tag: false, uc: 1, font: 0 };
  const stack = [];
  const fonts = new Map();
  let inFonts = 0; // depth of the font table, 0 outside
  let fontId = 0;
  let quiet = false; // inside \htmlrtf
  let drop = 0; // characters to ignore after \u

  const mute = () => state.skip || (quiet && !state.tag);
  const flush = () => {
    if (!pending.length) return;
    out.push(decode(Uint8Array.from(pending), pageLabel(fonts.get(state.font) ?? page) || "windows-1252"));
    pending = [];
  };
  let made = 0;
  const byte = (c) => {
    if (drop > 0) return void drop--;
    if (mute()) return;
    if (++made > 4 * LIMITS.html) fail("big");
    if (pending.length > 32_768 && c < 0x30) flush(); // never between the two bytes of one character
    pending.push(c);
  };
  const add = (s) => {
    flush();
    if (!mute()) out.push(s);
  };

  for (let i = 0; i < r.length; ) {
    const c = r[i];
    if (c === 123) {
      flush();
      if (stack.length > 2000) fail();
      stack.push(state);
      state = { ...state };
      i++;
    } else if (c === 125) {
      flush();
      if (inFonts > stack.length - 1) inFonts = 0;
      state = stack.pop() || state;
      drop = 0;
      i++;
      if (!stack.length) break;
    } else if (c !== 92) {
      if (c !== 13 && c !== 10) byte(c);
      i++;
    } else {
      const n = r[i + 1];
      if (n === undefined) break;
      if (n === 39) {
        const v = parseInt(String.fromCharCode(r[i + 2] || 48, r[i + 3] || 48), 16);
        byte(Number.isNaN(v) ? 63 : v);
        i += 4;
      } else if (n === 42) {
        flush();
        const name = String.fromCharCode(...r.subarray(i + 2, i + 12));
        if (html && name.startsWith("\\htmltag")) state.tag = true;
        else state.skip = true;
        i += 2;
      } else if (!alpha(n)) {
        if (n === 92 || n === 123 || n === 125) byte(n);
        else if (n === 126) add(html ? "&nbsp;" : "\u00a0");
        else if (n === 95) add("-");
        else if (n === 10 || n === 13) add("\n");
        i += 2;
      } else {
        let j = i + 1;
        while (alpha(r[j])) j++;
        const word = String.fromCharCode(...r.subarray(i + 1, Math.min(j, i + 40)));
        const from = j;
        if (r[j] === 45) j++;
        while (r[j] >= 48 && r[j] <= 57 && j - from < 12) j++;
        const arg = j > from ? parseInt(String.fromCharCode(...r.subarray(from, j)), 10) || 0 : null;
        if (r[j] === 32) j++;
        i = j;
        if (word === "htmlrtf") flush(), (quiet = html && arg !== 0);
        else if (word === "fonttbl") (inFonts = stack.length), (state.skip = true);
        else if (SKIP.has(word)) flush(), (state.skip = true);
        else if (word === "f") {
          flush();
          if (inFonts) fontId = arg ?? 0;
          else state.font = arg ?? 0;
        } else if (word === "fcharset") {
          if (inFonts && FONT_PAGES[arg] && fonts.size < 10_000) fonts.set(fontId, FONT_PAGES[arg]);
        } else if (word === "plain") flush(), (state.font = -1);
        else if (word === "uc") state.uc = Math.min(Math.max(arg ?? 1, 0), 8);
        else if (word === "u") {
          add(String.fromCharCode((arg ?? 63) & 0xffff));
          drop = state.uc;
        } else if (word === "bin") i += Math.max(0, arg ?? 0);
        else if (word === "par" || word === "line" || word === "row" || word === "sect" || word === "page") add(html ? "\r\n" : "\n");
        else if (word === "tab" || word === "cell") add("\t");
        else if (SPECIAL[word]) add(SPECIAL[word]);
      }
    }
  }
  flush();
  const all = out.join("");
  return html ? { html: all } : { text: all };
}
