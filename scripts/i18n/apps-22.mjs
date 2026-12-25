import {
  SITE_ORIGIN,
  ALL_IN_LANGUAGE,
  LANGS,
  LANG_MAP,
  UI_COMMON,
  escHtml,
  pagePath,
  fullUrl,
  hubPath,
  privacyPath,
  supportPath,
  renderHreflangTags,
  renderOgLocales,
  renderFooterLangBar,
  renderBrandMarkSvg,
  renderStudioFaviconLinks,
  renderStudioLangScript,
  renderStudioSharedCss,
} from "./common.mjs";

/* ============================================================
 * 28. RANKRAIL (App #31 — Sculpted Ceramic & Vermilion / Apple HIG v9)
 * Standalone 6-language landing (6) + EN/KO Privacy & Support (4)
 * + 3 Interactive Web Tools × 6 languages (18) = 28 pages.
 * Compliance: devluce.studio@gmail.com only, zero devluce.github.io,
 *   zero /vs/, zero FAQPage, zero price/promo/Pro/subscription words,
 *   zero 3P competitor trademarks, plain v3 UX copy across all 6 locales.
 * ============================================================ */

const SUPPORT_EMAIL = "devluce.studio@gmail.com";
const OG_IMAGE = `${SITE_ORIGIN}/rankrail/og/web-og-1200x630.png`;
const RANKRAIL_API_BASE = "https://rankrail-api.aevobrain.workers.dev";
const EFFECTIVE_DATE_EN = "December 26, 2026";
const EFFECTIVE_DATE_KO = "2026년 12월 26일";

export const RANKRAIL_TOOLS = ["charts", "localizations", "metadata-linter"];

const SHORT_LANG_LABELS = {
  en: "EN",
  ko: "KO",
  ja: "JA",
  es: "ES",
  de: "DE",
  "zh-hant": "繁",
};

export function rankrailToolPath(toolId, langKey) {
  const seg = LANG_MAP[langKey]?.pathSeg;
  return seg ? `/rankrail/${seg}/tools/${toolId}/` : `/rankrail/tools/${toolId}/`;
}

function renderToolHreflangTags(toolId) {
  const lines = LANGS.map(
    (l) => `  <link rel="alternate" hreflang="${l.hreflang}" href="${SITE_ORIGIN}${rankrailToolPath(toolId, l.key)}" />`
  );
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${rankrailToolPath(toolId, "en")}" />`);
  return lines.join("\n");
}

function renderPolicyHreflangTags(section) {
  return [
    `  <link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/rankrail/${section}/" />`,
    `  <link rel="alternate" hreflang="ko" href="${SITE_ORIGIN}/rankrail/ko/${section}/" />`,
    `  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/rankrail/${section}/" />`,
  ].join("\n");
}

function renderToolFooterLangBar(toolId, currentLang) {
  const ui = UI_COMMON[currentLang] || UI_COMMON.en;
  const items = LANGS.map((l) => {
    const href = rankrailToolPath(toolId, l.key);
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

function renderHeaderLangNav(langKey, activeCtx, policySection) {
  const U = UI_COMMON[langKey] || UI_COMMON.en;
  const targetLangs = activeCtx === "policy" ? LANGS.filter((l) => l.key === "en" || l.key === "ko") : LANGS;
  const links = targetLangs.map((l) => {
    let href = pagePath("rankrail", l.key);
    if (activeCtx === "policy" && policySection) {
      href = l.key === "ko" ? `/rankrail/ko/${policySection}/` : `/rankrail/${policySection}/`;
    } else if (RANKRAIL_TOOLS.includes(activeCtx)) {
      href = rankrailToolPath(activeCtx, l.key);
    }
    const shortLbl = SHORT_LANG_LABELS[l.key] || l.label;
    if (l.key === langKey) {
      return `          <span class="rr-lang-nav__item" aria-current="page">${escHtml(shortLbl)}</span>`;
    }
    return `          <a class="rr-lang-nav__item" href="${href}" hreflang="${l.hreflang}" lang="${l.htmlLang}" data-lang-choice="${l.key}">${escHtml(shortLbl)}</a>`;
  });
  return `        <div class="rr-lang-nav" data-lang-switcher aria-label="${escHtml(U.langAria)}">
${links.join("\n")}
        </div>`;
}

const TOOL_ICONS = {
  charts: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  localizations: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  "metadata-linter": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
};

const LANDING_DATA = {
  en: {
    title: "Rankrail — App Store, Google Play & Product Hunt Ranks",
    desc: "Track your apps across App Store, Google Play, and Product Hunt in a calm Apple app, three browser tools, and an MCP server.",
    h1: "Track your app ranks without the noise.",
    sub: "Check App Store, Google Play, and Product Hunt in one calm Apple workspace. Three tabs—Apps, Charts, Settings—plus a clear Keyword Table, Text Check, and browser tools ready right now.",
    ctaPrimary: "Open Browser Tools",
    ctaSecondary: "MCP Setup",
    releaseText: "iOS 17+, iPadOS 17+, and macOS 14+ native apps are currently in TestFlight and release preparation. All three browser tools are live right now without signing in.",
    navShowcase: "App",
    navTools: "Web Tools",
    navMcp: "MCP",
    navSupport: "Support",
    themeDark: "Dark",
    themeLight: "Light",
    macAlt: "Rankrail macOS 3-column workspace showing Apps list and Keywords table",
    heroPhoneAlt: "Rankrail iOS Keywords table with Popularity and Difficulty columns",
    secShowcaseTitle: "Three tabs on iPhone, three columns on Mac",
    secShowcaseSub: "Everything you need for a daily rank check—Apps, Charts, and Settings—kept clear and fast without clutter.",
    showcaseCards: [
      {
        pill: "Apps & Ranks",
        title: "Daily ranks by country",
        body: "See your tracked apps, daily movement, and country-by-country trend charts at a glance. No store console login required.",
        img: "/rankrail/assets/screens/detail-ranks-ko.webp",
        alt: "Rankrail Ranks detail screen showing country breakdown and trend chart",
      },
      {
        pill: "Keywords & Text Check",
        title: "Popularity, Difficulty, and Text Check",
        body: "Sort keywords by Rank, Popularity, or Easiest. Open the Keyword Map or send words straight into the 100-character Text Check.",
        img: "/rankrail/assets/screens/detail-keywords-en.webp",
        alt: "Rankrail Keywords table screen showing Rank, Popularity, and Difficulty bars",
      },
      {
        pill: "Charts & Reviews",
        title: "3-channel charts and on-device reviews",
        body: "Browse App Store, Google Play, and Product Hunt launches side by side, and translate global user reviews locally on device.",
        img: "/rankrail/assets/screens/charts-ph-en.webp",
        alt: "Rankrail Charts screen showing daily Product Hunt launches",
      },
    ],
    secToolsTitle: "Three browser tools ready right now",
    secToolsSub: "Explore live charts, check 39-country App Store search indexing, and check store text limits straight from your browser.",
    launchTool: "Open Tool",
    mcpHeading: "Connect Rankrail to your AI assistant",
    mcpBody: "Paste one setup snippet on macOS to query charts, keyword Popularity and Difficulty, rank history, global reviews, Product Hunt launches, and store text checks via stdio MCP.",
    mcpCopy: "Copy Setup",
    mcpCopied: "Copied",
    secPrivTitle: "Privacy & Support",
    privacySummary: "Rankrail requires no account and includes zero tracking frameworks. Your apps and keywords stay locally on device; optional push alerts use only an anonymous device ID and push token strictly to deliver alerts.",
    supportSummary: "Questions about tracking apps, push alerts, macOS MCP setup, or backup files? Email DevLuce Studio at devluce.studio@gmail.com.",
    geo: "Rankrail is a native iOS, iPadOS, and macOS app rank and keyword tracker paired with three browser tools and a stdio MCP server (rankrail-mcp). It brings together App Store charts across 175 countries, Google Play Top 50 rankings, and daily Product Hunt launches with local backup and on-device review translation.",
    footerTagline: "App Store, Google Play, and Product Hunt rank tracker with browser ASO tools.",
  },
  ko: {
    title: "Rankrail — App Store, Google Play, Product Hunt 순위 앱",
    desc: "내 앱 순위, 3채널 차트, 키워드 표와 문구 검사까지. iOS, iPadOS, macOS 네이티브 앱과 바로 쓰는 웹 도구 3종을 만나 보세요.",
    h1: "내 앱의 스토어 순위를 매일 차분하게 확인해요.",
    sub: "App Store, Google Play, Product Hunt를 앱, 차트, 설정 3개 탭으로 정리했어요. 키워드 표, 문구 검사, 다국가 리뷰 번역과 브라우저 웹 도구 3종을 로그인 없이 바로 쓸 수 있어요.",
    ctaPrimary: "웹 도구 바로 열기",
    ctaSecondary: "MCP 설정",
    releaseText: "iOS 17+, iPadOS 17+, macOS 14+ 네이티브 앱은 TestFlight 테스트와 출시 준비 중이에요. 브라우저 웹 도구 3종은 로그인 없이 지금 바로 쓸 수 있어요.",
    navShowcase: "앱 화면",
    navTools: "웹 도구",
    navMcp: "MCP",
    navSupport: "고객지원",
    themeDark: "다크",
    themeLight: "라이트",
    macAlt: "Rankrail macOS 3단 화면 — 내 앱 목록과 키워드 표",
    heroPhoneAlt: "Rankrail iOS 내 앱 목록 화면",
    secShowcaseTitle: "iPhone은 3개 탭, Mac은 3단 구성",
    secShowcaseSub: "복잡한 용어와 꾸밈을 덜어내고 앱, 차트, 설정에 꼭 필요한 정보만 담았어요.",
    showcaseCards: [
      {
        pill: "앱 & 순위",
        title: "국가별 순위와 추이 그래프",
        body: "내 앱을 등록해 두면 매일의 순위 변화와 국가별 차트 현황을 한눈에 볼 수 있어요. 스토어 계정 로그인은 필요 없어요.",
        img: "/rankrail/assets/screens/detail-ranks-ko.webp",
        alt: "Rankrail 순위 상세 화면 — 국가별 순위와 추이 그래프",
      },
      {
        pill: "키워드 표 & 문구 검사",
        title: "인기, 난이도 비교부터 문구 검사까지",
        body: "키워드를 순위순, 인기순, 쉬운순으로 정렬하고 키워드 지도에서 골라 바로 문구 검사에 담을 수 있어요.",
        img: "/rankrail/assets/screens/detail-keywords-ko.webp",
        alt: "Rankrail 키워드 표 화면 — 순위, 인기, 난이도 막대",
      },
      {
        pill: "차트 & 리뷰",
        title: "3채널 차트와 기기 내 리뷰 번역",
        body: "App Store, Google Play, Product Hunt 차트를 나란히 둘러보고 해외 리뷰도 기기 안에서 바로 번역해 읽어요.",
        img: "/rankrail/assets/screens/charts-ph-en.webp",
        alt: "Rankrail 차트 화면 — Product Hunt 오늘의 런치 목록",
      },
    ],
    secToolsTitle: "지금 바로 쓰는 브라우저 웹 도구 3종",
    secToolsSub: "앱 설치나 로그인 없이도 3채널 차트, 39개국 교차 색인, 스토어 문구 검사를 브라우저에서 바로 실행할 수 있어요.",
    launchTool: "도구 열기",
    mcpHeading: "AI 어시스턴트와 MCP로 연결해요",
    mcpBody: "macOS에서 설정을 한 번만 복사해 붙여 넣으면 Claude Desktop, Cursor, Antigravity에서 차트, 키워드 인기와 난이도, 순위 기록, 리뷰, 문구 검사를 바로 불러올 수 있어요.",
    mcpCopy: "설정 복사",
    mcpCopied: "복사했어요",
    secPrivTitle: "개인정보와 고객지원",
    privacySummary: "Rankrail은 계정 가입과 사용자 추적 없이 동작해요. 앱 목록과 키워드는 기기 안에 저장되고, 푸시 알림을 켠 경우에만 알림 전달을 위해 익명 기기 ID와 토큰을 사용해요.",
    supportSummary: "앱 추적, 순위 알림, macOS MCP 연결이나 백업 복원이 궁금하다면 devluce.studio@gmail.com으로 편하게 보내 주세요.",
    geo: "Rankrail은 App Store(175개국), Google Play(Top 50), Product Hunt 일간 런치 순위를 함께 확인하는 iOS, iPadOS, macOS 네이티브 앱과 브라우저 웹 도구 3종, 그리고 stdio MCP 서버(rankrail-mcp)로 이루어져 있어요.",
    footerTagline: "App Store, Google Play, Product Hunt 순위 추적 앱과 브라우저 웹 도구.",
  },
  ja: {
    title: "Rankrail — App Store・Google Play・Product Hunt 順位アプリ",
    desc: "アプリ順位、3チャネルチャート、キーワード表、文言チェックをシンプルなAppleアプリと3種のブラウザツール、MCPで。",
    h1: "アプリの順位を、毎日シンプルに記録する。",
    sub: "App Store、Google Play、Product Huntを「アプリ・チャート・設定」の3タブに整理。キーワード表や文言チェック、ブラウザツール3種もログイン不要ですぐ使えます。",
    ctaPrimary: "ウェブツールを開く",
    ctaSecondary: "MCP設定",
    releaseText: "iOS 17+・iPadOS 17+・macOS 14+ ネイティブアプリはTestFlightおよびリリース準備中です。3種のブラウザツールはログイン不要で今すぐ利用できます。",
    navShowcase: "アプリ",
    navTools: "ウェブツール",
    navMcp: "MCP",
    navSupport: "サポート",
    themeDark: "ダーク",
    themeLight: "ライト",
    macAlt: "Rankrail macOS 3カラム画面 — アプリ一覧とキーワード表",
    heroPhoneAlt: "Rankrail iOS キーワード表 — 人気と難易度バー",
    secShowcaseTitle: "iPhoneは3タブ、Macは3カラムで迷わない",
    secShowcaseSub: "毎日の順位確認に必要な「アプリ」「チャート」「設定」だけをすっきりと収めました。",
    showcaseCards: [
      {
        pill: "アプリ・順位",
        title: "国ごとの順位と推移グラフ",
        body: "登録したアプリの順位変動と国別チャートをひと目で確認。ストアアカウントのログインは不要です。",
        img: "/rankrail/assets/screens/detail-ranks-ko.webp",
        alt: "Rankrail 順位詳細画面",
      },
      {
        pill: "キーワード表・文言チェック",
        title: "人気と難易度を比べ、そのまま文言チェックへ",
        body: "順位・人気・簡単な順で並べ替え、キーワードマップや100文字の文言チェックへすぐ送れます。",
        img: "/rankrail/assets/screens/detail-keywords-en.webp",
        alt: "Rankrail キーワード表画面",
      },
      {
        pill: "チャート・レビュー",
        title: "3チャネルのチャートと端末内レビュー翻訳",
        body: "App Store、Google Play、Product Huntを並べて確認し、海外レビューも端末内で翻訳できます。",
        img: "/rankrail/assets/screens/charts-ph-en.webp",
        alt: "Rankrail チャート画面",
      },
    ],
    secToolsTitle: "今すぐ使える3種のブラウザツール",
    secToolsSub: "3チャネルチャート、39か国交差インデックス表、両ストア対応の文言チェックをブラウザから直接実行できます。",
    launchTool: "ツールを開く",
    mcpHeading: "AIアシスタントにMCPで接続",
    mcpBody: "macOSで設定をコピーするだけで、チャート、キーワードの人気と難易度、順位履歴、レビュー、文言チェックをAIから直接呼び出せます。",
    mcpCopy: "設定をコピー",
    mcpCopied: "コピー完了",
    secPrivTitle: "プライバシーとサポート",
    privacySummary: "Rankrailはアカウント不要・トラッキングSDK不使用です。登録アプリとキーワードは端末内に保存され、通知をオンにした場合のみ通知配信用の匿名トークンを扱います。",
    supportSummary: "通知設定、macOS MCP連携、バックアップ復元についてのご質問は devluce.studio@gmail.com までご連絡ください。",
    geo: "RankrailはApp Store（175か国）、Google Play（Top 50）、Product Huntの日次ローンチをまとめて確認できるiOS・iPadOS・macOSアプリ、3種のブラウザツール、stdio MCPサーバー（rankrail-mcp）です。",
    footerTagline: "App Store・Google Play・Product Hunt 順位トラッカーとウェブツール。",
  },
  es: {
    title: "Rankrail — Posiciones en App Store, Play y Product Hunt",
    desc: "Sigue tus apps en App Store, Google Play y Product Hunt con una app nativa de Apple, 3 herramientas web y servidor MCP.",
    h1: "Sigue el puesto de tus apps sin ruido.",
    sub: "Consulta App Store, Google Play y Product Hunt en un espacio claro de tres pestañas: Apps, Listas y Ajustes. Incluye tabla de palabras clave, revisión de textos y 3 herramientas web.",
    ctaPrimary: "Abrir herramientas web",
    ctaSecondary: "Configurar MCP",
    releaseText: "Las apps nativas para iOS 17+, iPadOS 17+ y macOS 14+ están en preparación y TestFlight. Las 3 herramientas web ya funcionan sin cuenta.",
    navShowcase: "App",
    navTools: "Herramientas",
    navMcp: "MCP",
    navSupport: "Soporte",
    themeDark: "Oscuro",
    themeLight: "Claro",
    macAlt: "Rankrail en macOS con diseño de 3 columnas y tabla de palabras clave",
    heroPhoneAlt: "Tabla de palabras clave de Rankrail en iOS con Demanda y Dificultad",
    secShowcaseTitle: "Tres pestañas en iPhone, tres columnas en Mac",
    secShowcaseSub: "Solo lo esencial para tu revisión diaria: Apps, Listas y Ajustes, rápidos y legibles.",
    showcaseCards: [
      {
        pill: "Apps y Puestos",
        title: "Posiciones diarias por país",
        body: "Consulta tus apps, cambios diarios y evolución por país sin ingresar contraseñas de consola.",
        img: "/rankrail/assets/screens/detail-ranks-ko.webp",
        alt: "Pantalla de puestos por país en Rankrail",
      },
      {
        pill: "Palabras y Textos",
        title: "Demanda, Dificultad y Revisión de textos",
        body: "Ordena por Puesto, Demanda o Más fáciles, abre el Mapa de palabras y revisa el límite de 100 caracteres.",
        img: "/rankrail/assets/screens/detail-keywords-en.webp",
        alt: "Tabla de palabras clave de Rankrail",
      },
      {
        pill: "Listas y Reseñas",
        title: "Listas en 3 canales y reseñas en el dispositivo",
        body: "Explora App Store, Google Play y Product Hunt juntos, y traduce reseñas globales localmente.",
        img: "/rankrail/assets/screens/charts-ph-en.webp",
        alt: "Pantalla de listas de Product Hunt en Rankrail",
      },
    ],
    secToolsTitle: "Tres herramientas web listas ahora",
    secToolsSub: "Explora listas en vivo, comprueba la matriz de 39 países de App Store y revisa límites de texto desde el navegador.",
    launchTool: "Abrir herramienta",
    mcpHeading: "Conecta Rankrail con tu asistente de IA",
    mcpBody: "Copia la configuración en macOS para consultar listas, Demanda y Dificultad de palabras clave, historial, reseñas y revisión de textos vía MCP.",
    mcpCopy: "Copiar ajuste",
    mcpCopied: "Copiado",
    secPrivTitle: "Privacidad y soporte",
    privacySummary: "Rankrail no pide cuenta ni incluye rastreo. Tus apps y palabras se guardan en tu dispositivo; las alertas opcionales usan solo un identificador anónimo para entregar avisos.",
    supportSummary: "¿Necesitas ayuda con alertas, MCP en macOS o copias de seguridad? Escribe a devluce.studio@gmail.com.",
    geo: "Rankrail reúne una app nativa para iOS, iPadOS y macOS, tres herramientas web y un servidor MCP stdio (rankrail-mcp) para seguir App Store (175 países), Google Play Top 50 y Product Hunt.",
    footerTagline: "Seguimiento de puestos en App Store, Google Play y Product Hunt.",
  },
  de: {
    title: "Rankrail — App Store, Google Play & Product Hunt Ränge",
    desc: "Verfolge App-Store-, Google-Play- und Product-Hunt-Ränge in einer klaren Apple-App, drei Browser-Tools und MCP-Server.",
    h1: "App-Rankings im Blick, ganz ohne Ballast.",
    sub: "Verfolge App Store, Google Play und Product Hunt in drei klaren Tabs: Apps, Charts und Einstellungen. Mit Keyword-Tabelle, Textprüfung und drei sofort nutzbaren Browser-Tools.",
    ctaPrimary: "Web-Tools öffnen",
    ctaSecondary: "MCP-Setup",
    releaseText: "Die nativen Apps für iOS 17+, iPadOS 17+ und macOS 14+ befinden sich in TestFlight und Veröffentlichungsvorbereitung. Alle 3 Web-Tools laufen sofort ohne Konto.",
    navShowcase: "App",
    navTools: "Web-Tools",
    navMcp: "MCP",
    navSupport: "Support",
    themeDark: "Dunkel",
    themeLight: "Hell",
    macAlt: "Rankrail macOS 3-Spalten-Ansicht mit Apps und Keyword-Tabelle",
    heroPhoneAlt: "Rankrail iOS Keyword-Tabelle mit Nachfrage und Konkurrenz",
    secShowcaseTitle: "Drei Tabs auf dem iPhone, drei Spalten am Mac",
    secShowcaseSub: "Alles für den täglichen Überblick – Apps, Charts und Einstellungen – klar gegliedert ohne Überladung.",
    showcaseCards: [
      {
        pill: "Apps & Ränge",
        title: "Tägliche Platzierungen nach Land",
        body: "Sieh deine Apps, Bewegungen und Länderverläufe auf einen Blick – ganz ohne Store-Anmeldung.",
        img: "/rankrail/assets/screens/detail-ranks-ko.webp",
        alt: "Rankrail Detailansicht für Länderränge",
      },
      {
        pill: "Keywords & Textprüfung",
        title: "Nachfrage, Konkurrenz und Textprüfung",
        body: "Sortiere nach Platz, Nachfrage oder Am leichtesten, öffne die Keyword-Karte und prüfe 100-Zeichen-Limits.",
        img: "/rankrail/assets/screens/detail-keywords-en.webp",
        alt: "Rankrail Keyword-Tabelle mit Balken für Nachfrage und Konkurrenz",
      },
      {
        pill: "Charts & Bewertungen",
        title: "3-Kanal-Charts und lokale Übersetzung",
        body: "Durchsuche App Store, Google Play und Product Hunt nebeneinander und übersetze Bewertungen lokal auf dem Gerät.",
        img: "/rankrail/assets/screens/charts-ph-en.webp",
        alt: "Rankrail Charts-Ansicht für Product Hunt",
      },
    ],
    secToolsTitle: "Drei Browser-Tools sofort nutzbar",
    secToolsSub: "Nutze Live-Charts, die 39-Länder-Cross-Indexing-Matrix und die Dual-Store-Textprüfung direkt im Browser.",
    launchTool: "Tool öffnen",
    mcpHeading: "Rankrail mit KI-Assistenten verbinden",
    mcpBody: "Kopiere die Konfiguration unter macOS, um Charts, Keyword-Nachfrage und Konkurrenz, Verlauf, Bewertungen und Textprüfung direkt per MCP abzufragen.",
    mcpCopy: "Setup kopieren",
    mcpCopied: "Kopiert",
    secPrivTitle: "Datenschutz & Support",
    privacySummary: "Rankrail benötigt kein Konto und verzichtet auf Tracking-SDKs. Deine Apps und Keywords bleiben lokal auf dem Gerät; optionale Push-Alarme nutzen nur eine anonyme Geräte-ID.",
    supportSummary: "Fragen zu Push-Alarmen, macOS-MCP oder Backups beantworten wir unter devluce.studio@gmail.com.",
    geo: "Rankrail kombiniert eine native Apple-App für iOS, iPadOS und macOS, drei Browser-Tools und den stdio-MCP-Server rankrail-mcp für App Store (175 Länder), Google Play Top 50 und Product Hunt.",
    footerTagline: "App Store, Google Play & Product Hunt Rank-Tracker und ASO-Web-Tools.",
  },
  "zh-hant": {
    title: "Rankrail — App Store、Google Play 與 Product Hunt 排名",
    desc: "以簡潔的 Apple 原生應用、三款線上工具與 MCP 伺服器追蹤 App Store、Google Play 與 Product Hunt 排名與關鍵字。",
    h1: "每天安靜掌握你的 App 商店排名。",
    sub: "將 App Store、Google Play 與 Product Hunt 整理為 App、榜單、設定三個分頁。內建關鍵字表、文案檢查，以及免登入即可使用的三款線上工具。",
    ctaPrimary: "開啟線上工具",
    ctaSecondary: "MCP 設定",
    releaseText: "iOS 17+、iPadOS 17+ 與 macOS 14+ 原生應用正進行 TestFlight 測試與上架準備。三款瀏覽器工具無須登入，現在就能使用。",
    navShowcase: "應用畫面",
    navTools: "線上工具",
    navMcp: "MCP",
    navSupport: "支援",
    themeDark: "深色",
    themeLight: "淺色",
    macAlt: "Rankrail macOS 三欄介面與關鍵字表",
    heroPhoneAlt: "Rankrail iOS 關鍵字表 — 人氣與難度長條",
    secShowcaseTitle: "iPhone 三個分頁，Mac 三欄版面",
    secShowcaseSub: "去掉干擾，只保留每天查排名真正需要的 App、榜單與設定。",
    showcaseCards: [
      {
        pill: "App 與排名",
        title: "各國每日排名與走勢",
        body: "一眼掌握追蹤中的 App、每日變化與各國榜單走勢，不需要輸入商店帳號密碼。",
        img: "/rankrail/assets/screens/detail-ranks-ko.webp",
        alt: "Rankrail 各國排名詳情畫面",
      },
      {
        pill: "關鍵字表與文案檢查",
        title: "比較人氣與難度，直接檢查文案",
        body: "依排名、人氣或最容易排序，開啟關鍵字地圖並將字詞送進 100 字元文案檢查。",
        img: "/rankrail/assets/screens/detail-keywords-en.webp",
        alt: "Rankrail 關鍵字表畫面",
      },
      {
        pill: "榜單與評論",
        title: "三通道榜單與裝置端評論翻譯",
        body: "並排瀏覽 App Store、Google Play 與 Product Hunt 榜單，並在裝置本機翻譯各國評論。",
        img: "/rankrail/assets/screens/charts-ph-en.webp",
        alt: "Rankrail Product Hunt 每日榜單畫面",
      },
    ],
    secToolsTitle: "現在就能使用的三款線上工具",
    secToolsSub: "直接在瀏覽器查看三通道即時榜單、App Store 39 國跨區索引與雙商店文案字數檢查。",
    launchTool: "開啟工具",
    mcpHeading: "透過 MCP 連接你的 AI 助理",
    mcpBody: "在 macOS 複製設定即可讓 Claude Desktop、Cursor 或 Antigravity 查詢榜單、關鍵字人氣與難度、歷史排名、多國評論與文案檢查。",
    mcpCopy: "複製設定",
    mcpCopied: "已複製",
    secPrivTitle: "隱私與技術支援",
    privacySummary: "Rankrail 免帳號且不含任何追蹤 SDK。清單與關鍵字均保存在本機，僅在主動開啟通知時使用匿名裝置識別碼傳送提醒。",
    supportSummary: "關於排名通知、macOS MCP 設定或備份還原問題，歡迎來信 devluce.studio@gmail.com。",
    geo: "Rankrail 結合 iOS、iPadOS、macOS 原生應用、三款瀏覽器工具與 stdio MCP 伺服器（rankrail-mcp），同步追蹤 App Store（175 國）、Google Play 前 50 名與 Product Hunt 每日榜單。",
    footerTagline: "App Store、Google Play 與 Product Hunt 排名追蹤與線上工具。",
  },
};

const TOOL_META = {
  charts: {
    badge: "Live RSS + API",
    appName: "Rankrail 3-Channel Chart Explorer",
    shortLabel: {
      en: "3-Channel Charts",
      ko: "3채널 차트",
      ja: "3チャネルチャート",
      es: "Listas 3 Canales",
      de: "3-Kanal-Charts",
      "zh-hant": "三通道榜單",
    },
    locales: {
      en: {
        seoTitle: "3-Channel App Store, Play & PH Charts | Rankrail",
        metaDesc: "Inspect live App Store charts across major markets, Google Play Top 50 rankings, and daily Product Hunt leaderboards from one browser view.",
        uiTitle: "3-Channel Chart Explorer",
        uiDesc: "Browse live App Store charts, Google Play Top 50 rankings, and daily Product Hunt launches with country filters, search, and custom API support.",
      },
      ko: {
        seoTitle: "3채널 글로벌 차트 탐색기 | Rankrail",
        metaDesc: "국가별 App Store 차트, Google Play Top 50, Product Hunt 오늘의 런치를 로그인 없이 브라우저에서 바로 확인해요.",
        uiTitle: "3채널 차트 탐색기",
        uiDesc: "로그인 없이 App Store 실시간 차트, Google Play Top 50, Product Hunt 오늘의 런치를 국가와 카테고리별로 바로 찾아볼 수 있어요.",
      },
      ja: {
        seoTitle: "3チャネル世界チャート探索 | Rankrail",
        metaDesc: "世界各国のApp Storeチャート、Google Play Top 50、Product Huntの最新順位をブラウザから確認できます。",
        uiTitle: "3チャネル世界チャート探索",
        uiDesc: "ログイン不要でApp Store公開RSSチャート、Google Play、Product Huntの日次ランキングを国やカテゴリ別に閲覧できます。",
      },
      es: {
        seoTitle: "Explorador de Listas en 3 Canales | Rankrail",
        metaDesc: "Revisa rankings actualizados de App Store, Google Play y Product Hunt por país y categoría desde el navegador.",
        uiTitle: "Explorador de Listas en 3 Canales",
        uiDesc: "Consulta listas en vivo de App Store, Google Play y el tablero diario de Product Hunt por país y categoría sin iniciar sesión.",
      },
      de: {
        seoTitle: "3-Kanal-Chart-Explorer | Rankrail",
        metaDesc: "Prüfe internationale App-Store-Charts, Google-Play-Rankings und tägliche Product-Hunt-Launches direkt im Browser.",
        uiTitle: "3-Kanal-Chart-Explorer",
        uiDesc: "Durchsuche aktuelle App-Store-Charts, Google-Play-Listen und Product-Hunt-Tagesranglisten direkt im Browser.",
      },
      "zh-hant": {
        seoTitle: "三通道全球榜單探索器 | Rankrail",
        metaDesc: "在瀏覽器即時查詢全球 App Store 榜單、Google Play 前 50 名與 Product Hunt 每日排行。",
        uiTitle: "三通道全球榜單探索器",
        uiDesc: "免登入瀏覽各國 App Store 即時榜單、Google Play 與 Product Hunt 每日新品排行，並支援自訂 API 端點。",
      },
    },
  },
  localizations: {
    badge: "39 Storefronts",
    appName: "Rankrail App Store Cross-Localization Matrix",
    shortLabel: {
      en: "39-Country Matrix",
      ko: "39개국 교차 색인",
      ja: "39か国交差表",
      es: "Matriz 39 Países",
      de: "39-Länder-Matrix",
      "zh-hant": "39 國跨區索引",
    },
    locales: {
      en: {
        seoTitle: "App Store 39-Country Indexing Matrix | Rankrail",
        metaDesc: "Check primary and secondary App Store search index locales across 39 storefronts and calculate total indexable keyword slots.",
        uiTitle: "39-Country Localization Matrix",
        uiDesc: "Pick any of 39 App Store countries or run a reverse locale lookup to see every primary and secondary locale indexed for search.",
      },
      ko: {
        seoTitle: "App Store 39개국 교차 색인 표 | Rankrail",
        metaDesc: "39개국 App Store 검색에 함께 색인되는 언어 조합과 총 키워드 글자 슬롯을 브라우저에서 바로 계산해요.",
        uiTitle: "39개국 교차 색인 매트릭스",
        uiDesc: "39개국 중 원하는 국가를 고르거나 로캘을 역방향으로 조회하면 함께 색인되는 언어와 총 키워드 글자 슬롯을 바로 계산해 줘요.",
      },
      ja: {
        seoTitle: "App Store 39か国交差インデックス表 | Rankrail",
        metaDesc: "39か国のApp Store検索で参照される一次・二次ロケールと総キーワード枠をブラウザ内で確認できます。",
        uiTitle: "39か国 交差インデックス表",
        uiDesc: "国を選ぶだけでApp Store検索に同時インデックスされる主要・副次ロケールの組み合わせと合計キーワード文字枠を確認できます。",
      },
      es: {
        seoTitle: "Matriz de 39 Países App Store | Rankrail",
        metaDesc: "Consulta qué idiomas secundarios indexa cada país en App Store entre 39 mercados y calcula tus ranuras totales.",
        uiTitle: "Matriz de Localización (39 Países)",
        uiDesc: "Elige cualquiera de 39 países o busca por idioma para ver los locales primarios y secundarios indexados por App Store.",
      },
      de: {
        seoTitle: "App Store 39-Länder-Matrix | Rankrail",
        metaDesc: "Prüfe primäre und sekundäre App-Store-Suchsprachen in 39 Ländern und berechne deine gesamte Keyword-Kapazität lokal.",
        uiTitle: "39-Länder Cross-Indexing-Matrix",
        uiDesc: "Wähle ein Land oder nutze die Rückwärtssuche, um alle mitindexierten App-Store-Sprachen und Keyword-Zeichenslots zu berechnen.",
      },
      "zh-hant": {
        seoTitle: "App Store 39 國跨區索引表 | Rankrail",
        metaDesc: "即時查詢 39 國 App Store 搜尋索引的主次語系對應表與總關鍵字字元槽位。",
        uiTitle: "39 國跨區索引對照表",
        uiDesc: "選擇 39 個國家或反向查詢語系，立即查看 App Store 同時收錄的主要與次要語系及總關鍵字字元上限。",
      },
    },
  },
  "metadata-linter": {
    badge: "Local Check",
    appName: "Rankrail Dual-Store Text Check",
    shortLabel: {
      en: "Text Check",
      ko: "문구 검사",
      ja: "文言チェック",
      es: "Revisar textos",
      de: "Textprüfung",
      "zh-hant": "文案檢查",
    },
    locales: {
      en: {
        seoTitle: "App Store & Google Play Text Check | Rankrail",
        metaDesc: "Check App Store (30/30/170/100/4000) and Google Play (30/80/4000) character limits, highlight duplicate words, and spot review warnings locally.",
        uiTitle: "Dual-Store Text Check",
        uiDesc: "Validate App Store and Google Play character limits across 6 locales, spot duplicate words, and clean keyword strings locally in your browser.",
      },
      ko: {
        seoTitle: "App Store, Google Play 문구 검사 | Rankrail",
        metaDesc: "App Store와 Google Play 글자 수 한도, 중복 단어, 심사에 걸릴 수 있는 표현을 브라우저 안에서 바로 점검해요.",
        uiTitle: "양대 스토어 문구 검사",
        uiDesc: "App Store(30, 30, 170, 100자, 4000자)와 Google Play(30, 80, 4000자) 글자 수를 확인하고 중복 단어와 주의할 표현을 한 번에 정리해요.",
      },
      ja: {
        seoTitle: "App Store・Google Play 文言チェック | Rankrail",
        metaDesc: "App StoreとGoogle Playの文字数上限チェック、重複語ハイライト、審査時の注意語確認をブラウザ内で実行。",
        uiTitle: "両ストア対応 文言チェック",
        uiDesc: "App StoreとGoogle Playの文字数検証、重複語の検出、1クリックでのキーワード整理をブラウザ内だけで実行します。",
      },
      es: {
        seoTitle: "Revisor de Textos App Store y Play | Rankrail",
        metaDesc: "Valida límites de App Store y Google Play, detecta palabras duplicadas y revisa alertas localmente en tu navegador.",
        uiTitle: "Revisor de Textos en 6 Idiomas",
        uiDesc: "Comprueba límites de App Store y Google Play, resalta palabras repetidas y optimiza tus palabras clave en un clic.",
      },
      de: {
        seoTitle: "App Store & Google Play Textprüfung | Rankrail",
        metaDesc: "Prüfe App-Store- und Google-Play-Zeichenlimits, markiere Duplikate und erkenne Review-Hinweise lokal im Browser.",
        uiTitle: "Dual-Store Textprüfung (6 Sprachen)",
        uiDesc: "Kontrolliere App-Store- und Google-Play-Zeichenlimits, markiere doppelte Wörter und bereinige Keywords per Klick.",
      },
      "zh-hant": {
        seoTitle: "App Store 與 Google Play 文案檢查 | Rankrail",
        metaDesc: "在瀏覽器即時檢查 App Store 與 Google Play 字數上限、重複詞彙標記與審核風險詞。",
        uiTitle: "雙商店 6 語系文案檢查",
        uiDesc: "即時驗證 App Store 與 Google Play 各欄位字數上限，標示重複字詞並一鍵整理關鍵字。",
      },
    },
  },
};

function renderFontsHead() {
  return `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" />`;
}

function renderHeader(langKey, activeCtx, policySection = "") {
  const L = LANDING_DATA[langKey] || LANDING_DATA.en;
  const U = UI_COMMON[langKey] || UI_COMMON.en;
  const mainHref = pagePath("rankrail", langKey);
  const chartsHref = rankrailToolPath("charts", langKey);
  const locHref = rankrailToolPath("localizations", langKey);
  const lintHref = rankrailToolPath("metadata-linter", langKey);
  const suppHref = supportPath("rankrail", langKey);
  const privHref = privacyPath("rankrail", langKey);

  let navHtml = "";
  if (activeCtx === "landing") {
    navHtml = `          <a class="rr-nav__link" href="#app-showcase">${escHtml(L.navShowcase)}</a>
          <a class="rr-nav__link" href="#workbench-tool">${escHtml(L.navTools)}</a>
          <a class="rr-nav__link" href="#mcp">${escHtml(L.navMcp)}</a>
          <a class="rr-nav__link" href="${suppHref}">${escHtml(L.navSupport)}</a>`;
  } else if (activeCtx === "policy") {
    navHtml = `          <a class="rr-nav__link" href="${mainHref}">Rankrail</a>
          <a class="rr-nav__link" href="${chartsHref}">${escHtml(L.navTools)}</a>
          <a class="rr-nav__link" href="${privHref}"${policySection === "privacy" ? ' aria-current="page"' : ""}>${escHtml(U.privacy)}</a>
          <a class="rr-nav__link" href="${suppHref}"${policySection === "support" ? ' aria-current="page"' : ""}>${escHtml(U.support)}</a>`;
  } else {
    navHtml = `          <a class="rr-nav__link" href="${mainHref}">Rankrail</a>
          <a class="rr-nav__link" href="${chartsHref}"${activeCtx === "charts" ? ' aria-current="page"' : ""}>${escHtml(TOOL_META.charts.shortLabel[langKey])}</a>
          <a class="rr-nav__link" href="${locHref}"${activeCtx === "localizations" ? ' aria-current="page"' : ""}>${escHtml(TOOL_META.localizations.shortLabel[langKey])}</a>
          <a class="rr-nav__link" href="${lintHref}"${activeCtx === "metadata-linter" ? ' aria-current="page"' : ""}>${escHtml(TOOL_META["metadata-linter"].shortLabel[langKey])}</a>`;
  }

  return `  <header class="rr-header">
    <div class="rr-wrap rr-header__inner">
      <div class="rr-brand-group">
        <a class="rr-crumb__hub" href="${hubPath(langKey)}">
          ${renderBrandMarkSvg(18, "v3-brand__svg")}
          <span>DevLuce</span>
        </a>
        <span class="rr-crumb__sep" aria-hidden="true">/</span>
        <a class="rr-brand" href="${mainHref}">
          <img class="rr-brand__icon" src="/assets/icons/rankrail-192.png" alt="Rankrail icon" width="192" height="192" />
          <span class="rr-brand__name">Rankrail</span>
        </a>
      </div>
      <div class="rr-header__right">
        <nav class="rr-nav" aria-label="Rankrail navigation">
${navHtml}
        </nav>
${renderHeaderLangNav(langKey, activeCtx, policySection)}
        <button type="button" class="rr-theme-btn" data-rr-theme-toggle data-label-dark="${escHtml(L.themeDark)}" data-label-light="${escHtml(L.themeLight)}" aria-pressed="false" aria-label="Toggle color theme">${escHtml(L.themeDark)}</button>
      </div>
    </div>
  </header>`;
}

function renderFooter(langKey, langBarHtml) {
  const L = LANDING_DATA[langKey] || LANDING_DATA.en;
  const U = UI_COMMON[langKey] || UI_COMMON.en;
  return `  <footer class="site-footer v3-footer">
    <div class="v3-container">
      <div class="v3-footer__grid v3-footer__grid--app">
        <div>
          <div class="v3-footer__brand">${renderBrandMarkSvg(20, "v3-footer__mark")}<span>Rankrail · DevLuce Studio</span></div>
          <p class="v3-footer__tagline">${escHtml(L.footerTagline)}</p>
        </div>
        <div class="v3-footer__inline-links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${pagePath("rankrail", langKey)}">Rankrail</a>
          <a href="${rankrailToolPath("charts", langKey)}">${escHtml(TOOL_META.charts.shortLabel[langKey])}</a>
          <a href="${rankrailToolPath("localizations", langKey)}">${escHtml(TOOL_META.localizations.shortLabel[langKey])}</a>
          <a href="${rankrailToolPath("metadata-linter", langKey)}">${escHtml(TOOL_META["metadata-linter"].shortLabel[langKey])}</a>
          <a href="${privacyPath("rankrail", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("rankrail", langKey)}">${escHtml(U.support)}</a>
          <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
        </div>
      </div>
${langBarHtml}
      <div class="site-footer__copy v3-footer__copy">
        <span>${escHtml(U.allRights)}</span>
      </div>
    </div>
  </footer>`;
}

function renderCommonHead({ langKey, title, desc, canonical, hreflangBlock, jsonLd }) {
  return `  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}" />
  <meta name="theme-color" content="#F5F5F7" />
  <link rel="canonical" href="${canonical}" />
${hreflangBlock}
${renderStudioLangScript()}
${renderStudioFaviconLinks()}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(title)}" />
  <meta property="og:description" content="${escHtml(desc)}" />
  <meta property="og:url" content="${canonical}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(title)}" />
  <meta name="twitter:description" content="${escHtml(desc)}" />
  <meta name="twitter:image" content="${OG_IMAGE}" />
${renderFontsHead()}
${renderStudioSharedCss()}
  <link rel="stylesheet" href="/rankrail/styles.css" />
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>`;
}

export function renderRankrail(langKey) {
  const L = LANDING_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonical = fullUrl("rankrail", langKey);
  const heroPhoneSrc = langKey === "ko" ? "/rankrail/assets/screens/apps-ko.webp" : "/rankrail/assets/screens/detail-keywords-en.webp";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        email: SUPPORT_EMAIL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/icon-512.png`,
          width: 512,
          height: 512,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/rankrail/#app`,
        name: "Rankrail",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "iOS 17+, iPadOS 17+, macOS 14+",
        softwareVersion: "1.0.0",
        url: canonical,
        image: OG_IMAGE,
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        description: L.geo,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "DevLuce Studio", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Rankrail", item: canonical },
        ],
      },
    ],
  };

  const showcaseHtml = L.showcaseCards
    .map(
      (c) => `          <article class="rr-showcase-card">
            <div class="rr-showcase-card__copy">
              <span class="rr-showcase-card__pill">${escHtml(c.pill)}</span>
              <h3>${escHtml(c.title)}</h3>
              <p>${escHtml(c.body)}</p>
            </div>
            <div class="rr-showcase-card__frame">
              <img src="${c.img}" alt="${escHtml(c.alt)}" width="540" height="1169" loading="lazy" decoding="async" />
            </div>
          </article>`
    )
    .join("\n");

  const toolsCardsHtml = RANKRAIL_TOOLS.map((toolId) => {
    const meta = TOOL_META[toolId];
    const loc = meta.locales[langKey];
    const href = rankrailToolPath(toolId, langKey);
    return `          <article class="rr-tool-card">
            <div>
              <div class="rr-tool-card__icon">${TOOL_ICONS[toolId]}</div>
              <h3>${escHtml(loc.uiTitle)}</h3>
              <p>${escHtml(loc.uiDesc)}</p>
            </div>
            <div class="rr-tool-card__foot">
              <span class="rr-badge">${escHtml(meta.badge)}</span>
              <a class="rr-btn rr-btn--primary rr-btn--sm" href="${href}">${escHtml(L.launchTool)}</a>
            </div>
          </article>`;
  }).join("\n");

  const mcpToolNames = [
    "get_charts",
    "analyze_keyword",
    "get_rank_history",
    "get_global_reviews",
    "get_ph_launches",
    "lint_store_metadata",
  ];
  const mcpChipsHtml = mcpToolNames.map((t) => `<span class="rr-mcp__tool-chip">${t}</span>`).join("");

  const langBar = renderFooterLangBar("rankrail", langKey);

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${renderCommonHead({
  langKey,
  title: L.title,
  desc: L.desc,
  canonical,
  hreflangBlock: renderHreflangTags("rankrail"),
  jsonLd,
})}
</head>
<body class="rr-page" data-app-skin="rankrail">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>
${renderHeader(langKey, "landing")}

  <main id="main">
    <section class="rr-hero" aria-labelledby="rr-h1">
      <div class="rr-wrap rr-hero__grid">
        <div>
          <h1 id="rr-h1">${escHtml(L.h1)}</h1>
          <p class="rr-hero__sub">${escHtml(L.sub)}</p>
          <div class="rr-cta-row">
            <a class="rr-btn rr-btn--primary" href="#workbench-tool">${escHtml(L.ctaPrimary)}</a>
            <a class="rr-btn" href="#mcp">${escHtml(L.ctaSecondary)}</a>
          </div>
          <div class="rr-channel-pills" aria-label="Supported channels">
            <span class="rr-channel-pill rr-channel-pill--apple"><span class="rr-dot rr-dot--apple" aria-hidden="true"></span>App Store</span>
            <span class="rr-channel-pill rr-channel-pill--play"><span class="rr-dot rr-dot--play" aria-hidden="true"></span>Google Play</span>
            <span class="rr-channel-pill rr-channel-pill--ph"><span class="rr-dot rr-dot--ph" aria-hidden="true"></span>Product Hunt</span>
          </div>
          <div class="rr-release-note" role="note">
            <span class="rr-release-note__dot" aria-hidden="true"></span>
            <span>${escHtml(L.releaseText)}</span>
          </div>
        </div>

        <div class="rr-stage">
          <div class="rr-stage__mac">
            <img src="/rankrail/assets/screens/macos-3col.webp" alt="${escHtml(L.macAlt)}" width="1220" height="780" decoding="async" />
          </div>
          <div class="rr-stage__phone">
            <img src="${heroPhoneSrc}" alt="${escHtml(L.heroPhoneAlt)}" width="540" height="1169" decoding="async" />
          </div>
        </div>
      </div>
    </section>

    <section class="rr-band rr-band--surface" id="app-showcase" aria-labelledby="rr-showcase-heading">
      <div class="rr-wrap">
        <div class="rr-sec-head">
          <h2 id="rr-showcase-heading">${escHtml(L.secShowcaseTitle)}</h2>
          <p>${escHtml(L.secShowcaseSub)}</p>
        </div>
        <div class="rr-showcase-grid">
${showcaseHtml}
        </div>
      </div>
    </section>

    <section class="rr-band" id="workbench-tool" aria-labelledby="rr-tools-heading">
      <div class="rr-wrap">
        <div class="rr-sec-head">
          <h2 id="rr-tools-heading">${escHtml(L.secToolsTitle)}</h2>
          <p>${escHtml(L.secToolsSub)}</p>
        </div>
        <div class="rr-tools-grid">
${toolsCardsHtml}
        </div>
      </div>
    </section>

    <section class="rr-band rr-band--surface" id="mcp" aria-labelledby="rr-mcp-heading">
      <div class="rr-wrap">
        <div class="rr-sec-head rr-sec-head--row">
          <div>
            <h2 id="rr-mcp-heading">${escHtml(L.mcpHeading)}</h2>
          </div>
          <span class="rr-badge rr-badge--accent">rankrail-mcp · Node 22 stdio</span>
        </div>
        <div class="rr-mcp" data-rr-mcp>
          <div>
            <p class="rr-mcp__desc">${escHtml(L.mcpBody)}</p>
            <div class="rr-mcp__tools" aria-label="Included MCP tools">${mcpChipsHtml}</div>
          </div>
          <div class="rr-mcp__code-box">
            <div class="rr-mcp__tabs">
              <div class="rr-seg" role="group" aria-label="MCP Client">
                <button type="button" class="rr-seg__btn" data-rr-mcp-client="claude" aria-pressed="true">Claude Desktop</button>
                <button type="button" class="rr-seg__btn" data-rr-mcp-client="cursor" aria-pressed="false">Cursor</button>
                <button type="button" class="rr-seg__btn" data-rr-mcp-client="antigravity" aria-pressed="false">Antigravity</button>
              </div>
              <button type="button" class="rr-btn rr-btn--primary rr-btn--sm" data-rr-mcp-copy data-copied-label="${escHtml(L.mcpCopied)}">${escHtml(L.mcpCopy)}</button>
            </div>
            <pre class="rr-code" data-rr-mcp-code></pre>
          </div>
        </div>
      </div>
    </section>

    <section class="rr-band" aria-labelledby="rr-priv-heading">
      <div class="rr-wrap">
        <div class="rr-sec-head rr-sec-head--row">
          <h2 id="rr-priv-heading">${escHtml(L.secPrivTitle)}</h2>
          <a class="rr-mono" style="font-size:13.5px;font-weight:600;color:var(--rr-accent);" href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
        </div>
        <div class="rr-two-col">
          <article class="rr-card">
            <div>
              <h3>${escHtml(U.privacyPolicy)}</h3>
              <p>${escHtml(L.privacySummary)}</p>
            </div>
            <div>
              <a class="rr-btn rr-btn--sm" href="${privacyPath("rankrail", langKey)}">${escHtml(U.privacyPolicy)}</a>
            </div>
          </article>
          <article class="rr-card">
            <div>
              <h3>${escHtml(U.support)}</h3>
              <p>${escHtml(L.supportSummary)}</p>
            </div>
            <div>
              <a class="rr-btn rr-btn--sm" href="${supportPath("rankrail", langKey)}">${escHtml(U.support)}</a>
            </div>
          </article>
        </div>
        <div class="rr-geo">${escHtml(L.geo)}</div>
      </div>
    </section>
  </main>

${renderFooter(langKey, langBar)}
  <script src="/rankrail/rankrail-landing.js" defer></script>
</body>
</html>
`;
}

export function renderRankrailPolicy(section, langKey) {
  const isKo = langKey === "ko";
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonical = isKo
    ? `${SITE_ORIGIN}/rankrail/ko/${section}/`
    : `${SITE_ORIGIN}/rankrail/${section}/`;

  const isPrivacy = section === "privacy";
  const title = isPrivacy
    ? isKo
      ? "개인정보처리방침 | Rankrail"
      : "Privacy Policy | Rankrail"
    : isKo
      ? "고객지원 및 설정 가이드 | Rankrail"
      : "Support & Setup Guide | Rankrail";

  const desc = isPrivacy
    ? isKo
      ? "Rankrail 개인정보처리방침: 계정 없는 로컬 저장과 선택적 알림 Opt-In 처리 범위를 안내해요."
      : "Rankrail Privacy Policy: no accounts, local storage, and optional APNs push alerts strictly for App Functionality."
    : isKo
      ? "Rankrail 고객지원: 앱 순위 추적, 알림 설정, macOS MCP 연결, 백업 복원과 웹 도구 3종 안내."
      : "Rankrail Support: app rank tracking, APNs alerts, macOS MCP setup, local backup restore, and 3 browser tools.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: canonical,
    inLanguage: langObj.htmlLang,
    description: desc,
    publisher: {
      "@type": "Organization",
      name: "DevLuce Studio",
      email: SUPPORT_EMAIL,
      url: `${SITE_ORIGIN}/`,
    },
  };

  let bodyHtml = "";
  if (isPrivacy && !isKo) {
    bodyHtml = `      <div class="rr-doc-head">
        <span class="rr-badge">Effective ${EFFECTIVE_DATE_EN} · Version 1.0.0</span>
        <h1>Rankrail Privacy Policy</h1>
        <p style="margin:0;color:var(--rr-secondary);">Built without user accounts or tracking frameworks. This policy clearly separates local-only data from optional alert delivery.</p>
      </div>

      <section class="rr-doc-section">
        <h2>1. No Accounts, Zero Ads, and Zero Tracking</h2>
        <p>Rankrail (<code>com.devluce.rankrail</code>) does not require registration, login, or store console passwords. The app and web tools include zero third-party advertising SDKs, zero IDFA or App Tracking Transparency (ATT) cross-app tracking, and zero cross-app profiling.</p>
      </section>

      <section class="rr-doc-section">
        <h2>2. Data Stored Locally on Your Device</h2>
        <ul>
          <li><strong>Tracked apps, keywords, and cached history</strong> stay locally on your device using SwiftData and can be exported or restored anytime as a backup file.</li>
          <li><strong>On-device review translation</strong> uses Apple's native Translation framework (iOS 18+ / macOS 15+). Review text is not sent to external translation services.</li>
          <li><strong>39-Country Matrix &amp; Text Check web tools</strong> run 100% locally in your browser with zero bytes uploaded.</li>
        </ul>
      </section>

      <section class="rr-doc-section">
        <h2>3. Anonymous Cloudflare Workers Cache API &amp; Optional Push Alerts</h2>
        <p>Public chart and keyword lookups use an anonymous Cloudflare Workers cache API (<code>rankrail-api.aevobrain.workers.dev</code>) with no account or personal profile attached. Only if you explicitly opt into push alerts does Rankrail handle device notification tokens strictly for <strong>App Functionality</strong>:</p>
        <div class="rr-doc-table-wrap">
          <table class="rr-doc-table">
            <thead>
              <tr>
                <th>Data Element</th>
                <th>When Sent</th>
                <th>Purpose &amp; Retention</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Public chart / keyword query parameters</td>
                <td>When browsing charts or checking a keyword</td>
                <td>Returns shared public store rankings via anonymous Cloudflare Workers cache; not linked to personal identity.</td>
              </tr>
              <tr>
                <td>Anonymous device UUID &amp; APNs push token</td>
                <td><strong>Opt-In only</strong> (when you enable push alerts)</td>
                <td><strong>App Functionality only</strong>: delivers your chosen rank alerts with quiet hours. Deleted immediately when alerts are turned off.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="rr-doc-section">
        <h2>4. In-App Purchases via Apple StoreKit 2</h2>
        <p>Optional Rankrail upgrades and subscriptions are processed directly by Apple via <strong>StoreKit 2</strong>. DevLuce Studio never receives your payment card, billing address, or Apple Account credentials. Purchase verification and restoration run directly through Apple on-device APIs with zero third-party billing or advertising SDKs.</p>
      </section>

      <section class="rr-doc-section">
        <h2>5. Your Controls &amp; Contact</h2>
        <p>You can clear local data or disable push alerts anytime inside Rankrail Settings. For privacy questions or deletion requests, email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>
      </section>`;
  } else if (isPrivacy && isKo) {
    bodyHtml = `      <div class="rr-doc-head">
        <span class="rr-badge">시행일 ${EFFECTIVE_DATE_KO} · 버전 1.0.0</span>
        <h1>Rankrail 개인정보처리방침</h1>
        <p style="margin:0;color:var(--rr-secondary);">계정 가입과 사용자 추적 없이 설계했어요. 기기 안 데이터와 선택적 알림 처리 범위를 투명하게 안내해요.</p>
      </div>

      <section class="rr-doc-section">
        <h2>1. 로그인 없는 사용, 무광고 및 추적 방지 원칙</h2>
        <p>Rankrail(<code>com.devluce.rankrail</code>)은 회원가입, 로그인, 스토어 콘솔 비밀번호를 요구하지 않아요. 제3자 광고 SDK, IDFA/ATT 교차 앱 추적, 타 앱 간 행태 분석을 전혀 포함하지 않아요.</p>
      </section>

      <section class="rr-doc-section">
        <h2>2. 기기 안에만 보관하는 데이터</h2>
        <ul>
          <li><strong>내 앱 목록, 키워드, 오프라인 기록</strong>은 기기 안 SwiftData에 저장되며 언제든 백업 파일로 내보내거나 복원할 수 있어요.</li>
          <li><strong>해외 리뷰 번역</strong>은 iOS 18+ / macOS 15+의 Apple 기본 온디바이스 Translation 프레임워크를 쓰며 외부 번역 서버로 보내지 않아요.</li>
          <li><strong>39개국 교차 색인과 문구 검사 웹 도구</strong>는 100% 브라우저 안에서만 동작하며 서버로 아무것도 전송하지 않아요.</li>
        </ul>
      </section>

      <section class="rr-doc-section">
        <h2>3. 익명 Cloudflare Workers 차트·검색 API와 선택적 푸시 알림</h2>
        <p>공개 스토어 차트와 키워드 조회는 익명 Cloudflare Workers 공유 캐시 API(<code>rankrail-api.aevobrain.workers.dev</code>)를 통해 처리하며 계정이나 개인 프로필과 연결되지 않아요. 사용자가 <strong>직접 푸시 알림(Opt-In)을 켠 경우에만</strong> 아래 정보가 오직 앱 기능 제공(App Functionality) 목적으로만 쓰여요.</p>
        <div class="rr-doc-table-wrap">
          <table class="rr-doc-table">
            <thead>
              <tr>
                <th>항목</th>
                <th>전송 시점</th>
                <th>처리 목적과 보유 원칙</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>공개 차트, 키워드 조회 요청</td>
                <td>차트 탐색 또는 키워드 분석 실행 시</td>
                <td>익명 Cloudflare Workers 캐시에서 공개 스토어 순위를 반환하며 개인 식별 정보와 연결하지 않아요.</td>
              </tr>
              <tr>
                <td>익명 기기 UUID와 APNs 푸시 토큰</td>
                <td><strong>알림을 직접 켠 경우에만</strong></td>
                <td><strong>앱 기능 제공(App Functionality) 전용</strong>: 설정한 순위 알림과 방해금지 시간 적용에만 쓰며 알림을 끄면 바로 삭제해요.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="rr-doc-section">
        <h2>4. Apple StoreKit 2 인앱 결제 안내</h2>
        <p>선택적 Rankrail 인앱 결제 및 구독은 Apple <strong>StoreKit 2</strong>를 통해 Apple이 직접 처리해요. DevLuce Studio는 사용자의 카드 번호, 청구지 주소, Apple 계정 정보에 접근하지 않으며, 구매 확인과 복원 역시 제3자 광고·결제 SDK 없이 Apple 온디바이스 API로 직접 처리돼요.</p>
      </section>

      <section class="rr-doc-section">
        <h2>5. 이용자 통제와 문의처</h2>
        <p>Rankrail 설정 화면에서 로컬 데이터 초기화와 푸시 알림 해제를 언제든 직접 할 수 있어요. 개인정보 관련 문의는 <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>로 보내 주세요.</p>
      </section>`;
  } else if (!isPrivacy && !isKo) {
    bodyHtml = `      <div class="rr-doc-head">
        <span class="rr-badge">Support · com.devluce.rankrail</span>
        <h1>Rankrail Support &amp; Setup Guide</h1>
        <p style="margin:0;color:var(--rr-secondary);">Help for tracking apps, macOS MCP setup, push alerts, backup restore, and our three browser tools.</p>
      </div>

      <section class="rr-doc-section">
        <h2>Direct Support Contact</h2>
        <p>Email DevLuce Studio at <a href="mailto:${SUPPORT_EMAIL}"><strong>${SUPPORT_EMAIL}</strong></a>. Include your OS version (iOS, iPadOS, macOS, or Browser) and which feature or web tool you are using.</p>
        <p><strong>Release Status:</strong> The native iOS 17+, iPadOS 17+, and macOS 14+ app is currently in TestFlight and release preparation. All three browser tools (<a href="/rankrail/tools/charts/">Charts</a>, <a href="/rankrail/tools/localizations/">39-Country Matrix</a>, <a href="/rankrail/tools/metadata-linter/">Text Check</a>) are live today.</p>
      </section>

      <section class="rr-doc-section">
        <h2>Common Questions</h2>
        <details class="rr-faq-item" open>
          <summary>How do I connect a custom Rankrail API endpoint in the Charts Web Tool?</summary>
          <div class="rr-faq-item__body">Pass <code>?api=https://your-endpoint</code> in the URL or open the API Endpoint drawer inside <a href="/rankrail/tools/charts/">/rankrail/tools/charts/</a>. Without a custom endpoint, App Store charts fetch from public Apple iTunes RSS feeds with a snapshot fallback.</div>
        </details>
        <details class="rr-faq-item">
          <summary>How does macOS MCP integration work with Claude Desktop, Cursor, or Antigravity?</summary>
          <div class="rr-faq-item__body">Rankrail includes <code>rankrail-mcp</code> (Node 22 stdio). Copy the setup snippet on the <a href="/rankrail/#mcp">Rankrail page</a> into your MCP client config to query charts, keyword Popularity and Difficulty, rank history, reviews, and text checks.</div>
        </details>
        <details class="rr-faq-item">
          <summary>Does App Store count Keywords by characters or UTF-8 bytes?</summary>
          <div class="rr-faq-item__body">Apple App Store Connect enforces a <strong>100-character</strong> limit for the Keywords field across all languages (including Korean, Japanese, and Chinese). Our <a href="/rankrail/tools/metadata-linter/">Text Check</a> validates exact character counts and shows UTF-8 byte length for reference.</div>
        </details>
        <details class="rr-faq-item">
          <summary>How do I back up or restore my tracked apps and keywords?</summary>
          <div class="rr-faq-item__body">In Rankrail Settings, use Export Backup to save your apps, keywords, and alert rules locally, and Restore Backup on another device without creating an account.</div>
        </details>
        <details class="rr-faq-item">
          <summary>How do I restore purchases or manage a subscription?</summary>
          <div class="rr-faq-item__body">Open Rankrail Settings and tap <strong>Restore Purchases</strong> to sync directly through Apple StoreKit 2 under your signed-in Apple Account. You can manage or cancel any subscription anytime in Apple Settings &gt; Apple Account &gt; Subscriptions.</div>
        </details>
      </section>`;
  } else {
    bodyHtml = `      <div class="rr-doc-head">
        <span class="rr-badge">고객지원 · com.devluce.rankrail</span>
        <h1>Rankrail 고객지원 및 설정 가이드</h1>
        <p style="margin:0;color:var(--rr-secondary);">내 앱 추적, macOS MCP 연결, 순위 알림, 백업 복원과 브라우저 웹 도구 3종 사용법을 안내해요.</p>
      </div>

      <section class="rr-doc-section">
        <h2>공식 지원 이메일</h2>
        <p>문의는 <a href="mailto:${SUPPORT_EMAIL}"><strong>${SUPPORT_EMAIL}</strong></a>로 보내 주세요. 사용 중인 환경(iOS, iPadOS, macOS 또는 브라우저)과 관련 기능을 함께 적어 주시면 더 빠르게 도와드릴 수 있어요.</p>
        <p><strong>출시 준비 안내:</strong> iOS 17+, iPadOS 17+, macOS 14+ 네이티브 앱은 TestFlight 테스트와 출시를 준비하고 있어요. 브라우저 웹 도구 3종(<a href="/rankrail/ko/tools/charts/">3채널 차트</a>, <a href="/rankrail/ko/tools/localizations/">39개국 교차 색인</a>, <a href="/rankrail/ko/tools/metadata-linter/">문구 검사</a>)은 지금 바로 쓸 수 있어요.</p>
      </section>

      <section class="rr-doc-section">
        <h2>자주 묻는 질문</h2>
        <details class="rr-faq-item" open>
          <summary>3채널 차트 웹 도구에 커스텀 Rankrail API를 어떻게 연결하나요?</summary>
          <div class="rr-faq-item__body">주소 뒤에 <code>?api=https://your-endpoint</code>를 붙이거나 <a href="/rankrail/ko/tools/charts/">3채널 차트</a> 상단의 API 연결 버튼에 주소를 저장하면 바로 연동돼요. 별도 주소를 넣지 않아도 기본 API와 Apple 공개 RSS로 바로 볼 수 있어요.</div>
        </details>
        <details class="rr-faq-item">
          <summary>macOS에서 Claude Desktop, Cursor, Antigravity와 MCP를 어떻게 연결하나요?</summary>
          <div class="rr-faq-item__body"><a href="/rankrail/ko/#mcp">Rankrail 메인 페이지의 MCP 섹션</a>에서 클라이언트별 설정을 복사해 붙여 넣으면 6종 <code>rankrail-mcp</code> 도구를 바로 호출할 수 있어요.</div>
        </details>
        <details class="rr-faq-item">
          <summary>App Store 키워드 100 한도는 바이트인가요, 글자 수인가요?</summary>
          <div class="rr-faq-item__body">Apple App Store Connect의 키워드 입력란은 한국어, 일본어, 중국어를 포함해 전 언어 공통 <strong>100자(characters)</strong> 기준이에요. <a href="/rankrail/ko/tools/metadata-linter/">문구 검사</a>는 정확한 100자 기준을 점검하고 참고용 UTF-8 바이트 수도 함께 보여 줘요.</div>
        </details>
        <details class="rr-faq-item">
          <summary>등록한 앱과 키워드는 어떻게 백업하고 복원하나요?</summary>
          <div class="rr-faq-item__body">Rankrail 설정에서 백업 내보내기/복원을 이용하면 계정 없이도 내 앱, 키워드, 알림 설정을 다른 기기로 옮길 수 있어요.</div>
        </details>
        <details class="rr-faq-item">
          <summary>구매 복원과 구독 관리는 어떻게 하나요?</summary>
          <div class="rr-faq-item__body">Rankrail 설정에서 <strong>구매 복원</strong>을 누르면 로그인된 Apple 계정의 권한이 Apple StoreKit 2를 통해 바로 동기화돼요. 구독 관리와 해지는 기기의 설정 &gt; Apple 계정 &gt; 구독에서 언제든 변경할 수 있어요.</div>
        </details>
      </section>`;
  }

  const langBar = renderFooterLangBar("rankrail", langKey, { koOnly: true, section });

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${renderCommonHead({
  langKey,
  title,
  desc,
  canonical,
  hreflangBlock: renderPolicyHreflangTags(section),
  jsonLd,
})}
</head>
<body class="rr-page" data-app-skin="rankrail">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>
${renderHeader(langKey, "policy", section)}

  <main id="main">
    <div class="rr-wrap rr-wrap--prose" style="padding-bottom:56px;">
${bodyHtml}
    </div>
  </main>

${renderFooter(langKey, langBar)}
  <script src="/rankrail/rankrail-landing.js" defer></script>
</body>
</html>
`;
}

export function renderRankrailTool(toolId, langKey) {
  const meta = TOOL_META[toolId];
  const loc = meta.locales[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonical = `${SITE_ORIGIN}${rankrailToolPath(toolId, langKey)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: meta.appName,
        url: canonical,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        browserRequirements: "Requires JavaScript",
        inLanguage: ALL_IN_LANGUAGE,
        image: OG_IMAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: {
          "@type": "Organization",
          name: "DevLuce Studio",
          email: SUPPORT_EMAIL,
          url: `${SITE_ORIGIN}/`,
        },
        description: loc.metaDesc,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "DevLuce Studio", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Rankrail", item: fullUrl("rankrail", langKey) },
          { "@type": "ListItem", position: 3, name: meta.shortLabel[langKey], item: canonical },
        ],
      },
    ],
  };

  const toolTabsHtml = RANKRAIL_TOOLS.map((tid) => {
    const href = rankrailToolPath(tid, langKey);
    const active = tid === toolId ? ' aria-current="page"' : "";
    return `        <a class="rr-tool-tab" href="${href}"${active}>${escHtml(TOOL_META[tid].shortLabel[langKey])}</a>`;
  }).join("\n");

  const scriptMap = {
    charts: "/rankrail/tools/charts/charts.js",
    localizations: "/rankrail/tools/localizations/localizations.js",
    "metadata-linter": "/rankrail/tools/metadata-linter/metadata-linter.js",
  };

  const langBar = renderToolFooterLangBar(toolId, langKey);

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${renderCommonHead({
  langKey,
  title: loc.seoTitle,
  desc: loc.metaDesc,
  canonical,
  hreflangBlock: renderToolHreflangTags(toolId),
  jsonLd,
})}
</head>
<body class="rr-page" data-app-skin="rankrail">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>
${renderHeader(langKey, toolId)}

  <div class="rr-tool-subnav">
    <div class="rr-wrap rr-tool-subnav__inner">
      <div class="rr-tool-tabs" role="navigation" aria-label="Rankrail Web Tools">
${toolTabsHtml}
      </div>
    </div>
  </div>

  <main id="main">
    <section class="rr-tool-hero">
      <div class="rr-wrap">
        <h1>${escHtml(loc.uiTitle)}</h1>
        <p>${escHtml(loc.uiDesc)}</p>
      </div>
    </section>

    <section class="rr-tool-main">
      <div class="rr-wrap">
        <div id="rr-tool-root" data-tool="${toolId}" data-lang="${langKey}"${toolId === "charts" ? ` data-api-base="${RANKRAIL_API_BASE}"` : ""}></div>
        <noscript>
          <div class="rr-panel">JavaScript is required to run this interactive Rankrail browser tool.</div>
        </noscript>
      </div>
    </section>
  </main>

${renderFooter(langKey, langBar)}
  <script src="/rankrail/rankrail-landing.js" defer></script>
  <script src="${scriptMap[toolId]}" defer></script>
</body>
</html>
`;
}
