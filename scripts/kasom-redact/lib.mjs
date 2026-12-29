/** Shared helpers for the Kasom Redact tests: a local copy of the hosting setup (redirects and headers included)
 *  that records every request, and small readers for the files the tool makes. */
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

export const REPO = fileURLToPath(new URL("../../", import.meta.url));
export const WORK = process.env.KR_WORK || "/Volumes/DevCache/tmp/kasom-redact-web/work";
export const FIX = path.join(WORK, "fixtures");
export const SHOTS = process.env.KR_SHOTS || "/Volumes/DevCache/factory-release-artifacts/kasom-redact-web";
process.env.TMPDIR = WORK; // browser profiles go here, not on the internal disk
fs.mkdirSync(WORK, { recursive: true });
const PLAYWRIGHT = process.env.PLAYWRIGHT_DIR || "/Volumes/DevCache/match-open-ai-tools";
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.join(PLAYWRIGHT, "browsers");
const playwright = createRequire(path.join(PLAYWRIGHT, "package.json"))("playwright");
export const { chromium, webkit } = playwright;
/** One browser per test process: KR_BROWSER=webkit switches from the default Chromium. */
export const BROWSER = process.env.KR_BROWSER || "chromium";
export const launch = () => playwright[BROWSER].launch();
export const SEGS = ["", "ko", "ja", "es", "de", "zh-hant"];

const ROOT = path.join(REPO, "firebase-hosting", "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".wasm": "application/wasm", ".pdf": "application/pdf", ".gz": "application/gzip" };
const glob = (source) =>
  new RegExp(
    `^${source
      .replace(/[.+^$()|[\]\\]/g, "\\$&")
      .replace(/\{([^}]*)\}/g, (_, list) => `(?:${list.split(",").join("|")})`)
      .replace(/\*\*\/|\*\*|\*/g, (m) => (m === "**/" ? "(?:.*/)?" : m === "**" ? ".*" : "[^/]*"))}$`
  );
const hosting = JSON.parse(fs.readFileSync(path.join(REPO, "firebase.json"), "utf8")).hosting;
const HEADERS = hosting.headers.map((h) => [glob(h.source), h.headers]);
const REDIRECTS = hosting.redirects.map((r) => [glob(r.source), r]);

export async function startServer() {
  const log = [];
  const server = http.createServer((req, res) => {
    let bytes = 0;
    req.on("data", (c) => (bytes += c.length));
    req.on("end", () => {
      log.push({ method: req.method, url: req.url, headers: req.headers, bytes });
      const { pathname } = new URL(req.url, "http://x");
      const move = REDIRECTS.find(([re]) => re.test(pathname));
      if (move) return res.writeHead(move[1].type, { Location: move[1].destination }).end();
      let file = path.join(ROOT, path.normalize(decodeURIComponent(pathname)));
      if (file.startsWith(ROOT) && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      if (!file.startsWith(ROOT) || !fs.existsSync(file)) return res.writeHead(404).end();
      const headers = { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" };
      for (const [re, list] of HEADERS) if (re.test(pathname)) for (const h of list) headers[h.key] = h.value;
      res.writeHead(200, headers);
      fs.createReadStream(file).pipe(res);
    });
  });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  return { log, base: `http://127.0.0.1:${server.address().port}`, close: () => (server.closeAllConnections(), server.close()) };
}

export async function openTool(page, base, seg = "") {
  await page.goto(`${base}/kasom-redact/${seg ? `${seg}/` : "?lang=en"}`);
  await page.waitForSelector("html[data-ready]");
}

/** Waits until a file is open or refused. Returns the error text, or "" when it opened. */
export async function load(page, files) {
  if (files) await page.setInputFiles("#file", files);
  else await page.click("[data-sample]:visible");
  await page.waitForFunction(() => !document.getElementById("status").textContent && (document.getElementById("error").textContent || !document.getElementById("editor").hidden), null, { timeout: 60_000 });
  return page.textContent("#error");
}

export async function drag(page, x0, y0, x1, y1) {
  await page.locator("#sheet").scrollIntoViewIfNeeded();
  const r = await page.locator("#layer").boundingBox();
  await page.mouse.move(r.x + x0 * r.width, r.y + y0 * r.height);
  await page.mouse.down();
  await page.mouse.move(r.x + ((x0 + x1) / 2) * r.width, r.y + ((y0 + y1) / 2) * r.height);
  await page.mouse.move(r.x + x1 * r.width, r.y + y1 * r.height);
  await page.mouse.up();
}

/** Goes through the review and returns the bytes and name of the finished file. */
export async function save(page) {
  await page.click("#review-button");
  const wait = page.waitForEvent("download", { timeout: 60_000 });
  await page.click("#save");
  const download = await wait;
  await page.waitForSelector("#saved:visible");
  return { bytes: fs.readFileSync(await download.path()), name: download.suggestedFilename() };
}

/** Every byte a curious reader could look at: the raw file plus each unpacked stream. */
export function allBytes(pdf) {
  const parts = [pdf];
  for (let at = 0; (at = pdf.indexOf("stream\n", at)) >= 0; at += 7) {
    if (pdf.subarray(at - 3, at).toString() === "end") continue;
    const end = pdf.indexOf("\nendstream", at);
    try {
      parts.push(zlib.inflateSync(pdf.subarray(at + 7, end)));
    } catch {
      parts.push(pdf.subarray(at + 7, end));
    }
  }
  return Buffer.concat(parts);
}
export const holds = (bytes, text) => [Buffer.from(text, "utf8"), Buffer.from(text, "utf16le"), Buffer.from(text, "utf16le").swap16(), Buffer.from(Buffer.from(text, "latin1").toString("hex")), Buffer.from(Buffer.from(text, "latin1").toString("hex").toUpperCase())].some((n) => bytes.includes(n));

/** Pictures stored in a file made by the tool, decoded by independent code (Node zlib, not the browser). */
export function pictures(file) {
  const list = [];
  if (file.subarray(1, 4).toString() === "PNG") {
    const n = file[25] === 0 ? 1 : 3;
    list.push(unfilter(zlib.inflateSync(file.subarray(41, 41 + file.readUInt32BE(33))), file.readUInt32BE(16), file.readUInt32BE(20), n));
    return list;
  }
  const text = file.toString("latin1");
  for (const m of text.matchAll(/\/Subtype\/Image\/Width (\d+)\/Height (\d+)\/BitsPerComponent 8\/ColorSpace\/(\w+).*?\/Length (\d+)>>\nstream\n/g)) {
    const at = m.index + m[0].length;
    list.push(unfilter(zlib.inflateSync(file.subarray(at, at + +m[4])), +m[1], +m[2], m[3] === "DeviceGray" ? 1 : 3));
  }
  return list;
}
function unfilter(raw, width, height, n) {
  const row = width * n;
  const data = Buffer.alloc(row * height);
  for (let y = 0; y < height; y++) {
    const type = raw[y * (row + 1)];
    for (let i = 0; i < row; i++) {
      const a = i >= n ? data[y * row + i - n] : 0;
      const b = y ? data[(y - 1) * row + i] : 0;
      const c = i >= n && y ? data[(y - 1) * row + i - n] : 0;
      const [pa, pb, pc] = [Math.abs(b - c), Math.abs(a - c), Math.abs(a + b - 2 * c)];
      const guess = [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][type];
      data[y * row + i] = raw[y * (row + 1) + 1 + i] + guess;
    }
  }
  return { width, height, n, data };
}
export const pixel = (p, x, y) => Array.from({ length: 3 }, (_, i) => p.data[(y * p.width + x) * p.n + (p.n === 3 ? i : 0)]);

/** Counts pixels in a box (fractions of the page) that are not exactly `value`. */
export function strays(p, [x0, y0, x1, y1], value) {
  let bad = 0;
  for (let y = Math.ceil(y0 * p.height); y < Math.floor(y1 * p.height); y++)
    for (let x = Math.ceil(x0 * p.width); x < Math.floor(x1 * p.width); x++) if (pixel(p, x, y).some((v) => v !== value)) bad++;
  return bad;
}

/** Boxes on the current page as fractions of the page. */
export const boxesOnPage = (page) =>
  page.$$eval("#layer .kr-box", (list) => list.map((b) => ["left", "top", "width", "height"].map((k) => parseFloat(b.style[k]) / 100)).map(([x, y, w, h]) => [x, y, x + w, y + h]));
