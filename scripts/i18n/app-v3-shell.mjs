import {
  LANG_MAP,
  LIVE_APP_SLUGS,
  SITE_ORIGIN,
  UI_COMMON,
  appStoreUrlWithAttr,
  escHtml,
  hubPath,
  pagePath,
  playStoreUrlWithAttr,
  privacyPath,
  supportPath,
  termsPath,
  renderFooterLangBar,
  renderBrandMarkSvg,
  renderStudioAnalyticsScript,
  renderStudioFaviconLinks,
  renderStudioSharedCss,
  pretendardLink,
} from "./common.mjs";
import {
  APP_V3_COPY,
  APP_V3_META,
  SCREEN_MANIFEST,
  getIconSlug,
  STUDIO_UI,
  getNextSlug,
} from "./studio-v3-catalog.mjs";

const APPLE_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z"/></svg>`;
const PLAY_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.1l-.1.1zm12.6 12.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1zm-12.5 7 9.9-5.6-3.2-3.2-6.7 8.8zm0-19.6 6.7 8.8 3.2-3.2-9.9-5.6z"/></svg>`;

/**
 * Extracts a balanced HTML element block starting at the first match of `startRegex`.
 * Guarantees 100% lossless preservation of nested interactive web tool DOM trees.
 */
function extractBalancedElement(html, startRegex) {
  const m = startRegex.exec(html);
  if (!m) return "";
  const startIdx = m.index;
  const tagMatch = m[0].match(/^<([a-z0-9-]+)/i);
  if (!tagMatch) return "";
  const tagName = tagMatch[1].toLowerCase();

  const tokenRe = new RegExp(`<\\/?${tagName}\\b[^>]*>`, "gi");
  tokenRe.lastIndex = startIdx;
  let depth = 0;
  let tok;
  while ((tok = tokenRe.exec(html)) !== null) {
    const raw = tok[0];
    const isClose = raw.startsWith("</");
    const isSelfClose = raw.endsWith("/>");
    if (isClose) {
      depth--;
      if (depth === 0) {
        return html.slice(startIdx, tokenRe.lastIndex);
      }
    } else if (!isSelfClose) {
      depth++;
    }
  }
  return "";
}

/**
 * Extracts each tool app's exact interactive widget DOM from its existing rendered HTML
 * so all 10 JavaScript tool engines operate with zero functional loss.
 */
function extractToolMarkup(slug, html) {
  switch (slug) {
    case "invopdf":
      return extractBalancedElement(html, /<div\s+id="invopdf-tool"[^>]*>/i);
    case "floor2d":
      return extractBalancedElement(html, /<div\s+id="floor2d-tool"[^>]*>/i);
    case "pokbi":
      return extractBalancedElement(html, /<div\s+id="pokbi-tool"[^>]*>/i);
    case "cutlo":
      return extractBalancedElement(html, /<div\s+id="cutlo-tool"[^>]*>/i);
    case "kogvel":
      return extractBalancedElement(html, /<div\s+id="kogvel-demo"[^>]*>/i);
    case "kasom-compress":
      return extractBalancedElement(html, /<div\s+id="kasom-compress-tool"[^>]*>/i);
    case "celrik":
      return extractBalancedElement(html, /<div\s+id="celrik-tool"[^>]*>/i);
    case "clovri":
      return extractBalancedElement(html, /<div\s+id="clovri-demo"[^>]*>/i);
    case "skuro":
      return extractBalancedElement(html, /<div\s+id="skuro-tool"[^>]*>/i);
    case "reelyn":
      return extractBalancedElement(html, /<div\s+id="reelyn-demo"[^>]*>/i);
    case "notegrand":
      return extractBalancedElement(html, /<div\s+id="notegrand-demo"[^>]*>/i);
    case "numdraft":
      return extractBalancedElement(html, /<div\s+id="numdraft-demo"[^>]*>/i);
    case "akefuda": {
      const demo = extractBalancedElement(html, /<div\s+id="akefuda-demo"[^>]*>/i);
      const modal = extractBalancedElement(html, /<div\s+id="fair-seed-modal"[^>]*>/i);
      return [demo, modal].filter(Boolean).join("\n");
    }
    case "foilclash":
      return extractBalancedElement(html, /<div\s+id="foilclash-demo"[^>]*>/i);
    case "glazesort":
      return extractBalancedElement(html, /<div\s+id="glazesort-demo"[^>]*>/i);
    case "blindslot":
      return extractBalancedElement(html, /<div\s+id="blindslot-tool"[^>]*>/i);
    case "retrohue":
      return extractBalancedElement(html, /<section\s+class="editor-section"\s+data-workbench="retrohue"[^>]*>/i);
    case "neatloop":
      return extractBalancedElement(html, /<section\s+id="neatloop-generator"[^>]*>/i);
    case "peakdeck":
      return extractBalancedElement(html, /<section\s+id="peakdeck-demo"[^>]*>/i);
    case "loadrack":
      return extractBalancedElement(html, /<div\s+id="loadrack-calc"[^>]*>/i);
    default:
      return "";
  }
}

/** Scrubs legacy promotional / free / broken copy from head metadata, JSON-LD, and tool chrome. */
function scrubPromoCopy(str) {
  return str
    .replace(/\bWatermark-Offline\b/gi, "Zero Watermark")
    .replace(/\bWatermark-Free\b/gi, "Zero Watermark")
    .replace(/\bwatermark-high-resolution\b/gi, "no-watermark high-resolution")
    .replace(/\b100%\s+free\b/gi, (m) => (m[0] === "F" ? "Offline" : "offline"))
    .replace(/\bcompletely\s+free\b/gi, "offline")
    .replace(/\bdistraction-free\b/gi, "focused")
    .replace(/\bspoiler-free\b/gi, "no-spoiler")
    .replace(/\bguilt-free\b/gi, "low-pressure")
    .replace(/\bglare-free\b/gi, "low-glare")
    .replace(/\bclutter-free\b/gi, "minimal")
    .replace(/\bfriction-free\b/gi, "instant")
    .replace(/\bhands-free\b/gi, "automatic")
    .replace(/\bad-free\b/gi, "uninterrupted")
    .replace(/\bfree\b/gi, (m) => (m[0] === "F" ? "Offline" : "offline"))
    .replace(/\b(offline)(\s+\1)+\b/gi, "$1")
    .replace(/무료/g, "오프라인")
    .replace(/無料/g, "オフライン")
    .replace(/gratuito/gi, "offline")
    .replace(/gratis/gi, "offline")
    .replace(/kostenlos(?:e[nsrm]?)?/gi, "offline")
    .replace(/免費/g, "離線")
    .replace(/구독\s*없음/g, "로컬 저장")
    .replace(/엔지니어링\s*원칙/g, "제품 설계")
    .replace(/공예/g, "설계")
    .replace(/정직한/g, "단순한")
    .replace(/#principles/gi, "#features");
}

function extractBodyScripts(html) {
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return "";
  const scripts = (bodyMatch[1].match(/<script\b[^>]*src="[^"]+"[^>]*><\/script>/gi) || []).filter(
    (tag) => !/src="\/studio-analytics\.js"/i.test(tag)
  );
  return scripts.join("\n  ");
}

function extractThemeToggle(html) {
  const m = html.match(/<button\b[^>]*data-role="theme-toggle"[^>]*>[\s\S]*?<\/button>/i);
  return m ? m[0].replace(/class="[^"]*"/, 'class="v3-theme-btn"') : "";
}

/**
 * Rebuilds any of the 16 app landing pages into the unified v3 4-Band architecture:
 *   Header (56px unified, 0 lang switcher)
 *   Band A: App-Themed Split Product Hero (icon + title + 1-line desc + CTA + real iPhone bezel WebP)
 *   Band B: Framed Interactive Web Workbench (10 web-tool apps only, lossless DOM preservation)
 *   Band C: Real-Screen Filmstrip Gallery (3–4 real WebP captures with captions)
 *   Band D: 3-Column Feature Highlights + Next-in-Studio bar + Unified Obsidian Footer + 6-Lang Bar
 */
export function composeAppV3Page(slug, langKey, legacyHtml) {
  const meta = APP_V3_META[slug];
  const copy = APP_V3_COPY[slug][langKey];
  const UI = STUDIO_UI[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const manifest = SCREEN_MANIFEST[slug];
  const screens = manifest.screens;
  const s1 = screens[0];
  const nextSlug = getNextSlug(slug);
  const nextMeta = APP_V3_META[nextSlug];

  // 1. Preserve & clean <head>
  const headMatch = legacyHtml.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  if (!headMatch) {
    throw new Error(`Missing <head> in legacy page for ${slug}/${langKey}`);
  }
  let headInner = headMatch[1];

  // Ensure Instrument Sans + JetBrains Mono are loaded cleanly for v3 chrome (unless app forbids external CDN fonts)
  if (!meta.noExternalFonts) {
    if (!headInner.includes("Instrument+Sans")) {
      headInner = headInner.replace(
        /(<link rel="stylesheet" href="\/[^"]+\.css"\s*\/?>)/i,
        `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" />\n  $1`
      );
    }
    if (langKey === "ko" && !headInner.includes("pretendard")) {
      headInner = headInner.replace(
        /(<link rel="stylesheet" href="\/[^"]+\.css"\s*\/?>)/i,
        `${pretendardLink("ko").trim()}\n  $1`
      );
    }
  }
  // Ensure /studio-shared.css is present as the LAST stylesheet in <head> so v3 shell wins
  headInner = headInner.replace(/^[ \t]*<link rel="stylesheet" href="\/studio-shared\.css"\s*\/?>\r?\n?/gm, "");
  headInner = headInner.replace(
    /(<script type="application\/ld\+json">)/i,
    `${renderStudioSharedCss()}\n  $1`
  );
  if (!headInner.includes("/studio-shared.css")) {
    headInner += `\n${renderStudioSharedCss()}`;
  }
  // Update theme-color to match app's v3 signature hero bg
  headInner = headInner.replace(
    /<meta\s+name="theme-color"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="theme-color" content="${meta.bg}" />`
  );
  // Standardize brand favicon & apple-touch-icon across all app landing pages
  headInner = headInner.replace(/^[ \t]*<link\s+rel="(?:icon|apple-touch-icon)"[^>]*>\r?\n?/gim, "");
  headInner = headInner.replace(
    /([ \t]*<script src="\/studio-lang\.js"><\/script>\r?\n)/,
    `$1${renderStudioFaviconLinks()}\n`
  );
  // Inject iOS Smart App Banner strictly for live iOS apps (never for pending/unapproved iOS apps)
  headInner = headInner.replace(/^[ \t]*<meta\s+name="apple-itunes-app"[^>]*>\r?\n?/gim, "");
  if (meta.status === "live" && meta.iosAppId) {
    const smartBannerTag = `  <meta name="apple-itunes-app" content="app-id=${meta.iosAppId}, app-argument=${SITE_ORIGIN}/${slug}/" />`;
    headInner = headInner.replace(
      /(<meta\s+name="theme-color"[^>]*>\r?\n)/i,
      `$1${smartBannerTag}\n`
    );
  }
  // Scrub any legacy promo/free terms from <head> (<title>, <meta description>, JSON-LD)
  headInner = scrubPromoCopy(headInner);

  // 2. Extract interactive web tool & theme toggle & scripts cleanly
  let toolHtml = meta.hasTool ? extractToolMarkup(slug, legacyHtml) : "";
  if (meta.hasTool && !toolHtml) {
    throw new Error(`Failed to extract interactive web tool DOM for ${slug}/${langKey}`);
  }
  if (toolHtml) {
    toolHtml = scrubPromoCopy(toolHtml);
    // Clean any nested .container wrapper inside retrohue/neatloop so workbench frame controls width
    if (slug === "retrohue") {
      // Remove duplicate app-bridge inside retrohue editor-section if present
      toolHtml = toolHtml.replace(/<div class="app-bridge">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>$/, "</div></section>");
    }
  }
  const themeToggleHtml = extractThemeToggle(legacyHtml);
  const bodyScripts = extractBodyScripts(legacyHtml);

  const hubHref = hubPath(langKey);
  const privHref = privacyPath(slug, langKey);
  const termsHref = meta.hasTerms ? termsPath(slug, langKey) : "";
  const suppHref = supportPath(slug, langKey);
  const nextHref = pagePath(nextSlug, langKey);

  // Challenge fallback mount for crowngrid
  const challengeMountHtml =
    slug === "crowngrid"
      ? `    <div id="challenge-root" class="v3-challenge-root" aria-live="polite"></div>\n`
      : "";

  // Band A CTAs
  const isMac = meta.platform === "macos";
  const isIosOnly = meta.platform === "ios";
  const isIosUniversal = meta.platform === "ios-universal";
  let heroCtasHtml = "";
  let platformMeta = UI.appMetaPreview;
  if (meta.status === "live" && (meta.appStoreUrl || meta.playStoreUrl)) {
    const ctaParts = [];
    if (meta.appStoreUrl) {
      const iosHref = appStoreUrlWithAttr(meta.appStoreUrl, slug, "hero");
      ctaParts.push(
        `            <a class="v3-app-btn v3-app-btn--primary" href="${escHtml(iosHref)}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="${slug}" data-store="app_store" data-slot="hero">${APPLE_SVG}<span>${escHtml(UI.appCtaAppStore)}</span></a>`
      );
    }
    if (meta.playStoreUrl) {
      const playHref = playStoreUrlWithAttr(meta.playStoreUrl, slug, "hero");
      const btnStyle = meta.appStoreUrl ? "v3-app-btn--secondary" : "v3-app-btn--primary";
      ctaParts.push(
        `            <a class="v3-app-btn ${btnStyle}" href="${escHtml(playHref)}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="${slug}" data-store="google_play" data-slot="hero">${PLAY_SVG}<span>${escHtml(UI.appCtaGooglePlay)}</span></a>`
      );
    }
    if (meta.hasTool) {
      ctaParts.push(
        `            <a class="v3-app-btn v3-app-btn--secondary" href="#workbench-tool">${escHtml(UI.appCtaTool)}</a>`
      );
    }
    platformMeta = meta.appStoreUrl && meta.playStoreUrl ? UI.appMetaLive : UI.appMetaPlayLive;
    heroCtasHtml = ctaParts.join("\n");
  } else if (isMac && meta.hasTool) {
    platformMeta = UI.appMetaMac;
    heroCtasHtml = `            <a class="v3-app-btn v3-app-btn--primary" href="#workbench-tool">${escHtml(UI.appCtaTool)}</a>
            <a class="v3-app-btn v3-app-btn--secondary" href="${suppHref}">${escHtml(UI.appCtaMacSupport)}</a>`;
  } else if (isIosUniversal && meta.hasTool) {
    platformMeta = UI.appMetaIosUniversal;
    heroCtasHtml = `            <a class="v3-app-btn v3-app-btn--primary" href="#workbench-tool">${escHtml(UI.appCtaTool)}</a>
            <a class="v3-app-btn v3-app-btn--secondary" href="${suppHref}">${escHtml(UI.appCtaTestFlight)}</a>`;
  } else if (isIosOnly && meta.hasTool) {
    platformMeta = UI.appMetaIos;
    heroCtasHtml = `            <a class="v3-app-btn v3-app-btn--primary" href="#workbench-tool">${escHtml(UI.appCtaTool)}</a>
            <a class="v3-app-btn v3-app-btn--secondary" href="${suppHref}">${escHtml(UI.appCtaTestFlight)}</a>`;
  } else if (meta.hasTool) {
    platformMeta = UI.appMetaPreview;
    heroCtasHtml = `            <a class="v3-app-btn v3-app-btn--primary" href="#workbench-tool">${escHtml(UI.appCtaTool)}</a>
            <a class="v3-app-btn v3-app-btn--secondary" href="${suppHref}">${escHtml(UI.appCtaTestFlight)}</a>`;
  } else {
    platformMeta = UI.appMetaReview;
    heroCtasHtml = `            <a class="v3-app-btn v3-app-btn--primary" href="${suppHref}">${escHtml(UI.appCtaTestFlight)}</a>
            <a class="v3-app-btn v3-app-btn--secondary" href="#screens">${escHtml(UI.appCtaScreens)}</a>`;
  }

  // Band B: Framed Interactive Web Workbench (10 tool apps only)
  const workbenchBandHtml = meta.hasTool
    ? `\n    <!-- BAND B: FRAMED INTERACTIVE WEB WORKBENCH -->
    <section id="workbench-tool" class="v3-workbench-section v3-workbench-section--${meta.workbenchTheme || "light"}" aria-labelledby="workbench-tool-heading">
      <div class="v3-container">
        <div class="v3-band-head">
          <h2 id="workbench-tool-heading">${escHtml(UI.workbenchSectionTitle)}</h2>
        </div>
        <div class="v3-workbench-frame${meta.wideWorkbench ? " v3-workbench-frame--wide" : ""}">
${toolHtml}
        </div>
      </div>
    </section>`
    : "";

  // Band C: Real-Screen Filmstrip Gallery
  const filmstripHtml = screens
    .map((sc, idx) => {
      const cap = copy.captions[idx] || `${meta.name} ${idx + 1}`;
      return `          <figure class="v3-screen-card">
            <div class="v3-device-frame v3-device-frame--gallery${isMac ? " v3-device-frame--macos" : ""}">
              <img src="${sc.src}" alt="${escHtml(meta.name)} — ${escHtml(cap)}" width="${sc.width}" height="${sc.height}" loading="lazy" decoding="async" />
            </div>
            <figcaption class="v3-screen-card__cap">${escHtml(cap)}</figcaption>
          </figure>`;
    })
    .join("\n");

  // Band D: 3-Column Feature Highlights
  const featuresHtml = copy.features
    .slice(0, 3)
    .map(
      ([ftTitle, ftBody]) => `          <article class="v3-feature-col">
            <h3>${escHtml(ftTitle)}</h3>
            <p>${escHtml(ftBody)}</p>
          </article>`
    )
    .join("\n");

  const contactEmail = meta.supportEmail || "whchoi000@gmail.com";
  const toneClass = meta.isDark ? "v3-app-hero--dark" : "v3-app-hero--light";
  const screensHeading = UI.screensSectionTitle.replace("{name}", meta.name);

  const isLiveCrossApp = LIVE_APP_SLUGS.includes(slug);
  const nextStripPrimaryHtml = isLiveCrossApp
    ? `<div class="v3-live-cross" aria-label="${escHtml(UI.liveCrossTitle)}">
            <span class="v3-next-link__label">${escHtml(UI.liveCrossTitle)}</span>
            <div class="v3-live-cross__links">
${LIVE_APP_SLUGS.filter((s) => s !== slug)
  .map((targetSlug) => {
    const targetMeta = APP_V3_META[targetSlug];
    return `              <a class="v3-next-link v3-next-link--pill" href="${pagePath(targetSlug, langKey)}">
                <span class="v3-next-link__app">
                  <img class="v3-app-icon v3-app-icon--xs" src="/assets/icons/${getIconSlug(targetSlug)}-192.png" alt="" width="192" height="192" loading="lazy" decoding="async" />
                  <span>${escHtml(targetMeta.name)}</span>
                </span>
              </a>`;
  })
  .join("\n")}
            </div>
          </div>`
    : `<a class="v3-next-link" href="${nextHref}">
            <span class="v3-next-link__label">${escHtml(UI.nextInStudio)}</span>
            <span class="v3-next-link__app">
              <img class="v3-app-icon v3-app-icon--xs" src="/assets/icons/${getIconSlug(nextSlug)}-192.png" alt="" width="192" height="192" loading="lazy" decoding="async" />
              <span>${escHtml(nextMeta.name)}</span>
            </span>
          </a>`;

  const allBodyScripts = [bodyScripts, renderStudioAnalyticsScript().trim()].filter(Boolean).join("\n  ");

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${headInner.trim()}
</head>
<body class="v3-app-page" data-app-skin="${slug}">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="v3-header v3-header--app">
    <div class="v3-container v3-header__inner">
      <div class="v3-crumb">
        <a class="v3-crumb__hub" href="${hubHref}">
          ${renderBrandMarkSvg(22, "v3-brand__svg v3-crumb__mark")}
          <span>DevLuce</span>
        </a>
        <span class="v3-crumb__sep" aria-hidden="true">/</span>
        <span class="v3-crumb__app">
          <img class="v3-crumb__icon" src="/assets/icons/${getIconSlug(slug)}-192.png" alt="" width="192" height="192" />
          <span>${escHtml(meta.name)}</span>
        </span>
      </div>
      <nav class="v3-nav" aria-label="${escHtml(meta.name)} navigation">
        ${meta.hasTool ? `<a class="v3-nav__link" href="#workbench-tool">${escHtml(UI.appNavTool)}</a>` : ""}
        <a class="v3-nav__link" href="#screens">${escHtml(UI.appNavScreens)}</a>
        <a class="v3-nav__link v3-nav__link--desktop" href="#features">${escHtml(UI.appNavFeatures)}</a>
        <a class="v3-nav__link v3-nav__link--desktop" href="${suppHref}">${escHtml(UI.appNavSupport)}</a>
        ${themeToggleHtml}
      </nav>
    </div>
  </header>

  <main id="main">
${challengeMountHtml}    <!-- BAND A: APP-THEMED SPLIT PRODUCT HERO -->
    <section class="v3-app-hero ${toneClass}" data-app-skin="${slug}">
      <div class="v3-container v3-app-hero__grid">
        <div class="v3-app-hero__copy">
          <img class="v3-app-icon v3-app-icon--lg" src="/assets/icons/${getIconSlug(slug)}-192.png" alt="${escHtml(meta.name)} app icon" width="192" height="192" fetchpriority="high" />
          <h1>${escHtml(meta.name)}</h1>
          <p class="v3-app-hero__lead">${escHtml(copy.heroLead)}</p>
          <div class="v3-app-hero__actions">
${heroCtasHtml}
          </div>
          <p class="v3-app-hero__meta">${escHtml(platformMeta)}</p>
        </div>

        <div class="v3-app-hero__stage">
          <div class="v3-device-frame v3-device-frame--app-hero${isMac ? " v3-device-frame--macos" : ""}">
            <img src="${s1.src}" alt="${escHtml(meta.name)} main interface" width="${s1.width}" height="${s1.height}" loading="eager" fetchpriority="high" decoding="async" />
          </div>
        </div>
      </div>
    </section>${workbenchBandHtml}

    <!-- BAND C: REAL-SCREEN FILMSTRIP GALLERY -->
    <section id="screens" class="v3-screens-section" aria-labelledby="screens-heading">
      <div class="v3-container">
        <div class="v3-band-head">
          <h2 id="screens-heading">${escHtml(screensHeading)}</h2>
        </div>
        <div class="v3-filmstrip v3-filmstrip--${screens.length}${isMac ? " v3-filmstrip--macos" : ""}">
${filmstripHtml}
        </div>
      </div>
    </section>

    <!-- BAND D: 3-COLUMN FEATURE HIGHLIGHTS + NEXT APP -->
    <section id="features" class="v3-features-section" aria-labelledby="features-heading">
      <div class="v3-container">
        <div class="v3-band-head">
          <h2 id="features-heading">${escHtml(UI.featuresSectionTitle)}</h2>
        </div>
        <div class="v3-features-grid">
${featuresHtml}
        </div>

        <div class="v3-next-strip">
          ${nextStripPrimaryHtml}
          <div class="v3-next-legal">
            <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
            ${termsHref ? `<a href="${termsHref}">${escHtml(U.terms)}</a>\n            ` : ""}<a href="${suppHref}">${escHtml(U.support)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer v3-footer">
    <div class="v3-container">
      <div class="v3-footer__grid v3-footer__grid--app">
        <div>
          <div class="v3-footer__brand">${renderBrandMarkSvg(20, "v3-footer__mark")}<span>${escHtml(meta.name)} · DevLuce Studio</span></div>
          <p class="v3-footer__tagline">${escHtml(copy.short)}</p>
        </div>
        <div class="v3-footer__inline-links">
          <a href="${hubHref}">${escHtml(U.studioHub)}</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          ${termsHref ? `<a href="${termsHref}">${escHtml(U.terms)}</a>\n          ` : ""}<a href="${suppHref}">${escHtml(U.support)}</a>
          <a href="mailto:${contactEmail}">${contactEmail}</a>
        </div>
      </div>
${renderFooterLangBar(slug, langKey)}
      <div class="site-footer__copy v3-footer__copy">
        <span>${escHtml(UI.footerRights)}</span>
      </div>
    </div>
  </footer>
  ${allBodyScripts}
</body>
</html>
`;
}
