/** Limits and explanations in the real page: too large, bomb, damaged, encrypted, empty, more than 20 files, time limit, cancel,
 *  heavy HTML, and the most memory the browser uses on the way. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { unzipSync } from "../../firebase-hosting/public/kasom-mail/assets/vendor/fflate-0.8.4/fflate.mjs";
import { PAGES } from "../i18n/kasom-mail.mjs";
import { asFile, BROWSER, launch, load, mailFrame, openTool, PUBLIC_MAILS, saved, startServer, WORK } from "./lib.mjs";
import { makeCfb, makeEml, makeMsg } from "./make.mjs";

const { errors, ...ui } = PAGES.ko.ui;
const DIR = path.join(WORK, `limits-${BROWSER}-${process.pid}`);
fs.mkdirSync(DIR, { recursive: true });
const put = (name, bytes) => (fs.writeFileSync(path.join(DIR, name), bytes), path.join(DIR, name));
let server, browser, page;
before(async () => {
  server = await startServer();
  browser = await launch();
  page = await (await browser.newContext({ acceptDownloads: true })).newPage();
  await openTool(page, server.base, "ko");
});
after(async () => {
  await browser.close();
  server.close();
  fs.rmSync(DIR, { recursive: true, force: true });
});

const processes = () => execFileSync("ps", ["-axo", "pid=,ppid=,rss=,command="], { encoding: "utf8", maxBuffer: 1e8 }).trim().split("\n").map((l) => /^\s*(\d+)\s+(\d+)\s+(\d+)\s(.*)$/.exec(l)).map(([, pid, parent, rss, command]) => [+pid, +parent, +rss, command]);
const others = new Set(processes().map(([pid]) => pid)); // running before this test started its browser
/** Memory of this test's own browser processes, in MB, sampled while `run` works. WebKit's page process has the system as its
 *  parent, so it is found by its path instead: with several WebKit tests side by side the number is too high, never too low. */
async function memory(run) {
  const total = () => {
    const rows = processes();
    const mine = new Set([process.pid, ...rows.filter(([pid, , , command]) => BROWSER === "webkit" && !others.has(pid) && command.includes("/browsers/webkit-")).map(([pid]) => pid)]);
    for (let grew = true; grew; ) {
      grew = false;
      for (const [pid, parent] of rows) if (mine.has(parent) && !mine.has(pid)) mine.add(pid), (grew = true);
    }
    mine.delete(process.pid);
    return rows.reduce((n, [pid, , rss]) => n + (mine.has(pid) ? rss : 0), 0) / 1024;
  };
  const start = total();
  let peak = start;
  const timer = setInterval(() => (peak = Math.max(peak, total())), 60);
  const from = Date.now();
  const value = await run();
  peak = Math.max(peak, total());
  clearInterval(timer);
  return { value, ms: Date.now() - from, start: Math.round(start), peak: Math.round(peak) };
}
const line = (what, m) => `${BROWSER} ${what}: ${m.ms} ms, browser memory ${m.start} → at most ${m.peak} MB`;

test("explanations: bomb, damaged, encrypted, empty, wrong kind, over 25 MB", async (t) => {
  const bomb = await memory(() => load(page, path.join(PUBLIC_MAILS, "poi/oom.tnef")));
  assert.equal(bomb.value, errors.parse);
  t.diagnostic(line("oom.tnef", bomb));
  assert.ok(bomb.peak - bomb.start < 300);
  const large = put("large.msg", Buffer.alloc(25 * 1024 * 1024 + 1));
  const over = await memory(() => load(page, large));
  assert.equal(over.value, errors.too_large);
  t.diagnostic(line("25 MB + 1 byte", over));
  assert.equal(await load(page, asFile("a.msg", makeMsg({ subject: "s", text: "t" }).subarray(0, 700))), errors.parse);
  assert.equal(await load(page, asFile("a.eml", [])), errors.empty);
  assert.equal(await load(page, asFile("a.pdf", Buffer.from("%PDF-1.7"))), errors.unsupported);
  assert.equal(await load(page, asFile("a.msg", makeMsg({ subject: "s", attachments: [{ name: "message.rpmsg", bytes: [1] }] }))), errors.encrypted);
  // Nothing of the refused mail stays on the page, and the next one opens.
  assert.equal(await page.isVisible("#mail"), false);
  assert.equal(await load(page, asFile("b.eml", makeEml({ subject: "next", text: "t" }))), "");
  assert.equal(await page.textContent("#subject"), "next");
});

test("more than 50 MB of attachments inside a file under 25 MB is stopped before it is unpacked", async (t) => {
  // Eleven attachments that share one stored block of 6 MB.
  const b = makeMsg({ subject: "s", text: "t", attachments: Array.from({ length: 11 }, (_, i) => ({ name: `${i}.bin`, bytes: i ? [1, 2] : new Uint8Array(6_000_000).fill(65) })) });
  const dv = new DataView(b.buffer, b.byteOffset);
  const small = [];
  let start = 0;
  for (let o = (dv.getUint32(48, true) + 1) * 512; dv.getUint16(o + 64, true) > 0 && dv.getUint16(o + 64, true) <= 64; o += 128)
    if (Buffer.from(b.buffer, b.byteOffset + o, 40).toString("utf16le") === "__substg1.0_37010102") dv.getUint32(o + 120, true) > 100 ? (start = dv.getUint32(o + 116, true)) : small.push(o);
  const point = (n) => small.slice(0, n).forEach((o) => (dv.setUint32(o + 116, start, true), dv.setUint32(o + 120, 6_000_000, true)));
  point(7);
  const fits = await memory(() => load(page, put("shared-48.msg", b)));
  assert.equal(fits.value, "", "8 × 6 MB = 48 MB opens");
  t.diagnostic(line("48 MB unpacked from a 6 MB file", fits));
  const zip = unzipSync(new Uint8Array((await saved(page, () => page.click("#zip"))).bytes));
  assert.equal(Object.values(zip).reduce((n, x) => n + x.length, 0), 48_000_006);
  point(10);
  const over = await memory(() => load(page, put("shared-66.msg", b)));
  assert.equal(over.value, errors.big);
  t.diagnostic(line("66 MB unpacked from a 6 MB file", over));
  assert.ok(over.peak - over.start < 400);
});

test("a real 24 MB mail opens; its one attachment is saved unchanged", async (t) => {
  const bytes = Uint8Array.from({ length: 24_000_000 }, (_, i) => (i * 31 + (i >> 8)) & 255);
  const m = await memory(() => load(page, put("big.msg", makeMsg({ subject: "s", text: "t", attachments: [{ name: "big.bin", bytes }] }))));
  assert.equal(m.value, "");
  t.diagnostic(line("24 MB .msg", m));
  assert.ok(Buffer.from(bytes).equals((await saved(page, () => page.click("#files button"))).bytes));
});

test("more than 20 files: the first 20 are listed, and it says so", async () => {
  await page.setInputFiles("#file", Array.from({ length: 23 }, (_, i) => asFile(`mail-${i + 1}.eml`, makeEml({ subject: `Mail ${i + 1}`, text: "t" }))));
  assert.equal(await page.locator("#queue li").count(), 20);
  assert.equal(await page.textContent("#queue-note"), ui.tooMany);
  assert.equal(await page.textContent("#queue-title"), ui.queueTitle.replace("{n}", "20"));
  await page.locator("#queue button").nth(19).click();
  await page.waitForFunction(() => document.getElementById("subject").textContent === "Mail 20");
  assert.equal(await page.locator("#queue [aria-current]").count(), 1);
});

test("a reader that never answers is stopped after the time limit, and Cancel stops it at once", async (t) => {
  const slow = await startServer({ change: (p, text) => (p.endsWith("/worker.js") ? "onmessage = () => { for (;;); };" : p.endsWith("/limits.js") ? text.replace("timeout: 20_000", "timeout: 1_500") : text) });
  const p = await browser.newPage();
  await openTool(p, slow.base, "ko");
  const from = Date.now();
  assert.equal(await load(p, asFile("a.eml", makeEml({ subject: "s", text: "t" }))), errors.timeout);
  t.diagnostic(`stopped after ${Date.now() - from} ms with the limit set to 1500 ms for this test (20 s in the page)`);
  await p.setInputFiles("#file", asFile("a.eml", makeEml({ subject: "s", text: "t" })));
  await p.click("#cancel");
  assert.equal(await p.textContent("#status"), ui.canceled);
  assert.equal(await p.isVisible("#cancel"), false);
  assert.equal(await p.evaluate(() => document.activeElement.id), "choose");
  await p.waitForTimeout(1700);
  assert.equal(await p.textContent("#error"), "");
  await p.close();
  slow.close();
});

const many = (s, n) => s.repeat(Math.ceil(n / s.length));
const HEAVY = {
  "3.9 M characters of text": `<p>${many("word ", 3_900_000)}</p>`,
  "3.9 M non-breaking spaces": `<p>${many("\u00a0", 3_900_000 / 2)}</p>`,
  "75,000 paragraphs": many("<p>x</p>", 600_000),
  "140,000 line breaks": many("<br>", 560_000),
  "one table of 70,000 cells": `<table>${many(`<tr>${many("<td>x</td>", 90)}</tr>`, 700_000)}</table>`,
  "70,000 nested divs": many("<div>", 350_000),
  "unclosed formatting (would grow without end)": many("<b><i><u><p>x", 1_000_000),
  "500 unclosed font tags in each block": many(`${many('<font size="1">', 500)}<div>x</div>`, 900_000),
  "3 MB of CSS": `<style>${many(".a{background:url(http://example.com/a);color:red}", 3_000_000)}</style>x`,
  "CSS of open brackets": `<style>${many("a{b:url(", 2_000_000)}</style>x`,
  "CSS of back slashes": `<style>${many("\\", 2_000_000)}</style>x`,
  "CSS comments": `<style>${many("/*", 2_000_000)}</style>x`,
  "100,000 style attributes": many('<i style="color:red;background:url(//example.com/x)">x</i>', 3_800_000),
  "one attribute of 3.9 M": `<img alt="${many("a", 3_900_000)}" src="x">`,
  "40,000 links": many('<a href="http://example.com/">x</a>', 1_400_000),
  "one picture used 100,000 times": many('<img src="cid:pic">', 1_900_000),
  "srcset of 1,000,000 commas": `<img srcset="${many(",", 1_000_000)}">`,
};
const names = Object.keys(HEAVY);
for (const [half, list] of [["first half", names.slice(0, 9)], ["second half", names.slice(9)]])
  test(`heavy HTML, ${half}: the page stays alive`, { timeout: 170_000 }, async (t) => {
    const p = await browser.newPage();
    await openTool(p, server.base, "ko");
    const picture = new Uint8Array(400_000);
    picture.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const what of list) {
      const m = await memory(async () => {
        const answer = await load(p, asFile("a.eml", makeEml({ subject: what, html: HEAVY[what], attachments: [{ name: "p.png", bytes: picture, cid: "pic" }] })), 60_000);
        await p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => ok())));
        return answer;
      });
      const notes = await p.locator("#notes li").count();
      t.diagnostic(line(`${what} (${m.value ? "refused" : notes ? "shown with a note" : "shown"})`, m));
      assert.ok(m.ms < 20_000, what);
    }
    await p.close();
  });
