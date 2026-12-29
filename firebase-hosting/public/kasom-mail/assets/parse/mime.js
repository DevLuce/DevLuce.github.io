/* Kasom Mail — .eml reader (MIME). Works on bytes, copies only what is shown or saved, and never recurses without a limit. */
import { fail, LIMITS } from "./limits.js";
import { openCms } from "./smime.js";
import { charsetLabel, chooseLabel, cleanLine, decode, decodeHtml, decodeStrict, isAscii } from "./text.js";

const WANTED = new Set("from to cc subject date content-type content-transfer-encoding content-disposition content-id content-location mime-version received message-id return-path".split(" "));
const HEADER_MAX = 200_000;
const latin = (bytes) => decode(bytes, "windows-1252");
const EMPTY = new Uint8Array(0);

/** Reads the header block that starts at `at`. Any number of lines; only the wanted fields are kept, first one wins. */
function headers(b, at, end) {
  const map = new Map();
  let name = null;
  let from = 0;
  let to = 0;
  let count = 0;
  let odd = 0;
  const keep = () => {
    if (name && WANTED.has(name) && !map.has(name)) map.set(name, b.subarray(from, Math.min(to, from + HEADER_MAX)));
    name = null;
  };
  let p = at;
  while (p < end) {
    let nl = b.indexOf(10, p);
    if (nl < 0 || nl >= end) nl = end;
    const stop = nl > p && b[nl - 1] === 13 ? nl - 1 : nl;
    if (stop === p) {
      p = Math.min(nl + 1, end);
      break;
    }
    if ((b[p] === 32 || b[p] === 9) && (name || count)) to = stop;
    else if (p === at && latin(b.subarray(p, p + 5)) === "From ") {
      // First line of a mail taken from an mbox file.
    } else {
      keep();
      const colon = b.subarray(p, Math.min(stop, p + 200)).indexOf(58);
      const label = colon > 0 ? latin(b.subarray(p, p + colon)).trimEnd().toLowerCase() : "";
      if (/^[!-9;-~]+$/.test(label)) {
        name = label;
        from = p + colon + 1;
        to = stop;
        count++;
      } else {
        odd++;
        if (!count) return { map, body: at, count, odd }; // no header block at all
      }
    }
    p = nl + 1;
  }
  keep();
  return { map, body: Math.min(p, end), count, odd };
}

/* ---------- Header values ---------- */

const fromBase64 = (s) => {
  try {
    return Uint8Array.from(atob(s.replace(/[^A-Za-z0-9+/]/g, "").replace(/^((?:.{4})*).$/, "$1")), (c) => c.charCodeAt(0));
  } catch {
    return EMPTY;
  }
};
const fromQ = (s) => Uint8Array.from(s.replace(/_/g, " ").replace(/=([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))), (c) => c.charCodeAt(0) & 255);

function decodeWords(s, hints) {
  // Pieces next to each other are joined as bytes first: one character may be split over two of them.
  const out = [];
  let run = null;
  const flush = () => {
    if (!run) return;
    const bytes = Uint8Array.from(run.parts.flatMap((p) => [...p]));
    const label = charsetLabel(run.charset);
    const text = label && decodeStrict(bytes, label);
    out.push(text ?? decode(bytes, chooseLabel(bytes, label, hints)));
    run = null;
  };
  let last = 0;
  for (const m of s.matchAll(/=\?([\w.:-]{1,60})(?:\*[\w-]{0,40})?\?([bq])\?([^?\s]{0,8000}|[^?]{0,1000})\?=/gi)) {
    const gap = s.slice(last, m.index);
    if (gap.trim() || !run) flush(), out.push(gap);
    if (run && run.charset !== m[1].toLowerCase()) flush();
    run ??= { charset: m[1].toLowerCase(), parts: [] };
    run.parts.push(/b/i.test(m[2]) ? fromBase64(m[3]) : fromQ(m[3]));
    last = m.index + m[0].length;
  }
  flush();
  out.push(s.slice(last));
  return out.join("");
}
/** Header bytes to readable text. `label` is the encoding picked for raw 8-bit headers of this mail. */
function headerText(bytes, ctx) {
  if (!bytes) return "";
  const raw = isAscii(bytes) ? latin(bytes) : decode(bytes, decodeStrict(bytes, "utf-8") !== null ? "utf-8" : ctx.label);
  return cleanLine(decodeWords(raw.replace(/\r?\n(?=[ \t])/g, ""), ctx.hints));
}

/** "type; a=b; c*0=d" to { value, params }. Parameters may be split and encoded (RFC 2231). */
function parameters(bytes, ctx) {
  const text = bytes ? (isAscii(bytes) ? latin(bytes) : decode(bytes, decodeStrict(bytes, "utf-8") !== null ? "utf-8" : ctx.label)).replace(/[\r\n]+/g, " ") : "";
  const value = /^[^;]*/.exec(text)[0].trim().toLowerCase();
  const raw = Object.create(null);
  let n = 0;
  for (const m of text.slice(value.length).matchAll(/;\s*([^\s=;]{1,60})\s*=\s*(?:"((?:[^"\\]|\\.)*)"?|([^;]*))/g)) {
    if (++n > 500) break;
    const key = m[1].toLowerCase();
    if (!(key in raw)) raw[key] = m[2] !== undefined ? m[2].replace(/\\(.)/g, "$1") : m[3].trim();
  }
  const params = Object.create(null);
  const split = Object.create(null);
  for (const [key, v] of Object.entries(raw)) {
    const m = /^([^*]+)(?:\*(\d{1,3}))?(\*)?$/.exec(key);
    if (!m) continue;
    if (m[2] === undefined && !m[3]) params[m[1]] = decodeWords(v, ctx.hints);
    else (split[m[1]] ||= []).push({ i: +(m[2] || 0), v, coded: !!m[3] });
  }
  for (const [key, list] of Object.entries(split)) {
    list.sort((a, b) => a.i - b.i);
    let charset = null;
    const bytesOut = [];
    list.forEach((p, i) => {
      let v = p.v;
      if (p.coded && i === 0) {
        const m = /^([^']*)'[^']*'(.*)$/s.exec(v);
        if (m) [charset, v] = [m[1], m[2]];
      }
      const plain = p.coded ? v.replace(/%([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))) : v;
      if ([...plain].some((c) => c.charCodeAt(0) > 255)) bytesOut.push(...new TextEncoder().encode(plain));
      else for (const c of plain) bytesOut.push(c.charCodeAt(0));
    });
    const b = Uint8Array.from(bytesOut);
    const label = charsetLabel(charset);
    params[key] = (label && decodeStrict(b, label)) ?? decode(b, chooseLabel(b, label || "utf-8", ctx.hints));
  }
  return { value, params };
}

/* ---------- Bodies ---------- */

const B64 = new Int8Array(256).fill(-1);
[..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"].forEach((c, i) => (B64[c.charCodeAt(0)] = i));
B64[45] = 62;
B64[95] = 63;

function unwrap(b, coding, budget) {
  if (coding === "base64") {
    let digits = 0;
    for (let i = 0; i < b.length; i++) if (B64[b[i]] >= 0) digits++;
    const size = Math.floor((digits * 3) / 4);
    budget.charge(size);
    const out = new Uint8Array(size);
    let n = 0;
    let bits = 0;
    let have = 0;
    for (let i = 0; i < b.length; i++) {
      const c = b[i];
      if (c === 61) {
        have = bits = 0; // padding ends a block; some mailers glue several blocks together
        continue;
      }
      const v = B64[c];
      if (v < 0) continue;
      bits = (bits << 6) | v;
      if (++have === 4) {
        out[n++] = bits >> 16;
        out[n++] = bits >> 8;
        out[n++] = bits;
        have = bits = 0;
      } else if (b[i + 1] === 61 || i + 1 >= b.length) {
        if (have === 2) out[n++] = bits >> 4;
        else if (have === 3) (out[n++] = bits >> 10), (out[n++] = bits >> 2);
      }
    }
    if (have === 2 && b[b.length - 1] !== 61 && n < size) out[n++] = bits >> 4;
    else if (have === 3 && n + 1 < size) (out[n++] = bits >> 10), (out[n++] = bits >> 2);
    return out.subarray(0, n);
  }
  if (coding === "quoted-printable") {
    budget.charge(b.length);
    const out = new Uint8Array(b.length);
    const hex = (c) => (c >= 48 && c <= 57 ? c - 48 : c >= 65 && c <= 70 ? c - 55 : c >= 97 && c <= 102 ? c - 87 : -1);
    let n = 0;
    for (let i = 0; i < b.length; i++) {
      if (b[i] !== 61) {
        out[n++] = b[i];
        continue;
      }
      const [x, y] = [hex(b[i + 1]), hex(b[i + 2])];
      if (x >= 0 && y >= 0) (out[n++] = x * 16 + y), (i += 2);
      else {
        let j = i + 1;
        while (b[j] === 32 || b[j] === 9) j++;
        if (b[j] === 13 && b[j + 1] === 10) i = j + 1;
        else if (b[j] === 10) i = j;
        else if (j >= b.length) break;
        else out[n++] = 61;
      }
    }
    return out.subarray(0, n);
  }
  return budget.copy(b);
}

/** Ranges between "--boundary" lines. An unfinished last part is kept. */
function split(b, start, end, boundary) {
  const mark = new TextEncoder().encode(`--${boundary}`);
  const out = [];
  let from = -1;
  for (let p = start; p < end; ) {
    let nl = b.indexOf(10, p);
    if (nl < 0 || nl > end) nl = end;
    if (b[p] === 45 && b[p + 1] === 45 && mark.every((v, i) => b[p + i] === v)) {
      const tail = latin(b.subarray(p + mark.length, Math.min(nl, p + mark.length + 80)));
      if (/^(?:--)?\s*$/.test(tail) || tail.startsWith("--")) {
        if (from >= 0) {
          let stop = p;
          if (b[stop - 1] === 10) stop--;
          if (b[stop - 1] === 13) stop--;
          out.push([from, Math.max(from, stop)]);
          if (out.length > LIMITS.parts) fail("big");
        }
        from = nl + 1;
        if (tail.startsWith("--")) return out;
      }
    }
    p = nl + 1;
  }
  if (from >= 0 && from < end) out.push([from, end]);
  return out;
}

/** Joins lines that end in a space (RFC 3676). Pieces are only appended, so a million lines stay quick. */
function flowed(text, delsp) {
  const out = [];
  let line = ""; // without its last piece
  let piece = null;
  let quoted = false;
  for (const raw of text.split(/\r?\n/)) {
    const clean = raw.startsWith(" ") ? raw.slice(1) : raw;
    const soft = piece !== null && piece.endsWith(" ") && !(line === "" && piece === "-- ") && !quoted && !raw.startsWith(">");
    if (soft) line += delsp ? piece.slice(0, -1) : piece;
    else {
      if (piece !== null) out.push(line + piece);
      line = "";
      quoted = raw.startsWith(">");
    }
    piece = clean;
  }
  out.push(line + piece);
  return out.join("\n");
}
const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const textToHtml = (s) => `<div style="white-space:pre-wrap">${escapeHtml(s)}</div>`;

const ENCRYPTED_NAME = /(?:^|\.)rpmsg$/i;

export function parseMime(b, budget, { depth = 0 } = {}) {
  const mail = { subject: "", from: "", to: "", cc: "", date: null, dateText: "", text: null, html: null, attachments: [], signed: false };
  const top = headers(b, 0, b.length);
  if (!["from", "to", "subject", "date", "content-type", "mime-version", "received", "message-id", "return-path"].some((k) => top.map.has(k))) fail();
  let parts = 0;

  // One decision for all raw 8-bit headers of the mail, helped by the charset of its first text part.
  const early = latin(b.subarray(0, 200_000));
  const hints = [...early.matchAll(/charset\s*=\s*["']?([\w.:-]{2,40})/gi)].slice(0, 20).map((m) => charsetLabel(m[1])).filter((l) => l && l !== "utf-8" && l !== "windows-1252");
  const raw = ["subject", "from", "to", "cc"].flatMap((k) => [...(top.map.get(k)?.subarray(0, 16_384) || []), 32]);
  const ctx = { hints, label: chooseLabel(Uint8Array.from(raw), "utf-8", hints) };

  const attach = (bytes, name, extra) => {
    if (mail.attachments.length >= LIMITS.attachments) fail("big");
    mail.attachments.push({ name, bytes, cid: "", type: "", ...extra });
  };

  const walk = (start, end, h, level, parent) => {
    if (++parts > LIMITS.parts) fail("big");
    const type = parameters(h.map.get("content-type"), ctx);
    const shown = parameters(h.map.get("content-disposition"), ctx);
    const kind = type.value || (parent === "multipart/digest" ? "message/rfc822" : "text/plain");
    const coding = latin(h.map.get("content-transfer-encoding") || EMPTY).replace(/\(.*?\)/g, "").trim().toLowerCase();
    const name = shown.params.filename || type.params.name || "";
    const cid = headerText(h.map.get("content-id"), ctx).replace(/^<|>$/g, "");
    const place = headerText(h.map.get("content-location"), ctx);
    const none = { html: null, text: null };

    if (ENCRYPTED_NAME.test(name) || kind === "application/x-microsoft-rpmsg-message") fail("encrypted");
    if (kind.startsWith("multipart/") && type.params.boundary) {
      if (kind === "multipart/encrypted") fail("encrypted");
      if (level >= LIMITS.depth) {
        attach(budget.copy(b, start, end), name || "part.eml", {});
        return none;
      }
      if (kind === "multipart/signed") mail.signed = true;
      const found = split(b, start, end, type.params.boundary).map(([s, e]) => {
        const sub = headers(b, s, e);
        return walk(sub.body, e, sub, level + 1, kind);
      });
      if (kind === "multipart/alternative") {
        return { html: found.findLast((r) => r.html !== null)?.html ?? null, text: found.find((r) => r.text !== null)?.text ?? null };
      }
      const bodies = found.filter((r) => r.html !== null || r.text !== null);
      if (!bodies.length) return none;
      if (bodies.length === 1) return bodies[0];
      const rich = bodies.some((r) => r.html !== null);
      const plain = bodies.every((r) => r.text !== null);
      return { html: rich ? bodies.map((r) => r.html ?? textToHtml(r.text)).join("\n") : null, text: plain ? bodies.map((r) => r.text).join("\n") : null };
    }

    const bytes = () => unwrap(b.subarray(start, end), coding, budget);
    if (/^application\/(?:x-)?pkcs7-mime$/.test(kind) && level === 0) {
      const data = bytes();
      const cms = openCms(data, budget);
      if (cms.kind !== "signed" || !cms.content || depth > 2) fail(cms.kind === "encrypted" ? "encrypted" : "parse");
      return inner(cms.content);
    }
    const body = (kind === "text/plain" || kind === "text/html") && shown.value !== "attachment" && (!name || shown.value === "inline" || !shown.value) && !(name && kind === "text/plain" && parent && !/^multipart\/(?:alternative|related)$/.test(parent) && shown.value !== "inline");
    if (body) {
      const data = bytes();
      const label = charsetLabel(type.params.charset);
      if (kind === "text/html") return { html: decodeHtml(data, label).text, text: null };
      const text = (label && decodeStrict(data, label)) ?? decode(data, chooseLabel(data.subarray(0, 262_144), label || "utf-8", hints));
      return { html: null, text: /flowed/i.test(type.params.format || "") ? flowed(text, /yes/i.test(type.params.delsp || "")) : text.replace(/\r\n?/g, "\n") };
    }
    const fallback = { "message/rfc822": "message.eml", "text/calendar": "invite.ics", "application/ms-tnef": "winmail.dat", "text/html": "part.html", "text/plain": "part.txt", "application/pdf": "attachment.pdf" }[kind] || `attachment${/^image\/(png|jpeg|gif|webp)$/.test(kind) ? `.${kind.slice(6).replace("jpeg", "jpg")}` : ""}`;
    const file = /([^/\\?#]+\.[a-z0-9]{1,8})(?:[?#].*)?$/i.exec(place)?.[1];
    attach(bytes(), name || file || fallback, { cid, place, type: kind });
    return none;
  };

  /** A whole MIME entity found inside signed data: its body and attachments become those of this mail. */
  const inner = (data) => {
    const sub = parseMime(data, budget, { depth: depth + 1 });
    mail.signed = true;
    for (const a of sub.attachments) attach(a.bytes, a.name, a);
    return { html: sub.html, text: sub.text };
  };

  Object.assign(mail, walk(top.body, b.length, top, 0, ""));
  for (const k of ["subject", "from", "to", "cc"]) mail[k] = headerText(top.map.get(k), ctx);
  mail.dateText = headerText(top.map.get("date"), ctx).slice(0, 200);
  const ms = Date.parse(mail.dateText.replace(/\([^()]*\)/g, " ").trim());
  mail.date = Number.isNaN(ms) ? null : ms;
  return mail;
}

/** Does this look like a mail? Used before anything else is read. */
export function looksLikeMail(b) {
  const h = headers(b, 0, Math.min(b.length, 1_000_000));
  return h.count >= 2 && h.odd <= h.count && ["from", "to", "subject", "date", "mime-version", "received", "message-id", "return-path"].some((k) => h.map.has(k));
}
