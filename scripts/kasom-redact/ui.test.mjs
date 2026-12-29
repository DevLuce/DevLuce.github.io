/** Errors, keyboard, touch, names for screen readers, and layout in six languages. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { boxesOnPage, BROWSER, drag, FIX, launch, load, openTool, pictures, save, SEGS, startServer, strays } from "./lib.mjs";

let server, browser;
before(async () => ((server = await startServer()), (browser = await launch())));
after(async () => (await browser.close(), server.close()));
const at = (n) => path.join(FIX, n);
async function fresh(t, opts = {}, seg = "") {
  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 }, ...opts });
  t.after(() => context.close());
  const page = await context.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  page.on("console", (m) => page.errors.push(m.text()));
  await openTool(page, server.base, seg);
  return page;
}

test("each refused file gets its own reason, and none names the file", async (t) => {
  const page = await fresh(t);
  const seen = new Set();
  for (const f of ["p6.pdf", "locked.pdf", "cut.pdf", "note.pdf", "huge.pdf"]) {
    const text = await load(page, at(f));
    assert.ok(text.length > 15 && !text.includes(f) && !/[{}]/.test(text), text);
    seen.add(text);
    assert.ok(await page.isHidden("#editor"));
  }
  assert.equal(seen.size, 5);
  assert.match(await load(page, at("p6.pdf")), /6/);
  assert.ok((await load(page, at("empty.pdf"))).length > 15);
  assert.ok((await load(page, at("claim.png"))).length > 15);
  await page.dispatchEvent("#tool", "drop", { dataTransfer: await page.evaluateHandle(() => {
    const dt = new DataTransfer();
    for (const n of ["a.pdf", "b.pdf"]) dt.items.add(new File(["%PDF-"], n));
    return dt;
  }) });
  assert.match(await page.textContent("#error"), /one/i);
  assert.equal(await load(page, at("p5.pdf")), "");
  // A refused file leaves the open one alone.
  assert.ok((await load(page, at("p6.pdf"))).length > 15);
  assert.ok(await page.isVisible("#editor"));
  assert.deepEqual(page.errors, []);
});

test("document text is never treated as HTML", async (t) => {
  const page = await fresh(t);
  let dialogs = 0;
  page.on("dialog", (d) => (dialogs++, d.accept()));
  await load(page, at("markup.pdf"));
  await page.locator("#finds input").first().check();
  assert.equal(await page.locator("#tool img, #tool b b, #finds b *").count(), 0);
  assert.match(await page.textContent("#finds"), /bold@example\.com/);
  assert.equal(dialogs, 0);
});

test("dropping a file opens it", async (t) => {
  const page = await fresh(t);
  const data = await page.evaluateHandle(async () => {
    const res = await fetch("/kasom-redact/assets/samples/en.pdf");
    const dt = new DataTransfer();
    dt.items.add(new File([await res.blob()], "a.pdf", { type: "application/pdf" }));
    return dt;
  });
  await page.dispatchEvent("#tool", "drop", { dataTransfer: data });
  await page.waitForSelector("#editor:visible");
});

test("draw, move, resize, undo, redo, delete with the mouse", async (t) => {
  const page = await fresh(t);
  await load(page, at("p5.pdf"));
  await drag(page, 0.2, 0.2, 0.4, 0.3);
  const [a] = await boxesOnPage(page);
  [0.2, 0.2, 0.4, 0.3].forEach((v, i) => assert.ok(Math.abs(a[i] - v) < 0.005));
  await drag(page, 0.3, 0.25, 0.5, 0.45); // inside the box: moves it
  const [b] = await boxesOnPage(page);
  assert.ok(Math.abs(b[0] - 0.4) < 0.005 && Math.abs(b[2] - b[0] - 0.2) < 0.005);
  await drag(page, b[2], b[3], 0.8, 0.7); // corner: resizes it
  const [c] = await boxesOnPage(page);
  assert.ok(Math.abs(c[0] - b[0]) < 0.005 && Math.abs(c[2] - 0.8) < 0.01 && Math.abs(c[3] - 0.7) < 0.01);
  await page.click("#undo");
  assert.deepEqual((await boxesOnPage(page))[0], b);
  await page.keyboard.press("ControlOrMeta+z");
  await page.keyboard.press("ControlOrMeta+z");
  assert.equal((await boxesOnPage(page)).length, 0);
  await page.keyboard.press("ControlOrMeta+Shift+z");
  assert.deepEqual((await boxesOnPage(page))[0], a);
  await page.click("#layer .kr-box");
  await page.click("#delete");
  assert.equal((await boxesOnPage(page)).length, 0);
  // Dragging off the page stops at its edge.
  await drag(page, 0.9, 0.05, 1.2, 0.1);
  assert.ok((await boxesOnPage(page))[0][2] <= 1.0001);
  assert.deepEqual(page.errors, []);
});

test("suggestions are covered only when ticked, on every page", async (t) => {
  const page = await fresh(t);
  await load(page, at("p5.pdf"));
  assert.equal(await page.locator("#finds li").count(), 5);
  assert.equal(await page.locator("#boxes li").count(), 0);
  await page.locator("#finds input").nth(3).check();
  assert.equal(await page.textContent("#page-no"), "4 / 5");
  await page.locator("#finds input").nth(0).check();
  await page.locator("#finds input").nth(0).uncheck();
  await page.click("#review-button");
  assert.equal(await page.locator("#review-pages canvas").count(), 5);
  assert.match(await page.textContent("#review-open"), /4/);
  await page.click("#review-back");
  const list = pictures((await save(page)).bytes);
  assert.equal(list.length, 5);
  const dark = list.map((p) => strays(p, [0.1, 0.05, 0.75, 0.12], 255));
  assert.ok(dark[3] > dark[0] * 2 && Math.max(dark[0], dark[1], dark[2], dark[4]) < dark[3] / 2, dark.join());
});

test("saving without boxes says so, and leaving the review stops the save", async (t) => {
  const page = await fresh(t);
  await load(page, at("p5.pdf"));
  await page.click("#review-button");
  assert.ok(await page.isVisible("#review-empty"));
  let downloads = 0;
  page.on("download", () => downloads++);
  await page.evaluate(() => (document.getElementById("save").click(), document.getElementById("review-back").click()));
  await page.waitForTimeout(1500);
  assert.equal(downloads, 0);
  assert.ok(await page.isHidden("#saved"));
});

test("keyboard only: add, move, resize, remove, tick, save", async (t) => {
  const page = await fresh(t);
  await load(page);
  await page.focus("#add");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.className), "kr-box is-selected");
  const [a] = await boxesOnPage(page);
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Shift+ArrowRight");
  const [b] = await boxesOnPage(page);
  assert.ok(b[0] > a[0] && b[1] > a[1] && b[2] - b[0] > a[2] - a[0]);
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => document.activeElement.id), "add");
  await page.focus("#layer .kr-box");
  await page.keyboard.press("Delete");
  assert.equal((await boxesOnPage(page)).length, 0);
  assert.ok(await page.textContent("#announce"));
  await page.locator("#finds input").first().focus();
  await page.keyboard.press("Space");
  assert.equal((await boxesOnPage(page)).length, 1);
  assert.equal(await page.evaluate(() => document.activeElement.type), "checkbox", "focus stays on the list");
  await page.focus("#review-button");
  await page.keyboard.press("Enter");
  await page.focus("#save");
  const wait = page.waitForEvent("download");
  await page.keyboard.press("Enter");
  await wait;
  await page.waitForSelector("#saved:visible");
  assert.equal(await page.evaluate(() => document.activeElement.id), "saved");
});

test("a finger draws a box", { skip: BROWSER === "webkit" && "Playwright cannot send real touch drags in WebKit" }, async (t) => {
  const page = await fresh(t, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 3 });
  await load(page);
  await page.locator("#layer").scrollIntoViewIfNeeded();
  const r = await page.locator("#layer").boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const send = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: r.x + x * r.width, y: r.y + y * r.height }] });
  const top = await page.evaluate(() => scrollY);
  await send("touchStart", 0.2, 0.3);
  for (const k of [0.32, 0.36, 0.4, 0.45]) await send("touchMove", 0.2 + (k - 0.3) * 3, k);
  await send("touchEnd");
  const [b] = await boxesOnPage(page);
  assert.ok(b && Math.abs(b[0] - 0.2) < 0.02 && Math.abs(b[3] - 0.45) < 0.02, String(b));
  assert.equal(await page.evaluate(() => scrollY), top, "the page does not scroll while drawing");
});

/* ---------- Names and layout, every language ---------- */
const nameless = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("button, a[href], input:not([hidden]), select, textarea, img, canvas, [role=group], [role=region], dialog, nav")]
      .filter((e) => e.checkVisibility())
      .filter((e) => !(e.getAttribute("aria-label") || e.getAttribute("alt") !== null || (e.getAttribute("aria-labelledby") && document.getElementById(e.getAttribute("aria-labelledby"))?.textContent) || [...(e.labels || [])].some((l) => l.textContent.trim()) || (/^(BUTTON|A)$/.test(e.tagName) && e.textContent.trim())))
      .map((e) => e.outerHTML.slice(0, 120))
  );
/** Anything wider than the screen, cut off, or lying on top of a neighbour's text. */
const broken = (page) =>
  page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push(`page is ${document.documentElement.scrollWidth} wide`);
    for (const e of document.querySelectorAll("body *")) {
      if (!e.checkVisibility() || e.closest(".kr-sr, .kr-skip, svg, option, .kr-layer")) continue;
      const r = e.getBoundingClientRect();
      const inScroller = e.closest(".kr-view, .kr-review__body, #finds, #boxes");
      const name = `${e.tagName}#${e.id}.${e.className} "${e.textContent.trim().slice(0, 30)}"`;
      if (!inScroller && r.width && (r.right > innerWidth + 1 || r.left < -1)) out.push(`outside: ${name}`);
      const style = getComputedStyle(e);
      if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && style.display !== "inline" && !/auto|scroll/.test(style.overflowX) && !e.closest(".kr-view") && !e.contains(document.querySelector(".kr-view"))) out.push(`cut: ${name}`);
      if (/hidden|clip/.test(style.overflowY) && e.scrollHeight > e.clientHeight + 1 && e.tagName !== "TEXTAREA") out.push(`cut: ${name}`);
    }
    for (const i of document.querySelectorAll(".kr-shots img")) {
      const r = i.getBoundingClientRect();
      if (Math.abs(r.width / r.height - 1.6) > 0.02) out.push(`stretched or cut: ${i.src}`);
      if (getComputedStyle(i).objectFit !== "fill") out.push(`cropped: ${i.src}`);
    }
    return out;
  });

for (const seg of SEGS) for (const width of [390, 1280]) test(`layout: ${seg || "en"} at ${width}px, light and dark`, async (t) => {
  for (const colorScheme of ["light", "dark"]) {
    const page = await fresh(t, { viewport: { width, height: 850 }, colorScheme }, seg);
    const look = async (where) => {
      assert.deepEqual(await broken(page), [], `${where} ${colorScheme}`);
      assert.deepEqual(await nameless(page), [], `${where} ${colorScheme}`);
    };
    await look("start");
    assert.equal(await load(page), "");
    await page.selectOption("#read-lang", "kor");
    await page.locator("#finds input").first().check();
    await look("editor");
    await page.click("#review-button");
    await look("review");
    await page.click("#review-back");
    await save(page);
    await look("saved");
    assert.ok((await load(page, at("p6.pdf"))).length > 5);
    await look("error");
    const contrast = await page.evaluate(() => {
      const lum = (c) => { const [r, g, b] = c.match(/[\d.]+/g).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const back = (e) => { for (; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (!/, 0\)$|transparent/.test(c)) return c; } return "rgb(255,255,255)"; };
      return [...document.querySelectorAll(".kr-small, .kr-btn:enabled, .kr-badge span, .kr-error, .kr-saved p, .kr-note, footer a, footer span, h1, h2, .kr-hint")].filter((e) => e.checkVisibility() && e.textContent.trim()).map((e) => { const [a, b] = [lum(getComputedStyle(e).color), lum(back(e))].sort((x, y) => y - x); return [(a + 0.05) / (b + 0.05), e.className + e.textContent.slice(0, 20)]; }).filter(([c]) => c < 4.5);
    });
    assert.deepEqual(contrast, []);
    if (["", "ko"].includes(seg)) for (const p of ["privacy", "support"]) {
      await page.evaluate(() => (onbeforeunload = null));
      page.on("dialog", (d) => d.accept());
      await page.goto(`${server.base}/kasom-redact/${seg ? `${seg}/` : ""}${p}/${seg ? "" : "?lang=en"}`);
      await look(p);
    }
    assert.deepEqual(page.errors, []);
  }
});

test("axe finds no accessibility problems in any language, light or dark", { skip: !process.env.KR_AXE && "set KR_AXE to a copy of axe.min.js" }, async (t) => {
  const axe = fs.readFileSync(process.env.KR_AXE, "utf8");
  for (const seg of SEGS) for (const colorScheme of ["light", "dark"]) {
    const page = await fresh(t, { colorScheme, bypassCSP: true }, seg);
    await page.evaluate(axe);
    const scan = async (where) => assert.deepEqual(await page.evaluate(async () => (await window.axe.run()).violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 160)}`)), [], `${seg} ${colorScheme} ${where}`);
    await scan("start");
    await load(page);
    await page.locator("#finds input").first().check();
    await scan("editor");
    await page.click("#review-button");
    await scan("review");
    await page.click("#review-back");
    await save(page);
    await scan("saved");
    if (["", "ko"].includes(seg)) for (const p of ["privacy", "support"]) {
      await page.goto(`${server.base}/kasom-redact/${seg ? `${seg}/` : ""}${p}/`);
      await page.evaluate(axe);
      await scan(p);
    }
  }
});
