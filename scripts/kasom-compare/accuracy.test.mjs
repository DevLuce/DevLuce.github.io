/** Real PDF and DOCX files compared in a real browser: no false changes, no missed changes.
 *  KC_BROWSER=webkit runs the same checks in WebKit. Needs fixtures.mjs first. */
import assert from "node:assert/strict";
import path from "node:path";
import { after, before, test } from "node:test";
import { chromium, FIX, openTool, outcome, pick, startServers, webkit } from "./lib.mjs";

const isWebkit = process.env.KC_BROWSER === "webkit";
const ONLY = process.env.KC_LANGS ? process.env.KC_LANGS.split(",") : null;
const LANGS = ["en", "ko", "ja", "es", "de", "zh-Hant"].filter((l) => !ONLY || ONLY.includes(l));
const f = (n) => path.join(FIX, n);
let servers, browser, page;
before(async () => {
  servers = await startServers();
  browser = isWebkit ? await webkit.launch() : await chromium.launch({ args: servers.chromiumArgs });
  page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
});
after(async () => {
  await browser.close();
  servers.close();
});

async function compare(a, b, options = {}) {
  await openTool(page, servers.local, options.seg);
  await pick(page, f(a), f(b));
  let r = await outcome(page);
  for (const [id, on] of Object.entries(options.set || {})) {
    await page.setChecked(`[data-option="${id}"]`, on);
    r = await outcome(page);
  }
  assert.deepEqual(r.errors, [], `${a} vs ${b}`);
  return r;
}
const same = async (a, b, options) => {
  const r = await compare(a, b, options);
  assert.equal(r.total, 0, `${a} vs ${b}: ${r.marks.join(" | ")}`);
  assert.equal(r.zero, true);
};

for (const lang of LANGS) {
  test(`${lang}: resaved, margin, font and paper size changes give 0 differences`, async () => {
    for (const variant of ["resaved", "margin", "font", "letter"]) await same(`${lang}-base.pdf`, `${lang}-${variant}.pdf`);
  });
  test(`${lang}: changed header, page numbers and shifted pages show only the 4 real edits`, async (t) => {
    const r = await compare(`${lang}-head-v1.pdf`, `${lang}-head-v2.pdf`);
    t.diagnostic(r.marks.join(" | "));
    assert.equal(r.total, 4, r.marks.join(" | "));
    assert.equal(r.ins >= 1, true);
    assert.ok(r.notes.length === 1, "tells how many header lines were left out");
    const off = await compare(`${lang}-head-v1.pdf`, `${lang}-head-v2.pdf`, { set: { ignoreHeaders: false } });
    assert.ok(off.total > 4, "with the option off, header changes are shown");
  });
  test(`${lang}: sample contract as real PDFs gives the intended 5 changes`, async () => {
    const r = await compare(`${lang}-sample-a.pdf`, `${lang}-sample-b.pdf`);
    assert.deepEqual([r.total, r.mod, r.ins, r.del], [5, 3, 1, 1], r.marks.join(" | "));
  });
  test(`${lang}: built-in sample button gives 5 changes`, async () => {
    await openTool(page, servers.local, lang === "en" ? "" : lang.toLowerCase(), "?lang=x");
    await page.click("#sample");
    const r = await outcome(page);
    assert.deepEqual([r.total, r.mod, r.ins, r.del], [5, 3, 1, 1]);
  });
}

if (LANGS.includes("ko"))
  test("Korean, Japanese and Chinese PDFs without embedded fonts are read with the self-hosted CMaps", async () => {
    for (const [lang, a, b] of [["ko", "삼", "사"], ["ja", "三", "四"], ["zh-Hant", "三", "四"]]) {
      await same(`${lang}-cid-a.pdf`, `${lang}-cid-a.pdf`);
      const r = await compare(`${lang}-cid-a.pdf`, `${lang}-cid-b.pdf`);
      assert.equal(r.total, 1, r.marks.join(" | "));
      assert.ok(r.marks[0].includes(a) && r.marks[1].includes(b), r.marks.join(" | "));
    }
  });

if (LANGS.includes("en")) {
  test("one column and two columns give 0 differences", () => same("en-base.pdf", "en-columns.pdf"));
  test("a changed number at the bottom of a page is not mistaken for a page number", async () => {
    const r = await compare("table-v1.pdf", "table-v2.pdf");
    assert.equal(r.total, 1, r.marks.join(" | "));
    assert.deepEqual(r.marks, ["DEL:310", "INS:319"]);
  });
  test("typed form values and check boxes are compared", async () => {
    const r = await compare("form-a.pdf", "form-b.pdf");
    assert.ok(r.marks.some((m) => m.includes("1200")) && r.marks.some((m) => m.includes("1700")), r.marks.join(" | "));
    assert.ok(r.marks.some((m) => m.includes("☑")), r.marks.join(" | "));
    await same("form-a.pdf", "form-a.pdf");
  });
  test("a PDF that only restricts editing still opens", () => same("en-base.pdf", "owner-only.pdf"));
  test("DOCX: split runs, tracked deletions, moves, comments and fallback drawings are not changes", () => same("word-a.docx", "word-same.docx"));
  test("DOCX: amount, negation and footnote changes are found", async () => {
    const r = await compare("word-a.docx", "word-b.docx");
    assert.deepEqual(r.marks, ["DEL:500", "INS:700", "INS:not", "DEL:May", "INS:June"]);
  });
  test("DOCX written by macOS", async () => {
    const r = await compare("mac-a.docx", "mac-b.docx");
    assert.deepEqual(r.marks, ["DEL:Second", "INS:Third"]);
  });
  test("UTF-8, UTF-8 with BOM and UTF-16 text files are equal; MD against TXT works", async () => {
    for (const n of ["utf8bom.txt", "utf16le.txt", "utf16be.txt"]) await same("utf8.txt", n);
    assert.equal((await compare("utf8.txt", "note.md")).total, 1);
  });
}
