export const SITE_ORIGIN = "https://devluce-studio.web.app";
export const TODAY = "2026-12-26";

export const LIVE_APP_SLUGS = ["crowngrid", "loadrack", "glazesort", "numdraft", "blindslot", "swipeclean"];

export const APP_SLUGS = [
  "swipeclean",
  "crowngrid",
  "studyblock",
  "piprelic",
  "ricoflux",
  "loadrack",
  "peakdeck",
  "neatloop",
  "retrohue",
  "blindslot",
  "glazesort",
  "foilclash",
  "akefuda",
  "numdraft",
  "notegrand",
  "reelyn",
  "skuro",
  "clovri",
  "celrik",
  "lodara",
  "kasom-compress",
  "kasom-redact",
  "kogvel",
  "cutlo",
  "pokbi",
  "floor2d",
  "invopdf",
  "stanch",
  "rankrail",
  "playslate",
];

export const TERMS_SLUGS = ["floor2d", "invopdf"];
export const APP_FAVICON_SLUGS = ["kasom-compress", "kasom-redact"];
export const SIX_LANG_POLICY_SLUGS = ["stanch"];

export const LANGS = [
  { key: "en", htmlLang: "en", hreflang: "en", ogLocale: "en_US", label: "EN", nativeName: "English", pathSeg: "" },
  { key: "ko", htmlLang: "ko", hreflang: "ko", ogLocale: "ko_KR", label: "KO", nativeName: "한국어", pathSeg: "ko" },
  { key: "ja", htmlLang: "ja", hreflang: "ja", ogLocale: "ja_JP", label: "JA", nativeName: "日本語", pathSeg: "ja" },
  { key: "es", htmlLang: "es", hreflang: "es", ogLocale: "es_ES", label: "ES", nativeName: "Español", pathSeg: "es" },
  { key: "de", htmlLang: "de", hreflang: "de", ogLocale: "de_DE", label: "DE", nativeName: "Deutsch", pathSeg: "de" },
  { key: "zh-hant", htmlLang: "zh-Hant", hreflang: "zh-Hant", ogLocale: "zh_TW", label: "繁中", nativeName: "繁體中文", pathSeg: "zh-hant" },
];

export const LANG_MAP = Object.fromEntries(LANGS.map((l) => [l.key, l]));

export const ALL_IN_LANGUAGE = ["en", "ko", "ja", "es", "de", "zh-Hant"];

export function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Relative path with leading and trailing slash. baseSlug="" for main hub. */
export function pagePath(baseSlug, langKey) {
  const seg = LANG_MAP[langKey].pathSeg;
  if (!baseSlug) {
    return seg ? `/${seg}/` : "/";
  }
  return seg ? `/${baseSlug}/${seg}/` : `/${baseSlug}/`;
}

export function fullUrl(baseSlug, langKey) {
  return `${SITE_ORIGIN}${pagePath(baseSlug, langKey)}`;
}

export function hubPath(langKey) {
  return pagePath("", langKey);
}

export function studioDefaultOgImage(langKey) {
  return langKey === "ko"
    ? `${SITE_ORIGIN}/assets/og/og-studio-ko-v3.png`
    : `${SITE_ORIGIN}/assets/og/og-studio-en-v3.png`;
}

export function privacyPath(slug, langKey) {
  if (SIX_LANG_POLICY_SLUGS.includes(slug)) {
    const seg = LANG_MAP[langKey]?.pathSeg;
    return seg ? `/${slug}/${seg}/privacy/` : `/${slug}/privacy/`;
  }
  return langKey === "ko" ? `/${slug}/ko/privacy/` : `/${slug}/privacy/`;
}

export function supportPath(slug, langKey) {
  if (SIX_LANG_POLICY_SLUGS.includes(slug)) {
    const seg = LANG_MAP[langKey]?.pathSeg;
    return seg ? `/${slug}/${seg}/support/` : `/${slug}/support/`;
  }
  return langKey === "ko" ? `/${slug}/ko/support/` : `/${slug}/support/`;
}

export function termsPath(slug, langKey) {
  return langKey === "ko" ? `/${slug}/ko/terms/` : `/${slug}/terms/`;
}

export function renderHreflangTags(baseSlug) {
  const lines = LANGS.map(
    (l) => `  <link rel="alternate" hreflang="${l.hreflang}" href="${fullUrl(baseSlug, l.key)}" />`
  );
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${fullUrl(baseSlug, "en")}" />`);
  return lines.join("\n");
}

export function renderOgLocales(langKey) {
  const cur = LANG_MAP[langKey];
  const lines = [`  <meta property="og:locale" content="${cur.ogLocale}" />`];
  for (const l of LANGS) {
    if (l.key !== langKey) {
      lines.push(`  <meta property="og:locale:alternate" content="${l.ogLocale}" />`);
    }
  }
  return lines.join("\n");
}

export const UI_COMMON = {
  en: {
    skip: "Skip to content",
    langAria: "Language switcher",
    langLabel: "Language",
    studioHub: "Studio Hub",
    privacy: "Privacy",
    privacyPolicy: "Privacy Policy",
    terms: "Terms",
    support: "Support",
    supportFaq: "Support & FAQ",
    contact: "Support",
    allRights: "© 2026 DevLuce Studio. All rights reserved.",
  },
  ko: {
    skip: "본문으로 건너뛰기",
    langAria: "언어 전환",
    langLabel: "언어",
    studioHub: "스튜디오 허브",
    privacy: "개인정보처리방침",
    privacyPolicy: "개인정보처리방침",
    terms: "이용약관",
    support: "고객지원",
    supportFaq: "고객지원 & FAQ",
    contact: "문의",
    allRights: "© 2026 DevLuce Studio. All rights reserved.",
  },
  ja: {
    skip: "本文へスキップ",
    langAria: "言語切替",
    langLabel: "言語",
    studioHub: "スタジオハブ",
    privacy: "プライバシー",
    privacyPolicy: "プライバシーポリシー",
    terms: "利用規約",
    support: "サポート",
    supportFaq: "サポート・FAQ",
    contact: "お問い合わせ",
    allRights: "© 2026 DevLuce Studio. All rights reserved.",
  },
  es: {
    skip: "Saltar al contenido",
    langAria: "Selector de idioma",
    langLabel: "Idioma",
    studioHub: "Estudio",
    privacy: "Privacidad",
    privacyPolicy: "Política de privacidad",
    terms: "Términos",
    support: "Soporte",
    supportFaq: "Soporte y FAQ",
    contact: "Soporte",
    allRights: "© 2026 DevLuce Studio. Todos los derechos reservados.",
  },
  de: {
    skip: "Zum Inhalt springen",
    langAria: "Sprachauswahl",
    langLabel: "Sprache",
    studioHub: "Studio-Hub",
    privacy: "Datenschutz",
    privacyPolicy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    support: "Support",
    supportFaq: "Support & FAQ",
    contact: "Kontakt",
    allRights: "© 2026 DevLuce Studio. Alle Rechte vorbehalten.",
  },
  "zh-hant": {
    skip: "跳至主要內容",
    langAria: "切換語言",
    langLabel: "語言",
    studioHub: "工作室首頁",
    privacy: "隱私權",
    privacyPolicy: "隱私權政策",
    terms: "使用條款",
    support: "支援",
    supportFaq: "支援與常見問題",
    contact: "聯絡支援",
    allRights: "© 2026 DevLuce Studio. 保留所有權利。",
  },
};

export function playStoreUrlWithAttr(baseUrl, appSlug, slot) {
  const ref = `utm_source%3Ddevluce_web%26utm_medium%3D${encodeURIComponent(slot)}%26utm_campaign%3D${encodeURIComponent(appSlug)}`;
  return `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}referrer=${ref}`;
}

export function appStoreUrlWithAttr(baseUrl, appSlug, slot) {
  return `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}ct=web_${encodeURIComponent(appSlug)}_${encodeURIComponent(slot)}&mt=8`;
}

export function renderStudioLangScript() {
  return `  <script src="/studio-lang.js"></script>`;
}

export function renderStudioAnalyticsScript() {
  return `  <script src="/studio-analytics.js" defer></script>`;
}

export function renderStudioSharedCss() {
  return `  <link rel="stylesheet" href="/studio-shared.css" />`;
}

export function renderBrandMarkSvg(size = 24, className = "v3-brand__svg") {
  return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path fill="currentColor" d="M 10 8 H 30 A 24 24 0 0 1 51.4 21.1 L 35.8 28.7 L 22 18.6 V 45.4 L 35.8 35.3 L 51.4 42.9 A 24 24 0 0 1 30 56 H 10 Z"/><polygon fill="currentColor" points="45.2,32 56,26.8 56,37.2"/></svg>`;
}

/** Studio brand icons by default; apps listed in APP_FAVICON_SLUGS use their own icon. */
export function renderStudioFaviconLinks(slug = "") {
  if (APP_FAVICON_SLUGS.includes(slug)) {
    return [
      `  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/${slug}-192.png" />`,
      `  <link rel="apple-touch-icon" sizes="512x512" href="/assets/icons/${slug}.png" />`,
    ].join("\n");
  }
  return [
    `  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />`,
    `  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
    `  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`,
  ].join("\n");
}

export function renderFooterLangBar(baseSlug, currentLang, options = {}) {
  const { koOnly = false, section = "" } = options;
  const ui = UI_COMMON[currentLang] || UI_COMMON.en;
  const list = koOnly ? LANGS.filter((l) => l.key === "en" || l.key === "ko") : LANGS;
  const items = list.map((l) => {
    const href = section
      ? koOnly
        ? l.key === "ko"
          ? `/${baseSlug}/ko/${section}/`
          : `/${baseSlug}/${section}/`
        : l.pathSeg
          ? `/${baseSlug}/${l.pathSeg}/${section}/`
          : `/${baseSlug}/${section}/`
      : pagePath(baseSlug, l.key);
    if (l.key === currentLang) {
      return `          <span class="is-active" aria-current="page" data-lang-current="${l.key}">${l.nativeName}</span>`;
    }
    return `          <a href="${href}" hreflang="${l.hreflang}" lang="${l.htmlLang}" data-lang-choice="${l.key}">${l.nativeName}</a>`;
  });
  return [
    `      <div class="site-footer__lang" data-lang-switcher>`,
    `        <span class="site-footer__lang-label">`,
    `          <svg class="site-footer__lang-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    `          <span>${escHtml(ui.langLabel)}</span>`,
    `        </span>`,
    `        <nav class="lang-switch lang-switch--footer" aria-label="${escHtml(ui.langAria)}">`,
    items.join("\n"),
    `        </nav>`,
    `      </div>`,
  ].join("\n");
}

export function renderLangSwitch(baseSlug, currentLang) {
  return renderFooterLangBar(baseSlug, currentLang);
}

export function renderFooterLangLinks() {
  return "";
}

export function pretendardLink(langKey) {
  if (langKey === "ko") {
    return `  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />\n`;
  }
  return "";
}
