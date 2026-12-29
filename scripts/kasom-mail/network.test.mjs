/** The page under its real host name, mapped to local servers: what leaves the browser, what is stored, and what is counted.
 *  With FIRESTORE_EMULATOR_HOST set, every counter request also goes through the real rules in the emulator.
 *  Chromium only for the host mapping; the storage test runs in both browsers. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { documentId, FIELDS } from "../../firebase-hosting/public/kasom-mail/assets/analytics-cookieless.js";
import { attempts, together } from "./hostile.mjs";
import { asFile, asHuman, BROWSER, chromium, HUMAN_UA, launch, load, mailFrame, openTool, saved, SITE, startServer, startTrap, WORK } from "./lib.mjs";
import { GIF, makeEml, makeMsg, makeTnef } from "./make.mjs";

const EMULATOR = process.env.FIRESTORE_EMULATOR_HOST || null;
if (EMULATOR) assert.match(EMULATOR, /^(127\.0\.0\.1|localhost):\d+$/);
let server, browser;
before(async () => {
  server = await startServer({ secure: true, emulator: EMULATOR });
  browser = await chromium.launch({ args: server.chromiumArgs });
});
after(async () => {
  await browser.close();
  server.close();
});

const NOTHING = { cookies: [], cookie: "", local: 0, session: 0, dbs: 0, caches: 0, workers: 0, files: 0, usage: 0 };
async function stored(page) {
  const { cookies } = await page.context().storageState();
  return {
    cookies,
    ...(await page.evaluate(async () => {
      const files = [];
      const root = await navigator.storage?.getDirectory?.().catch(() => null); // WebKit has no file system in private windows
      if (root) for await (const n of root.keys()) files.push(n);
      return {
        cookie: document.cookie, local: localStorage.length, session: sessionStorage.length, dbs: (await indexedDB.databases()).length, caches: globalThis.caches ? (await caches.keys()).length : 0,
        workers: (await navigator.serviceWorker?.getRegistrations())?.length ?? 0, files: files.length, usage: (await navigator.storage?.estimate?.())?.usage ?? 0,
      };
    })),
  };
}

const SECRET = "가나다비밀문구";
const secretMail = (n) => ({ subject: `${SECRET} 제목 ${n}`, from: [`${SECRET}`, "secret-sender@example.com"], to: [["Rowan", "rowan@example.com"]], text: `${SECRET} 본문`, html: `<p>${SECRET} <a href="https://secret.example.com/x">link</a><img src="https://track.example.com/${n}.gif"></p>`, attachments: [{ name: `기밀-${n}.gif`, bytes: GIF, cid: "p" }, { name: "b.txt", bytes: [1, 2, 3] }] });

async function visit(run, { human = true, base = SITE, seg = "ko", query = "", mode, context: extra = {} } = {}) {
  server.log.length = 0;
  server.setStore(mode || (EMULATOR ? "forward" : "accept"));
  const context = await browser.newContext({ ignoreHTTPSErrors: true, acceptDownloads: true, locale: "ko-KR", userAgent: human ? HUMAN_UA : undefined, ...extra });
  if (human) await asHuman(context);
  const seen = [], problems = [];
  context.on("request", (r) => seen.push(r.url()));
  const page = await context.newPage();
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(String(e)));
  await openTool(page, base, seg, query);
  await page.evaluate(() => (window.print = () => {}));
  await run(page, context);
  await page.waitForTimeout(250);
  const stores = page.url().startsWith(base) ? await stored(page) : null;
  await context.close();
  const fields = server.log.filter((r) => r.host === "firestore").map((r) => JSON.parse(r.body).writes[0].transform.fieldTransforms[0].fieldPath);
  // The two page-view counts leave at the same moment, so either may arrive first.
  if (fields[0] === "pv_direct" && fields[1]?.startsWith("pv_")) [fields[0], fields[1]] = [fields[1], fields[0]];
  const ours = new Set([new URL(base).host, "firestore.googleapis.com"]);
  const counters = server.log.filter((r) => r.host === "firestore");
  return { stores, problems, foreign: seen.filter((u) => /^https?:/.test(u) && !ours.has(new URL(u).host)), site: server.log.filter((r) => r.host !== "firestore"), counters, fields };
}

/** A file with a fixed date, so that opening it again is the same file, as it is for people. */
const onDisk = (name, bytes) => {
  const file = path.join(WORK, `net-${process.pid}-${name}`);
  if (!fs.existsSync(file)) fs.writeFileSync(file, bytes), after(() => fs.rmSync(file, { force: true }));
  return file;
};

test("reading real mails: 0 bytes of mail sent, 0 outside requests, nothing stored, one +1 per action", async (t) => {
  const v = await visit(async (page) => {
    const first = onDisk(`${SECRET}.eml`, makeEml(secretMail(1)));
    for (const f of [first, asFile("b.msg", makeMsg(secretMail(2))), asFile("winmail.dat", makeTnef(secretMail(3)))]) {
      assert.equal(await load(page, f), "");
      await mailFrame(page);
      await page.click("#links-title");
      await page.check('[name="view"][value="text"]', { force: true });
      await saved(page, () => page.locator("#files button").first().click());
      await saved(page, () => page.click("#zip"));
      await page.click("#print");
      await page.evaluate(() => dispatchEvent(new Event("afterprint")));
      await page.click("#print");
    }
    await load(page, asFile("x.msg", makeMsg({ subject: "s", attachments: [{ name: "message.rpmsg", bytes: [1] }] })));
    await load(page, asFile("x.pdf", Buffer.from("%PDF")));
    await load(page, onDisk("x.msg", "broken"));
    await load(page, onDisk("x.msg", "broken"));
    await load(page, first);
    await page.click("#interest");
    await page.waitForFunction(() => document.getElementById("interest-status").textContent);
  });
  fs.writeFileSync(path.join(WORK, "network-log.json"), JSON.stringify(server.log.map(({ host, method, url, bytes, body }) => ({ host, method, url, bytes, ...(bytes ? { body } : {}) })), null, 1));
  assert.deepEqual(v.problems, []);
  assert.deepEqual(v.foreign, []);
  for (const r of v.site) {
    assert.deepEqual([r.method, r.bytes], ["GET", 0]);
    assert.match(r.url, /^\/(kasom-mail\/|studio-(lang|shared)|favicon)/, r.url);
  }
  for (const [i, r] of v.counters.entries()) {
    assert.equal(r.url, "/v1/projects/devluce-compare-metrics/databases/(default)/documents:commit");
    assert.ok(FIELDS.includes(v.fields[i]));
    assert.equal(r.body, `{"writes":[{"transform":{"document":"projects/devluce-compare-metrics/databases/(default)/documents/public_daily_counters/${documentId()}","fieldTransforms":[{"fieldPath":"${v.fields[i]}","increment":{"integerValue":"1"}}]}}]}`);
    assert.deepEqual([r.headers.referer, r.headers.cookie], [undefined, undefined]);
  }
  const everything = JSON.stringify(server.log.map((r) => [r.url, r.body, r.headers]));
  for (const word of [SECRET, encodeURIComponent(SECRET), "secret-sender", "기밀", "track.example.com", "winmail"]) assert.equal(everything.includes(word), false, word);
  assert.deepEqual(v.stores, NOTHING);
  assert.deepEqual(v.fields, ["pv_ko", "pv_direct", "open_real_eml", "attach_download", "print_pdf", "open_real_msg", "attach_download", "print_pdf", "open_real_tnef", "attach_download", "print_pdf", "err_encrypted", "err_unsupported", "err_parse", "mac_click_real_ko"]);
  t.diagnostic(`site: ${v.site.length} GET, 0 body bytes; counter: ${v.fields.join(", ")}`);
});

test("the sample is never counted as a real mail", async () => {
  const v = await visit(async (page) => {
    await load(page);
    await saved(page, () => page.locator("#files button").first().click());
    await saved(page, () => page.click("#zip"));
    await page.click("#print");
    await load(page);
    await page.click("#interest");
    await page.waitForFunction(() => document.getElementById("interest-status").textContent);
    await page.click("#redact");
    await page.waitForURL(/kasom-redact/);
  });
  assert.deepEqual(v.fields, ["pv_ko", "pv_direct", "open_sample", "mac_click_sample"]);
});

test("the Redact link counts once after a real mail, and the click still arrives when the page changes", async () => {
  const v = await visit(async (page) => {
    await load(page, asFile("a.eml", makeEml(secretMail(1))));
    await page.click("#redact");
    await page.waitForURL(/kasom-redact/);
  });
  assert.deepEqual(v.fields, ["pv_ko", "pv_direct", "open_real_eml", "redact_cta_click"]);
});

for (const mode of ["error", "drop", "hang"])
  test(`counter ${mode === "error" ? "answers with an error" : mode === "drop" ? "is unreachable" : "never answers"}: the tool works, nothing is sent twice`, async () => {
    const v = await visit(async (page) => {
      assert.equal(await load(page, asFile("a.eml", makeEml(secretMail(1)))), "");
      await saved(page, () => page.locator("#files button").first().click());
      await page.click("#interest");
      if (mode !== "hang") await page.waitForFunction((s) => document.getElementById("interest-status").textContent === s, "지금은 의견을 기록하지 못했습니다.");
      await page.waitForTimeout(700);
    }, { mode });
    assert.deepEqual([...v.fields].sort(), ["attach_download", "mac_click_real_ko", "open_real_eml", "pv_direct", "pv_ko"]);
  });

test("no counting for automated browsers, crawlers, ?dev=1 and other hosts", async () => {
  const use = async (page) => void (await load(page, asFile("a.eml", makeEml(secretMail(1)))));
  for (const options of [{ human: false }, { context: { userAgent: `${HUMAN_UA} Googlebot/2.1` } }, { query: "?dev=1" }, { base: server.base }]) assert.deepEqual((await visit(use, options)).fields, []);
});

test("each language counts its own page view and interest", async () => {
  for (const [seg, key] of [["", "en"], ["ja", "ja"], ["es", "es"], ["de", "de"], ["zh-hant", "zh"]]) {
    const v = await visit(async (page) => {
      await load(page, asFile("a.eml", makeEml(secretMail(1))));
      await page.click("#interest");
      await page.waitForFunction(() => document.getElementById("interest-status").textContent);
    }, { seg, query: seg ? "" : "?lang=en" });
    assert.deepEqual(v.fields, [`pv_${key}`, "pv_direct", "open_real_eml", `mac_click_real_${key}`]);
  }
});

test(`${BROWSER}: no cookies, storage, databases, caches or service workers after using everything`, async (t) => {
  const b = await launch();
  t.after(() => b.close());
  const page = await (await b.newContext({ acceptDownloads: true })).newPage();
  await openTool(page, server.base, "de");
  await load(page);
  await load(page, asFile("a.eml", makeEml(secretMail(1))));
  await saved(page, () => page.click("#zip"));
  await page.locator(".km-lang summary").click();
  await page.locator(".km-lang nav a").first().click();
  await page.waitForSelector("html[data-ready]");
  assert.deepEqual(await stored(page), NOTHING);
});

test("names looked up and connections opened in advance, from Chromium's own network log", async (t) => {
  const trap = await startTrap();
  t.after(() => trap.close());
  const mail = makeEml({ subject: "s", html: together(attempts(trap.host).filter(([n]) => n === "preconnect")) });
  const run = async (change) => {
    const profile = path.join(WORK, `profile-${process.pid}`);
    const log = `${profile}.json`;
    const s = await startServer({ change });
    // An ordinary profile: Playwright's usual flags and private windows switch off connecting in advance, and the test would prove nothing.
    const c = await chromium.launchPersistentContext(profile, { channel: "chromium", ignoreDefaultArgs: ["--disable-background-networking", "--disable-field-trial-config"], args: [`--log-net-log=${log}`] });
    trap.reset();
    const page = await c.newPage();
    await openTool(page, s.base, "ko");
    assert.equal(await load(page, asFile("a.eml", mail)), "");
    await mailFrame(page);
    await page.evaluate(() => (window.print = () => {}));
    await page.click("#print");
    await page.waitForTimeout(900);
    await c.close();
    s.close();
    const names = [...new Set(fs.readFileSync(log, "utf8").match(/[\w-]+\.kasom-trap\.localhost/g) || [])].sort();
    fs.rmSync(log);
    fs.rmSync(profile, { recursive: true, force: true });
    return { names, connections: trap.connections };
  };
  const raw = (p, text) => (/sanitize\.js$/.test(p) ? text.replace("frame: frameFor(page)", 'frame: `<meta http-equiv="Content-Security-Policy" content="${FRAME_POLICY}">${html}`') : text);
  assert.deepEqual(await run(null), { names: [], connections: 0 });
  // Sandbox and both policies on, only the sanitizer off: no policy covers this, so the log has to show it.
  const open = await run(raw);
  assert.ok(open.connections && open.names.length === 2, JSON.stringify(open));
  t.diagnostic(`with the sanitizer: 0 names, 0 connections; without it: ${open.names.join(", ")}, ${open.connections} connection(s), although sandbox and policies were on`);
});
