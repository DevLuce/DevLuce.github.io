import {
  SITE_ORIGIN,
  ALL_IN_LANGUAGE,
  LANG_MAP,
  UI_COMMON,
  escHtml,
  pagePath,
  appStoreUrlWithAttr,
  playStoreUrlWithAttr,
  fullUrl,
  hubPath,
  studioDefaultOgImage,
  privacyPath,
  supportPath,
  termsPath,
  renderHreflangTags,
  renderOgLocales,
  renderFooterLangBar,
  renderBrandMarkSvg,
  renderStudioFaviconLinks,
  renderStudioLangScript,
  renderStudioSharedCss,
  pretendardLink,
} from "./common.mjs";
import {
  APP_V3_COPY,
  APP_V3_META,
  BENTO_FLAGSHIP_SLUGS,
  HERO_FEATURED_SLUGS,
  SCREEN_MANIFEST,
  getIconSlug,
  STUDIO_ORDER_SLUGS,
  STUDIO_UI,
  WORKBENCH_TOOL_SLUGS,
} from "./studio-v3-catalog.mjs";

const HUB_META = {
  en: {
    title: "DevLuce Studio | Apps & Browser Tools",
    ogTitle: "DevLuce Studio — Small software for everyday life.",
    desc: "Small software for everyday life. A collection of iOS, Android, and macOS apps alongside small browser tools from DevLuce.",
    ogDesc: "Small software for everyday life. iOS, Android, and macOS apps alongside small browser tools from DevLuce.",
    navAria: "Primary navigation",
  },
  ko: {
    title: "DevLuce Studio | 앱과 웹 도구 포트폴리오",
    ogTitle: "DevLuce Studio — 일상을 위한 작은 소프트웨어.",
    desc: "일상을 위한 작은 소프트웨어. DevLuce에서 만든 iOS·Android·macOS 앱과 브라우저에서 바로 여는 작은 도구들을 모아두었습니다.",
    ogDesc: "일상을 위한 작은 소프트웨어. DevLuce에서 만든 iOS·Android·macOS 앱과 브라우저 웹 도구 포트폴리오.",
    navAria: "주요 탐색",
  },
  ja: {
    title: "DevLuce Studio | アプリとWebツールのポートフォリオ",
    ogTitle: "DevLuce Studio — 日々のための小さなソフトウェア。",
    desc: "日々のための小さなソフトウェア。DevLuceが制作したiOS・Android・macOSアプリと、ブラウザで使える小さなツールをまとめています。",
    ogDesc: "日々のための小さなソフトウェア。DevLuceが制作したiOS・Android・macOSアプリとブラウザWebツールをまとめています。",
    navAria: "メインナビゲーション",
  },
  es: {
    title: "DevLuce Studio | Apps y herramientas web",
    ogTitle: "DevLuce Studio — Pequeño software para el día a día.",
    desc: "Pequeño software para el día a día. Apps para iOS, Android y macOS junto a herramientas web creadas en DevLuce.",
    ogDesc: "Pequeño software para el día a día. Apps para iOS, Android y macOS junto a herramientas web de DevLuce.",
    navAria: "Navegación principal",
  },
  de: {
    title: "DevLuce Studio | Apps & Browser-Tools",
    ogTitle: "DevLuce Studio — Kleine Software für den Alltag.",
    desc: "Kleine Software für den Alltag. iOS-, Android- und macOS-Apps sowie kleine Browser-Tools aus dem Studio DevLuce.",
    ogDesc: "Kleine Software für den Alltag. iOS-, Android- und macOS-Apps sowie kleine Browser-Tools von DevLuce.",
    navAria: "Hauptnavigation",
  },
  "zh-hant": {
    title: "DevLuce Studio | App 與瀏覽器工具作品集",
    ogTitle: "DevLuce Studio — 日常裡的小巧軟體。",
    desc: "日常裡的小巧軟體。收錄 DevLuce 打造的 iOS、Android、macOS 應用程式與瀏覽器小工具，涵蓋檔案壓縮、音樂、相機與離線遊戲。",
    ogDesc: "日常裡的小巧軟體。收錄 DevLuce 打造的 iOS、Android、macOS 應用程式與瀏覽器網頁工具。",
    navAria: "主要導覽",
  },
};

function categoryLabel(slug, ui) {
  const m = APP_V3_META[slug];
  if (m.catGroup === "games") return ui.tagGame;
  if (slug === "notegrand" || slug === "numdraft" || slug === "studyblock") return ui.tagStudy;
  return ui.tagUtil;
}

export function renderHubPage(langKey) {
  const M = HUB_META[langKey];
  const UI = STUDIO_UI[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("", langKey);
  const firstHero = HERO_FEATURED_SLUGS[0];
  const firstScreen = SCREEN_MANIFEST[firstHero].screens[0];
  const ogImg = studioDefaultOgImage(langKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/icon-512.png`,
          width: 512,
          height: 512,
        },
        sameAs: ["https://github.com/DevLuce"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "whchoi000@gmail.com",
          availableLanguage: ALL_IN_LANGUAGE,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: canonUrl,
        name: "DevLuce Studio",
        description: M.desc,
        inLanguage: ALL_IN_LANGUAGE,
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "ItemList",
        name: M.title,
        numberOfItems: STUDIO_ORDER_SLUGS.length,
        itemListElement: STUDIO_ORDER_SLUGS.map((slug, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareApplication",
            name: APP_V3_META[slug].name,
            operatingSystem: APP_V3_META[slug].operatingSystem || "iOS, Android",
            url: fullUrl(slug, langKey),
            ...(() => {
              if (APP_V3_META[slug].status !== "live") return {};
              const storeUrls = [APP_V3_META[slug].appStoreUrl, APP_V3_META[slug].playStoreUrl].filter(Boolean);
              if (!storeUrls.length) return {};
              return {
                installUrl: storeUrls.length === 1 ? storeUrls[0] : storeUrls,
                sameAs: storeUrls,
              };
            })(),
            inLanguage: ALL_IN_LANGUAGE,
            ...(APP_V3_META[slug].noOffers ? {} : { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }),
            description: APP_V3_COPY[slug][langKey].short,
          },
        })),
      },
    ],
  };

  // Band 1: Hero 5-App Living Hardware Stage
  const prevHero = HERO_FEATURED_SLUGS[HERO_FEATURED_SLUGS.length - 1];
  const nextHero = HERO_FEATURED_SLUGS[1];
  const prevScreen = SCREEN_MANIFEST[prevHero].screens[0];
  const nextScreen = SCREEN_MANIFEST[nextHero].screens[0];

  const heroTabsHtml = HERO_FEATURED_SLUGS.map((slug, idx) => {
    const meta = APP_V3_META[slug];
    const copy = APP_V3_COPY[slug][langKey];
    const screen = SCREEN_MANIFEST[slug].screens[0];
    const isActive = idx === 0;
    return `              <button type="button" class="stage-chip${isActive ? " is-active" : ""}" role="tab" aria-selected="${isActive ? "true" : "false"}" data-stage-pick="${slug}" data-stage-name="${escHtml(meta.name)}" data-stage-sub="${escHtml(copy.short)}" data-stage-href="${pagePath(slug, langKey)}" data-stage-icon="/assets/icons/${getIconSlug(slug)}-192.png" data-stage-src="${screen.src}" data-stage-w="${screen.width}" data-stage-h="${screen.height}">
                <span class="stage-chip__dot" style="background:${meta.accent}" aria-hidden="true"></span>
                <span>${escHtml(meta.name)}</span>
              </button>`;
  }).join("\n");

  // Band 2: 6-Flagship 12-Column Asymmetric Bento
  const bentoHtml = BENTO_FLAGSHIP_SLUGS.map((slug) => {
    const meta = APP_V3_META[slug];
    const copy = APP_V3_COPY[slug][langKey];
    const s1 = SCREEN_MANIFEST[slug].screens[0];
    const s2 = SCREEN_MANIFEST[slug].screens[1];
    const appHref = pagePath(slug, langKey);
    const isDual = slug === "retrohue" && s2;
    const isMac = meta.platform === "macos";
    const isIosOnly = meta.platform === "ios";
    const isIosUniversal = meta.platform === "ios-universal";
    const toneClass = meta.isDark ? "bento-card--dark" : "bento-card--light";
    const baseCatText = isMac
      ? `${UI.tagMacOS} · ${categoryLabel(slug, UI)}`
      : isIosUniversal
        ? `${UI.tagIOSUniversal} · ${categoryLabel(slug, UI)}`
        : isIosOnly
          ? `${UI.tagIOS} · ${categoryLabel(slug, UI)}`
          : categoryLabel(slug, UI);
    const catText = meta.status === "live" ? `${UI.tagLive} · ${baseCatText}` : baseCatText;

    const mediaHtml = isDual
      ? `            <div class="bento-card__media bento-card__media--dual">
              <div class="v3-device-frame v3-device-frame--bento v3-device-frame--back">
                <img src="${s2.src}" alt="${escHtml(meta.name)} editor screen" width="${s2.width}" height="${s2.height}" loading="lazy" decoding="async" />
              </div>
              <div class="v3-device-frame v3-device-frame--bento v3-device-frame--front">
                <img src="${s1.src}" alt="${escHtml(meta.name)} viewfinder screen" width="${s1.width}" height="${s1.height}" loading="lazy" decoding="async" />
              </div>
            </div>`
      : `            <div class="bento-card__media${isMac ? " bento-card__media--macos" : ""}">
              <div class="v3-device-frame v3-device-frame--bento${isMac ? " v3-device-frame--macos" : ""}">
                <img src="${s1.src}" alt="${escHtml(meta.name)} app screen" width="${s1.width}" height="${s1.height}" loading="lazy" decoding="async" />
              </div>
            </div>`;

    return `          <article class="bento-card bento-card--span-${meta.bentoSpan} ${toneClass}" data-app-skin="${slug}">
            <div class="bento-card__body">
              <div class="bento-card__head">
                <img class="v3-app-icon v3-app-icon--md" src="/assets/icons/${getIconSlug(slug)}-192.png" alt="${escHtml(meta.name)} icon" width="192" height="192" loading="lazy" decoding="async" />
                <div>
                  <h3 class="bento-card__title">${escHtml(meta.name)}</h3>
                  <span class="bento-card__cat">${escHtml(catText)}</span>
                </div>
              </div>
              <p class="bento-card__desc">${escHtml(copy.short)}</p>
              <div class="bento-card__actions">
                <a class="v3-pill-btn v3-pill-btn--accent" href="${appHref}">${escHtml(UI.openLabel)}</a>
                ${meta.hasTool ? `<a class="v3-pill-btn v3-pill-btn--ghost" href="${appHref}#workbench-tool">${escHtml(UI.appNavTool)}</a>` : ""}
                ${meta.status === "live" && meta.appStoreUrl ? `<a class="v3-pill-btn v3-pill-btn--ghost" href="${escHtml(appStoreUrlWithAttr(meta.appStoreUrl, slug, "hub_bento"))}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="${slug}" data-store="app_store" data-slot="hub_bento">${escHtml(UI.appCtaAppStore)}</a>` : ""}
                ${meta.status === "live" && meta.playStoreUrl ? `<a class="v3-pill-btn v3-pill-btn--ghost" href="${escHtml(playStoreUrlWithAttr(meta.playStoreUrl, slug, "hub_bento"))}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="${slug}" data-store="google_play" data-slot="hub_bento">${escHtml(UI.appCtaGooglePlay)}</a>` : ""}
              </div>
            </div>
${mediaHtml}
          </article>`;
  }).join("\n\n");

  // Band 3: Obsidian Dark Web Workbench (10 Browser Tools)
  const workbenchHtml = WORKBENCH_TOOL_SLUGS.map((slug) => {
    const meta = APP_V3_META[slug];
    const copy = APP_V3_COPY[slug][langKey];
    const thumb = SCREEN_MANIFEST[slug].thumb;
    const href = `${pagePath(slug, langKey)}#workbench-tool`;
    return `          <a class="wb-tile" href="${href}">
            <div class="wb-tile__thumb">
              <img src="${thumb.src}" alt="${escHtml(meta.name)} browser tool preview" width="${thumb.width}" height="${thumb.height}" loading="lazy" decoding="async" />
            </div>
            <div class="wb-tile__body">
              <div class="wb-tile__head">
                <span class="wb-tile__dot" style="background:${meta.accent}" aria-hidden="true"></span>
                <h3 class="wb-tile__title">${escHtml(meta.name)}</h3>
              </div>
              <p class="wb-tile__desc">${escHtml(copy.toolLine || copy.short)}</p>
            </div>
            <span class="wb-tile__action" aria-hidden="true">${escHtml(UI.workbenchLaunch)}</span>
          </a>`;
  }).join("\n");

  // Band 4: Full 16-App Precision Index + Desktop Sticky Preview
  const indexRowsHtml = STUDIO_ORDER_SLUGS.map((slug, idx) => {
    const meta = APP_V3_META[slug];
    const copy = APP_V3_COPY[slug][langKey];
    const s1 = SCREEN_MANIFEST[slug].screens[0];
    const href = pagePath(slug, langKey);
    const catLbl = categoryLabel(slug, UI);
    const liveBadge = meta.status === "live" ? `<span class="index-tag index-tag--live">${escHtml(UI.tagLive)}</span>` : "";
    const macBadge = meta.platform === "macos" ? `<span class="index-tag index-tag--macos">${escHtml(UI.tagMacOS)}</span>` : "";
    const iosUnivBadge = meta.platform === "ios-universal" ? `<span class="index-tag index-tag--ios-univ">${escHtml(UI.tagIOSUniversal)}</span>` : "";
    const iosBadge = meta.platform === "ios" ? `<span class="index-tag index-tag--ios">${escHtml(UI.tagIOS)}</span>` : "";
    const toolBadge = meta.hasTool ? `<span class="index-tag">${escHtml(UI.tagWebTool)}</span>` : "";
    return `            <a class="index-row${idx === 0 ? " is-previewed" : ""}" href="${href}" data-app-cat="${meta.catGroup}" data-has-tool="${meta.hasTool ? "true" : "false"}" data-preview-slug="${slug}" data-preview-name="${escHtml(meta.name)}" data-preview-sub="${escHtml(copy.short)}" data-preview-icon="/assets/icons/${getIconSlug(slug)}-192.png" data-preview-src="${s1.src}" data-preview-w="${s1.width}" data-preview-h="${s1.height}">
              <img class="v3-app-icon v3-app-icon--sm" src="/assets/icons/${getIconSlug(slug)}-192.png" alt="${escHtml(meta.name)} icon" width="192" height="192" loading="lazy" decoding="async" />
              <div class="index-row__main">
                <div class="index-row__top">
                  <span class="index-row__name">${escHtml(meta.name)}</span>
                  <span class="index-row__tags">${liveBadge}${macBadge}${iosUnivBadge}${iosBadge}${toolBadge}<span class="index-tag index-tag--muted">${escHtml(catLbl)}</span></span>
                </div>
                <p class="index-row__desc">${escHtml(copy.short)}</p>
              </div>
              <span class="index-row__chevron" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </span>
            </a>`;
  }).join("\n");

  const defaultPrevSlug = STUDIO_ORDER_SLUGS[0];
  const defaultPrevMeta = APP_V3_META[defaultPrevSlug];
  const defaultPrevCopy = APP_V3_COPY[defaultPrevSlug][langKey];
  const defaultPrevScreen = SCREEN_MANIFEST[defaultPrevSlug].screens[0];

  // Band 5: Slim Footer + Collapsible <details> Legal Drawer (Single Support Email!)
  const footerAppsHtml = STUDIO_ORDER_SLUGS.map(
    (slug) => `            <a href="${pagePath(slug, langKey)}">${escHtml(APP_V3_META[slug].name)}</a>`
  ).join("\n");

  const legalDrawerRowsHtml = STUDIO_ORDER_SLUGS.map(
    (slug) => `              <div class="footer-legal-row">
                <span class="footer-legal-row__name">${escHtml(APP_V3_META[slug].name)}</span>
                <span class="footer-legal-row__links">
                  <a href="${privacyPath(slug, langKey)}">${escHtml(U.privacy)}</a>
                  ${APP_V3_META[slug].hasTerms ? `<a href="${termsPath(slug, langKey)}">${escHtml(U.terms)}</a>\n                  ` : ""}<a href="${supportPath(slug, langKey)}">${escHtml(U.support)}</a>
                </span>
              </div>`
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(M.title)}</title>
  <meta name="description" content="${escHtml(M.desc)}" />
  <meta name="theme-color" content="#ECECE8" />
  <meta name="google-site-verification" content="q7UaKq9YNbIY6PAWJCSX1yqnPh4crTgOBEl8P8Lsk4E" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("")}
${renderStudioLangScript()}
${renderStudioFaviconLinks()}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(M.ogTitle)}" />
  <meta property="og:description" content="${escHtml(M.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(M.ogTitle)}" />
  <meta name="twitter:description" content="${escHtml(M.ogDesc)}" />
  <meta name="twitter:image" content="${ogImg}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/studio.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body class="v3-hub">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="v3-header">
    <div class="v3-container v3-header__inner">
      <a class="v3-brand" href="${hubPath(langKey)}">
        ${renderBrandMarkSvg(24, "v3-brand__svg")}
        <span class="v3-brand__name">DevLuce</span>
      </a>
      <nav class="v3-nav" aria-label="${escHtml(M.navAria)}">
        <a class="v3-nav__link v3-nav__link--desktop" href="#featured">${escHtml(UI.navFeatured)}</a>
        <a class="v3-nav__link" href="#workbench">${escHtml(UI.navWorkbench)} <span class="v3-nav__num tabular">${WORKBENCH_TOOL_SLUGS.length}</span></a>
        <a class="v3-nav__link" href="#index">${escHtml(UI.navIndex)} <span class="v3-nav__num tabular">${STUDIO_ORDER_SLUGS.length}</span></a>
      </nav>
    </div>
  </header>

  <main id="main">
    <!-- BAND 1: LIVING HARDWARE HERO -->
    <section class="hub-hero">
      <div class="v3-container hub-hero__grid">
        <div class="hub-hero__copy">
          <h1>${UI.heroH1Line2 ? `${escHtml(UI.heroH1Line1)}<br />${escHtml(UI.heroH1Line2)}` : escHtml(UI.heroH1Line1)}</h1>
          <p class="hub-hero__lead">${escHtml(UI.heroLead)}</p>
          <div class="hub-hero__actions">
            <a class="v3-btn v3-btn--ink" href="#workbench">${escHtml(UI.heroCtaTools)}</a>
            <a class="v3-btn v3-btn--outline" href="#index">${escHtml(UI.heroCtaIndex)}</a>
          </div>
        </div>

        <div class="hardware-stage" data-hero-stage data-active-app="${firstHero}" aria-label="${escHtml(UI.heroStageLabel)}">
          <div class="hardware-stage__glow" aria-hidden="true"></div>
          <div class="hardware-stage__devices">
            <button type="button" class="stage-peek stage-peek--prev" data-stage-step="-1" aria-label="${escHtml(UI.heroPrev)}">
              <img data-stage-prev-img src="${prevScreen.src}" alt="" width="${prevScreen.width}" height="${prevScreen.height}" loading="lazy" decoding="async" />
            </button>
            <div class="v3-device-frame v3-device-frame--hero">
              <img data-stage-main-img src="${firstScreen.src}" alt="${escHtml(APP_V3_META[firstHero].name)} screen" width="${firstScreen.width}" height="${firstScreen.height}" loading="eager" fetchpriority="high" decoding="async" />
            </div>
            <button type="button" class="stage-peek stage-peek--next" data-stage-step="1" aria-label="${escHtml(UI.heroNext)}">
              <img data-stage-next-img src="${nextScreen.src}" alt="" width="${nextScreen.width}" height="${nextScreen.height}" loading="lazy" decoding="async" />
            </button>
          </div>

          <div class="hardware-stage__meta">
            <div class="hardware-stage__info">
              <img class="v3-app-icon v3-app-icon--xs" data-stage-icon-img src="/assets/icons/${getIconSlug(firstHero)}-192.png" alt="" width="192" height="192" />
              <div class="hardware-stage__text">
                <div class="hardware-stage__name" data-stage-title>${escHtml(APP_V3_META[firstHero].name)}</div>
                <div class="hardware-stage__sub" data-stage-sub>${escHtml(APP_V3_COPY[firstHero][langKey].short)}</div>
              </div>
            </div>
            <a class="stage-open-link" data-stage-open href="${pagePath(firstHero, langKey)}">${escHtml(UI.openLabel)}</a>
          </div>

          <div class="hardware-stage__tabs" role="tablist" aria-label="${escHtml(UI.heroStageLabel)}">
${heroTabsHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- BAND 2: SELECTED WORKS — 6 FLAGSHIP ASYMMETRIC BENTO -->
    <section id="featured" class="hub-band hub-band--bento" aria-labelledby="featured-heading">
      <div class="v3-container">
        <div class="band-head">
          <h2 id="featured-heading">${escHtml(UI.bentoTitle)}</h2>
          <p>${escHtml(UI.bentoSub)}</p>
        </div>

        <div class="bento-grid">
${bentoHtml}
        </div>
      </div>
    </section>

    <!-- BAND 3: DARK WEB WORKBENCH — 10 BROWSER TOOLS -->
    <section id="workbench" class="hub-band hub-band--dark" aria-labelledby="workbench-heading">
      <div class="v3-container">
        <div class="band-head band-head--dark">
          <h2 id="workbench-heading">${escHtml(UI.workbenchTitle)}</h2>
          <p>${escHtml(UI.workbenchSub)}</p>
        </div>

        <div class="wb-grid">
${workbenchHtml}
        </div>
      </div>
    </section>

    <!-- BAND 4: FULL 16-APP PRECISION INDEX + STICKY REAL-SCREEN PREVIEW -->
    <section id="index" class="hub-band hub-band--index" aria-labelledby="index-heading">
      <div class="v3-container">
        <div class="band-head band-head--index">
          <h2 id="index-heading">${escHtml(UI.indexTitle)}</h2>
          <div class="index-controls">
            <div class="filter-bar" role="group" aria-label="${escHtml(UI.filterAria)}" data-portfolio-filter>
              <button type="button" class="filter-pill is-active" data-filter="all" aria-pressed="true">${escHtml(UI.filterAll)}</button>
              <button type="button" class="filter-pill" data-filter="tools" aria-pressed="false">${escHtml(UI.filterTools)}</button>
              <button type="button" class="filter-pill" data-filter="games" aria-pressed="false">${escHtml(UI.filterGames)}</button>
              <button type="button" class="filter-pill" data-filter="utilities" aria-pressed="false">${escHtml(UI.filterUtil)}</button>
            </div>
            <span class="filter-count tabular" data-portfolio-count data-count-template="${escHtml(UI.filterCount)}" aria-live="polite">${escHtml(UI.filterCount.replace("{n}", String(STUDIO_ORDER_SLUGS.length)))}</span>
          </div>
        </div>

        <div class="index-layout">
          <div class="index-list" data-portfolio-grid>
${indexRowsHtml}
          </div>

          <aside class="index-preview" data-index-preview data-app-skin="${defaultPrevSlug}" aria-label="${escHtml(UI.indexPreviewHint)}">
            <div class="index-preview__stage">
              <div class="v3-device-frame v3-device-frame--preview">
                <img data-preview-out-img src="${defaultPrevScreen.src}" alt="${escHtml(defaultPrevMeta.name)} screen preview" width="${defaultPrevScreen.width}" height="${defaultPrevScreen.height}" loading="lazy" decoding="async" />
              </div>
            </div>
            <div class="index-preview__foot">
              <div class="index-preview__id">
                <img class="v3-app-icon v3-app-icon--xs" data-preview-out-icon src="/assets/icons/${getIconSlug(defaultPrevSlug)}-192.png" alt="" width="192" height="192" />
                <div>
                  <div class="index-preview__name" data-preview-out-name>${escHtml(defaultPrevMeta.name)}</div>
                  <div class="index-preview__sub" data-preview-out-sub>${escHtml(defaultPrevCopy.short)}</div>
                </div>
              </div>
              <a class="index-preview__open" data-preview-out-link href="${pagePath(defaultPrevSlug, langKey)}">${escHtml(UI.openLabel)}</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </main>

  <!-- BAND 5: CALM ARCHITECTURAL FOOTER + HIGH-CONTRAST 6-LANGUAGE BAR -->
  <footer class="site-footer v3-footer">
    <div class="v3-container">
      <div class="v3-footer__grid">
        <div>
          <div class="v3-footer__brand">${renderBrandMarkSvg(20, "v3-footer__mark")}<span>DevLuce Studio</span></div>
          <p class="v3-footer__tagline">${escHtml(UI.footerTagline)}</p>
        </div>
        <div>
          <div class="v3-footer__col-title">${escHtml(UI.footerAppsHeading)}</div>
          <div class="v3-footer__apps">
${footerAppsHtml}
          </div>
        </div>
        <div>
          <div class="v3-footer__col-title">${escHtml(UI.footerLegalHeading)}</div>
          <div class="v3-footer__direct">
            <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a>
            <a href="https://github.com/DevLuce" rel="noopener noreferrer">GitHub (@DevLuce)</a>
          </div>
          <details class="footer-legal-drawer">
            <summary>${escHtml(UI.footerLegalSummary)}</summary>
            <div class="footer-legal-list">
${legalDrawerRowsHtml}
            </div>
          </details>
        </div>
      </div>
${renderFooterLangBar("", langKey)}
      <div class="site-footer__copy v3-footer__copy">
        <span>${escHtml(UI.footerRights)}</span>
      </div>
    </div>
  </footer>
  <script src="/studio-hub.js" defer></script>
  <script src="/studio-analytics.js" defer></script>
</body>
</html>
`;
}
