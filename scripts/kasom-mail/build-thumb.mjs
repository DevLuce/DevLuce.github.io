/** Takes the hub thumbnail from the sample mail and records its size in screen-manifest.json.
 *  Usage: node scripts/kasom-mail/build-thumb.mjs, then node scripts/build-i18n.mjs */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium, load, mailFrame, openTool, REPO, ROOT, startServer, WORK } from "./lib.mjs";

const src = "/assets/screens/kasom-mail-thumb.webp";
const server = await startServer();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 960, height: 600 }, deviceScaleFactor: 2 });
await openTool(page, server.base);
await load(page);
await mailFrame(page);
await page.evaluate(() => scrollTo(0, document.getElementById("mail").getBoundingClientRect().top + scrollY - 12));
const png = path.join(WORK, "thumb.png");
await page.screenshot({ path: png });
await browser.close();
server.close();
execFileSync("cwebp", ["-quiet", "-q", "82", "-resize", "480", "300", png, "-o", path.join(ROOT, src)]);

const file = path.join(REPO, "scripts/i18n/screen-manifest.json");
const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
manifest["kasom-mail"] = { thumb: { src, width: 480, height: 300, bytes: fs.statSync(path.join(ROOT, src)).size } };
fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
