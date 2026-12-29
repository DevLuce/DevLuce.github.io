/** Engine unit tests without a browser: node --test scripts/kasom-compare/engine.test.mjs */
import assert from "node:assert/strict";
import { test } from "node:test";
import { compareDocs, CompareError, LIMITS, myers, normalizeText, stripHeaders } from "../../firebase-hosting/public/kasom-compare/assets/engine.js";
import { decodeText, kindOf, wordXmlToText } from "../../firebase-hosting/public/kasom-compare/assets/extract.js";
import { SAMPLE_COUNTS, SAMPLES } from "../i18n/kasom-compare-samples.mjs";

const run = (a, b, options) => compareDocs({ text: a }, { text: b }, options);
const list = (a, b, options) => run(a, b, options).changes.map((c) => `${c.a}→${c.b}`);
const zero = (a, b, options) => assert.deepEqual(list(a, b, options), []);

test("line breaks and spacing alone are never a change", () => {
  zero("본 계약은 갑과 을 사이에 체결한다.", "본 계약은 갑과 을 사\n이에 체결한다.");
  zero("本契約は甲乙間で締結する。データを保存する。", "本契約は甲\n乙間で締結する。デー\nタを保存する。");
  zero("甲方應於三十日內付款。", "甲方應於\n三十日內付\n款。");
  zero("The fee   is\tdue\n\nnow.", "The fee is due now.");
  zero("응용programs와 データbase を使う", "응용 programs와\nデータ base を\n使う");
});

test("Unicode variants of the same text are never a change", () => {
  zero("ﬁnal ｃｏｐｙ １，０００円 (株)", "final copy 1,000円 （株）");
  zero("한글".normalize("NFD"), "한글");
  zero("co\u00adoper\u200bate non\u2011stop", "cooperate non-stop");
});

test("words split by a line-end hyphen", () => {
  zero("The responsible administrator", "The respon-\nsible admini-\nstrator");
  zero("a well-known store-room", "a well-\nknown store-\nroom");
  zero("die Qualitätsprüfung und E-Mail", "die Qualitäts-\nprüfung und E-\nMail");
  assert.equal(run("the well-known fact", "the unknown fact").counts.total, 1);
});

test("real changes are found: numbers, negation, one character, signs, units", () => {
  const cases = [
    ["Pay 1,000 now", "Pay 1,00 now"], ["rate 1.5%", "rate 15%"], ["rate 1.5%", "rate 1.5"], ["10 m²", "10 m2"], ["10²", "102"],
    ["balance -5", "balance 5"], ["We shall pay", "We shall not pay"], ["we can pay", "we can't pay"], ["$5", "€5"],
    ["지급한다", "지급하지 않는다"], ["갑이 부담한다", "을이 부담한다"], ["30일 이내", "3일 이내"], ["있다", "없다"],
    ["支払う。", "支払わない。"], ["三百万円", "三千万円"], ["甲方應付款", "甲方不應付款"], ["未滿", "末滿"], ["Haus", "Maus"], ["año", "ano"], ["Größe", "Grosse"],
  ];
  for (const [a, b] of cases) {
    assert.equal(run(a, b).counts.total, 1, `${a} / ${b}`);
    assert.equal(run(a, b, { ignorePunctuationCase: true }).counts.total, 1, `${a} / ${b} with punctuation ignored`);
  }
});

test("punctuation and case toggle", () => {
  const a = "The “Client” agrees: Pay NOW.";
  const b = "the \"client\" agrees; pay now";
  assert.equal(run(a, b).counts.total, 2); // neighbouring marks are grouped
  zero(a, b, { ignorePunctuationCase: true });
  assert.equal(run("甲は、乙に払う。", "甲は乙に払う").counts.total, 2);
  zero("甲は、乙に払う。", "甲は乙に払う", { ignorePunctuationCase: true });
  assert.equal(run("we're", "were", { ignorePunctuationCase: true }).counts.total, 1);
});

test("whitespace toggle off shows spacing changes", () => {
  assert.equal(run("a  b", "a b", { ignoreWhitespace: false }).counts.total, 1);
  zero("a b\nc", "a b\nc", { ignoreWhitespace: false });
});

test("sample contracts: five intended changes in all six languages", () => {
  for (const [lang, s] of Object.entries(SAMPLES)) {
    assert.deepEqual(run(s.a, s.b).counts, SAMPLE_COUNTS, lang);
    assert.deepEqual(run(s.a, s.a).counts.total, 0);
  }
});

const line = (text, y, zone = null, apart = false) => ({ text, y, zone, apart });
const pages = (n, make) => Array.from({ length: n }, (_, i) => make(i));
test("headers, page numbers and look-alikes", () => {
  const doc = (total, head) => pages(total, (i) => [line(head, 20, "top", true), line(`Body ${"abcdefgh"[i]}`, 300), line(`Page ${i + 1} of ${total}`, 820, "bottom", true)]);
  const r = stripHeaders(doc(4, "v1 draft"), doc(5, "v2 final"));
  assert.deepEqual([r.a.removed, r.b.removed], [8, 10]);
  assert.deepEqual(r.a.pages.flat().map((l) => l.text), ["Body a", "Body b", "Body c", "Body d"]);
  // Numbers that do not count with the page stay.
  const table = pages(5, (i) => [line("x", 300), line(String([310, 480, 1200, 75, 9][i]), 820, "bottom", true)]);
  assert.equal(stripHeaders(table, table).a.removed, 0);
  // A standard sentence that happens to end several pages is body text.
  const clause = pages(3, () => [line("within thirty days.", 700, "bottom", false)]);
  assert.equal(stripHeaders(clause, clause).a.removed, 0);
  // A two-page version borrows the rules of the longer one.
  assert.equal(stripHeaders(doc(2, "v2 final"), pages(4, (i) => [line("v2 final", 20, "top", true), line(`t${i}`, 300)])).a.removed, 2);
});

test("nothing is lost: unchanged parts are equal and both documents can be rebuilt from the result", () => {
  let seed = 7;
  const rnd = (n) => (seed = (Math.imul(seed, 48271) >>> 0) % 2147483647) % n;
  const vocab = ["the", "fee", "is", "not", "30", "1,000", "days", ".", ",", "갑은", "을에게", "支払", "う", "。", "甲方", "不", "\n", "well-known", "가", "나"];
  const squeeze = (s) => normalizeText(s).replace(/\s+/gu, "");
  for (let n = 0; n < 1500; n++) {
    const a = Array.from({ length: rnd(60) + 1 }, () => vocab[rnd(vocab.length)]);
    const b = [...a];
    for (let k = rnd(6); k > 0; k--) {
      const at = rnd(b.length + 1);
      const what = rnd(3);
      if (what === 0) b.splice(at, 0, vocab[rnd(vocab.length)]);
      else if (what === 1) b.splice(at, 1);
      else b[at] = vocab[rnd(vocab.length)];
    }
    const [ta, tb] = [a.join(" "), b.filter((x) => x !== undefined).join(" ")];
    const r = run(ta, tb);
    const segs = r.rows.flatMap((row) => row.s);
    assert.equal(squeeze(segs.map((s) => s.a).join("")), squeeze(ta));
    assert.equal(squeeze(segs.map((s) => s.b).join("")), squeeze(tb));
    for (const s of segs) if (s.k === 0) assert.equal(squeeze(s.a), squeeze(s.b));
    assert.equal(r.counts.total === 0, squeeze(ta) === squeeze(tb) || list(ta, tb).length === 0);
    assert.equal(new Set(segs.filter((s) => s.k).map((s) => s.h)).size, r.counts.total);
  }
});

test("Myers: cut-short search still gives a valid edit script", () => {
  const n = 20_000;
  const a = Int32Array.from({ length: n }, (_, i) => (i * 7919) % 997);
  const b = Int32Array.from({ length: n }, (_, i) => (i * 6101 + 13) % 997);
  const r = myers(a, b, { maxCost: 64 });
  assert.equal(r.approximate, true);
  assert.deepEqual(a.filter((_, i) => !r.del[i]), b.filter((_, i) => !r.ins[i]));
});

test("size limits stop before the comparison starts", () => {
  const code = (fn) => {
    try {
      fn();
    } catch (e) {
      return e instanceof CompareError && e.code;
    }
    return null;
  };
  assert.equal(code(() => run("a ".repeat(LIMITS.tokens + 1), "a")), "too_long");
  assert.equal(code(() => run("a".repeat(LIMITS.chars + 1), "a")), "too_long");
  assert.equal(code(() => decodeText(new Uint8Array([0xb0, 0xe8]))), "encoding");
});

test("more changes than fit on screen are counted in full", () => {
  const a = Array.from({ length: LIMITS.changes + 50 }, (_, i) => `same${i} a${i}`).join(" ");
  const r = run(a, a.replace(/ a(\d+)/g, " b$1"));
  assert.equal(r.counts.total, LIMITS.changes + 50);
  assert.equal(r.truncated, true);
  assert.equal(r.changes.length, LIMITS.changes);
});

test("Word XML reader", () => {
  const w = (s) => `<w:document><w:body>${s}</w:body></w:document>`;
  assert.equal(wordXmlToText(w('<w:p><w:r><w:t a=">">A &amp; &#x42;</w:t><w:tab/><w:t><![CDATA[<c>]]></w:t></w:r></w:p>')), "A & B\t<c>\n");
  for (const bad of ["<w:p>", "<w:p></w:r>", "<w:t>&unknown;</w:t>", "<!DOCTYPE x>", '<w:p a="', "<!-- x"]) {
    assert.throws(() => wordXmlToText(bad.startsWith("<!") ? bad : `<w:r>${bad}</w:r>`), { code: "parse" }, bad);
  }
});

test("file types by name", () => {
  assert.deepEqual(["a.PDF", "b.docx", "c.txt", "d.md", "e.hwp", "f.hwpx", "g.xlsx", "h.doc", "i", "j.pdf.exe"].map(kindOf), ["pdf", "docx", "txt", "md", null, null, null, null, null, null]);
});
