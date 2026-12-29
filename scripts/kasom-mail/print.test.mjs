/** The printed mail as a real PDF (Chromium): every page complete, no buttons or cards of ours, no outside requests. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { attempts, together } from "./hostile.mjs";
import { asFile, chromium, load, openTool, REPO, SHOTS, startServer, startTrap, WORK } from "./lib.mjs";
import { makeEml, makeMsg, makeTnef, MAKERS } from "./make.mjs";
import { PAGES } from "../i18n/kasom-mail.mjs";
import { watch } from "./watch.mjs";

const vendor = path.join(REPO, "firebase-hosting/public/kasom-compare/assets/vendor/pdfjs-dist-6.5.438");
const pdfjs = await import(path.join(vendor, "pdf.min.mjs"));
pdfjs.GlobalWorkerOptions.workerSrc = path.join(vendor, "pdf.worker.min.mjs");
async function read(pdf) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(pdf), cMapUrl: path.join(vendor, "cmaps/"), standardFontDataUrl: path.join(vendor, "standard_fonts/"), verbosity: 0 }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const p = await doc.getPage(i);
    const [, , w, h] = p.view;
    const { items } = await p.getTextContent();
    pages.push({ text: items.map((x) => x.str + (x.hasEOL ? " " : "")).join("").normalize("NFKC"), out: items.filter((x) => x.str.trim() && (x.transform[4] < 0 || x.transform[4] + x.width > w + 1 || x.transform[5] < 0 || x.transform[5] > h)).length });
  }
  return pages;
}

let server, browser, trap;
before(async () => ([server, trap, browser] = [await startServer(), await startTrap(), await chromium.launch()]));
after(async () => (await browser.close(), server.close(), trap.close()));

/** Clicks the page's own button; window.print is caught so that the PDF is made from exactly what the button prepared. */
async function print(page) {
  await page.evaluate(() => (window.print = () => (window.__print = true)));
  await page.click("#print");
  await page.waitForFunction(() => window.__print);
  const pdf = await page.pdf({ preferCSSPageSize: true, format: "A4" });
  await page.evaluate(() => (window.__print = false));
  return pdf;
}
const OURS = [...Object.values(PAGES).flatMap((p) => [p.badge, p.ui.print, p.ui.choose, p.ctaTitle, p.privacy, p.nextTitle, p.ui.another]), "Kasom"];

const lines = Array.from({ length: 220 }, (_, i) => `Zeile${1000 + i}Ende`);
const long = { subject: "Langer Bericht 긴 보고서", from: ["문가온", "gaon@example.com"], to: [["Rowan", "rowan@example.com"]], date: Date.UTC(2026, 11, 8), text: lines.join("\n"), attachments: [{ name: "도면.txt", bytes: [1, 2] }] };
const wide = `<table border="1"><tr>${"<th>Spalte mit Text</th>".repeat(6)}</tr>${lines.map((l) => `<tr><td>${l}</td>${"<td>Wert und noch mehr Text</td>".repeat(5)}</tr>`).join("")}</table>`;
const wider = `<table border="1"><tr>${Array.from({ length: 14 }, (_, i) => `<td>Unteilbar${1000 + i}</td>`).join("")}</tr></table>`;
const html = `<div style="height:300px;overflow:hidden;position:relative;width:3000px"><p>Anfang</p>${wide}${wider}<p>Schluss-Satz</p></div>`;

for (const [format, [name, make]] of Object.entries(MAKERS)) {
  test(`${format}: a mail of many pages is printed whole, as HTML and as text`, async (t) => {
    const page = await browser.newPage();
    await openTool(page, server.base, "ko");
    for (const [kind, mail] of [["html", { ...long, html }], ["text", long]]) {
      assert.equal(await load(page, asFile(name, make(mail))), "");
      const pdf = await print(page);
      fs.writeFileSync(path.join(WORK, `print-${format}-${kind}.pdf`), pdf);
      const pages = await read(pdf);
      const all = pages.map((p) => p.text).join(" ");
      assert.ok(pages.length >= 4, `${pages.length} pages`);
      for (const l of lines) assert.equal(all.split(l).length - 1, 1, `${l} exactly once`);
      assert.equal(pages.reduce((n, p) => n + p.out, 0), 0, "no text beyond the paper");
      if (kind === "html") for (let i = 0; i < 14; i++) assert.ok(all.replace(/\s/g, "").includes("Unteilbar"), "a table wider than the paper is folded, not cut");
      if (kind === "html") assert.ok(all.includes("Anfang") && all.includes("Schluss-Satz"));
      assert.ok(pages[0].text.includes("Langer Bericht") && pages[0].text.includes("gaon@example.com"));
      assert.ok(pages.at(-1).text.includes("도면.txt"));
      for (const word of OURS) assert.ok(!all.includes(word), word);
      t.diagnostic(`${kind}: ${pages.length} pages, 220 of 220 lines, 0 words outside the paper`);
    }
    await page.close();
  });
}

test("printing hostile mails asks for nothing; the sheet is empty afterwards and after another file", async (t) => {
  const page = await browser.newPage();
  const seen = await watch(page, server.base);
  await openTool(page, server.base, "ko");
  for (const make of [makeEml, makeMsg, makeTnef]) {
    await load(page, asFile("x", make({ subject: "s", text: "t", html: together(attempts(trap.host)) })));
    const pdf = await print(page);
    assert.ok(!Buffer.from(pdf).includes("/URI"), "no links in the PDF");
    assert.equal(await page.evaluate(() => document.getElementById("print-sheet").childNodes.length), 0, "Chromium's own afterprint empties it");
  }
  await page.evaluate(() => (window.print = () => {}));
  await page.click("#print");
  assert.ok(await page.evaluate(() => document.getElementById("print-sheet").childNodes.length));
  await load(page, asFile("b.eml", makeEml({ subject: "next", text: "t" })));
  assert.deepEqual(await page.evaluate(() => [document.getElementById("print-sheet").childNodes.length, document.body.classList.contains("is-printing")]), [0, false]);
  assert.deepEqual(await seen.result(), { ran: [], dialogs: 0, popups: 0, outside: [], errors: [] });
  assert.deepEqual([trap.hits, trap.connections], [[], 0]);
  t.diagnostic("3 formats, 0 browser requests, 0 trap requests");
  await page.close();
});

test("the browser's own print command prints the mail too; without a mail it prints the page", async () => {
  const page = await browser.newPage();
  await openTool(page, server.base);
  assert.ok((await read(await page.pdf()))[0].text.includes("Kasom Mail"));
  await load(page);
  const all = (await read(await page.pdf())).map((p) => p.text).join(" ");
  assert.ok(all.includes("Quote for the reception shelves") && all.includes("$2,480") && !all.includes("Kasom"));
  if (process.env.KM_KEEP) fs.mkdirSync(SHOTS, { recursive: true }), fs.writeFileSync(path.join(SHOTS, "print-sample-en.pdf"), await page.pdf());
  await page.close();
});
