/** What the new file still holds. Reads the saved bytes with code that shares nothing with the tool. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { allBytes, boxesOnPage, drag, FIX, holds, launch, load, openTool, pictures, pixel, save, startServer, strays } from "./lib.mjs";
import { HIDDEN } from "./secrets.mjs";

let server, browser;
before(async () => ((server = await startServer()), (browser = await launch())));
after(async () => (await browser.close(), server.close()));
const at = (n) => path.join(FIX, n);

async function open(t, file, { leak, ...opts } = {}) {
  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 }, ...opts });
  t.after(() => context.close());
  const page = await context.newPage();
  if (leak) await leak(page);
  await openTool(page, server.base);
  assert.equal(await load(page, file && at(file)), "");
  return page;
}
/** The saved PDF, opened by the page's own copy of pdf.js but driven from here. */
const reopen = (page, bytes) =>
  page.evaluate(async (data) => {
    const { loadPdfjs, pdfOptions } = await import("/kasom-redact/assets/open.js");
    const lib = await loadPdfjs();
    const doc = await lib.getDocument(pdfOptions(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)))).promise;
    let text = "", notes = 0;
    for (let n = 1; n <= doc.numPages; n++) {
      const p = await doc.getPage(n);
      text += (await p.getTextContent()).items.map((i) => i.str).join("");
      notes += (await p.getAnnotations()).length;
    }
    const { info, metadata } = await doc.getMetadata();
    return { text, notes, pages: doc.numPages, attachments: await doc.getAttachments(), fields: await doc.getFieldObjects(), outline: await doc.getOutline(), js: await doc.getJSActions(), metadata, title: info.Title, author: info.Author };
  }, bytes.toString("base64"));
const reds = (p) => { let n = 0; for (let i = 0; i < p.data.length; i += p.n) if (p.n === 3 && p.data[i] > p.data[i + 1] + 60) n++; return n; };
const CLEAN = { text: "", notes: 0, attachments: null, fields: null, outline: null, js: null, metadata: null };

test("nothing of the original PDF is in the new one", async (t) => {
  // Prove the search works: it finds every planted string in the original.
  const source = fs.readFileSync(at("full.pdf"));
  for (const [k, v] of Object.entries(HIDDEN)) if (!["camera", "comment"].includes(k)) assert.ok(holds(source, v), `not planted: ${k}`);
  const page = await open(t, "full.pdf");
  assert.ok(await page.isVisible("#left-out"));
  assert.equal(await page.locator("#finds li").count(), 2);
  for (const box of await page.locator("#finds input").all()) await box.check();
  const { bytes, name } = await save(page);
  assert.equal(name, "redacted.pdf");
  assert.equal(await page.textContent("#badge-text"), "The new file has no text that can be copied.");
  const all = allBytes(bytes);
  assert.ok(all.length > bytes.length * 2, "streams were unpacked");
  for (const [k, v] of Object.entries(HIDDEN)) assert.ok(!holds(all, v.replace(/\\/g, "")) && !holds(all, v), `left behind: ${k}`);
  assert.doesNotMatch(bytes.toString("latin1").replace(/stream\n[\s\S]*?\nendstream/g, ""), /Font|Annot|AcroForm|EmbeddedFile|JavaScript|Outlines|Metadata|\/Info|URI|Title|Author|OCG|Date|\/ID/);
  const again = await reopen(page, bytes);
  assert.deepEqual({ ...again, pages: undefined, title: undefined, author: undefined }, { ...CLEAN, pages: undefined, title: undefined, author: undefined });
  assert.equal(again.title ?? again.author ?? null, null);
  assert.equal(again.pages, 1);
});

for (const color of ["black", "white"]) test(`covered areas hold only ${color} pixels, everything else is untouched`, async (t) => {
  const page = await open(t, "scan.pdf");
  await page.check(`[name=color][value=${color}]`);
  await drag(page, 0.05, 0.15, 0.7, 0.28);
  await drag(page, 0.1, 0.55, 0.3, 0.6);
  const boxes = await boxesOnPage(page);
  const { bytes } = await save(page);
  const [p] = pictures(bytes);
  const ink = color === "black" ? 0 : 255;
  for (const b of boxes) assert.equal(strays(p, b, ink), 0);
  // Same page saved without boxes: outside the boxes both files must match exactly.
  const plain = await open(t, "scan.pdf");
  const [q] = pictures((await save(plain)).bytes);
  assert.equal(q.data.length, p.data.length);
  let outside = 0, inside = 0;
  for (let y = 0; y < p.height; y++) for (let x = 0; x < p.width; x++) {
    if (pixel(p, x, y).join() === pixel(q, x, y).join()) continue;
    if (boxes.some(([x0, y0, x1, y1]) => x >= x0 * p.width - 1 && x < x1 * p.width + 1 && y >= y0 * p.height - 1 && y < y1 * p.height + 1)) inside++;
    else outside++;
  }
  assert.equal(outside, 0);
  assert.ok(inside > 1000);
});

for (const file of ["turn-0", "turn-90", "turn-180", "turn-270", "offset"]) test(`suggestions cover the exact words: ${file}`, async (t) => {
  const page = await open(t, `${file}.pdf`, { deviceScaleFactor: file === "turn-90" ? 3 : 2 });
  assert.deepEqual((await page.locator("#finds b").allTextContents()).sort(), ["(555) 555-0123", "form@example.com", "red.john@example.com", "tilted@example.com", "wide@example.com"]);
  const [start] = pictures((await save(page)).bytes);
  const total = reds(start);
  assert.ok(total > 1000, "red words are on the page before covering");
  for (const box of await page.locator("#finds input").all()) await box.check();
  const boxes = await boxesOnPage(page);
  const [p] = pictures((await save(page)).bytes);
  assert.equal(reds(p), 0, "red pixels left");
  // The boxes follow the words and do not simply blanket the page.
  const area = boxes.reduce((n, [x0, y0, x1, y1]) => n + (x1 - x0) * (y1 - y0), 0);
  assert.ok(area < 0.12, `covered ${area}`);
  assert.equal(p.width > p.height, /90|270/.test(file));
});

test("a box drawn on a turned, zoomed and scrolled page lands where it was drawn", async (t) => {
  const page = await open(t, "turn-90.pdf", { deviceScaleFactor: 2 });
  await page.click("#zoom-in");
  await page.evaluate(() => { const v = document.getElementById("view"); v.scrollLeft = 200; v.scrollTop = 150; });
  const [layer, view] = [await page.locator("#layer").boundingBox(), await page.locator("#view").boundingBox()];
  const spot = [view.x + 100, view.y + 100, view.x + 300, view.y + 180];
  await page.mouse.move(spot[0], spot[1]);
  await page.mouse.down();
  await page.mouse.move(spot[2], spot[3], { steps: 4 });
  await page.mouse.up();
  const want = [(spot[0] - layer.x) / layer.width, (spot[1] - layer.y) / layer.height, (spot[2] - layer.x) / layer.width, (spot[3] - layer.y) / layer.height];
  const [p] = pictures((await save(page)).bytes);
  assert.equal(strays(p, want.map((v, i) => v + (i < 2 ? 0.002 : -0.002)), 0), 0);
  for (const [x, y] of [[want[0] - 0.01, want[1] + 0.02], [want[2] + 0.01, want[1] + 0.02], [want[0] + 0.02, want[1] - 0.01], [want[0] + 0.02, want[3] + 0.01]]) assert.notDeepEqual(pixel(p, Math.round(x * p.width), Math.round(y * p.height)), [0, 0, 0]);
});

for (const file of ["photo.jpg", "photo.png"]) test(`camera details and notes are gone: ${file}`, async (t) => {
  const source = fs.readFileSync(at(file));
  assert.ok(holds(source, HIDDEN.comment));
  const page = await open(t, file);
  await drag(page, 0.1, 0.1, 0.5, 0.5);
  const boxes = await boxesOnPage(page);
  const { bytes, name } = await save(page);
  assert.equal(name, "redacted.png");
  for (const v of [HIDDEN.camera, HIDDEN.comment, "Exif", "GPS", "tEXt"]) assert.ok(!holds(bytes, v), v);
  const [p] = pictures(bytes);
  assert.equal(strays(p, boxes[0], 0), 0);
  // The camera's "turned" mark is applied to the pixels, not carried along.
  assert.deepEqual([p.width, p.height], file.endsWith("jpg") ? [800, 1200] : [1200, 800]);
});

/* ---------- The check itself: files with something left in them must be stopped ---------- */
const swap = (...pairs) => (page) =>
  page.route("**/kasom-redact/assets/save.js", async (route) => {
    let body = await (await route.fetch()).text();
    for (const [from, to] of pairs) {
      assert.ok(body.includes(from), "nothing to replace");
      body = body.replace(from, () => to);
    }
    await route.fulfill({ body, contentType: "text/javascript" });
  });
const DRAW = "/I Do Q`";
const FONT = ["/Resources<<", "/Resources<</Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>>>"];
const LEAKS = {
  "invisible text": swap(FONT, [DRAW, "/I Do Q BT 3 Tr /F1 9 Tf 20 20 Td (leaked) Tj ET`"]),
  "text behind the picture": swap(FONT, ["`q ${pw}", "`BT /F1 9 Tf 20 20 Td (leaked) Tj ET q ${pw}"]),
  "a note": swap(["/Contents ${first + 1} 0 R>>`", "/Contents ${first + 1} 0 R/Annots[<</Type/Annot/Subtype/Text/Rect[0 0 9 9]/Contents(leaked)>>]>>`"]),
  "a black shape on top instead of pixels": swap([DRAW, "/I Do Q 0 g 10 10 50 50 re f`"]),
  "file info": swap(["/Root 1 0 R>>", "/Root 1 0 R/Info<</Author(leaked)>>>>"]),
  "an attachment": swap(["<</Type/Catalog/Pages 2 0 R>>", "<</Type/Catalog/Pages 2 0 R/Names<</EmbeddedFiles<</Names[(a)<</Type/Filespec/F(a)/EF<</F 4 0 R>>>>]>>>>>>"]),
  "a broken file": swap(["%PDF-1.7", "%PXF-1.7"], ["trailer\\n<<", "trailer\\n"]),
};
for (const [what, leak] of Object.entries(LEAKS)) test(`saving is stopped: ${what}`, async (t) => {
  const page = await open(t, "p1.pdf", { leak });
  let downloads = 0;
  page.on("download", () => downloads++);
  await page.locator("#finds input").check();
  await page.click("#review-button");
  await page.click("#save");
  await page.waitForFunction(() => document.getElementById("review-error").textContent);
  await page.waitForTimeout(300);
  assert.match(await page.textContent("#review-error"), /text/.test(what) ? /text that can be copied|text/i : /./);
  assert.equal(downloads, 0);
  assert.ok(await page.isHidden("#saved"));
  assert.equal(await page.getAttribute("#again", "href"), null);
});

test("the badge disappears as soon as the page changes", async (t) => {
  const page = await open(t, "p1.pdf");
  await save(page);
  assert.ok(await page.isVisible("#saved"));
  await page.locator("#finds input").check();
  assert.ok(await page.isHidden("#saved"));
});
