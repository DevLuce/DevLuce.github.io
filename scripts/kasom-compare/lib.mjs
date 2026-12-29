/** Shared helpers for the Kasom Compare tests: a local copy of the hosting setup and a Firestore stand-in.
 *  Nothing here can reach the internet: Chromium resolves every other host name to "not found". */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const REPO = fileURLToPath(new URL("../../", import.meta.url));
export const WORK = process.env.KC_WORK || "/Volumes/DevCache/tmp/kasom-compare/work";
export const FIX = path.join(WORK, "fixtures");
const PLAYWRIGHT = process.env.PLAYWRIGHT_DIR || "/Volumes/DevCache/match-open-ai-tools";
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.join(PLAYWRIGHT, "browsers");
export const { chromium, webkit } = createRequire(path.join(PLAYWRIGHT, "package.json"))("playwright");

const ROOT = path.join(REPO, "firebase-hosting", "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".wasm": "application/wasm" };

const glob = (source) =>
  new RegExp(`^${source.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*\/|\*\*|\*/g, (m) => (m === "**/" ? "(?:.*/)?" : m === "**" ? ".*" : "[^/]*"))}$`);
const RULES = JSON.parse(fs.readFileSync(path.join(REPO, "firebase.json"), "utf8")).hosting.headers.map((h) => [glob(h.source), h.headers]);

let slow = null; // { path, ms }: answers one address late
async function serve(req, res) {
  const url = new URL(req.url, "http://x");
  if (slow && url.pathname === slow.path) await new Promise((ok) => setTimeout(ok, slow.ms));
  let file = path.join(ROOT, path.normalize(decodeURIComponent(url.pathname)));
  if (file.startsWith(ROOT) && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) return res.writeHead(404).end();
  const headers = { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" };
  for (const [re, list] of RULES) if (re.test(url.pathname)) for (const h of list) headers[h.key] = h.value;
  res.writeHead(200, headers);
  fs.createReadStream(file).pipe(res);
}

function certificate() {
  const dir = path.join(WORK, "tls");
  if (!fs.existsSync(path.join(dir, "cert.pem"))) {
    fs.mkdirSync(dir, { recursive: true });
    execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "30", "-subj", "/CN=kasom-compare-test", "-keyout", path.join(dir, "key.pem"), "-out", path.join(dir, "cert.pem")], { stdio: "ignore" });
  }
  return { key: fs.readFileSync(path.join(dir, "key.pem")), cert: fs.readFileSync(path.join(dir, "cert.pem")) };
}

const listen = (server) => new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server.address().port)));

/** log: every request that reached either server, with its full body. */
export async function startServers({ emulator = null } = {}) {
  const log = [];
  let firestoreMode = emulator ? "forward" : "accept";
  const record = (host, next) => (req, res) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const body = Buffer.concat(chunks);
      log.push({ host, method: req.method, url: req.url, headers: req.headers, body: body.toString("utf8"), bytes: body.length });
      next(req, res, body);
    });
  };
  const firestore = async (req, res, body) => {
    const cors = { "Access-Control-Allow-Origin": "*" };
    if (firestoreMode === "hang") return;
    if (firestoreMode === "drop") return req.socket.destroy();
    if (firestoreMode === "error") return res.writeHead(503, cors).end("{}");
    if (firestoreMode === "accept") return res.writeHead(200, cors).end("{}");
    const r = await fetch(`http://${emulator}${req.url}`, { method: req.method, headers: { "Content-Type": req.headers["content-type"] }, body });
    res.writeHead(r.status, { ...cors, "Content-Type": "application/json" }).end(await r.text());
  };
  const tls = certificate();
  const servers = [http.createServer(record("local", serve)), https.createServer(tls, record("site", serve)), https.createServer(tls, record("firestore", firestore))];
  const [local, site, store] = await Promise.all(servers.map(listen));
  return {
    log,
    local: `http://127.0.0.1:${local}`,
    setSlow: (s) => (slow = s),
    setFirestore: (m) => (firestoreMode = m),
    chromiumArgs: [
      `--host-resolver-rules=MAP devluce-studio.web.app:443 127.0.0.1:${site},MAP firestore.googleapis.com:443 127.0.0.1:${store},MAP * ~NOTFOUND,EXCLUDE 127.0.0.1`,
    ],
    close: () => servers.forEach((s) => (s.closeAllConnections(), s.close())),
  };
}

export const SITE = "https://devluce-studio.web.app";
/** Playwright marks itself as automated; the counters rightly skip that, so tests of real sending undo it. */
export const HUMAN_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
export const asHuman = (context) => context.addInitScript(() => Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }));

export async function openTool(page, base, seg = "", query = "") {
  await page.goto(`${base}/kasom-compare/${seg ? `${seg}/` : ""}${query}`);
  await page.waitForFunction(() => document.readyState === "complete");
}

export async function pick(page, a, b) {
  await page.setInputFiles('[data-input="a"]', a);
  if (b) await page.setInputFiles('[data-input="b"]', b);
}

/** Waits until the comparison ends and returns what the page shows. */
export async function outcome(page, timeout = 60_000) {
  await page.waitForFunction(
    () => document.getElementById("cancel").hidden && (!document.getElementById("result").hidden || [...document.querySelectorAll(".kc-error")].some((e) => e.textContent)),
    null,
    { timeout }
  );
  return page.evaluate(() => {
    const t = (id) => document.getElementById(id).textContent.replace(/[.,]/g, "");
    const shown = !document.getElementById("result").hidden;
    const errors = [...document.querySelectorAll(".kc-error")].filter((e) => e.textContent).map((e) => ({ at: e.dataset.error || "general", text: e.textContent }));
    return {
      shown,
      errors,
      total: shown ? +t("n-mod") + +t("n-ins") + +t("n-del") : null,
      mod: +t("n-mod"), ins: +t("n-ins"), del: +t("n-del"),
      zero: !document.getElementById("zero").hidden,
      notes: [...document.querySelectorAll("#notes li")].map((e) => e.textContent),
      marks: [...document.querySelectorAll(".kc-c")].slice(0, 60).map((e) => `${e.tagName}:${e.querySelector(".kc-c__t").textContent}`),
    };
  });
}
