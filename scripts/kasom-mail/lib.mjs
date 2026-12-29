/** Shared helpers for the Kasom Mail tests: a local copy of the hosting setup, a stand-in for the counter's address, and a trap
 *  server that listens for anything a mail tries to load. Nothing here reaches the internet. */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const REPO = fileURLToPath(new URL("../../", import.meta.url));
export const WORK = process.env.KM_WORK || "/Volumes/DevCache/tmp/kasom-mail-web/work";
export const PUBLIC_MAILS = process.env.KM_PUBLIC || "/Volumes/DevCache/tmp/kasom-mail-web/public"; // never committed
export const SHOTS = process.env.KM_SHOTS || "/Volumes/DevCache/factory-release-artifacts/kasom-mail-web/screens";
fs.mkdirSync(WORK, { recursive: true });
process.env.TMPDIR = WORK; // browser profiles go here, not on the internal disk
const PLAYWRIGHT = process.env.PLAYWRIGHT_DIR || "/Volumes/DevCache/match-open-ai-tools";
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.join(PLAYWRIGHT, "browsers");
const playwright = createRequire(path.join(PLAYWRIGHT, "package.json"))("playwright");
export const { chromium, webkit } = playwright;
/** One browser per test process: KM_BROWSER=webkit switches from the default Chromium. */
export const BROWSER = process.env.KM_BROWSER || "chromium";
export const launch = (options) => playwright[BROWSER].launch(options);
export const SEGS = ["", "ko", "ja", "es", "de", "zh-hant"];
export const SITE = "https://devluce-studio.web.app";

export const ROOT = path.join(REPO, "firebase-hosting", "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp" };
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
const listen = (server) => new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server.address().port)));

function certificate() {
  const dir = path.join(WORK, "tls");
  if (!fs.existsSync(path.join(dir, "cert.pem"))) {
    fs.mkdirSync(dir, { recursive: true });
    execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "30", "-subj", "/CN=kasom-mail-test", "-keyout", path.join(dir, "key.pem"), "-out", path.join(dir, "cert.pem")], { stdio: "ignore" });
  }
  return { key: fs.readFileSync(path.join(dir, "key.pem")), cert: fs.readFileSync(path.join(dir, "cert.pem")) };
}

/** change(pathname, text, headers): lets a control test switch one protection off in what is served, never on disk. */
export async function startServer({ change = null, emulator = null, secure = false } = {}) {
  const log = [];
  let store = emulator ? "forward" : "accept";
  const record = (host, next) => (req, res) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const body = Buffer.concat(chunks);
      log.push({ host, method: req.method, url: req.url, headers: req.headers, body: body.toString("utf8"), bytes: body.length });
      next(req, res, body);
    });
  };
  const serve = (req, res) => {
    const { pathname } = new URL(req.url, "http://x");
    const move = REDIRECTS.find(([re]) => re.test(pathname));
    if (move) return res.writeHead(move[1].type, { Location: move[1].destination }).end();
    let file = path.join(ROOT, path.normalize(decodeURIComponent(pathname)));
    if (file.startsWith(ROOT) && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!file.startsWith(ROOT) || !fs.existsSync(file)) return res.writeHead(404).end();
    const headers = { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" };
    for (const [re, list] of HEADERS) if (re.test(pathname)) for (const h of list) headers[h.key] = h.value;
    let body = fs.readFileSync(file);
    if (change && /\.(?:html|js|mjs)$/.test(file)) body = change(pathname, body.toString("utf8"), headers);
    res.writeHead(200, headers).end(body);
  };
  const firestore = async (req, res, body) => {
    const cors = { "Access-Control-Allow-Origin": "*" };
    if (store === "hang") return;
    if (store === "drop") return req.socket.destroy();
    if (store === "error") return res.writeHead(503, cors).end("{}");
    if (store === "accept") return res.writeHead(200, cors).end("{}");
    const r = await fetch(`http://${emulator}${req.url}`, { method: req.method, headers: { "Content-Type": req.headers["content-type"] }, body });
    res.writeHead(r.status, { ...cors, "Content-Type": "application/json" }).end(await r.text());
  };
  const servers = [http.createServer(record("local", serve))];
  if (secure) {
    const tls = certificate();
    servers.push(https.createServer(tls, record("site", serve)), https.createServer(tls, record("firestore", firestore)));
  }
  const ports = await Promise.all(servers.map(listen));
  return {
    log,
    base: `http://127.0.0.1:${ports[0]}`,
    setStore: (mode) => (store = mode),
    chromiumArgs: secure ? [`--host-resolver-rules=MAP devluce-studio.web.app:443 127.0.0.1:${ports[1]},MAP firestore.googleapis.com:443 127.0.0.1:${ports[2]},MAP * ~NOTFOUND,EXCLUDE 127.0.0.1`] : [],
    close: () => servers.forEach((s) => (s.closeAllConnections(), s.close())),
  };
}

/** A real server the hostile mails point at. It answers everything, and notes every connection, even one that asks for nothing. */
export async function startTrap() {
  const hits = [];
  let connections = 0;
  const server = http.createServer((req, res) => {
    hits.push(`${req.method} ${req.url}`);
    const type = /css/.test(req.url) ? "text/css" : /js/.test(req.url) ? "text/javascript" : "image/gif";
    const body = { "text/css": "body{background:red}", "text/javascript": "parent.postMessage('ran','*')", "image/gif": Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64") }[type];
    res.writeHead(200, { "Content-Type": type, "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" }).end(body);
  });
  server.on("connection", () => connections++);
  const port = await listen(server);
  return {
    port,
    host: `127.0.0.1:${port}`,
    hits,
    get connections() {
      return connections;
    },
    reset() {
      hits.length = 0;
      connections = 0;
    },
    close: () => (server.closeAllConnections(), server.close()),
  };
}

/** Playwright marks itself as automated; the counters rightly skip that, so tests of real sending undo it. */
export const HUMAN_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
export const asHuman = (context) => context.addInitScript(() => Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }));

export async function openTool(page, base, seg = "", query = "") {
  await page.goto(`${base}/kasom-mail/${seg ? `${seg}/` : ""}${query || (seg ? "" : "?lang=en")}`);
  await page.waitForSelector("html[data-ready]");
}

const settled = () => !document.getElementById("status").textContent && (document.getElementById("error").textContent || !document.getElementById("mail").hidden);
/** Opens files (or the sample) and waits for the mail or for an explanation. Returns the explanation, or "". */
export async function load(page, files, timeout = 30_000) {
  if (files) await page.setInputFiles("#file", files);
  else await page.click("[data-sample]");
  await page.waitForFunction(settled, null, { timeout });
  return page.textContent("#error");
}
export const asFile = (name, bytes) => ({ name, mimeType: "application/octet-stream", buffer: Buffer.from(bytes) });
/** The document inside the locked frame. Playwright can look inside; the page itself cannot. */
export async function mailFrame(page) {
  const frame = await (await page.waitForSelector("#frame-box iframe", { state: "attached" })).contentFrame();
  await frame.waitForLoadState("load");
  return frame;
}
export async function saved(page, click) {
  await page.waitForTimeout(120); // Chromium itself drops more than ten downloads a second
  const [download] = await Promise.all([page.waitForEvent("download"), click()]);
  return { name: download.suggestedFilename(), bytes: fs.readFileSync(await download.path()) };
}
