/** The pages that now point here: the hub, Kasom Compress and Kasom Compare still work and their links arrive. */
import assert from "node:assert/strict";
import path from "node:path";
import { after, before, test } from "node:test";
import { FIX, launch, SEGS, startServer } from "./lib.mjs";

let server, browser;
before(async () => ((server = await startServer()), (browser = await launch())));
after(async () => (await browser.close(), server.close()));

for (const seg of SEGS) test(`hub, Compress and Compare: ${seg || "en"}`, async (t) => {
  for (const width of [390, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    t.after(() => context.close());
    // Pages outside /kasom-redact/ load the shared analytics file; nothing may leave this machine during a test.
    await context.route((url) => !url.href.startsWith(server.base), (r) => r.abort());
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const from of ["", "kasom-compress/", "kasom-compare/"]) {
      await page.goto(`${server.base}/${from}${seg ? `${seg}/` : ""}${seg ? "" : "?lang=en"}`);
      assert.ok((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `${from} is too wide at ${width}`);
      const links = page.locator('a[href*="/kasom-redact/"]');
      const count = await links.count();
      assert.ok(from ? count === 1 : count >= 2, `${from || "hub"}: ${count} links`);
      const href = await links.first().getAttribute("href");
      assert.ok(href.startsWith(`/kasom-redact/${seg ? `${seg}/` : ""}`), href);
      await links.first().scrollIntoViewIfNeeded();
      await links.first().click();
      await page.waitForSelector("html[data-ready]");
      assert.equal(await page.getAttribute("html", "lang"), { "": "en", "zh-hant": "zh-Hant" }[seg] || seg);
    }
    assert.deepEqual(errors, []);
  }
});

test("Kasom Compress still compresses a picture", async (t) => {
  const page = await browser.newPage();
  t.after(() => page.close());
  await page.route((url) => !url.href.startsWith(server.base) && !/^(blob|data):/.test(url.href), (r) => r.abort());
  await page.goto(`${server.base}/kasom-compress/?lang=en`);
  await page.setInputFiles('#kasom-compress-tool [data-role="file-input"]', path.join(FIX, "photo.png"));
  await page.waitForFunction(() => /photo/.test(document.getElementById("kasom-compress-tool").textContent), null, { timeout: 20_000 });
  assert.match(await page.textContent("#kasom-compress-tool"), /Download/);
});
