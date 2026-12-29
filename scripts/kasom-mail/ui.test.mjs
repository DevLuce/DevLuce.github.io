/** Layout in six languages, keyboard, names for screen readers, dropping files, links between pages. KM_BROWSER=webkit for the second browser. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { PAGES } from "../i18n/kasom-mail.mjs";
import { asFile, BROWSER, launch, load, mailFrame, openTool, PUBLIC_MAILS, ROOT, SEGS, startServer } from "./lib.mjs";
import { makeEml } from "./make.mjs";
import { STATES } from "./states.mjs";

const AXE = process.env.KM_AXE || path.join(PUBLIC_MAILS, "../npm/src/axe-core-4.14.1/axe.min.js");
let server, browser;
before(async () => ((server = await startServer()), (browser = await launch())));
after(async () => (await browser.close(), server.close()));
async function fresh(t, options = {}, seg = "") {
  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 }, ...options });
  t.after(() => context.close());
  const page = await context.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  page.on("console", (m) => page.errors.push(m.text()));
  await openTool(page, server.base, seg);
  return page;
}

/** Elements whose text is wider than their box, or that stick out of the window. */
const spill = () => {
  const out = [];
  const width = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > width) out.push(`page ${document.documentElement.scrollWidth} > ${width}`);
  for (const e of document.querySelectorAll("body *")) {
    if (!e.checkVisibility() || e.closest(".km-sr, .km-skip, #print-sheet, svg")) continue;
    const r = e.getBoundingClientRect();
    const name = `${e.localName}.${e.className}#${e.id}`;
    if (r.width && (r.right > width + 1 || r.left < -1)) out.push(`${name} out of the window`);
    const s = getComputedStyle(e);
    if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && !/auto|scroll/.test(s.overflowX) && s.display !== "inline") out.push(`${name} cut ${e.scrollWidth} > ${e.clientWidth}`);
    if (e.matches("button, #error, #notes li, #blocked p, .km-chip *") && e.scrollHeight > e.clientHeight + 1) out.push(`${name} cut below`);
  }
  return out;
};
const hard = { subject: `Sehrlangesbetreffwortohneleerzeichen${"x".repeat(200)}`, from: ["Ein sehr langer Name ".repeat(5), "long-address-without-any-breaks-in-it-at-all@example.com"], to: Array.from({ length: 60 }, (_, i) => [`Person ${i}`, `person-${i}@example.com`]), date: Date.UTC(2026, 11, 8), text: "t", html: `<p>x</p><a href="https://example.com/${"path/".repeat(80)}">${"l".repeat(300)}</a><img src="http://track.example.com/a.gif">`, attachments: [...Array.from({ length: 12 }, (_, i) => ({ name: `${"긴이름".repeat(18)}-${i}.pdf`, bytes: [1] })), { name: "setup.exe", bytes: [1] }] };

for (const seg of SEGS)
  test(`${seg || "en"}: nothing overflows or is cut, phone and desktop, light and dark`, async (t) => {
    let checked = 0;
    for (const width of [390, 1280])
      for (const colorScheme of ["light", "dark"]) {
        const page = await fresh(t, { viewport: { width, height: 844 }, colorScheme }, seg);
        const step = async (what) => {
          assert.deepEqual(await page.evaluate(spill), [], `${what} ${width} ${colorScheme}`);
          checked++;
        };
        await step("start");
        await page.click(".km-lang summary");
        await step("language menu");
        await page.keyboard.press("Escape");
        assert.equal(await load(page), "");
        await step("sample");
        await page.click("#links-title");
        await page.check('[name="view"][value="text"]', { force: true });
        await step("links and text");
        assert.equal(await load(page, asFile("long.eml", makeEml(hard))), "");
        await page.click("#links-title");
        await step("long names");
        for (const bad of [["a.pdf", "x"], ["a.msg", "x"], ["a.eml", ""]]) assert.ok(await load(page, asFile(...bad)));
        await step("error");
        await page.setInputFiles("#file", Array.from({ length: 21 }, (_, i) => asFile(`${"long name ".repeat(9)}${i}.eml`, "x")));
        await step("queue");
        // The mail itself must fit too.
        await load(page);
        const frame = await mailFrame(page);
        assert.ok(await frame.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "sample fits its frame");
        assert.deepEqual(page.errors, []);
      }
    t.diagnostic(`${BROWSER}: ${checked} states`);
  });

test("every message about a file fits a phone screen in six languages", { timeout: 120_000 }, async (t) => {
  await Promise.all(SEGS.map(async (seg) => {
    const page = await fresh(t, { viewport: { width: 390, height: 844 } }, seg);
    const { ui } = Object.values(PAGES).find((p) => p.seg === seg);
    for (const [name, file, expected, where] of STATES) {
      const error = await load(page, file);
      assert.equal(!!error, where === "#error", `${seg} ${name}: ${error}`);
      const shown = page.locator(where);
      assert.deepEqual((await shown.allTextContents()).filter(Boolean), expected(ui), `${seg} ${name}`);
      for (const box of await shown.all()) assert.ok(await box.isVisible());
      assert.deepEqual(await page.evaluate(spill), [], `${seg} ${name}`);
      if (name.startsWith("calendar")) assert.equal((await page.locator("#fields dt").allTextContents()).includes(ui.date), !name.includes("no-date"), `${seg} ${name}`);
    }
    assert.deepEqual(page.errors, []);
  }));
  t.diagnostic(`${BROWSER}: ${STATES.length} states × ${SEGS.length} languages at 390 px`);
});

test("the sample button is one line on a phone in every language", async (t) => {
  for (const seg of SEGS) {
    const page = await fresh(t, { viewport: { width: 390, height: 844 } }, seg);
    const m = await page.locator("[data-sample]").first().evaluate((e) => {
      const range = document.createRange();
      range.selectNodeContents(e);
      const text = range.getBoundingClientRect();
      const row = e.parentElement.getBoundingClientRect();
      return { lines: new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size, text: +text.width.toFixed(1), button: +e.getBoundingClientRect().width.toFixed(1), height: +e.getBoundingClientRect().height.toFixed(1), row: +row.width.toFixed(1) };
    });
    t.diagnostic(`${BROWSER} ${seg || "en"}: ${JSON.stringify(m)}`);
    assert.equal(m.lines, 1, seg);
  }
});

test("axe: no accessibility violations in six languages, light and dark, every state", { timeout: 120_000 }, async (t) => {
  let runs = 0;
  for (const seg of SEGS)
    for (const colorScheme of ["light", "dark"]) {
      const page = await fresh(t, { colorScheme, viewport: { width: seg.length % 2 ? 390 : 1280, height: 844 } }, seg);
      const check = async (state) => {
        await page.evaluate(fs.readFileSync(AXE, "utf8"));
        const found = await page.evaluate(async () => (await axe.run(document, { iframes: false, resultTypes: ["violations"] })).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" ")}`));
        assert.deepEqual(found, [], `${seg || "en"} ${colorScheme} ${state}`);
        runs++;
      };
      await check("start");
      await load(page);
      await page.click("#links-title");
      await check("sample");
      await load(page, asFile("long.eml", makeEml(hard)));
      await page.check('[name="view"][value="text"]', { force: true });
      await check("text view");
      await load(page, asFile("a.pdf", "x"));
      await check("error");
      await page.setInputFiles("#file", [asFile("a.eml", "x"), asFile("b.eml", "x")]);
      await check("queue");
      await page.close();
    }
  t.diagnostic(`${BROWSER}: ${runs} axe runs, 0 violations`);
});

test("keyboard only: sample, view, attachments, links, print, interest", async (t) => {
  const page = await fresh(t);
  const active = () => page.evaluate(() => document.activeElement.id || document.activeElement.className || document.activeElement.localName);
  const Tab = BROWSER === "webkit" ? "Alt+Tab" : "Tab"; // Safari's key for reaching every control
  await page.keyboard.press(Tab);
  assert.equal(await active(), "km-skip");
  await page.keyboard.press("Enter");
  await page.keyboard.press(Tab);
  assert.equal(await active(), "choose");
  await page.keyboard.press(Tab);
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.activeElement.id === "mail");
  const order = [];
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press(Tab);
    order.push(await page.evaluate(() => { const e = document.activeElement; return e.id || e.name || e.title || e.localName; }));
    if (order.at(-1) === "view") {
      await page.keyboard.press("ArrowRight");
      assert.ok(await page.isVisible("#text"));
      await page.keyboard.press("ArrowLeft");
      assert.ok(await page.isHidden("#text"));
    }
    if (order.at(-1) === "links-title") {
      await page.keyboard.press("Enter");
      assert.ok(await page.isVisible("#links"));
    }
  }
  assert.deepEqual(order.slice(0, 4), ["view", "print", "button", "zip"]);
  assert.match(order[4], /^Download logo\.png$/);
  assert.equal(order[6], "links-title");
  await page.focus("#interest");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.getElementById("interest-status").textContent); // not counted on this host, and says so
  assert.equal(await page.textContent("#interest-status"), PAGES.en.ui.ctaFail);
  assert.deepEqual(page.errors, []);
});

test("dropping files anywhere on the page opens them; dropping text does nothing", async (t) => {
  const page = await fresh(t);
  const drop = (n) => page.evaluateHandle(async (n) => {
    const bytes = await (await fetch("/kasom-mail/assets/samples/en.eml")).arrayBuffer();
    const dt = new DataTransfer();
    for (let i = 0; i < n; i++) dt.items.add(new File([bytes], `${i}.eml`));
    return dt;
  }, n);
  await page.dispatchEvent("body", "dragenter", { dataTransfer: await drop(1) });
  assert.ok(await page.evaluate(() => document.getElementById("tool").classList.contains("is-over")));
  await page.dispatchEvent("footer", "drop", { dataTransfer: await drop(1) });
  await page.waitForSelector("#mail:visible");
  assert.ok(await page.isHidden("#sample-tag"));
  await page.dispatchEvent("body", "drop", { dataTransfer: await drop(3) });
  assert.equal(await page.locator("#queue li").count(), 3);
  assert.equal(await page.evaluate(() => document.activeElement.id), "queue-title");
  assert.ok(await page.isHidden("#mail"));
  await page.dispatchEvent("body", "drop", { dataTransfer: await page.evaluateHandle(() => { const dt = new DataTransfer(); dt.setData("text/plain", "x"); return dt; }) });
  assert.equal(await page.locator("#queue li").count(), 3);
});

test("a slow answer for the first file never replaces the second", async (t) => {
  const page = await fresh(t);
  const big = makeEml({ subject: "first", text: "x ".repeat(4_000_000) });
  await page.setInputFiles("#file", asFile("1.eml", big));
  await page.setInputFiles("#file", asFile("2.eml", makeEml({ subject: "second", text: "t" })));
  await page.waitForSelector("#mail:visible");
  await page.waitForTimeout(600);
  assert.equal(await page.textContent("#subject"), "second");
});

test("signed mail, odd items and risky names are explained in words", async (t) => {
  const page = await fresh(t, {}, "ko");
  const ui = PAGES.ko.ui;
  await load(page, asFile("a.eml", "Subject: s\r\nContent-Type: multipart/signed; boundary=x\r\n\r\n--x\r\nContent-Type: text/plain\r\n\r\nhi\r\n--x\r\nContent-Type: application/pkcs7-signature; name=smime.p7s\r\n\r\nAA\r\n--x--\r\n"));
  assert.deepEqual(await page.locator("#notes li").allTextContents(), [ui.signed]);
  await load(page, asFile("a.eml", makeEml(hard)));
  const chip = page.locator("#files button").last();
  assert.match(await chip.textContent(), new RegExp(ui.risky));
  assert.equal(await page.locator(".km-chip__warn").count(), 1);
});

test("pages: 301 from /en, 7 hreflang lines, canonical, sitemap, hub card, language links", async (t) => {
  for (const url of ["/kasom-mail/en", "/kasom-mail/en/"]) {
    const r = await fetch(server.base + url, { redirect: "manual" });
    assert.deepEqual([r.status, r.headers.get("location")], [301, "/kasom-mail/"]);
  }
  const site = "https://devluce-studio.web.app/kasom-mail/";
  const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  for (const p of Object.values(PAGES)) {
    const url = site + (p.seg ? `${p.seg}/` : "");
    const html = fs.readFileSync(path.join(ROOT, "kasom-mail", p.seg, "index.html"), "utf8");
    assert.equal([...html.matchAll(/<link rel="alternate" hreflang=/g)].length, 7);
    assert.ok(html.includes(`<link rel="canonical" href="${url}" />`));
    assert.equal(sitemap.split(`<loc>${url}</loc>`).length, 2);
    const hub = fs.readFileSync(path.join(ROOT, p.seg, "index.html"), "utf8");
    assert.ok(hub.includes(`href="/kasom-mail/${p.seg ? `${p.seg}/` : ""}#workbench-tool"`));
    assert.ok(hub.includes("kasom-mail-thumb.webp"));
  }
  const page = await fresh(t, { locale: "ko-KR" });
  assert.equal(await page.getAttribute("html", "lang"), "en", "?lang=en is kept although the browser is Korean");
  await page.click(".km-lang summary");
  await page.click('.km-lang nav a[hreflang="de"]');
  await page.waitForURL("**/kasom-mail/de/");
  for (const slug of ["redact", "compress", "compare"]) assert.equal((await fetch(`${server.base}/kasom-${slug}/de/`)).status, 200);
});
