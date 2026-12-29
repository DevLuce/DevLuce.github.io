/* Kasom Mail — what .msg and winmail.dat have in common: MAPI properties become a subject, people, a date and a body. */
import { fail, MailError, u32 } from "./limits.js";
import { unpackRtf, readRtf } from "./rtf.js";
import { chooseLabel, cleanLine, decode, decodeHtml, decodeStrict, localeLabel, pageLabel, utf16 } from "./text.js";

const T = { SHORT_TEXT: 0x1e, TEXT: 0x1f, BINARY: 0x102 };
const trimZero = (b) => {
  let n = b.length;
  while (n && b[n - 1] === 0) n--;
  return b.subarray(0, n);
};
export const fileTime = (low, high) => {
  const ms = (high * 4294967296 + low) / 10_000 - 11_644_473_600_000;
  return ms > -2_208_988_800_000 && ms < 32_503_680_000_000 ? Math.round(ms) : null;
};

/** props: Map of property number to { type, bytes } (text and binary) or { type, value } (numbers). */
export class Item {
  constructor(props) {
    this.props = props;
    this.label = null;
  }
  number(id) {
    return this.props.get(id)?.value ?? null;
  }
  raw(id) {
    return this.props.get(id)?.bytes ?? null;
  }
  text(id) {
    const p = this.props.get(id);
    if (!p?.bytes) return "";
    if (p.type === T.TEXT) return utf16(p.bytes);
    const b = trimZero(p.bytes);
    return (this.label && decodeStrict(b, this.label)) ?? decode(b, this.label || "windows-1252");
  }
  line(...ids) {
    for (const id of ids) {
      const s = cleanLine(this.text(id));
      if (s) return s;
    }
    return "";
  }
}

/** Decides once, for all 8-bit text of the message, which encoding it is in. */
export function settleLabel(item, others = []) {
  const hints = [];
  const html = item.raw(0x1013);
  const body = item.number(0x3fde);
  const locale = item.number(0x3ff1);
  if (body && pageLabel(body)) hints.push(pageLabel(body));
  if (html && item.props.get(0x1013).type === T.BINARY) hints.push(decodeHtml(html, body ? pageLabel(body) : null).label);
  if (locale && localeLabel(locale)) hints.push(localeLabel(locale));
  const declared = pageLabel(item.number(0x3ffd) || 0) || (item.fallbackPage ? pageLabel(item.fallbackPage) : null) || (locale ? localeLabel(locale) : null) || (body ? pageLabel(body) : null);
  const sample = [];
  for (const it of [item, ...others])
    for (const { type, bytes } of it.props.values()) if (type === T.SHORT_TEXT && bytes && sample.length < 65_536) sample.push(...trimZero(bytes).subarray(0, 16_384), 32);
  const label = chooseLabel(Uint8Array.from(sample), declared, hints.filter((h) => h && h !== "utf-8"));
  for (const it of [item, ...others]) it.label = label;
  item.guessed = !!declared && label !== declared && sample.some((c) => c > 127);
}

const person = (name, address) => {
  const mail = /@/.test(address) && !/^(?:EX:)?\/o=/i.test(address) ? address : "";
  if (!name || name === mail || name === `'${mail}'`) return mail || name || (/^(?:EX:)?\/o=/i.test(address) ? "" : address);
  return mail ? `${name} <${mail}>` : name;
};
export const personOf = (item, names, addresses) => person(item.line(...names), addresses.map((id) => item.line(id)).find((a) => /@/.test(a)) || item.line(...addresses));

/** Header fields and body shared by both formats. */
export function describe(item, recipients, budget) {
  const list = (kind) =>
    recipients
      .filter((r) => ((r.number(0x0c15) ?? 1) & 15) === kind)
      .map((r) => personOf(r, [0x3001, 0x5ff6], [0x39fe, 0x403e, 0x3003]))
      .filter(Boolean)
      .join("; ");
  const known = recipients.length > 0;
  const mail = {
    subject: item.line(0x0037) || [item.line(0x003d), item.line(0x0e1d)].filter(Boolean).join(" "),
    from: personOf(item, [0x0042, 0x0c1a], [0x5d02, 0x5d01, 0x0065, 0x0c1f]),
    to: (known && list(1)) || item.line(0x0e04),
    cc: (known && list(2)) || item.line(0x0e03),
    date: item.number(0x0039) ?? item.number(0x0e06),
    dateText: "", text: null, html: null, attachments: [], signed: false, guessed: !!item.guessed,
  };
  const cls = item.line(0x001a);
  mail.special = /^IPM\.(?:Appointment|Schedule)|Microsoft Schedule/i.test(cls) ? "calendar" : /^IPM\.(?:Contact|DistList)/i.test(cls) ? "contact" : /^IPM\.(?:Task|StickyNote|Activity)/i.test(cls) ? "item" : null;

  const html = item.props.get(0x1013);
  if (html?.bytes?.length) mail.html = html.type === T.BINARY ? decodeHtml(html.bytes, pageLabel(item.number(0x3fde) || 0)).text : item.text(0x1013);
  const text = item.text(0x1000).replace(/\r\n?/g, "\n");
  if (text.trim()) mail.text = text;
  const packed = item.raw(0x1009);
  if (packed?.length > 16 && mail.html === null) {
    try {
      const body = readRtf(unpackRtf(packed, budget));
      if (body.html?.trim()) mail.html = body.html;
      else if (mail.text === null && body.text?.trim()) mail.text = body.text.replace(/^\n+|\n+$/g, "");
    } catch (e) {
      // A broken RTF copy does not matter while there is another body.
      if (!(e instanceof MailError) || e.code !== "parse" || mail.text === null) throw e;
    }
  }
  return mail;
}

export const count32 = (b, o, most) => {
  const n = u32(b, o);
  return n > most ? fail() : n;
};
