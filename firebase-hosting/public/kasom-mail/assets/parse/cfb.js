/* Kasom Mail — compound file (OLE2) reader, the container of .msg, and a writer used to save a mail that was attached to a mail. */
import { fail, LIMITS, u16, u32, view } from "./limits.js";

export const CFB_MAGIC = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
export const isCfb = (b) => CFB_MAGIC.every((v, i) => b[i] === v);
const LAST = 0xfffffffa; // values from here up are markers, not sector numbers

export class Cfb {
  constructor(bytes, budget) {
    if (!isCfb(bytes)) fail();
    this.bytes = bytes;
    this.budget = budget;
    const shift = u16(bytes, 30);
    if ((shift !== 9 && shift !== 12) || u16(bytes, 32) !== 6) fail();
    this.size = 1 << shift;
    this.sectors = Math.ceil(bytes.length / this.size) - 1;
    this.table = this.#allocationTable();
    this.entries = this.#directory(u32(bytes, 48));
    const root = this.entries[0];
    if (!root || root.type !== 5) fail();
    this.miniTable = this.#numbers(this.#chain(u32(bytes, 60)));
    this.mini = this.#chain(root.start);
  }

  #at(sector) {
    if (sector >= this.sectors) fail();
    return (sector + 1) * this.size;
  }
  /** Sector numbers of one chain. No chain can be longer than the file, so a loop is found and refused. */
  #chain(start, need = Infinity) {
    const list = [];
    for (let s = start; s < LAST && list.length < need; s = this.table[s]) {
      this.budget.step();
      if (s >= this.sectors || s >= this.table.length || list.length >= this.sectors) fail();
      list.push(s);
    }
    return list;
  }
  #numbers(sectors) {
    const per = this.size / 4;
    const out = new Uint32Array(sectors.length * per).fill(0xffffffff);
    sectors.forEach((s, i) => {
      const at = this.#at(s);
      for (let k = 0; k < per && at + k * 4 + 4 <= this.bytes.length; k++) out[i * per + k] = u32(this.bytes, at + k * 4);
    });
    return out;
  }
  #allocationTable() {
    const { bytes, size } = this;
    const per = size / 4;
    const most = Math.ceil(this.sectors / per); // more table than the file has sectors is never needed
    const parts = [];
    const add = (s) => s < LAST && parts.length < most && parts.push(s);
    for (let i = 0; i < 109; i++) add(u32(bytes, 76 + i * 4));
    for (let s = u32(bytes, 68), n = 0; s < LAST && parts.length < most; n++) {
      if (n > this.sectors) fail();
      this.budget.step();
      const at = this.#at(s);
      for (let k = 0; k < per - 1; k++) add(u32(bytes, at + k * 4));
      s = u32(bytes, at + size - 4);
    }
    return this.#numbers(parts);
  }
  #directory(start) {
    const out = [];
    for (const s of this.#chain(start)) {
      const at = this.#at(s);
      for (let o = at; o < at + this.size && o + 128 <= this.bytes.length; o += 128) {
        if (out.length >= LIMITS.entries) fail("big");
        const length = u16(this.bytes, o + 64);
        const name = length >= 2 && length <= 64 ? new TextDecoder("utf-16le").decode(view(this.bytes, o, length - 2)) : "";
        out.push({
          id: out.length, name, type: this.bytes[o + 66], left: u32(this.bytes, o + 68), right: u32(this.bytes, o + 72), child: u32(this.bytes, o + 76),
          clsid: view(this.bytes, o + 80, 16), start: u32(this.bytes, o + 116), length: u32(this.bytes, o + 120), huge: this.size === 4096 && u32(this.bytes, o + 124) > 0,
        });
      }
    }
    return out;
  }

  children(entry) {
    const out = [];
    const seen = new Set();
    const open = [entry.child];
    while (open.length) {
      const id = open.pop();
      if (id >= this.entries.length || seen.has(id)) continue;
      this.budget.step();
      seen.add(id);
      const e = this.entries[id];
      if (e.type === 1 || e.type === 2) out.push(e);
      open.push(e.left, e.right);
    }
    return out;
  }

  /** Bytes of a stream. The chain is measured first: its real length, not the stated one, allows the copy. */
  read(entry) {
    const { length } = entry;
    if (entry.huge || length > this.bytes.length) fail(entry.huge || length > LIMITS.output ? "big" : "parse");
    const small = length < 4096;
    const unit = small ? 64 : this.size;
    const need = Math.ceil(length / unit);
    let list;
    if (small) {
      list = [];
      for (let s = entry.start; list.length < need; s = this.miniTable[s]) {
        this.budget.step();
        if (s >= this.miniTable.length) fail();
        list.push(s);
      }
    } else {
      list = this.#chain(entry.start, need);
      if (list.length < need) fail();
    }
    this.budget.charge(length);
    const out = new Uint8Array(length);
    list.forEach((s, i) => {
      let at;
      if (small) {
        const home = Math.floor((s * 64) / this.size);
        if (home >= this.mini.length) fail();
        at = this.#at(this.mini[home]) + ((s * 64) % this.size);
      } else at = this.#at(s);
      const take = Math.min(unit, length - i * unit);
      out.set(view(this.bytes, at, Math.min(take, this.bytes.length - at)), i * unit);
    });
    return out;
  }
}

/* ---------- Writer ---------- */

const order = (a, b) => {
  const [x, y] = [a.name.toUpperCase(), b.name.toUpperCase()];
  return x.length - y.length || (x < y ? -1 : x > y ? 1 : 0);
};

/** node: { name, clsid?, children: [node or { name, data }] }. Returns a version 3 compound file. */
export function writeCfb(root, budget) {
  const list = [];
  const NONE = 0xffffffff;
  const place = (node, type) => {
    const e = { node, type, id: list.length, left: NONE, right: NONE, child: NONE, start: 0xfffffffe, red: false };
    list.push(e);
    if (type !== 2) {
      const kids = [...node.children].sort(order).map((k) => place(k, k.data ? 2 : 1));
      const deepest = Math.floor(Math.log2(kids.length + 1));
      const tree = (lo, hi, level) => {
        if (lo > hi) return NONE;
        const mid = (lo + hi) >> 1;
        kids[mid].left = tree(lo, mid - 1, level + 1);
        kids[mid].right = tree(mid + 1, hi, level + 1);
        kids[mid].red = level === deepest;
        return kids[mid].id;
      };
      e.child = tree(0, kids.length - 1, 0);
    }
    return e;
  };
  place(root, 5);

  const S = 512;
  const up = (n, unit) => Math.ceil(n / unit);
  const streams = list.filter((e) => e.type === 2);
  const small = streams.filter((e) => e.node.data.length && e.node.data.length < 4096);
  const large = streams.filter((e) => e.node.data.length >= 4096);
  const miniCount = small.reduce((n, e) => n + up(e.node.data.length, 64), 0);
  const count = { dir: up(list.length, 4), miniFat: up(miniCount, 128), mini: up(miniCount, 8), data: large.reduce((n, e) => n + up(e.node.data.length, S), 0) };
  const rest = count.dir + count.miniFat + count.mini + count.data;
  let fat = 1;
  let difat = 0;
  for (;;) {
    const f = up(rest + fat + difat, 128);
    const d = f > 109 ? up(f - 109, 127) : 0;
    if (f === fat && d === difat) break;
    [fat, difat] = [f, d];
  }
  const total = (1 + rest + fat + difat) * S;
  budget.charge(total);
  const out = new Uint8Array(total);
  const dv = new DataView(out.buffer);
  const set32 = (o, v) => dv.setUint32(o, v, true);
  const table = new Uint32Array(fat * 128).fill(NONE);
  let next = 0;
  const reserve = (n, mark) => {
    const start = next;
    for (let i = 0; i < n; i++) table[next++] = mark ?? (i + 1 < n ? start + i + 1 : 0xfffffffe);
    return n ? start : 0xfffffffe;
  };
  const at = (sector) => (sector + 1) * S;
  const fatAt = reserve(fat, 0xfffffffd);
  const difatAt = reserve(difat, 0xfffffffc);
  const dirAt = reserve(count.dir);
  const miniFatAt = reserve(count.miniFat);
  const miniAt = reserve(count.mini);

  if (count.miniFat) out.fill(0xff, at(miniFatAt), at(miniFatAt + count.miniFat));
  let m = 0;
  for (const e of small) {
    const n = up(e.node.data.length, 64);
    e.start = m;
    out.set(e.node.data, at(miniAt) + m * 64);
    for (let i = 0; i < n; i++, m++) set32(at(miniFatAt) + m * 4, i + 1 < n ? m + 1 : 0xfffffffe);
  }
  for (const e of large) {
    e.start = reserve(up(e.node.data.length, S));
    out.set(e.node.data, at(e.start));
  }
  list[0].start = miniAt;

  out.set(CFB_MAGIC);
  [[24, 0x3e], [26, 3], [28, 0xfffe], [30, 9], [32, 6]].forEach(([o, v]) => dv.setUint16(o, v, true));
  [[44, fat], [48, dirAt], [56, 4096], [60, miniFatAt], [64, count.miniFat], [68, difatAt], [72, difat]].forEach(([o, v]) => set32(o, v));
  for (let i = 0; i < 109; i++) set32(76 + i * 4, i < fat ? fatAt + i : NONE);
  for (let d = 0; d < difat; d++) {
    for (let k = 0; k < 127; k++) set32(at(difatAt + d) + k * 4, 109 + d * 127 + k < fat ? fatAt + 109 + d * 127 + k : NONE);
    set32(at(difatAt + d) + 508, d + 1 < difat ? difatAt + d + 1 : 0xfffffffe);
  }
  table.forEach((v, i) => set32(at(fatAt) + i * 4, v));
  for (let i = 0; i < count.dir * 4; i++) {
    const o = at(dirAt) + i * 128;
    const e = list[i];
    [68, 72, 76].forEach((k) => set32(o + k, NONE));
    if (!e) continue;
    const name = i ? e.node.name.slice(0, 31) : "Root Entry";
    for (let k = 0; k < name.length; k++) dv.setUint16(o + k * 2, name.charCodeAt(k), true);
    dv.setUint16(o + 64, name.length * 2 + 2, true);
    out[o + 66] = e.type;
    out[o + 67] = e.red ? 0 : 1;
    [[68, e.left], [72, e.right], [76, e.child], [116, e.type === 1 ? 0 : e.start], [120, i ? e.node.data?.length || 0 : miniCount * 64]].forEach(([k, v]) => set32(o + k, v));
    if (e.node.clsid) out.set(e.node.clsid, o + 80);
  }
  return out;
}
