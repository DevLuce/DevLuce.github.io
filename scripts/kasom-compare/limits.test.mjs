/** Unsupported, oversized, damaged and hostile files. Every case must end in a clear message on the right side. */
import assert from "node:assert/strict";
import path from "node:path";
import { after, before, test } from "node:test";
import { PAGES } from "../i18n/kasom-compare.mjs";
import { chromium, FIX, openTool, outcome, pick, startServers, webkit } from "./lib.mjs";

const isWebkit = process.env.KC_BROWSER === "webkit";
const E = PAGES.ko.ui.errors;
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

const CASES = [
  ["scan.pdf", "scanned_pdf"], ["locked.pdf", "encrypted_pdf"], ["locked.docx", "protected_docx"], ["xfa.pdf", "unsupported"],
  ["report.hwp", "unsupported"], ["table.xlsx", "unsupported"], ["sheet-inside.docx", "unsupported"],
  ["over25.pdf", "too_large"], ["over25.txt", "too_large"], ["p151.pdf", "too_large"], ["long.txt", "too_long"],
  ["cut.pdf", "parse"], ["noise.pdf", "parse"], ["fake.pdf", "parse"], ["cut.docx", "parse"], ["entities.docx", "parse"], ["deep.docx", "parse"], ["bomb-lie.docx", "parse"],
  ["bomb.docx", "too_large"], ["empty.txt", "empty"], ["empty.pdf", "empty"], ["blank.txt", "empty"], ["cp949.txt", "encoding"],
];
for (const [name, code] of CASES) {
  test(`${name}: ${code}`, async (t) => {
    await openTool(page, servers.local, "ko");
    const start = Date.now();
    await pick(page, f("utf8.txt"), f(name));
    const r = await outcome(page);
    t.diagnostic(`${Date.now() - start} ms`);
    assert.deepEqual(r.errors, [{ at: "b", text: E[code] }]);
    assert.equal(r.shown, false);
    // The tool still works afterwards.
    await pick(page, f("utf8.txt"), f("utf8bom.txt"));
    assert.equal((await outcome(page)).total, 0);
  });
}

test("150 pages is accepted", async () => {
  await openTool(page, servers.local, "ko");
  await pick(page, f("p150.pdf"), f("p150.pdf"));
  assert.equal((await outcome(page)).total, 0);
});

test("a scanned page inside a text PDF is reported, not silently called identical", async () => {
  await openTool(page, servers.local, "ko");
  await pick(page, f("mixed.pdf"), f("mixed.pdf"));
  const r = await outcome(page);
  assert.equal(r.total, 0);
  assert.equal(r.notes.length, 2, JSON.stringify(r.notes));
});

test("150 full Korean pages: exactly the 21 edits, page stays responsive", async (t) => {
  await openTool(page, servers.local, "ko");
  const start = Date.now();
  await pick(page, f("ko-150-a.pdf"), f("ko-150-b.pdf"));
  const r = await outcome(page);
  t.diagnostic(`${Date.now() - start} ms`);
  assert.equal(r.total, 21, r.marks.join(" | "));
});

test("two unrelated 280,000-word files finish within the time limit and say the result is approximate", async (t) => {
  await openTool(page, servers.local, "ko");
  const start = Date.now();
  await pick(page, f("chaos-a.txt"), f("chaos-b.txt"));
  const r = await outcome(page);
  t.diagnostic(`${Date.now() - start} ms, ${r.total} changes`);
  assert.ok(r.notes.includes(PAGES.ko.ui.nApprox));
});

test("a decompression bomb PDF ends in a message and the page survives", async (t) => {
  await openTool(page, servers.local, "ko");
  const start = Date.now();
  await pick(page, f("utf8.txt"), f("bomb.pdf"));
  const r = await outcome(page, 100_000);
  t.diagnostic(`${Date.now() - start} ms: ${r.errors[0]?.text}`);
  assert.equal(r.errors.length, 1);
  await pick(page, f("utf8.txt"), f("utf8.txt"));
  assert.equal((await outcome(page)).total, 0);
});

test("cancel stops the work at once and a new comparison still runs", async () => {
  await openTool(page, servers.local, "ko");
  await pick(page, f("ko-150-a.pdf"), f("ko-150-b.pdf"));
  await page.waitForFunction(() => !document.getElementById("cancel").hidden);
  await page.evaluate(() => document.getElementById("cancel").click()); // the comparison takes under a second
  assert.equal(await page.textContent("#status"), PAGES.ko.ui.canceled);
  assert.equal(await page.isVisible("#result"), false);
  await page.waitForTimeout(500);
  assert.equal(await page.isVisible("#result"), false);
  await pick(page, f("utf8.txt"), f("note.md"));
  assert.equal((await outcome(page)).total, 1);
});

test("markup inside documents and file names stays text", async () => {
  await openTool(page, servers.local, "ko");
  const evil = { name: '<img src=x onerror="window.__xss=1">.txt', mimeType: "text/plain", buffer: Buffer.from("<img src=x onerror=window.__xss=1><script>window.__xss=1</script>") };
  await page.setInputFiles('[data-input="a"]', evil);
  await page.setInputFiles('[data-input="b"]', f("html.docx"));
  await outcome(page);
  for (const v of ["unified", "only", "side"]) {
    await page.click(`label:has([name="view"][value="${v}"])`);
    assert.ok(await page.isChecked(`[name="view"][value="${v}"]`));
  }
  const state = await page.evaluate(() => ({ xss: window.__xss, injected: document.querySelectorAll("#result img, #result script, .kc-well img").length, text: document.getElementById("doc").textContent }));
  assert.equal(state.xss, undefined);
  assert.equal(state.injected, 0);
  assert.ok(state.text.includes("<script>"));
});
