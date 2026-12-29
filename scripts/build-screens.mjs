#!/usr/bin/env node
/**
 * Converts real-device PNG captures for all 20 DevLuce Studio apps into lightweight WebP assets
 * under firebase-hosting/public/assets/screens/ (<100 KB each) and writes exact pixel dimensions
 * to scripts/i18n/screen-manifest.json for zero-CLS HTML rendering.
 * Pass `--only <slug>` to encode a single app and merge it into the existing screen-manifest.json.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = process.cwd();
const OUT_DIR = path.join(REPO_ROOT, "firebase-hosting", "public", "assets", "screens");
const MANIFEST_PATH = path.join(REPO_ROOT, "scripts", "i18n", "screen-manifest.json");
// Screen sources are relative to FACTORY; an absolute path (e.g. release artifacts) is used as is.
const FACTORY = "/Users/devluce/.orca/bots/ceo/factory";

const SOURCES = {
  stanch: {
    hasTool: true,
    thumbCropRatio: 0.12,
    screens: [
      "projects/202612-app-30-bet-recovery/captures/qa/store-raw/en-01c-shield-on.png",
      "projects/202612-app-30-bet-recovery/captures/qa/store-raw/en-02-widgets-home-classic.png",
      "projects/202612-app-30-bet-recovery/captures/qa/store-raw/en-03-permission.png",
      "projects/202612-app-30-bet-recovery/captures/qa/store-raw/en-04-game-days.png",
      "projects/202612-app-30-bet-recovery/captures/qa/store-raw/en-05-pause.png",
    ],
  },
  invopdf: {
    hasTool: true,
    thumbCropRatio: 0.075,
    screens: [
      "projects/202612-app-29-crossplatform-iap/captures/store-raw/ios-en-01.png",
      "projects/202612-app-29-crossplatform-iap/captures/store-raw/ios-en-02.png",
      "projects/202612-app-29-crossplatform-iap/captures/store-raw/ios-en-03.png",
      "projects/202612-app-29-crossplatform-iap/captures/store-raw/ios-en-04.png",
      "projects/202612-app-29-crossplatform-iap/captures/store-raw/ios-en-05.png",
    ],
  },
  floor2d: {
    hasTool: true,
    thumbCropRatio: 0.22,
    screens: [
      "projects/202612-app-28-iap/captures/store-raw/ios-iphone-en-01.png",
      "projects/202612-app-28-iap/captures/store-raw/ios-iphone-en-02.png",
      "projects/202612-app-28-iap/captures/store-raw/ios-iphone-en-03.png",
      "projects/202612-app-28-iap/captures/store-raw/ios-iphone-en-04.png",
      "projects/202612-app-28-iap/captures/store-raw/ios-iphone-en-05.png",
    ],
  },
  pokbi: {
    hasTool: true,
    thumbCropRatio: 0.44,
    screens: [
      "projects/202612-app-26-iphone-native/captures/store-raw/ios-69-en-s1.png",
      "projects/202612-app-26-iphone-native/captures/store-raw/surface-island-expanded.png",
      "projects/202612-app-26-iphone-native/captures/store-raw/ios-69-en-s3.png",
      "projects/202612-app-26-iphone-native/captures/store-raw/surface-standby.png",
      "projects/202612-app-26-iphone-native/captures/store-raw/ios-69-en-s4.png",
    ],
  },
  cutlo: {
    hasTool: true,
    thumbCropRatio: 0.29,
    screens: [
      "projects/202612-app-25-utility/captures/store-raw/ios-69-en-s1.png",
      "projects/202612-app-25-utility/captures/store-raw/ios-69-en-s2.png",
      "projects/202612-app-25-utility/captures/store-raw/ios-69-en-s3.png",
      "projects/202612-app-25-utility/captures/store-raw/ios-69-en-s4.png",
      "projects/202612-app-25-utility/captures/store-raw/ios-69-en-s5.png",
    ],
  },
  kogvel: {
    hasTool: true,
    thumbCropRatio: 0.48,
    screens: [
      "projects/202612-app-24-defense/captures/store-raw/ios-69-en-s1.png",
      "projects/202612-app-24-defense/captures/store-raw/ios-69-en-s2.png",
      "projects/202612-app-24-defense/captures/store-raw/ios-69-en-s3.png",
      "projects/202612-app-24-defense/captures/store-raw/ios-69-en-s4.png",
      "projects/202612-app-24-defense/captures/store-raw/ios-69-en-s5.png",
    ],
  },
  "kasom-compress": {
    hasTool: true,
    resizeWidth: 960,
    isLandscape16x10: true,
    screens: [
      "/Volumes/DevCache/factory-release-artifacts/kasom-compress-1.0.0-3/final-8a11bb6/store-raw/mas-en-01.png",
      "/Volumes/DevCache/factory-release-artifacts/kasom-compress-1.0.0-3/final-8a11bb6/store-raw/mas-en-02.png",
      "/Volumes/DevCache/factory-release-artifacts/kasom-compress-1.0.0-3/final-8a11bb6/store-raw/mas-en-03.png",
      "/Volumes/DevCache/factory-release-artifacts/kasom-compress-1.0.0-3/final-8a11bb6/store-raw/mas-en-04.png",
      "/Volumes/DevCache/factory-release-artifacts/kasom-compress-1.0.0-3/final-8a11bb6/store-raw/mas-en-05.png",
    ],
  },
  celrik: {
    hasTool: true,
    thumbCropRatio: 0.30,
    screens: [
      "projects/202612-app-21-flipbook/captures/store-raw/ios-69-en-s1.png",
      "projects/202612-app-21-flipbook/captures/store-raw/ios-69-en-s2.png",
      "projects/202612-app-21-flipbook/captures/store-raw/ios-69-en-s3.png",
      "projects/202612-app-21-flipbook/captures/store-raw/ios-69-en-s4.png",
      "projects/202612-app-21-flipbook/captures/store-raw/ios-69-en-s5.png",
    ],
  },
  clovri: {
    hasTool: true,
    thumbCropRatio: 0.24,
    screens: [
      "projects/202612-app-20-island/captures/store-raw/en-s1.png",
      "projects/202612-app-20-island/captures/store-raw/en-s2.png",
      "projects/202612-app-20-island/captures/store-raw/en-s3.png",
      "projects/202612-app-20-island/captures/store-raw/en-s4.png",
    ],
  },
  skuro: {
    hasTool: true,
    thumbCropRatio: 0.22,
    screens: [
      "projects/202612-app-19-mosaic/captures/qa-v1/ios-69-s1-street-mosaic-en.png",
      "projects/202612-app-19-mosaic/captures/qa-v1/ios-69-s1-parcel-ocr-en.png",
      "projects/202612-app-19-mosaic/captures/qa-v1/ios-69-s2-receipt-en.png",
      "projects/202612-app-19-mosaic/captures/qa-v1/ios-69-s4-widgets-en.png",
    ],
  },
  reelyn: {
    hasTool: true,
    thumbCropRatio: 0.32,
    screens: [
      "projects/202612-app-18-fishing/captures/qa-v2/s1-biome-cove.png",
      "projects/202612-app-18-fishing/captures/qa-v2/s2-result-light.png",
      "projects/202612-app-18-fishing/captures/qa-v2/s3-atlas.png",
      "projects/202612-app-18-fishing/captures/qa-v2/s4-tackle.png",
    ],
  },
  notegrand: {
    hasTool: true,
    thumbCropRatio: 0.14,
    screens: [
      "projects/202612-app-17-eartrain/captures/qa-v1/ios-69-en-s1-sight.png",
      "projects/202612-app-17-eartrain/captures/qa-v1/ios-69-en-s1-interval.png",
      "projects/202612-app-17-eartrain/captures/qa-v1/ios-69-en-s2-result.png",
      "projects/202612-app-17-eartrain/captures/qa-v1/ios-69-en-s4-codex.png",
    ],
  },
  numdraft: {
    hasTool: true,
    thumbCropRatio: 0.13,
    screens: [
      "projects/202612-app-16-aptitude/captures/qa-v33/ios-v33-s1-drill-en.png",
      "projects/202612-app-16-aptitude/captures/qa-v33/ios-v33-s1-scratchpad-ko.png",
      "projects/202612-app-16-aptitude/captures/qa-v33/ios-v33-s2-result-ko.png",
    ],
  },
  akefuda: {
    hasTool: true,
    thumbCropRatio: 0.15,
    screens: [
      "projects/202612-app-15-hanafuda/captures/qa-v33/ios-v33-s1-koikoi-ja.png",
      "projects/202612-app-15-hanafuda/captures/qa-v33/ios-v33-s1-crimson-ja.png",
      "projects/202612-app-15-hanafuda/captures/qa-v33/ios-v33-s2-result-ja.png",
    ],
  },
  foilclash: {
    hasTool: true,
    thumbCropRatio: 0.16,
    screens: [
      "projects/202612-app-14-foilpack/captures/qa-v33/ios-v33-s1-pack-en.png",
      "projects/202612-app-14-foilpack/captures/qa-v33/ios-v33-s1-formation-ko.png",
      "projects/202612-app-14-foilpack/captures/qa-v33/ios-v33-s2-result-ko.png",
    ],
  },
  glazesort: {
    hasTool: true,
    thumbCropRatio: 0.16,
    screens: [
      "projects/202612-app-13-sort/captures/qa-v33/ios-v33-s1-play-en.png",
      "projects/202612-app-13-sort/captures/qa-v33/ios-v33-s1-play-dark-ko.png",
      "projects/202612-app-13-sort/captures/qa-v33/ios-v33-s2-clear-ko.png",
    ],
  },
  blindslot: {
    hasTool: true,
    thumbCropRatio: 0.14,
    screens: [
      "projects/202612-app-12-blindrank/captures/qa-v33/ios-v33-s1-blind5-en.png",
      "projects/202612-app-12-blindrank/captures/qa-v33/ios-v33-s1-bracket-ko.png",
      "projects/202612-app-12-blindrank/captures/qa-v33/ios-v33-s2-tier-ko.png",
    ],
  },
  retrohue: {
    hasTool: true,
    thumbCropRatio: 0.13,
    screens: [
      "projects/202612-app-11-filmcam/captures/qa-v33/ios-v33-s1-camera-en.png",
      "projects/202612-app-11-filmcam/captures/qa-v33/ios-v33-s2-editor-en.png",
      "projects/202612-app-11-filmcam/captures/qa-v33/ios-v33-s3-settings-dark-ko.png",
    ],
  },
  neatloop: {
    hasTool: true,
    thumbCropRatio: 0.14,
    screens: [
      "design-polish/after/neatloop/01-home-light.png",
      "design-polish/after/neatloop/03-core-play.png",
      "design-polish/after/neatloop/05-share-poster.png",
    ],
  },
  peakdeck: {
    hasTool: true,
    thumbCropRatio: 0.14,
    screens: [
      "design-polish/after/peakdeck/01-home-light.png",
      "design-polish/after/peakdeck/03-core-play.png",
      "design-polish/after/peakdeck/05-share-poster.png",
    ],
  },
  loadrack: {
    hasTool: true,
    thumbCropRatio: 0.14,
    screens: [
      "design-polish/after/loadrack/01-home-light.png",
      "design-polish/after/loadrack/03-core-play.png",
      "design-polish/after/loadrack/05-share-poster.png",
    ],
  },
  ricoflux: {
    hasTool: false,
    screens: [
      "design-polish/after/ricoflux/01-home-light.png",
      "design-polish/after/ricoflux/03-core-play.png",
      "design-polish/after/ricoflux/05-share-poster.png",
    ],
  },
  piprelic: {
    hasTool: false,
    screens: [
      "design-polish/after/piprelic/01-home-light.png",
      "design-polish/after/piprelic/03-core-play.png",
      "design-polish/after/piprelic/05-share-poster.png",
    ],
  },
  studyblock: {
    hasTool: false,
    screens: [
      "design-polish/after/studyblock/01-home-light.png",
      "design-polish/after/studyblock/03-core-play.png",
      "design-polish/after/studyblock/05-share-poster.png",
    ],
  },
  crowngrid: {
    hasTool: false,
    screens: [
      "design-polish/after/crowngrid/01-home-light.png",
      "design-polish/after/crowngrid/03-core-play.png",
      "design-polish/after/crowngrid/05-share-poster.png",
    ],
  },
  swipeclean: {
    hasTool: false,
    screens: [
      "design-polish/after/swipeclean/01-home-light.png",
      "design-polish/after/swipeclean/03-core-play.png",
      "design-polish/after/swipeclean/05-share-poster.png",
    ],
  },
};

function getPngDims(filePath) {
  const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", filePath], {
    encoding: "utf8",
  });
  const w = Number(out.match(/pixelWidth:\s*(\d+)/)?.[1] || 0);
  const h = Number(out.match(/pixelHeight:\s*(\d+)/)?.[1] || 0);
  if (!w || !h) throw new Error(`Cannot read dimensions for ${filePath}`);
  return { w, h };
}

function getWebpDims(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") {
    throw new Error(`Not a valid WebP: ${filePath}`);
  }
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8 ") {
    // Lossy bitstream: frame header starts at offset 20 + 6 = 26
    const w = buf.readUInt16LE(26) & 0x3fff;
    const h = buf.readUInt16LE(28) & 0x3fff;
    return { width: w, height: h };
  }
  if (chunk === "VP8L") {
    const bits = buf.readUInt32LE(21);
    const w = (bits & 0x3fff) + 1;
    const h = ((bits >> 14) & 0x3fff) + 1;
    return { width: w, height: h };
  }
  if (chunk === "VP8X") {
    const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width: w, height: h };
  }
  throw new Error(`Unsupported WebP chunk ${chunk} in ${filePath}`);
}

function encodeWebpBounded(args, outPath, initialQ = 78) {
  let q = initialQ;
  while (q >= 45) {
    execFileSync("cwebp", ["-quiet", "-m", "6", "-q", String(q), ...args, "-o", outPath]);
    const size = fs.statSync(outPath).size;
    if (size < 95 * 1024) return size;
    q -= 8;
  }
  const finalSize = fs.statSync(outPath).size;
  if (finalSize >= 100 * 1024) {
    throw new Error(`Output exceeds 100KB even at q=45: ${outPath} (${finalSize} bytes)`);
  }
  return finalSize;
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const onlyIdx = process.argv.indexOf("--only");
const onlySlug = onlyIdx !== -1 ? process.argv[onlyIdx + 1] : null;
if (onlySlug && !SOURCES[onlySlug]) {
  throw new Error(`Unknown --only slug: ${onlySlug}`);
}

const existingManifest =
  onlySlug && fs.existsSync(MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"))
    : {};

const manifest = {};
let totalFiles = 0;
let totalBytes = 0;
let maxBytes = 0;
let maxFile = "";

const entries = onlySlug ? [[onlySlug, SOURCES[onlySlug]]] : Object.entries(SOURCES);

for (const [slug, cfg] of entries) {
  manifest[slug] = { screens: [], thumb: null };

  for (let i = 0; i < cfg.screens.length; i++) {
    const src = path.resolve(FACTORY, cfg.screens[i]);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing source screenshot for ${slug}: ${src}`);
    }
    const fileName = `${slug}-s${i + 1}.webp`;
    const outPath = path.join(OUT_DIR, fileName);
    const q = i === 0 ? 78 : 76;
    const targetW = String(cfg.resizeWidth || 460);
    const size = encodeWebpBounded(["-resize", targetW, "0", src], outPath, q);
    const dims = getWebpDims(outPath);
    manifest[slug].screens.push({
      src: `/assets/screens/${fileName}`,
      width: dims.width,
      height: dims.height,
      bytes: size,
    });
    totalFiles++;
    totalBytes += size;
    if (size > maxBytes) {
      maxBytes = size;
      maxFile = fileName;
    }
  }

  if (cfg.hasTool) {
    const src = path.resolve(FACTORY, cfg.screens[0]);
    const fileName = `${slug}-thumb.webp`;
    const outPath = path.join(OUT_DIR, fileName);
    let thumbArgs;
    if (cfg.isLandscape16x10) {
      thumbArgs = ["-resize", "480", "300", src];
    } else {
      const { w, h } = getPngDims(src);
      const cropW = w;
      const cropH = Math.min(h, Math.round((w * 10) / 16));
      const cropY = Math.min(h - cropH, Math.round(h * (cfg.thumbCropRatio || 0.14)));
      thumbArgs = ["-crop", "0", String(cropY), String(cropW), String(cropH), "-resize", "480", "300", src];
    }
    const size = encodeWebpBounded(thumbArgs, outPath, 76);
    const dims = getWebpDims(outPath);
    manifest[slug].thumb = {
      src: `/assets/screens/${fileName}`,
      width: dims.width,
      height: dims.height,
      bytes: size,
    };
    totalFiles++;
    totalBytes += size;
    if (size > maxBytes) {
      maxBytes = size;
      maxFile = fileName;
    }
  }
}

const finalManifest = onlySlug
  ? Object.fromEntries(
      [...new Set([...Object.keys(SOURCES), ...Object.keys(existingManifest)])]
        .filter((k) => manifest[k] || existingManifest[k])
        .map((k) => [k, manifest[k] || existingManifest[k]])
    )
  : manifest;

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(finalManifest, null, 2) + "\n", "utf8");
console.log(
  `Generated ${totalFiles} WebP assets (${(totalBytes / 1024).toFixed(1)} KB total, avg ${(totalBytes / totalFiles / 1024).toFixed(1)} KB, max ${(maxBytes / 1024).toFixed(1)} KB at ${maxFile}).`
);
