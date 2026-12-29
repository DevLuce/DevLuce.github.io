/** Hostile mails in all three formats, looked at as HTML, as text and as the printed sheet. Nothing may run, and nothing may reach
 *  the trap server, which really listens. KM_BROWSER=webkit for the second browser. See controls.test.mjs for the proof that
 *  these checks notice a leak. */
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { attempts, baseAttempt, together } from "./hostile.mjs";
import { asFile, BROWSER, launch, load, mailFrame, openTool, startServer, startTrap } from "./lib.mjs";
import { GIF, MAKERS } from "./make.mjs";
import { watch } from "./watch.mjs";

let server, trap, browser;
before(async () => {
  [server, trap] = [await startServer(), await startTrap()];
  browser = await launch();
});
after(async () => {
  await browser.close();
  server.close();
  trap.close();
});

const number = (s) => +(/\d+/.exec(s || "")?.[0] || 0);
const mailOf = (html, more = {}) => ({ subject: "<img src=x onerror=alert(1)>", from: ["<b>Rowan</b>", "rowan@example.com"], to: [["Harper", "harper@example.com"]], date: Date.UTC(2026, 11, 8), text: `VISIBLE-TEXT ${html}`, html, attachments: [{ name: '"><img src=x onerror=alert(1)>.gif', bytes: GIF, cid: "pic", type: "image/gif" }], ...more });

for (const format of ["eml", "msg", "tnef"]) {
  const [fileName, make] = MAKERS[format];
  test(`${format}: every attempt alone, in three views`, { timeout: 170_000 }, async (t) => {
    trap.reset();
    const page = await browser.newPage();
    const seen = await watch(page, server.base);
    await openTool(page, server.base, "ko");
    await page.evaluate(() => (window.print = () => (window.__sheets = (window.__sheets || 0) + 1)));
    const list = [...attempts(trap.host), baseAttempt(trap.host)];
    for (const [name, html, images, other] of list) {
      const error = await load(page, asFile(fileName, make(mailOf(name === "base" ? html : `VISIBLE-TEXT ${html}`))));
      assert.equal(error, "", `${name} opens`);
      const frame = await mailFrame(page);
      await frame.evaluate(() => scrollTo(0, 1e6));
      const shown = await page.evaluate(() => ({ images: document.getElementById("blocked-images").textContent, other: document.getElementById("blocked-other").textContent, files: document.querySelectorAll("#files li").length, sandbox: document.querySelector("#frame-box iframe").getAttribute("sandbox") }));
      assert.deepEqual([name, number(shown.images), number(shown.other)], [name, images, other], "the numbers shown are what was taken out");
      assert.equal(shown.files, 1);
      assert.equal(shown.sandbox, "");
      await page.check('[name="view"][value="text"]', { force: true });
      assert.equal(await page.evaluate(() => document.getElementById("text").childElementCount), 0);
      assert.match(await page.textContent("#text"), name === "base" ? /VISIBLE/ : /^VISIBLE-TEXT/);
      await page.click("#print");
      await page.waitForFunction((n) => window.__sheets === n, list.findIndex(([n]) => n === name) + 1);
      await page.emulateMedia({ media: "print" });
      const sheet = await page.evaluate(() => {
        const s = document.getElementById("print-sheet");
        const all = [...s.querySelectorAll("*")];
        return {
          attributes: [...new Set(all.flatMap((e) => [...e.attributes].map((a) => a.name)))],
          tags: [...new Set(all.map((e) => e.localName))],
          pictures: [...s.querySelectorAll("img")].filter((i) => !i.src.startsWith("data:image/")).length,
          covered: getComputedStyle(s).position,
          mail: document.getElementById("mail").getClientRects().length + document.getElementById("tool").getClientRects().length,
          own: ["mail", "print", "km-data", "file"].every((id) => document.getElementById(id) && !s.contains(document.getElementById(id))) && typeof document.querySelectorAll === "function",
        };
      });
      assert.deepEqual(sheet.attributes.filter((a) => !["alt", "width", "height", "src", "colspan", "rowspan", "align", "border", "start", "dir", "data-wide"].includes(a)), [], name);
      for (const bad of ["style", "script", "svg", "math", "form", "a", "iframe", "input", "link", "meta", "object"]) assert.ok(!sheet.tags.includes(bad), `${name}: <${bad}> in the sheet`);
      assert.deepEqual([sheet.pictures, sheet.covered, sheet.mail, sheet.own], [0, "static", 0, true], name);
      await page.emulateMedia({ media: "screen" });
      await page.evaluate(() => dispatchEvent(new Event("afterprint")));
      assert.equal(await page.evaluate(() => document.getElementById("print-sheet").childNodes.length + document.body.classList.contains("is-printing")), 0, "emptied after printing");
    }
    await page.waitForTimeout(500);
    const result = await seen.result();
    assert.deepEqual(result, { ran: [], dialogs: 0, popups: 0, outside: [], errors: [] });
    assert.deepEqual([trap.hits, trap.connections], [[], 0]);
    t.diagnostic(`${BROWSER}: ${list.length} attempts × HTML, text, print: 0 scripts, 0 browser requests, 0 trap requests, 0 trap connections`);
    await page.close();
  });

  test(`${format}: all attempts in one mail; page still ours`, async () => {
    trap.reset();
    const page = await browser.newPage();
    const seen = await watch(page, server.base);
    await openTool(page, server.base, "ko");
    const html = together(attempts(trap.host).filter(([n]) => !["mutation", "mutation-2", "noscript", "style-end"].includes(n)));
    assert.equal(await load(page, asFile(fileName, make(mailOf(html)))), "");
    await mailFrame(page);
    // The mail tried to cover and hide the page; ours must look and work as before.
    assert.ok(await page.isVisible("#subject"));
    assert.equal(await page.textContent("#subject"), "<img src=x onerror=alert(1)>");
    const top = await page.evaluate(() => {
      scrollTo(0, 0);
      const r = document.querySelector(".km-word").getBoundingClientRect();
      return document.elementFromPoint(r.x + 5, r.y + 5).closest(".km-word") !== null;
    });
    assert.ok(top);
    await page.waitForTimeout(400);
    assert.deepEqual(await seen.result(), { ran: [], dialogs: 0, popups: 0, outside: [], errors: [] });
    assert.deepEqual([trap.hits, trap.connections], [[], 0]);
    await page.close();
  });
}

test("links: no click opens anything; the real address is shown as text and can be copied", async () => {
  trap.reset();
  const context = await browser.newContext(BROWSER === "chromium" ? { permissions: ["clipboard-read", "clipboard-write"] } : {});
  const page = await context.newPage();
  const seen = await watch(page, server.base);
  await openTool(page, server.base);
  const T = `http://${trap.host}`;
  await load(page, asFile("a.eml", MAKERS.eml[1](mailOf(`<p><a id="one" href="${T}/shown?a=1&amp;b=2" target="_blank">www.bank.example</a></p><p><a href="mailto:rowan@example.com">write</a></p><p><a href="java\nscript:alert(1)">run</a></p><p><a href="file:///etc/passwd">file</a></p>`))));
  const frame = await mailFrame(page);
  const link = frame.locator("a").first();
  for (const options of [{}, { modifiers: ["Meta"] }, { modifiers: ["Control"] }, { modifiers: ["Shift"] }, { button: "middle" }]) await link.click(options);
  assert.equal(await frame.locator("a[href]").count(), 0);
  assert.equal(await link.getAttribute("title"), `${T}/shown?a=1&b=2`);
  await page.click("#links-title");
  assert.deepEqual(await page.locator("#links code").allTextContents(), [`${T}/shown?a=1&b=2`, "mailto:rowan@example.com"]);
  assert.equal(await page.locator("#links bdi").first().textContent(), "www.bank.example");
  assert.equal(await page.locator("#links a").count(), 0);
  await page.locator("#links button").first().click();
  await page.waitForFunction(() => document.getElementById("links-status").textContent);
  if (BROWSER === "chromium") assert.equal(await page.evaluate(() => navigator.clipboard.readText()), `${T}/shown?a=1&b=2`);
  await page.waitForTimeout(400);
  assert.deepEqual(await seen.result(), { ran: [], dialogs: 0, popups: 0, outside: [], errors: [] });
  assert.deepEqual([trap.hits, trap.connections], [[], 0]);
  await context.close();
});

test("pictures of the mail itself are shown, on screen and in print", async () => {
  const page = await browser.newPage();
  await openTool(page, server.base);
  for (const format of ["eml", "msg", "tnef"]) {
    const [name, make] = MAKERS[format];
    await load(page, asFile(name, make(mailOf(`<img src="cid:pic" width="20" height="20"><img src="CID:pic"><div style="background:url(cid:pic);width:9px;height:9px">x</div><img src="cid:gone" alt="gone">`))));
    const frame = await mailFrame(page);
    assert.deepEqual(await frame.evaluate(() => [...document.images].map((i) => [i.src.slice(0, 15), i.complete && i.naturalWidth])), [["data:image/gif;b", 1], ["data:image/gif;b", 1], ["data:image/gif;b", 1]].map(([a, b]) => [a.slice(0, 15), b]));
    assert.match(await frame.evaluate(() => getComputedStyle(document.querySelector("div")).backgroundImage), /^url\("data:image\/gif/);
    await page.evaluate(() => (window.print = () => {}));
    await page.click("#print");
    await page.waitForFunction(() => document.querySelectorAll("#print-sheet img").length === 2);
    assert.match(await page.textContent("#print-sheet"), /\[gone\]/);
    assert.equal(await page.isHidden("#blocked"), true, "nothing outside, so no note");
  }
  await page.close();
});
