import {
  SITE_ORIGIN,
  ALL_IN_LANGUAGE,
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
  renderStudioLangScript,
  renderStudioSharedCss,
  pretendardLink,
} from "./common.mjs";

/* ============================================================
 * 20. CELRIK (App #21 — 2D Onion-Skin Flipbook Studio & 12-Frame Browser GIF89a Tool)
 * ============================================================ */
const CK_PALETTE = [
  ["#1E242B", "Sumi Ink"],
  ["#D93B30", "Vermilion"],
  ["#E5484D", "Coral"],
  ["#2563EB", "Cobalt"],
  ["#0D9488", "Teal"],
  ["#D97706", "Amber"],
  ["#7C3AED", "Violet"],
  ["#16A34A", "Pine"],
];

const CK_DATA = {
  en: {
    appName: "Celrik: 2D Flipbook Animation",
    altName: "Celrik — 2D 플립북 애니메이션",
    webToolName: "Celrik 12-Frame Browser Flipbook GIF Tool",
    title: "Celrik — 2D Onion-Skin Flipbook Studio & Browser GIF Tool",
    desc: "Draw 12-frame onion-skin flipbooks and export clean GIF89a loops in your browser. Explore 6 tracing guides, 5 tools, and 9:16 sheets offline.",
    ogDesc: "Draw 12-frame 2D animations with coral-cobalt onion-skin on an illuminated HTML5 Canvas light-table and download clean GIF89a files locally.",
    navTool: "12-Frame GIF Tool",
    themeAria: "Toggle Light-Table or Dark Booth theme",
    deskTitle: "12-Frame Light-Table Flipbook",
    resetBtn: "Reset Sample",
    toolsLabel: "Tool",
    penBtn: "Pen",
    eraserBtn: "Eraser",
    undoBtn: "Undo",
    clearBtn: "Clear",
    onionLabel: "Onion-Skin ON",
    guideLabel: "Guide",
    guides: [
      ["bounce", "Bounce"],
      ["walk", "Walk"],
      ["none", "Off"],
    ],
    playBtn: "Play",
    addFrameBtn: "+ Frame",
    dupFrameBtn: "Duplicate",
    delFrameBtn: "Delete",
    dockHint: "Draw directly on the sunlit paper, toggle coral/cobalt onion-skin, add up to 12 frames, and download a clean GIF89a file with zero uploads.",
    exportBtn: "Download GIF89a",
    redownloadBtn: "Download Again",
    bridgeCopy: "Your 12-frame GIF is ready. Open Celrik on iOS or Android for up to 120 frames per project, all 6 tracing guides, 5 drawing tools, 9:16 contact sheets, and offline storage.",
    geoBody: "Celrik (com.devluce.celrik) is an offline 2D onion-skin flipbook animation studio for iOS and Android inspired by an illuminated drafting light-table and 3-hole aluminum pegbar. Opening directly onto the canvas with zero login screens, Celrik delivers 60fps vector drawing with 5 studio tools (Pen, Pencil, Marker, Eraser, Area Fill), 18 curated colors, 30+ Undo/Redo steps, 2-finger zoom, and 1:1, 4:5, or 16:9 ratios. Creators toggle red-blue or colorblind-safe amber-teal onion-skin across 1-2 frames, follow 6 built-in tracing guides, play loops or ping-pong at 6-24 fps, and export watermark-less GIFs plus 9:16 6-frame contact sheets locally with JSON backup.",
  },
  ko: {
    appName: "Celrik — 2D 플립북 애니메이션",
    altName: "Celrik: 2D Flipbook Animation",
    webToolName: "Celrik 12프레임 브라우저 어니언스킨 플립북 GIF 도구",
    title: "Celrik — 2D 어니언스킨 플립북 & 12프레임 브라우저 GIF 도구",
    desc: "브라우저에서 레드·블루 어니언스킨으로 12프레임 플립북을 그리고 워터마크 없는 GIF를 저장하세요. 앱에서 6종 트레이싱 가이드와 9:16 시트를 오프라인 지원합니다.",
    ogDesc: "발광 라이트테이블 HTML5 Canvas에서 코랄·코발트 어니언스킨으로 최대 12프레임 플립북을 그리고 워터마크 없는 GIF89a를 로컬 저장하세요.",
    navTool: "12프레임 GIF 도구",
    themeAria: "라이트테이블 / 암실 라이트박스 전환",
    deskTitle: "12프레임 라이트테이블 플립북",
    resetBtn: "샘플 초기화",
    toolsLabel: "도구",
    penBtn: "펜",
    eraserBtn: "지우개",
    undoBtn: "실행 취소",
    clearBtn: "지우기",
    onionLabel: "어니언스킨 ON",
    guideLabel: "가이드",
    guides: [
      ["bounce", "튀는 공"],
      ["walk", "걷기"],
      ["none", "끄기"],
    ],
    playBtn: "재생",
    addFrameBtn: "+ 프레임",
    dupFrameBtn: "복제",
    delFrameBtn: "삭제",
    dockHint: "발광 작화지 위에 직접 선을 긋고, 코랄·코발트 어니언스킨과 최대 12프레임 타임라인으로 워터마크 없는 GIF89a를 서버 전송 없이 저장하세요.",
    exportBtn: "GIF89a 다운로드",
    redownloadBtn: "다시 다운로드",
    bridgeCopy: "12프레임 GIF가 완성되었습니다. Celrik 앱에서 프로젝트당 최대 120프레임, 6종 트레이싱 가이드, 5가지 도구, 9:16 컨택트 시트, 로컬 JSON 백업을 오프라인으로 이어가세요.",
    geoBody: "Celrik(com.devluce.celrik)은 발광 제도판과 3홀 알루미늄 페그바를 담아낸 오프라인 2D 어니언스킨 플립북 애니메이션 스튜디오 앱(iOS·Android)입니다. 로그인 없이 1초 만에 캔버스에 진입해 펜·연필·마커·지우개·영역 채우기 5도구, 18색 팔레트, 30단계+ Undo/Redo, 1:1·4:5·16:9 비율로 60fps 벡터 드로잉을 수행합니다. 레드·블루 및 색약 친화 앰버·틸 어니언스킨, 6종 내장 트레이싱 가이드, 6~24fps 필름스트립 루프·핑퐁 재생, 영구 무워터마크 로컬 GIF 및 9:16 6컷 컨택트 시트, 로컬 JSON 백업을 제공합니다.",
  },
  ja: {
    appName: "Celrik — パラパラ漫画・2Dアニメ作成",
    altName: "Celrik: 2D Flipbook Animation",
    webToolName: "Celrik 12フレーム・ブラウザ・パラパラ漫画GIFツール",
    title: "Celrik — 2Dオニオンスキン・パラパラ漫画＆12フレームGIFツール",
    desc: "ブラウザ上で赤青オニオンスキンを使い12フレームのパラパラ漫画を描いて透かしなしGIFを保存。アプリ版は6種トレース見本と9:16シートをオフライン対応。",
    ogDesc: "光るライトテーブルHTML5 Canvasで赤青オニオンスキン付き12フレーム作画を行い、透かしなしGIF89aを端末内で書き出せます。",
    navTool: "12フレームGIFツール",
    themeAria: "ライトテーブル／暗室モード切替",
    deskTitle: "12フレーム・ライトテーブル作画",
    resetBtn: "見本を戻す",
    toolsLabel: "ツール",
    penBtn: "ペン",
    eraserBtn: "消しゴム",
    undoBtn: "戻す",
    clearBtn: "消去",
    onionLabel: "オニオンスキン ON",
    guideLabel: "見本",
    guides: [
      ["bounce", "ボール"],
      ["walk", "歩き"],
      ["none", "オフ"],
    ],
    playBtn: "再生",
    addFrameBtn: "+ コマ追加",
    dupFrameBtn: "複製",
    delFrameBtn: "削除",
    dockHint: "光る作画紙に直接描き、赤青オニオンスキンと最大12コマのフィルムストリップで透かしなしGIF89aをブラウザ内で書き出せます。",
    exportBtn: "GIF89aを保存",
    redownloadBtn: "もう一度保存",
    bridgeCopy: "12フレームのGIFが完成しました。Celrik アプリなら最大120フレーム、全6種のトレース見本、5種ツール、9:16コンタクトシート、オフライン保存に対応します。",
    geoBody: "Celrik（com.devluce.celrik）は、光るライトテーブルと3穴アルミタップを再現したオフライン2Dオニオンスキン・パラパラ漫画スタジオアプリ（iOS・Android）です。ログイン不要で起動1秒からキャンバスに入り、5ツール・18色パレット・30段階以上のやり直し・3比率で60fpsベクター作画が可能。赤青および色覚配慮アンバー／ティールのオニオンスキン、6種トレース見本、6〜24fps再生、透かしなしローカルGIF＆9:16シート出力、ローカルJSONバックアップに対応しています。",
  },
  es: {
    appName: "Celrik: Animación Flipbook 2D",
    altName: "Celrik: 2D Flipbook Animation",
    webToolName: "Celrik Herramienta Web de Flipbook 2D de 12 Cuadros",
    title: "Celrik — Estudio de Flipbook 2D con Papel Cebolla y GIF",
    desc: "Dibuja flipbooks 2D de 12 cuadros con papel cebolla y exporta GIF limpios en tu navegador. Obtén 6 guías de calco, 5 herramientas y hojas 9:16 offline.",
    ogDesc: "Dibuja animaciones 2D de 12 cuadros con papel cebolla rojo y azul en HTML5 Canvas y descarga GIF89a limpios sin subidas al servidor.",
    navTool: "Herramienta GIF",
    themeAria: "Alternar Mesa de Luz o Cabina Oscura",
    deskTitle: "Mesa de Luz Flipbook de 12 Cuadros",
    resetBtn: "Restaurar",
    toolsLabel: "Trazo",
    penBtn: "Pluma",
    eraserBtn: "Borrador",
    undoBtn: "Deshacer",
    clearBtn: "Limpiar",
    onionLabel: "Papel cebolla ON",
    guideLabel: "Guía",
    guides: [
      ["bounce", "Pelota"],
      ["walk", "Caminar"],
      ["none", "No"],
    ],
    playBtn: "Reproducir",
    addFrameBtn: "+ Cuadro",
    dupFrameBtn: "Duplicar",
    delFrameBtn: "Borrar",
    dockHint: "Dibuja sobre el papel iluminado, activa el papel cebolla rojo/azul, añade hasta 12 cuadros y descarga tu GIF89a limpio de forma local.",
    exportBtn: "Descargar GIF89a",
    redownloadBtn: "Descargar otra vez",
    bridgeCopy: "Tu GIF de 12 cuadros está listo. Abre Celrik en iOS o Android para dibujar hasta 120 cuadros, usar las 6 guías de calco, 5 herramientas y hojas de contacto 9:16 offline.",
    geoBody: "Celrik (com.devluce.celrik) es un estudio offline de animación flipbook 2D para iOS y Android inspirado en una mesa de luz retroiluminada y regleta de 3 pines. Sin registros, ofrece dibujo vectorial a 60 fps con 5 herramientas base, 18 colores, más de 30 pasos de deshacer, papel cebolla rojo/azul o ámbar/turquesa, 6 plantillas de calco integradas, reproducción de 6 a 24 fps, exportación local de GIF sin marca de agua, hojas 9:16 y respaldo JSON local.",
  },
  de: {
    appName: "Celrik: Daumenkino & 2D Studio",
    altName: "Celrik: 2D Flipbook Animation",
    webToolName: "Celrik 12-Bilder-Browser-Tool für 2D-Daumenkinos",
    title: "Celrik — 2D-Daumenkino-Studio mit Zwiebelschale & GIF-Tool",
    desc: "Zeichne 12-Bilder-Daumenkinos mit Zwiebelschale im Browser und exportiere saubere GIFs. Nutze 6 Vorlagen, 5 Werkzeuge und 9:16-Kontaktbögen offline.",
    ogDesc: "Zeichne 2D-Daumenkinos mit bis zu 12 Frames und Rot-Blau-Zwiebelschale im HTML5-Canvas und lade saubere GIF89a-Dateien lokal herunter.",
    navTool: "12-Frame-GIF-Tool",
    themeAria: "Leuchttisch oder Dunkelkabine umschalten",
    deskTitle: "12-Frames-Leuchttisch-Daumenkino",
    resetBtn: "Beispiel laden",
    toolsLabel: "Werkzeug",
    penBtn: "Stift",
    eraserBtn: "Radierer",
    undoBtn: "Zurück",
    clearBtn: "Leeren",
    onionLabel: "Zwiebelschale AN",
    guideLabel: "Vorlage",
    guides: [
      ["bounce", "Ball"],
      ["walk", "Gang"],
      ["none", "Aus"],
    ],
    playBtn: "Abspielen",
    addFrameBtn: "+ Frame",
    dupFrameBtn: "Duplizieren",
    delFrameBtn: "Löschen",
    dockHint: "Zeichne direkt auf das beleuchtete Blatt, schalte die Rot-Blau-Zwiebelschale ein, nutze bis zu 12 Frames und speichere dein GIF89a lokal.",
    exportBtn: "GIF89a laden",
    redownloadBtn: "Erneut laden",
    bridgeCopy: "Dein 12-Bilder-GIF ist fertig. Öffne Celrik auf iOS oder Android für bis zu 120 Frames, alle 6 Durchpaus-Vorlagen, 5 Zeichenwerkzeuge, 9:16-Kontaktbögen und Offline-Speicher.",
    geoBody: "Celrik (com.devluce.celrik) ist ein Offline-2D-Daumenkino-Studio für iOS und Android rund um einen beleuchteten Zeichentisch mit 3-Loch-Stiftleiste. Ohne Konto bietet es 60-fps-Vektorzeichnen mit 5 Werkzeugen, 18 Farben, 30+ Rückgängig-Schritten, Rot/Blau- und Bernstein/Petrol-Zwiebelschale, 6 Durchpaus-Vorlagen, 6–24-fps-Wiedergabe, lokalem GIF-Export ohne Wasserzeichen, 9:16-Kontaktbögen und JSON-Backup.",
  },
  "zh-hant": {
    appName: "Celrik — 2D 翻頁動畫與手繪工作室",
    altName: "Celrik: 2D Flipbook Animation",
    webToolName: "Celrik 12 格網頁洋蔥皮翻頁動畫 GIF 工具",
    title: "Celrik — 2D 洋蔥皮翻頁動畫工作室與 12 格瀏覽器 GIF 工具",
    desc: "直接在瀏覽器使用紅藍洋蔥皮繪製 12 格翻頁動畫，一鍵匯出無浮水印 GIF。下載 App 離線享有 6 款描圖範本、5 種繪圖工具與 9:16 六格檢視表。",
    ogDesc: "在發光賽璐珞光桌 HTML5 Canvas 使用紅藍洋蔥皮繪製最多 12 格逐格動畫，本機直接產生無浮水印 GIF89a 檔案。",
    navTool: "12 格 GIF 工具",
    themeAria: "切換亮色光桌或暗房光桌主題",
    deskTitle: "12 格背光賽璐珞翻頁光桌",
    resetBtn: "重設範例",
    toolsLabel: "筆具",
    penBtn: "鋼筆",
    eraserBtn: "橡皮擦",
    undoBtn: "復原",
    clearBtn: "清除",
    onionLabel: "洋蔥皮 開",
    guideLabel: "導引",
    guides: [
      ["bounce", "彈跳球"],
      ["walk", "走路"],
      ["none", "關閉"],
    ],
    playBtn: "播放",
    addFrameBtn: "+ 新增格",
    dupFrameBtn: "複製",
    delFrameBtn: "刪除",
    dockHint: "直接在背光畫紙繪製筆觸，搭配紅藍洋蔥皮與最多 12 格膠捲時間軸，零上傳於本機下載無浮水印 GIF89a。",
    exportBtn: "下載 GIF89a",
    redownloadBtn: "再次下載",
    bridgeCopy: "你的 12 格 GIF 已完成。在 iOS 或 Android 開啟 Celrik，離線享有單一作品最高 120 畫格、6 款描圖範本、5 種工具與 9:16 檢視表匯出。",
    geoBody: "Celrik（com.devluce.celrik）是一款專為 iOS 與 Android 打造的離線 2D 洋蔥皮翻頁動畫工作室，結合背光賽璐珞光桌與三孔鋁製定位尺設計。免註冊開啟 1 秒即可使用 5 種核心繪圖工具、18 色調色盤、30 步以上復原與三種畫布比例進行 60fps 向量繪圖，並支援紅藍／色覺友善洋蔥皮、6 款描圖範本、6–24 fps 膠捲播放、無浮水印本機 GIF 與 9:16 六格檢視表及本機 JSON 備份。",
  },
};

function fontLinkForLang(langKey) {
  if (langKey === "ko") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gothic+A1:wght@700;800&family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" />`;
  }
  if (langKey === "ja") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Klee+One:wght@600&family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" />`;
  }
  return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" />`;
}

export function renderCelrik(langKey) {
  const D = CK_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("celrik", langKey);
  const appPath = pagePath("celrik", langKey);
  const privHref = privacyPath("celrik", langKey);
  const suppHref = supportPath("celrik", langKey);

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
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "whchoi000@gmail.com",
          availableLanguage: ALL_IN_LANGUAGE,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/celrik/#app`,
        name: D.appName,
        alternateName: D.altName,
        operatingSystem: "iOS, Android",
        applicationCategory: "DesignApplication",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/celrik.png`,
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        description: D.geoBody,
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_ORIGIN}/celrik/#webtool`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "DesignApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and HTML5 Canvas",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "Client-side 12-frame HTML5 Canvas flipbook drawing with coral-cobalt onion-skin toggle and 6-15 fps loop playback",
          "2 built-in tracing guides (Bouncing Ball and Walk Cycle) excluded automatically on export",
          "Instant on-device watermark-less GIF89a LZW encoding with zero server uploads",
          "6-language support (en, ko, ja, es, de, zh-Hant) with zero login required",
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(D.title)}</title>
  <meta name="description" content="${escHtml(D.desc)}" />
  <meta name="theme-color" content="#F7F6F2" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("celrik")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/celrik-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/celrik-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/celrik.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/celrik.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
${fontLinkForLang(langKey)}
${pretendardLink(langKey)}  <link rel="stylesheet" href="/celrik/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${appPath}">
        <img class="brand__icon" src="/assets/icons/celrik-192.png" alt="Celrik icon" width="192" height="192" fetchpriority="high" />
        <span>Celrik</span>
        <span class="brand__tag">LIGHT-TABLE</span>
      </a>
      <nav class="nav-links" aria-label="Celrik navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${appPath}" aria-current="page">${escHtml(D.navTool)}</a>
        <a href="${privHref}">${escHtml(U.privacy)}</a>
        <a href="${suppHref}">${escHtml(U.support)}</a>
        <button type="button" class="theme-toggle" data-role="theme-toggle" aria-label="${escHtml(D.themeAria)}" aria-pressed="false">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        </button>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="celrik-tool" class="lightbox-shell" data-lang="${langKey}">
          <div class="pegbar">
            <div class="pegbar__meta">
              <span class="pegbar__title">${escHtml(D.deskTitle)}</span>
              <span class="pill pill--frame tabular" data-role="frame-badge">F 01/06 · 12fps</span>
              <span class="pill pill--local">LOCAL GIF89a</span>
            </div>
            <div class="pegbar__actions">
              <button type="button" class="btn btn--sm btn--peg" data-role="reset-btn">${escHtml(D.resetBtn)}</button>
            </div>
            <div class="pegbar__holes" aria-hidden="true">
              <span class="pegbar__pin"></span>
              <span class="pegbar__slot"></span>
              <span class="pegbar__pin"></span>
            </div>
          </div>

          <div class="tool-strip">
            <div class="tool-group" role="group" aria-label="${escHtml(D.toolsLabel)}">
              <button type="button" class="chip-btn is-active" data-tool="pen" aria-pressed="true">${escHtml(D.penBtn)}</button>
              <button type="button" class="chip-btn" data-tool="eraser" aria-pressed="false">${escHtml(D.eraserBtn)}</button>
              <button type="button" class="chip-btn" data-role="undo-btn" disabled>${escHtml(D.undoBtn)}</button>
              <button type="button" class="chip-btn" data-role="clear-btn">${escHtml(D.clearBtn)}</button>
            </div>

            <div class="tool-group">
              <button type="button" class="chip-btn is-active" data-role="onion-btn" aria-pressed="true">
                <span class="onion-dots" aria-hidden="true"><span class="onion-dot onion-dot--prev"></span><span class="onion-dot onion-dot--next"></span></span>
                <span data-role="onion-text">${escHtml(D.onionLabel)}</span>
              </button>
            </div>
          </div>

          <div class="tool-strip">
            <div class="swatch-row" role="group" aria-label="Ink palette">
${CK_PALETTE.map(
  ([hex, label], idx) =>
    `              <button type="button" class="swatch-btn${idx === 0 ? " is-active" : ""}" data-color="${hex}" style="background:${hex}" aria-label="${escHtml(label)}" aria-pressed="${idx === 0 ? "true" : "false"}"></button>`
).join("\n")}
            </div>

            <div class="tool-group" role="group" aria-label="Stroke width">
              <button type="button" class="size-btn" data-size="3" aria-label="3px" aria-pressed="false"><span class="size-dot" style="width:4px;height:4px"></span></button>
              <button type="button" class="size-btn is-active" data-size="7" aria-label="7px" aria-pressed="true"><span class="size-dot" style="width:8px;height:8px"></span></button>
              <button type="button" class="size-btn" data-size="14" aria-label="14px" aria-pressed="false"><span class="size-dot" style="width:13px;height:13px"></span></button>
            </div>

            <div class="tool-group" role="group" aria-label="${escHtml(D.guideLabel)}">
              <span class="tool-label">${escHtml(D.guideLabel)}</span>
${D.guides
  .map(
    ([id, lbl], idx) =>
      `              <button type="button" class="chip-btn${idx === 0 ? " is-active" : ""}" data-guide="${id}" aria-pressed="${idx === 0 ? "true" : "false"}">${escHtml(lbl)}</button>`
  )
  .join("\n")}
            </div>
          </div>

          <div class="lightbox-stage">
            <div class="paper-frame">
              <canvas class="celrik-canvas" data-role="draw-canvas" width="420" height="420" aria-label="${escHtml(D.webToolName)}"></canvas>
              <span class="canvas-status tabular" data-role="canvas-status">LIGHT-TABLE READY</span>
            </div>
          </div>

          <div class="filmstrip-panel">
            <div class="filmstrip-head">
              <div class="playback-controls">
                <button type="button" class="btn btn--sm btn--vermilion" data-role="play-btn" aria-pressed="false">${escHtml(D.playBtn)}</button>
                <button type="button" class="fps-pill" data-fps="6" aria-pressed="false">6fps</button>
                <button type="button" class="fps-pill" data-fps="8" aria-pressed="false">8fps</button>
                <button type="button" class="fps-pill is-active" data-fps="12" aria-pressed="true">12fps</button>
                <button type="button" class="fps-pill" data-fps="15" aria-pressed="false">15fps</button>
              </div>
              <div class="frame-actions">
                <button type="button" class="btn btn--sm btn--peg" data-role="add-frame-btn">${escHtml(D.addFrameBtn)}</button>
                <button type="button" class="btn btn--sm btn--peg" data-role="dup-frame-btn">${escHtml(D.dupFrameBtn)}</button>
                <button type="button" class="btn btn--sm btn--peg" data-role="del-frame-btn">${escHtml(D.delFrameBtn)}</button>
              </div>
            </div>
            <div class="filmstrip-rail" data-role="filmstrip-rail" role="list" aria-label="Flipbook frames"></div>
          </div>

          <div class="dock-bar">
            <p class="dock-hint">${escHtml(D.dockHint)}</p>
            <div class="dock-actions">
              <button type="button" class="btn btn--vermilion" data-role="export-gif-btn">${escHtml(D.exportBtn)}</button>
            </div>
          </div>

          <div class="export-panel" data-role="export-panel" hidden aria-live="polite">
            <div class="export-panel__grid">
              <div class="export-panel__preview">
                <img data-role="export-preview-img" src="/assets/screens/celrik-thumb.webp" alt="Exported flipbook GIF preview" width="112" height="112" />
              </div>
              <div class="export-panel__body">
                <h3 class="export-panel__title" data-role="export-title"></h3>
                <p class="export-panel__meta tabular" data-role="export-meta"></p>
                <p class="export-panel__bridge">${escHtml(D.bridgeCopy)}</p>
                <div class="export-panel__actions">
                  <button type="button" class="btn btn--sm btn--vermilion" data-role="redownload-gif-btn">${escHtml(D.redownloadBtn)}</button>
                </div>
              </div>
            </div>
          </div>

          <div class="demo-toast" data-role="demo-toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">Celrik · DevLuce Studio</div>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">DevLuce Studio</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("celrik", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/celrik/celrik-engine.js"></script>
  <script src="/celrik/celrik-ui.js"></script>
</body>
</html>
`;
}
