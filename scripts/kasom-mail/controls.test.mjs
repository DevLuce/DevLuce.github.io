/** Proof that security.test.mjs would notice a leak, and that each layer holds without the other. Protections are switched off
 *  only in what the test server sends, never in the files. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { attempts, baseAttempt } from "./hostile.mjs";
import { asFile, BROWSER, launch, load, openTool, startServer, startTrap, WORK } from "./lib.mjs";
import { makeEml } from "./make.mjs";
import { watch } from "./watch.mjs";

let browser;
before(async () => (browser = await launch()));
after(() => browser.close());

const swap = (text, from, to) => {
  assert.equal(text.split(from).length, 2, `control still fits the code: ${from}`);
  return text.replace(from, () => to);
};
/** off: which protections are missing. "clean" the sanitizer, "inner" the frame's policy, "sandbox", "outer" the page's policy, "sheet" the rebuilt print copy. */
const without = (...off) => (pathname, text) => {
  if (pathname.endsWith("/sanitize.js")) {
    if (off.includes("clean")) text = swap(text, "return { page, frame: frameFor(page),", 'return { page: html, frame: `<!DOCTYPE html>${INNER}` + html,').replace("INNER}", off.includes("inner") ? '""}' : '`<meta http-equiv="Content-Security-Policy" content="${FRAME_POLICY}">`}');
    else if (off.includes("inner")) text = swap(text, '<meta http-equiv="Content-Security-Policy" content="${FRAME_POLICY}">', "");
  }
  if (pathname.endsWith("/app.js") && off.includes("sandbox")) text = swap(text, 'frame.setAttribute("sandbox", "");', "");
  if (pathname.endsWith("/sheet.js") && off.includes("sheet")) text = swap(text, 'rebuild(new DOMParser().parseFromString(page, "text/html").body)', 'Object.assign(document.createElement("div"), { innerHTML: page })');
  if (/^\/kasom-mail\/(?:[\w-]+\/)?$/.test(pathname) && off.includes("outer")) text = text.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, "").replace(/<meta http-equiv="x-dns-prefetch-control"[^>]*>/, "");
  return text;
};

/** Opens every attempt on a fresh page and lists what got through: { requests, scripts, connections, stopped } */
async function run(off, { print = false } = {}) {
  const [server, trap] = [await startServer({ change: without(...off) }), await startTrap()];
  const requests = [], scripts = [], connections = [], stopped = [];
  const page = await browser.newPage();
  const seen = await watch(page, server.base);
  for (const [name, html] of [...attempts(trap.host), baseAttempt(trap.host)]) {
    trap.reset();
    seen.outside.length = 0;
    await openTool(page, server.base, "ko");
    const before = (await seen.result()).dialogs;
    await load(page, asFile("a.eml", makeEml({ subject: name, html, attachments: [] })));
    if (print) {
      await page.evaluate(() => (window.print = () => {}));
      await page.click("#print").catch(() => {});
      await page.emulateMedia({ media: "print" });
    }
    await page.waitForTimeout(150);
    const r = await seen.result();
    if (print) await page.emulateMedia({ media: "screen" });
    // The server's own list decides: Chromium also announces requests that a policy then stops.
    if (trap.hits.length) requests.push(name);
    else if (seen.outside.length) stopped.push(name);
    if (r.ran.length || r.dialogs > before) scripts.push(name);
    if (trap.connections && !trap.hits.length) connections.push(name);
  }
  await page.close();
  server.close();
  trap.close();
  const result = { off, print, requests, scripts, connections, stopped };
  fs.mkdirSync(path.join(WORK, "controls"), { recursive: true });
  fs.writeFileSync(path.join(WORK, "controls", `${BROWSER}-${off.join("+") || "none"}${print ? "-print" : ""}.json`), JSON.stringify(result, null, 1));
  return result;
}

test("A everything off: the same attempts do get through", { timeout: 170_000 }, async (t) => {
  const r = await run(["clean", "inner", "sandbox", "outer"]);
  t.diagnostic(`got through ${r.requests.length} requests: ${r.requests.join(" ")}`);
  t.diagnostic(`scripts ran ${r.scripts.length}: ${r.scripts.join(" ")}`);
  t.diagnostic(`connections only: ${r.connections.join(" ")}`);
  const quiet = attempts("x").filter(([n, , images, other]) => images + other && !r.requests.includes(n) && !r.connections.includes(n)).map(([n]) => n);
  t.diagnostic(`counted by us but not loaded by this browser: ${quiet.join(" ")}`);
  assert.ok(r.requests.length >= 30);
  assert.ok(r.scripts.length >= 6);
});
test("B sanitizer off: sandbox and both policies hold", { timeout: 170_000 }, async (t) => {
  const r = await run(["clean"]);
  t.diagnostic(JSON.stringify(r));
  assert.deepEqual([r.requests, r.scripts], [[], []]);
});
test("C sandbox and both policies off: the sanitizer holds alone", { timeout: 170_000 }, async (t) => {
  const r = await run(["inner", "sandbox", "outer"]);
  t.diagnostic(JSON.stringify(r));
  assert.deepEqual([r.requests, r.scripts, r.connections], [[], [], []]);
});
test("D sanitizer and frame policy off: sandbox and page policy", { timeout: 170_000 }, async (t) => {
  const r = await run(["clean", "inner"]);
  t.diagnostic(JSON.stringify(r));
  assert.deepEqual([r.requests, r.scripts], [[], []]);
});
test("E sanitizer and page policy off: sandbox and frame policy", { timeout: 170_000 }, async (t) => {
  const r = await run(["clean", "outer"]);
  t.diagnostic(JSON.stringify(r));
  assert.deepEqual([r.requests, r.scripts], [[], []]);
});
test("F print sheet as raw HTML, page policy off: gets through", { timeout: 170_000 }, async (t) => {
  const r = await run(["clean", "sheet", "outer"], { print: true });
  t.diagnostic(`requests ${r.requests.length}: ${r.requests.join(" ")}; scripts ${r.scripts.length}: ${r.scripts.join(" ")}`);
  assert.ok(r.requests.length >= 15);
  assert.ok(r.scripts.length >= 1);
});
test("G print sheet as raw HTML, page policy on: the policy holds", { timeout: 170_000 }, async (t) => {
  const r = await run(["clean", "sheet"], { print: true });
  t.diagnostic(JSON.stringify(r));
  // No policy can stop <meta refresh> or a preconnect hint in our own page. That is why the sheet is rebuilt, not pasted.
  assert.deepEqual([r.requests.filter((n) => n !== "refresh"), r.scripts], [[], []]);
});
test("H sanitizer and page policy off, print sheet still rebuilt: the rebuild holds alone", { timeout: 170_000 }, async (t) => {
  const r = await run(["clean", "outer"], { print: true });
  const plain = await run(["clean", "outer"]);
  t.diagnostic(JSON.stringify(r));
  assert.deepEqual([r.requests.filter((n) => !plain.requests.includes(n)), r.scripts], [[], []]);
});
