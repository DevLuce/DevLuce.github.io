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
  pretendardLink,
} from "./common.mjs";

/* ============================================================
 * 29. PLAYSLATE (App #32 — Deep Stadium Turf Slate & Coach Signal Orange)
 * Standalone 6-language landing (6) + EN/KO Privacy & Support (4)
 * + 7 Interactive HTML5 Canvas Web Boards × 6 languages (42) = 52 pages.
 * Compliance:
 *   - devluce.studio@gmail.com only, zero devluce.github.io, zero /vs/, zero FAQPage
 *   - Zero price/free/discount wording, zero competitor/league trademarks
 *   - Pure Apple StoreKit 2 + Private CloudKit (0 AdMob, 0 ATT, Data Not Collected)
 *   - Zero middle dots outside Japanese, Korean 해요체, pre-launch honest Apple Platforms CTA
 * ============================================================ */

const SUPPORT_EMAIL = "devluce.studio@gmail.com";
const OG_IMAGE = `${SITE_ORIGIN}/playslate/og/web-og-1200x630.png`;
const EFFECTIVE_DATE_EN = "December 26, 2026";
const EFFECTIVE_DATE_KO = "2026년 12월 26일";

export const PLAYSLATE_TOOLS = [
  "soccer",
  "futsal",
  "basketball",
  "handball",
  "volleyball",
  "hockey",
  "water-polo",
];

const SHORT_LANG_LABELS = {
  en: "EN",
  ko: "KO",
  ja: "JA",
  es: "ES",
  de: "DE",
  "zh-hant": "繁",
};

export function playslateToolPath(toolId, langKey) {
  const seg = LANG_MAP[langKey]?.pathSeg;
  return seg ? `/playslate/${seg}/tools/${toolId}/` : `/playslate/tools/${toolId}/`;
}

function renderToolHreflangTags(toolId) {
  const lines = LANGS.map(
    (l) => `  <link rel="alternate" hreflang="${l.hreflang}" href="${SITE_ORIGIN}${playslateToolPath(toolId, l.key)}" />`
  );
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${playslateToolPath(toolId, "en")}" />`);
  return lines.join("\n");
}

function renderPolicyHreflangTags(section) {
  return [
    `  <link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/playslate/${section}/" />`,
    `  <link rel="alternate" hreflang="ko" href="${SITE_ORIGIN}/playslate/ko/${section}/" />`,
    `  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/playslate/${section}/" />`,
  ].join("\n");
}

function renderToolFooterLangBar(toolId, currentLang) {
  const ui = UI_COMMON[currentLang] || UI_COMMON.en;
  const items = LANGS.map((l) => {
    const href = playslateToolPath(toolId, l.key);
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
    let href = pagePath("playslate", l.key);
    if (activeCtx === "policy" && policySection) {
      href = l.key === "ko" ? `/playslate/ko/${policySection}/` : `/playslate/${policySection}/`;
    } else if (PLAYSLATE_TOOLS.includes(activeCtx)) {
      href = playslateToolPath(activeCtx, l.key);
    }
    const shortLbl = SHORT_LANG_LABELS[l.key] || l.label;
    if (l.key === langKey) {
      return `          <span class="ps-lang-nav__item" aria-current="page">${escHtml(shortLbl)}</span>`;
    }
    return `          <a class="ps-lang-nav__item" href="${href}" hreflang="${l.hreflang}" lang="${l.htmlLang}" data-lang-choice="${l.key}">${escHtml(shortLbl)}</a>`;
  });
  return `        <div class="ps-lang-nav" data-lang-switcher aria-label="${escHtml(U.langAria)}">
${links.join("\n")}
        </div>`;
}

const LANDING_DATA = {
  en: {
    title: "Playslate — Multi-Sport Tactical Board & Play Studio",
    desc: "Draw plays across 8 team sports, animate smooth multi-step motion, and export 60fps MP4 clips. Try 7 browser tactical boards instantly with zero sign-up.",
    eyebrow: "Coming to Apple Platforms in February 2027",
    h1: "Draw crisp plays on regulation courts. Animate in seconds.",
    sub: "Playslate is a native tactical whiteboard and 60fps MP4 play studio built for iPhone, iPad, and Mac across 8 team sports. Pick your primary sport once for a clean single-sport workspace, or start drawing right now on our 7 interactive browser boards.",
    ctaPrimary: "Try Interactive Web Boards",
    ctaSecondary: "Explore 8 Sports",
    releaseNote: "Coming to Apple Platforms (iOS, iPadOS, and macOS) in February 2027 with 100% offline reliability and Private iCloud sync. All 7 interactive HTML5 Canvas web boards are ready in your browser today.",
    heroAlt: "Playslate stadium turf tactical board overview showing vector arrows and multi-sport courts",
    metrics: [
      ["8", "Regulation Sports"],
      ["-36pt", "Smart Drag Lift"],
      ["60fps", "On-Device MP4"],
    ],
    navBoards: "Web Boards",
    navFeatures: "Features",
    navSports: "8 Sports",
    navSupport: "Support",
    secToolsTitle: "7 Interactive Browser Tactics Boards",
    secToolsSub: "Drag player tokens and the ball, sketch semantic arrows, animate 3-step motion, and save crisp PNG boards locally with zero sign-up.",
    openBoard: "Open Board",
    secPillarsTitle: "Built for One-Handed Sideline Clarity",
    secPillarsSub: "Designed from the ground up so coaches spend ten seconds diagramming a set instead of fighting menus.",
    pillars: [
      ["01", "Single-Sport Focus Across 8 Sports", "Choose your main sport on first launch so your board stays as focused as a dedicated single-sport tool, with instant switching whenever you coach another squad."],
      ["02", "-36pt One-Handed Phone Ergonomics", "Player tokens lift above your thumb with a precision floor crosshair on iPhone so your finger never hides exact placement on full-bleed courts."],
      ["03", "Unified 60fps MP4 Animation Studio", "Add step 1, 2, 3 and beyond on the same canvas without switching modes, then render smooth vertical 9:16 or wide 16:9 MP4 clips right on device."],
      ["04", "Private iCloud & 100% Offline", "Works without reception in gym basements or away fields. Zero accounts, zero ads, and optional Private iCloud sync across iPhone, iPad, and Mac."],
    ],
    secEightTitle: "All 8 Regulation Team Sports",
    secEightSub: "Accurate court proportions, markings, and tactile stadium surfaces tailored for each discipline.",
    eightSports: [
      ["Soccer", "11v11, 8v8, 7v7, 5v5", "/playslate/assets/sports/soccer.svg", "#1B5E38", false],
      ["Futsal", "5v5, 40x20m, power play", "/playslate/assets/sports/futsal.svg", "#1E5C8A", false],
      ["Basketball", "5v5, 3pt 6.75 m / 7.24 m", "/playslate/assets/sports/basketball.svg", "#CFA168", false],
      ["Handball", "7v7, 6m solid & 9m dashed", "/playslate/assets/sports/handball.svg", "#1D649C", false],
      ["Volleyball", "6v6, 3m line & 1-tap rotate", "/playslate/assets/sports/volleyball.svg", "#D68042", false],
      ["Ice Hockey", "6v6 rink, creases & faceoffs", "/playslate/assets/sports/ice-hockey.svg", "#E8F3FA", true],
      ["Field Hockey", "11v11 turf, 23m & D-circle", "/playslate/assets/sports/field-hockey.svg", "#1A6FA8", false],
      ["Water Polo", "7v7 pool, 2m, 5m & 6m lines", "/playslate/assets/sports/water-polo.svg", "#0E6E9E", false],
    ],
    secPrivTitle: "Privacy & Support",
    privacySummary: "Playslate follows Apple's Data Not Collected standard with zero accounts, zero ad SDKs, and zero cross-app tracking. Optional sync uses your Private iCloud database, and upgrades run strictly through Apple StoreKit 2.",
    supportSummary: "Need help with formations, browser PNG exports, iCloud sync, or StoreKit 2 purchase restoration? Reach DevLuce Studio at devluce.studio@gmail.com.",
    geo: "Playslate is an upcoming native Apple Universal tactical whiteboard and 60fps MP4 play studio (iOS, iPadOS, macOS) covering 8 regulation team sports alongside 7 interactive HTML5 Canvas web tactics boards. Every web board executes 100% locally in the browser with drag-and-drop players, semantic arrows, 3-step keyframe animation, and crisp PNG export.",
    footerTagline: "8-sport tactical whiteboard, 60fps MP4 play studio, and 7 interactive browser boards.",
  },
  ko: {
    title: "Playslate — 8종 팀스포츠 전술 작전판 & 영상 스튜디오",
    desc: "축구, 풋살, 농구, 배구, 핸드볼 등 8종 국제규격 작전판과 움직이는 MP4 전술 스튜디오. 브라우저에서 로그인 없이 7종 웹 작전판을 바로 사용해 보세요.",
    eyebrow: "2027년 2월 Apple 플랫폼 출시 예정",
    h1: "국제규격 코트에서 선명하게 그리고, 10초 만에 움직여요.",
    sub: "Playslate는 축구, 풋살, 농구 등 8종 팀스포츠를 위한 Apple 네이티브 전술 작전판과 60fps MP4 영상 스튜디오예요. 주력 종목을 한 번 고르면 전용 보드처럼 깔끔하게 쓰고, 지금 바로 브라우저에서 7종 웹 작전판을 열어 볼 수 있어요.",
    ctaPrimary: "웹 작전판 바로 열기",
    ctaSecondary: "8종 종목 살펴보기",
    releaseNote: "iPhone, iPad, Mac용 Playslate 앱은 2027년 2월 출시를 준비하고 있어요. 로그인 없이 작동하는 7종 HTML5 Canvas 브라우저 작전판은 지금 바로 쓸 수 있어요.",
    heroAlt: "Playslate 딥 스타디움 터프 전술 작전판과 8종 팀스포츠 프리뷰",
    metrics: [
      ["8종", "국제규격 팀스포츠"],
      ["-36pt", "손가락 위 스마트 리프트"],
      ["60fps", "기기 내 MP4 렌더링"],
    ],
    navBoards: "웹 작전판",
    navFeatures: "핵심 기능",
    navSports: "8종 종목",
    navSupport: "고객지원",
    secToolsTitle: "브라우저에서 바로 쓰는 7종 웹 작전판",
    secToolsSub: "선수 말과 공을 드래그하고, 이동/패스/스크린 화살표를 그린 뒤 3단계 애니메이션 재생과 PNG 저장까지 브라우저에서 바로 해 보세요.",
    openBoard: "작전판 열기",
    secPillarsTitle: "경기장 옆 한 손 조작을 위한 설계",
    secPillarsSub: "복잡한 메뉴를 덜어내고 감독과 주장이 10초 안에 작전을 설명할 수 있도록 만들었어요.",
    pillars: [
      ["01", "8종 스포츠, 단일 종목 같은 집중감", "처음에 주력 종목을 한 번만 고르면 평소 화면은 전용 작전판처럼 단순하게 유지되고, 필요할 때만 다른 종목 코트로 바로 바꿀 수 있어요."],
      ["02", "-36pt 한 손 스마트 드래그 리프트", "iPhone에서 선수 말을 옮길 때 손가락 위로 살짝 떠서 배치 지점을 가리지 않고, 바닥 십자선으로 정밀하게 놓을 수 있어요."],
      ["03", "끊김 없는 60fps MP4 전술 스튜디오", "정적 보드와 애니메이션 모드를 바꿀 필요 없이 1, 2, 3단계를 이어 붙이고, 세로 9:16 또는 가로 16:9 MP4 영상을 기기에서 바로 만들어요."],
      ["04", "개인 iCloud 동기화와 100% 오프라인", "인터넷이 약한 체육관이나 운동장에서도 완전히 오프라인으로 동작하고, 광고나 계정 가입 없이 개인 iCloud로 기기 간 플레이북을 이어 써요."],
    ],
    secEightTitle: "8종 국제규격 팀스포츠 코트",
    secEightSub: "종목별 국제규격 비율과 라인, 촉각 경기장 표면을 정밀하게 담았어요.",
    eightSports: [
      ["축구", "11인제부터 5인제까지", "/playslate/assets/sports/soccer.svg", "#1B5E38", false],
      ["풋살", "5인제, 40x20m, 파워플레이", "/playslate/assets/sports/futsal.svg", "#1E5C8A", false],
      ["농구", "5대5, 3점 6.75 m / 7.24 m", "/playslate/assets/sports/basketball.svg", "#CFA168", false],
      ["핸드볼", "7인제, 6m 실선과 9m 점선", "/playslate/assets/sports/handball.svg", "#1D649C", false],
      ["배구", "6인제, 3m 라인과 1탭 로테이션", "/playslate/assets/sports/volleyball.svg", "#D68042", false],
      ["아이스하키", "6인제 빙판, 크리즈와 페이스오프", "/playslate/assets/sports/ice-hockey.svg", "#E8F3FA", true],
      ["필드하키", "11인제 블루 터프, 23m와 D서클", "/playslate/assets/sports/field-hockey.svg", "#1A6FA8", false],
      ["수구", "7인제 풀, 2m, 5m, 6m 라인", "/playslate/assets/sports/water-polo.svg", "#0E6E9E", false],
    ],
    secPrivTitle: "개인정보와 고객지원",
    privacySummary: "Playslate는 계정 가입, 외부 광고 SDK, 추적 기능 없이 데이터 미수집(Data Not Collected) 원칙을 지켜요. 동기화는 개인 iCloud(Private CloudKit)를, 결제는 Apple StoreKit 2만 사용해요.",
    supportSummary: "포메이션 배치, 웹 작전판 PNG 저장, iCloud 동기화, StoreKit 2 구매 복원이 궁금하다면 devluce.studio@gmail.com으로 편하게 보내 주세요.",
    geo: "Playslate는 8종 국제규격 팀스포츠(축구, 풋살, 농구, 핸드볼, 배구, 아이스하키, 필드하키, 수구)를 지원하는 Apple 네이티브 전술 작전판 앱과 7종 브라우저 HTML5 Canvas 웹 작전판 도구예요. 모든 웹 작전판은 서버 전송 없이 브라우저 안에서 바로 작동하고 PNG 내보내기를 지원해요.",
    footerTagline: "8종 팀스포츠 전술 작전판, 60fps MP4 영상 스튜디오, 7종 브라우저 웹 작전판.",
  },
  ja: {
    title: "Playslate — 8競技チームスポーツ作戦ボード＆動画スタジオ",
    desc: "サッカー・バレー・バスケ・フットサル・ハンドボールなど8競技の国際規格作戦ボード。ブラウザで登録不要の7種Web作戦盤をすぐ使えます。",
    eyebrow: "2027年2月 Appleプラットフォーム公開予定",
    h1: "国際規格コートで鮮明に描き、数秒で動かす。",
    sub: "Playslateは8つのチームスポーツに対応したiPhone・iPad・Mac向けネイティブ作戦ボード＆60fps MP4動画スタジオです。初回にメイン競技を選ぶだけで専用ボードのように使え、7種のブラウザ作戦盤は今すぐ体験できます。",
    ctaPrimary: "Web作戦盤を開く",
    ctaSecondary: "8競技を見る",
    releaseNote: "iOS・iPadOS・macOS向けネイティブアプリは2027年2月のリリースに向けて開発中です。登録不要の7種HTML5 Canvasブラウザ作戦盤は今すぐ利用できます。",
    heroAlt: "Playslate スタジアムターフ作戦ボードと8競技プレビュー",
    metrics: [
      ["8競技", "国際規格コート"],
      ["-36pt", "指の上リフト操作"],
      ["60fps", "端末内MP4書き出し"],
    ],
    navBoards: "Web作戦盤",
    navFeatures: "特徴",
    navSports: "8競技",
    navSupport: "サポート",
    secToolsTitle: "今すぐ使える7種のブラウザ作戦盤",
    secToolsSub: "選手駒とボールのドラッグ、戦術矢印の描画、3ステップのアニメーション再生、高解像度PNG保存までブラウザだけで完結します。",
    openBoard: "ボードを開く",
    secPillarsTitle: "サイドラインで片手操作しやすい設計",
    secPillarsSub: "余計なメニューを抑え、ベンチ横でも10秒で作戦を共有できる操作感を追求しました。",
    pillars: [
      ["01", "8競技を単一競技ボードのように", "初回にメイン競技を選ぶだけで普段の画面はすっきりと保たれ、別競技のコートもメニューからいつでも切り替えられます。"],
      ["02", "-36pt スマートドラッグリフト", "iPhoneで選手駒を動かす際、指の少し上に浮かせてクロスヘア表示するため、正確な配置位置が指に隠れません。"],
      ["03", "統合タイムライン＆60fps MP4", "静止画とアニメのモード切替なしでステップ1・2・3をつなぎ、縦型9:16や横型16:9のMP4動画を端末内で直接生成します。"],
      ["04", "プライベートiCloud・完全オフライン", "電波の弱い体育館でも完全オフラインで動作。ログイン不要・広告なしで、プライベートiCloud同期にも対応します。"],
    ],
    secEightTitle: "対応する8競技の国際規格コート",
    secEightSub: "各競技の規格寸法とライン、視認性の高いコート表面を正確に再現しました。",
    eightSports: [
      ["サッカー", "11人制・7人制・5人制", "/playslate/assets/sports/soccer.svg", "#1B5E38", false],
      ["フットサル", "5人制・40x20m・パワープレー", "/playslate/assets/sports/futsal.svg", "#1E5C8A", false],
      ["バスケットボール", "5対5・3P 6.75 m / 7.24 m", "/playslate/assets/sports/basketball.svg", "#CFA168", false],
      ["ハンドボール", "7人制・6m実線＆9m破線", "/playslate/assets/sports/handball.svg", "#1D649C", false],
      ["バレーボール", "6人制・3m線＆1タップローテ", "/playslate/assets/sports/volleyball.svg", "#D68042", false],
      ["アイスホッケー", "6人制リンク・クリース", "/playslate/assets/sports/ice-hockey.svg", "#E8F3FA", true],
      ["ホッケー", "11人制ターフ・23m＆サークル", "/playslate/assets/sports/field-hockey.svg", "#1A6FA8", false],
      ["水球", "7人制プール・2m・5m・6m線", "/playslate/assets/sports/water-polo.svg", "#0E6E9E", false],
    ],
    secPrivTitle: "プライバシーとサポート",
    privacySummary: "Playslateはデータ未収集（Data Not Collected）設計で、アカウント・広告SDK・トラッキングは一切ありません。同期は個人のiCloud、課金はApple StoreKit 2のみで処理されます。",
    supportSummary: "フォーメーション、ブラウザPNG書き出し、iCloud同期、購入復元に関するお問い合わせは devluce.studio@gmail.com までご連絡ください。",
    geo: "Playslateは8競技の国際規格チームスポーツに対応するAppleネイティブ作戦ボード＆60fps MP4スタジオと、7種のブラウザHTML5 Canvas作戦盤で構成されています。すべてのWeb作戦盤は端末内ローカルで処理されPNG保存に対応します。",
    footerTagline: "8競技作戦ボード・60fps MP4動画スタジオ・7種ブラウザ作戦盤。",
  },
  es: {
    title: "Playslate — Pizarra Táctica Multideporte y Estudio MP4",
    desc: "Dibuja jugadas en 8 deportes de equipo, crea animaciones fluidas y exporta clips MP4 a 60fps. Usa 7 pizarras web en tu navegador sin registro.",
    eyebrow: "Llega a plataformas Apple en febrero de 2027",
    h1: "Dibuja jugadas precisas. Anímalas en segundos.",
    sub: "Playslate es una pizarra táctica nativa y estudio de vídeo MP4 a 60fps para iPhone, iPad y Mac en 8 deportes de equipo. Elige tu deporte principal para una interfaz limpia o empieza ahora mismo en nuestras 7 pizarras interactivas.",
    ctaPrimary: "Probar pizarras web",
    ctaSecondary: "Ver los 8 deportes",
    releaseNote: "La app nativa para iOS, iPadOS y macOS llegará en febrero de 2027 con uso sin conexión y sincronización privada por iCloud. Las 7 pizarras interactivas HTML5 Canvas ya funcionan hoy en tu navegador.",
    heroAlt: "Vista general de la pizarra táctica Playslate con vectores y canchas",
    metrics: [
      ["8", "Deportes reglamentarios"],
      ["-36pt", "Elevación sobre el dedo"],
      ["60fps", "Vídeo MP4 local"],
    ],
    navBoards: "Pizarras web",
    navFeatures: "Funciones",
    navSports: "8 deportes",
    navSupport: "Soporte",
    secToolsTitle: "7 pizarras tácticas interactivas en el navegador",
    secToolsSub: "Arrastra jugadores y balón, dibuja flechas tácticas, reproduce animaciones de 3 pasos y guarda imágenes PNG al instante sin registro.",
    openBoard: "Abrir pizarra",
    secPillarsTitle: "Diseñada para usar con una mano en la banda",
    secPillarsSub: "Sin menús recargados ni distracciones para que expliques cada jugada con claridad.",
    pillars: [
      ["01", "Enfoque de un deporte con 8 pistas", "Elige tu disciplina principal al iniciar para mantener el espacio limpio como una pizarra dedicada, con cambio instantáneo a otros deportes."],
      ["02", "Elevación inteligente de -36pt", "En iPhone las fichas se elevan sobre tu pulgar con una cruceta en el suelo para colocar cada jugador con precisión."],
      ["03", "Animación paso a paso y MP4 a 60fps", "Añade pasos 1, 2, 3 y más sobre el mismo tablero y genera clips MP4 verticales 9:16 u horizontales 16:9 directamente en el dispositivo."],
      ["04", "iCloud privado y 100% sin conexión", "Funciona en pabellones sin cobertura, sin cuentas ni anuncios, con sincronización privada opcional mediante iCloud."],
    ],
    secEightTitle: "Los 8 deportes de equipo reglamentarios",
    secEightSub: "Proporciones reglamentarias, marcas oficiales y superficies diseñadas para cada disciplina.",
    eightSports: [
      ["Fútbol", "11x11, 8x8, 7x7 y 5x5", "/playslate/assets/sports/soccer.svg", "#1B5E38", false],
      ["Fútbol sala", "5x5, 40x20m, juego de 5", "/playslate/assets/sports/futsal.svg", "#1E5C8A", false],
      ["Baloncesto", "5x5, triple 6,75 m / 7,24 m", "/playslate/assets/sports/basketball.svg", "#CFA168", false],
      ["Balonmano", "7x7, 6 m continua y 9 m", "/playslate/assets/sports/handball.svg", "#1D649C", false],
      ["Voleibol", "6x6, línea 3 m y rotación", "/playslate/assets/sports/volleyball.svg", "#D68042", false],
      ["Hockey hielo", "6x6, pista y zonas", "/playslate/assets/sports/ice-hockey.svg", "#E8F3FA", true],
      ["Hockey hierba", "11x11, 23 m y semicírculo", "/playslate/assets/sports/field-hockey.svg", "#1A6FA8", false],
      ["Waterpolo", "7x7, líneas 2 m, 5 m y 6 m", "/playslate/assets/sports/water-polo.svg", "#0E6E9E", false],
    ],
    secPrivTitle: "Privacidad y soporte",
    privacySummary: "Playslate cumple el estándar Data Not Collected de Apple: sin cuentas, sin SDK de anuncios y sin rastreo. La sincronización usa tu iCloud privado y las compras pasan por Apple StoreKit 2.",
    supportSummary: "¿Tienes dudas sobre formaciones, exportación PNG, iCloud o restauración de compras? Escribe a devluce.studio@gmail.com.",
    geo: "Playslate combina una futura app nativa para iOS, iPadOS y macOS en 8 deportes de equipo con 7 pizarras tácticas HTML5 Canvas en el navegador. Todo el dibujo y la exportación PNG se procesan localmente sin enviar datos al servidor.",
    footerTagline: "Pizarra táctica para 8 deportes, estudio MP4 60fps y 7 pizarras web.",
  },
  de: {
    title: "Playslate — Handball & Fußball Taktiktafel und Videostudio",
    desc: "Zeichne Spielzüge für Handball, Fußball, Basketball und 5 weitere Teamsportarten und exportiere 60fps MP4-Clips. 7 Browser-Taktiktafeln direkt ohne Login.",
    eyebrow: "Ab Februar 2027 für Apple-Plattformen",
    h1: "Spielzüge klar zeichnen. In Sekunden animieren.",
    sub: "Playslate ist eine native Taktiktafel und ein 60fps-MP4-Studio für iPhone, iPad und Mac in 8 Mannschaftssportarten. Wähle deine Hauptsportart für eine ruhige Spezial-Tafel oder starte sofort mit unseren 7 interaktiven Browser-Tafeln.",
    ctaPrimary: "Browser-Tafeln öffnen",
    ctaSecondary: "Alle 8 Sportarten",
    releaseNote: "Die native App für iOS, iPadOS und macOS erscheint im Februar 2027 mit Offline-Betrieb und privatem iCloud-Sync. Alle 7 interaktiven HTML5-Canvas-Taktiktafeln laufen schon heute direkt im Browser.",
    heroAlt: "Playslate Taktiktafel auf tiefem Stadionrasen mit Vektorpfeilen",
    metrics: [
      ["8", "Normgerechte Felder"],
      ["-36pt", "Smart Drag Lift"],
      ["60fps", "Lokaler MP4-Export"],
    ],
    navBoards: "Web-Tafeln",
    navFeatures: "Funktionen",
    navSports: "8 Sportarten",
    navSupport: "Support",
    secToolsTitle: "7 interaktive Browser-Taktiktafeln",
    secToolsSub: "Ziehe Spieler und Ball per Maus oder Touch, zeichne Laufwege, Pässe und Blöcke, spiele 3-Schritt-Animationen ab und speichere scharfe PNGs ohne Anmeldung.",
    openBoard: "Tafel öffnen",
    secPillarsTitle: "Für Einhand-Bedienung an der Seitenlinie",
    secPillarsSub: "Aufgeräumt statt überladen, damit du Spielzüge in zehn Sekunden klar zeigst.",
    pillars: [
      ["01", "8 Sportarten, Fokus wie eine Spezial-Tafel", "Wähle beim Start deine Hauptsportart für eine aufgeräumte Oberfläche und wechsle das Feld jederzeit mit einem Tipp."],
      ["02", "-36pt Einhand-Bedienung am iPhone", "Spieler-Symbole schweben beim Ziehen über deinem Daumen mit Boden-Fadenkreuz, sodass dein Finger nie die Position verdeckt."],
      ["03", "Einheitliche 60fps-MP4-Animation", "Füge Schritte 1, 2, 3 und mehr direkt auf derselben Tafel hinzu und rendere Hochformat 9:16 oder Querformat 16:9 direkt auf dem Gerät."],
      ["04", "Privater iCloud-Sync und 100% offline", "Läuft ohne Netz in jeder Sporthalle, ganz ohne Konto oder Werbung, mit optionaler privater iCloud-Synchronisation."],
    ],
    secEightTitle: "Alle 8 normgerechten Teamsportarten",
    secEightSub: "Exakte Feldmaße, Linien und kontrastreiche Oberflächen für jede Sportart.",
    eightSports: [
      ["Fußball", "11v11, 7v7, 5v5", "/playslate/assets/sports/soccer.svg", "#1B5E38", false],
      ["Futsal", "5v5, 40x20m, Powerplay", "/playslate/assets/sports/futsal.svg", "#1E5C8A", false],
      ["Basketball", "5v5, 3er 6,75 m / 7,24 m", "/playslate/assets/sports/basketball.svg", "#CFA168", false],
      ["Handball", "7v7, 6m durchgezogen & 9m", "/playslate/assets/sports/handball.svg", "#1D649C", false],
      ["Volleyball", "6v6, 3m-Linie & Rotation", "/playslate/assets/sports/volleyball.svg", "#D68042", false],
      ["Eishockey", "6v6 Eisfläche & Bullykreise", "/playslate/assets/sports/ice-hockey.svg", "#E8F3FA", true],
      ["Feldhockey", "11v11 Kunstrasen & Schusskreis", "/playslate/assets/sports/field-hockey.svg", "#1A6FA8", false],
      ["Wasserball", "7v7 Becken, 2m, 5m & 6m", "/playslate/assets/sports/water-polo.svg", "#0E6E9E", false],
    ],
    secPrivTitle: "Datenschutz & Support",
    privacySummary: "Playslate folgt Apples Standard Data Not Collected ohne Konto, ohne Werbe-SDKs und ohne Tracking. Optionaler Sync nutzt dein privates iCloud-Konto, Käufe laufen ausschließlich über Apple StoreKit 2.",
    supportSummary: "Fragen zu Formationen, PNG-Export, iCloud-Sync oder Käufe wiederherstellen? Schreib an devluce.studio@gmail.com.",
    geo: "Playslate vereint eine kommende native Apple-App für iOS, iPadOS und macOS in 8 Teamsportarten mit 7 interaktiven HTML5-Canvas-Taktiktafeln im Browser. Zeichnungen und PNG-Exporte bleiben zu 100% lokal im Browser.",
    footerTagline: "Taktiktafel für 8 Sportarten, 60fps-MP4-Studio und 7 Browser-Tafeln.",
  },
  "zh-hant": {
    title: "Playslate — 8種團隊運動戰術板與跑位動畫工作室",
    desc: "支援籃球、排球、足球、五人制與手球等8種國際規格戰術畫板與60fps MP4匯出。免登入直接在瀏覽器開啟7種線上戰術板工具。",
    eyebrow: "預計 2027 年 2 月於 Apple 平台上架",
    h1: "國際規格球場清晰畫戰術，十秒動起來。",
    sub: "Playslate 是專為 8 種團隊運動打造的 iPhone、iPad 與 Mac 原生戰術板與 60fps MP4 動畫工作室。首次選擇主要運動即可保持單一專項般的簡潔介面，現在也能直接在瀏覽器開啟 7 種互動戰術板。",
    ctaPrimary: "開啟線上戰術板",
    ctaSecondary: "查看 8 種運動",
    releaseNote: "iOS、iPadOS 與 macOS 原生版本預計於 2027 年 2 月推出，支援完全離線操作與私人 iCloud 同步。7 種免登入 HTML5 Canvas 網頁戰術板現在就能直接使用。",
    heroAlt: "Playslate 深綠球場戰術板與多運動向量箭頭預覽",
    metrics: [
      ["8種", "國際規格運動"],
      ["-36pt", "智慧拖曳抬升"],
      ["60fps", "本機 MP4 輸出"],
    ],
    navBoards: "線上戰術板",
    navFeatures: "核心功能",
    navSports: "8種運動",
    navSupport: "技術支援",
    secToolsTitle: "7 種瀏覽器互動戰術板工具",
    secToolsSub: "免登入直接拖曳球員棋子與球、繪製跑位與傳球箭頭、播放三步驟動畫，並在本機匯出清晰 PNG 圖片。",
    openBoard: "開啟戰術板",
    secPillarsTitle: "為場邊單手操作而設計",
    secPillarsSub: "收斂干擾選單，讓教練在十秒內就能把戰術講清楚。",
    pillars: [
      ["01", "涵蓋 8 種運動卻像單一專項板", "首次點選主要運動後介面保持俐落專注，需要指導其他球隊時再從場地選單一鍵切換。"],
      ["02", "-36pt 單手智慧拖曳抬升", "在 iPhone 拖曳球員時棋子會微微浮起並顯示地面準星，手指不再擋住精確站位。"],
      ["03", "單一時間軸與 60fps MP4 工作室", "在同一畫布直接新增第 1、2、3 步驟，本機輸出直式 9:16 或橫式 16:9 流暢 MP4 影片。"],
      ["04", "私人 iCloud 與完全離線運作", "無網路的室內體育館同樣流暢，免帳號、無廣告，並支援私人 iCloud 跨裝置同步。"],
    ],
    secEightTitle: "全部 8 種國際規格團隊運動",
    secEightSub: "依各項目規範繪製場地比例、區域標線與高對比球場表面。",
    eightSports: [
      ["足球", "11人制、7人制、5人制", "/playslate/assets/sports/soccer.svg", "#1B5E38", false],
      ["五人制足球", "5人制、40x20m、飛行門將", "/playslate/assets/sports/futsal.svg", "#1E5C8A", false],
      ["籃球", "5對5、三分 6.75 m / 7.24 m", "/playslate/assets/sports/basketball.svg", "#CFA168", false],
      ["手球", "7人制、6m 實線與 9m 虛線", "/playslate/assets/sports/handball.svg", "#1D649C", false],
      ["排球", "6人制、3m 線與單鍵輪轉", "/playslate/assets/sports/volleyball.svg", "#D68042", false],
      ["冰球", "6人制冰場與爭球圈", "/playslate/assets/sports/ice-hockey.svg", "#E8F3FA", true],
      ["曲棍球", "11人制藍球場與射門圈", "/playslate/assets/sports/field-hockey.svg", "#1A6FA8", false],
      ["水球", "7人制泳池 2m、5m、6m 線", "/playslate/assets/sports/water-polo.svg", "#0E6E9E", false],
    ],
    secPrivTitle: "隱私權與技術支援",
    privacySummary: "Playslate 遵循 Apple 不收集資料（Data Not Collected）原則，無帳號、無廣告 SDK、無追蹤。同步使用個人私人 iCloud，升級透過 Apple StoreKit 2 處理。",
    supportSummary: "如需協助陣型設定、瀏覽器 PNG 匯出、iCloud 同步或恢復購買，歡迎來信 devluce.studio@gmail.com。",
    geo: "Playslate 結合即將推出之 Apple 原生 8 種團隊運動戰術板與 60fps MP4 動畫工作室，以及 7 種免登入瀏覽器 HTML5 Canvas 互動戰術板，所有繪圖與 PNG 匯出皆於本機完成。",
    footerTagline: "8 種團隊運動戰術板、60fps MP4 動畫工作室與 7 種線上戰術板。",
  },
};

const TOOL_META = {
  soccer: {
    icon: "/playslate/assets/sports/soccer.svg",
    accent: "#1B5E38",
    spec: "11v11 / 7v7 / 5v5",
    presets: ["4-3-3", "4-4-2", "3-5-2"],
    appName: "Playslate Online Soccer Tactical Board",
    shortLabel: { en: "Soccer", ko: "축구", ja: "サッカー", es: "Fútbol", de: "Fußball", "zh-hant": "足球" },
    locales: {
      en: {
        seoTitle: "Online Soccer Tactical Board (11v11 & 7v7) | Playslate",
        metaDesc: "Interactive HTML5 soccer tactical whiteboard with 4-3-3, 4-4-2, and 3-5-2 presets, vector arrows, 3-step animation, and instant PNG export.",
        uiTitle: "Soccer Tactical Board",
        uiDesc: "Switch between 11v11, 7v7, and 5v5 pitches, apply 4-3-3, 4-4-2, or 3-5-2 presets, animate 3-step runs, and export crisp PNG boards locally.",
        geo: "Regulation soccer pitch whiteboard supporting 11v11, 7v7, and 5v5 team sizes, 4-3-3, 4-4-2, and 3-5-2 formations, half-pitch and full-pitch views, run/pass/dribble arrows, 3-step keyframe animation, and local PNG download with zero server upload.",
      },
      ko: {
        seoTitle: "온라인 축구 전술 작전판 (11인제, 7인제) | Playslate",
        metaDesc: "4-3-3, 4-4-2, 3-5-2 포메이션과 이동/패스 화살표, 3단계 애니메이션, PNG 저장을 지원하는 브라우저 축구 작전판이에요.",
        uiTitle: "축구 전술 작전판",
        uiDesc: "11인제, 7인제, 5인제 구성을 바꾸고 4-3-3, 4-4-2, 3-5-2 배치를 적용해 3단계 움직임 재생과 PNG 저장까지 바로 해 보세요.",
        geo: "11인제, 7인제, 5인제와 4-3-3, 4-4-2, 3-5-2 포메이션, 반코트와 풀코트 전환, 3단계 애니메이션 재생과 브라우저 로컬 PNG 저장을 지원하는 축구 작전판이에요.",
      },
      ja: {
        seoTitle: "オンラインサッカー作戦ボード（11人制・7人制） | Playslate",
        metaDesc: "4-3-3・4-4-2・3-5-2配置、戦術矢印、3ステップアニメ、PNG保存に対応したブラウザ用サッカー作戦盤です。",
        uiTitle: "サッカー作戦ボード",
        uiDesc: "11人制・7人制・5人制を切り替え、4-3-3などの基本配置から3ステップの動きを再生し、PNG画像でそのまま保存できます。",
        geo: "11人制・7人制・5人制ピッチ、4-3-3/4-4-2/3-5-2フォーメーション、ハーフ・フル切替、3ステップ再生とローカルPNG保存に対応します。",
      },
      es: {
        seoTitle: "Pizarra Táctica de Fútbol Online (11x11 y 7x7) | Playslate",
        metaDesc: "Pizarra táctica HTML5 de fútbol con 4-3-3, 4-4-2 y 3-5-2, flechas tácticas, animación de 3 pasos y descarga PNG local.",
        uiTitle: "Pizarra Táctica de Fútbol",
        uiDesc: "Alterna entre fútbol 11, 7 y 5, carga 4-3-3, 4-4-2 o 3-5-2, reproduce 3 pasos animados y guarda tu pizarra en PNG al instante.",
        geo: "Campo reglamentario con formatos 11x11, 7x7 y 5x5, formaciones 4-3-3, 4-4-2 y 3-5-2, animación de 3 pasos y exportación PNG 100% local.",
      },
      de: {
        seoTitle: "Online Fußball Taktiktafel (11v11 & 7v7) | Playslate",
        metaDesc: "Interaktive HTML5-Fußball-Taktiktafel mit 4-3-3, 4-4-2 und 3-5-2, Vektorpfeilen, 3-Schritt-Animation und lokalem PNG-Export.",
        uiTitle: "Fußball Taktiktafel",
        uiDesc: "Wechsle zwischen 11v11, 7v7 und 5v5, nutze 4-3-3, 4-4-2 oder 3-5-2, animiere 3 Schritte und speichere scharfe PNGs direkt im Browser.",
        geo: "Normgerechtes Fußballfeld für 11v11, 7v7 und 5v5 mit 4-3-3, 4-4-2 und 3-5-2, Halbfeld-Ansicht, 3-Schritt-Animation und lokalem PNG-Export.",
      },
      "zh-hant": {
        seoTitle: "線上足球戰術板（11人制與7人制） | Playslate",
        metaDesc: "支援 4-3-3、4-4-2、3-5-2 陣型、向量箭頭、三步驟動畫與本機 PNG 匯出的瀏覽器足球戰術板。",
        uiTitle: "足球戰術板",
        uiDesc: "切換 11人制、7人制與 5人制場地，一鍵載入 4-3-3、4-4-2 或 3-5-2 陣型，播放三步驟跑位並匯出 PNG。",
        geo: "支援 11人制、7人制與 5人制、4-3-3/4-4-2/3-5-2 陣型、全場與半場切換、三步驟動畫與本機 PNG 下載的線上足球戰術板。",
      },
    },
  },
  futsal: {
    icon: "/playslate/assets/sports/futsal.svg",
    accent: "#1E5C8A",
    spec: "5v5 / 40x20m",
    presets: ["1-2-1", "2-2", "3-1"],
    appName: "Playslate Online Futsal Tactics Board",
    shortLabel: { en: "Futsal", ko: "풋살", ja: "フットサル", es: "Fútbol sala", de: "Futsal", "zh-hant": "五人制足球" },
    locales: {
      en: {
        seoTitle: "Online Futsal Tactics Board (5v5 & Power Play) | Playslate",
        metaDesc: "Regulation 40x20m futsal court board in your browser with 1-2-1 diamond, 2-2 box, 3-1 pivot, flying GK toggle, and PNG export.",
        uiTitle: "Futsal Tactics Board",
        uiDesc: "Diagram 40x20m 5v5 sets with 1-2-1 diamond, 2-2 box, and 3-1 pivot presets, toggle Flying GK Power Play, animate 3 steps, and export PNG.",
        geo: "Regulation 40x20m indoor futsal board with 6m penalty arcs, 6m and 10m spots, 1-2-1, 2-2, and 3-1 formations, Flying GK Power Play toggle, 3-step animation, and local browser PNG download.",
      },
      ko: {
        seoTitle: "온라인 풋살 작전판 (5인제, 파워플레이) | Playslate",
        metaDesc: "국제규격 40x20m 풋살 코트에서 1-2-1 다이아몬드, 2-2 박스, 3-1 피보와 파워플레이를 바로 그리고 PNG로 저장해요.",
        uiTitle: "풋살 전술 작전판",
        uiDesc: "40x20m 6m 아크 코트에서 1-2-1, 2-2, 3-1 배치와 파워플레이(플라잉 골키퍼)를 전환하고 3단계 움직임을 재생해 보세요.",
        geo: "40x20m 풋살 국제규격 코트, 6m 페널티 아크와 10m 지점, 1-2-1/2-2/3-1 포메이션, 파워플레이 토글, 3단계 애니메이션과 로컬 PNG 저장을 지원해요.",
      },
      ja: {
        seoTitle: "オンラインフットサル作戦ボード（5人制） | Playslate",
        metaDesc: "40x20mフットサルコートで1-2-1・2-2・3-1配置とパワープレー切替、3ステップ再生、PNG保存ができるWeb作戦盤です。",
        uiTitle: "フットサル作戦ボード",
        uiDesc: "6mアークを備えた40x20mコートで1-2-1、2-2、3-1配置やパワープレーを切り替え、動きを再生してPNG保存できます。",
        geo: "40x20m国際規格フットサルコート、6mアーク、1-2-1/2-2/3-1配置、パワープレー切替、3ステップ再生とローカルPNG保存に対応します。",
      },
      es: {
        seoTitle: "Pizarra Táctica de Fútbol Sala (5x5) | Playslate",
        metaDesc: "Pista reglamentaria 40x20m de fútbol sala con 1-2-1 rombo, 2-2 cuadrado, 3-1 pívot, portero jugador y descarga PNG.",
        uiTitle: "Pizarra de Fútbol Sala",
        uiDesc: "Dibuja sistemas 1-2-1, 2-2 y 3-1 en cancha 40x20m, activa el portero jugador con un toque, anima 3 pasos y descarga en PNG.",
        geo: "Pista reglamentaria de 40x20m con áreas de 6 m, puntos de 6 y 10 m, formaciones 1-2-1, 2-2 y 3-1, portero jugador y exportación PNG local.",
      },
      de: {
        seoTitle: "Online Futsal Taktiktafel (5v5 & Powerplay) | Playslate",
        metaDesc: "Normgerechtes 40x20m-Futsalfeld im Browser mit 1-2-1 Raute, 2-2 Quadrat, 3-1 Pivot, Flying Goalkeeper und PNG-Export.",
        uiTitle: "Futsal Taktiktafel",
        uiDesc: "Zeichne 1-2-1, 2-2 und 3-1 auf dem 40x20m-Feld, schalte den Flying Goalkeeper hinzu, animiere 3 Schritte und speichere PNGs.",
        geo: "40x20m-Futsalfeld mit 6m-Kreis, 1-2-1, 2-2 und 3-1 Formationen, Flying-Goalkeeper-Umschaltung, 3-Schritt-Animation und lokalem PNG-Export.",
      },
      "zh-hant": {
        seoTitle: "線上五人制足球戰術板（飛行門將） | Playslate",
        metaDesc: "40x20m 五人制足球場地，內建 1-2-1 菱形、2-2 方塊、3-1 中鋒、飛行門將切換與本機 PNG 下載。",
        uiTitle: "五人制足球戰術板",
        uiDesc: "在 40x20m 場地套用 1-2-1、2-2 與 3-1 陣型，一鍵切換飛行門將站位、播放三步驟動畫並匯出 PNG。",
        geo: "40x20m 五人制規格場地、6m 罰球弧、1-2-1/2-2/3-1 陣型、飛行門將切換與瀏覽器本機 PNG 匯出。",
      },
    },
  },
  basketball: {
    icon: "/playslate/assets/sports/basketball.svg",
    accent: "#CFA168",
    spec: "5v5 / 6.75m & 7.24m",
    presets: ["5-Out", "Horns", "2-3 Zone"],
    appName: "Playslate Online Basketball Play Designer",
    shortLabel: { en: "Basketball", ko: "농구", ja: "バスケットボール", es: "Baloncesto", de: "Basketball", "zh-hant": "籃球" },
    locales: {
      en: {
        seoTitle: "Online Basketball Play Designer (Full & Half) | Playslate",
        metaDesc: "Draw basketball plays with 5-Out, Horns, and 2-3 Zone presets, 6.75 m / 7.24 m 3pt arc toggle, screen arrows, and PNG export.",
        uiTitle: "Basketball Play Designer",
        uiDesc: "Run 5-Out, Horns, or 2-3 Zone sets on maple hardwood, toggle 3-pt 6.75 m and 7.24 m arcs, draw screens and cuts, and save PNGs.",
        geo: "Interactive hardwood basketball play designer with half-court and full-court views, 3-pt 6.75 m and 7.24 m arc toggle, 5-Out, Horns, and 2-3 Zone presets, screen and dribble arrows, 3-step motion playback, and browser-local PNG export.",
      },
      ko: {
        seoTitle: "온라인 농구 작전판 (하프코트, 3점 6.75m/7.24m) | Playslate",
        metaDesc: "5아웃, 혼즈, 2-3 지역방어와 3점 6.75 m / 7.24 m 아크 전환, 스크린 화살표, 3단계 재생과 PNG 저장을 지원해요.",
        uiTitle: "농구 전술 작전판",
        uiDesc: "5아웃 모션, 혼즈, 2-3 지역방어 배치에 3점 6.75 m와 7.24 m 라인 전환, 스크린과 컷 화살표, 3단계 애니메이션을 바로 써 보세요.",
        geo: "메이플 우드 코트 위 반코트와 풀코트 전환, 3점 6.75 m / 7.24 m 아크 토글, 5아웃/혼즈/2-3 지역방어 프리셋과 로컬 PNG 저장을 지원하는 농구 작전판이에요.",
      },
      ja: {
        seoTitle: "オンラインバスケットボール作戦ボード | Playslate",
        metaDesc: "5アウト・ホーンズ・2-3ゾーン配置、3P 6.75m/7.24m切替、スクリーン矢印、3ステップ再生とPNG保存に対応。",
        uiTitle: "バスケットボール作戦ボード",
        uiDesc: "ハーフ・フルコート切替と3Pライン（6.75 m / 7.24 m）切替に対応。ホーンズや5アウトの動きを再生してPNG保存できます。",
        geo: "ハーフ・フル切替、3P 6.75 m / 7.24 mアーク切替、5アウト・ホーンズ・2-3ゾーン配置、スクリーン矢印とローカルPNG書き出しに対応します。",
      },
      es: {
        seoTitle: "Pizarra de Baloncesto Online (Media y Completa) | Playslate",
        metaDesc: "Diseña jugadas con 5 abiertos, Horns y Zona 2-3, línea de triple 6,75 m / 7,24 m, bloqueos, animación y descarga PNG.",
        uiTitle: "Pizarra de Baloncesto",
        uiDesc: "Alterna media pista y pista completa, cambia el arco de 6,75 m a 7,24 m, dibuja bloqueos y cortes, y guarda la jugada en PNG.",
        geo: "Pizarra de baloncesto con 5 abiertos, Horns y Zona 2-3, selector de arco de 6,75 m y 7,24 m, animación de 3 pasos y PNG 100% local.",
      },
      de: {
        seoTitle: "Online Basketball Taktiktafel (Halb- & Ganzfeld) | Playslate",
        metaDesc: "Zeichne Spielzüge mit 5-Out, Horns und 2-3-Zone, 6,75-m/7,24-m-Dreierlinie, Block-Pfeilen, 3-Schritt-Animation und PNG.",
        uiTitle: "Basketball Taktiktafel",
        uiDesc: "Wechsle zwischen Halbfeld und Ganzfeld sowie 6,75 m und 7,24 m Dreierlinie, zeichne Blocks und Cuts und exportiere PNGs.",
        geo: "Basketball-Taktiktafel mit 5-Out, Horns und 2-3-Zone, 6,75-m- und 7,24-m-Dreierlinie, 3-Schritt-Animation und lokalem PNG-Export.",
      },
      "zh-hant": {
        seoTitle: "線上籃球戰術板（半場與三分線切換） | Playslate",
        metaDesc: "支援五外線、牛角與 2-3 區域聯防、三分 6.75 m / 7.24 m 切換、掩護箭頭、三步驟動畫與 PNG 下載。",
        uiTitle: "籃球戰術板",
        uiDesc: "在楓木球場切換全場與半場、三分 6.75 m 與 7.24 m 弧線，畫出掩護與切入路線並即時匯出 PNG。",
        geo: "支援全場與半場視角、三分 6.75 m / 7.24 m 切換、五外線/牛角/2-3 區域聯防與瀏覽器本機 PNG 儲存。",
      },
    },
  },
  handball: {
    icon: "/playslate/assets/sports/handball.svg",
    accent: "#1D649C",
    spec: "7v7 / 6m & 9m",
    presets: ["6-0", "5-1", "3-2-1"],
    appName: "Playslate Online Handball Tactical Board",
    shortLabel: { en: "Handball", ko: "핸드볼", ja: "ハンドボール", es: "Balonmano", de: "Handball", "zh-hant": "手球" },
    locales: {
      en: {
        seoTitle: "Online Handball Tactical Board (6m & 9m) | Playslate",
        metaDesc: "Regulation 40x20m handball tactical whiteboard with solid 6m crease, dashed 9m arc, 6-0, 5-1, and 3-2-1 defense presets, and PNG export.",
        uiTitle: "Handball Tactical Board",
        uiDesc: "Diagram attacks against 6-0, 5-1, and 3-2-1 defenses on a 40x20m court with accurate 6m solid and 9m dashed arcs plus instant PNG export.",
        geo: "Regulation 40x20m handball tactical board featuring solid 6m goal-area creases, dashed 9m arcs, 7m penalty marks, 6-0, 5-1, and 3-2-1 defense setups, 3-step animation, and browser-local PNG export.",
      },
      ko: {
        seoTitle: "온라인 핸드볼 작전판 (6m 실선, 9m 점선) | Playslate",
        metaDesc: "40x20m 6m 골에어리어와 9m 점선 아크, 6-0, 5-1, 3-2-1 수비 프리셋과 3단계 애니메이션을 지원하는 핸드볼 작전판이에요.",
        uiTitle: "핸드볼 전술 작전판",
        uiDesc: "6m 실선 구역과 9m 점선 라인 위에서 6-0, 5-1, 3-2-1 수비 전형을 불러오고 크로스 움직임과 PNG 저장까지 바로 해 보세요.",
        geo: "국제규격 40x20m 6m 실선과 9m 점선 아크, 7m 페널티 마크, 6-0/5-1/3-2-1 수비 프리셋, 3단계 애니메이션과 로컬 PNG 저장을 지원하는 핸드볼 작전판이에요.",
      },
      ja: {
        seoTitle: "オンラインハンドボール作戦ボード（6m・9m） | Playslate",
        metaDesc: "6m実線と9m破線を備えた40x20mハンドボールコートで6-0・5-1・3-2-1守備配置、3ステップ再生、PNG保存に対応。",
        uiTitle: "ハンドボール作戦ボード",
        uiDesc: "6mゴールエリアと9mフリースローラインを正確に描画。6-0、5-1、3-2-1守備に対する攻撃を再生しPNGで保存できます。",
        geo: "40x20mハンドボール規格コート、6m実線・9m破線、6-0/5-1/3-2-1守備配置、3ステップ再生とローカルPNG保存に対応します。",
      },
      es: {
        seoTitle: "Pizarra Táctica de Balonmano (6 m y 9 m) | Playslate",
        metaDesc: "Pista 40x20m de balonmano con área de 6 m continua, 9 m discontinua, defensas 6-0, 5-1 y 3-2-1, animación y PNG.",
        uiTitle: "Pizarra Táctica de Balonmano",
        uiDesc: "Prepara cruces y bloqueos frente a defensas 6-0, 5-1 o 3-2-1 sobre cancha 40x20m con líneas de 6 m y 9 m, y guarda en PNG.",
        geo: "Pista reglamentaria de 40x20m con área de 6 m, línea discontinua de 9 m, defensas 6-0, 5-1 y 3-2-1, animación de 3 pasos y PNG local.",
      },
      de: {
        seoTitle: "Online Handball Taktiktafel (6m & 9m Feld) | Playslate",
        metaDesc: "Normgerechtes 40x20m-Handballfeld mit 6m-Kreis, gestrichelter 9m-Linie, 6:0-, 5:1- und 3:2:1-Abwehr sowie lokalem PNG-Export.",
        uiTitle: "Handball Taktiktafel",
        uiDesc: "Zeichne Übergänge, Sperren und Spielzüge gegen 6:0-, 5:1- oder 3:2:1-Abwehr auf dem 40x20m-Feld mit 6m- und 9m-Linien und speichere PNGs.",
        geo: "Normgerechtes 40x20m-Handballfeld mit durchgezogenem 6m-Torraum, gestrichelter 9m-Freiwurflinie, 7m-Marke, 6:0-, 5:1- und 3:2:1-Abwehr sowie 3-Schritt-Animation und lokalem PNG-Export.",
      },
      "zh-hant": {
        seoTitle: "線上手球戰術板（6m 實線與 9m 虛線） | Playslate",
        metaDesc: "40x20m 手球場地，精確繪製 6m 實線與 9m 虛線弧，支援 6-0、5-1、3-2-1 防守陣型與本機 PNG 匯出。",
        uiTitle: "手球戰術板",
        uiDesc: "在標準 6m 與 9m 弧線球場切換 6-0、5-1 與 3-2-1 防守配置，規劃交叉跑位動畫並儲存 PNG。",
        geo: "40x20m 手球規格場地、6m 球門區實線與 9m 虛線、6-0/5-1/3-2-1 防守陣型與瀏覽器本機 PNG 匯出。",
      },
    },
  },
  volleyball: {
    icon: "/playslate/assets/sports/volleyball.svg",
    accent: "#D68042",
    spec: "6v6 / 1-Tap Rotate",
    presets: ["5-1", "4-2", "W Receive"],
    appName: "Playslate Online Volleyball Rotation & Tactics Board",
    shortLabel: { en: "Volleyball", ko: "배구", ja: "バレーボール", es: "Voleibol", de: "Volleyball", "zh-hant": "排球" },
    locales: {
      en: {
        seoTitle: "Online Volleyball Rotation & Tactics Board | Playslate",
        metaDesc: "Interactive 6v6 volleyball court board with 3m attack lines, 5-1 and 4-2 presets, 1-tap rotation shift, libero marker, and PNG export.",
        uiTitle: "Volleyball Rotation & Tactics Board",
        uiDesc: "Set up 5-1, 4-2, or W Serve Receive on a 6v6 court with 3m attack lines, shift all 6 spots with the 1-tap Rotate button, and save PNGs.",
        geo: "Two-tone 6v6 volleyball court whiteboard featuring 3m front-row attack lines, libero highlight, 5-1, 4-2, and W serve-receive presets, 1-tap clockwise rotation button, 3-step motion animation, and local PNG download.",
      },
      ko: {
        seoTitle: "온라인 배구 로테이션 작전판 (6인제, 1탭 회전) | Playslate",
        metaDesc: "6인제 배구 3m 어택라인, 5-1/4-2/W 리시브 포메이션, 1탭 로테이션 회전 버튼과 PNG 저장을 브라우저에서 바로 써 보세요.",
        uiTitle: "배구 로테이션 작전판",
        uiDesc: "3m 어택라인과 리베로가 구분된 6인제 코트에서 5-1, 4-2, W 리시브를 배치하고 1탭 로테이션 버튼으로 자리를 바로 돌려 보세요.",
        geo: "6인제 배구 3m 어택라인, 5-1/4-2/W 리시브 포메이션, 1탭 로테이션 회전, 3단계 애니메이션과 브라우저 로컬 PNG 저장을 지원해요.",
      },
      ja: {
        seoTitle: "オンラインバレーボール作戦・ローテ盤（6人制） | Playslate",
        metaDesc: "3mアタックライン、5-1・4-2・Wレシーブ配置、ワンタップローテーション回転、PNG保存対応のWebバレー作戦ボード。",
        uiTitle: "バレーボール作戦ボード",
        uiDesc: "6人制コートの5-1・4-2・Wレシーブを1タップで配置し、ローテボタンで全ポジションを時計回りに回転できます。",
        geo: "6人制バレーコート、3mアタックライン、5-1/4-2/Wレシーブ配置、1タップローテーション回転とローカルPNG保存に対応します。",
      },
      es: {
        seoTitle: "Pizarra de Voleibol y Rotaciones (6x6) | Playslate",
        metaDesc: "Cancha de voleibol 6x6 con líneas de 3 m, sistemas 5-1, 4-2 y recepción en W, botón de rotación en un toque y PNG.",
        uiTitle: "Pizarra de Voleibol y Rotaciones",
        uiDesc: "Configura 5-1, 4-2 o recepción en W sobre pista con líneas de 3 m, rota las 6 posiciones con un toque y guarda en PNG.",
        geo: "Pista 6x6 con líneas de ataque de 3 m, sistemas 5-1, 4-2 y recepción en W, botón de rotación en un clic y exportación PNG local.",
      },
      de: {
        seoTitle: "Online Volleyball Rotation & Taktiktafel | Playslate",
        metaDesc: "Interaktive 6v6-Volleyball-Tafel mit 3m-Angriffslinien, 5-1-, 4-2- und W-Annahme, 1-Tipp-Rotation und lokalem PNG-Export.",
        uiTitle: "Volleyball Taktiktafel",
        uiDesc: "Stelle 5-1, 4-2 oder W-Annahme auf dem 6v6-Feld mit 3m-Linien auf, drehe alle 6 Positionen per Rotieren-Button und speichere PNGs.",
        geo: "6v6-Volleyballfeld mit 3m-Linien, Libero-Markierung, 5-1-, 4-2- und W-Annahme, 1-Tipp-Rotation und lokalem PNG-Export.",
      },
      "zh-hant": {
        seoTitle: "線上排球輪轉戰術板（6人制單鍵輪轉） | Playslate",
        metaDesc: "6人制排球場含 3m 攻擊線、5-1 與 4-2 陣型、單鍵輪轉按鈕、自由球員標記與本機 PNG 匯出。",
        uiTitle: "排球輪轉戰術板",
        uiDesc: "在 3m 攻擊線球場切換 5-1、4-2 與 W 型接發陣型，按一下輪轉按鈕即可旋轉站位並匯出 PNG。",
        geo: "6人制排球場地、3m 攻擊線、5-1/4-2/W 型接發陣型、單鍵輪轉按鈕與瀏覽器本機 PNG 下載。",
      },
    },
  },
  hockey: {
    icon: "/playslate/assets/sports/ice-hockey.svg",
    accent: "#1A6FA8",
    spec: "Ice 6v6 / Field 11v11",
    presets: ["Ice 1-2-2", "Umbrella PP", "Field 4-3-3"],
    appName: "Playslate Online Ice & Field Hockey Whiteboard",
    shortLabel: { en: "Hockey", ko: "하키", ja: "ホッケー", es: "Hockey", de: "Hockey", "zh-hant": "冰球 / 曲棍球" },
    locales: {
      en: {
        seoTitle: "Online Ice & Field Hockey Coach Whiteboard | Playslate",
        metaDesc: "Switch between regulation ice hockey rink (6v6) and field hockey turf (11v11) in one click. Animate power plays and export PNG locally.",
        uiTitle: "Ice & Field Hockey Whiteboard",
        uiDesc: "Toggle seamlessly between a 6v6 frost ice rink and an 11v11 blue turf field with D-circles, draw power plays or penalty corners, and save PNGs.",
        geo: "Dual-surface hockey tactical whiteboard switching between 6v6 ice hockey rink (red/blue lines, creases, faceoff circles) and 11v11 field hockey turf (23m lines, shooting D-circles), with 3-step animation and local PNG export.",
      },
      ko: {
        seoTitle: "온라인 아이스하키, 필드하키 작전판 | Playslate",
        metaDesc: "6인제 아이스하키 빙판과 11인제 필드하키 블루 터프를 1탭으로 전환하고 파워플레이와 페널티 코너를 PNG로 저장해요.",
        uiTitle: "아이스하키, 필드하키 작전판",
        uiDesc: "6대6 아이스 링크와 11대11 필드 터프를 한 번에 전환하고 포체크, 엄브렐러 PP, 페널티 코너를 그려 PNG로 저장해 보세요.",
        geo: "6인제 아이스하키 빙판(블루라인, 페이스오프, 크리즈)과 11인제 필드하키 터프(23m, D서클)를 1탭 전환하는 하키 작전판이에요.",
      },
      ja: {
        seoTitle: "オンラインアイス・フィールドホッケー作戦盤 | Playslate",
        metaDesc: "6人制アイスホッケーリンクと11人制ホッケーターフをワンタップ切替。パワープレーやペナルティコーナーをPNG保存。",
        uiTitle: "アイス・フィールドホッケー作戦盤",
        uiDesc: "6人制アイスリンクと11人制ブルーコートを即座に切り替え、アンブレラPPやペナルティコーナーを描いてPNGで保存できます。",
        geo: "6人制アイスリンクと11人制フィールドターフの切替、パワープレー・ペナルティコーナー配置、3ステップ再生とローカルPNG保存に対応します。",
      },
      es: {
        seoTitle: "Pizarra de Hockey Hielo y Hockey Hierba | Playslate",
        metaDesc: "Cambia entre pista de hockey hielo 6x6 y campo de hockey hierba 11x11 en un clic. Dibuja superioridades y guarda PNG.",
        uiTitle: "Pizarra de Hockey Hielo y Hierba",
        uiDesc: "Alterna pista de hielo 6x6 y hierba 11x11 con semicírculo de tiro, prepara superioridades o penaltis córner y descarga en PNG.",
        geo: "Pizarra doble de hockey hielo (6x6) y hockey hierba (11x11 con áreas y líneas de 23 m), animación de 3 pasos y exportación PNG local.",
      },
      de: {
        seoTitle: "Online Eis- & Feldhockey Taktiktafel | Playslate",
        metaDesc: "Wechsle per Klick zwischen Eishockey-Feld (6v6) und Feldhockey-Kunstrasen (11v11) mit Schusskreis, Powerplay und PNG-Export.",
        uiTitle: "Eis- & Feldhockey Taktiktafel",
        uiDesc: "Schalte sofort zwischen 6v6-Eisfläche und 11v11-Kunstrasen um, zeichne Powerplay oder Kurze Ecke und speichere PNGs lokal.",
        geo: "Kombinierte Taktiktafel für 6v6-Eishockey und 11v11-Feldhockey mit Schusskreis, 3-Schritt-Animation und lokalem PNG-Export.",
      },
      "zh-hant": {
        seoTitle: "線上冰球與曲棍球戰術板（雙場地切換） | Playslate",
        metaDesc: "一鍵切換 6人制冰球場與 11人制曲棍球藍球場，規劃以多打少與短角球戰術並在本機匯出 PNG。",
        uiTitle: "冰球與曲棍球戰術板",
        uiDesc: "立即切換 6人制冰場與 11人制曲棍球場，套用前場壓迫、傘型進攻或短角球陣型並輸出 PNG。",
        geo: "雙場地戰術板支援 6人制冰球與 11人制曲棍球（23m 與射門圈）、三步驟動畫與瀏覽器本機 PNG 匯出。",
      },
    },
  },
  "water-polo": {
    icon: "/playslate/assets/sports/water-polo.svg",
    accent: "#0E6E9E",
    spec: "7v7 / 2m, 5m, 6m",
    presets: ["3-3 Arc", "4-2", "6-on-5"],
    appName: "Playslate Online Water Polo Tactics Board",
    shortLabel: { en: "Water Polo", ko: "수구", ja: "水球", es: "Waterpolo", de: "Wasserball", "zh-hant": "水球" },
    locales: {
      en: {
        seoTitle: "Online Water Polo Tactics Board (2m, 5m) | Playslate",
        metaDesc: "Regulation water polo pool board with 2m red, 5m yellow, 6m green, and half-pool lines, 6-on-5 man-up setups, and PNG export.",
        uiTitle: "Water Polo Tactics Board",
        uiDesc: "Diagram 3-3 arc, 4-2 double center, and 6-on-5 extra-man plays on a pool with 2m red, 5m yellow, and half-pool markers, then export PNG.",
        geo: "Regulation 7v7 water polo pool whiteboard with 2m red lines, 5m yellow lines, 6m green markers, white half-pool line, 3-3, 4-2, and 6-on-5 man-up presets, 3-step animation, and browser-local PNG export.",
      },
      ko: {
        seoTitle: "온라인 수구 작전판 (2m 빨강, 5m 노랑 라인) | Playslate",
        metaDesc: "2m 빨간 라인, 5m 노란 라인, 하프풀 표식이 있는 7인제 수구 풀에서 3-3, 4-2, 6대5 수적 우위를 그리고 PNG로 저장해요.",
        uiTitle: "수구 전술 작전판",
        uiDesc: "2m 빨강, 5m 노랑, 6m 초록 라인이 표시된 7인제 풀에서 3-3 아크, 4-2 더블 센터, 6대5 수적 우위 공격을 그려 보세요.",
        geo: "7인제 수구 국제규격 2m 빨간 라인, 5m 노란 라인, 6m 마커, 하프풀 라인, 3-3/4-2/6대5 수적 우위 프리셋과 로컬 PNG 저장을 지원해요.",
      },
      ja: {
        seoTitle: "オンライン水球作戦ボード（2m・5m・6mライン） | Playslate",
        metaDesc: "2m赤・5m黄・6m緑ラインを備えた7人制水球プールで3-3・4-2・6対5マンアップを描き、3ステップ再生とPNG保存に対応。",
        uiTitle: "水球作戦ボード",
        uiDesc: "2m・5m・6mライン付きの7人制プールで3-3アーク、4-2ダブルセンター、6対5マンアップを再生してPNGで保存できます。",
        geo: "7人制水球プール（2m赤・5m黄・6m緑・ハーフライン）、3-3/4-2/6対5配置、3ステップ再生とローカルPNG保存に対応します。",
      },
      es: {
        seoTitle: "Pizarra Táctica de Waterpolo (2 m, 5 m y 6 m) | Playslate",
        metaDesc: "Piscina de waterpolo 7x7 con líneas de 2 m roja, 5 m amarilla y mitad, ataque 6x5 en superioridad, animación y PNG.",
        uiTitle: "Pizarra Táctica de Waterpolo",
        uiDesc: "Prepara ataques 3-3, 4-2 doble boya o 6x5 en superioridad sobre piscina con líneas de 2 m y 5 m, y descarga en PNG.",
        geo: "Piscina reglamentaria 7x7 con líneas de 2 m roja, 5 m amarilla, 6 m verde y mitad, sistemas 3-3, 4-2 y 6x5, y exportación PNG local.",
      },
      de: {
        seoTitle: "Online Wasserball Taktiktafel (2m & 5m) | Playslate",
        metaDesc: "Wasserball-Becken (7v7) mit roter 2m-Linie, gelber 5m-Linie, Mittellinie, 6:5-Überzahl-Formationen und lokalem PNG-Export.",
        uiTitle: "Wasserball Taktiktafel",
        uiDesc: "Zeichne 3-3-Bogen, 4-2-Doppelcenter und 6:5-Überzahl auf dem Becken mit 2m- und 5m-Markierungen und exportiere scharfe PNGs.",
        geo: "7v7-Wasserballbecken mit roter 2m-, gelber 5m-, grüner 6m- und Mittellinie, 3-3, 4-2 und 6:5-Überzahl sowie lokalem PNG-Export.",
      },
      "zh-hant": {
        seoTitle: "線上水球戰術板（2m 紅線與 5m 黃線） | Playslate",
        metaDesc: "7人制水球泳池含 2m 紅線、5m 黃線與中線標記，支援 3-3、4-2 與 6 打 5 戰術配置與本機 PNG 下載。",
        uiTitle: "水球戰術板",
        uiDesc: "在標示 2m 紅線、5m 黃線與中線的 7人制泳池套用 3-3、4-2 或 6 打 5 站位，播放動畫並匯出 PNG。",
        geo: "7人制水球泳池（2m 紅線、5m 黃線、6m 綠標與中線）、3-3/4-2/6 打 5 陣型與瀏覽器本機 PNG 匯出。",
      },
    },
  },
};

function renderFontsHead(langKey) {
  return `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap" />
${pretendardLink(langKey)}`;
}

function renderHeader(langKey, activeCtx, policySection = "") {
  const L = LANDING_DATA[langKey] || LANDING_DATA.en;
  const U = UI_COMMON[langKey] || UI_COMMON.en;
  const mainHref = pagePath("playslate", langKey);
  const suppHref = supportPath("playslate", langKey);
  const privHref = privacyPath("playslate", langKey);

  let navHtml = "";
  if (activeCtx === "landing") {
    navHtml = `          <a class="ps-nav__link" href="#workbench-tool">${escHtml(L.navBoards)}</a>
          <a class="ps-nav__link" href="#features">${escHtml(L.navFeatures)}</a>
          <a class="ps-nav__link" href="#sports-overview">${escHtml(L.navSports)}</a>
          <a class="ps-nav__link" href="${suppHref}">${escHtml(L.navSupport)}</a>`;
  } else if (activeCtx === "policy") {
    navHtml = `          <a class="ps-nav__link" href="${mainHref}">Playslate</a>
          <a class="ps-nav__link" href="${playslateToolPath("soccer", langKey)}">${escHtml(L.navBoards)}</a>
          <a class="ps-nav__link" href="${privHref}"${policySection === "privacy" ? ' aria-current="page"' : ""}>${escHtml(U.privacy)}</a>
          <a class="ps-nav__link" href="${suppHref}"${policySection === "support" ? ' aria-current="page"' : ""}>${escHtml(U.support)}</a>`;
  } else {
    navHtml = `          <a class="ps-nav__link" href="${mainHref}">Playslate</a>
          <a class="ps-nav__link" href="${privHref}">${escHtml(U.privacy)}</a>
          <a class="ps-nav__link" href="${suppHref}">${escHtml(U.support)}</a>`;
  }

  return `  <header class="ps-header">
    <div class="ps-wrap ps-header__inner">
      <div class="ps-brand-group">
        <a class="ps-crumb__hub" href="${hubPath(langKey)}">
          ${renderBrandMarkSvg(18, "v3-brand__svg")}
          <span>DevLuce</span>
        </a>
        <span class="ps-crumb__sep" aria-hidden="true">/</span>
        <a class="ps-brand" href="${mainHref}">
          <img class="ps-brand__icon" src="/assets/icons/playslate-192.png" alt="Playslate icon" width="192" height="192" />
          <span class="ps-brand__name">Playslate</span>
        </a>
      </div>
      <div class="ps-header__right">
        <nav class="ps-nav" aria-label="Playslate navigation">
${navHtml}
        </nav>
${renderHeaderLangNav(langKey, activeCtx, policySection)}
      </div>
    </div>
  </header>`;
}

function renderFooter(langKey, langBarHtml) {
  const L = LANDING_DATA[langKey] || LANDING_DATA.en;
  const U = UI_COMMON[langKey] || UI_COMMON.en;
  const toolLinks = PLAYSLATE_TOOLS.map(
    (tid) => `          <a href="${playslateToolPath(tid, langKey)}">${escHtml(TOOL_META[tid].shortLabel[langKey])}</a>`
  ).join("\n");

  return `  <footer class="site-footer v3-footer">
    <div class="v3-container">
      <div class="v3-footer__grid v3-footer__grid--app">
        <div>
          <div class="v3-footer__brand">${renderBrandMarkSvg(20, "v3-footer__mark")}<span>Playslate — DevLuce Studio</span></div>
          <p class="v3-footer__tagline">${escHtml(L.footerTagline)}</p>
        </div>
        <div class="v3-footer__inline-links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${pagePath("playslate", langKey)}">Playslate</a>
${toolLinks}
          <a href="${privacyPath("playslate", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("playslate", langKey)}">${escHtml(U.support)}</a>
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
  <meta name="theme-color" content="#0B1218" />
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
${renderFontsHead(langKey)}${renderStudioSharedCss()}
  <link rel="stylesheet" href="/playslate/styles.css" />
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>`;
}

export function renderPlayslate(langKey) {
  const L = LANDING_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonical = fullUrl("playslate", langKey);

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
        "@id": `${SITE_ORIGIN}/playslate/#app`,
        name: "Playslate",
        applicationCategory: "SportsApplication",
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
          { "@type": "ListItem", position: 2, name: "Playslate", item: canonical },
        ],
      },
    ],
  };

  const metricsHtml = L.metrics
    .map(
      ([val, lbl], idx) => `            <div class="ps-metric">
              <div class="ps-metric__val${idx === 1 ? " ps-metric__val--accent" : ""}">${escHtml(val)}</div>
              <div class="ps-metric__lbl">${escHtml(lbl)}</div>
            </div>`
    )
    .join("\n");

  const toolCardsHtml = PLAYSLATE_TOOLS.map((tid) => {
    const meta = TOOL_META[tid];
    const loc = meta.locales[langKey];
    const href = playslateToolPath(tid, langKey);
    const presetChips = meta.presets.map((p) => `<span class="ps-chip">${escHtml(p)}</span>`).join("");
    return `          <article class="ps-sport-card" style="--sport-accent:${meta.accent}">
            <div>
              <div class="ps-sport-card__top">
                <div class="ps-sport-card__icon">
                  <img src="${meta.icon}" alt="${escHtml(meta.shortLabel[langKey])}" width="24" height="24" loading="lazy" decoding="async" />
                </div>
                <span class="ps-sport-card__spec">${escHtml(meta.spec)}</span>
              </div>
              <h3>${escHtml(loc.uiTitle)}</h3>
              <p>${escHtml(loc.uiDesc)}</p>
              <div class="ps-sport-card__presets">${presetChips}</div>
            </div>
            <div class="ps-sport-card__foot">
              <span class="ps-badge">HTML5 Canvas</span>
              <a class="ps-btn ps-btn--primary ps-btn--sm" href="${href}">${escHtml(L.openBoard)}</a>
            </div>
          </article>`;
  }).join("\n");

  const pillarsHtml = L.pillars
    .map(
      ([num, title, body]) => `          <article class="ps-pillar">
            <span class="ps-pillar__num tabular">${escHtml(num)}</span>
            <h3>${escHtml(title)}</h3>
            <p>${escHtml(body)}</p>
          </article>`
    )
    .join("\n");

  const eightHtml = L.eightSports
    .map(
      ([name, metaText, iconSrc, bgHex, isIce]) => `          <div class="ps-eight-item">
            <div class="ps-eight-swatch${isIce ? " ps-eight-swatch--ice" : ""}" style="background:${bgHex}">
              <img src="${iconSrc}" alt="${escHtml(name)}" width="24" height="24" loading="lazy" decoding="async" />
            </div>
            <div>
              <div class="ps-eight-item__name">${escHtml(name)}</div>
              <div class="ps-eight-item__meta">${escHtml(metaText)}</div>
            </div>
          </div>`
    )
    .join("\n");

  const langBar = renderFooterLangBar("playslate", langKey);

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${renderCommonHead({
  langKey,
  title: L.title,
  desc: L.desc,
  canonical,
  hreflangBlock: renderHreflangTags("playslate"),
  jsonLd,
})}
</head>
<body class="ps-page" data-app-skin="playslate">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>
${renderHeader(langKey, "landing")}

  <main id="main">
    <section class="ps-hero" aria-labelledby="ps-h1">
      <div class="ps-wrap ps-hero__grid">
        <div>
          <div class="ps-eyebrow">
            <span class="ps-badge ps-badge--orange"><span class="ps-eyebrow__dot" aria-hidden="true"></span>${escHtml(L.eyebrow)}</span>
          </div>
          <h1 id="ps-h1">${escHtml(L.h1)}</h1>
          <p class="ps-hero__sub">${escHtml(L.sub)}</p>
          <div class="ps-cta-row">
            <a class="ps-btn ps-btn--primary" href="#workbench-tool">${escHtml(L.ctaPrimary)}</a>
            <a class="ps-btn" href="#sports-overview">${escHtml(L.ctaSecondary)}</a>
          </div>
          <div class="ps-release-note" role="note">
            <span class="ps-release-note__dot" aria-hidden="true"></span>
            <span>${escHtml(L.releaseNote)}</span>
          </div>
        </div>

        <div class="ps-stage-card">
          <div class="ps-stage-card__frame">
            <img src="/playslate/og/web-og-1200x630.png" alt="${escHtml(L.heroAlt)}" width="1200" height="630" loading="eager" fetchpriority="high" decoding="async" />
          </div>
          <div class="ps-stage-metrics">
${metricsHtml}
          </div>
        </div>
      </div>
    </section>

    <section class="ps-band ps-band--surface" id="workbench-tool" aria-labelledby="ps-tools-heading">
      <div class="ps-wrap">
        <div class="ps-sec-head">
          <h2 id="ps-tools-heading">${escHtml(L.secToolsTitle)}</h2>
          <p>${escHtml(L.secToolsSub)}</p>
        </div>
        <div class="ps-tools-grid">
${toolCardsHtml}
        </div>
      </div>
    </section>

    <section class="ps-band" id="features" aria-labelledby="ps-pillars-heading">
      <div class="ps-wrap">
        <div class="ps-sec-head">
          <h2 id="ps-pillars-heading">${escHtml(L.secPillarsTitle)}</h2>
          <p>${escHtml(L.secPillarsSub)}</p>
        </div>
        <div class="ps-pillars">
${pillarsHtml}
        </div>
      </div>
    </section>

    <section class="ps-band ps-band--surface" id="sports-overview" aria-labelledby="ps-eight-heading">
      <div class="ps-wrap">
        <div class="ps-sec-head">
          <h2 id="ps-eight-heading">${escHtml(L.secEightTitle)}</h2>
          <p>${escHtml(L.secEightSub)}</p>
        </div>
        <div class="ps-eight-grid">
${eightHtml}
        </div>
      </div>
    </section>

    <section class="ps-band" aria-labelledby="ps-priv-heading">
      <div class="ps-wrap">
        <div class="ps-sec-head ps-sec-head--row">
          <h2 id="ps-priv-heading">${escHtml(L.secPrivTitle)}</h2>
          <a style="font-size:14px;font-weight:700;" href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
        </div>
        <div class="ps-two-col">
          <article class="ps-card">
            <div>
              <h3>${escHtml(U.privacyPolicy)}</h3>
              <p>${escHtml(L.privacySummary)}</p>
            </div>
            <div>
              <a class="ps-btn ps-btn--sm" href="${privacyPath("playslate", langKey)}">${escHtml(U.privacyPolicy)}</a>
            </div>
          </article>
          <article class="ps-card">
            <div>
              <h3>${escHtml(U.support)}</h3>
              <p>${escHtml(L.supportSummary)}</p>
            </div>
            <div>
              <a class="ps-btn ps-btn--sm" href="${supportPath("playslate", langKey)}">${escHtml(U.support)}</a>
            </div>
          </article>
        </div>
        <div class="ps-geo">${escHtml(L.geo)}</div>
      </div>
    </section>
  </main>

${renderFooter(langKey, langBar)}
  <script src="/studio-analytics.js" defer></script>
</body>
</html>
`;
}

export function renderPlayslatePolicy(section, langKey) {
  const isKo = langKey === "ko";
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonical = isKo
    ? `${SITE_ORIGIN}/playslate/ko/${section}/`
    : `${SITE_ORIGIN}/playslate/${section}/`;

  const isPrivacy = section === "privacy";
  const title = isPrivacy
    ? isKo
      ? "개인정보처리방침 | Playslate"
      : "Privacy Policy | Playslate"
    : isKo
      ? "고객지원 및 사용 안내 | Playslate"
      : "Support & User Guide | Playslate";

  const desc = isPrivacy
    ? isKo
      ? "Playslate 개인정보처리방침: 데이터 미수집, 개인 iCloud 동기화, Apple StoreKit 2 결제 처리 원칙을 안내해요."
      : "Playslate Privacy Policy: Data Not Collected, Private CloudKit (iCloud) sync, pure Apple StoreKit 2, and local HTML5 Canvas web boards."
    : isKo
      ? "Playslate 고객지원: 8종 종목 전환, 60fps MP4 저장, iCloud 동기화, StoreKit 2 구매 복원과 7종 웹 작전판 안내."
      : "Playslate Support: switching among 8 sports, 60fps MP4 exports, Private iCloud sync, StoreKit 2 purchase restoration, and 7 browser boards.";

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
    bodyHtml = `      <div class="ps-doc-head">
        <span class="ps-badge ps-badge--turf">Effective ${EFFECTIVE_DATE_EN} | Data Not Collected</span>
        <h1>Playslate Privacy Policy</h1>
        <p style="margin:0;color:var(--ps-ink-secondary);">Built without user accounts, advertising frameworks, or cross-app tracking. Your playbooks stay on your Apple devices and in your own Private iCloud account.</p>
      </div>

      <section class="ps-doc-section">
        <h2>1. Data Not Collected, Zero Ads, Zero Tracking</h2>
        <p>Playslate (<code>com.devluce.playslate</code>) does not require account sign-up or login. We do not collect personal identifiers, location data, usage analytics, or advertising IDs. Playslate includes zero third-party ad networks, zero cross-app tracking (no ATT prompt required), and zero third-party analytics SDKs.</p>
      </section>

      <section class="ps-doc-section">
        <h2>2. On-Device Storage &amp; Optional Private iCloud Sync</h2>
        <ul>
          <li><strong>Local playbooks, rosters, images, and 60fps MP4 videos</strong> are stored and rendered entirely on your device, working 100% offline.</li>
          <li><strong>Private CloudKit (iCloud) Sync:</strong> When you enable iCloud Sync on iPhone, iPad, or Mac, your playbooks sync directly through Apple's Private CloudKit database tied to your personal Apple Account. DevLuce Studio cannot view, access, or recover data stored in your Private iCloud container.</li>
          <li><strong>7 Browser Tactics Boards:</strong> Every web board at <code>/playslate/tools/*</code> runs locally inside your browser using HTML5 Canvas. Your formations, drawn arrows, and exported PNGs are never uploaded to any server.</li>
        </ul>
      </section>

      <section class="ps-doc-section">
        <h2>3. In-App Purchases via Pure Apple StoreKit 2</h2>
        <p>Optional Playslate Pro subscriptions and lifetime upgrades are processed directly by Apple through <strong>Apple StoreKit 2</strong>. DevLuce Studio never receives your payment card, billing address, or Apple Account credentials. Entitlement checks and purchase restoration run natively through Apple's on-device APIs.</p>
        <div class="ps-doc-table-wrap">
          <table class="ps-doc-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Technology</th>
                <th>Developer Access</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Playbooks &amp; Rosters</td>
                <td>On-device storage &amp; Private CloudKit (iCloud)</td>
                <td>None (encrypted under your Apple Account)</td>
              </tr>
              <tr>
                <td>In-App Purchases</td>
                <td>Apple StoreKit 2 (pure native)</td>
                <td>None (Apple processes all billing directly)</td>
              </tr>
              <tr>
                <td>Ads &amp; Analytics SDKs</td>
                <td>None installed (0 ad SDKs, 0 ATT)</td>
                <td>None (Data Not Collected)</td>
              </tr>
              <tr>
                <td>7 Web Tactics Boards</td>
                <td>Local HTML5 Canvas in browser</td>
                <td>None (zero bytes uploaded)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="ps-doc-section">
        <h2>4. Your Controls &amp; Contact</h2>
        <p>You can export a local backup, turn off iCloud sync, or delete all local playbooks directly inside Playslate Settings at any time. For privacy inquiries, email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>
      </section>`;
  } else if (isPrivacy && isKo) {
    bodyHtml = `      <div class="ps-doc-head">
        <span class="ps-badge ps-badge--turf">시행일 ${EFFECTIVE_DATE_KO} | 데이터 미수집</span>
        <h1>Playslate 개인정보처리방침</h1>
        <p style="margin:0;color:var(--ps-ink-secondary);">계정 가입, 외부 광고 SDK, 사용자 추적 없이 설계했어요. 전술과 로스터는 사용자 기기와 개인 iCloud 안에만 안전하게 보관돼요.</p>
      </div>

      <section class="ps-doc-section">
        <h2>1. 데이터 미수집, 무광고, 추적 없음 원칙</h2>
        <p>Playslate(<code>com.devluce.playslate</code>)는 회원가입이나 로그인을 요구하지 않아요. 이름, 이메일, 위치, 기기 광고 식별자(IDFA), 사용 행태 분석 데이터를 수집하거나 제3자에게 전송하지 않아요. 외부 광고 SDK, 교차 앱 추적(ATT), 제3자 분석 SDK를 전혀 포함하지 않아요.</p>
      </section>

      <section class="ps-doc-section">
        <h2>2. 온디바이스 저장과 선택적 개인 iCloud 동기화</h2>
        <ul>
          <li><strong>플레이북, 팀 로스터, PNG 이미지, 60fps MP4 영상</strong>은 모두 기기 내부에서 렌더링하고 저장해 100% 오프라인으로 동작해요.</li>
          <li><strong>개인 iCloud (Private CloudKit) 동기화:</strong> iCloud 동기화를 켜면 전술 데이터는 Apple의 개인 Private CloudKit 데이터베이스(사용자 본인 Apple 계정)에만 암호화 동기화돼요. 개발자는 사용자의 iCloud 데이터를 열람하거나 접근할 수 없어요.</li>
          <li><strong>브라우저 웹 작전판 7종:</strong> <code>/playslate/tools/*</code>의 7종 작전판은 HTML5 Canvas로 브라우저 안에서만 처리돼요. 그린 화살표나 내보낸 PNG 이미지는 서버로 업로드되지 않아요.</li>
        </ul>
      </section>

      <section class="ps-doc-section">
        <h2>3. 순정 Apple StoreKit 2 결제 처리</h2>
        <p>선택형 Playslate Pro 구독 및 평생 이용권 결제는 <strong>Apple StoreKit 2</strong>를 통해 Apple이 직접 처리해요. DevLuce Studio는 사용자의 카드 번호, 청구지 주소, Apple 계정 정보에 접근하지 않으며 구매 확인과 복원 역시 Apple 온디바이스 API로 직접 처리돼요.</p>
        <div class="ps-doc-table-wrap">
          <table class="ps-doc-table">
            <thead>
              <tr>
                <th>항목</th>
                <th>처리 방식</th>
                <th>개발자 접근 여부</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>전술 및 팀 로스터</td>
                <td>온디바이스 저장 및 개인 Private CloudKit (iCloud)</td>
                <td>없음 (사용자 Apple 계정 전용 암호화)</td>
              </tr>
              <tr>
                <td>인앱 결제 및 구독</td>
                <td>순정 Apple StoreKit 2</td>
                <td>없음 (Apple이 직접 결제 처리)</td>
              </tr>
              <tr>
                <td>광고 및 외부 분석 SDK</td>
                <td>미탑재 (광고 SDK 0건, ATT 0건)</td>
                <td>없음 (Data Not Collected)</td>
              </tr>
              <tr>
                <td>웹 작전판 7종</td>
                <td>브라우저 로컬 HTML5 Canvas 처리</td>
                <td>없음 (서버 업로드 0바이트)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="ps-doc-section">
        <h2>4. 이용자 통제와 문의처</h2>
        <p>Playslate 설정에서 로컬 백업 파일 저장, iCloud 동기화 끄기, 기기 내 전술 삭제를 언제든 직접 할 수 있어요. 개인정보 관련 문의는 <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>로 보내 주세요.</p>
      </section>`;
  } else if (!isPrivacy && !isKo) {
    bodyHtml = `      <div class="ps-doc-head">
        <span class="ps-badge ps-badge--orange">Support | com.devluce.playslate</span>
        <h1>Playslate Support &amp; User Guide</h1>
        <p style="margin:0;color:var(--ps-ink-secondary);">Guidance for our 7 interactive browser boards, switching among 8 sports, 60fps MP4 exports, Private iCloud sync, and Apple StoreKit 2 purchases.</p>
      </div>

      <section class="ps-doc-section">
        <h2>Direct Support Contact</h2>
        <p>Email DevLuce Studio at <a href="mailto:${SUPPORT_EMAIL}"><strong>${SUPPORT_EMAIL}</strong></a>. Please include your device (iPhone, iPad, Mac, or browser) and sport board so we can help quickly.</p>
        <p><strong>Release Schedule:</strong> Playslate for iOS 17+, iPadOS 17+, and macOS 14+ is scheduled for release on Apple platforms in February 2027. All 7 browser tactics boards (<a href="/playslate/tools/soccer/">Soccer</a>, <a href="/playslate/tools/futsal/">Futsal</a>, <a href="/playslate/tools/basketball/">Basketball</a>, <a href="/playslate/tools/handball/">Handball</a>, <a href="/playslate/tools/volleyball/">Volleyball</a>, <a href="/playslate/tools/hockey/">Hockey</a>, <a href="/playslate/tools/water-polo/">Water Polo</a>) are live today.</p>
      </section>

      <section class="ps-doc-section">
        <h2>Common Topics</h2>
        <details class="ps-faq-item" open>
          <summary>How do I switch between the 8 sports?</summary>
          <div class="ps-faq-item__body">Your chosen primary sport opens directly for a clean single-sport workspace. Open the Formation &amp; Court sheet and expand Switch Sport anytime to change courts without losing your saved playbooks.</div>
        </details>
        <details class="ps-faq-item">
          <summary>How do I restore purchases or manage a subscription?</summary>
          <div class="ps-faq-item__body">Open Playslate Settings and tap <strong>Restore Purchases</strong> to verify your Apple Account directly through Apple StoreKit 2. Subscriptions can be managed or canceled anytime in Apple Settings &gt; Apple Account &gt; Subscriptions.</div>
        </details>
        <details class="ps-faq-item">
          <summary>Why is iCloud sync paused or waiting?</summary>
          <div class="ps-faq-item__body">Confirm you are signed into iCloud with iCloud Drive enabled in Apple Settings. Playslate stores every edit locally first and syncs automatically through Private CloudKit once your device reconnects.</div>
        </details>
        <details class="ps-faq-item">
          <summary>How do I export a 60fps MP4 or save a browser PNG?</summary>
          <div class="ps-faq-item__body">In the Apple app, open Share to render 9:16 vertical or 16:9 widescreen MP4 clips on device and verify Photos Add-Only permission if saving directly to Photos. On the 7 browser boards, click <strong>Save as PNG</strong> to download an instant high-resolution image locally.</div>
        </details>
      </section>`;
  } else {
    bodyHtml = `      <div class="ps-doc-head">
        <span class="ps-badge ps-badge--orange">고객지원 | com.devluce.playslate</span>
        <h1>Playslate 고객지원 및 사용 안내</h1>
        <p style="margin:0;color:var(--ps-ink-secondary);">7종 브라우저 웹 작전판, 8종 종목 전환, 60fps MP4 내보내기, 개인 iCloud 동기화, StoreKit 2 구매 복원 방법을 안내해요.</p>
      </div>

      <section class="ps-doc-section">
        <h2>공식 지원 이메일</h2>
        <p>문의는 <a href="mailto:${SUPPORT_EMAIL}"><strong>${SUPPORT_EMAIL}</strong></a>로 보내 주세요. 사용 중인 기기(iPhone, iPad, Mac 또는 브라우저)와 종목을 함께 적어 주시면 더 빠르게 도와드릴 수 있어요.</p>
        <p><strong>출시 일정 안내:</strong> iOS 17+, iPadOS 17+, macOS 14+ 네이티브 앱은 2027년 2월 출시를 준비하고 있어요. 7종 브라우저 작전판(<a href="/playslate/ko/tools/soccer/">축구</a>, <a href="/playslate/ko/tools/futsal/">풋살</a>, <a href="/playslate/ko/tools/basketball/">농구</a>, <a href="/playslate/ko/tools/handball/">핸드볼</a>, <a href="/playslate/ko/tools/volleyball/">배구</a>, <a href="/playslate/ko/tools/hockey/">하키</a>, <a href="/playslate/ko/tools/water-polo/">수구</a>)은 지금 바로 쓸 수 있어요.</p>
      </section>

      <section class="ps-doc-section">
        <h2>자주 묻는 안내</h2>
        <details class="ps-faq-item" open>
          <summary>8종 스포츠 종목은 어떻게 바꾸나요?</summary>
          <div class="ps-faq-item__body">처음 고른 주력 종목이 기본 화면으로 열리고, 포메이션과 코트 시트 맨 아래의 <strong>다른 종목으로 바꾸기</strong>를 누르면 기존 전술을 그대로 둔 채 언제든 다른 종목 코트로 전환할 수 있어요.</div>
        </details>
        <details class="ps-faq-item">
          <summary>구매 복원과 구독 관리는 어떻게 하나요?</summary>
          <div class="ps-faq-item__body">Playslate 설정에서 <strong>구매 복원</strong>을 누르면 로그인된 Apple 계정의 권한이 Apple StoreKit 2를 통해 바로 확인돼요. 구독 관리와 해지는 기기의 설정 &gt; Apple 계정 &gt; 구독에서 언제든 변경할 수 있어요.</div>
        </details>
        <details class="ps-faq-item">
          <summary>iCloud 동기화가 바로 반영되지 않아요</summary>
          <div class="ps-faq-item__body">기기 설정에서 iCloud 로그인과 iCloud Drive가 켜져 있는지 확인해 주세요. 모든 전술은 먼저 기기 안에 저장되고, 인터넷에 연결되면 개인 Private CloudKit을 통해 자동으로 동기화해요.</div>
        </details>
        <details class="ps-faq-item">
          <summary>60fps MP4 저장과 웹 PNG 저장은 어떻게 하나요?</summary>
          <div class="ps-faq-item__body">Apple 앱에서는 공유 화면에서 9:16 세로 영상이나 16:9 가로 영상을 기기 안에서 바로 렌더링할 수 있어요(사진 앱 저장 시 사진 추가 권한 확인). 7종 웹 작전판에서는 상단 <strong>PNG로 저장</strong> 버튼을 누르면 고해상도 이미지가 즉시 내려받아져요.</div>
        </details>
      </section>`;
  }

  const langBar = renderFooterLangBar("playslate", langKey, { koOnly: true, section });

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
<body class="ps-page" data-app-skin="playslate">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>
${renderHeader(langKey, "policy", section)}

  <main id="main">
    <div class="ps-wrap ps-wrap--prose" style="padding-bottom:56px;">
${bodyHtml}
    </div>
  </main>

${renderFooter(langKey, langBar)}
</body>
</html>
`;
}

const BANNER_COPY = {
  en: {
    title: "Animated 60fps MP4 & Private iCloud Sync",
    desc: "Animated play videos, custom team rosters, and Private iCloud sync are in the Playslate Apple app (coming February 2027).",
    cta: "Explore Playslate",
  },
  ko: {
    title: "60fps MP4 영상과 개인 iCloud 동기화",
    desc: "움직이는 60fps 전술 영상, 팀 로스터, 개인 iCloud 동기화는 2027년 2월 출시 예정인 Playslate Apple 앱에서 쓸 수 있어요.",
    cta: "Playslate 살펴보기",
  },
  ja: {
    title: "60fps MP4動画とプライベートiCloud同期",
    desc: "動く60fps作戦動画・チーム名簿・プライベートiCloud同期は2027年2月公開予定のPlayslateアプリで利用できます。",
    cta: "Playslateを見る",
  },
  es: {
    title: "Vídeos MP4 a 60fps y sincronización iCloud",
    desc: "Los vídeos animados a 60fps, plantillas personalizadas y sincronización privada con iCloud llegan a la app Playslate en febrero de 2027.",
    cta: "Explorar Playslate",
  },
  de: {
    title: "60fps-MP4-Videos und privater iCloud-Sync",
    desc: "Animierte 60fps-Videos, eigene Kader und privater iCloud-Sync kommen ab Februar 2027 mit der nativen Playslate-App.",
    cta: "Playslate entdecken",
  },
  "zh-hant": {
    title: "60fps MP4 動態影片與私人 iCloud 同步",
    desc: "流暢 60fps 跑位影片、自訂球隊名單與私人 iCloud 同步，將於 2027 年 2 月隨 Playslate Apple 原生應用推出。",
    cta: "探索 Playslate",
  },
};

export function renderPlayslateTool(toolId, langKey) {
  const meta = TOOL_META[toolId];
  const loc = meta.locales[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonical = `${SITE_ORIGIN}${playslateToolPath(toolId, langKey)}`;
  const banner = BANNER_COPY[langKey] || BANNER_COPY.en;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: meta.appName,
        url: canonical,
        applicationCategory: "SportsApplication",
        operatingSystem: "Web",
        browserRequirements: "Requires JavaScript and HTML5 Canvas",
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
          { "@type": "ListItem", position: 2, name: "Playslate", item: fullUrl("playslate", langKey) },
          { "@type": "ListItem", position: 3, name: meta.shortLabel[langKey], item: canonical },
        ],
      },
    ],
  };

  const toolTabsHtml = PLAYSLATE_TOOLS.map((tid) => {
    const tMeta = TOOL_META[tid];
    const href = playslateToolPath(tid, langKey);
    const active = tid === toolId ? ' aria-current="page"' : "";
    return `        <a class="ps-tool-tab" href="${href}"${active}><img src="${tMeta.icon}" alt="" width="16" height="16" /><span>${escHtml(tMeta.shortLabel[langKey])}</span></a>`;
  }).join("\n");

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
<body class="ps-page" data-app-skin="playslate">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>
${renderHeader(langKey, toolId)}

  <div class="ps-tool-subnav">
    <div class="ps-wrap">
      <div class="ps-tool-tabs" role="navigation" aria-label="Playslate Tactics Boards">
${toolTabsHtml}
      </div>
    </div>
  </div>

  <main id="main">
    <section class="ps-tool-hero">
      <div class="ps-wrap">
        <h1>${escHtml(loc.uiTitle)}</h1>
        <p>${escHtml(loc.uiDesc)}</p>
      </div>
    </section>

    <section class="ps-tool-main">
      <div class="ps-wrap">
        <div id="ps-board-root" data-playslate-board data-sport="${toolId}" data-lang="${langKey}"></div>
        <noscript>
          <div class="ps-doc-section">JavaScript and HTML5 Canvas are required to run this interactive Playslate tactics board.</div>
        </noscript>

        <div class="ps-geo">${escHtml(loc.geo)}</div>

        <aside class="ps-app-banner">
          <div class="ps-app-banner__left">
            <img class="ps-app-banner__icon" src="/assets/icons/playslate-192.png" alt="Playslate icon" width="192" height="192" loading="lazy" decoding="async" />
            <div>
              <h2 class="ps-app-banner__title">${escHtml(banner.title)}</h2>
              <p class="ps-app-banner__desc">${escHtml(banner.desc)}</p>
            </div>
          </div>
          <a class="ps-btn ps-btn--primary ps-btn--sm" href="${pagePath("playslate", langKey)}">${escHtml(banner.cta)}</a>
        </aside>
      </div>
    </section>
  </main>

${renderFooter(langKey, langBar)}
  <script src="/playslate/playslate-board.js" defer></script>
  <script src="/studio-analytics.js" defer></script>
</body>
</html>
`;
}
