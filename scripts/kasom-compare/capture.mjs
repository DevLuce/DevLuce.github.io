/** Screenshots of all six languages, phone and desktop, light and dark. Also reports overflow and contrast of text.
 *  Usage: node scripts/kasom-compare/capture.mjs <output folder> */
import fs from "node:fs";
import path from "node:path";
import { chromium, FIX, openTool, outcome, pick, startServers } from "./lib.mjs";

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const servers = await startServers();
const browser = await chromium.launch({ args: servers.chromiumArgs });
const LANGS = ["", "ko", "ja", "es", "de", "zh-hant"];
const SIZES = { phone: { width: 390, height: 844 }, desktop: { width: 1280, height: 900 } };
let bad = 0;

const audit = () => {
  const lum = (c) => {
    const [r, g, b] = c.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const rgba = (s) => (s.match(/[\d.]+/g) || []).map(Number);
  const low = new Set();
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const e = n.parentElement;
    if (!n.textContent.trim() || !e.checkVisibility() || e.closest(".kc-sr, script, noscript")) continue;
    let bg = null;
    for (let p = e; p && !bg; p = p.parentElement) {
      const c = rgba(getComputedStyle(p).backgroundColor);
      if (c.length === 3 || c[3] === 1) bg = c;
    }
    const [x, y] = [lum(rgba(getComputedStyle(e).color)), lum(bg || [255, 255, 255])];
    const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    if (ratio < 4.5) low.add(`${ratio.toFixed(2)} ${e.className || e.tagName}: ${n.textContent.trim().slice(0, 30)}`);
  }
  const wide = [...document.querySelectorAll("body *")].filter((e) => e.checkVisibility() && !e.closest(".kc-sr, .kc-skip") && e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.className || e.tagName);
  const cut = [...document.querySelectorAll("button, label, summary, .kc-seg span")].filter((e) => e.checkVisibility() && e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map((e) => e.textContent.trim().slice(0, 30));
  const small = [...document.querySelectorAll("button, summary, label")].filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 24).map((e) => e.textContent.trim().slice(0, 30));
  return { low: [...low], wide: [...new Set(wide)], cut, small, scroll: document.documentElement.scrollWidth - innerWidth };
};

await Promise.all(
  Object.entries(SIZES).map(async ([size, viewport]) => {
    for (const colorScheme of ["light", "dark"]) {
      const context = await browser.newContext({ viewport, colorScheme, deviceScaleFactor: 1, reducedMotion: "reduce" });
      const page = await context.newPage();
      for (const seg of LANGS) {
        const name = `${seg || "en"}-${size}-${colorScheme}`;
        await openTool(page, servers.local, seg, "?lang=x");
        await page.screenshot({ path: path.join(out, `start-${name}.png`), fullPage: true });
        await page.click("#sample");
        await outcome(page);
        await page.click("#next");
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(out, `result-${name}.png`), fullPage: true });
        const a = await page.evaluate(audit);
        const issues = a.low.length + a.wide.length + a.cut.length + a.small.length + Math.max(0, a.scroll);
        if (issues) console.log(name, JSON.stringify(a)), bad++;
      }
      // Extra states in one language per scheme
      const seg = colorScheme === "light" ? "ko" : "de";
      await openTool(page, servers.local, seg);
      await pick(page, path.join(FIX, "scan.pdf"), path.join(FIX, "report.hwp"));
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(out, `error-${seg}-${size}-${colorScheme}.png`) });
      await pick(page, path.join(FIX, "mixed.pdf"), path.join(FIX, "mixed.pdf"));
      await outcome(page);
      await page.screenshot({ path: path.join(out, `zero-${seg}-${size}-${colorScheme}.png`), fullPage: true });
      await pick(page, path.join(FIX, `${seg}-head-v1.pdf`), path.join(FIX, `${seg}-head-v2.pdf`));
      await outcome(page);
      for (const v of ["side", "unified", "only"]) {
        await page.check(`[name="view"][value="${v}"]`, { force: true });
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(out, `view-${v}-${seg}-${size}-${colorScheme}.png`), fullPage: true });
      }
      await context.close();
    }
  })
);
await browser.close();
servers.close();
console.log(`${fs.readdirSync(out).filter((x) => x.endsWith(".png")).length} screenshots, ${bad} pages with layout or contrast findings`);
