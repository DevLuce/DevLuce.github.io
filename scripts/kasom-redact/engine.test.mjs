/** Rules that need no browser: what counts as an email or phone number, and how the new file is written. */
import assert from "node:assert/strict";
import test from "node:test";
import { bakePixels, PdfWriter, pixelRect, writePng } from "../../firebase-hosting/public/kasom-redact/assets/save.js";
import { findPrivate, toLines } from "../../firebase-hosting/public/kasom-redact/assets/find.js";
import { pictureSize, sniff } from "../../firebase-hosting/public/kasom-redact/assets/open.js";
import { checkPng } from "../../firebase-hosting/public/kasom-redact/assets/check.js";
import { pictures } from "./lib.mjs";

const lineOf = (s) => [...s].map((text, i) => ({ text, box: text === " " ? null : [i * 10, 0, i * 10 + 10, 20], em: 20 }));
const found = (s) => findPrivate([lineOf(s)]).map((f) => `${f.kind}:${f.text}`);

test("emails", () => {
  for (const [text, want] of [
    ["Write to sam.o'neil+tax@mail.example.co.uk, thanks", "sam.o'neil+tax@mail.example.co.uk"],
    ["메일은 gildong@example.com으로", "gildong@example.com"],
    ["連絡先：ｔａｒｏ＠ｅｘａｍｐｌｅ．ｃｏｍまで", "taro@example.com"],
    ["name @ example.com", "name @ example.com"],
  ]) assert.deepEqual(found(text), [`email:${want}`], text);
  for (const text of ["at @home today", "a@b", "3 @ 4.50 each"]) assert.deepEqual(found(text), [], text);
});

test("a misread @ is still suggested, but only in text read from a picture", () => {
  for (const text of ["marioGexample.com", "mario©mail.example.com", "mario(Qexample.com"]) {
    assert.deepEqual(found(text), []);
    assert.deepEqual(findPrivate([lineOf(`x ${text} y`)], true).map((f) => f.text), [text]);
  }
  for (const text of ["www.example.com", "Mr. Quill", "version 2.0"]) assert.deepEqual(findPrivate([lineOf(text)], true), [], text);
});

test("phone numbers in six countries", () => {
  for (const n of ["(555) 555-0142", "555-555-0142", "+1 555 555 0142", "010-0000-1234", "02-0000-5678", "02)0000-5678", "01000001234", "1588-0000", "+82 10-0000-1234", "090-0000-1234", "03-0000-5678", "612 345 678", "+34 612 34 56 78", "030 23125 000", "+49 30 23125000", "0170/1234567", "0900-000-123", "(02) 2345-6789", "+886 900 000 123"])
    assert.equal(found(`x ${n} y`).length, 1, n);
  assert.equal(found("02-000-0000/010-0000-0000").length, 2);
});

test("other numbers are not phone numbers", () => {
  for (const n of ["2027-04-30", "30.04.2027", "2026.12.29", "4,800,000", "1234567890123456", "ISBN 978-3-16-148410-0", "12.345.678", "100 200 300", "3.14159265"]) assert.deepEqual(found(`x ${n} y`), [], n);
});

test("only the found characters are covered", () => {
  const [f] = findPrivate([lineOf("ab cd@example.com ef")]);
  assert.ok(f.box[0] > 20 && f.box[0] < 30 && f.box[2] > 170 && f.box[2] < 180, String(f.box));
});

test("a hostile line does not freeze the search", () => {
  const start = performance.now();
  for (const s of ["a".repeat(50_000), "a@".repeat(25_000), "1 ".repeat(25_000), "a.".repeat(25_000), "a@a.".repeat(12_000)]) findPrivate([lineOf(s)]);
  assert.ok(performance.now() - start < 3000);
});

test("characters drawn out of order still make one line", () => {
  const chars = [..."x@example.com"].map((text, i) => ({ text, em: 10, box: [i * 6, 0, i * 6 + 6, 10], from: [i * 6, 9], to: [i * 6 + 6, 9] })).reverse();
  assert.equal(findPrivate(toLines(chars))[0].text, "x@example.com");
});

test("boxes grow to whole pixels and stay on the page", () => {
  assert.deepEqual(pixelRect({ x: 1.2, y: 1.9, w: 2, h: 2 }, 10, 10), [1, 1, 4, 4]);
  assert.deepEqual(pixelRect({ x: -3, y: 8, w: 50, h: 50 }, 10, 10), [0, 8, 10, 10]);
});

const noise = (w, h, gray) => Uint8ClampedArray.from({ length: w * h * 4 }, (_, i) => (i % 4 === 3 ? 255 : ((((gray ? i >> 2 : i) * 2654435761) >>> 0) >> 13) & 255));
test("saved pixels are identical to the picture, except inside boxes", async () => {
  for (const gray of [true, false]) for (const color of ["black", "white"]) {
    const rgba = noise(37, 23, gray);
    const before = rgba.slice();
    const pic = bakePixels(rgba, 37, 23, [{ x: 5.5, y: 4.5, w: 10, h: 6 }], color);
    assert.equal(pic.channels, gray ? 1 : 3);
    const png = await writePng(pic);
    assert.deepEqual(checkPng(png, 37, 23), []);
    const writer = new PdfWriter();
    await writer.addPage(pic, [37, 23]);
    const ink = color === "black" ? 0 : 255;
    for (const file of [png, writer.finish()]) {
      const [p] = pictures(Buffer.from(file));
      for (let y = 0; y < 23; y++) for (let x = 0; x < 37; x++) for (let c = 0; c < p.n; c++) {
        const covered = x >= 5 && x < 16 && y >= 4 && y < 11;
        assert.equal(p.data[(y * 37 + x) * p.n + c], covered ? ink : before[(y * 37 + x) * 4 + c]);
      }
    }
  }
});

test("a PNG with anything besides pixels is refused", async () => {
  const png = Buffer.from(await writePng(bakePixels(noise(4, 4, true), 4, 4, [], "black")));
  const extra = Buffer.concat([Buffer.from([0, 0, 0, 3]), Buffer.from("tEXtabc"), Buffer.alloc(4)]);
  assert.deepEqual(checkPng(new Uint8Array(Buffer.concat([png.subarray(0, 33), extra, png.subarray(33)])), 4, 4), ["content"]);
  assert.deepEqual(checkPng(new Uint8Array(Buffer.concat([png, Buffer.from("tail")])), 4, 4), ["content"]);
  assert.deepEqual(checkPng(new Uint8Array(png), 5, 4), ["content"]);
});

test("file kind comes from contents; broken headers do not crash", () => {
  assert.equal(sniff(Buffer.from("junk\n%PDF-1.4")), "pdf");
  assert.equal(sniff(Buffer.from("GIF89a")), null);
  for (const kind of ["png", "jpeg", "webp"]) for (const n of [0, 5, 20]) assert.doesNotThrow(() => pictureSize(kind, new Uint8Array(n).fill(255)));
});
