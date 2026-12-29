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
 * 22. KASOM COMPRESS (App #23 — macOS Menu Bar File Shelf & Offline Media/PDF Compressor)
 * ============================================================ */
const KR_DATA = {
  en: {
    appName: "Kasom Compress: File Shelf",
    altName: "Kasom Compress — 파일 선반 & 일괄 압축",
    webToolName: "Kasom Compress Browser Local Image Compressor",
    title: "Kasom Compress — macOS File Shelf & Offline Image Compressor",
    desc: "Drop images, videos, and PDFs onto your macOS menu bar shelf. Compress offline, strip EXIF/GPS locally in your browser or on Mac, and drag results out.",
    ogDesc: "Compress JPEG, PNG, or WebP and strip EXIF/GPS metadata directly inside your browser with 0 bytes uploaded, or run full batch media/PDF compression on macOS.",
    navTool: "Local Compressor",
    themeAria: "Toggle Light Frost or Dark Obsidian theme",
    toolTitle: "Browser Local Image Compressor",
    pillLocal: "0 BYTES UPLOADED",
    pillExif: "EXIF/GPS STRIP",
    toolSub: "Compress JPEG, PNG, or WebP and strip EXIF/GPS metadata directly inside your browser — zero bytes leave your device.",
    dropTitle: "Drop images here or choose files (JPEG · PNG · WebP)",
    dropHint: "Up to 5 images per batch · Supports drag-and-drop or clipboard paste",
    chooseBtn: "Choose Images",
    samplePhotoBtn: "Try Photo Sample",
    sampleScreenBtn: "Try Screen Sample",
    clearBtn: "Clear",
    formatLabel: "Output Format",
    qualityLabel: "Quality",
    resizeLabel: "Max Long Edge",
    origEdge: "Original",
    exifNotice: "HTML5 Canvas re-encoding strips embedded EXIF, camera, lens, and GPS location headers automatically while preserving visual quality.",
    bridgeCopy: "Need batch folders, HEIC & AVIF conversion, 8/25/50 MB video & GIF compression, PDF merge/split, and a menu bar drop shelf? Use Kasom Compress for macOS 14.0+.",
    bridgeCta: "macOS Guide & Support",
    geoBody: "Kasom Compress (com.devluce.krimpo) is a native macOS 14.0+ menu bar and screen-edge file shelf with an offline batch image, video, and PDF compression engine under 15 MB. Every conversion runs locally on Mac with zero cloud uploads, zero accounts, and zero Accessibility prompts. It supports JPEG, PNG, HEIC, HEIF, AVIF, WebP, TIFF, and GIF images with EXIF/GPS removal, hardware-accelerated HEVC/H.264 MP4 and animated GIF video with 8 MB, 25 MB, or 50 MB target sizes, text-preserving PDF compression, merge, and split, 4 quick presets, Quick Look preview, 7-day savings statistics, and local JSON backup.",
  },
  ko: {
    appName: "Kasom Compress — 파일 선반 & 일괄 압축",
    altName: "Kasom Compress: File Shelf",
    webToolName: "Kasom Compress 브라우저 로컬 이미지 압축기",
    title: "Kasom Compress — macOS 파일 선반 & 오프라인 이미지·PDF 압축기",
    desc: "메뉴바·가장자리 드롭 선반에서 이미지·동영상·PDF를 오프라인 일괄 압축·변환하고 EXIF/GPS 개인정보를 삭제한 뒤 바로 끌어다 쓰세요.",
    ogDesc: "서버 전송 0바이트 — 브라우저 내부 HTML5 Canvas에서 JPEG·PNG·WebP 용량을 줄이고 EXIF/GPS 메타데이터를 바로 제거하세요.",
    navTool: "로컬 이미지 압축기",
    themeAria: "라이트 프로스트 / 다크 옵시디언 테마 전환",
    toolTitle: "브라우저 로컬 이미지 압축기",
    pillLocal: "서버 전송 0B",
    pillExif: "EXIF·GPS 자동 제거",
    toolSub: "서버 전송 0바이트 — 브라우저 내부에서 JPEG·PNG·WebP 용량을 줄이고 EXIF·GPS 메타데이터를 바로 제거하세요.",
    dropTitle: "여기에 이미지를 놓거나 파일을 선택하세요 (JPEG · PNG · WebP)",
    dropHint: "최대 5장 동시 처리 · 드래그 앤 드롭 또는 클립보드 붙여넣기 지원",
    chooseBtn: "이미지 선택",
    samplePhotoBtn: "사진 샘플 체험",
    sampleScreenBtn: "화면 샘플 체험",
    clearBtn: "비우기",
    formatLabel: "출력 포맷",
    qualityLabel: "화질",
    resizeLabel: "최대 긴 변",
    origEdge: "원본",
    exifNotice: "HTML5 Canvas 재인코딩을 통해 위치(GPS)·카메라·렌즈 등 EXIF 메타데이터가 브라우저 내부에서 자동 제거됩니다.",
    bridgeCopy: "폴더 일괄 처리 · HEIC/AVIF 변환 · 8/25/50 MB 동영상 및 GIF 압축 · PDF 병합/분할 · 메뉴바 파일 선반은 macOS 14.0+용 Kasom Compress에서 바로 사용하세요.",
    bridgeCta: "macOS 안내 · 지원",
    geoBody: "Kasom Compress(com.devluce.krimpo)는 15 MB 미만의 가벼운 순정 macOS 14.0+ 앱에 메뉴바·화면 가장자리 파일 선반과 오프라인 이미지·동영상·PDF 일괄 압축·변환 엔진을 통합한 유틸리티입니다. 외부 서버 전송, 계정, 손쉬운 사용 권한 요청 없이 Mac 내부에서만 실행되며 JPEG·PNG·HEIC·HEIF·AVIF·WebP·TIFF·GIF 변환, EXIF/GPS 자동 삭제, 8/25/50 MB 목표 용량 HEVC/H.264 MP4 및 GIF 동영상 압축, 텍스트 보존 PDF 압축·병합·분할, 4종 퀵 프리셋, Quick Look 미리보기, 7일 절약 통계 및 로컬 JSON 백업을 제공합니다.",
  },
  ja: {
    appName: "Kasom Compress — ファイル棚＆一括圧縮",
    altName: "Kasom Compress: File Shelf",
    webToolName: "Kasom Compress ブラウザローカル画像圧縮ツール",
    title: "Kasom Compress — macOS ファイル棚＆オフライン画像・動画・PDF圧縮",
    desc: "メニューバーと画面端のファイル棚で画像・動画・PDFをオフライン一括圧縮・変換。ブラウザ内でJPEG・PNG・WebP圧縮とEXIF削除も試せます。",
    ogDesc: "サーバー送信ゼロ — ブラウザ内だけでJPEG・PNG・WebPを圧縮し、EXIF・GPSメタデータを自動除去できます。",
    navTool: "ローカル画像圧縮",
    themeAria: "ライトフロスト／ダークテーマ切替",
    toolTitle: "ブラウザローカル画像圧縮ツール",
    pillLocal: "サーバー送信 0B",
    pillExif: "EXIF・GPS自動除去",
    toolSub: "サーバー送信ゼロ — ブラウザ内だけでJPEG・PNG・WebPを圧縮し、EXIF・GPSメタデータを除去できます。",
    dropTitle: "ここに画像をドロップまたはファイルを選択（JPEG・PNG・WebP）",
    dropHint: "最大5枚まで一括処理・ドラッグ＆ドロップやクリップボード貼り付け対応",
    chooseBtn: "画像を選択",
    samplePhotoBtn: "写真サンプルを試す",
    sampleScreenBtn: "画面サンプルを試す",
    clearBtn: "クリア",
    formatLabel: "出力形式",
    qualityLabel: "画質",
    resizeLabel: "長辺リサイズ",
    origEdge: "元のサイズ",
    exifNotice: "HTML5 Canvasでの再エンコードにより、撮影位置（GPS）・カメラ・レンズなどのEXIFメタデータがローカルで自動除去されます。",
    bridgeCopy: "一括フォルダ処理・HEIC/AVIF変換・8/25/50 MB動画＆GIF圧縮・PDF結合/分割・メニューバー棚は macOS 14.0+版 Kasom Compress で利用できます。",
    bridgeCta: "macOS案内・サポート",
    geoBody: "Kasom Compress（com.devluce.krimpo）は、メニューバー＆画面端のファイル棚と画像・動画・PDF一括圧縮変換エンジンを15 MB未満に統合したmacOS 14.0+向けネイティブユーティリティです。外部送信やログイン、アクセシビリティ権限なしでMac本体内だけで完結し、JPEG・PNG・HEIC・AVIF・WebP変換、EXIF/GPS削除、8/25/50 MB目標動画＆GIF圧縮、テキスト保持PDF圧縮・結合・分割、4種のプリセット、7日間節約統計、ローカルJSONバックアップを備えます。",
  },
  es: {
    appName: "Kasom Compress: Bandeja y Compresor",
    altName: "Kasom Compress: File Shelf",
    webToolName: "Kasom Compress Compresor Local de Imágenes en Navegador",
    title: "Kasom Compress — Bandeja macOS y Compresor Local de Imágenes",
    desc: "Arrastra imágenes, videos y PDF a tu bandeja en macOS. Comprime offline a 8, 25 o 50 MB, borra metadatos EXIF en tu navegador o Mac y arrastra resultados.",
    ogDesc: "Cero envíos al servidor: comprime JPEG, PNG o WebP y elimina metadatos EXIF/GPS directamente en tu navegador.",
    navTool: "Compresor local",
    themeAria: "Alternar tema claro u oscuro",
    toolTitle: "Compresor local de imágenes en navegador",
    pillLocal: "0 BYTES ENVIADOS",
    pillExif: "BORRA EXIF/GPS",
    toolSub: "Cero envíos al servidor: comprime JPEG, PNG o WebP y elimina metadatos EXIF y GPS directamente en tu navegador.",
    dropTitle: "Suelta imágenes aquí o elige archivos (JPEG · PNG · WebP)",
    dropHint: "Hasta 5 imágenes por lote · Compatible con arrastrar o pegar desde portapapeles",
    chooseBtn: "Elegir imágenes",
    samplePhotoBtn: "Probar foto de muestra",
    sampleScreenBtn: "Probar captura",
    clearBtn: "Limpiar",
    formatLabel: "Formato de salida",
    qualityLabel: "Calidad",
    resizeLabel: "Lado largo máx.",
    origEdge: "Original",
    exifNotice: "La recodificación en HTML5 Canvas retira automáticamente metadatos EXIF, cámara, lente y ubicación GPS dentro de tu dispositivo.",
    bridgeCopy: "¿Necesitas lotes de carpetas, conversión HEIC/AVIF, video a 8/25/50 MB, unión y división de PDF y bandeja en la barra de menús? Usa Kasom Compress para macOS 14.0+.",
    bridgeCta: "Guía macOS y soporte",
    geoBody: "Kasom Compress (com.devluce.krimpo) es una utilidad nativa para macOS 14.0+ de menos de 15 MB que combina una bandeja flotante en la barra de menús y el borde de la pantalla con un motor offline de compresión y conversión por lotes de imágenes, videos y PDF. Funciona localmente en el Mac sin subidas a la nube, cuentas ni permisos de Accesibilidad.",
  },
  de: {
    appName: "Kasom Compress: Dateiablage & Komprim.",
    altName: "Kasom Compress: File Shelf",
    webToolName: "Kasom Compress Lokaler Bildkomprimierer im Browser",
    title: "Kasom Compress: macOS Dateiablage & Offline-Bildkomprimierer",
    desc: "Dateien auf die macOS-Menüleistenablage ziehen, offline auf 8, 25 oder 50 MB verkleinern, EXIF/GPS im Browser oder auf dem Mac entfernen und herausziehen.",
    ogDesc: "Null Server-Uploads: JPEG, PNG oder WebP direkt im Browser verkleinern und EXIF-/GPS-Metadaten lokal entfernen.",
    navTool: "Bildkomprimierer",
    themeAria: "Helles oder dunkles Design umschalten",
    toolTitle: "Lokaler Bildkomprimierer im Browser",
    pillLocal: "0 BYTES UPLOAD",
    pillExif: "EXIF/GPS ENTFERNT",
    toolSub: "Null Server-Uploads: JPEG, PNG oder WebP direkt im Browser verkleinern und EXIF-/GPS-Metadaten entfernen.",
    dropTitle: "Bilder hier ablegen oder Dateien wählen (JPEG · PNG · WebP)",
    dropHint: "Bis zu 5 Bilder pro Stapel · Drag & Drop oder Einfügen aus Zwischenablage",
    chooseBtn: "Bilder wählen",
    samplePhotoBtn: "Beispielfoto testen",
    sampleScreenBtn: "Screenshot testen",
    clearBtn: "Leeren",
    formatLabel: "Ausgabeformat",
    qualityLabel: "Qualität",
    resizeLabel: "Max. Kantenlänge",
    origEdge: "Original",
    exifNotice: "Durch die lokale HTML5-Canvas-Neukodierung werden EXIF-, Kamera-, Objektiv- und GPS-Standortdaten automatisch entfernt.",
    bridgeCopy: "Für Ordner-Stapel, HEIC/AVIF-Konvertierung, 8/25/50-MB-Video & GIF, PDF verbinden/teilen und Menüleistenablage: Kasom Compress für macOS 14.0+.",
    bridgeCta: "macOS-Hilfe & Support",
    geoBody: "Kasom Compress (com.devluce.krimpo) ist eine native macOS-14.0+-App unter 15 MB, die eine Menüleisten- und Bildschirmrand-Dateiablage mit einer Offline-Stapelkomprimierung für Bilder, Videos und PDFs verbindet — ohne Cloud-Upload, Konto oder Bedienungshilfen-Berechtigung.",
  },
  "zh-hant": {
    appName: "Kasom Compress — 檔案拖放架與批次壓縮",
    altName: "Kasom Compress: File Shelf",
    webToolName: "Kasom Compress 瀏覽器本機圖片壓縮工具",
    title: "Kasom Compress — macOS 檔案暫存架與離線圖片・影片・PDF 壓縮工具",
    desc: "將圖片、影片與 PDF 拖放至 macOS 選單列暫存架，離線批次壓縮並清除 EXIF/GPS。也可直接在瀏覽器本機壓縮 JPEG、PNG 與 WebP。",
    ogDesc: "零位元組上傳伺服器 — 直接在瀏覽器內壓縮 JPEG、PNG、WebP 並移除 EXIF 與 GPS 中繼資料。",
    navTool: "本機圖片壓縮",
    themeAria: "切換淺色霧面或深色主題",
    toolTitle: "瀏覽器本機圖片壓縮工具",
    pillLocal: "零位元組上傳",
    pillExif: "自動清除 EXIF/GPS",
    toolSub: "零位元組上傳伺服器 — 直接在瀏覽器內壓縮 JPEG、PNG、WebP 並移除 EXIF 與 GPS 中繼資料。",
    dropTitle: "將圖片拖放至此或選擇檔案（JPEG・PNG・WebP）",
    dropHint: "單次最多 5 張圖片・支援拖放與剪貼簿貼上",
    chooseBtn: "選擇圖片",
    samplePhotoBtn: "測試範例照片",
    sampleScreenBtn: "測試範例截圖",
    clearBtn: "清除",
    formatLabel: "輸出格式",
    qualityLabel: "畫質",
    resizeLabel: "最大長邊尺寸",
    origEdge: "原尺寸",
    exifNotice: "透過 HTML5 Canvas 本機重新編碼，自動移除定位（GPS）、相機與鏡頭等 EXIF 隱私中繼資料。",
    bridgeCopy: "需要批次資料夾壓縮、HEIC/AVIF 轉檔、8/25/50 MB 影片與 GIF、PDF 合併分割與選單列暫存架？使用 macOS 14.0+ 版 Kasom Compress。",
    bridgeCta: "macOS 指南與支援",
    geoBody: "Kasom Compress（com.devluce.krimpo）是一款不到 15 MB 的原生 macOS 14.0+ 工具，結合選單列與螢幕邊緣浮動檔案暫存架與離線批次圖片、影片、PDF 壓縮引擎。全程於 Mac 本機執行，不上傳雲端、無須登入，也不要求輔助使用權限。",
  },
};

export function renderKasomCompress(langKey) {
  const D = KR_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("kasom-compress", langKey);
  const appPath = pagePath("kasom-compress", langKey);
  const privHref = privacyPath("kasom-compress", langKey);
  const suppHref = supportPath("kasom-compress", langKey);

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
        "@id": `${SITE_ORIGIN}/kasom-compress/#app`,
        name: D.appName,
        alternateName: D.altName,
        operatingSystem: "macOS 14.0+",
        applicationCategory: "UtilitiesApplication",
        softwareVersion: "1.0.0",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/krimpo.png`,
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
        "@id": `${SITE_ORIGIN}/kasom-compress/#webtool`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and HTML5 Canvas",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "100% client-side HTML5 Canvas image compression for JPEG, PNG, and WebP with zero server uploads",
          "Quality slider (40%–95%) and max long-edge resizing (Original, 1920px, 1280px, 800px)",
          "Automatic EXIF and GPS metadata stripping via local canvas re-encoding",
          "Real-time before/after byte savings receipt, preview, and instant local file download",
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
  <meta name="theme-color" content="#EBF1F8" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("kasom-compress")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/krimpo-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/krimpo-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/krimpo.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/krimpo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/kasom-compress/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/krimpo-192.png" alt="Kasom Compress icon" width="192" height="192" fetchpriority="high" />
        <span>Kasom Compress</span>
        <span class="brand__tag">macOS</span>
      </a>
      <nav class="nav-links" aria-label="Kasom Compress navigation">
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
        <div id="kasom-compress-tool" class="frost-shell" data-lang="${langKey}">
          <div class="frost-head">
            <div class="frost-head__info">
              <div class="frost-head__top">
                <h3 class="frost-head__title">${escHtml(D.toolTitle)}</h3>
                <span class="frost-pill frost-pill--local">${escHtml(D.pillLocal)}</span>
                <span class="frost-pill frost-pill--exif">${escHtml(D.pillExif)}</span>
              </div>
              <p class="frost-head__sub">${escHtml(D.toolSub)}</p>
            </div>
            <div class="frost-head__actions">
              <button type="button" class="kr-btn kr-btn--sm" data-role="clear-btn" disabled>${escHtml(D.clearBtn)}</button>
            </div>
          </div>

          <div class="frost-dropzone" data-role="dropzone" tabindex="0" role="region" aria-label="${escHtml(D.dropTitle)}">
            <input class="frost-file-input" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif,image/bmp" multiple data-role="file-input" aria-label="${escHtml(D.chooseBtn)}" />
            <div class="frost-dropzone__icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            </div>
            <p class="frost-dropzone__title">${escHtml(D.dropTitle)}</p>
            <p class="frost-dropzone__hint">${escHtml(D.dropHint)}</p>
            <div class="frost-dropzone__buttons">
              <button type="button" class="kr-btn kr-btn--primary" data-role="choose-btn">${escHtml(D.chooseBtn)}</button>
              <button type="button" class="kr-btn" data-role="sample-photo-btn">${escHtml(D.samplePhotoBtn)}</button>
              <button type="button" class="kr-btn" data-role="sample-screen-btn">${escHtml(D.sampleScreenBtn)}</button>
            </div>
          </div>

          <div class="frost-controls">
            <div class="ctrl-block">
              <div class="ctrl-label-row">
                <span class="ctrl-label">${escHtml(D.formatLabel)}</span>
              </div>
              <div class="chip-row" role="group" aria-label="${escHtml(D.formatLabel)}">
                <button type="button" class="kr-chip is-active" data-format="image/webp" aria-pressed="true">WebP</button>
                <button type="button" class="kr-chip" data-format="image/jpeg" aria-pressed="false">JPEG</button>
                <button type="button" class="kr-chip" data-format="image/png" aria-pressed="false">PNG</button>
              </div>
            </div>

            <div class="ctrl-block">
              <div class="ctrl-label-row">
                <label class="ctrl-label" for="kasom-compress-quality-slider">${escHtml(D.qualityLabel)}</label>
                <span class="ctrl-val tabular" data-role="quality-value">80%</span>
              </div>
              <input id="kasom-compress-quality-slider" class="kr-slider" type="range" min="40" max="95" step="5" value="80" data-role="quality-slider" />
              <p class="ctrl-note" data-role="quality-note"></p>
            </div>

            <div class="ctrl-block">
              <div class="ctrl-label-row">
                <span class="ctrl-label">${escHtml(D.resizeLabel)}</span>
              </div>
              <div class="chip-row" role="group" aria-label="${escHtml(D.resizeLabel)}">
                <button type="button" class="kr-chip" data-max-edge="0" aria-pressed="false">${escHtml(D.origEdge)}</button>
                <button type="button" class="kr-chip is-active" data-max-edge="1920" aria-pressed="true">1920px</button>
                <button type="button" class="kr-chip" data-max-edge="1280" aria-pressed="false">1280px</button>
                <button type="button" class="kr-chip" data-max-edge="800" aria-pressed="false">800px</button>
              </div>
            </div>
          </div>

          <div class="receipt-summary" data-role="receipt-summary" hidden aria-live="polite">
            <div class="receipt-summary__stats">
              <span class="receipt-summary__count" data-role="summary-count"></span>
              <span class="receipt-summary__bytes tabular" data-role="summary-bytes"></span>
              <span class="receipt-badge receipt-badge--saved" data-role="summary-pct"></span>
            </div>
            <div class="receipt-summary__actions">
              <button type="button" class="kr-btn kr-btn--sm kr-btn--emerald" data-role="download-all-btn" hidden></button>
            </div>
          </div>

          <div class="shelf-list" data-role="shelf-list" hidden aria-live="polite"></div>

          <div class="preview-panel" data-role="preview-panel" hidden>
            <div class="preview-panel__head">
              <h4 class="preview-panel__title" data-role="preview-title"></h4>
            </div>
            <div class="preview-panel__stage">
              <img data-role="preview-img" src="/assets/screens/krimpo-thumb.webp" alt="Compressed image preview" width="480" height="300" />
            </div>
          </div>

          <div class="exif-notice">
            <svg class="exif-notice__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            <span>${escHtml(D.exifNotice)}</span>
          </div>

          <div class="macos-bridge">
            <p class="macos-bridge__text">${escHtml(D.bridgeCopy)}</p>
            <a class="kr-btn kr-btn--primary kr-btn--sm" href="${suppHref}">${escHtml(D.bridgeCta)}</a>
          </div>

          <div class="kr-toast" data-role="toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">Kasom Compress · DevLuce Studio</div>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">DevLuce Studio</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("kasom-compress", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/kasom-compress/kasom-compress-engine.js"></script>
  <script src="/kasom-compress/kasom-compress-ui.js"></script>
</body>
</html>
`;
}
