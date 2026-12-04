#!/usr/bin/env node
/**
 * Local static site verification for DevLuce App Studio, SwipeClean, CrownGrid & ZeroSlip Web Hubs.
 * Checks:
 * 1. Zero unowned/placeholder domain matches across all site files
 * 2. All required root files (.nojekyll, app-ads.txt, robots.txt, sitemap.xml, index.html)
 *    and required 6 /swipeclean/ + 6 /crowngrid/ + 6 /zeroslip/ pages exist (19 total)
 * 3. All <script type="application/ld+json"> parse cleanly, zero aggregateRating, zero HowTo,
 *    valid canonical domain URLs that resolve locally
 * 4. Every internal href and src resolves to an existing file in the repo, and zero /vs/ links remain
 * 5. Bidirectional hreflang and query-less trailing-slash canonical consistency on all
 *    /swipeclean/, /crowngrid/, and /zeroslip/ pages
 * 6. sitemap.xml URLs all resolve to real files and cover all 19 hub/app pages
 * 7. Explicit width/height on all <img> tags (CLS = 0) and WebP screenshot size < 100 KB
 * 8. XSS safety audit on crowngrid/challenge.js & zeroslip/challenge.js
 *    (zero innerHTML / outerHTML / insertAdjacentHTML / document.write)
 * 9. Zero v1.0 unimplemented feature claims in zeroslip/ pages
 */

import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = process.cwd();
const ROOT = path.join(REPO_ROOT, "firebase-hosting", "public");
const SITE_ORIGIN = "https://devluce-studio.web.app";
const APP_SLUGS = [
  "swipeclean",
  "crowngrid",
  "zeroslip",
  "studyblock",
  "piprelic",
  "ricoflux",
  "loadrack",
  "peakdeck",
  "neatloop",
  "twinspool",
];
const FORBIDDEN_RE = new RegExp("(" + APP_SLUGS.join("|") + ")\\.app", "i");
const LEGACY_DOMAIN_RE = /devluce\.github\.io/i;
const FORBIDDEN_CONTENT_RE = /(FAQPage|tabletin)/i;
const TWINSPOOL_TRADEMARK_RE = /\b(kodak|fujifilm|fuji|portra|cinestill|ilford|pentax|leica|contax|olympus|ricoh|nikon|canon|agfa|polaroid|instax|kodachrome|tri-x|superia|velvia|provia|ektar|gold\s+200|lomography|lomo|hasselblad|minolta|yashica|mamiya)\b/i;
const TWINSPOOL_IAP_RE = /(\biap\b|\bpro\b|구독|유료|subscription|in-app\s+purchase|paid\s+tier)/i;
const ZEROSLIP_UNIMPLEMENTED_RE = /(home\s+screen\s+widget|홈\s*화면\s*위젯|홈\s*위젯|효과음|sound\s+effects)/i;
const errors = [];
const warnings = [];

const REQUIRED_PAGES = [
  "index.html",
  ...APP_SLUGS.flatMap((slug) => [
    `${slug}/index.html`,
    `${slug}/ko/index.html`,
    `${slug}/privacy/index.html`,
    `${slug}/ko/privacy/index.html`,
    `${slug}/support/index.html`,
    `${slug}/ko/support/index.html`,
  ]),
  "twinspool/diptych/index.html",
  "twinspool/ja/index.html",
  "twinspool/es/index.html",
  "twinspool/de/index.html",
  "twinspool/zh-hant/index.html",
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const allFiles = walk(ROOT);
const htmlFiles = allFiles.filter((f) => f.endsWith(".html")).sort();
const textFiles = allFiles.filter((f) => /\.(html|css|xml|txt|md|mjs|js|json)$/i.test(f));

// 1. Forbidden domain & legacy devluce.github.io check in Firebase Hosting public/
for (const f of textFiles) {
  const rel = path.relative(ROOT, f);
  const content = fs.readFileSync(f, "utf8");
  if (FORBIDDEN_RE.test(content)) {
    errors.push(`Forbidden unowned domain found in ${rel}`);
  }
  if (LEGACY_DOMAIN_RE.test(content)) {
    errors.push(`Legacy devluce.github.io reference found in firebase-hosting/public/${rel}`);
  }
  if (FORBIDDEN_CONTENT_RE.test(content)) {
    errors.push(`Forbidden FAQPage or TableTin reference found in firebase-hosting/public/${rel}`);
  }
}

// 2. Root files & required pages check
for (const reqFile of ["app-ads.txt", "robots.txt", "sitemap.xml", "index.html", "studio.css"]) {
  const fp = path.join(ROOT, reqFile);
  if (!fs.existsSync(fp)) {
    errors.push(`Missing required Firebase Hosting file: ${reqFile}`);
  } else if (fs.statSync(fp).size === 0) {
    errors.push(`Required Firebase Hosting file is empty: ${reqFile}`);
  }
}

const appAds = fs.readFileSync(path.join(ROOT, "app-ads.txt"), "utf8");
if (!appAds.includes("google.com, pub-2052076226310474, DIRECT, f08c47fec0942fa0")) {
  errors.push("firebase-hosting/public/app-ads.txt missing AdMob publisher line");
}

const fbRobots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
if (!fbRobots.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`)) {
  errors.push("firebase-hosting/public/robots.txt missing Firebase Hosting sitemap URL");
}

for (const reqPage of REQUIRED_PAGES) {
  if (!fs.existsSync(path.join(ROOT, reqPage))) {
    errors.push(`Missing required HTML page: ${reqPage}`);
  }
}

// Helper to resolve internal URL path to repo file
function resolveInternalPath(urlPath, fromFile) {
  const clean = urlPath.split("#")[0].split("?")[0];
  if (!clean) return true; // pure fragment like #features
  let target;
  if (clean.startsWith("/")) {
    target = path.join(ROOT, clean.slice(1));
  } else {
    target = path.resolve(path.dirname(fromFile), clean);
  }
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  if (fs.existsSync(path.join(target, "index.html"))) return true;
  return false;
}

// Collect strings inside parsed JSON-LD to verify site-local URLs resolve
function checkJsonLdUrls(node, rel, file) {
  if (typeof node === "string") {
    if (node.startsWith(SITE_ORIGIN)) {
      const localPath = node.slice(SITE_ORIGIN.length) || "/";
      if (!resolveInternalPath(localPath, file)) {
        errors.push(`${rel}: JSON-LD site URL does not resolve locally: ${node}`);
      }
    }
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) checkJsonLdUrls(item, rel, file);
    return;
  }
  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (k === "@id") continue; // fragment identifiers like #app are entity IDs
      checkJsonLdUrls(v, rel, file);
    }
  }
}

// 3. HTML checks: JSON-LD, href/src, canonical, hreflang, img width/height, meta length
let jsonLdCount = 0;
let imgCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file);
  const html = fs.readFileSync(file, "utf8");

  // Meta title length check
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch) {
    errors.push(`${rel}: missing <title>`);
  } else {
    const titleText = titleMatch[1].replace(/&amp;/g, "&").trim();
    if (titleText.length > 60) {
      errors.push(`${rel}: <title> exceeds 60 chars (${titleText.length}): ${titleText}`);
    }
  }

  // Meta description length check
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch) {
    errors.push(`${rel}: missing meta description`);
  } else {
    const descText = descMatch[1].replace(/&amp;/g, "&").trim();
    if (descText.length > 155) {
      errors.push(`${rel}: meta description exceeds 155 chars (${descText.length})`);
    }
  }

  // Canonical trailing slash & query-less check
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch) {
    errors.push(`${rel}: missing canonical link`);
  } else {
    const canon = canonMatch[1];
    if (!canon.startsWith(SITE_ORIGIN) || !canon.endsWith("/") || canon.includes("?")) {
      errors.push(`${rel}: canonical must start with ${SITE_ORIGIN}, have no query, and end with '/': ${canon}`);
    }
  }

  // Bidirectional hreflang check on all 10 app pages
  if (rel.startsWith("twinspool/")) {
    let requiredLangs = ["en", "ko", "ja", "es", "de", "zh-Hant", "x-default"];
    if (rel === "twinspool/diptych/index.html") {
      requiredLangs = ["en", "x-default"];
    } else if (rel.includes("/privacy/") || rel.includes("/support/")) {
      requiredLangs = ["en", "ko", "x-default"];
    }
    for (const lang of requiredLangs) {
      const re = new RegExp(`<link\\s+rel="alternate"\\s+hreflang="${lang}"\\s+href="([^"]+)"`, "i");
      const m = html.match(re);
      if (!m) {
        errors.push(`${rel}: missing hreflang="${lang}"`);
      } else {
        const u = m[1];
        if (!u.startsWith(SITE_ORIGIN) || !u.endsWith("/")) {
          errors.push(`${rel}: hreflang="${lang}" URL invalid: ${u}`);
        }
        const pathPart = u.slice(SITE_ORIGIN.length);
        if (!resolveInternalPath(pathPart, file)) {
          errors.push(`${rel}: hreflang="${lang}" target does not exist locally: ${u}`);
        }
      }
    }
    if (TWINSPOOL_TRADEMARK_RE.test(html)) {
      errors.push(`${rel}: contains forbidden third-party film/camera trademark`);
    }
    if (TWINSPOOL_IAP_RE.test(html)) {
      errors.push(`${rel}: contains forbidden IAP/Pro/subscription/paid phrase`);
    }
  } else if (APP_SLUGS.some((slug) => rel.startsWith(`${slug}/`))) {
    for (const lang of ["en-US", "ko-KR", "x-default"]) {
      const re = new RegExp(`<link\\s+rel="alternate"\\s+hreflang="${lang}"\\s+href="([^"]+)"`, "i");
      const m = html.match(re);
      if (!m) {
        errors.push(`${rel}: missing hreflang="${lang}"`);
      } else {
        const u = m[1];
        if (!u.startsWith(SITE_ORIGIN) || !u.endsWith("/")) {
          errors.push(`${rel}: hreflang="${lang}" URL invalid: ${u}`);
        }
        const pathPart = u.slice(SITE_ORIGIN.length);
        if (!resolveInternalPath(pathPart, file)) {
          errors.push(`${rel}: hreflang="${lang}" target does not exist locally: ${u}`);
        }
      }
    }
  }

  if (rel.includes("/vs/") || /href="[^"]*\/vs\//i.test(html)) {
    errors.push(`${rel}: contains forbidden /vs/ competitor comparison path or link`);
  }

  if (rel.startsWith("zeroslip/") && ZEROSLIP_UNIMPLEMENTED_RE.test(html)) {
    errors.push(`${rel}: contains forbidden v1.0 unimplemented feature reference`);
  }

  // JSON-LD parsing & schema guardrails
  const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = ldRegex.exec(html)) !== null) {
    jsonLdCount++;
    const raw = match[1].trim();
    try {
      const parsed = JSON.parse(raw);
      const serialized = JSON.stringify(parsed);
      if (/aggregateRating/i.test(serialized)) {
        errors.push(`${rel}: JSON-LD contains forbidden aggregateRating`);
      }
      if (/"@type"\s*:\s*"HowTo"/i.test(serialized)) {
        errors.push(`${rel}: JSON-LD contains deprecated HowTo schema`);
      }
      if (FORBIDDEN_RE.test(serialized)) {
        errors.push(`${rel}: JSON-LD contains forbidden domain`);
      }
      checkJsonLdUrls(parsed, rel, file);
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD block: ${e.message}`);
    }
  }

  // OpenGraph / Twitter image resolution check
  const ogImgRegex = /<meta\s+(?:property="og:image"|name="twitter:image")\s+content="([^"]+)"/gi;
  let ogMatch;
  while ((ogMatch = ogImgRegex.exec(html)) !== null) {
    const imgUrl = ogMatch[1];
    if (imgUrl.startsWith(SITE_ORIGIN)) {
      const localPath = imgUrl.slice(SITE_ORIGIN.length);
      if (!resolveInternalPath(localPath, file)) {
        errors.push(`${rel}: meta image does not exist locally: ${imgUrl}`);
      }
    }
  }

  // Internal href & src check
  const attrRegex = /\b(href|src)="([^"]+)"/gi;
  let attrMatch;
  while ((attrMatch = attrRegex.exec(html)) !== null) {
    const [, attr, val] = attrMatch;
    if (
      val.startsWith("mailto:") ||
      val.startsWith("tel:") ||
      val.startsWith("crowngrid://") ||
      val.startsWith("zeroslip://") ||
      val.startsWith("neatloop://") ||
      val.startsWith("twinspool://") ||
      val.startsWith("#")
    ) {
      continue;
    }
    if (val.startsWith("http://") || val.startsWith("https://")) {
      if (val.startsWith(SITE_ORIGIN)) {
        const localPath = val.slice(SITE_ORIGIN.length) || "/";
        if (!resolveInternalPath(localPath, file)) {
          errors.push(`${rel}: absolute site ${attr} does not resolve: ${val}`);
        }
      }
      continue;
    }
    if (!resolveInternalPath(val, file)) {
      errors.push(`${rel}: broken internal ${attr}="${val}"`);
    }
  }

  // Check explicit width and height on every <img>
  const imgRegex = /<img\b[^>]*>/gi;
  let imgMatch;
  while ((imgMatch = imgRegex.exec(html)) !== null) {
    imgCount++;
    const tag = imgMatch[0];
    if (!/\bwidth="\d+"/.test(tag) || !/\bheight="\d+"/.test(tag)) {
      errors.push(`${rel}: <img> missing explicit width/height: ${tag.slice(0, 80)}`);
    }
  }
}

// 4. Verify sitemap.xml URLs exist locally & cover all required pages
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locRegex = /<loc>([^<]+)<\/loc>/g;
const xhtmlHrefRegex = /xhtml:link[^>]*href="([^"]+)"/g;
const locSet = new Set();

for (const re of [locRegex, xhtmlHrefRegex]) {
  let m;
  while ((m = re.exec(sitemap)) !== null) {
    const url = m[1].trim();
    if (re === locRegex) locSet.add(url);
    if (!url.startsWith(SITE_ORIGIN) || !url.endsWith("/")) {
      errors.push(`sitemap.xml URL invalid or missing trailing slash: ${url}`);
      continue;
    }
    const localPath = url.slice(SITE_ORIGIN.length) || "/";
    if (!resolveInternalPath(localPath, path.join(ROOT, "sitemap.xml"))) {
      errors.push(`sitemap.xml URL does not map to local file: ${url}`);
    }
  }
}

for (const reqPage of REQUIRED_PAGES) {
  const expectedUrl =
    reqPage === "index.html"
      ? `${SITE_ORIGIN}/`
      : `${SITE_ORIGIN}/${reqPage.replace(/index\.html$/, "")}`;
  if (!locSet.has(expectedUrl)) {
    errors.push(`sitemap.xml missing required <loc>: ${expectedUrl}`);
  }
}

// 5. Screenshot size check (< 100 KB)
const webpFiles = allFiles.filter((f) => f.endsWith(".webp"));
for (const wf of webpFiles) {
  const bytes = fs.statSync(wf).size;
  if (bytes >= 100 * 1024) {
    errors.push(`Screenshot exceeds 100 KB: ${path.relative(ROOT, wf)} (${(bytes / 1024).toFixed(1)} KB)`);
  }
}

// 6. XSS safety check on interactive scripts
for (const relJs of [
  "crowngrid/challenge.js",
  "zeroslip/challenge.js",
  "loadrack/plate-calc.js",
  "peakdeck/peakdeck-ui.js",
  "neatloop/neatloop-ui.js",
  "neatloop/neatloop-nl1.js",
  "twinspool/twinspool-engine.js",
  "twinspool/twinspool-ui.js",
]) {
  const jsPath = path.join(ROOT, relJs);
  if (!fs.existsSync(jsPath)) {
    errors.push(`Missing ${relJs}`);
  } else {
    const js = fs.readFileSync(jsPath, "utf8");
    if (/innerHTML|outerHTML|insertAdjacentHTML|document\.write/i.test(js)) {
      errors.push(`${relJs} uses unsafe HTML injection API`);
    }
    if (relJs.endsWith("challenge.js") && (!js.includes("textContent") || !js.includes("URLSearchParams"))) {
      errors.push(`${relJs} missing URLSearchParams or safe textContent rendering`);
    }
    if (relJs === "zeroslip/challenge.js" && (!js.includes('"USD"') || !js.includes('"KRW"'))) {
      errors.push(`${relJs} missing strict USD/KRW currency whitelist`);
    }
  }
}
if (!fs.existsSync(path.join(ROOT, "peakdeck/peakdeck-engine.js"))) {
  errors.push("Missing peakdeck/peakdeck-engine.js");
}
if (!fs.existsSync(path.join(ROOT, "neatloop/neatloop-nl1.js"))) {
  errors.push("Missing neatloop/neatloop-nl1.js");
}

// 7. GitHub Pages root portfolio & 1·2호 zero-downtime HTTP 200 preservation checks
const ghIndex = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
if (/noindex/i.test(ghIndex)) {
  errors.push("Root index.html must not contain noindex");
}
if (!ghIndex.includes('<link rel="canonical" href="https://devluce.github.io/">')) {
  errors.push("Root index.html missing canonical https://devluce.github.io/");
}
if (!ghIndex.includes("https://apps.apple.com/kr/app/id6799967025")) {
  errors.push("Root index.html missing Today Mound App Store URL");
}
if (/(swipeclean|crowngrid|zeroslip|studyblock|piprelic|ricoflux|loadrack|peakdeck|neatloop|twinspool|FAQPage)/i.test(ghIndex)) {
  errors.push("Root index.html must not expose factory/legacy app slugs or FAQPage");
}
const ghRobots = fs.readFileSync(path.join(REPO_ROOT, "robots.txt"), "utf8").trim();
for (const reqLine of [
  "Allow: /",
  "Disallow: /swipeclean/",
  "Disallow: /crowngrid/",
  "Disallow: /zeroslip/",
  "Sitemap: https://devluce.github.io/sitemap.xml",
]) {
  if (!ghRobots.includes(reqLine)) {
    errors.push(`Root robots.txt missing required directive: ${reqLine}`);
  }
}
const ghSitemapPath = path.join(REPO_ROOT, "sitemap.xml");
if (!fs.existsSync(ghSitemapPath)) {
  errors.push("Root sitemap.xml is missing");
} else {
  const ghSitemap = fs.readFileSync(ghSitemapPath, "utf8");
  if (!ghSitemap.includes("<loc>https://devluce.github.io/</loc>")) {
    errors.push("Root sitemap.xml missing https://devluce.github.io/");
  }
  if (/(swipeclean|crowngrid|zeroslip|studyblock|piprelic|ricoflux|loadrack|peakdeck|neatloop|twinspool)/i.test(ghSitemap)) {
    errors.push("Root sitemap.xml must not include legacy or factory app paths");
  }
}
const ghJs = fs.readFileSync(path.join(REPO_ROOT, "portfolio.js"), "utf8");
if (/innerHTML|outerHTML|insertAdjacentHTML|document\.write/i.test(ghJs)) {
  errors.push("Root portfolio.js uses unsafe HTML injection API");
}
for (const legacyPage of [
  "swipeclean/index.html",
  "swipeclean/ko/index.html",
  "swipeclean/privacy/index.html",
  "swipeclean/ko/privacy/index.html",
  "swipeclean/support/index.html",
  "swipeclean/ko/support/index.html",
  "crowngrid/index.html",
  "crowngrid/ko/index.html",
  "crowngrid/privacy/index.html",
  "crowngrid/ko/privacy/index.html",
  "crowngrid/support/index.html",
  "crowngrid/ko/support/index.html",
]) {
  const lp = path.join(REPO_ROOT, legacyPage);
  if (!fs.existsSync(lp)) {
    errors.push(`Missing preserved GitHub Pages guard file: ${legacyPage}`);
  } else {
    const content = fs.readFileSync(lp, "utf8");
    const expectedCanon = `${SITE_ORIGIN}/${legacyPage.replace(/index\.html$/, "")}`;
    if (!content.includes(`<link rel="canonical" href="${expectedCanon}"`)) {
      errors.push(`Preserved page ${legacyPage} missing canonical -> ${expectedCanon}`);
    }
  }
}

console.log(`Checked ${htmlFiles.length} HTML pages, ${jsonLdCount} JSON-LD blocks, ${imgCount} <img> tags, ${locSet.size} sitemap <loc> entries, ${webpFiles.length} WebP screenshots.`);
if (warnings.length) {
  console.warn("Warnings:\n- " + warnings.join("\n- "));
}
if (errors.length) {
  console.error("ERRORS:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("ALL STATIC VERIFICATION CHECKS PASSED.");
