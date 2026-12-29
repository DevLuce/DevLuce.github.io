/** Records every request while files are compared, on the real host name mapped to local servers.
 *  With FIRESTORE_EMULATOR_HOST set, counter requests are checked by the real rules in the emulator.
 *  Writes the request log to $KC_WORK/network-log.json. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { documentId, FIELDS } from "../../firebase-hosting/public/kasom-compare/assets/analytics-cookieless.js";
import { PAGES } from "../i18n/kasom-compare.mjs";
import { asHuman, chromium, FIX, HUMAN_UA, openTool, outcome, pick, SITE, startServers, WORK } from "./lib.mjs";

const EMULATOR = process.env.FIRESTORE_EMULATOR_HOST || null;
if (EMULATOR) assert.match(EMULATOR, /^(127\.0\.0\.1|localhost):\d+$/);
const f = (n) => path.join(FIX, n);
let servers, browser;
before(async () => {
  servers = await startServers({ emulator: EMULATOR });
  browser = await chromium.launch({ args: servers.chromiumArgs });
});
after(async () => {
  await browser.close();
  servers.close();
});

/** Fresh visitor. foreign collects anything addressed to a host other than ours or Firestore. */
async function visit(run, { human = true, base = SITE, seg = "ko", query = "", context: extra = {}, mode } = {}) {
  servers.log.length = 0;
  servers.setFirestore(mode || (EMULATOR ? "forward" : "accept"));
  const context = await browser.newContext({ ignoreHTTPSErrors: true, locale: "ko-KR", userAgent: human ? HUMAN_UA : undefined, viewport: { width: 1280, height: 900 }, ...extra });
  if (human) await asHuman(context);
  const seen = [];
  const problems = [];
  context.on("request", (r) => seen.push(r.url()));
  const page = await context.newPage();
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(String(e)));
  await openTool(page, base, seg, query);
  const value = await run(page, context);
  await page.waitForTimeout(250);
  const state = await context.storageState();
  const stores = await page.evaluate(async () => ({ local: localStorage.length, session: Object.entries(sessionStorage), dbs: (await indexedDB.databases()).length, caches: (await caches.keys()).length, cookie: document.cookie }));
  await context.close();
  const allowed = new Set([new URL(base).host, "firestore.googleapis.com"]);
  return {
    value, state, stores, problems,
    foreign: seen.filter((u) => /^https?:/.test(u) && !allowed.has(new URL(u).host)),
    site: servers.log.filter((r) => r.host !== "firestore"),
    counters: servers.log.filter((r) => r.host === "firestore"),
  };
}
/** A result counts after three seconds or when the visitor leaves; tests use the second way. */
const settle = (page) => page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
const fieldOf = (r) => JSON.parse(r.body).writes[0].transform.fieldTransforms[0].fieldPath;
const fields = (v) => v.counters.map(fieldOf);

test("comparing real files: 0 bytes of document data sent, 0 outside requests, no cookies or localStorage", async (t) => {
  const secret = "가나다비밀문구";
  const own = (n, s) => ({ name: `기밀-${n}.txt`, mimeType: "text/plain", buffer: Buffer.from(`${secret} ${s}`) });
  const v = await visit(async (page) => {
    const steps = [];
    const step = async (label, run) => {
      const from = servers.log.length;
      await run();
      const r = await outcome(page);
      await settle(page);
      await page.waitForTimeout(150);
      steps.push({ label, total: r.total, requests: servers.log.slice(from).map(({ host, method, url, bytes, body }) => ({ host, method, url, bytes, ...(bytes ? { body } : {}) })) });
    };
    await step("PDF", () => pick(page, f("ko-head-v1.pdf"), f("ko-head-v2.pdf")));
    await step("PDF, fonts not embedded", () => pick(page, f("ja-cid-a.pdf"), f("ja-cid-b.pdf")));
    await step("DOCX", () => pick(page, f("word-a.docx"), f("word-b.docx")));
    await step("TXT with secret text", () => pick(page, own("a", "삼"), own("b", "사")));
    await step("damaged PDF", () => pick(page, f("cut.pdf")));
    await page.click("#tab-paste");
    await page.fill("#text-a", `${secret} 하나`);
    await page.fill("#text-b", `${secret} 둘`);
    await step("pasted text", () => page.click("#compare-text"));
    await page.click("#copy");
    return steps;
  });
  fs.writeFileSync(path.join(WORK, "network-log.json"), JSON.stringify(v.value, null, 2));
  assert.deepEqual(v.problems, []);
  assert.deepEqual(v.foreign, []);
  for (const r of v.site) {
    assert.equal(r.method, "GET");
    assert.equal(r.bytes, 0);
    assert.match(r.url, /^\/(kasom-compare\/|studio-(lang|shared)|favicon)/, r.url);
  }
  // Every counter request: fixed endpoint, fixed shape, one allow-listed name, nothing else.
  assert.ok(v.counters.length > 0);
  for (const r of v.counters) {
    assert.equal(r.url, "/v1/projects/devluce-studio/databases/(default)/documents:commit");
    const field = fieldOf(r);
    assert.ok(FIELDS.includes(field));
    assert.equal(r.body, `{"writes":[{"transform":{"document":"projects/devluce-studio/databases/(default)/documents/public_daily_counters/${documentId()}","fieldTransforms":[{"fieldPath":"${field}","increment":{"integerValue":"1"}}]}}]}`);
    assert.equal(r.headers.referer, undefined);
    assert.equal(r.headers.cookie, undefined);
  }
  const everything = JSON.stringify(servers.log.map((r) => [r.url, r.body, r.headers])) + JSON.stringify(v.value);
  for (const word of [secret, "기밀", encodeURIComponent("기밀"), "head-v1", "word-a"]) assert.equal(everything.includes(word), false, word);
  assert.deepEqual(v.state.cookies, []);
  assert.equal(v.stores.local, 0);
  assert.equal(v.stores.dbs, 0);
  assert.equal(v.stores.caches, 0);
  assert.equal(v.stores.cookie, "");
  assert.deepEqual(v.stores.session.sort(), [["kc_dedupe_multi_compare_session", "1"], ["kc_dedupe_page_view", "1"]]);
  t.diagnostic(`site requests ${v.site.length} (all GET, 0 body bytes), counter requests ${v.counters.length}: ${fields(v).join(", ")}`);
  assert.deepEqual(fields(v), ["pv_ko", "pv_direct", "interact_real_pdf", "complete_real_1_10", "complete_real_1_10", "multi_compare_session", "interact_real_docx", "complete_real_1_10", "interact_real_txt", "complete_real_1_10", "err_parse", "interact_real_paste", "complete_real_1_10"]);
});

test("localhost, automation, crawlers and ?dev=1 send nothing", async () => {
  const use = async (page) => {
    await page.click("#sample");
    await outcome(page);
    await page.click("#interest");
    await page.waitForFunction(() => document.getElementById("interest-status").textContent);
    return page.textContent("#interest-status");
  };
  for (const [label, options] of [
    ["127.0.0.1", { base: servers.local }],
    ["localhost", { base: servers.local.replace("127.0.0.1", "localhost") }],
    ["webdriver", { human: false, context: { userAgent: HUMAN_UA } }],
    ["Googlebot", { context: { userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1)" } }],
    ["headless UA", { context: { userAgent: "HeadlessChrome/140" } }],
    ["dev", { query: "?dev=1" }],
  ]) {
    if (label === "localhost") continue; // covered by isCountable below: Chromium maps localhost itself
    const v = await visit(use, options);
    assert.deepEqual(v.counters, [], label);
    assert.equal(v.value, PAGES.ko.ui.ctaFail, `${label}: must not claim that anything was recorded`);
    assert.deepEqual(v.stores.session, [], label);
  }
});

test("only the exact public host counts", async () => {
  const { isCountable } = await import("../../firebase-hosting/public/kasom-compare/assets/analytics-cookieless.js");
  const win = (url, nav = {}) => ({ location: new URL(url), navigator: { webdriver: false, userAgent: HUMAN_UA, ...nav } });
  assert.equal(isCountable(win(`${SITE}/kasom-compare/`)), true);
  for (const url of ["http://localhost:5000/", "https://localhost/", "http://127.0.0.1/", "http://[::1]/", "http://192.168.0.2/", "https://devluce-studio--preview-abc.web.app/", "https://devluce-studio.firebaseapp.com/", "https://evil.example/", "http://devluce-studio.web.app/", `${SITE}/?dev=1`]) {
    assert.equal(isCountable(win(url)), false, url);
  }
});

test("dedupe: reload, language switch and repeated options do not count twice", async () => {
  const v = await visit(async (page) => {
    await pick(page, f("word-a.docx"), f("word-b.docx"));
    await outcome(page);
    await settle(page);
    for (let i = 0; i < 4; i++) {
      await page.click('[data-option="ignorePunctuationCase"]');
      await outcome(page);
    }
    await pick(page, f("word-a.docx"), f("word-b.docx")); // same pair again
    await outcome(page);
    await settle(page);
    await page.click("#interest");
    await page.waitForSelector("#interest", { state: "hidden" });
    assert.equal(await page.textContent("#interest-status"), `✓ ${PAGES.ko.ui.ctaDone}`);
    await page.reload();
    await page.waitForTimeout(100);
    await page.click(".kc-foot a[hreflang=en]");
    await page.waitForURL(/kasom-compare\/\?lang=en$/);
    await page.waitForTimeout(100);
    assert.equal(await page.evaluate(() => document.documentElement.lang), "en");
  });
  assert.equal(v.stores.local, 0);
  assert.deepEqual(fields(v), ["pv_ko", "pv_direct", "interact_real_docx", "complete_real_1_10", "mac_click_real_ko"]);
});

test("replacing both files counts one more comparison, not two; an untouched result counts after three seconds", async () => {
  const v = await visit(async (page) => {
    await pick(page, f("word-a.docx"), f("word-b.docx"));
    await outcome(page);
    await page.waitForTimeout(3300);
    assert.equal(fields({ counters: servers.log.filter((r) => r.host === "firestore") }).filter((x) => x.startsWith("complete")).length, 1);
    await page.setInputFiles('[data-input="a"]', f("mac-a.docx"));
    await outcome(page); // new A against old B, shown but not counted
    await page.setInputFiles('[data-input="b"]', f("mac-b.docx"));
    await outcome(page);
    await settle(page);
  });
  assert.deepEqual(fields(v), ["pv_ko", "pv_direct", "interact_real_docx", "complete_real_1_10", "complete_real_1_10", "multi_compare_session"]);
});

test("sample use is kept apart from real use", async () => {
  const v = await visit(async (page) => {
    for (let i = 0; i < 2; i++) {
      await page.click("#sample");
      await outcome(page);
    }
    await page.click("#interest");
    await page.waitForSelector("#interest", { state: "hidden" });
  }, { seg: "zh-hant" });
  assert.deepEqual(fields(v), ["pv_zh", "pv_direct", "interact_sample", "complete_sample", "mac_click_sample"]);
});

test("a direct visit stays direct after the automatic language redirect; a referred visit does not become direct", async () => {
  const direct = await visit(async (page) => page.waitForURL(/\/kasom-compare\/ko\/$/), { seg: "" });
  assert.deepEqual(fields(direct), ["pv_ko", "pv_direct"]);
  const referred = await visit(async (page) => {
    servers.log.length = 0;
    await page.evaluate(() => sessionStorage.clear());
    await page.goto(`${SITE}/kasom-compare/`, { referer: "https://www.example.com/" });
    await page.waitForURL(/\/kasom-compare\/ko\/$/);
    await page.waitForTimeout(200);
  });
  assert.deepEqual(fields(referred), ["pv_ko"]);
});

for (const mode of ["error", "drop", "hang"]) {
  test(`counter server ${mode}: the tool works and nothing is sent twice`, async () => {
    const v = await visit(async (page) => {
      await pick(page, f("word-a.docx"), f("word-b.docx"));
      const r = await outcome(page);
      assert.equal(r.total, 3);
      await page.click("#interest");
      await page.waitForTimeout(400);
      const text = await page.textContent("#interest-status");
      assert.equal(text, mode === "hang" ? "" : PAGES.ko.ui.ctaFail);
      await page.reload();
      await page.waitForTimeout(200);
    }, { mode });
    const sent = fields(v);
    assert.equal(sent.length, new Set(sent).size, sent.join(", "));
    assert.deepEqual(sent, ["pv_ko", "pv_direct", "interact_real_docx", "complete_real_1_10", "mac_click_real_ko"]);
  });
}

if (EMULATOR)
  test("requests from the page were accepted by the real rules", async () => {
    const base = `http://${EMULATOR}`;
    const db = "projects/devluce-studio/databases/(default)/documents";
    await fetch(`${base}/emulator/v1/${db}`, { method: "DELETE" });
    await visit(async (page) => {
      await page.click("#sample");
      await outcome(page);
      await page.click("#interest");
      await page.waitForSelector("#interest", { state: "hidden" });
    });
    const doc = await (await fetch(`${base}/v1/${db}/public_daily_counters/${documentId()}`, { headers: { Authorization: "Bearer owner" } })).json();
    assert.deepEqual(Object.fromEntries(Object.entries(doc.fields).map(([k, x]) => [k, x.integerValue])), { pv_ko: "1", pv_direct: "1", interact_sample: "1", complete_sample: "1", mac_click_sample: "1" });
  });
