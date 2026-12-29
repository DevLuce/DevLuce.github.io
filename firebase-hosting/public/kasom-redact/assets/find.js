/* Kasom Redact — suggests email addresses and phone numbers. Suggestions only: nothing is covered until the visitor ticks it. */

/** Sorts placed characters into visual lines, whatever order the PDF drew them in. */
export function toLines(chars) {
  const rows = [];
  for (const c of chars) {
    const len = Math.hypot(c.to[0] - c.from[0], c.to[1] - c.from[1]) || 1;
    const dir = [(c.to[0] - c.from[0]) / len, (c.to[1] - c.from[1]) / len];
    const along = c.from[0] * dir[0] + c.from[1] * dir[1];
    const across = c.from[1] * dir[0] - c.from[0] * dir[1];
    const row = rows.findLast((r) => r.dir[0] * dir[0] + r.dir[1] * dir[1] > 0.999 && Math.abs(r.across - across) < 0.35 * Math.max(r.em, c.em));
    const item = { text: c.text, box: c.box, em: c.em, along, end: along + len };
    if (row) row.items.push(item);
    else rows.push({ dir, across, em: c.em, items: [item] });
  }
  return rows.map(({ items }) => {
    const line = [];
    let prev = null;
    for (const c of items.sort((a, b) => a.along - b.along)) {
      if (!c.text.trim()) continue;
      if (prev) {
        // The same letter drawn twice in almost the same place is a common way to fake bold type.
        if (prev.text === c.text && c.along - prev.along < 0.3 * (prev.end - prev.along)) continue;
        const gap = c.along - prev.end;
        if (gap > 0.15 * c.em) line.push({ text: gap > 2.5 * c.em ? "   " : " ", box: null });
      }
      line.push(c);
      prev = c;
    }
    return line;
  });
}

const DASH = /[\u2010-\u2015\u2212\u30fc\uff0d\u00ad]/g;
const EMAIL = /[a-z0-9\u00c0-\u024f._%+'-]{1,64} ?@ ?[a-z0-9\u00c0-\u024f-]{1,63}(?: ?\. ?[a-z0-9\u00c0-\u024f-]{1,63}){0,6}\.[a-z\u00c0-\u024f]{2,24}/gi;
// Text read from a picture often has another round shape where the @ was: "marioGexample.com".
const READ_EMAIL = /(?<![\w@.-])[a-z0-9._%+-]{2,64}(?:[GQ©®€&]|\(?[QG]\)?|\(a\)|\(@\))[a-z0-9-]{2,63}(?:\.[a-z0-9-]{1,63}){0,6}\.[a-z]{2,24}(?![\w@])/g;
const NUMBER = /(?<![\p{L}\p{N}.,-])(?:\+ ?|\()?\d(?:[ ().\-/·]{0,2}\d){6,40}(?!\d)/gu;
const LABEL = /(?:tel|phone|mobile|cell|call|fax|telf|tel[eé]fono|m[oó]vil|telefon|mobil|handy|전화|휴대폰|휴대전화|연락처|팩스|電話|携帯|ファックス|手機|行動|傳真|聯絡)[^\d\n]{0,14}$/i;

export function isPhone(raw, before = "") {
  const d = raw.replace(/\D/g, "");
  const groups = raw.split(/\D+/).filter(Boolean).map((g) => g.length).join("-");
  if (d.length < 7 || d.length > 15) return false;
  if (/^(?:19|20)\d\d[-./ ]{1,2}\d{1,2}[-./ ]{1,2}\d{1,2}$|^\d{1,2}[-./ ]{1,2}\d{1,2}[-./ ]{1,2}(?:19|20)\d\d$/.test(raw.trim())) return false;
  if (LABEL.test(before)) return true;
  if (raw.startsWith("+") || d.startsWith("00")) return d.length >= 8;
  if (d.startsWith("0")) return d.length >= 9 && d.length <= 13;
  if (/^1[568]\d\d-\d{4}$/.test(raw)) return true;
  if (groups === "3-4" && raw.includes("-")) return true;
  if (/^(?:1-)?3-3-4$/.test(groups) && /^1?[2-9]\d\d[2-9]/.test(d)) return true;
  if (/^[6-9]\d{8}$/.test(d)) return /^[67]\d{8}$/.test(raw) || ["3-3-3", "3-2-2-2", "2-3-2-2", "2-3-4"].includes(groups);
  return false;
}

/** lines: arrays of { text, box }. A space between words has no box. `read`: the text comes from a picture.
 *  Returns { kind, text, box }. */
export function findPrivate(lines, read = false) {
  const out = [];
  for (const line of lines) {
    let text = "";
    const owner = [];
    line.forEach((c, i) => {
      const t = c.text.normalize("NFKC").replace(DASH, "-");
      for (let k = 0; k < t.length; k++) owner.push(i);
      text += t;
    });
    const add = (kind, from, value) => {
      const parts = line.slice(owner[from], owner[from + value.length - 1] + 1).filter((c) => c.box);
      if (!parts.length) return;
      const box = [
        Math.min(...parts.map((c) => c.box[0])),
        Math.min(...parts.map((c) => c.box[1])),
        Math.max(...parts.map((c) => c.box[2])),
        Math.max(...parts.map((c) => c.box[3])),
      ];
      const pad = 0.1 * Math.max(...parts.map((c) => c.em || Math.min(c.box[3] - c.box[1], 60)));
      out.push({ kind, text: value.replace(/ {2,}/g, " "), box: [box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad] });
    };
    for (const m of text.matchAll(EMAIL)) add("email", m.index, m[0]);
    let rest = text.replace(EMAIL, (m) => "x".repeat(m.length));
    if (read) {
      for (const m of rest.matchAll(READ_EMAIL)) add("email", m.index, m[0]);
      rest = rest.replace(READ_EMAIL, (m) => "x".repeat(m.length));
    }
    for (const m of rest.matchAll(NUMBER)) {
      // "02-000-0000/010-0000-0000" is two numbers, "030/2312500" is one.
      const cut = m[0].split("/");
      const parts = cut.length > 1 && cut.every((p) => p.replace(/\D/g, "").length >= 7) ? cut : [m[0]];
      let at = m.index;
      for (const p of parts) {
        if (isPhone(p, rest.slice(0, at))) add("phone", at, p);
        at += p.length + 1;
      }
    }
  }
  return out;
}
