/** What leaves the browser and what stays on the device: nothing, through every step including text reading. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { drag, FIX, launch, load, openTool, save, startServer } from "./lib.mjs";

let server, browser;
before(async () => ((server = await startServer()), (browser = await launch())));
after(async () => (await browser.close(), server.close()));

const stored = (page) =>
  page.evaluate(async () => ({
    local: localStorage.length,
    session: sessionStorage.length,
    cookies: document.cookie,
    databases: (await indexedDB.databases()).length,
    caches: globalThis.caches ? (await caches.keys()).length : 0,
    workers: navigator.serviceWorker ? (await navigator.serviceWorker.getRegistrations()).length : 0,
    files: await (async () => {
      let n = 0;
      try { for await (const _ of (await navigator.storage.getDirectory()).keys()) n++; } catch { /* not offered here */ }
      return n;
    })(),
  }));
const NOTHING = { local: 0, session: 0, cookies: "", databases: 0, caches: 0, workers: 0, files: 0 };

test("open, sample, cover, read, save, change language: no outside request, no upload, nothing stored", async (t) => {
  const context = await browser.newContext({ acceptDownloads: true });
  t.after(() => context.close());
  const page = await context.newPage();
  const outside = [], said = [], sockets = [];
  context.on("request", (r) => /^(blob|data):/.test(r.url()) || r.url().startsWith(server.base) || outside.push(r.url()));
  page.on("console", (m) => said.push(m.text()));
  page.on("pageerror", (e) => said.push(e.message));
  page.on("websocket", (w) => sockets.push(w.url()));
  page.on("dialog", (d) => d.accept());
  await openTool(page, server.base);
  assert.equal(await load(page), ""); // sample
  assert.ok(!server.log.some((r) => /tesseract/.test(r.url)), "the reader waits until it is asked for");

  // A file whose name and contents would be easy to recognise anywhere.
  const odd = path.join(FIX, "Zubrowka-Kwillfather <img src=x onerror=alert(1)>.pdf");
  fs.copyFileSync(path.join(FIX, "full.pdf"), odd);
  assert.equal(await load(page, odd), "");
  await page.locator("#finds input").first().check();
  await drag(page, 0.1, 0.3, 0.4, 0.4);
  const from = server.log.length;
  await page.selectOption("#read-lang", "eng");
  await page.click("#read");
  await page.waitForSelector("#read-out:visible", { timeout: 60_000 });
  const reader = server.log.slice(from).map((r) => r.url);
  assert.deepEqual(reader.filter((u) => /traineddata/.test(u)).map((u) => path.basename(u)), ["eng.traineddata.gz"], "only the chosen language");
  await save(page);
  assert.deepEqual(await stored(page), NOTHING);
  assert.ok(!(await page.content()).includes("Kwillfather"));

  await page.click(".kr-lang summary");
  await Promise.all([page.waitForURL(/\/ko\//), page.click('.kr-lang a[lang="ko"]')]);
  await page.waitForSelector("html[data-ready]");
  assert.equal(await load(page), "");
  await page.click('.lang-switch--footer a[lang="ja"]');
  await page.waitForURL(/\/ja\//);
  await page.goBack();
  for (const p of ["privacy", "support"]) await page.goto(`${server.base}/kasom-redact/ko/${p}/`);
  assert.deepEqual(await stored(page), NOTHING);
  assert.deepEqual(await context.cookies(), []);
  await page.close({ runBeforeUnload: false });
  await new Promise((ok) => setTimeout(ok, 300));

  assert.deepEqual({ outside, said, sockets }, { outside: [], said: [], sockets: [] });
  assert.deepEqual([...new Set(server.log.map((r) => r.method))], ["GET"]);
  assert.equal(server.log.reduce((n, r) => n + r.bytes, 0), 0, "bytes sent");
  assert.deepEqual(server.log.filter((r) => r.headers.cookie), []);
  assert.deepEqual([...new Set(server.log.map((r) => new URL(r.url, "http://x").search))].sort(), ["", "?lang=en"]);
  assert.ok(!/Zubrowka|Kwillfather|quill|555-0199|Harbor/i.test(server.log.map((r) => r.url + JSON.stringify(r.headers)).join()));
});

test("the page's own rules refuse other origins, also inside the workers", async (t) => {
  const page = await browser.newPage();
  t.after(() => page.close());
  await openTool(page, server.base);
  assert.equal(await page.evaluate(() => fetch("https://example.com/").then(() => "sent", () => "refused")), "refused");
  await page.goto(`${server.base}/kasom-redact/privacy/`);
  const csp = await page.getAttribute('meta[http-equiv="Content-Security-Policy"]', "content");
  assert.match(csp, /connect-src 'self';/);
  for (const file of ["/kasom-redact/assets/ocr-worker.js", "/kasom-compare/assets/vendor/pdfjs-dist-6.5.438/pdf.worker.min.mjs"]) assert.match((await fetch(server.base + file)).headers.get("content-security-policy"), /default-src 'none'.*connect-src 'self'/);
});

test("/kasom-redact/en goes to the English page in one step", async () => {
  for (const url of ["/kasom-redact/en", "/kasom-redact/en/"]) {
    const res = await fetch(server.base + url, { redirect: "manual" });
    assert.equal(res.status, 301);
    assert.equal(res.headers.get("location"), "/kasom-redact/");
  }
  assert.equal((await fetch(`${server.base}/kasom-redact/`, { redirect: "manual" })).status, 200);
});
