export const SITE_ORIGIN = "https://devluce-studio.web.app";
export const TODAY = "2026-12-07";

export const APP_SLUGS = [
  "swipeclean",
  "crowngrid",
  "zeroslip",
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
];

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

export function privacyPath(slug, langKey) {
  return langKey === "ko" ? `/${slug}/ko/privacy/` : `/${slug}/privacy/`;
}

export function supportPath(slug, langKey) {
  return langKey === "ko" ? `/${slug}/ko/support/` : `/${slug}/support/`;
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
    studioHub: "Studio Hub",
    privacy: "Privacy",
    privacyPolicy: "Privacy Policy",
    support: "Support",
    supportFaq: "Support & FAQ",
    contact: "Support",
    allRights: "© 2026 DevLuce Studio. All rights reserved.",
  },
  ko: {
    skip: "본문으로 건너뛰기",
    langAria: "언어 전환",
    studioHub: "스튜디오 허브",
    privacy: "개인정보처리방침",
    privacyPolicy: "개인정보처리방침",
    support: "고객지원",
    supportFaq: "고객지원 & FAQ",
    contact: "문의",
    allRights: "© 2026 DevLuce Studio. All rights reserved.",
  },
  ja: {
    skip: "本文へスキップ",
    langAria: "言語切替",
    studioHub: "スタジオハブ",
    privacy: "プライバシー",
    privacyPolicy: "プライバシーポリシー",
    support: "サポート",
    supportFaq: "サポート・FAQ",
    contact: "お問い合わせ",
    allRights: "© 2026 DevLuce Studio. All rights reserved.",
  },
  es: {
    skip: "Saltar al contenido",
    langAria: "Selector de idioma",
    studioHub: "Estudio",
    privacy: "Privacidad",
    privacyPolicy: "Política de privacidad",
    support: "Soporte",
    supportFaq: "Soporte y FAQ",
    contact: "Soporte",
    allRights: "© 2026 DevLuce Studio. Todos los derechos reservados.",
  },
  de: {
    skip: "Zum Inhalt springen",
    langAria: "Sprachauswahl",
    studioHub: "Studio-Hub",
    privacy: "Datenschutz",
    privacyPolicy: "Datenschutzerklärung",
    support: "Support",
    supportFaq: "Support & FAQ",
    contact: "Kontakt",
    allRights: "© 2026 DevLuce Studio. Alle Rechte vorbehalten.",
  },
  "zh-hant": {
    skip: "跳至主要內容",
    langAria: "切換語言",
    studioHub: "工作室首頁",
    privacy: "隱私權",
    privacyPolicy: "隱私權政策",
    support: "支援",
    supportFaq: "支援與常見問題",
    contact: "聯絡支援",
    allRights: "© 2026 DevLuce Studio. 保留所有權利。",
  },
};

export function renderLangSwitch(baseSlug, currentLang) {
  const aria = UI_COMMON[currentLang].langAria;
  const items = LANGS.map((l) => {
    if (l.key === currentLang) {
      return `          <span class="is-active" aria-current="page">${l.label}</span>`;
    }
    return `          <a href="${pagePath(baseSlug, l.key)}" hreflang="${l.hreflang}" lang="${l.htmlLang}">${l.label}</a>`;
  });
  return `        <div class="lang-switch" aria-label="${escHtml(aria)}">\n${items.join("\n")}\n        </div>`;
}

export function renderFooterLangLinks(baseSlug, currentLang) {
  return LANGS.filter((l) => l.key !== currentLang)
    .map((l) => `<a href="${pagePath(baseSlug, l.key)}" hreflang="${l.hreflang}" lang="${l.htmlLang}">${l.nativeName}</a>`)
    .join("\n          ");
}

export function pretendardLink(langKey) {
  if (langKey === "ko") {
    return `  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />\n`;
  }
  return "";
}
