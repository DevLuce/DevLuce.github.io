/* Kasom Mail — opens the outer wrapper of S/MIME data: tells signed from encrypted and takes out signed content. No signature is checked. */
import { fail, view } from "./limits.js";

const OID = { "1.2.840.113549.1.7.2": "signed", "1.2.840.113549.1.7.3": "encrypted", "1.2.840.113549.1.9.16.1.23": "encrypted", "1.2.840.113549.1.9.16.1.9": "compressed" };

/** One element at `at`: { tag, body, end, items? }. Indefinite lengths (BER) are followed to their end mark. */
function element(b, at, budget, depth = 0) {
  if (depth > 24) fail();
  budget.step();
  const tag = b[at];
  let n = b[at + 1];
  let start = at + 2;
  if (n === undefined || (tag & 31) === 31) fail();
  if (n === 0x80) {
    const items = [];
    let p = start;
    while (!(b[p] === 0 && b[p + 1] === 0)) {
      if (p >= b.length) fail();
      const e = element(b, p, budget, depth + 1);
      items.push(e);
      p = e.end;
    }
    return { tag, body: view(b, start, p - start), end: p + 2, items };
  }
  if (n & 0x80) {
    const bytes = n & 0x7f;
    if (bytes > 4) fail();
    n = 0;
    for (let i = 0; i < bytes; i++) n = n * 256 + (b[start++] ?? fail());
  }
  return { tag, body: view(b, start, n), end: start + n };
}
function items(e, budget, most = 50_000) {
  if (e.items) return e.items;
  const out = [];
  for (let p = 0; p < e.body.length && out.length < most; ) {
    const x = element(e.body, p, budget);
    out.push(x);
    p = x.end;
  }
  return out;
}
function oid(e) {
  if (e?.tag !== 6) fail();
  const out = [Math.floor(e.body[0] / 40), e.body[0] % 40];
  let v = 0;
  for (const c of e.body.subarray(1)) {
    v = v * 128 + (c & 127);
    if (c < 128) out.push(v), (v = 0);
  }
  return out.join(".");
}
function octets(e, budget) {
  if (e.tag === 4) return budget.copy(e.body);
  const parts = items(e, budget);
  if (parts.some((p) => p.tag !== 4)) fail();
  const size = parts.reduce((n, p) => n + p.body.length, 0);
  budget.charge(size);
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) out.set(p.body, at), (at += p.body.length);
  return out;
}

/** { kind: "signed" | "encrypted" | "compressed" | null, content? } */
export function openCms(bytes, budget) {
  const [type, wrapped] = items(element(bytes, 0, budget), budget, 2);
  const kind = OID[oid(type)] || null;
  if (kind !== "signed" || !wrapped) return { kind };
  const signed = items(wrapped, budget, 1)[0];
  const inner = items(signed, budget, 3)[2];
  const [, holder] = items(inner, budget, 2);
  return holder ? { kind, content: octets(items(holder, budget, 1)[0], budget) } : { kind };
}
