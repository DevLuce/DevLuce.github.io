/** Keyboard use, accessible names, and change marks that do not depend on color. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { PAGES } from "../i18n/kasom-compare.mjs";
import { chromium, FIX, openTool, outcome, pick, startServers, webkit } from "./lib.mjs";

const isWebkit = process.env.KC_BROWSER === "webkit";
let servers, browser, page;
before(async () => {
  servers = await startServers();
  browser = isWebkit ? await webkit.launch() : await chromium.launch({ args: servers.chromiumArgs });
  page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
});
after(async () => {
  await browser.close();
  servers.close();
});
const focused = () => page.evaluate(() => document.activeElement.id || document.activeElement.dataset.option || document.activeElement.value || document.activeElement.textContent.trim());

test("whole flow works with the keyboard alone", { skip: isWebkit && "Tab order follows a macOS setting in WebKit" }, async () => {
  await openTool(page, servers.local, "ko");
  const order = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    order.push(await focused());
    if (order.at(-1) === "sample") break;
  }
  assert.equal(order[0], PAGES.ko.skip);
  assert.equal(order.at(-1), "sample", order.join(" > "));
  assert.equal(order.filter((x) => x.includes(PAGES.ko.ui.choose)).length, 2);
  await page.keyboard.press("Enter");
  await outcome(page);
  assert.equal(await focused(), "result");
  await page.keyboard.press("Tab");
  assert.equal(await focused(), "prev");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.textContent("#position"), "2 / 5");
  assert.equal(await page.textContent("#announce"), "변경 5건 중 2번째. 수정: “30일” → “45일”");
  await page.keyboard.press("ArrowUp");
  assert.equal(await page.textContent("#position"), "1 / 5");
  assert.equal(await page.locator(".is-current").count(), 2);
  const rest = [];
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    rest.push(await focused());
  }
  assert.deepEqual(rest, ["next", "copy", "ignoreHeaders", "ignoreWhitespace", "ignorePunctuationCase", "side", "doc", "interest"]);
  await page.focus('[name="view"][value="side"]');
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.getAttribute("#doc", "data-view"), "unified");
  await page.focus("#tab-file");
  await page.keyboard.press("ArrowRight");
  assert.equal(await focused(), "tab-paste");
  assert.equal(await page.isVisible("#panel-paste"), true);
  await page.focus(".kc-lang summary");
  await page.keyboard.press("Enter");
  assert.equal(await page.isVisible(".kc-lang nav"), true);
  await page.keyboard.press("Escape");
  assert.equal(await page.isVisible(".kc-lang nav"), false);
});

test("every change carries a sign, a number, a spoken label, and strike or underline", async () => {
  await openTool(page, servers.local, "ko");
  await page.click("#sample");
  await outcome(page);
  const marks = await page.evaluate(() =>
    [...document.querySelectorAll(".kc-c")].map((e) => ({ tag: e.tagName, badge: e.querySelector(".kc-c__n").textContent, label: e.querySelector(".kc-sr").textContent, line: getComputedStyle(e.querySelector(".kc-c__t")).textDecorationLine }))
  );
  assert.equal(marks.length, 8);
  for (const m of marks) {
    assert.match(m.badge, /^[~+−]\d$/);
    assert.match(m.label, /^(수정|추가|삭제) \d/);
    assert.equal(m.line, m.tag === "DEL" ? "line-through" : "underline");
  }
  assert.deepEqual(marks.slice(0, 2).map((m) => m.label), ["수정 1, 이전: ", "수정 1, 이후: "]);
});

test("errors are announced and results name themselves", async () => {
  await openTool(page, servers.local, "ko");
  await pick(page, path.join(FIX, "report.hwp"));
  const box = page.getByRole("alert").filter({ hasText: PAGES.ko.ui.errors.unsupported });
  assert.equal(await box.count(), 1);
  assert.equal(await page.getByRole("button", { name: "파일 선택: 원본 문서 A" }).count(), 1);
  assert.equal(await page.getByRole("textbox", { name: "수정 문서 B" }).count(), 0); // hidden tab
});

test("dropping two files at once fills both sides; removing one clears the result", async () => {
  await openTool(page, servers.local, "ko");
  const drop = await page.evaluateHandle(() => {
    const d = new DataTransfer();
    d.items.add(new File(["하나 둘"], "a.txt"));
    d.items.add(new File(["하나 셋"], "b.txt"));
    return d;
  });
  await page.dispatchEvent('.kc-well[data-side="a"]', "drop", { dataTransfer: drop });
  assert.equal((await outcome(page)).total, 1);
  await page.click('[data-remove="a"]');
  assert.equal(await page.isVisible("#result"), false);
});

test("copy summary lists every change", { skip: isWebkit && "clipboard permission API is Chromium only" }, async () => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await openTool(page, servers.local, "ko");
  await page.click("#sample");
  await outcome(page);
  await page.click("#copy");
  await page.waitForFunction((t) => document.getElementById("copy").textContent.includes(t), PAGES.ko.ui.copied);
  const text = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(text, /^Kasom Compare — 총 5건 변경 \(수정 3 · 추가 1 · 삭제 1\)\nA: /);
  assert.equal(text.match(/^\d\. /gm).length, 5);
});

test("the notice is shown whole at 390 px and both unreleased apps say so, in all languages", async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const p of Object.values(PAGES)) {
    await openTool(page, servers.local, p.seg, "?lang=x");
    const s = await page.evaluate(() => {
      const e = document.querySelector(".kc-foot__privacy");
      const badge = document.querySelector(".kc-badge");
      const range = document.createRange();
      range.selectNodeContents(e);
      const [text, box] = [range.getBoundingClientRect(), e.getBoundingClientRect()];
      const css = getComputedStyle(e);
      return {
        text: e.textContent, whole: text.left >= 0 && text.right <= innerWidth && text.bottom <= box.bottom + 1 && e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight && css.textOverflow === "clip" && css.webkitLineClamp === "none",
        badge: badge.scrollWidth <= badge.clientWidth && badge.getBoundingClientRect().right <= innerWidth, page: document.documentElement.scrollWidth <= innerWidth,
        apps: [...document.querySelectorAll(".kc-foot__series li")].map((li) => [li.querySelector("b").textContent, li.querySelector("em")?.textContent, li.querySelector("a")?.getAttribute("href") ?? null]),
      };
    });
    assert.deepEqual(s, { text: p.privacy, whole: true, badge: true, page: true, apps: [["Kasom Redact", p.unreleased, `/kasom-redact/${p.seg ? `${p.seg}/` : "?lang=en"}`], ["Kasom Compress", p.unreleased, `/kasom-compress/${p.seg ? `${p.seg}/` : "?lang=en"}`]] }, p.lang);
  }
});

test("axe finds no accessibility violations in any language or color scheme", { skip: !process.env.KC_AXE && "set KC_AXE to a copy of axe.min.js" }, async () => {
  const axe = fs.readFileSync(process.env.KC_AXE, "utf8");
  for (const colorScheme of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme });
    for (const seg of ["", "ko", "ja", "es", "de", "zh-hant"]) {
      await openTool(page, servers.local, seg, "?lang=x");
      await page.click("#sample");
      await outcome(page);
      await page.evaluate(axe);
      const found = await page.evaluate(async () => (await window.axe.run(document)).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ").slice(0, 200)}`));
      assert.deepEqual(found, [], `${seg || "en"} ${colorScheme}`);
    }
  }
});
