#!/usr/bin/env node
/**
 * 6-Language Static Site Generator for https://devluce-studio.web.app
 * Generates:
 *  - 6 Main Studio Hub pages (en, ko, ja, es, de, zh-Hant)
 *  - 54 App landing pages (9 apps x 6 languages)
 *  - Synchronizes 6 RetroHue landing pages (lang-switch aria-current="page" + 繁中 + localized Studio Hub link + og:locale)
 *  - Regenerates firebase-hosting/public/sitemap.xml (106 total URLs with bidirectional hreflang)
 */

import fs from "node:fs";
import path from "node:path";

import {
  APP_SLUGS,
  LIVE_APP_SLUGS,
  TERMS_SLUGS,
  SIX_LANG_POLICY_SLUGS,
  LANGS,
  SITE_ORIGIN,
  TODAY,
  UI_COMMON,
  fullUrl,
  hubPath,
  pagePath,
  renderFooterLangBar,
  renderBrandMarkSvg,
  renderStudioFaviconLinks,
  renderOgLocales,
  renderStudioLangScript,
  renderStudioSharedCss,
} from "./i18n/common.mjs";
import { renderHubPage } from "./i18n/hub-data.mjs";
import { composeAppV3Page } from "./i18n/app-v3-shell.mjs";
import { renderCrownGrid, renderSwipeClean } from "./i18n/apps-1.mjs";
import { renderPipRelic, renderRicoFlux, renderStudyBlock } from "./i18n/apps-2.mjs";
import { renderLoadRack, renderNeatLoop, renderPeakDeck } from "./i18n/apps-3.mjs";
import { renderBlindSlot } from "./i18n/apps-4.mjs";
import { renderGlazeSort } from "./i18n/apps-5.mjs";
import { renderFoilClash } from "./i18n/apps-6.mjs";
import { renderAkeFuda } from "./i18n/apps-7.mjs";
import { renderNumDraft } from "./i18n/apps-8.mjs";
import { renderNoteGrand } from "./i18n/apps-9.mjs";
import { renderReelyn } from "./i18n/apps-10.mjs";
import { renderSkuro } from "./i18n/apps-11.mjs";
import { renderClovri } from "./i18n/apps-12.mjs";
import { renderCelrik } from "./i18n/apps-13.mjs";
import { renderLodara, renderLodaraPolicy } from "./i18n/apps-14.mjs";
import { renderKasomCompress } from "./i18n/apps-15.mjs";
import { renderKogvel } from "./i18n/apps-16.mjs";
import { renderCutlo } from "./i18n/apps-17.mjs";
import { renderPokbi } from "./i18n/apps-18.mjs";
import { renderFloor2D } from "./i18n/apps-19.mjs";
import { renderInvoPDF } from "./i18n/apps-20.mjs";
import { renderStanch, renderStanchPolicy } from "./i18n/apps-21.mjs";
import {
  RANKRAIL_TOOLS,
  rankrailToolPath,
  renderRankrail,
  renderRankrailPolicy,
  renderRankrailTool,
} from "./i18n/apps-22.mjs";
import {
  PLAYSLATE_TOOLS,
  playslateToolPath,
  renderPlayslate,
  renderPlayslatePolicy,
  renderPlayslateTool,
} from "./i18n/apps-23.mjs";

const REPO_ROOT = process.cwd();
const PUBLIC_ROOT = path.join(REPO_ROOT, "firebase-hosting", "public");

// Hybrid Standard Option A (2026-12-26): 9 Tier 1 Subscription/IAP apps (0 AdMob, 0 ATT)
const TIER1_IAP_SLUGS = new Set([
  "floor2d",
  "kasom-compress",
  "stanch",
  "rankrail",
  "playslate",
  "invopdf",
  "retrohue",
  "skuro",
  "celrik",
  "cutlo",
]);

const APP_RENDERERS = {
  swipeclean: renderSwipeClean,
  crowngrid: renderCrownGrid,
  studyblock: renderStudyBlock,
  piprelic: renderPipRelic,
  ricoflux: renderRicoFlux,
  loadrack: renderLoadRack,
  peakdeck: renderPeakDeck,
  neatloop: renderNeatLoop,
  blindslot: renderBlindSlot,
  glazesort: renderGlazeSort,
  foilclash: renderFoilClash,
  akefuda: renderAkeFuda,
  numdraft: renderNumDraft,
  notegrand: renderNoteGrand,
  reelyn: renderReelyn,
  skuro: renderSkuro,
  clovri: renderClovri,
  celrik: renderCelrik,
  "kasom-compress": renderKasomCompress,
  kogvel: renderKogvel,
  cutlo: renderCutlo,
  pokbi: renderPokbi,
  floor2d: renderFloor2D,
  invopdf: renderInvoPDF,
};

function writeHtml(relPath, html) {
  const full = path.join(PUBLIC_ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html.endsWith("\n") ? html : `${html}\n`, "utf8");
}

function htmlRelPath(baseSlug, langKey) {
  const p = pagePath(baseSlug, langKey); // e.g. "/" or "/ko/" or "/loadrack/ja/"
  return p === "/" ? "index.html" : `${p.slice(1)}index.html`;
}

// 1. Emit 6 Main Hub pages
let hubCount = 0;
for (const lang of LANGS) {
  const html = renderHubPage(lang.key);
  writeHtml(htmlRelPath("", lang.key), html);
  hubCount++;
}

// 2. Emit 15 x 6 = 90 App landing pages via unified v3 4-Band composer
let appCount = 0;
for (const [slug, renderer] of Object.entries(APP_RENDERERS)) {
  for (const lang of LANGS) {
    const legacyHtml = renderer(lang.key);
    const html = composeAppV3Page(slug, lang.key, legacyHtml);
    writeHtml(htmlRelPath(slug, lang.key), html);
    appCount++;
  }
}

// 2b. Lodara (#22) — standalone renderer: 6 landing pages + EN/KO privacy & support.
// Rendered outside the v3 shell so the page loads no third-party fonts and keeps zero `offers`.
for (const lang of LANGS) {
  writeHtml(htmlRelPath("lodara", lang.key), renderLodara(lang.key));
  appCount++;
}
for (const section of ["privacy", "support"]) {
  writeHtml(`lodara/${section}/index.html`, renderLodaraPolicy(section, "en"));
  writeHtml(`lodara/ko/${section}/index.html`, renderLodaraPolicy(section, "ko"));
}

// 2c. Stanch (#30) — standalone 6-language × 3-page (18 pages) renderer:
// 6 landing pages + 6 privacy pages + 6 support pages, zero analytics scripts, zero external CDN fonts.
for (const lang of LANGS) {
  writeHtml(htmlRelPath("stanch", lang.key), renderStanch(lang.key));
  appCount++;
  const seg = lang.pathSeg;
  for (const section of ["privacy", "support"]) {
    const rel = seg ? `stanch/${seg}/${section}/index.html` : `stanch/${section}/index.html`;
    writeHtml(rel, renderStanchPolicy(section, lang.key));
  }
}

// 2d. Rankrail (#31) — standalone 6-language landing + EN/KO privacy & support + 3×6 interactive web tools (28 pages)
for (const lang of LANGS) {
  writeHtml(htmlRelPath("rankrail", lang.key), renderRankrail(lang.key));
  appCount++;
  for (const toolId of RANKRAIL_TOOLS) {
    const toolRel = `${rankrailToolPath(toolId, lang.key).slice(1)}index.html`;
    writeHtml(toolRel, renderRankrailTool(toolId, lang.key));
  }
}
for (const section of ["privacy", "support"]) {
  writeHtml(`rankrail/${section}/index.html`, renderRankrailPolicy(section, "en"));
  writeHtml(`rankrail/ko/${section}/index.html`, renderRankrailPolicy(section, "ko"));
}

// 2e. Playslate (#32) — standalone 6-language landing + EN/KO privacy & support + 7×6 interactive web boards (52 pages)
for (const lang of LANGS) {
  writeHtml(htmlRelPath("playslate", lang.key), renderPlayslate(lang.key));
  appCount++;
  for (const toolId of PLAYSLATE_TOOLS) {
    const toolRel = `${playslateToolPath(toolId, lang.key).slice(1)}index.html`;
    writeHtml(toolRel, renderPlayslateTool(toolId, lang.key));
  }
}
for (const section of ["privacy", "support"]) {
  writeHtml(`playslate/${section}/index.html`, renderPlayslatePolicy(section, "en"));
  writeHtml(`playslate/ko/${section}/index.html`, renderPlayslatePolicy(section, "ko"));
}

// Helper: idempotently ensure /studio-lang.js (after hreflang), /studio-shared.css (after page CSS),
// zero header .lang-switch, and unified footer .site-footer__lang bar.
function syncSharedChrome(html, { baseSlug, langKey, koOnly = false, section = "", stripFooterLangLinks = false }) {
  // 1. Remove any existing /studio-lang.js, /studio-shared.css, and legacy icon links to keep idempotent
  html = html.replace(/^[ \t]*<script src="\/studio-lang\.js"><\/script>\r?\n/gm, "");
  html = html.replace(/^[ \t]*<link rel="stylesheet" href="\/studio-shared\.css" \/>\r?\n/gm, "");
  html = html.replace(/^[ \t]*<link\s+rel="(?:icon|apple-touch-icon)"[^>]*>\r?\n?/gim, "");

  // 2. Inject /studio-lang.js and unified DevLuce brand icons immediately after hreflang="x-default"
  html = html.replace(
    /([ \t]*<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>\r?\n)/,
    `$1${renderStudioLangScript()}\n${renderStudioFaviconLinks(baseSlug)}\n`
  );

  // 3. Inject /studio-shared.css immediately after the page's primary local stylesheet
  html = html.replace(
    /([ \t]*<link rel="stylesheet" href="\/[^"]+\.css"\s*\/?>\r?\n)/,
    `$1${renderStudioSharedCss()}\n`
  );

  // 4. Strip any .lang-switch inside <header>...</header>
  html = html.replace(
    /(<header\b[\s\S]*?<\/header>)/,
    (headerBlock) => headerBlock.replace(/\r?\n?[ \t]*<(?:div|nav) class="lang-switch"[\s\S]*?<\/(?:div|nav)>/g, "")
  );

  // 5. Optionally strip legacy duplicate language links inside .site-footer__links (e.g. RetroHue)
  if (stripFooterLangLinks) {
    html = html.replace(
      /(<div class="site-footer__links">[\s\S]*?<\/div>)/,
      (linksBlock) =>
        linksBlock.replace(
          /^[ \t]*<a href="\/retrohue\/(?:|ko\/|ja\/|es\/|de\/|zh-hant\/)">(?:English|한국어|日本語|Español|Deutsch|繁體中文)<\/a>\r?\n/gm,
          ""
        )
    );
  }

  // 6. Replace or insert unified .site-footer__lang right before <div class="site-footer__copy">
  html = html.replace(/[ \t]*<div class="site-footer__lang"[\s\S]*?<\/nav>\s*<\/div>\r?\n/g, "");
  const footerLangBar = renderFooterLangBar(baseSlug, langKey, { koOnly, section });
  html = html.replace(
    /([ \t]*<div class="site-footer__copy">)/,
    `${footerLangBar}\n$1`
  );

  // 7. Idempotently inject Concept A SVG mark inside legacy .site-footer__brand (and SwipeClean footer strong)
  html = html.replace(/<svg class="v3-footer__mark"[\s\S]*?<\/svg>\s*/g, "");
  if (/<(?:div|span) class="site-footer__brand">/.test(html)) {
    html = html.replace(
      /(<(?:div|span) class="site-footer__brand">)/,
      `$1${renderBrandMarkSvg(18, "v3-footer__mark")}`
    );
  } else {
    html = html.replace(
      /(<footer\b[\s\S]*?)<strong(?:\s+class="site-footer__brand")?\s+style="color:\s*var\(--text-primary\);">([^<]*DevLuce[^<]*<\/strong>)/,
      `$1<strong class="site-footer__brand" style="color: var(--text-primary);">${renderBrandMarkSvg(18, "v3-footer__mark")}$2`
    );
  }

  return html;
}

// 3. Synchronize RetroHue's 6 existing landing pages
let retroCount = 0;
for (const lang of LANGS) {
  const rel = htmlRelPath("retrohue", lang.key);
  const full = path.join(PUBLIC_ROOT, rel);
  let html = fs.readFileSync(full, "utf8");

  // 3a. Localize Studio Hub header & footer backlinks to matching language hub
  const targetHub = hubPath(lang.key);
  const ui = UI_COMMON[lang.key];
  html = html.replace(
    /(<nav class="nav-links"[^>]*>\s*\n\s*)<a href="[^"]*">[^<]*<\/a>/,
    `$1<a href="${targetHub}">${ui.studioHub}</a>`
  );
  html = html.replace(
    /(<div class="site-footer__links">\s*\n\s*)<a href="[^"]*">([^<]*)<\/a>/,
    `$1<a href="${targetHub}">$2</a>`
  );

  // 3b. Ensure og:locale + og:locale:alternate exist cleanly
  html = html.replace(/^[ \t]*<meta property="og:locale(?::alternate)?" content="[^"]*"\s*\/?>\r?\n/gm, "");
  const ogLocales = renderOgLocales(lang.key);
  html = html.replace(
    /(<meta property="og:url" content="[^"]*"\s*\/?>)/,
    `$1\n${ogLocales}`
  );

  // 3c. Compose RetroHue into unified v3 4-Band architecture (preserving 100% of HTML5 Canvas editor DOM)
  html = composeAppV3Page("retrohue", lang.key, html);

  fs.writeFileSync(full, html.endsWith("\n") ? html : `${html}\n`, "utf8");
  retroCount++;
}

// 3.5. Normalize & SOP-scrub existing 40 EN/KO privacy & support pages
const POLICY_REPLACEMENTS = [
  // Specific phrases first (EN & KO)
  [/회원가입·유료결제 없이/g, "회원가입 없이 100% 무료로"],
  [/비로그인·유료결제 0원·/g, "비로그인·100% 무료·"],
  [/회원가입이나 로그인, 인앱 유료결제 없이/g, "회원가입이나 로그인 없이"],
  [/유료결제와 구독이 없는 100% 무료 앱/g, "100% 무료 앱"],
  [/유료결제와 구독이 전혀 없는 100% 무료 앱/g, "결제 장벽 없는 100% 무료 앱"],
  [/· 구독 0원\./g, "· 100% 무료."],
  [/&middot; 구독 0원\./g, "&middot; 100% 무료."],
  [/&middot; Zero Subscriptions\./g, "&middot; 100% Free."],
  [/with zero subscriptions and zero in-app paywalls/g, "with zero paywalls"],
  [/<strong>zero subscriptions and zero in-app paywalls<\/strong>/g, "<strong>zero paywalls</strong>"],
  [/계정 가입, 서버 저장, 구독이 없는 100% 무료/g, "계정 가입과 서버 저장이 없는 100% 무료"],
  [/계정 가입, 백엔드 서버, 구독 없이/g, "계정 가입과 백엔드 서버 없이"],
  [/외부 저장소 전체 관리, 인앱 결제 권한을/g, "외부 저장소 전체 관리 권한을"],
  [/구독과 인앱 결제가 없는 100% 무료 앱/g, "결제 장벽 없는 100% 무료 앱"],
  [/with zero accounts, zero servers, and zero subscriptions\./g, "with zero accounts and zero servers."],
  [/with zero account registration, zero backend servers, and zero subscriptions\./g, "with zero account registration and zero backend servers."],
  [/with zero subscriptions or in-app purchases/g, "with zero paywalls"],
  [/계정 가입, 서버 저장, 인앱 결제가 없는 100% 무료/g, "계정 가입과 서버 저장이 없는 100% 무료"],
  [/계정 가입, 백엔드 서버, 인앱 결제 없이/g, "계정 가입과 백엔드 서버 없이"],
  [/인앱 결제 0건의 100% 무료 앱/g, "결제 장벽 없는 100% 무료 앱"],
  [/with zero account registration and zero in-app purchases\./g, "with zero account registration and zero paywalls."],
  [/with zero account registration, zero backend servers, and zero in-app purchases\./g, "with zero account registration and zero backend servers."],
  [/with zero in-app purchases/g, "with zero paywalls"],
  [/회원가입, 서버 저장, 인앱 결제가 없는 100% 무료/g, "회원가입과 서버 저장이 없는 100% 무료"],
  [/계정 가입·서버 저장·인앱 결제 없이/g, "계정 가입·서버 저장 없이"],
  [/zero accounts, zero servers, and zero in-app purchases\./g, "zero accounts, zero servers, and zero paywalls."],
  [/zero user accounts, zero cloud saves, and zero in-app purchases\./g, "zero user accounts and zero cloud saves."],
  [/회원가입, 클라우드 전송, 인앱 결제가 없는 100% 무료/g, "회원가입과 클라우드 전송이 없는 100% 무료"],
  [/zero account, zero cloud servers, and zero in-app purchases\./g, "zero accounts and zero cloud servers."],
  [/zero account registration, zero cloud uploads, and zero in-app purchases\./g, "zero account registration and zero cloud uploads."],
  [/회원가입, 클라우드 전송, 유료 결제가 없는 100% 로컬/g, "회원가입과 클라우드 전송이 없는 100% 무료 로컬"],
  [/회원가입, 로그인, 클라우드 업로드, 유료 구독 없이/g, "회원가입, 로그인, 클라우드 업로드 없이"],
  [/집중 중에 광고가 뜨거나 유료 결제가 필요한가요\?/g, "집중 중에 광고가 뜨거나 결제 장벽이 있나요?"],
  [/구독과 인앱 결제가 전혀 없는 100% 무료 앱/g, "결제 장벽이 전혀 없는 100% 무료 앱"],
  [/zero account, zero cloud upload, and zero paid subscriptions\./g, "zero accounts, zero cloud uploads, and zero paywalls."],
  [/with zero subscriptions and zero in-app purchases\./g, "with zero paywalls."],
  [/Are there any subscriptions or ads during study sessions\?/g, "Are there any paywalls or ads during study sessions?"],
  [/StudyBlock has zero subscriptions, zero in-app purchases, and zero ads/g, "StudyBlock is 100% free with zero paywalls and zero ads"],
  [/구독료와 앱 내 결제 없이 100% 무료로/g, "결제 장벽 없이 100% 무료로"],
  [/구독료와 앱 내 결제 없이 100% 무료 앱/g, "결제 장벽 없이 100% 무료 앱"],
  [/keep the app 100% free without subscriptions,/g, "keep the app 100% free with zero paywalls,"],
  [/is 100% free with zero subscriptions and zero in-app purchases,/g, "is 100% free with zero paywalls,"],
  [/and why no subscriptions are required\./g, "and why SwipeClean is 100% free."],
  [/There are zero subscriptions and zero forced popups/g, "SwipeClean is 100% free with zero paywalls and zero forced popups"],
  [/회원가입·은행 연동·유료결제 없이/g, "회원가입·은행 연동 없이 100% 무료로"],
  [/은행 연동 0%·유료결제 0원·/g, "은행 연동 0%·100% 무료·"],
  [/회원가입, 로그인, 은행·카드 연동, 인앱 유료결제를 일절 요구하지 않습니다\./g, "회원가입, 로그인, 은행·카드 연동을 일절 요구하지 않는 100% 무료 앱입니다."],
  [/<strong>구독은 물론 인앱 유료결제도 전혀 없습니다<\/strong>/g, "<strong>결제 장벽이 전혀 없는 100% 무료 앱입니다</strong>"],
  [/유료결제 없는 100% 무료 운영을 위한/g, "100% 무료 운영을 위한"],
  [/iPhone 16 Pro/g, "iPhone 16"],
];

let psCount = 0;
for (const slug of APP_SLUGS) {
  if (slug === "lodara" || slug === "stanch" || slug === "rankrail" || slug === "playslate") continue; // generated above by standalone renderers
  if (slug === "kasom-redact") continue; // scripts/build-kasom-redact.mjs
  const sections = TERMS_SLUGS.includes(slug) ? ["privacy", "terms", "support"] : ["privacy", "support"];
  for (const section of sections) {
    for (const isKo of [false, true]) {
      const rel = isKo ? `${slug}/ko/${section}/index.html` : `${slug}/${section}/index.html`;
      const full = path.join(PUBLIC_ROOT, rel);
      let html = fs.readFileSync(full, "utf8");

      // Normalize hreflang attributes
      html = html.replace(/hreflang="en-US"/g, 'hreflang="en"');
      html = html.replace(/hreflang="ko-KR"/g, 'hreflang="ko"');

      // Normalize aria-current and KR -> KO inside .lang-switch
      html = html.replace(/<span class="is-active" aria-current="true">EN<\/span>/g, '<span class="is-active" aria-current="page">EN</span>');
      html = html.replace(/<span class="is-active" aria-current="true">KR<\/span>/g, '<span class="is-active" aria-current="page">KO</span>');
      html = html.replace(/<span class="is-active" aria-current="true">KO<\/span>/g, '<span class="is-active" aria-current="page">KO</span>');
      html = html.replace(/(hreflang="ko"[^>]*>)KR(<\/a>)/g, "$1KO$2");

      // Localize Studio Hub nav/breadcrumb links on /ko/ privacy, terms & support pages
      if (isKo) {
        html = html.replace(/(<nav class="nav-links"[^>]*>[\s\S]*?)href="\/"(>[^<]*스튜디오[^<]*<\/a>)/, '$1href="/ko/"$2');
        html = html.replace(/<li><a href="\/">홈<\/a><\/li>/g, '<li><a href="/ko/">홈</a></li>');
      }

      // Scrub legacy IAP/subscription phrases on free-tier (non-Tier-1) apps only
      if (!TIER1_IAP_SLUGS.has(slug)) {
        for (const [re, rep] of POLICY_REPLACEMENTS) {
          html = html.replace(re, rep);
        }
      }

      // Sync shared lang auto-detect, shared CSS, remove header switcher, add footer EN/KO utility bar
      html = syncSharedChrome(html, {
        baseSlug: slug,
        langKey: isKo ? "ko" : "en",
        koOnly: true,
        section,
      });

      fs.writeFileSync(full, html.endsWith("\n") ? html : `${html}\n`, "utf8");
      psCount++;
    }
  }
}

// 4. Generate sitemap.xml (106 total URLs)
function buildSitemapUrlBlock(loc, alternates, priority, changefreq = "weekly") {
  const altLines = alternates
    .map(
      ({ hreflang, href }) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`
    )
    .join("\n");
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    altLines,
    `    <lastmod>${TODAY}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

const urlBlocks = [];

// 4a. 6 Hub URLs
const hubAlts = [
  ...LANGS.map((l) => ({ hreflang: l.hreflang, href: fullUrl("", l.key) })),
  { hreflang: "x-default", href: fullUrl("", "en") },
];
for (const l of LANGS) {
  urlBlocks.push(
    buildSitemapUrlBlock(fullUrl("", l.key), hubAlts, l.key === "en" ? "1.0" : "0.95", "weekly")
  );
}

// 4b. 10 Apps x 6 Landing URLs = 60 URLs
for (const slug of APP_SLUGS) {
  const appAlts = [
    ...LANGS.map((l) => ({ hreflang: l.hreflang, href: fullUrl(slug, l.key) })),
    { hreflang: "x-default", href: fullUrl(slug, "en") },
  ];
  for (const l of LANGS) {
    urlBlocks.push(
      buildSitemapUrlBlock(fullUrl(slug, l.key), appAlts, l.key === "en" ? "0.9" : "0.85", "weekly")
    );
  }
}

// 4c. Privacy, Terms (where applicable) & Support URLs
for (const slug of APP_SLUGS) {
  const sections = TERMS_SLUGS.includes(slug) ? ["privacy", "terms", "support"] : ["privacy", "support"];
  const isSixLangPolicy = SIX_LANG_POLICY_SLUGS.includes(slug);
  for (const section of sections) {
    if (isSixLangPolicy) {
      const alts = [
        ...LANGS.map((l) => ({
          hreflang: l.hreflang,
          href: l.pathSeg ? `${SITE_ORIGIN}/${slug}/${l.pathSeg}/${section}/` : `${SITE_ORIGIN}/${slug}/${section}/`,
        })),
        { hreflang: "x-default", href: `${SITE_ORIGIN}/${slug}/${section}/` },
      ];
      for (const l of LANGS) {
        const loc = l.pathSeg ? `${SITE_ORIGIN}/${slug}/${l.pathSeg}/${section}/` : `${SITE_ORIGIN}/${slug}/${section}/`;
        urlBlocks.push(buildSitemapUrlBlock(loc, alts, "0.6", "monthly"));
      }
    } else {
      const enUrl = `${SITE_ORIGIN}/${slug}/${section}/`;
      const koUrl = `${SITE_ORIGIN}/${slug}/ko/${section}/`;
      const alts = [
        { hreflang: "en", href: enUrl },
        { hreflang: "ko", href: koUrl },
        { hreflang: "x-default", href: enUrl },
      ];
      urlBlocks.push(buildSitemapUrlBlock(enUrl, alts, "0.6", "monthly"));
      urlBlocks.push(buildSitemapUrlBlock(koUrl, alts, "0.6", "monthly"));
    }
  }
}

// 4d. Rankrail 3 Interactive Web Tools × 6 languages (18 URLs)
for (const toolId of RANKRAIL_TOOLS) {
  const toolAlts = [
    ...LANGS.map((l) => ({ hreflang: l.hreflang, href: `${SITE_ORIGIN}${rankrailToolPath(toolId, l.key)}` })),
    { hreflang: "x-default", href: `${SITE_ORIGIN}${rankrailToolPath(toolId, "en")}` },
  ];
  for (const l of LANGS) {
    urlBlocks.push(
      buildSitemapUrlBlock(
        `${SITE_ORIGIN}${rankrailToolPath(toolId, l.key)}`,
        toolAlts,
        l.key === "en" ? "0.9" : "0.85",
        "weekly"
      )
    );
  }
}

// 4e. Playslate 7 Interactive Web Boards × 6 languages (42 URLs)
for (const toolId of PLAYSLATE_TOOLS) {
  const toolAlts = [
    ...LANGS.map((l) => ({ hreflang: l.hreflang, href: `${SITE_ORIGIN}${playslateToolPath(toolId, l.key)}` })),
    { hreflang: "x-default", href: `${SITE_ORIGIN}${playslateToolPath(toolId, "en")}` },
  ];
  for (const l of LANGS) {
    urlBlocks.push(
      buildSitemapUrlBlock(
        `${SITE_ORIGIN}${playslateToolPath(toolId, l.key)}`,
        toolAlts,
        l.key === "en" ? "0.9" : "0.85",
        "weekly"
      )
    );
  }
}

// 4f. Kasom Compare web tool × 6 languages (pages come from scripts/build-kasom-compare.mjs)
const compareAlts = [
  ...LANGS.map((l) => ({ hreflang: l.hreflang, href: fullUrl("kasom-compare", l.key) })),
  { hreflang: "x-default", href: fullUrl("kasom-compare", "en") },
];
for (const l of LANGS) {
  urlBlocks.push(
    buildSitemapUrlBlock(fullUrl("kasom-compare", l.key), compareAlts, l.key === "en" ? "0.9" : "0.85", "weekly")
      .replace(/<lastmod>[^<]*</, "<lastmod>2026-12-29<")
  );
}

// 4g. Kasom Mail web tool × 6 languages (pages come from scripts/build-kasom-mail.mjs)
const mailAlts = [
  ...LANGS.map((l) => ({ hreflang: l.hreflang, href: fullUrl("kasom-mail", l.key) })),
  { hreflang: "x-default", href: fullUrl("kasom-mail", "en") },
];
for (const l of LANGS) {
  urlBlocks.push(
    buildSitemapUrlBlock(fullUrl("kasom-mail", l.key), mailAlts, l.key === "en" ? "0.9" : "0.85", "weekly")
      .replace(/<lastmod>[^<]*</, "<lastmod>2026-12-29<")
  );
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlBlocks.join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(PUBLIC_ROOT, "sitemap.xml"), sitemapXml, "utf8");

// 5. Generate lightweight sitemap-live.xml (Studio Hub 6 langs + LIVE 3 apps 6 langs + EN/KO privacy/support)
const liveUrlBlocks = [];
for (const l of LANGS) {
  liveUrlBlocks.push(
    buildSitemapUrlBlock(fullUrl("", l.key), hubAlts, l.key === "en" ? "1.0" : "0.95", "weekly")
  );
}
for (const slug of LIVE_APP_SLUGS) {
  const appAlts = [
    ...LANGS.map((l) => ({ hreflang: l.hreflang, href: fullUrl(slug, l.key) })),
    { hreflang: "x-default", href: fullUrl(slug, "en") },
  ];
  for (const l of LANGS) {
    liveUrlBlocks.push(
      buildSitemapUrlBlock(fullUrl(slug, l.key), appAlts, l.key === "en" ? "0.95" : "0.9", "weekly")
    );
  }
}
for (const slug of LIVE_APP_SLUGS) {
  for (const section of ["privacy", "support"]) {
    const enUrl = `${SITE_ORIGIN}/${slug}/${section}/`;
    const koUrl = `${SITE_ORIGIN}/${slug}/ko/${section}/`;
    const alts = [
      { hreflang: "en", href: enUrl },
      { hreflang: "ko", href: koUrl },
      { hreflang: "x-default", href: enUrl },
    ];
    liveUrlBlocks.push(buildSitemapUrlBlock(enUrl, alts, "0.6", "monthly"));
    liveUrlBlocks.push(buildSitemapUrlBlock(koUrl, alts, "0.6", "monthly"));
  }
}

const sitemapLiveXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${liveUrlBlocks.join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(PUBLIC_ROOT, "sitemap-live.xml"), sitemapLiveXml, "utf8");

console.log(
  `Built ${hubCount} hub pages, ${appCount} app pages, synced ${retroCount} RetroHue pages, wrote sitemap.xml (${urlBlocks.length} URLs) and sitemap-live.xml (${liveUrlBlocks.length} URLs).`
);
