#!/usr/bin/env node
/** Makes the binary files of /kasom-redact/: icons, app screens and the six sample contracts.
 *  Run only when a source changes; results are committed.
 *  Usage: node scripts/kasom-redact/build-assets.mjs <store asset folder> <folder with unpacked @fontsource packages> */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium, REPO, WORK } from "./lib.mjs";
import { SAMPLES } from "../i18n/kasom-redact-samples.mjs";

const [assets, fonts] = process.argv.slice(2);
const PUBLIC = path.join(REPO, "firebase-hosting", "public");
fs.mkdirSync(WORK, { recursive: true });

/* Icons and screens */
const icon = path.join(assets, "icon-web-512.png");
fs.copyFileSync(icon, path.join(PUBLIC, "assets/icons/kasom-redact.png"));
execFileSync("sips", ["-z", "192", "192", icon, "--out", path.join(PUBLIC, "assets/icons/kasom-redact-192.png")], { stdio: "ignore" });
const manifestFile = path.join(REPO, "scripts/i18n/screen-manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));
const screens = {};
for (const lang of ["en", "ko", "ja"]) {
  screens[lang] = [1, 2, 3, 4, 5].map((n) => {
    const src = `/assets/screens/kasom-redact${lang === "en" ? "" : `-${lang}`}-s${n}.webp`;
    const out = path.join(PUBLIC, src);
    // Sharp enough to read the app's labels, always under the site's 100 KB limit.
    for (const q of [88, 82, 76, 70, 64]) {
      execFileSync("cwebp", ["-quiet", "-q", q, "-m", "6", "-sharp_yuv", "-resize", "1600", "1000", path.join(assets, "store", lang, `mas-${lang}-0${n}.png`), "-o", out]);
      if (fs.statSync(out).size < 99_000) break;
    }
    return { src, width: 1600, height: 1000, bytes: fs.statSync(out).size };
  });
}
const thumb = path.join(PUBLIC, "assets/screens/kasom-redact-thumb.webp");
manifest["kasom-redact"] = {
  screens: screens.en,
  thumb: { src: "/assets/screens/kasom-redact-thumb.webp", width: 480, height: 300, bytes: fs.existsSync(thumb) ? fs.statSync(thumb).size : 0 },
};
fs.writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);

/* Sample contracts: page 1 is real text, page 2 a tilted gray "scan" */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const css = (s) => `
  @page { size: A4; margin: 0 }
  * { box-sizing: border-box; margin: 0 }
  body { font: 11pt/1.7 "${s.font}"; color: #1b1d21 }
  section { width: 210mm; height: 297mm; padding: 24mm 22mm; overflow: hidden; position: relative; break-after: page }
  section:last-child { break-after: auto }
  h1 { font-size: 22pt; line-height: 1.3; margin: 3mm 0 8mm } h2 { font-size: 11.5pt; margin-top: 6mm }
  .mark { font-size: 9pt; color: #565b64 } table { width: 100%; border-collapse: collapse; margin: 8mm 0 }
  td { border-bottom: 0.3mm solid #cfd3d9; padding: 2mm 0 } td:first-child { width: 42mm; color: #565b64 }
  .after { margin-top: 8mm } img { position: absolute; inset: 0; width: 100%; height: 100% }`;
const table = (rows) => `<table>${rows.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</table>`;
const out = path.join(PUBLIC, "kasom-redact/assets/samples");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [lang, s] of Object.entries(SAMPLES)) {
  const dir = path.join(fonts, s.pkg, "package");
  const base = path.join(dir, `.sample-${s.file}.html`);
  const head = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${esc(s.title)}</title><link rel="stylesheet" href="400.css"><link rel="stylesheet" href="700.css"><style>${css(s)}</style>`;
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1.9 });
  const show = async (html) => {
    fs.writeFileSync(base, html);
    await page.goto(`file://${base}`);
    await page.evaluate(() => document.fonts.ready);
  };
  await show(`${head}<style>html{background:#f1f1ef;filter:grayscale(1)} section{transform:rotate(-0.6deg) scale(.985)}</style><section><p class="mark">${esc(s.mark)}</p><h1>${esc(s.annex)}</h1>${table(s.annexRows)}<p class="after">${esc(s.annexNote)}</p></section>`);
  const scan = (await page.screenshot({ type: "jpeg", quality: 55 })).toString("base64");
  await show(
    `${head}<section><p class="mark">${esc(s.mark)}</p><h1>${esc(s.title)}</h1><p>${esc(s.intro)}</p>${table(s.rows)}${s.clauses.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join("")}<p class="after">${esc(s.contact)}</p></section><section><img alt="" src="data:image/jpeg;base64,${scan}"></section>`
  );
  await page.pdf({ path: path.join(out, `${s.file}.pdf`), preferCSSPageSize: true, tagged: false });
  await page.close();
  fs.rmSync(base);
  console.log(s.file, fs.statSync(path.join(out, `${s.file}.pdf`)).size);
}
await browser.close();
console.log(Object.entries(screens).map(([l, v]) => `${l}: ${v.map((x) => Math.round(x.bytes / 1000)).join(" ")} KB`).join("\n"));
