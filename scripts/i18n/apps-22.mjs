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
 * 28. RANKRAIL (App #31 — App Store, Google Play & Product Hunt Radar)
 * Standalone 6-language landing (6) + EN/KO Privacy & Support (4)
 * + 3 Interactive Web Tools × 6 languages (18) = 28 pages.
 * Archetype 3: Swiss Market Ticker & Editorial Broadsheet
 * Compliance: devluce.studio@gmail.com only, zero devluce.github.io,
 *   zero /vs/, zero FAQPage, zero price/promo words, zero 3P trademarks.
 * ============================================================ */

const SUPPORT_EMAIL = "devluce.studio@gmail.com";
const OG_IMAGE = `${SITE_ORIGIN}/rankrail/og/web-og-1200x630.png`;
const RANKRAIL_API_BASE = "https://rankrail-api.aevobrain.workers.dev";
const EFFECTIVE_DATE_EN = "December 23, 2026";
const EFFECTIVE_DATE_KO = "2026년 12월 23일";

export const RANKRAIL_TOOLS = ["charts", "localizations", "metadata-linter"];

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

const LANDING_DATA = {
  en: {
    title: "Rankrail — App Store, Google Play & Product Hunt Radar",
    desc: "Monitor App Store charts, Google Play rankings, ASO keywords, and Product Hunt launches in one native Apple app, live web tools, and MCP server.",
    eyebrow: "3-CHANNEL INDIE GROWTH TERMINAL",
    h1: "App Store, Google Play & Product Hunt on One Rail",
    sub: "Track global charts across 175 countries, map keyword opportunities on a 2x2 radar, translate reviews on device, and wire live ranking data straight into your AI agents via MCP.",
    geoLabel: "PRODUCT OVERVIEW",
    geo: "Rankrail is a native iOS, iPadOS, and macOS rank tracking and ASO intelligence workspace with three browser-based tools and a stdio MCP server (rankrail-mcp). It combines Apple App Store charts (Top 100 overall, Top 99 genre), Google Play Top 50 rankings, and daily Product Hunt launch velocity via a rate-limited shared cache backend with zero user accounts, zero ad networks, and local JSON backup.",
    ctaPrimary: "Open 3 Live Web Tools",
    ctaSecondary: "MCP Setup",
    releaseLabel: "APPLE UNIVERSAL STATUS",
    releaseText: "iOS 17+ · iPadOS 17+ · macOS 14+ Universal app is in release preparation. Use all 3 browser tools immediately with zero login.",
    navTools: "Web Tools",
    navPillars: "Features",
    navMcp: "MCP",
    navSupport: "Support",
    secToolsNum: "01",
    secToolsTitle: "3 Live Browser Tools",
    secToolsSub: "Run global chart lookups, 39-country cross-indexing matrices, and dual-store metadata checks directly in your browser.",
    launchTool: "Open Tool",
    secPillarsNum: "02",
    secPillarsTitle: "Core Capabilities",
    secPillarsSub: "Designed around Swiss ticker precision for daily market scans.",
    pillars: [
      {
        title: "3-Channel Global Radar",
        body: "Follow App Store (175 storefronts), Google Play, and Product Hunt launches side by side without console passwords or login walls.",
      },
      {
        title: "2x2 Keyword Opportunity Lab",
        body: "Score keyword interest and objective difficulty, inspect competing titles, and lint App Store 100-character limits in seconds.",
      },
      {
        title: "On-Device Reviews & Milestone Cards",
        body: "Translate international user reviews locally with Apple Translation and export 16:9 or 1:1 Launch Milestone Ticker Cards.",
      },
      {
        title: "Built-In MCP & Live Web Tools",
        body: "Connect Claude Desktop, Cursor, or Antigravity via rankrail-mcp, or open three browser utilities directly on desktop and mobile.",
      },
    ],
    secMcpNum: "03",
    mcpHeading: "Native MCP Server for AI Workflows",
    mcpBody: "Copy a single JSON snippet on macOS to query live 3-channel charts, keyword difficulty, rank history, global reviews, Product Hunt launches, and local metadata linting from any MCP-compatible assistant.",
    mcpCopy: "Copy JSON",
    mcpCopied: "Copied",
    mcpToolsNote: "Includes 6 stdio tools: get_charts · analyze_keyword · get_rank_history · get_global_reviews · get_ph_launches · lint_store_metadata",
    secPrivNum: "04",
    secPrivTitle: "Privacy & Support",
    privacySummary: "Rankrail 1.0.0 requires no account and includes no ad SDKs or user-tracking frameworks. Watchlists stay local on device; optional APNs push alerts use only an anonymous device ID and push token strictly for alert delivery. Optional Apple Ads credentials stay exclusively in your local Keychain.",
    supportSummary: "Need help with watchlist grouping, APNs alerts, macOS MCP setup, or JSON backup restore? Contact DevLuce Studio at devluce.studio@gmail.com.",
    footerTagline: "3-channel App Store, Google Play & Product Hunt rank radar and ASO web tools.",
    terminalTitle: "LIVE 3-CHANNEL TICKER PREVIEW",
    terminalCols: ["APP / LAUNCH", "CH", "RANK", "24H"],
    terminalFoot: "175 APP STORE · PLAY TOP 50 · PH STEALTH 4H READY",
  },
  ko: {
    title: "Rankrail — App Store·Google Play·Product Hunt 통합 레이더",
    desc: "App Store 차트, Google Play 순위, ASO 키워드 사분면, Product Hunt 런치를 네이티브 앱·웹 도구 3종·MCP 서버로 한 번에 추적하세요.",
    eyebrow: "3채널 인디 그로스 터미널",
    h1: "App Store·Google Play·Product Hunt를 하나의 레일에",
    sub: "175개국 글로벌 차트, 2x2 키워드 기회 사분면, 온디바이스 리뷰 번역, 그리고 AI 에이전트용 내장 MCP 서버까지 계정 없이 바로 시작하세요.",
    geoLabel: "제품 개요",
    geo: "Rankrail은 Apple App Store(종합 Top 100·장르 Top 99), Google Play(Top 50), Product Hunt 일간 런치 순위를 단일 공유 캐시 백엔드로 통합 추적하는 iOS·iPadOS·macOS 네이티브 앱, 브라우저 웹 도구 3종 및 stdio MCP 서버(rankrail-mcp) 제품군입니다. 계정 가입, 광고 SDK, 추적 SDK 없이 로컬 JSON 백업과 온디바이스 번역을 제공합니다.",
    ctaPrimary: "웹 도구 3종 바로 열기",
    ctaSecondary: "MCP 설정",
    releaseLabel: "APPLE UNIVERSAL 출시 준비",
    releaseText: "iOS 17+ · iPadOS 17+ · macOS 14+ 네이티브 앱 출시를 준비 중입니다. 3종 브라우저 웹 도구는 로그인 없이 지금 즉시 사용할 수 있습니다.",
    navTools: "웹 도구",
    navPillars: "핵심 기능",
    navMcp: "MCP",
    navSupport: "지원",
    secToolsNum: "01",
    secToolsTitle: "브라우저 라이브 웹 도구 3종",
    secToolsSub: "3채널 차트 탐색, App Store 39개국 교차 색인 표, 양대 스토어 메타데이터 린터를 브라우저에서 즉시 실행하세요.",
    launchTool: "도구 열기",
    secPillarsNum: "02",
    secPillarsTitle: "핵심 기능 4축",
    secPillarsSub: "스위스 마켓 티커 정밀도로 매일의 순위·키워드·런치를 한눈에 스캔합니다.",
    pillars: [
      {
        title: "3채널 글로벌 차트 레이더",
        body: "스토어 콘솔 비밀번호나 로그인 없이 App Store 175개국, Google Play, Product Hunt 순위를 나란히 추적합니다.",
      },
      {
        title: "2x2 키워드 기회 사분면",
        body: "키워드 관심도와 객관적 난이도를 시각화하고, 상위 10개 경쟁 앱과 App Store 100자 한도를 즉시 점검합니다.",
      },
      {
        title: "온디바이스 리뷰 & 마일스톤 카드",
        body: "Apple Translation으로 다국가 리뷰를 기기 내에서 번역하고 16:9 · 1:1 런치 마일스톤 카드를 생성합니다.",
      },
      {
        title: "내장 MCP & 라이브 웹 도구 3종",
        body: "rankrail-mcp로 Claude Desktop·Cursor·Antigravity에 바로 연결하고, 브라우저에서 차트·교차 색인·린터를 즉시 실행합니다.",
      },
    ],
    secMcpNum: "03",
    mcpHeading: "AI 에이전트를 위한 내장 MCP 서버",
    mcpBody: "macOS에서 설정 JSON을 한 번만 복사하면 3채널 차트, 키워드 난이도, 순위 히스토리, 글로벌 리뷰, Product Hunt 런치, 로컬 메타데이터 린터를 AI 어시스턴트에서 직접 호출할 수 있습니다.",
    mcpCopy: "JSON 복사",
    mcpCopied: "복사됨",
    mcpToolsNote: "6종 stdio 도구 제공: get_charts · analyze_keyword · get_rank_history · get_global_reviews · get_ph_launches · lint_store_metadata",
    secPrivNum: "04",
    secPrivTitle: "프라이버시 & 지원",
    privacySummary: "Rankrail 1.0.0은 계정 가입, 광고 네트워크, 추적 SDK를 포함하지 않습니다. 워치리스트는 기기 로컬에 저장되며, 알림 Opt-In 시에만 앱 기능 제공(순위 알림 발송) 목적으로 익명 기기 UUID와 APNs 토큰을 처리합니다. 선택적 Apple Ads 자격증명은 로컬 Keychain에만 보관됩니다.",
    supportSummary: "워치리스트 그룹화, APNs 순위 알림, macOS MCP 연결, JSON 백업 복원 관련 문의는 devluce.studio@gmail.com으로 보내 주세요.",
    footerTagline: "App Store·Google Play·Product Hunt 3채널 순위 레이더 및 ASO 웹 도구.",
    terminalTitle: "3채널 라이브 티커 프리뷰",
    terminalCols: ["앱 / 런치", "채널", "순위", "24H"],
    terminalFoot: "175개국 APP STORE · PLAY TOP 50 · PH 4H 스텔스 대응",
  },
  ja: {
    title: "Rankrail — App Store・Google Play・Product Hunt 順位レーダー",
    desc: "App Storeチャート、Google Play順位、ASOキーワード、Product Huntローンチを単一のネイティブアプリ・ウェブツール・MCPで追跡。",
    eyebrow: "3チャネル・インディー成長ターミナル",
    h1: "App Store・Google Play・Product Huntを一本のレールに",
    sub: "175か国のチャート監視、2x2キーワード機会マトリクス、端末内レビュー翻訳、AIエージェント向けMCP連携をアカウント不要で利用できます。",
    geoLabel: "製品概要",
    geo: "RankrailはApple App Store、Google Play、Product HuntのランキングとASO指標を共有キャッシュ基盤で一元管理するiOS・iPadOS・macOSネイティブアプリ、ブラウザツール3種、stdio MCPサーバー（rankrail-mcp）です。アカウント登録・広告SDK・トラッキングSDKを含みません。",
    ctaPrimary: "3種のウェブツールを開く",
    ctaSecondary: "MCP設定",
    releaseLabel: "APPLE UNIVERSAL リリース準備中",
    releaseText: "iOS 17+・iPadOS 17+・macOS 14+ ネイティブアプリを準備中です。3種のブラウザツールはログイン不要で今すぐ利用できます。",
    navTools: "ウェブツール",
    navPillars: "主な機能",
    navMcp: "MCP",
    navSupport: "サポート",
    secToolsNum: "01",
    secToolsTitle: "3種のライブ・ウェブツール",
    secToolsSub: "3チャネル世界チャート、App Store 39か国交差インデックス表、両ストア対応メタデータリンターをブラウザで実行できます。",
    launchTool: "ツールを開く",
    secPillarsNum: "02",
    secPillarsTitle: "4つのコア機能",
    secPillarsSub: "スイスのマーケットティッカー精度で日々の順位変化を把握します。",
    pillars: [
      {
        title: "3チャネル統合レーダー",
        body: "ログイン不要でApp Store 175か国・Google Play・Product Huntの順位推移を一覧で把握できます。",
      },
      {
        title: "2x2キーワード機会マトリクス",
        body: "関心度と難易度を可視化し、上位10競合アプリやApp Store 100文字上限を即座に検証します。",
      },
      {
        title: "端末内レビュー翻訳・成果カード",
        body: "Apple Translationで端末内翻訳し、16:9・1:1のマイルストーンカードを書き出せます。",
      },
      {
        title: "内蔵MCP・ブラウザツール3種",
        body: "rankrail-mcpでClaude Desktop・Cursor・Antigravityへ接続し、ウェブ上でも主要ツールを利用できます。",
      },
    ],
    secMcpNum: "03",
    mcpHeading: "AIワークフロー向け内蔵MCPサーバー",
    mcpBody: "macOSからJSON設定をワンタップコピーするだけで、3チャネルチャート・キーワード分析・履歴・レビュー・ローカルリンターをAIエージェントから直接呼び出せます。",
    mcpCopy: "JSONをコピー",
    mcpCopied: "コピー完了",
    mcpToolsNote: "6種のstdioツール搭載：get_charts・analyze_keyword・get_rank_history・get_global_reviews・get_ph_launches・lint_store_metadata",
    secPrivNum: "04",
    secPrivTitle: "プライバシー・サポート",
    privacySummary: "Rankrail 1.0.0はアカウント・広告SDK・トラッキングSDKを使用しません。任意で通知を有効にした場合のみ通知配信用に匿名デバイスIDとトークンを扱い、Apple Ads認証情報は端末Keychain内のみに保持されます。",
    supportSummary: "通知設定、MCP連携、JSONバックアップ復元に関するご質問は devluce.studio@gmail.com までご連絡ください。",
    footerTagline: "App Store・Google Play・Product Hunt 3チャネル順位レーダーとASOウェブツール。",
    terminalTitle: "3チャネル・ティッカープレビュー",
    terminalCols: ["アプリ / ローンチ", "CH", "順位", "24H"],
    terminalFoot: "APP STORE 175か国・PLAY TOP 50・PH 4Hステルス対応",
  },
  es: {
    title: "Rankrail — Radar de App Store, Google Play y Product Hunt",
    desc: "Supervisa listas de App Store, rankings de Google Play, palabras clave ASO y lanzamientos de Product Hunt en una app nativa, herramientas web y MCP.",
    eyebrow: "TERMINAL DE CRECIMIENTO MULTICANAL",
    h1: "App Store, Google Play y Product Hunt en un solo carril",
    sub: "Sigue listas en 175 países, descubre oportunidades ASO en un cuadrante 2x2, traduce reseñas en el dispositivo y conecta tus datos por MCP sin crear cuenta.",
    geoLabel: "RESUMEN DEL PRODUCTO",
    geo: "Rankrail combina una app nativa para iOS, iPadOS y macOS, tres herramientas web y un servidor MCP stdio (rankrail-mcp) para rastrear App Store, Google Play y Product Hunt sobre una caché compartida sin cuentas ni redes publicitarias.",
    ctaPrimary: "Abrir 3 herramientas web",
    ctaSecondary: "Configurar MCP",
    releaseLabel: "PREPARACIÓN APPLE UNIVERSAL",
    releaseText: "La app nativa para iOS 17+, iPadOS 17+ y macOS 14+ está en preparación. Usa las 3 utilidades web de inmediato sin iniciar sesión.",
    navTools: "Herramientas",
    navPillars: "Funciones",
    navMcp: "MCP",
    navSupport: "Soporte",
    secToolsNum: "01",
    secToolsTitle: "3 herramientas web en vivo",
    secToolsSub: "Explora listas globales de 3 canales, matriz de 39 países y validador de metadatos directamente en el navegador.",
    launchTool: "Abrir herramienta",
    secPillarsNum: "02",
    secPillarsTitle: "Capacidades clave",
    secPillarsSub: "Precisión editorial de ticker para revisar el mercado en segundos.",
    pillars: [
      {
        title: "Radar global de 3 canales",
        body: "Controla App Store (175 países), Google Play y Product Hunt juntos sin credenciales de consola.",
      },
      {
        title: "Cuadrante ASO 2x2",
        body: "Compara interés frente a dificultad, inspecciona competidores y valida límites de 100 caracteres.",
      },
      {
        title: "Reseñas locales y tarjetas",
        body: "Traduce reseñas con Apple Translation en el dispositivo y exporta tarjetas de hitos 16:9 o 1:1.",
      },
      {
        title: "MCP integrado y utilidades web",
        body: "Conecta Claude Desktop, Cursor o Antigravity mediante rankrail-mcp y usa 3 herramientas directamente en el navegador.",
      },
    ],
    secMcpNum: "03",
    mcpHeading: "Servidor MCP nativo para agentes de IA",
    mcpBody: "Copia un bloque JSON en macOS para consultar listas multicanal, dificultad de palabras clave, historial, reseñas y validación de metadatos desde tu asistente.",
    mcpCopy: "Copiar JSON",
    mcpCopied: "Copiado",
    mcpToolsNote: "Incluye 6 herramientas stdio: get_charts · analyze_keyword · get_rank_history · get_global_reviews · get_ph_launches · lint_store_metadata",
    secPrivNum: "04",
    secPrivTitle: "Privacidad y soporte",
    privacySummary: "Rankrail 1.0.0 no exige cuenta ni incluye SDK publicitarios ni de seguimiento. El token APNs solo se registra si activas alertas opcionales, y las credenciales opcionales de Apple Ads permanecen solo en el llavero Keychain local.",
    supportSummary: "Para ayuda con alertas APNs, MCP en macOS o copias JSON, escribe a devluce.studio@gmail.com.",
    footerTagline: "Radar de 3 canales para App Store, Google Play y Product Hunt con utilidades web ASO.",
    terminalTitle: "VISTA PREVIA DE TICKER MULTICANAL",
    terminalCols: ["APP / LANZAMIENTO", "CH", "PUESTO", "24H"],
    terminalFoot: "175 PAÍSES APP STORE · PLAY TOP 50 · VENTANA PH 4H",
  },
  de: {
    title: "Rankrail — App Store, Google Play & Product Hunt Radar",
    desc: "Verfolge App-Store-Charts, Google-Play-Rankings, ASO-Keywords und Product-Hunt-Launches mit nativer Apple-App, 3 Web-Tools und MCP-Server.",
    eyebrow: "3-KANAL-WACHSTUMSTERMINAL",
    h1: "App Store, Google Play & Product Hunt auf einer Schiene",
    sub: "Überwache 175 Ländercharts, finde Chancen im 2x2-Keyword-Quadranten, übersetze Rezensionen lokal und binde Live-Daten per MCP ohne Konto ein.",
    geoLabel: "PRODUKTÜBERBLICK",
    geo: "Rankrail vereint eine native App für iOS, iPadOS und macOS, drei Browser-Tools und den stdio-MCP-Server rankrail-mcp zur gemeinsamen Analyse von App Store, Google Play und Product Hunt ohne Benutzerkonto oder Werbe-SDKs.",
    ctaPrimary: "3 Web-Tools öffnen",
    ctaSecondary: "MCP-Setup",
    releaseLabel: "APPLE UNIVERSAL IN VORBEREITUNG",
    releaseText: "Die native App für iOS 17+, iPadOS 17+ und macOS 14+ befindet sich in der Veröffentlichungsvorbereitung. Alle 3 Browser-Tools laufen sofort ohne Konto.",
    navTools: "Web-Tools",
    navPillars: "Funktionen",
    navMcp: "MCP",
    navSupport: "Support",
    secToolsNum: "01",
    secToolsTitle: "3 Live-Browser-Tools",
    secToolsSub: "Nutze globale 3-Kanal-Charts, die 39-Länder-Cross-Indexing-Matrix und den Dual-Store-Metadaten-Linter direkt im Browser.",
    launchTool: "Tool öffnen",
    secPillarsNum: "02",
    secPillarsTitle: "Kernfunktionen",
    secPillarsSub: "Schweizer Ticker-Präzision für schnelle Markt-Briefings.",
    pillars: [
      {
        title: "Globales 3-Kanal-Radar",
        body: "Beobachte App Store (175 Länder), Google Play und Product Hunt nebeneinander ohne Store-Login.",
      },
      {
        title: "2x2-Keyword-Quadrant",
        body: "Bewerte Interesse gegen Schwierigkeit, analysiere Konkurrenz-Apps und prüfe 100-Zeichen-Grenzen.",
      },
      {
        title: "Lokale Übersetzung & Karten",
        body: "Übersetze weltweite Bewertungen lokal per Apple Translation und exportiere 16:9- oder 1:1-Karten.",
      },
      {
        title: "Integrierter MCP & Web-Tools",
        body: "Verbinde Claude Desktop, Cursor oder Antigravity über rankrail-mcp und nutze drei Werkzeuge direkt im Browser.",
      },
    ],
    secMcpNum: "03",
    mcpHeading: "Integrierter MCP-Server für KI-Agenten",
    mcpBody: "Kopiere unter macOS eine JSON-Konfiguration, um 3-Kanal-Charts, Keyword-Scores, Verlauf, Bewertungen und lokalen Metadaten-Check direkt abzurufen.",
    mcpCopy: "JSON kopieren",
    mcpCopied: "Kopiert",
    mcpToolsNote: "6 stdio-Tools enthalten: get_charts · analyze_keyword · get_rank_history · get_global_reviews · get_ph_launches · lint_store_metadata",
    secPrivNum: "04",
    secPrivTitle: "Datenschutz & Support",
    privacySummary: "Rankrail 1.0.0 benötigt kein Konto und verzichtet auf Werbe- sowie Tracking-SDKs. Ein APNs-Gerätetoken wird ausschließlich bei optional aktivierten Push-Alarmen verarbeitet; Apple-Ads-Daten bleiben lokal im Keychain.",
    supportSummary: "Fragen zu APNs-Alarmen, macOS-MCP oder JSON-Backups beantworten wir unter devluce.studio@gmail.com.",
    footerTagline: "3-Kanal-Radar für App Store, Google Play & Product Hunt sowie ASO-Web-Tools.",
    terminalTitle: "LIVE 3-KANAL-TICKER-VORSCHAU",
    terminalCols: ["APP / LAUNCH", "CH", "RANG", "24H"],
    terminalFoot: "175 LÄNDER APP STORE · PLAY TOP 50 · PH 4H STEALTH",
  },
  "zh-hant": {
    title: "Rankrail — App Store、Google Play 與 Product Hunt 排名雷達",
    desc: "以原生 Apple 應用、三款線上工具與 MCP 伺服器同步追蹤 App Store 榜單、Google Play 排名、ASO 關鍵字與 Product Hunt 發佈。",
    eyebrow: "三通道獨立開發成長終端",
    h1: "App Store、Google Play 與 Product Hunt 匯聚於單一軌道",
    sub: "免登入即可追蹤 175 國榜單、使用 2x2 關鍵字機會象限、裝置端翻譯評論，並透過 MCP 串接 AI 工作流。",
    geoLabel: "產品簡介",
    geo: "Rankrail 整合 iOS、iPadOS、macOS 原生應用、三款瀏覽器工具與 stdio MCP 伺服器（rankrail-mcp），以共享快取架構追蹤 App Store、Google Play 與 Product Hunt 排名，零帳號、零廣告 SDK、零追蹤 SDK。",
    ctaPrimary: "開啟三款線上工具",
    ctaSecondary: "MCP 設定",
    releaseLabel: "APPLE UNIVERSAL 上架準備中",
    releaseText: "iOS 17+、iPadOS 17+ 與 macOS 14+ 原生應用正在準備發佈。三款瀏覽器線上工具免登入即可立即體驗。",
    navTools: "線上工具",
    navPillars: "核心功能",
    navMcp: "MCP",
    navSupport: "支援",
    secToolsNum: "01",
    secToolsTitle: "三款即時瀏覽器工具",
    secToolsSub: "直接在瀏覽器開啟三通道全球榜單、App Store 39 國跨區索引表與雙商店中繼資料檢查器。",
    launchTool: "開啟工具",
    secPillarsNum: "02",
    secPillarsTitle: "四大核心能力",
    secPillarsSub: "以瑞士行情表般的精準版面掌握每日排名與關鍵字動向。",
    pillars: [
      {
        title: "三通道全球榜單雷達",
        body: "無須商店帳號密碼，同步監控 App Store 175 國、Google Play 與 Product Hunt 排名。",
      },
      {
        title: "2x2 關鍵字機會象限",
        body: "視覺化關注度與難度分數、檢視前 10 競品並檢查 App Store 100 字元上限。",
      },
      {
        title: "裝置端評論翻譯與卡片",
        body: "使用 Apple Translation 本機翻譯各國評論，匯出 16:9 與 1:1 里程碑卡片。",
      },
      {
        title: "內建 MCP 與三款線上工具",
        body: "透過 rankrail-mcp 連接 Claude Desktop、Cursor、Antigravity，並直接在瀏覽器使用線上工具。",
      },
    ],
    secMcpNum: "03",
    mcpHeading: "專為 AI 代理打造的內建 MCP 伺服器",
    mcpBody: "在 macOS 一鍵複製設定 JSON，即可在 AI 助理中查詢三通道榜單、關鍵字分數、歷史排名、多國評論與本機中繼資料檢查。",
    mcpCopy: "複製 JSON",
    mcpCopied: "已複製",
    mcpToolsNote: "內建 6 項 stdio 工具：get_charts · analyze_keyword · get_rank_history · get_global_reviews · get_ph_launches · lint_store_metadata",
    secPrivNum: "04",
    secPrivTitle: "隱私與技術支援",
    privacySummary: "Rankrail 1.0.0 不要求註冊帳號，亦不含廣告聯播網或追蹤 SDK。僅在您主動開啟推播提醒時，才使用匿名裝置識別碼與 APNs 權杖提供通知功能；選用 Apple Ads 憑證僅保存於本機 Keychain。",
    supportSummary: "如需推播設定、macOS MCP 串接或 JSON 備份還原協助，請聯繫 devluce.studio@gmail.com。",
    footerTagline: "App Store、Google Play 與 Product Hunt 三通道排名雷達與 ASO 線上工具。",
    terminalTitle: "三通道即時行情預覽",
    terminalCols: ["應用 / 新品", "通道", "排名", "24H"],
    terminalFoot: "175 國 APP STORE · PLAY TOP 50 · PH 4H 隱匿時段",
  },
};

const TOOL_META = {
  charts: {
    badge: "LIVE RSS + API",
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
        seoTitle: "3-Channel App Store, Play & PH Chart Explorer | Rankrail",
        metaDesc: "Inspect live App Store charts across major markets, Google Play Top 50 rankings, and daily Product Hunt leaderboards from one browser dashboard.",
        uiTitle: "3-Channel Global Chart & Launch Explorer",
        uiDesc: "Browse live App Store (Top 50 / Genre), Google Play, and daily Product Hunt rankings with country filters, instant search, and custom Rankrail API endpoint support.",
      },
      ko: {
        seoTitle: "3채널 글로벌 차트·런치 탐색기 | Rankrail",
        metaDesc: "국가별 App Store 차트, Google Play Top 50 순위, Product Hunt 일간 런치 보드를 브라우저에서 로그인 없이 바로 조회하세요.",
        uiTitle: "3채널 글로벌 차트 & 런치 탐색기",
        uiDesc: "로그인 없이 App Store 실시간 공개 RSS 차트, Google Play Top 50, Product Hunt 일간 런치 순위를 국가·카테고리별로 탐색하고 커스텀 Rankrail API 엔드포인트를 연결할 수 있습니다.",
      },
      ja: {
        seoTitle: "3チャネル世界チャート・ローンチ探索 | Rankrail",
        metaDesc: "世界各国のApp Storeチャート、Google Play Top 50、Product Huntの最新順位をブラウザから即座に確認できます。",
        uiTitle: "3チャネル世界チャート・ローンチ探索ツール",
        uiDesc: "ログイン不要でApp Store公開RSSチャート、Google Play、Product Huntの日次ランキングを国・カテゴリ別に閲覧できます。",
      },
      es: {
        seoTitle: "Explorador de Listas en 3 Canales | Rankrail",
        metaDesc: "Revisa rankings actualizados de App Store, Google Play y Product Hunt por país y categoría directamente desde el navegador.",
        uiTitle: "Explorador Global de Listas en 3 Canales",
        uiDesc: "Consulta listas en vivo de App Store, Google Play y el tablero diario de Product Hunt por país y categoría sin iniciar sesión.",
      },
      de: {
        seoTitle: "3-Kanal-Chart- & Launch-Explorer | Rankrail",
        metaDesc: "Prüfe internationale App-Store-Charts, Google-Play-Rankings und tägliche Product-Hunt-Launches direkt im Browser.",
        uiTitle: "3-Kanal-Chart- & Launch-Explorer",
        uiDesc: "Durchsuche aktuelle App-Store-Charts, Google-Play-Listen und Product-Hunt-Tagesranglisten ohne Anmeldung.",
      },
      "zh-hant": {
        seoTitle: "三通道全球榜單與新品探索器 | Rankrail",
        metaDesc: "在瀏覽器即時查詢全球 App Store 榜單、Google Play 前 50 名與 Product Hunt 每日排行。",
        uiTitle: "三通道全球榜單與新品探索器",
        uiDesc: "免登入瀏覽各國 App Store 即時榜單、Google Play 與 Product Hunt 每日新品排行，並支援自訂 Rankrail API 端點。",
      },
    },
  },
  localizations: {
    badge: "0B STATIC JS",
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
        seoTitle: "App Store 39-Country Cross-Indexing Matrix | Rankrail",
        metaDesc: "Check primary and secondary App Store search index locales across 39 storefronts and calculate total indexable ASO keyword slots.",
        uiTitle: "App Store 39-Country Cross-Indexing Matrix",
        uiDesc: "Select any of 39 App Store countries or run a reverse locale lookup to see every primary and secondary locale indexed for search and total keyword character slots.",
      },
      ko: {
        seoTitle: "App Store 39개국 로컬라이제이션 교차 색인 표 | Rankrail",
        metaDesc: "39개국 App Store 검색 색인 언어(1차·2차 로캘) 조합과 총 키워드 슬롯 수를 인터랙티브 매트릭스로 즉시 확인하세요.",
        uiTitle: "App Store 39개국 교차 색인 매트릭스 체커",
        uiDesc: "39개국 중 원하는 국가를 선택하거나 로캘 역방향 조회를 실행하면 App Store가 함께 색인하는 추가 로캘과 총 키워드 글자 슬롯(예: 미국 최대 1,000자)을 즉시 계산합니다.",
      },
      ja: {
        seoTitle: "App Store 39か国交差インデックス表 | Rankrail",
        metaDesc: "39か国のApp Store検索で参照される一次・二次ロケールと総キーワード枠をブラウザ内で即座に確認できます。",
        uiTitle: "App Store 39か国 交差インデックス表",
        uiDesc: "国を選ぶだけでApp Store検索に同時インデックスされる主要・副次ロケールの組み合わせと合計キーワード文字枠を即座に確認できます。",
      },
      es: {
        seoTitle: "Matriz de Localización Cruzada App Store | Rankrail",
        metaDesc: "Consulta qué idiomas secundarios indexa cada país en App Store entre 39 mercados y calcula tus ranuras totales de palabras clave ASO.",
        uiTitle: "Matriz de Localización Cruzada (39 Países)",
        uiDesc: "Elige cualquiera de 39 países o busca por idioma para ver todos los locales primarios y secundarios indexados por App Store y el total de caracteres disponibles.",
      },
      de: {
        seoTitle: "App Store 39-Länder Cross-Indexing Matrix | Rankrail",
        metaDesc: "Prüfe primäre und sekundäre App-Store-Suchsprachen in 39 Ländern und berechne deine gesamte ASO-Keyword-Kapazität lokal.",
        uiTitle: "App-Store-Cross-Indexing-Matrix (39 Länder)",
        uiDesc: "Wähle ein Land aus oder nutze die umgekehrte Sprachsuche, um alle mitindexierten App-Store-Sprachen und die gesamten Keyword-Zeichenslots zu berechnen.",
      },
      "zh-hant": {
        seoTitle: "App Store 39 國跨區本地化索引檢查器 | Rankrail",
        metaDesc: "即時查詢 39 國 App Store 搜尋索引的主次語系對應表與總關鍵字字元槽位，最佳化全球 ASO 配置。",
        uiTitle: "App Store 39 國跨區索引對照表",
        uiDesc: "選擇 39 個國家或反向查詢語系，立即查看 App Store 同時收錄的主要與次要語系及總關鍵字字元上限。",
      },
    },
  },
  "metadata-linter": {
    badge: "0B STATIC JS",
    appName: "Rankrail Dual-Store Metadata Linter",
    shortLabel: {
      en: "Metadata Linter",
      ko: "메타데이터 린터",
      ja: "メタデータリンター",
      es: "Validador ASO",
      de: "Metadaten-Linter",
      "zh-hant": "中繼資料檢查器",
    },
    locales: {
      en: {
        seoTitle: "App Store & Google Play Metadata Linter | Rankrail",
        metaDesc: "Check App Store 30/30/170/100-char/4000 and Google Play 30/80/4000 limits, highlight duplicate keywords, and catch policy warnings locally.",
        uiTitle: "App Store & Google Play 6-Locale Metadata Linter",
        uiDesc: "Validate App Store (Title 30, Subtitle 30, Promo 170, Keywords 100 characters, Description 4000) and Google Play (30/80/4000) limits, highlight cross-field duplicates, and clean keyword strings in one click.",
      },
      ko: {
        seoTitle: "App Store·Google Play 메타데이터 린터 | Rankrail",
        metaDesc: "App Store(30/30/170/100자/4000)와 Google Play(30/80/4000) 글자 수 검증, 중복 키워드 하이라이트, 정책 주의어 점검을 로컬에서 즉시 실행하세요.",
        uiTitle: "양대 스토어 6개 로캘 메타데이터 린터",
        uiDesc: "App Store(제목 30·부제 30·프로모션 170·키워드 100자·설명 4,000자)와 Google Play(30·80·4,000자) 글자 수를 실시간 점검하고, 중복 단어 하이라이트·금지어 탐지·1클릭 키워드 정리를 브라우저 로컬에서 수행합니다.",
      },
      ja: {
        seoTitle: "App Store・Google Play メタデータリンター | Rankrail",
        metaDesc: "App Store（30/30/170/100文字/4000）とGoogle Playの文字数上限チェック、重複語ハイライト、ポリシー確認をブラウザ内で即実行。",
        uiTitle: "App Store・Google Play 6ロケール・メタデータリンター",
        uiDesc: "App Store（タイトル30・サブタイトル30・プロモ170・キーワード100文字・説明4000）とGoogle Play（30/80/4000）の文字数検証、重複ハイライト、1クリック整理に対応します。",
      },
      es: {
        seoTitle: "Validador de Metadatos App Store y Play | Rankrail",
        metaDesc: "Valida límites de App Store (30/30/170/100 caracteres/4000) y Google Play (30/80/4000), detecta duplicados y revisa alertas locales.",
        uiTitle: "Validador de Metadatos en 6 Idiomas",
        uiDesc: "Comprueba límites de App Store (30/30/170/100 caracteres/4000) y Google Play (30/80/4000), resalta palabras repetidas y optimiza tus palabras clave en un clic.",
      },
      de: {
        seoTitle: "App Store & Google Play Metadaten-Linter | Rankrail",
        metaDesc: "Prüfe App-Store- (30/30/170/100 Zeichen/4000) und Google-Play-Limits (30/80/4000), markiere Duplikate und erkenne Richtlinienhinweise lokal.",
        uiTitle: "App Store & Google Play 6-Sprachen Metadaten-Linter",
        uiDesc: "Kontrolliere App-Store- (30/30/170/100 Zeichen/4000) und Google-Play-Zeichenlimits (30/80/4000), markiere doppelte Wörter und bereinige Keywords per Klick.",
      },
      "zh-hant": {
        seoTitle: "App Store 與 Google Play 中繼資料檢查器 | Rankrail",
        metaDesc: "在瀏覽器即時檢查 App Store（30/30/170/100字/4000）與 Google Play（30/80/4000）字數上限、重複詞彙標記與審核風險詞。",
        uiTitle: "雙商店 6 語系中繼資料檢查器",
        uiDesc: "即時驗證 App Store（標題 30、副標題 30、宣傳 170、關鍵字 100 字元、說明 4000）與 Google Play（30/80/4000）上限，標示重複字詞並一鍵最佳化。",
      },
    },
  },
};

function renderTickerBar() {
  return `  <div class="rr-ticker" aria-label="3-Channel Telemetry Strip">
    <div class="rr-ticker__inner">
      <div class="rr-ticker__track">
        <span class="rr-ticker__item"><span class="rr-dot rr-dot--apple" aria-hidden="true"></span><span>APP STORE</span><span class="rr-ticker__muted">175 COUNTRIES</span><span class="rr-ticker__up">TOP 100 / GENRE 99</span></span>
        <span class="rr-ticker__item"><span class="rr-dot rr-dot--play" aria-hidden="true"></span><span>GOOGLE PLAY</span><span class="rr-ticker__muted">REGIONAL CHARTS</span><span class="rr-ticker__up">TOP 50</span></span>
        <span class="rr-ticker__item"><span class="rr-dot rr-dot--ph" aria-hidden="true"></span><span>PRODUCT HUNT</span><span class="rr-ticker__muted">DAILY LAUNCHES</span><span class="rr-ticker__hot">STEALTH 00–04 PT</span></span>
      </div>
      <span class="rr-ticker__muted">ZERO LOGIN · LOCAL BACKUP · MCP STDIO</span>
    </div>
  </div>`;
}

function renderFontsHead() {
  return `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700&family=Geist+Mono:wght@500;600;700&family=Manrope:wght@500;600;700&display=swap" />`;
}

function renderHeader(langKey, activeCtx) {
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
    navHtml = `        <a class="rr-nav__link" href="#workbench-tool">${escHtml(L.navTools)}</a>
        <a class="rr-nav__link rr-nav__link--desktop" href="#pillars">${escHtml(L.navPillars)}</a>
        <a class="rr-nav__link rr-nav__link--desktop" href="#mcp">${escHtml(L.navMcp)}</a>
        <a class="rr-nav__link rr-nav__link--desktop" href="${suppHref}">${escHtml(L.navSupport)}</a>`;
  } else if (activeCtx === "policy") {
    navHtml = `        <a class="rr-nav__link" href="${mainHref}">Rankrail</a>
        <a class="rr-nav__link rr-nav__link--desktop" href="${chartsHref}">${escHtml(L.navTools)}</a>
        <a class="rr-nav__link" href="${privHref}">${escHtml(U.privacy)}</a>
        <a class="rr-nav__link" href="${suppHref}">${escHtml(U.support)}</a>`;
  } else {
    navHtml = `        <a class="rr-nav__link rr-nav__link--desktop" href="${mainHref}">Rankrail</a>
        <a class="rr-nav__link" href="${chartsHref}"${activeCtx === "charts" ? ' aria-current="page"' : ""}>${escHtml(TOOL_META.charts.shortLabel[langKey])}</a>
        <a class="rr-nav__link" href="${locHref}"${activeCtx === "localizations" ? ' aria-current="page"' : ""}>${escHtml(TOOL_META.localizations.shortLabel[langKey])}</a>
        <a class="rr-nav__link" href="${lintHref}"${activeCtx === "metadata-linter" ? ' aria-current="page"' : ""}>${escHtml(TOOL_META["metadata-linter"].shortLabel[langKey])}</a>`;
  }

  return `  <header class="rr-header">
    <div class="rr-wrap rr-header__inner">
      <div class="rr-crumb">
        <a class="rr-crumb__hub" href="${hubPath(langKey)}">
          ${renderBrandMarkSvg(20, "v3-brand__svg")}
          <span>DevLuce</span>
        </a>
        <span class="rr-crumb__sep" aria-hidden="true">/</span>
        <a class="rr-crumb__app" href="${mainHref}">
          <img class="rr-crumb__icon" src="/assets/icons/rankrail-192.png" alt="Rankrail icon" width="192" height="192" />
          <span>Rankrail</span>
        </a>
      </div>
      <nav class="rr-nav" aria-label="Rankrail navigation">
${navHtml}
        <button type="button" class="rr-theme-btn" data-rr-theme-toggle aria-pressed="false" aria-label="Toggle Blueprint Terminal dark theme">TERMINAL</button>
      </nav>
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
  <meta name="theme-color" content="#F6F7F9" />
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

  const toolsCardsHtml = RANKRAIL_TOOLS.map((toolId, idx) => {
    const meta = TOOL_META[toolId];
    const loc = meta.locales[langKey];
    const href = rankrailToolPath(toolId, langKey);
    return `          <article class="rr-tool-card">
            <div>
              <div class="rr-tool-card__top">
                <span class="rr-tool-card__idx">TOOL 0${idx + 1}</span>
                <span class="rr-badge">${escHtml(meta.badge)}</span>
              </div>
              <h3>${escHtml(loc.uiTitle)}</h3>
              <p>${escHtml(loc.uiDesc)}</p>
            </div>
            <div class="rr-tool-card__foot">
              <span class="rr-mono" style="font-size:11.5px;color:var(--rr-muted);">${escHtml(rankrailToolPath(toolId, langKey))}</span>
              <a class="rr-btn rr-btn--primary rr-btn--sm" href="${href}">${escHtml(L.launchTool)}</a>
            </div>
          </article>`;
  }).join("\n");

  const pillarsHtml = L.pillars
    .map(
      (p, idx) => `          <article class="rr-pillar">
            <div class="rr-pillar__k">0${idx + 1}</div>
            <h3>${escHtml(p.title)}</h3>
            <p>${escHtml(p.body)}</p>
          </article>`
    )
    .join("\n");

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
${renderTickerBar()}
${renderHeader(langKey, "landing")}

  <main id="main">
    <section class="rr-hero" aria-labelledby="rr-h1">
      <div class="rr-wrap rr-hero__grid">
        <div>
          <div class="rr-eyebrow">
            <span class="rr-dot rr-dot--apple" aria-hidden="true"></span>
            <span class="rr-dot rr-dot--play" aria-hidden="true"></span>
            <span class="rr-dot rr-dot--ph" aria-hidden="true"></span>
            <span>${escHtml(L.eyebrow)}</span>
          </div>
          <h1 id="rr-h1">${escHtml(L.h1)}</h1>
          <p class="rr-hero__sub">${escHtml(L.sub)}</p>
          <div class="rr-cta-row">
            <a class="rr-btn rr-btn--primary" href="#workbench-tool">${escHtml(L.ctaPrimary)}</a>
            <a class="rr-btn" href="${rankrailToolPath("charts", langKey)}">${escHtml(TOOL_META.charts.shortLabel[langKey])}</a>
            <a class="rr-btn" href="#mcp">${escHtml(L.ctaSecondary)}</a>
          </div>
          <div class="rr-release-strip" role="note">
            <strong>${escHtml(L.releaseLabel)}</strong>
            <span>${escHtml(L.releaseText)}</span>
          </div>
        </div>

        <aside class="rr-terminal" aria-label="${escHtml(L.terminalTitle)}">
          <div class="rr-terminal__bar">
            <span class="rr-terminal__brand">
              <img src="/rankrail/assets/splash-mark-512.png" alt="Rankrail rail mark" width="512" height="512" />
              <span>${escHtml(L.terminalTitle)}</span>
            </span>
            <span class="rr-ticker__up">LIVE RAIL</span>
          </div>
          <table class="rr-terminal__table">
            <thead>
              <tr>
                <th>${escHtml(L.terminalCols[0])}</th>
                <th>${escHtml(L.terminalCols[1])}</th>
                <th class="rr-terminal__num">${escHtml(L.terminalCols[2])}</th>
                <th class="rr-terminal__num">${escHtml(L.terminalCols[3])}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Productivity · US</strong><div class="rr-app-cell__dev">App Store Top 100</div></td>
                <td><span class="rr-dot rr-dot--apple" title="App Store"></span></td>
                <td class="rr-terminal__num">#14</td>
                <td class="rr-terminal__num"><span class="rr-delta rr-delta--up">+18▲</span></td>
              </tr>
              <tr>
                <td><strong>Utilities · KR</strong><div class="rr-app-cell__dev">Google Play Top 50</div></td>
                <td><span class="rr-dot rr-dot--play" title="Google Play"></span></td>
                <td class="rr-terminal__num">#09</td>
                <td class="rr-terminal__num"><span class="rr-delta rr-delta--up">+11▲</span></td>
              </tr>
              <tr>
                <td><strong>Daily Launch · Global</strong><div class="rr-app-cell__dev">Product Hunt Board</div></td>
                <td><span class="rr-dot rr-dot--ph" title="Product Hunt"></span></td>
                <td class="rr-terminal__num">#02</td>
                <td class="rr-terminal__num"><span class="rr-delta rr-delta--new">418▲</span></td>
              </tr>
              <tr>
                <td><strong>Keyword Quadrant · JP</strong><div class="rr-app-cell__dev">INT 74 · DIF 28</div></td>
                <td><span class="rr-dot rr-dot--apple" title="App Store"></span></td>
                <td class="rr-terminal__num">SW</td>
                <td class="rr-terminal__num"><span class="rr-delta rr-delta--up">OPP 82</span></td>
              </tr>
            </tbody>
          </table>
          <div class="rr-terminal__foot">
            <span>${escHtml(L.terminalFoot)}</span>
            <span>com.devluce.rankrail</span>
          </div>
        </aside>
      </div>
    </section>

    <section class="rr-band" aria-label="${escHtml(L.geoLabel)}">
      <div class="rr-wrap">
        <div class="rr-geo">
          <span class="rr-geo__label">${escHtml(L.geoLabel)}</span>
          ${escHtml(L.geo)}
        </div>
      </div>
    </section>

    <section class="rr-band rr-band--surface" id="workbench-tool" aria-labelledby="rr-tools-heading">
      <div class="rr-wrap">
        <div class="rr-sec-head">
          <h2 id="rr-tools-heading"><span class="rr-sec-head__num">${escHtml(L.secToolsNum)}</span>${escHtml(L.secToolsTitle)}</h2>
          <p>${escHtml(L.secToolsSub)}</p>
        </div>
        <div class="rr-tools-grid">
${toolsCardsHtml}
        </div>
      </div>
    </section>

    <section class="rr-band" id="pillars" aria-labelledby="rr-pillars-heading">
      <div class="rr-wrap">
        <div class="rr-sec-head">
          <h2 id="rr-pillars-heading"><span class="rr-sec-head__num">${escHtml(L.secPillarsNum)}</span>${escHtml(L.secPillarsTitle)}</h2>
          <p>${escHtml(L.secPillarsSub)}</p>
        </div>
        <div class="rr-pillars">
${pillarsHtml}
        </div>
      </div>
    </section>

    <section class="rr-band rr-band--surface" id="mcp" aria-labelledby="rr-mcp-heading">
      <div class="rr-wrap">
        <div class="rr-sec-head">
          <h2 id="rr-mcp-heading"><span class="rr-sec-head__num">${escHtml(L.secMcpNum)}</span>${escHtml(L.mcpHeading)}</h2>
          <span class="rr-badge rr-badge--accent">rankrail-mcp · Node 22 stdio</span>
        </div>
        <div class="rr-mcp" data-rr-mcp>
          <div>
            <p style="margin:0 0 12px;color:var(--rr-secondary);">${escHtml(L.mcpBody)}</p>
            <p class="rr-mono" style="margin:0;font-size:12px;color:var(--rr-muted);">${escHtml(L.mcpToolsNote)}</p>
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
        <div class="rr-sec-head">
          <h2 id="rr-priv-heading"><span class="rr-sec-head__num">${escHtml(L.secPrivNum)}</span>${escHtml(L.secPrivTitle)}</h2>
          <a class="rr-mono" style="font-size:13px;color:var(--rr-accent);" href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
        </div>
        <div class="rr-pillars">
          <article class="rr-pillar">
            <h3>${escHtml(U.privacyPolicy)}</h3>
            <p style="margin-bottom:12px;">${escHtml(L.privacySummary)}</p>
            <a class="rr-btn rr-btn--sm" href="${privacyPath("rankrail", langKey)}">${escHtml(U.privacyPolicy)}</a>
          </article>
          <article class="rr-pillar">
            <h3>${escHtml(U.support)}</h3>
            <p style="margin-bottom:12px;">${escHtml(L.supportSummary)}</p>
            <a class="rr-btn rr-btn--sm" href="${supportPath("rankrail", langKey)}">${escHtml(U.support)}</a>
          </article>
        </div>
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
      ? "Rankrail 개인정보처리방침: 무로그인·로컬 저장, 알림 Opt-In 시 기기 토큰 App Functionality 처리 및 Apple Ads 로컬 Keychain 보관 원칙."
      : "Rankrail Privacy Policy: no accounts, local storage, optional APNs token solely for App Functionality alerts, and local Apple Ads Keychain."
    : isKo
      ? "Rankrail 고객지원: 3채널 워치리스트, APNs 순위 알림, macOS MCP 설정, JSON 백업 복원 및 웹 도구 3종 사용 안내."
      : "Rankrail Support: 3-channel watchlists, APNs rank alerts, macOS MCP setup, local JSON backup restore, and 3 browser ASO tools.";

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
        <span class="rr-badge">EFFECTIVE ${EFFECTIVE_DATE_EN} · VERSION 1.0.0</span>
        <h1>Rankrail Privacy Policy</h1>
        <p style="margin:0;color:var(--rr-secondary);">Built without user accounts, ad networks, or tracking SDKs. This policy separates local-only data from optional alert delivery.</p>
      </div>

      <section class="rr-doc-section">
        <h2>1. No Accounts, Zero Ad Networks &amp; Zero Tracking</h2>
        <p>Rankrail (<code>com.devluce.rankrail</code>) does not require registration, login, or store console passwords. The app and web tools contain zero third-party advertising networks, zero IDFA or App Tracking Transparency (ATT) tracking, and zero cross-app profiling.</p>
      </section>

      <section class="rr-doc-section">
        <h2>2. Data Stored Strictly Locally on Your Device</h2>
        <ul>
          <li><strong>Watchlists, keyword sets, and cached history</strong> are stored locally on your device using SwiftData and can be exported or restored anytime as local JSON files.</li>
          <li><strong>Optional Apple Ads credentials</strong> (if you choose to connect your own account for official popularity scores) are stored strictly in your device's local Apple Keychain and are never transmitted to Rankrail servers.</li>
          <li><strong>On-device review translation</strong> uses Apple's native Translation framework (iOS 18+ / macOS 15+). Review text is not sent to third-party translation APIs.</li>
          <li><strong>Web Tools 2 &amp; 3</strong> (39-Country Cross-Indexing Matrix and Metadata Linter) execute 100% locally in your browser with zero bytes uploaded.</li>
        </ul>
      </section>

      <section class="rr-doc-section">
        <h2>3. Public Cache Queries &amp; Optional APNs Push Alerts (App Functionality)</h2>
        <p>To protect your device from rate limits, chart and keyword lookups query a shared public cache API. For users who explicitly opt into rank push notifications, Rankrail separates notification data strictly for <strong>App Functionality</strong>:</p>
        <table class="rr-doc-table">
          <thead>
            <tr>
              <th>Data Element</th>
              <th>When Transmitted</th>
              <th>Purpose &amp; Retention</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Public chart / keyword query parameters</td>
              <td>When browsing charts or analyzing a keyword</td>
              <td>Returns shared public store rankings; not linked to personal identity.</td>
            </tr>
            <tr>
              <td>Anonymous device UUID &amp; APNs push token</td>
              <td><strong>Opt-In only</strong> (when you enable push alerts)</td>
              <td><strong>App Functionality only</strong>: delivers your chosen rank alerts (new country, Top 10, +10 jump, Product Hunt milestones) with quiet hours. Deleted immediately when alerts are turned off or removed.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="rr-doc-section">
        <h2>4. Your Controls &amp; Contact</h2>
        <p>You can delete local watchlists, remove optional Apple Ads Keychain credentials, or disable push alerts directly inside Rankrail Settings at any time. For privacy questions or deletion requests, email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>
      </section>`;
  } else if (isPrivacy && isKo) {
    bodyHtml = `      <div class="rr-doc-head">
        <span class="rr-badge">시행일 ${EFFECTIVE_DATE_KO} · 버전 1.0.0</span>
        <h1>Rankrail 개인정보처리방침</h1>
        <p style="margin:0;color:var(--rr-secondary);">계정 가입, 광고 네트워크, 추적 SDK 없이 설계되었습니다. 로컬 전용 데이터와 선택적 알림 Opt-In 처리 범위를 정직하게 분리해 안내합니다.</p>
      </div>

      <section class="rr-doc-section">
        <h2>1. 무로그인·무광고·무추적 원칙</h2>
        <p>Rankrail(<code>com.devluce.rankrail</code>)은 회원가입, 로그인, 스토어 콘솔 비밀번호를 요구하지 않습니다. 앱과 웹 도구 모두 서드파티 광고 SDK, IDFA/ATT 추적, 타 앱 간 행태 프로파일링을 포함하지 않습니다.</p>
      </section>

      <section class="rr-doc-section">
        <h2>2. 기기 로컬에만 보관되는 데이터</h2>
        <ul>
          <li><strong>워치리스트, 키워드 목록, 오프라인 캐시</strong>는 사용자 기기 내 SwiftData에 저장되며 언제든 로컬 JSON 파일로 내보내거나 복원할 수 있습니다.</li>
          <li><strong>선택적 Apple Ads 자격증명</strong>(공식 검색 인기도 확인을 위해 사용자가 직접 연결한 경우)은 기기 로컬 Apple Keychain에만 저장되며 Rankrail 백엔드 서버로 전송되지 않습니다.</li>
          <li><strong>글로벌 리뷰 번역</strong>은 iOS 18+ / macOS 15+의 Apple 기본 온디바이스 Translation 프레임워크를 사용하며 외부 번역 서버로 텍스트를 전송하지 않습니다.</li>
          <li><strong>웹 도구 2·3종</strong>(39개국 교차 색인 매트릭스, 메타데이터 린터)은 100% 브라우저 내부 정적 JS로 동작하며 서버로 0바이트를 전송합니다.</li>
        </ul>
      </section>

      <section class="rr-doc-section">
        <h2>3. 공유 캐시 조회 및 선택적 APNs 알림 Opt-In (App Functionality)</h2>
        <p>공개 스토어 차트 및 키워드 조회는 공유 캐시 API를 통해 처리됩니다. 사용자가 <strong>직접 푸시 알림(Opt-In)을 켠 경우에만</strong> 아래 기기 토큰 정보가 오직 앱 기능 제공(App Functionality) 목적으로만 사용됩니다.</p>
        <table class="rr-doc-table">
          <thead>
            <tr>
              <th>항목</th>
              <th>전송 시점</th>
              <th>처리 목적 및 보유 원칙</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>공개 차트·키워드 조회 요청</td>
              <td>차트 탐색 또는 키워드 분석 실행 시</td>
              <td>공유 캐시에서 공개 스토어 순위 응답 반환 (개인 식별 정보 미연결).</td>
            </tr>
            <tr>
              <td>익명 기기 UUID 및 APNs 푸시 토큰</td>
              <td><strong>알림 Opt-In 시에만</strong></td>
              <td><strong>App Functionality(앱 기능 제공) 전용</strong>: 사용자가 설정한 신규 국가 진입, Top 10, +10 급등, Product Hunt 마일스톤 알림 및 방해금지 시간 적용 목적. 알림 해제·추적 삭제 시 즉시 제거됩니다.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="rr-doc-section">
        <h2>4. 이용자 통제 및 문의처</h2>
        <p>Rankrail 설정 화면에서 로컬 데이터 초기화, Keychain 자격증명 삭제, 푸시 알림 해제를 언제든 직접 수행할 수 있습니다. 개인정보 관련 문의는 <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>로 연락해 주세요.</p>
      </section>`;
  } else if (!isPrivacy && !isKo) {
    bodyHtml = `      <div class="rr-doc-head">
        <span class="rr-badge">SUPPORT · COM.DEVLUCE.RANKRAIL</span>
        <h1>Rankrail Support &amp; Setup Guide</h1>
        <p style="margin:0;color:var(--rr-secondary);">Help for 3-channel watchlists, macOS MCP configuration, APNs alerts, local JSON backups, and our 3 browser ASO utilities.</p>
      </div>

      <section class="rr-doc-section">
        <h2>Direct Support Contact</h2>
        <p>Email DevLuce Studio at <a href="mailto:${SUPPORT_EMAIL}"><strong>${SUPPORT_EMAIL}</strong></a>. Please include your OS version (iOS / iPadOS / macOS / Browser) and which channel or web tool you are using.</p>
        <p><strong>Release Status:</strong> The native iOS 17+, iPadOS 17+, and macOS 14+ Universal app is currently in release preparation. All three browser tools (<a href="/rankrail/tools/charts/">Charts</a>, <a href="/rankrail/tools/localizations/">39-Country Matrix</a>, <a href="/rankrail/tools/metadata-linter/">Metadata Linter</a>) are live today.</p>
      </section>

      <section class="rr-doc-section">
        <h2>Common Questions</h2>
        <details class="rr-faq-item" open>
          <summary>How do I connect a custom Rankrail API endpoint in the Charts Web Tool?</summary>
          <div class="rr-faq-item__body">Pass <code>?api=https://your-endpoint</code> in the URL or open the API Endpoint bar inside <a href="/rankrail/tools/charts/">/rankrail/tools/charts/</a>. Without a custom endpoint, App Store charts fetch directly from official public Apple iTunes RSS feeds with an offline snapshot fallback.</div>
        </details>
        <details class="rr-faq-item">
          <summary>How does macOS MCP integration work with Claude Desktop, Cursor, or Antigravity?</summary>
          <div class="rr-faq-item__body">Rankrail ships with <code>rankrail-mcp</code> (Node 22 stdio). Copy the JSON snippet on the <a href="/rankrail/#mcp">Rankrail home page</a> into your MCP client config to query live charts, keyword scores, rank history, reviews, Product Hunt launches, and local metadata linting.</div>
        </details>
        <details class="rr-faq-item">
          <summary>Does App Store count Keywords by characters or UTF-8 bytes?</summary>
          <div class="rr-faq-item__body">Apple App Store Connect enforces a <strong>100-character</strong> limit for the Keywords field across all languages (including Korean, Japanese, and Chinese). Our <a href="/rankrail/tools/metadata-linter/">Metadata Linter</a> checks exact Unicode character counts while showing UTF-8 byte length as reference telemetry.</div>
        </details>
        <details class="rr-faq-item">
          <summary>How do I back up or restore my watchlist?</summary>
          <div class="rr-faq-item__body">In Rankrail Settings, use JSON Export to save your watchlist groups, keywords, and alert rules locally, and JSON Import to restore them on any device without creating an account.</div>
        </details>
      </section>`;
  } else {
    bodyHtml = `      <div class="rr-doc-head">
        <span class="rr-badge">고객지원 · COM.DEVLUCE.RANKRAIL</span>
        <h1>Rankrail 고객지원 및 설정 가이드</h1>
        <p style="margin:0;color:var(--rr-secondary);">3채널 워치리스트, macOS MCP 연동, APNs 순위 알림, 로컬 JSON 백업 및 브라우저 웹 도구 3종 안내입니다.</p>
      </div>

      <section class="rr-doc-section">
        <h2>공식 지원 이메일</h2>
        <p>문의는 <a href="mailto:${SUPPORT_EMAIL}"><strong>${SUPPORT_EMAIL}</strong></a>로 보내 주세요. 사용 중인 환경(iOS / iPadOS / macOS / 브라우저)과 관련 채널 또는 웹 도구 이름을 함께 적어 주시면 빠르게 확인해 드립니다.</p>
        <p><strong>출시 준비 안내:</strong> iOS 17+ · iPadOS 17+ · macOS 14+ 네이티브 앱은 출시 준비 중이며, 3종 웹 도구(<a href="/rankrail/ko/tools/charts/">3채널 차트</a>, <a href="/rankrail/ko/tools/localizations/">39개국 교차 색인</a>, <a href="/rankrail/ko/tools/metadata-linter/">메타데이터 린터</a>)는 지금 바로 사용할 수 있습니다.</p>
      </section>

      <section class="rr-doc-section">
        <h2>자주 묻는 질문</h2>
        <details class="rr-faq-item" open>
          <summary>3채널 차트 웹 도구에 내 Rankrail 백엔드 API를 어떻게 연결하나요?</summary>
          <div class="rr-faq-item__body">URL 뒤에 <code>?api=https://your-endpoint</code>를 붙이거나 <a href="/rankrail/ko/tools/charts/">차트 탐색기</a> 상단의 API 엔드포인트 입력 바에 주소를 저장하면 즉시 연동됩니다. 별도 API를 지정하지 않아도 App Store 차트는 Apple 공개 iTunes RSS와 내장 스냅샷으로 바로 동작합니다.</div>
        </details>
        <details class="rr-faq-item">
          <summary>macOS에서 Claude Desktop·Cursor·Antigravity와 MCP를 연결하는 방법은?</summary>
          <div class="rr-faq-item__body"><a href="/rankrail/ko/#mcp">Rankrail 메인 페이지의 MCP 섹션</a>에서 클라이언트별 설정 JSON을 1클릭으로 복사해 설정 파일에 붙여 넣으면 6종 <code>rankrail-mcp</code> 도구를 바로 호출할 수 있습니다.</div>
        </details>
        <details class="rr-faq-item">
          <summary>App Store 키워드 100 한도는 바이트인가요, 글자 수인가요?</summary>
          <div class="rr-faq-item__body">Apple App Store Connect의 키워드 입력란 한도는 한국어·일본어·중국어를 포함해 전 언어 공통 <strong>100자(characters)</strong>입니다. <a href="/rankrail/ko/tools/metadata-linter/">메타데이터 린터</a>는 정확한 100자 기준을 적용하며 참고용 UTF-8 바이트 수도 함께 표시합니다.</div>
        </details>
        <details class="rr-faq-item">
          <summary>워치리스트와 키워드는 어떻게 백업·복원하나요?</summary>
          <div class="rr-faq-item__body">Rankrail 설정에서 로컬 JSON 내보내기/가져오기를 이용하면 계정 없이도 워치리스트 그룹, 키워드, 알림 규칙을 기기 간에 안전하게 옮길 수 있습니다.</div>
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
${renderTickerBar()}
${renderHeader(langKey, "policy")}

  <main id="main">
    <div class="rr-wrap rr-wrap--prose" style="padding-bottom:48px;">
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

  const langPillsHtml = LANGS.map((l) => {
    const href = rankrailToolPath(toolId, l.key);
    const active = l.key === langKey ? ' aria-current="page"' : "";
    return `        <a class="rr-lang-pill" href="${href}" hreflang="${l.hreflang}" lang="${l.htmlLang}" data-lang-choice="${l.key}"${active}>${escHtml(l.label)}</a>`;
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
${renderTickerBar()}
${renderHeader(langKey, toolId)}

  <div class="rr-tool-subnav">
    <div class="rr-wrap rr-tool-subnav__inner">
      <div class="rr-tool-tabs" role="navigation" aria-label="Rankrail Web Tools">
${toolTabsHtml}
      </div>
      <div class="rr-lang-pills" data-lang-switcher aria-label="${escHtml(U.langAria)}">
${langPillsHtml}
      </div>
    </div>
  </div>

  <main id="main">
    <section class="rr-tool-hero">
      <div class="rr-wrap">
        <span class="rr-badge rr-badge--accent">${escHtml(meta.badge)}</span>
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
