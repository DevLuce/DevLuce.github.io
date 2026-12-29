/* Kasom Mail — winmail.dat reader (TNEF). Every length is compared with the bytes that are really left. */
import { fail, LIMITS, u16, u32, view } from "./limits.js";
import { count32, describe, fileTime, Item, settleLabel } from "./mapi.js";

export const isTnef = (b) => b.length >= 6 && u32(b, 0) === 0x223e9f78;
const pad = (n) => (n + 3) & ~3;

/** Property list at `at`. Returns { props, end }. */
function properties(b, at, budget) {
  const props = new Map();
  let o = at + 4;
  const total = count32(b, at, b.length / 4);
  for (let i = 0; i < total; i++) {
    budget.step();
    const [type, id] = [u16(b, o), u16(b, o + 2)];
    o += 4;
    if (id >= 0x8000) {
      o += 16;
      const kind = u32(b, o);
      o += 4 + (kind === 0 ? 4 : 4 + pad(u32(b, o + 4)));
    }
    const base = type & 0x0fff;
    const long = base === 0x1e || base === 0x1f || base === 0x102 || base === 0x0d;
    let n = 1;
    if (type & 0x1000 || long) {
      n = count32(b, o, b.length / 4);
      o += 4;
    }
    for (let k = 0; k < n; k++) {
      budget.step();
      if (long) {
        const size = u32(b, o);
        const bytes = view(b, o + 4, size);
        o += 4 + pad(size);
        if (k === 0) props.set(id, { type: base, bytes });
      } else if (base === 0x02 || base === 0x03 || base === 0x04 || base === 0x0a || base === 0x0b) {
        const value = u32(b, o);
        o += 4;
        if (k === 0) props.set(id, { type: base, value: base === 0x03 ? value : value & 0xffff });
      } else if (base === 0x05 || base === 0x06 || base === 0x07 || base === 0x14 || base === 0x40) {
        const value = base === 0x40 ? fileTime(u32(b, o), u32(b, o + 4)) : null;
        view(b, o, 8);
        o += 8;
        if (k === 0) props.set(id, { type: base, value });
      } else if (base === 0x48) {
        view(b, o, 16);
        o += 16;
      } else if (base !== 0x01) fail();
    }
  }
  if (o > b.length + 3) fail();
  return { props, end: o };
}

export function parseTnef(b, budget) {
  if (!isTnef(b)) fail();
  let main = new Map();
  let page = 0;
  let people = [];
  const early = new Map(); // older attributes, used when the property list has no value
  const files = [];
  let damaged = false;
  for (let o = 6; o < b.length; ) {
    budget.step();
    if (b.length - o < 11) {
      if (b.subarray(o).some((c) => c && c !== 13 && c !== 10 && c !== 32)) fail();
      break;
    }
    const level = b[o];
    const id = u32(b, o + 1) & 0xffff;
    const data = view(b, o + 9, u32(b, o + 5));
    let sum = 0;
    for (let i = 0; i < data.length; i++) sum = (sum + data[i]) & 0xffff;
    if (u16(b, o + 9 + data.length) !== sum) damaged = true;
    o += 11 + data.length;
    if (level !== 1 && level !== 2) fail();
    if (level === 2 && id !== 0x9002 && !files.length) files.push({ props: new Map() });
    const file = files.at(-1);
    if (id === 0x9007) page = data.length >= 4 ? u32(data, 0) : 0;
    else if (id === 0x8004) early.set(0x0037, { type: 0x1e, bytes: data });
    else if (id === 0x800c) early.set(0x1000, { type: 0x1e, bytes: data });
    else if (id === 0x8008) early.set(0x001a, { type: 0x1e, bytes: data });
    else if (id === 0x8005 && data.length >= 12) early.set(0x0039, { type: 0x40, value: Date.UTC(u16(data, 0), u16(data, 2) - 1, u16(data, 4), u16(data, 6), u16(data, 8), u16(data, 10)) });
    else if (id === 0x8000 && data.length >= 16) {
      // Sender: name and address behind an 8-byte header, both ending in zero.
      const [nameSize, mailSize] = [u16(data, 4), u16(data, 6)];
      if (8 + nameSize + mailSize <= data.length) {
        early.set(0x0c1a, { type: 0x1e, bytes: data.subarray(8, 8 + nameSize) });
        const address = data.subarray(8 + nameSize, 8 + nameSize + mailSize);
        early.set(0x0c1f, { type: 0x1e, bytes: address.subarray(address.indexOf(58) + 1) });
      }
    } else if (id === 0x9003) main = properties(data, 0, budget).props;
    else if (id === 0x9004) {
      const rows = count32(data, 0, Math.min(data.length / 4, 100_000));
      people = [];
      for (let i = 0, p = 4; i < rows; i++) {
        const row = properties(data, p, budget);
        people.push(new Item(row.props));
        p = row.end;
      }
    } else if (id === 0x9002) {
      if (files.length >= LIMITS.attachments) fail("big");
      files.push({ props: new Map() });
    } else if (id === 0x800f && file) file.data = data;
    else if (id === 0x8010 && file) file.title = data;
    else if (id === 0x9005 && file) file.props = properties(data, 0, budget).props;
  }
  for (const [id, p] of early) if (!main.has(id) || (main.get(id).bytes && !main.get(id).bytes.length)) main.set(id, p);
  if (!main.size && !files.length) fail();

  const item = new Item(main);
  item.fallbackPage = page;
  const parts = files.map((f) => {
    if (f.title && !f.props.has(0x3704)) f.props.set(0x3704, { type: 0x1e, bytes: f.title });
    return new Item(f.props);
  });
  settleLabel(item, [...people, ...parts]);
  const mail = describe(item, people, budget);
  mail.damaged = damaged;
  const cls = item.line(0x001a);
  files.forEach((f, i) => {
    const a = parts[i];
    let data = f.data || null;
    let name = a.line(0x3707, 0x3704, 0x3001);
    const object = f.props.get(0x3701);
    if (object?.bytes?.length > 16 && (!data || !data.length || object.type === 0x0d)) {
      const inner = object.bytes.subarray(16); // after the 16-byte interface id
      if (isTnef(inner)) {
        data = inner;
        name = `${(name || "message").replace(/\.(?:msg|dat)$/i, "")}.dat`;
      } else if (!data?.length) data = object.type === 0x0d ? inner : object.bytes;
    }
    if (/(?:^|\.)rpmsg$/i.test(name)) fail("encrypted");
    mail.attachments.push({ name, bytes: data ? budget.copy(data) : null, cid: a.line(0x3712).replace(/^<|>$/g, ""), place: a.line(0x3713), type: a.line(0x370e).toLowerCase() });
  });
  if (/SMIME/i.test(cls) && mail.html === null && mail.text === null) fail("encrypted");
  return mail;
}
