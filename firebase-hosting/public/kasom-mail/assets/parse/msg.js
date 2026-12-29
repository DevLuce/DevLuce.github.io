/* Kasom Mail — .msg reader: MAPI properties stored in a compound file. */
import { Cfb, writeCfb } from "./cfb.js";
import { fail, LIMITS, u16, u32 } from "./limits.js";
import { describe, fileTime, Item, settleLabel } from "./mapi.js";
import { parseMime } from "./mime.js";
import { openCms } from "./smime.js";

const PROPS = "__properties_version1.0";
const BIG_TEXT = new Set([0x1000, 0x1009, 0x1013, 0x3701]);

/** Properties of one storage. `head` is the size of the block before the fixed list. */
function properties(cfb, kids, head, skip = null) {
  const props = new Map();
  for (const e of kids) {
    if (e.type !== 2) continue;
    if (e.name === PROPS) {
      const b = cfb.read(e);
      for (let o = head; o + 16 <= b.length; o += 16) {
        const [type, id] = [u16(b, o), u16(b, o + 2)];
        if (type === 0x03) props.set(id, { type, value: u32(b, o + 8) });
        else if (type === 0x0b || type === 0x02) props.set(id, { type, value: u16(b, o + 8) });
        else if (type === 0x40) props.set(id, { type, value: fileTime(u32(b, o + 8), u32(b, o + 12)) });
      }
      continue;
    }
    const m = /^__substg1\.0_([0-9a-f]{4})([0-9a-f]{4})$/i.exec(e.name);
    if (!m) continue;
    const [id, type] = [parseInt(m[1], 16), parseInt(m[2], 16)];
    if ((type !== 0x1e && type !== 0x1f && type !== 0x102) || id === skip || id >= 0x8000) continue;
    if (!BIG_TEXT.has(id) && e.length > 4_000_000) continue;
    if (type === 0x1e && props.get(id)?.type === 0x1f) continue;
    props.set(id, { type, bytes: cfb.read(e) });
  }
  return props;
}

/** Copies an attached mail out into a .msg file of its own. */
function saveNested(cfb, storage, names, kind) {
  const seen = new Set();
  const copy = (entry, depth) => {
    if (depth > 60 || seen.has(entry.id)) fail();
    seen.add(entry.id);
    return {
      name: entry.name, clsid: entry.clsid.slice(),
      children: cfb.children(entry).map((e) => {
        if (e.type === 1) return copy(e, depth + 1);
        let data = cfb.read(e);
        if (depth === 0 && kind === "msg" && e.name === PROPS && data.length >= 24) {
          // A mail on its own has 8 more reserved bytes in front of its properties.
          const longer = new Uint8Array(data.length + 8);
          longer.set(data.subarray(0, 24));
          longer.set(data.subarray(24), 32);
          data = longer;
        }
        return { name: e.name, data };
      }),
    };
  };
  const root = copy(storage, 0);
  if (kind === "msg" && names && !root.children.some((c) => c.name === names.name)) root.children.push(copy(names, 1));
  if (kind === "msg") root.clsid = Uint8Array.from([0x0b, 0x0d, 2, 0, 0, 0, 0, 0, 0xc0, 0, 0, 0, 0, 0, 0, 0x46]);
  return writeCfb(root, cfb.budget);
}

export function parseMsg(bytes, budget) {
  const cfb = new Cfb(bytes, budget);
  const top = cfb.children(cfb.entries[0]);
  if (!top.some((e) => e.name === PROPS)) fail(top.some((e) => e.name.startsWith("__substg1.0_")) ? "parse" : top.some((e) => /^Encrypt/i.test(e.name)) ? "encrypted" : "unsupported");
  const item = new Item(properties(cfb, top, 32));
  const people = top.filter((e) => e.type === 1 && e.name.startsWith("__recip_version1.0_")).sort((a, b) => (a.name < b.name ? -1 : 1)).map((e) => new Item(properties(cfb, cfb.children(e), 8)));
  const storages = top.filter((e) => e.type === 1 && e.name.startsWith("__attach_version1.0_")).sort((a, b) => (a.name < b.name ? -1 : 1));
  if (storages.length > LIMITS.attachments) fail("big");
  const parts = storages.map((e) => {
    const kids = cfb.children(e);
    return { kids, item: new Item(properties(cfb, kids, 8, 0x3701)) };
  });
  settleLabel(item, [...people, ...parts.map((p) => p.item)]);

  const cls = item.line(0x001a);
  if (/^IPM\.Note\.rpmsg/i.test(cls)) fail("encrypted");
  const mail = describe(item, people, budget);
  if (mail.date === null) {
    const m = /^date:\s*(.{5,120})$/im.exec(item.text(0x007d).slice(0, 200_000));
    const ms = m ? Date.parse(m[1].replace(/\([^()]*\)/g, " ").trim()) : NaN;
    if (!Number.isNaN(ms)) mail.date = ms;
    else if (m) mail.dateText = m[1].trim();
  }

  const names = top.find((e) => e.type === 1 && e.name === "__nameid_version1.0");
  for (const { kids, item: a } of parts) {
    const stream = kids.find((e) => e.type === 2 && /^__substg1\.0_37010102$/i.test(e.name));
    const storage = kids.find((e) => e.type === 1 && /^__substg1\.0_3701000d$/i.test(e.name));
    let name = a.line(0x3707, 0x3704, 0x3001);
    let data = null;
    if (stream) data = cfb.read(stream);
    else if (storage) {
      const kind = cfb.children(storage).some((e) => e.name === PROPS) ? "msg" : "ole";
      data = saveNested(cfb, storage, names, kind);
      name = `${(name || "message").replace(/\.(?:msg|ole)$/i, "")}.${kind}`;
    }
    if (/(?:^|\.)rpmsg$/i.test(name)) fail("encrypted");
    mail.attachments.push({ name, bytes: data, cid: a.line(0x3712).replace(/^<|>$/g, ""), place: a.line(0x3713), type: a.line(0x370e).toLowerCase() });
  }

  if (/^IPM\.Note\.SMIME/i.test(cls)) openSigned(mail, budget);
  return mail;
}

/** Signed and encrypted .msg files carry the real mail in one attachment. */
function openSigned(mail, budget) {
  const wrapper = mail.attachments.find((a) => a.bytes && (/\.p7m$/i.test(a.name) || /pkcs7|multipart\/signed/.test(a.type))) || (mail.attachments.length === 1 && mail.attachments[0].bytes ? mail.attachments[0] : null);
  if (!wrapper) {
    if (mail.html === null && mail.text === null) fail("encrypted");
    return void (mail.signed = true);
  }
  let data = wrapper.bytes;
  if (data[0] === 0x30) {
    const cms = openCms(data, budget);
    if (cms.kind !== "signed" || !cms.content) fail(cms.kind === "signed" ? "parse" : "encrypted");
    data = cms.content;
  }
  const inner = parseMime(data, budget, { depth: 1 });
  mail.signed = true;
  mail.html = inner.html;
  mail.text = inner.text;
  mail.attachments = inner.attachments;
}
