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
 * 18. SKURO (App #19 — Optical Privacy Darkroom: Local Photo Mosaic & EXIF Strip Tool)
 * ============================================================ */
const SK_DATA = {
  en: {
    appName: "Skuro: Auto Face & Plate Blur",
    altName: "Skuro — 얼굴·번호판 자동 모자이크",
    webToolName: "Skuro Local Browser Photo Mosaic & EXIF Strip Tool",
    title: "Skuro — On-Device Auto Face, Plate & Text Mosaic",
    desc: "Blur faces, license plates, and sensitive text locally in your browser while stripping EXIF GPS metadata. Zero server uploads.",
    ogDesc: "Mask faces, license plates, and sensitive text locally on HTML5 Canvas and export EXIF/GPS-stripped PNG or JPEG with 0 bytes uploaded.",
    navTool: "Local Mosaic Tool",
    themeAria: "Toggle Optical Darkroom or Inspection Lab theme",
    deskTitle: "Local Browser Mosaic & EXIF Stripper",
    uploadBtn: "Open Local Photo",
    sampleStreet: "Street Sample",
    sampleReceipt: "Label Sample",
    maskAllBtn: "Mask Sample Regions",
    modeLabel: "Mask",
    modes: [
      ["mosaic", "Pixel Mosaic"],
      ["blur", "Gaussian Blur"],
      ["solid", "Solid Bar"],
    ],
    shapeLabel: "Tool",
    shapes: [
      ["rect", "Drag Rect"],
      ["brush", "Brush"],
    ],
    strengthLabel: "Intensity",
    undoBtn: "Undo",
    resetBtn: "Reset",
    compareBtn: "Hold Before/After",
    exportPngBtn: "Download Clean PNG",
    exportJpegBtn: "Download Clean JPEG",
    exportHint: "All masking and EXIF/GPS removal run strictly inside your browser canvas. 0 bytes ever leave your device.",
    geoQ: "What is Skuro?",
    geoBody: "Skuro (com.devluce.skuro) is an on-device privacy photo editor for iOS and Android that detects faces, vehicle license plates, and sensitive text such as phone numbers, emails, addresses, and card numbers completely offline. Users can toggle individual optical brackets in one tap, apply five GPU masking styles including pixel mosaic, frosted Gaussian blur, halftone dots, archival solid bars, and geometric stamps, inspect and strip embedded EXIF and GPS metadata automatically, export full original HD images with zero watermarks, process up to 10 photos in batch, and trigger instant redaction on recent photos from a 1-tap Home or Lock Screen widget.",
  },
  ko: {
    appName: "Skuro — 얼굴·번호판 자동 모자이크",
    altName: "Skuro: Auto Face & Plate Blur",
    webToolName: "Skuro 브라우저 100% 로컬 사진 모자이크 & EXIF 제거 도구",
    title: "Skuro — 온디바이스 얼굴·번호판 자동 모자이크 & EXIF 삭제",
    desc: "사진을 서버로 올리지 않고 브라우저에서 바로 모자이크 처리하고 EXIF 위치 정보를 제거하세요. 앱에서는 얼굴·번호판·텍스트 자동 인식과 1탭 위젯을 지원합니다.",
    ogDesc: "서버 전송 0바이트. 브라우저 로컬 캔버스에서 픽셀 모자이크·가우시안 블러·솔리드 바를 적용하고 EXIF/GPS가 제거된 PNG·JPEG를 즉시 저장하세요.",
    navTool: "로컬 모자이크 도구",
    themeAria: "다크룸 / 라이트 인스펙션 테마 전환",
    deskTitle: "로컬 사진 모자이크 · EXIF 삭제 워크벤치",
    uploadBtn: "로컬 사진 열기",
    sampleStreet: "거리 샘플",
    sampleReceipt: "송장 샘플",
    maskAllBtn: "샘플 일괄 가리기",
    modeLabel: "효과",
    modes: [
      ["mosaic", "픽셀 모자이크"],
      ["blur", "가우시안 블러"],
      ["solid", "솔리드 바"],
    ],
    shapeLabel: "도구",
    shapes: [
      ["rect", "사각 드래그"],
      ["brush", "브러시"],
    ],
    strengthLabel: "강도",
    undoBtn: "실행 취소",
    resetBtn: "초기화",
    compareBtn: "비교 (길게 누름)",
    exportPngBtn: "클린 PNG 저장",
    exportJpegBtn: "클린 JPEG 저장",
    exportHint: "모든 마스킹과 EXIF/GPS 메타데이터 삭제는 브라우저 내부에서만 처리되며 외부 서버로 단 1바이트도 전송되지 않습니다.",
    geoQ: "Skuro(스쿠로)란?",
    geoBody: "Skuro(com.devluce.skuro)는 사진을 외부 서버로 전송하지 않고 기기 내부에서 오프라인으로 얼굴, 차량 번호판, 전화번호·이메일·주소 등 민감 텍스트를 자동 감지해 마스킹하는 iOS·Android 프라이버시 사진 편집 앱입니다. 감지된 광학 브래킷을 1탭으로 개별 켜고 끌 수 있으며, 픽셀 모자이크·가우시안 블러·하프톤·솔리드 바·기하 스탬프 5종 GPU 효과, 실제 EXIF/GPS 촬영 위치 자동 삭제 영수증, 무워터마크 원본 고화질 저장, 최대 10장 일괄 배치, 홈·잠금화면 1탭 최근 사진 위젯을 지원합니다.",
  },
  ja: {
    appName: "Skuro — 顔・ナンバー自動モザイク",
    altName: "Skuro: Auto Face & Plate Blur",
    webToolName: "Skuro ブラウザ完全ローカル写真モザイク＆EXIF削除ツール",
    title: "Skuro — 端末内オフライン顔・ナンバー自動モザイク＆EXIF削除",
    desc: "写真をサーバーへ送信せずブラウザ上でモザイク加工とEXIF位置情報消去を完結。アプリ版では顔・ナンバー・文字の自動検出とワンタップウィジェットに対応。",
    ogDesc: "サーバー送信0バイト。HTML5 Canvas上でモザイク・ぼかし・黒塗りを適用し、EXIF/GPSを削除したPNG・JPEGを即座に保存できます。",
    navTool: "ローカルモザイク",
    themeAria: "ダークルーム／ライト表示切替",
    deskTitle: "ローカル写真モザイク・EXIF削除ツール",
    uploadBtn: "写真を選ぶ",
    sampleStreet: "街並みサンプル",
    sampleReceipt: "伝票サンプル",
    maskAllBtn: "サンプル一括保護",
    modeLabel: "効果",
    modes: [
      ["mosaic", "モザイク"],
      ["blur", "ガウスぼかし"],
      ["solid", "ソリッドバー"],
    ],
    shapeLabel: "描画",
    shapes: [
      ["rect", "矩形ドラッグ"],
      ["brush", "ブラシ"],
    ],
    strengthLabel: "強度",
    undoBtn: "戻す",
    resetBtn: "リセット",
    compareBtn: "長押し比較",
    exportPngBtn: "クリーンPNG保存",
    exportJpegBtn: "クリーンJPEG保存",
    exportHint: "加工とEXIF/GPSメタデータ除去はすべてブラウザ内で完結します。画像が外部サーバーへ送信されることはありません。",
    geoQ: "Skuro（スクロ）とは？",
    geoBody: "Skuro（com.devluce.skuro）は、写真を外部サーバーへ一切送信せず端末内オフラインで顔・車両ナンバープレート・電話番号や住所などの個人情報テキストを自動検出して隠せるiOS・Android向けプライバシー写真編集アプリです。検出枠を1タップで個別に切り替えられ、モザイク・ぼかし・ハーフトーン・ソリッドバー・幾何学スタンプの5種GPU表現、EXIF/GPS位置情報の自動消去レポート、透かしなしのオリジナル高画質保存、最大10枚一括処理、ホーム・ロック画面のワンタップウィジェットに対応しています。",
  },
  es: {
    appName: "Skuro: Difuminar Caras y Texto",
    altName: "Skuro: Auto Face & Plate Blur",
    webToolName: "Skuro Herramienta Local de Mosaico y Eliminación EXIF",
    title: "Skuro — Mosaico Automático de Caras, Matrículas y EXIF",
    desc: "Difumina rostros y matrículas localmente en tu navegador y borra datos EXIF GPS sin subir fotos. Detección automática por lotes en la app.",
    ogDesc: "Aplica mosaico, desenfoque gaussiano o barra sólida localmente en el navegador y exporta PNG o JPEG sin metadatos EXIF ni GPS.",
    navTool: "Herramienta local",
    themeAria: "Cambiar tema cuarto oscuro o inspección clara",
    deskTitle: "Mosaico local y eliminador EXIF en navegador",
    uploadBtn: "Abrir foto local",
    sampleStreet: "Muestra calle",
    sampleReceipt: "Muestra etiqueta",
    maskAllBtn: "Cubrir muestra",
    modeLabel: "Estilo",
    modes: [
      ["mosaic", "Mosaico"],
      ["blur", "Desenfoque"],
      ["solid", "Barra sólida"],
    ],
    shapeLabel: "Trazo",
    shapes: [
      ["rect", "Rectángulo"],
      ["brush", "Pincel"],
    ],
    strengthLabel: "Intensidad",
    undoBtn: "Deshacer",
    resetBtn: "Reiniciar",
    compareBtn: "Mantener Antes/Después",
    exportPngBtn: "Descargar PNG limpio",
    exportJpegBtn: "Descargar JPEG limpio",
    exportHint: "El enmascarado y la eliminación de EXIF/GPS ocurren íntegramente en tu navegador. Nunca se suben bytes a ningún servidor.",
    geoQ: "¿Qué es Skuro?",
    geoBody: "Skuro (com.devluce.skuro) es un editor de privacidad fotográfica offline para iOS y Android que detecta automáticamente rostros, matrículas de vehículos y texto sensible como teléfonos, correos y direcciones directamente en el dispositivo. Permite activar o desactivar cada marco óptico con un toque, elegir entre cinco estilos GPU (mosaico, desenfoque, semitono, barra sólida y sellos geométricos), eliminar metadatos EXIF y GPS con reporte verificable, guardar en alta resolución original sin marcas de agua, procesar hasta 10 fotos por lote y abrir la foto más reciente desde un widget de 1 toque.",
  },
  de: {
    appName: "Skuro: Gesicht & Text Blur",
    altName: "Skuro: Auto Face & Plate Blur",
    webToolName: "Skuro Lokales Browser-Mosaik & EXIF-Entferner",
    title: "Skuro — Offline Mosaik für Gesichter, Kennzeichen & EXIF",
    desc: "Verpixle Gesichter und Kennzeichen lokal im Browser und entferne EXIF-GPS-Daten ohne Upload. Automatische Erkennung und 1-Tipp-Widget in der App.",
    ogDesc: "Wende Pixel-Mosaik, Gaußschen Weichzeichner oder Balken lokal im Browser an und lade saubere PNG- oder JPEG-Dateien ohne EXIF/GPS herunter.",
    navTool: "Lokales Mosaik-Tool",
    themeAria: "Dunkelkammer- oder Hell-Ansicht umschalten",
    deskTitle: "Lokales Browser-Mosaik & EXIF-Entferner",
    uploadBtn: "Lokales Foto öffnen",
    sampleStreet: "Straßenbeispiel",
    sampleReceipt: "Paketschein",
    maskAllBtn: "Beispielbereiche maskieren",
    modeLabel: "Modus",
    modes: [
      ["mosaic", "Pixel-Mosaik"],
      ["blur", "Weichzeichner"],
      ["solid", "Balken"],
    ],
    shapeLabel: "Werkzeug",
    shapes: [
      ["rect", "Rechteck"],
      ["brush", "Pinsel"],
    ],
    strengthLabel: "Stärke",
    undoBtn: "Rückgängig",
    resetBtn: "Zurücksetzen",
    compareBtn: "Vorher/Nachher halten",
    exportPngBtn: "Sauberes PNG speichern",
    exportJpegBtn: "Sauberes JPEG speichern",
    exportHint: "Maskierung und Entfernung von EXIF/GPS-Daten erfolgen vollständig lokal im Browser-Canvas. Es werden 0 Bytes hochgeladen.",
    geoQ: "Was ist Skuro?",
    geoBody: "Skuro (com.devluce.skuro) ist eine Offline-Datenschutz-Foto-App für iOS und Android, die Gesichter, Kfz-Kennzeichen sowie sensible Texte wie Telefonnummern, E-Mails und Adressen direkt auf dem Gerät erkennt. Einzelne Erkennungsrahmen lassen sich per Tipp ein- und ausschalten; fünf GPU-Stile (Mosaik, Weichzeichner, Halbton, Balken, geometrische Stempel), automatische EXIF- und GPS-Entfernung mit Nachweis, Original-HD-Export ohne Wasserzeichen, Stapelverarbeitung bis 10 Fotos sowie 1-Tipp-Widgets für Home- und Sperrbildschirm arbeiten vollständig lokal.",
  },
  "zh-hant": {
    appName: "Skuro — 臉部車牌自動馬賽克",
    altName: "Skuro: Auto Face & Plate Blur",
    webToolName: "Skuro 瀏覽器本機照片馬賽克與 EXIF 清除工具",
    title: "Skuro — 本機離線臉部車牌自動馬賽克與 EXIF 定位清除",
    desc: "照片不上傳伺服器，直接在瀏覽器本機完成馬賽克遮蔽與 EXIF 定位清除。下載 App 享有臉部、車牌與文字自動批次偵測及一鍵桌面小工具。",
    ogDesc: "零上傳。直接在瀏覽器畫布套用像素馬賽克、高斯模糊或實心色條，即時下載清除 EXIF 與 GPS 的純淨 PNG 或 JPEG。",
    navTool: "本機馬賽克工具",
    themeAria: "切換暗房深色或檢視淺色主題",
    deskTitle: "瀏覽器本機馬賽克與 EXIF 清除工作台",
    uploadBtn: "開啟本機相片",
    sampleStreet: "街景範例",
    sampleReceipt: "包裹單範例",
    maskAllBtn: "一鍵遮蔽範例區",
    modeLabel: "效果",
    modes: [
      ["mosaic", "像素馬賽克"],
      ["blur", "高斯模糊"],
      ["solid", "實心色條"],
    ],
    shapeLabel: "工具",
    shapes: [
      ["rect", "框選拖曳"],
      ["brush", "畫筆塗抹"],
    ],
    strengthLabel: "強度",
    undoBtn: "復原",
    resetBtn: "重設",
    compareBtn: "長按對比原圖",
    exportPngBtn: "下載純淨 PNG",
    exportJpegBtn: "下載純淨 JPEG",
    exportHint: "所有遮蔽與 EXIF/GPS 清除皆完全在你的瀏覽器畫布內執行，絕不上傳任何位元組至伺服器。",
    geoQ: "什麼是 Skuro？",
    geoBody: "Skuro（com.devluce.skuro）是一款專為 iOS 與 Android 打造的本機離線隱私照片編輯工具，無需上傳伺服器即可自動偵測照片中的臉部、車牌與電話、地址、信箱等敏感文字。點一下即可個別開關偵測標記框，支援像素馬賽克、高斯柔焦、網點、實心遮蔽條與幾何印章五種 GPU 遮蔽樣式，自動檢視並清除 EXIF 與 GPS 定位資訊、以無浮水印原始高畫質儲存、一次批次處理最多 10 張相片，並提供桌面與鎖定畫面一鍵快速小工具。",
  },
};

function fontLinkForLang(langKey) {
  if (langKey === "ko") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@700&family=IBM+Plex+Sans+KR:wght@600;700&family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;700&display=swap" />`;
  }
  if (langKey === "ja") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@700&family=IBM+Plex+Sans+JP:wght@600;700&family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;700&display=swap" />`;
  }
  return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@700&family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;700&display=swap" />`;
}

export function renderSkuro(langKey) {
  const D = SK_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("skuro", langKey);
  const appPath = pagePath("skuro", langKey);
  const privHref = privacyPath("skuro", langKey);
  const suppHref = supportPath("skuro", langKey);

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
        "@id": `${SITE_ORIGIN}/skuro/#app`,
        name: D.appName,
        alternateName: D.altName,
        operatingSystem: "iOS, Android",
        applicationCategory: "PhotographyApplication",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/skuro.png`,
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
        "@id": `${SITE_ORIGIN}/skuro/#webtool`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "PhotographyApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and HTML5 Canvas",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "100% browser-local HTML5 Canvas pixel mosaic, Gaussian blur, and solid bar masking with zero server uploads",
          "Drag rectangle and touch-ready brush masking with intensity control, Undo, Reset, and press-and-hold Before/After comparison",
          "Built-in EXIF and GPS metadata inspection with automatic clean PNG and JPEG local export",
          "6-language support (en, ko, ja, es, de, zh-Hant) with built-in street and parcel label sample scenes",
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
  <meta name="theme-color" content="#0E1114" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("skuro")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/skuro-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/skuro-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/skuro.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/skuro.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
${fontLinkForLang(langKey)}
${pretendardLink(langKey)}  <link rel="stylesheet" href="/skuro/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/skuro-192.png" alt="Skuro icon" width="192" height="192" fetchpriority="high" />
        <span>Skuro</span>
        <span class="brand__tag">DARKROOM</span>
      </a>
      <nav class="nav-links" aria-label="Skuro navigation">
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
        <div id="skuro-tool" class="darkroom-shell" data-lang="${langKey}">
          <div class="darkroom-bar">
            <div class="darkroom-bar__meta">
              <span class="darkroom-title">${escHtml(D.deskTitle)}</span>
              <span class="pill pill--mint tabular" data-role="mask-count-badge">0</span>
              <span class="pill tabular" data-role="dim-badge">960×640</span>
            </div>
            <span class="pill pill--mint">0 B UPLOADED</span>
          </div>

          <div class="darkroom-sources">
            <div class="source-group">
              <input type="file" accept="image/*" class="file-input-hidden" data-role="file-input" aria-label="${escHtml(D.uploadBtn)}" />
              <button type="button" class="btn btn--sm btn--mint" data-role="upload-btn">${escHtml(D.uploadBtn)}</button>
              <button type="button" class="chip-btn is-active" data-sample="street" aria-pressed="true">${escHtml(D.sampleStreet)}</button>
              <button type="button" class="chip-btn" data-sample="receipt" aria-pressed="false">${escHtml(D.sampleReceipt)}</button>
            </div>
            <button type="button" class="btn btn--sm btn--ghost" data-role="mask-sample-btn">${escHtml(D.maskAllBtn)}</button>
          </div>

          <div class="viewport-stage">
            <div class="viewport-frame" data-role="viewport-frame">
              <canvas class="skuro-canvas" data-role="canvas" width="960" height="640" aria-label="${escHtml(D.webToolName)}"></canvas>
              <div class="viewport-hud" aria-live="polite">
                <span class="hud-badge" data-role="hud-status"></span>
                <span class="hud-badge hud-badge--mint">LOCAL CANVAS</span>
              </div>
            </div>
          </div>

          <div class="tool-rail">
            <div class="rail-row">
              <div class="rail-group" role="group" aria-label="${escHtml(D.modeLabel)}">
                <span class="rail-label">${escHtml(D.modeLabel)}</span>
${D.modes
  .map(
    ([id, label], idx) =>
      `                <button type="button" class="chip-btn${idx === 0 ? " is-active" : ""}" data-mode="${id}" aria-pressed="${idx === 0 ? "true" : "false"}">${escHtml(label)}</button>`
  )
  .join("\n")}
              </div>
              <div class="rail-group" role="group" aria-label="${escHtml(D.shapeLabel)}">
                <span class="rail-label">${escHtml(D.shapeLabel)}</span>
${D.shapes
  .map(
    ([id, label], idx) =>
      `                <button type="button" class="chip-btn${idx === 0 ? " is-active" : ""}" data-shape="${id}" aria-pressed="${idx === 0 ? "true" : "false"}">${escHtml(label)}</button>`
  )
  .join("\n")}
              </div>
            </div>

            <div class="rail-row">
              <label class="slider-wrap">
                <span class="rail-label">${escHtml(D.strengthLabel)}</span>
                <input type="range" class="skuro-slider" data-role="strength-slider" min="15" max="100" step="5" value="65" aria-label="${escHtml(D.strengthLabel)}" />
                <span class="slider-val tabular" data-role="strength-val">65%</span>
              </label>
              <div class="rail-group">
                <button type="button" class="btn btn--sm" data-role="undo-btn">${escHtml(D.undoBtn)}</button>
                <button type="button" class="btn btn--sm btn--ghost" data-role="reset-btn">${escHtml(D.resetBtn)}</button>
                <button type="button" class="btn btn--sm btn--compare" data-role="compare-btn">${escHtml(D.compareBtn)}</button>
              </div>
            </div>
          </div>

          <div class="export-dock">
            <div class="exif-strip">
              <div class="exif-strip__left">
                <span class="pill pill--mint">EXIF / GPS</span>
                <span class="exif-strip__text" data-role="exif-text"></span>
              </div>
            </div>

            <div class="export-actions">
              <div class="export-buttons">
                <button type="button" class="btn btn--mint" data-role="export-png-btn">${escHtml(D.exportPngBtn)}</button>
                <button type="button" class="btn" data-role="export-jpeg-btn">${escHtml(D.exportJpegBtn)}</button>
              </div>
            </div>

            <div class="receipt-banner" data-role="receipt-banner" hidden aria-live="polite">
              <div class="receipt-banner__title" data-role="receipt-title"></div>
              <div data-role="receipt-body"></div>
            </div>

            <p class="export-hint">${escHtml(D.exportHint)}</p>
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
          <div class="site-footer__brand">Skuro · DevLuce Studio</div>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">DevLuce Studio</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("skuro", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/skuro/skuro-engine.js"></script>
  <script src="/skuro/skuro-ui.js"></script>
</body>
</html>
`;
}
