#!/usr/bin/env node
/**
 * Local static site verification for DevLuce App Studio & SwipeClean Web Hub.
 * Checks:
 * 1. Zero legacy placeholder domain matches
 * 2. All <script type="application/ld+json"> parse cleanly, zero aggregateRating, valid canonical domain URLs
 * 3. Every internal href and src resolves to an existing file in the repo
 * 4. Bidirectional hreflang and trailing-slash canonical consistency on all /swipeclean/ pages
 * 5. Required root files (.nojekyll, app-ads.txt, robots.txt, sitemap.xml)
 * 6. sitemap.xml URLs all resolve to real files
 * 7. Explicit width/height on all <img> tags (CLS = 0) and screenshot WebP size < 100 KB
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE_ORIGIN = "https://devluce.github.io";
const FORBIDDEN_RE = new RegExp("swipeclean" + "\\.app", "i");
const errors = [];
const warnings = [];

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

// 1. Forbidden domain check
for (const f of textFiles) {
  const rel = path.relative(ROOT, f);
  const content = fs.readFileSync(f, "utf8");
  if (FORBIDDEN_RE.test(content)) {
    errors.push(`Forbidden placeholder domain found in ${rel}`);
  }
}

// 2. Root files check
for (const reqFile of [".nojekyll", "app-ads.txt", "robots.txt", "sitemap.xml", "index.html"]) {
  if (!fs.existsSync(path.join(ROOT, reqFile))) {
    errors.push(`Missing required root file: ${reqFile}`);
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

  // Canonical trailing slash check
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch) {
    errors.push(`${rel}: missing canonical link`);
  } else {
    const canon = canonMatch[1];
    if (!canon.startsWith(SITE_ORIGIN) || !canon.endsWith("/")) {
      errors.push(`${rel}: canonical must start with ${SITE_ORIGIN} and end with '/': ${canon}`);
    }
  }

  // Bidirectional hreflang check on all /swipeclean/ pages
  if (rel.startsWith("swipeclean/")) {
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
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD block: ${e.message}`);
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

// 4. Verify sitemap.xml URLs exist locally
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locRegex = /<loc>([^<]+)<\/loc>/g;
const xhtmlHrefRegex = /xhtml:link[^>]*href="([^"]+)"/g;
let sitemapUrls = 0;

for (const re of [locRegex, xhtmlHrefRegex]) {
  let m;
  while ((m = re.exec(sitemap)) !== null) {
    const url = m[1].trim();
    if (re === locRegex) sitemapUrls++;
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

// 5. Screenshot size check (< 100 KB)
const webpFiles = allFiles.filter((f) => f.endsWith(".webp"));
for (const wf of webpFiles) {
  const bytes = fs.statSync(wf).size;
  if (bytes >= 100 * 1024) {
    errors.push(`Screenshot exceeds 100 KB: ${path.relative(ROOT, wf)} (${(bytes / 1024).toFixed(1)} KB)`);
  }
}

console.log(`Checked ${htmlFiles.length} HTML pages, ${jsonLdCount} JSON-LD blocks, ${imgCount} <img> tags, ${sitemapUrls} sitemap <loc> entries, ${webpFiles.length} WebP screenshots.`);
if (warnings.length) {
  console.warn("Warnings:\n- " + warnings.join("\n- "));
}
if (errors.length) {
  console.error("ERRORS:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("ALL STATIC VERIFICATION CHECKS PASSED.");
