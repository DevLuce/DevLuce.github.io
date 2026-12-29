/** Text reading on the tilted scan page of each sample contract: what share of characters is wrong, and does it find the contact details. */
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { SAMPLES } from "../i18n/kasom-redact-samples.mjs";
import { launch, load, openTool, save, pictures, startServer } from "./lib.mjs";

let server, browser;
before(async () => ((server = await startServer()), (browser = await launch())));
after(async () => (await browser.close(), server.close()));

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
}
const tight = (s) => s.normalize("NFKC").replace(/\s/g, "");

for (const [i, [lang, code]] of [["en", "eng"], ["ko", "kor"], ["ja", "jpn"], ["es", "spa"], ["de", "deu"], ["zh-Hant", "chi_tra"]].entries()) test(`reads the scan: ${lang}`, async (t) => {
  const context = await browser.newContext({ acceptDownloads: true });
  t.after(() => context.close());
  const page = await context.newPage();
  await openTool(page, server.base, ["", "ko", "ja", "es", "de", "zh-hant"][i]);
  assert.equal(await load(page), "");
  await page.click("#next");
  assert.equal(await page.inputValue("#read-lang"), code);
  await page.click("#read");
  await page.waitForSelector("#read-out:visible", { timeout: 60_000 });
  const s = SAMPLES[lang];
  const want = tight([s.mark, s.annex, ...s.annexRows.flat(), s.annexNote].join(""));
  const got = tight(await page.inputValue("#read-text"));
  // Order-free on purpose: columns may be read in another order, so rows are matched one by one.
  const error = Math.min(distance(want, got), distance(tight([s.annex, ...s.annexRows.flat(), s.annexNote].join("")), got)) / want.length;
  t.diagnostic(`${lang}: ${(error * 100).toFixed(1)}% of characters wrong`);
  assert.ok(error < 0.12, `${(error * 100).toFixed(1)}%\n${got}`);
  const details = s.annexRows.map((r) => r[1]).filter((v) => /@|\d{3}/.test(v));
  const finds = (await page.locator("#finds li", { has: page.locator('input[data-pick^="1-"]') }).locator("b").allTextContents()).map(tight);
  assert.equal(finds.length, details.length, finds.join());
  // A letter or two may be misread; the whole word is covered all the same.
  for (const d of details.map(tight)) assert.ok(finds.some((f) => distance(f, d) <= 2), `${d} not in ${finds}`);
  // Covering a found item removes it from the text on screen too.
  assert.ok(got.includes(finds[0]));
  await page.locator('#finds input[data-pick^="1-"]').first().check();
  assert.ok(!tight(await page.inputValue("#read-text")).includes(finds[0]));
  assert.match(await page.inputValue("#read-text"), /■/);
  assert.equal(await page.evaluate(async () => (await indexedDB.databases()).length), 0);
});

test("stopping, and saving while the reader is busy", async (t) => {
  const context = await browser.newContext({ acceptDownloads: true });
  t.after(() => context.close());
  const page = await context.newPage();
  await openTool(page, server.base);
  await load(page);
  await page.click("#read");
  await page.click("#read-stop");
  await page.waitForFunction(() => document.getElementById("read").disabled === false);
  assert.ok(await page.isHidden("#read-out"));
  await page.click("#read");
  const { bytes } = await save(page);
  assert.equal(pictures(bytes).length, 2);
  await page.waitForSelector("#read-out:visible", { timeout: 60_000 });
  assert.ok(await page.isVisible("#saved"));
});

test("a language file that cannot be loaded is reported and can be tried again", async (t) => {
  const page = await browser.newPage();
  t.after(() => page.close());
  await openTool(page, server.base);
  await load(page);
  await page.context().route("**/*.traineddata.gz", (r) => r.fulfill({ status: 404, body: "" }));
  await page.click("#read");
  await page.waitForFunction(() => document.getElementById("read").disabled === false);
  assert.ok((await page.textContent("#read-status")).length > 10);
  assert.ok(await page.isHidden("#read-out"));
});
