/** The public Apache POI and Tika test mails (not in this repository: see KM_PUBLIC in lib.mjs) in the real page: every file is opened,
 *  its attachments are saved one by one and as a ZIP, and the bytes are compared with a second reader's.
 *  Prints counts only; names and addresses from those mails stay out of the log. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { BROWSER, launch, load, mailFrame, openTool, PUBLIC_MAILS, saved, startServer } from "./lib.mjs";
import { watch } from "./watch.mjs";
import { unzipSync } from "../../firebase-hosting/public/kasom-mail/assets/vendor/fflate-0.8.4/fflate.mjs";

const NPM = process.env.KM_NPM || path.join(PUBLIC_MAILS, "../npm");
const PostalMime = (await import(path.join(NPM, "src/postal-mime-4.3.1/dist/esm/postal-mime.js"))).default;
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const files = ["poi", "tika"].flatMap((d) => fs.readdirSync(path.join(PUBLIC_MAILS, d)).map((f) => path.join(PUBLIC_MAILS, d, f)));
const NOT_MAIL = /\.(?:doc|html|pdf|xml|rtf|emlx)$|quick\.txt$/;
const REFUSED = /oom\.tnef$|clusterfuzz/; // damaged on purpose
const mails = files.filter((f) => !NOT_MAIL.test(f) && !REFUSED.test(f));
const isMsg = (f) => /\.msg$/.test(f);
const isTnef = (f) => /\.dat$/.test(f);

let server, browser;
before(async () => {
  server = await startServer();
  browser = await launch();
});
after(async () => {
  await browser.close();
  server.close();
});

async function secondReader() {
  const msgs = mails.filter(isMsg);
  const hashesOf = async (bytes) => (await PostalMime.parse(bytes)).attachments.map((a) => sha(new Uint8Array(a.content))).sort();
  const read = JSON.parse(execFileSync("python3", ["-I", new URL("oracle.py", import.meta.url).pathname, path.join(NPM, "olefile/olefile-0.47-py2.py3-none-any.whl"), ...msgs], { encoding: "utf8", maxBuffer: 1e8 }));
  const out = new Map();
  for (const [f, { hashes, signed }] of Object.entries(read)) out.set(f, signed ? await hashesOf(Buffer.from(signed, "base64")) : hashes);
  for (const f of mails) if (!isMsg(f) && !isTnef(f)) out.set(f, await hashesOf(fs.readFileSync(f)));
  return out;
}

const part = +(process.env.KM_PART || 0); // 1 or 2: half of the files, to run both halves side by side
test("every public mail opens; attachments saved alone and as ZIP are the original bytes", { timeout: 170_000 }, async (t) => {
  assert.equal(files.length, 98, "all public files are here");
  const expected = await secondReader();
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const seen = await watch(page, server.base);
  await openTool(page, server.base);
  const count = { opened: 0, files: 0, bytes: 0, zips: 0, pictures: 0, compared: 0 };
  for (const [n, f] of mails.entries()) {
    if (part && n % 2 !== part - 1) continue;
    const id = path.basename(f);
    assert.equal(await load(page, f), "", id);
    count.opened++;
    if (await page.isVisible("#frame-box")) {
      const frame = await mailFrame(page);
      const bad = await frame.evaluate(() => [...document.images].filter((i) => !i.dataset.blocked && !i.naturalWidth).length);
      assert.equal(bad, 0, `${id}: broken picture`);
      count.pictures += await frame.evaluate(() => [...document.images].filter((i) => !i.dataset.blocked).length);
    }
    const chips = page.locator("#files button:enabled");
    const total = await chips.count();
    const hashes = [];
    const names = [];
    for (let i = 0; i < total; i++) {
      const s = await saved(page, () => chips.nth(i).click());
      hashes.push(sha(s.bytes));
      names.push(await chips.nth(i).locator("bdi").textContent());
      count.files++;
      count.bytes += s.bytes.length;
    }
    if (expected.has(f)) {
      // Nested mails are written as files of their own, which the second reader does not do.
      const own = hashes.filter((_, i) => !(isMsg(f) && /\.(?:msg|ole)$/.test(names[i])) && !(!isMsg(f) && /\.eml$/.test(names[i])));
      const theirs = expected.get(f);
      assert.ok(own.every((h) => theirs.includes(h)) && theirs.length >= own.length, `${id}: attachment bytes`);
      if (isMsg(f)) assert.equal(own.length, theirs.length, `${id}: attachment count`);
      count.compared += own.length;
    }
    if (total > 1) {
      const zip = unzipSync(new Uint8Array((await saved(page, () => page.click("#zip"))).bytes));
      assert.deepEqual(Object.values(zip).map(sha).sort(), [...hashes].sort(), `${id}: ZIP`);
      assert.deepEqual(Object.keys(zip).sort(), [...names].sort());
      count.zips++;
    }
  }
  assert.deepEqual(await seen.result(), { ran: [], dialogs: 0, popups: 0, outside: [], errors: [] });
  t.diagnostic(`${BROWSER}${part ? ` part ${part}` : ""}: opened ${count.opened}, attachments ${count.files} (${count.bytes} bytes), equal to the second reader ${count.compared}, ZIPs ${count.zips}, pictures shown ${count.pictures}`);
  await context.close();
});

test("winmail.dat attachments are the very files Apache POI packed into them", async (t) => {
  const page = await (await browser.newContext({ acceptDownloads: true })).newPage();
  await openTool(page, server.base);
  assert.equal(await load(page, path.join(PUBLIC_MAILS, "poi/quick-winmail.dat")), "");
  let same = 0;
  for (const chip of await page.locator("#files button:enabled").all()) {
    const s = await saved(page, () => chip.click());
    const original = path.join(PUBLIC_MAILS, "poi", s.name);
    assert.ok(fs.existsSync(original), s.name);
    assert.equal(sha(s.bytes), sha(fs.readFileSync(original)), s.name);
    same++;
  }
  assert.equal(same, 5);
  t.diagnostic(`${same} of 5 identical`);
});

test("files that are damaged or not mail are refused with an explanation", async (t) => {
  const page = await browser.newPage();
  const seen = await watch(page, server.base);
  await openTool(page, server.base, "ko");
  const answers = {};
  for (const f of files.filter((f) => !mails.includes(f))) {
    const answer = await load(page, f);
    if (/oom\.tnef$/.test(f)) assert.match(answer, /손상/);
    if (NOT_MAIL.test(f)) assert.match(answer, /지원하지 않는/);
    answers[answer || "opened"] = (answers[answer || "opened"] || 0) + 1;
  }
  t.diagnostic(JSON.stringify(answers));
  assert.deepEqual((await seen.result()).errors, []);
});
