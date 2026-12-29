/** Writes .eml, .msg and winmail.dat files for the tests from one description of a mail. Everything in them is invented. */
import { writeCfb } from "../../firebase-hosting/public/kasom-mail/assets/parse/cfb.js";
import { Budget } from "../../firebase-hosting/public/kasom-mail/assets/parse/limits.js";

const bytes = (v) => (typeof v === "string" ? new TextEncoder().encode(v) : Uint8Array.from(v));
const roomy = () => new Budget(4e9, 4e9);
const u16 = (n) => [n & 255, (n >> 8) & 255];
const u32 = (n) => [...u16(n & 0xffff), ...u16(n >>> 16)];
const wide = (s) => new Uint8Array(Buffer.from(s, "utf16le"));
const join = (...parts) => new Uint8Array(Buffer.concat(parts.map((p) => Buffer.from(p))));
const time = (ms) => {
  const t = (BigInt(ms) + 11_644_473_600_000n) * 10_000n;
  return [...u32(Number(t & 0xffffffffn)), ...u32(Number(t >> 32n))];
};

/** mail: { subject, from: [name, address], to: [[name, address]], cc, date (ms), text, html, attachments: [{ name, bytes, cid, type }] } */
export function makeEml(mail, { extra = [] } = {}) {
  const b64 = (v) => Buffer.from(v).toString("base64").replace(/.{76}(?=.)/g, "$&\r\n");
  const word = (s) => (/^[ -~]*$/.test(s) ? s : `=?UTF-8?B?${Buffer.from(s).toString("base64")}?=`);
  const who = ([name, address]) => `${word(name)} <${address}>`;
  const lines = [`Subject: ${word(mail.subject || "")}`, "MIME-Version: 1.0", ...extra];
  if (mail.from) lines.push(`From: ${who(mail.from)}`);
  if (mail.to?.length) lines.push(`To: ${mail.to.map(who).join(", ")}`);
  if (mail.cc?.length) lines.push(`Cc: ${mail.cc.map(who).join(", ")}`);
  if (mail.date) lines.push(`Date: ${new Date(mail.date).toUTCString()}`);
  const part = (type, body, ...more) => [`Content-Type: ${type}`, "Content-Transfer-Encoding: base64", ...more, "", b64(body)].join("\r\n");
  const multi = (type, id, parts) => [`Content-Type: multipart/${type}; boundary="${id}"`, "", ...parts.map((x) => `--${id}\r\n${x}`), `--${id}--`, ""].join("\r\n");
  const bodies = [];
  if (mail.text !== undefined) bodies.push(part("text/plain; charset=utf-8", bytes(mail.text)));
  if (mail.html !== undefined) bodies.push(part("text/html; charset=utf-8", bytes(mail.html)));
  const files = (mail.attachments || []).map((a) =>
    part(a.type || "application/octet-stream", a.bytes, `Content-Disposition: ${a.cid ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(a.name)}`, ...(a.cid ? [`Content-ID: <${a.cid}>`] : []))
  );
  const body = bodies.length === 1 ? bodies[0] : multi("alternative", "alt", bodies);
  return bytes([...lines, files.length ? multi("mixed", "mix", [body, ...files]) : body].join("\r\n"));
}

/* Properties as [id, type, value]: 0x1f wide text, 0x1e bytes in a code page, 0x102 binary, 3 number, 0x40 time, 0x0b yes/no. */
function mailProps(mail) {
  const out = [[0x001a, 0x1f, mail.cls || "IPM.Note"]];
  const text = (id, v) => v !== undefined && out.push(typeof v === "string" ? [id, 0x1f, v] : [id, 0x1e, v]);
  text(0x0037, mail.subject);
  if (mail.from) text(0x0c1a, mail.from[0]), text(0x5d01, mail.from[1]);
  text(0x1000, mail.text);
  if (mail.html !== undefined) out.push([0x1013, 0x102, bytes(mail.html)], [0x3fde, 3, 65001]);
  if (mail.rtf) out.push([0x1009, 0x102, mail.rtf]);
  if (mail.date) out.push([0x0039, 0x40, mail.date]);
  if (mail.codepage) out.push([0x3ffd, 3, mail.codepage]);
  if (mail.locale) out.push([0x3ff1, 3, mail.locale]);
  return [...out, ...(mail.props || [])];
}
const peopleProps = (mail) => [...(mail.to || []).map((p) => [p, 1]), ...(mail.cc || []).map((p) => [p, 2])].map(([[name, address], kind]) => [[0x3001, 0x1f, name], [0x39fe, 0x1f, address], [0x0c15, 3, kind]]);
const fileProps = (a, i) => [
  ...(a.mail || a.bytes === undefined ? [] : [[0x3701, 0x102, bytes(a.bytes)]]),
  [0x3707, a.name8 ? 0x1e : 0x1f, a.name8 || a.name], [0x3705, 3, a.mail ? 5 : 1], [0x0e21, 3, i],
  ...(a.cid ? [[0x3712, 0x1f, a.cid]] : []), ...(a.type ? [[0x370e, 0x1f, a.type]] : []),
];

const hex = (n, w) => n.toString(16).toUpperCase().padStart(w, "0");
function storage(props, head) {
  const children = [];
  const fixed = [];
  for (const [id, type, value] of props) {
    const at = [...u16(type), ...u16(id), 6, 0, 0, 0];
    if (type === 0x1e || type === 0x1f || type === 0x102) {
      const data = type === 0x1f ? wide(value) : bytes(value);
      children.push({ name: `__substg1.0_${hex(id, 4)}${hex(type, 4)}`, data });
      fixed.push(...at, ...u32(data.length + (type === 0x1f ? 2 : type === 0x1e ? 1 : 0)), 0, 0, 0, 0);
    } else fixed.push(...at, ...(type === 0x40 ? time(value) : [...u32(value), 0, 0, 0, 0]));
  }
  children.push({ name: "__properties_version1.0", data: Uint8Array.from([...head, ...fixed]) });
  return children;
}
const counts = (mail) => [0, 0, 0, 0, 0, 0, 0, 0, ...u32((mail.to || []).length + (mail.cc || []).length), ...u32((mail.attachments || []).length), ...u32((mail.to || []).length + (mail.cc || []).length), ...u32((mail.attachments || []).length)];
function msgTree(mail, top) {
  const children = storage(mailProps(mail), top ? [...counts(mail), 0, 0, 0, 0, 0, 0, 0, 0] : counts(mail));
  if (top) children.push({ name: "__nameid_version1.0", children: ["00020102", "00030102", "00040102"].map((n) => ({ name: `__substg1.0_${n}`, data: new Uint8Array(0) })) });
  peopleProps(mail).forEach((p, i) => children.push({ name: `__recip_version1.0_#${hex(i, 8)}`, children: storage(p, Array(8).fill(0)) }));
  (mail.attachments || []).forEach((a, i) => {
    const kids = storage(fileProps(a, i), Array(8).fill(0));
    if (a.mail) kids.push({ name: "__substg1.0_3701000D", children: msgTree(a.mail, false) });
    children.push({ name: `__attach_version1.0_#${hex(i, 8)}`, children: kids });
  });
  return children;
}
export const makeCfb = (children) => writeCfb({ name: "Root Entry", children }, roomy());
export const makeMsg = (mail) => makeCfb(msgTree(mail, true));

const padded = (b) => join(b, new Uint8Array((4 - (b.length % 4)) % 4));
function tnefProps(props) {
  const parts = [u32(props.length)];
  for (const [id, type, value] of props) {
    parts.push(u16(type), u16(id));
    if (type === 0x1e || type === 0x1f || type === 0x102) {
      const data = type === 0x1f ? wide(`${value}\0`) : type === 0x1e ? join(bytes(value), [0]) : bytes(value);
      parts.push(u32(1), u32(data.length), padded(data));
    } else parts.push(type === 0x40 ? time(value) : u32(value));
  }
  return join(...parts);
}
export function tnefAttribute(level, id, type, data) {
  let sum = 0;
  for (const c of data) sum = (sum + c) & 0xffff;
  return join([level, ...u16(id), ...u16(type)], u32(data.length), data, u16(sum));
}
export const TNEF_START = [0x78, 0x9f, 0x3e, 0x22, 1, 0];
export function makeTnef(mail) {
  const parts = [TNEF_START, tnefAttribute(1, 0x9006, 8, u32(0x10000)), tnefAttribute(1, 0x9007, 6, [...u32(mail.codepage || 65001), 0, 0, 0, 0])];
  const people = peopleProps(mail);
  if (people.length) parts.push(tnefAttribute(1, 0x9004, 6, join(u32(people.length), ...people.map(tnefProps))));
  parts.push(tnefAttribute(1, 0x9003, 6, tnefProps(mailProps(mail))));
  (mail.attachments || []).forEach((a, i) => {
    parts.push(tnefAttribute(2, 0x9002, 6, new Uint8Array(14)));
    if (a.bytes !== undefined) parts.push(tnefAttribute(2, 0x800f, 6, bytes(a.bytes)));
    parts.push(tnefAttribute(2, 0x9005, 6, tnefProps(fileProps({ ...a, bytes: undefined }, i))));
  });
  return join(...parts);
}

export const MAKERS = { eml: ["mail.eml", makeEml], msg: ["mail.msg", makeMsg], tnef: ["winmail.dat", makeTnef] };
/** Eleven attachments, one of 6 MB; share(n) lets n of the others point at the same stored block, so a 6 MB file unpacks to (n + 1) × 6 MB. */
export function makeShared() {
  const b = makeMsg({ subject: "s", text: "t", attachments: Array.from({ length: 11 }, (_, i) => ({ name: `${i}.bin`, bytes: i ? [1, 2] : new Uint8Array(6_000_000).fill(65) })) });
  const dv = new DataView(b.buffer, b.byteOffset);
  const small = [];
  let start = 0;
  for (let o = (dv.getUint32(48, true) + 1) * 512; dv.getUint16(o + 64, true) > 0 && dv.getUint16(o + 64, true) <= 64; o += 128)
    if (Buffer.from(b.buffer, b.byteOffset + o, 40).toString("utf16le") === "__substg1.0_37010102") dv.getUint32(o + 120, true) > 100 ? (start = dv.getUint32(o + 116, true)) : small.push(o);
  return { bytes: b, share: (n) => small.slice(0, n).forEach((o) => (dv.setUint32(o + 116, start, true), dv.setUint32(o + 120, 6_000_000, true))) };
}
/** A real picture of one colour, without any library. */
export const GIF = Uint8Array.from(Buffer.from("R0lGODlhAQABAIAAAP8AAP///yH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==", "base64"));
