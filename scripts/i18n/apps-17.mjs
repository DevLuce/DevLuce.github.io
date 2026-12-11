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
  renderStudioLangScript,
  renderStudioSharedCss,
  pretendardLink,
} from "./common.mjs";

/* ============================================================
 * 24. CUTLO (App #25 — On-Device Photo Cutout, Product Studio & Die-Cut Stickers)
 * ============================================================ */
const CT_DATA = {
  en: {
    appName: "Cutlo: Product Photo & Cutout",
    altName: "Cutlo — 배경 제거 & 상품컷 스튜디오",
    webToolName: "Cutlo Browser Local Product Studio & Die-Cut Sticker Tool",
    title: "Cutlo — Local Photo Cutout, Product Studio & Stickers",
    desc: "Remove photo backgrounds locally with zero cloud uploads. Add contact shadows, 12 studio backdrops, and die-cut PNG stickers on iOS, Android, or web.",
    ogDesc: "Isolate subjects, style 1:1 to 9:16 product studio shots with contact shadows, and outline transparent PNG die-cut stickers in your browser with 0B uploaded.",
    navTool: "Local Studio",
    toolTitle: "Browser Local Cutout, Product Shadow & Sticker Tool",
    pillLocal: "0 BYTES UPLOADED",
    pillCanvas: "HTML5 CANVAS · ALPHA PNG",
    toolSub: "Switch built-in studio samples or drop your own photo—separate backgrounds locally, add contact shadows or die-cut outlines, and export PNG with 0B uploaded.",
    btnUpload: "Upload Photo",
    btnBefore: "Before / After",
    btnDownload: "Download PNG",
    sampleSneaker: "Sneaker",
    samplePet: "Corgi",
    sampleCeramic: "Ceramic",
    tabStudio: "Studio",
    tabSticker: "Sticker",
    tabRefine: "Refine",
    labelBackdrop: "Studio Backdrop",
    bgCyclorama: "Cyclorama",
    bgSageLinen: "Sage Linen",
    bgClayArch: "Clay Arch",
    bgTravertine: "Travertine",
    bgOak: "Oak",
    bgConcrete: "Concrete",
    bgWhite: "White",
    bgTransparent: "Alpha PNG",
    labelRatio: "Aspect Ratio",
    labelShadow: "Contact Shadow",
    shadowOn: "Shadow On",
    labelAngle: "Light Angle",
    labelReflect: "Floor Reflection",
    labelOutlineWidth: "Die-Cut Outline",
    labelOutlineColor: "Outline Color (6)",
    stickerNote: "Exports a pure alpha-channel transparent PNG sticker (warm checkerboard is preview only).",
    labelCutoutSense: "Background Sensitivity",
    labelFeather: "Edge Feather",
    labelBrushTool: "Mask Refine Brush",
    brushRestore: "Restore",
    brushErase: "Erase",
    labelBrushSize: "Brush Size",
    btnResetMask: "Reset Mask",
    refineNote: "Drag directly on the canvas to restore subject edges or erase leftover background pixels locally.",
    stageHint: "Drop a photo onto the stage or paste from clipboard · 0B leaves your browser",
    statusInit: "Ready · 0B uploaded",
    bridgeCopy: "Need sub-second on-device AI cutouts for complex scenes, a 60fps 2.5× magnifier loupe brush, 5-photo batch mode, and 2048px / 2560px PNG export? Use Cutlo on iOS & Android.",
    bridgeCta: "Guide & Support",
    geoBody: "Cutlo (com.devluce.cutlo) is an offline on-device AI photo cutout, product studio, and die-cut PNG sticker app for iOS and Android. Process photos strictly on-device with zero cloud uploads and zero accounts: switch 12 cyclorama and textured studio backdrops, tune dual-layer contact shadows (-45° to +45°) and floor reflections, craft 0–28px 6-color die-cut transparent PNG stickers, refine edges with a 60fps 2.5x magnifier loupe brush, batch process up to 5 photos, keep non-destructive local SQLite history, and back up custom studio presets as local JSON.",
  },
  ko: {
    appName: "Cutlo — 배경 제거 & 상품컷 스튜디오",
    altName: "Cutlo: Product Photo & Cutout",
    webToolName: "Cutlo 브라우저 로컬 누끼·상품컷·다이컷 스티커 도구",
    title: "Cutlo — 온디바이스 AI 배경 제거 · 상품컷 · 다이컷 스티커",
    desc: "사진을 서버로 보내지 않고 기기 안에서 즉시 배경을 분리하세요. 접촉 그림자, 12종 스튜디오 배경, 투명 PNG 다이컷 스티커를 앱과 브라우저에서 바로 완성합니다.",
    ogDesc: "서버 전송 0바이트 — 브라우저 로컬에서 누끼 분리, 스튜디오 접촉 그림자, 6색 다이컷 투명 PNG 스티커를 바로 만들고 다운로드하세요.",
    navTool: "로컬 스튜디오",
    toolTitle: "브라우저 로컬 누끼 · 상품컷 · 다이컷 스티커 도구",
    pillLocal: "서버 전송 0B",
    pillCanvas: "로컬 캔버스 · 투명 PNG",
    toolSub: "내장 스튜디오 샘플을 전환하거나 내 사진을 올려 브라우저 안에서 바로 배경 분리, 접촉 그림자 상품컷, 다이컷 스티커 PNG를 완성하세요.",
    btnUpload: "내 사진 열기",
    btnBefore: "전후 비교",
    btnDownload: "PNG 다운로드",
    sampleSneaker: "스니커즈",
    samplePet: "코기",
    sampleCeramic: "세라믹",
    tabStudio: "상품컷",
    tabSticker: "스티커",
    tabRefine: "경계 보정",
    labelBackdrop: "스튜디오 배경",
    bgCyclorama: "사이클로라마",
    bgSageLinen: "세이지 리넨",
    bgClayArch: "클레이 아치",
    bgTravertine: "트래버틴",
    bgOak: "오크",
    bgConcrete: "콘크리트",
    bgWhite: "화이트",
    bgTransparent: "투명 PNG",
    labelRatio: "출력 비율",
    labelShadow: "접촉 그림자",
    shadowOn: "접촉 그림자 켜짐",
    labelAngle: "조명 각도",
    labelReflect: "바닥 반사",
    labelOutlineWidth: "다이컷 외곽선 두께",
    labelOutlineColor: "외곽선 컬러 (6색)",
    stickerNote: "알파 채널이 100% 보존된 투명 PNG 스티커로 저장됩니다(체커보드는 미리보기 전용).",
    labelCutoutSense: "배경 분리 민감도",
    labelFeather: "경계 부드러움",
    labelBrushTool: "마스크 브러시 보정",
    brushRestore: "복원",
    brushErase: "지우기",
    labelBrushSize: "브러시 크기",
    btnResetMask: "마스크 초기화",
    refineNote: "캔버스 위를 드래그해 피사체 경계를 복원하거나 남은 배경을 로컬에서 바로 지울 수 있습니다.",
    stageHint: "사진을 무대에 끌어다 놓거나 붙여넣기 · 외부 서버 전송 0바이트",
    statusInit: "로컬 준비 완료 · 서버 전송 0B",
    bridgeCopy: "복잡한 실외·실내 배경의 0.3초 온디바이스 AI 누끼, 2.5배 확대 루페 브러시, 일괄 5장 자동 가공, 2048px·2560px PNG 저장은 iOS / Android 앱에서 바로 사용하세요.",
    bridgeCta: "가이드 · 고객지원",
    geoBody: "Cutlo(com.devluce.cutlo)는 외부 서버 전송과 회원가입 없이 100% 기기 내부 온디바이스 AI로 사진 배경을 분리하는 iOS·Android 오프라인 스튜디오 앱입니다. 12종 호리존·텍스처 배경, 접촉 그림자와 바닥 반사, 0~28px 6색 다이컷 투명 PNG 스티커, 2.5배 확대 루페 복원·지우기 브러시, 일괄 5장 배치 가공, 워터마크 없는 2048px HD 저장, 비파괴 로컬 히스토리 및 JSON 프리셋 백업을 제공합니다.",
  },
  ja: {
    appName: "Cutlo — 背景透過＆商品写真スタジオ",
    altName: "Cutlo: Product Photo & Cutout",
    webToolName: "Cutlo ブラウザローカル切り抜き・商品写真・ステッカーツール",
    title: "Cutlo — 端末内AI背景透過・商品写真スタジオ＆白フチステッカー",
    desc: "画像をクラウドへ送らず端末内で瞬時に背景透過。自然な接地影、12種スタジオ背景、透過PNGダイカットステッカーをiOS・AndroidおよびローカルWebツールで作成できます。",
    ogDesc: "サーバー送信0バイト — ブラウザ内だけで背景分離・スタジオ接地影・6色ダイカット透過PNGステッカーを即作成できます。",
    navTool: "ローカルスタジオ",
    toolTitle: "ブラウザローカル切り抜き・商品影付け＆ステッカーツール",
    pillLocal: "サーバー送信 0B",
    pillCanvas: "ローカル処理・透過PNG",
    toolSub: "内蔵サンプルの切替や自分の写真読み込みに対応。ブラウザ内だけで背景分離・スタジオ接地影・ダイカット白フチPNG出力を完結します。",
    btnUpload: "写真を開く",
    btnBefore: "前後比較",
    btnDownload: "PNGを保存",
    sampleSneaker: "スニーカー",
    samplePet: "コーギー",
    sampleCeramic: "セラミック",
    tabStudio: "商品写真",
    tabSticker: "ステッカー",
    tabRefine: "境界補正",
    labelBackdrop: "スタジオ背景",
    bgCyclorama: "ホリゾント",
    bgSageLinen: "セージリネン",
    bgClayArch: "クレイアーチ",
    bgTravertine: "トラバーチン",
    bgOak: "オーク",
    bgConcrete: "コンクリート",
    bgWhite: "ホワイト",
    bgTransparent: "透過PNG",
    labelRatio: "比率",
    labelShadow: "接地影",
    shadowOn: "接地影 オン",
    labelAngle: "光の角度",
    labelReflect: "床反射",
    labelOutlineWidth: "ダイカット縁取り幅",
    labelOutlineColor: "縁取りカラー（6色）",
    stickerNote: "アルファ透過100%のPNGステッカーとして書き出します（市松模様はプレビュー表示専用）。",
    labelCutoutSense: "背景分離の感度",
    labelFeather: "境界ぼかし",
    labelBrushTool: "マスク補正ブラシ",
    brushRestore: "復元",
    brushErase: "消去",
    labelBrushSize: "ブラシサイズ",
    btnResetMask: "マスクを戻す",
    refineNote: "キャンバス上をドラッグして被写体の境界を復元・消去できます。",
    stageHint: "写真をドラッグ＆ドロップまたは貼り付け・外部送信 0バイト",
    statusInit: "ローカル準備完了・送信 0B",
    bridgeCopy: "複雑な背景の0.3秒端末内AI切り抜き、60fps 2.5倍ルーペ補正、最大5枚一括加工、透かしなし2048px PNG書き出しは iOS / Android アプリで利用できます。",
    bridgeCta: "ガイド・サポート",
    geoBody: "Cutlo（com.devluce.cutlo）はクラウド送信やアカウント登録なしで端末内AIにより背景を切り抜くiOS・Android向けオフラインスタジオアプリです。12種のスタジオ背景、接地影と床反射、0〜28px 6色ダイカット透過PNGステッカー、2.5倍ルーペ補正ブラシ、最大5枚一括処理、透かしなし2048px PNG書き出し、ローカルJSONバックアップに対応します。",
  },
  es: {
    appName: "Cutlo: Foto Producto y Recorte",
    altName: "Cutlo: Product Photo & Cutout",
    webToolName: "Cutlo Herramienta Local de Recorte, Estudio y Stickers PNG",
    title: "Cutlo — Recorte IA Local, Estudio de Producto y Stickers",
    desc: "Quita fondos en tu dispositivo sin subir fotos. Añade sombras de contacto, 12 fondos de estudio y stickers PNG en iOS, Android o navegador local.",
    ogDesc: "0 bytes enviados: separa fondos, aplica sombras de contacto de estudio y crea stickers PNG troquelados con borde de 6 colores en tu navegador.",
    navTool: "Estudio local",
    toolTitle: "Herramienta local de recorte, sombra y sticker PNG",
    pillLocal: "0 BYTES ENVIADOS",
    pillCanvas: "CANVAS LOCAL · PNG ALFA",
    toolSub: "Cambia muestras de estudio o carga tu foto: quita el fondo en el navegador, ajusta sombra de contacto o borde troquelado y guarda PNG con 0B enviados.",
    btnUpload: "Subir foto",
    btnBefore: "Antes / Después",
    btnDownload: "Descargar PNG",
    sampleSneaker: "Zapatilla",
    samplePet: "Corgi",
    sampleCeramic: "Cerámica",
    tabStudio: "Estudio",
    tabSticker: "Sticker",
    tabRefine: "Pulir",
    labelBackdrop: "Fondo de estudio",
    bgCyclorama: "Ciclorama",
    bgSageLinen: "Lino salvia",
    bgClayArch: "Arco arcilla",
    bgTravertine: "Travertino",
    bgOak: "Roble",
    bgConcrete: "Hormigón",
    bgWhite: "Blanco",
    bgTransparent: "PNG Alfa",
    labelRatio: "Relación",
    labelShadow: "Sombra de contacto",
    shadowOn: "Sombra activa",
    labelAngle: "Ángulo de luz",
    labelReflect: "Reflejo en suelo",
    labelOutlineWidth: "Borde troquelado",
    labelOutlineColor: "Color del borde (6)",
    stickerNote: "Exporta un sticker PNG transparente con canal alfa completo (la cuadrícula es solo vista previa).",
    labelCutoutSense: "Sensibilidad de fondo",
    labelFeather: "Suavizado de borde",
    labelBrushTool: "Pincel de máscara",
    brushRestore: "Restaurar",
    brushErase: "Borrar",
    labelBrushSize: "Tamaño pincel",
    btnResetMask: "Restablecer",
    refineNote: "Arrastra sobre el lienzo para restaurar contornos o borrar restos de fondo en local.",
    stageHint: "Arrastra una foto aquí o pega desde el portapapeles · 0B enviados",
    statusInit: "Listo en local · 0B enviados",
    bridgeCopy: "Para recorte IA en 0,3 s sobre fondos complejos, lupa 2,5× a 60 fps, lote de 5 fotos y PNG HD de 2048 px, usa Cutlo en iOS y Android.",
    bridgeCta: "Guía y soporte",
    geoBody: "Cutlo (com.devluce.cutlo) es una app offline de recorte IA local, estudio de producto y stickers PNG troquelados para iOS y Android. Procesa tus fotos en el dispositivo sin subidas a la nube ni cuentas, con 12 fondos de estudio, sombra de contacto, borde troquelado de 0–28 px, lupa 2,5x, lote de 5 fotos y respaldo JSON local.",
  },
  de: {
    appName: "Cutlo: Produktfoto & Freistell",
    altName: "Cutlo: Product Photo & Cutout",
    webToolName: "Cutlo Lokales Browser-Tool für Produktfotos & Stanz-Sticker",
    title: "Cutlo — Lokale KI-Freistellung, Produkt-Studio & Sticker",
    desc: "Motive lokal ohne Cloud-Upload freistellen. Erstelle Kontaktschatten, 12 Studiohintergründe und transparente PNG-Sticker auf iOS, Android und im Browser.",
    ogDesc: "0 Bytes Upload: Motive direkt im Browser freistellen, Kontaktschatten und 6-Farben-Stanz-Sticker-Ränder live anpassen und als PNG speichern.",
    navTool: "Lokales Studio",
    toolTitle: "Lokales Browser-Studio für Freistellung, Schatten & Sticker",
    pillLocal: "0 BYTES UPLOAD",
    pillCanvas: "LOKALES CANVAS · ALPHA-PNG",
    toolSub: "Teste Studio-Beispiele oder wähle ein eigenes Foto – Hintergrund lokal trennen, Kontaktschatten oder Stanz-Rand wählen und als PNG sichern.",
    btnUpload: "Foto wählen",
    btnBefore: "Vorher / Nachher",
    btnDownload: "PNG speichern",
    sampleSneaker: "Sneaker",
    samplePet: "Corgi",
    sampleCeramic: "Keramik",
    tabStudio: "Studio",
    tabSticker: "Sticker",
    tabRefine: "Pinsel",
    labelBackdrop: "Studio-Hintergrund",
    bgCyclorama: "Hohlkehle",
    bgSageLinen: "Salbei-Leinen",
    bgClayArch: "Tonbogen",
    bgTravertine: "Travertin",
    bgOak: "Eiche",
    bgConcrete: "Beton",
    bgWhite: "Reinweiß",
    bgTransparent: "Alpha-PNG",
    labelRatio: "Seitenverhältnis",
    labelShadow: "Kontaktschatten",
    shadowOn: "Schatten ein",
    labelAngle: "Lichtwinkel",
    labelReflect: "Bodenreflexion",
    labelOutlineWidth: "Stanz-Umrissbreite",
    labelOutlineColor: "Umrissfarbe (6)",
    stickerNote: "Exportiert ein echtes transparentes Alpha-PNG (Schachbrett dient nur der Vorschau).",
    labelCutoutSense: "Trenn-Empfindlichkeit",
    labelFeather: "Kantenweichheit",
    labelBrushTool: "Masken-Pinsel",
    brushRestore: "Wiederherstellen",
    brushErase: "Radieren",
    labelBrushSize: "Pinselgröße",
    btnResetMask: "Zurücksetzen",
    refineNote: "Direkt auf der Leinwand malen, um feine Kanten wiederherzustellen oder Reste zu entfernen.",
    stageHint: "Foto hierher ziehen oder einfügen · 0 Byte verlässt den Browser",
    statusInit: "Lokal bereit · 0 B Upload",
    bridgeCopy: "Für 0,3-Sek.-KI-Freistellung komplexer Motive, 2,5×-Lupenpinsel mit 60 fps, 5er-Stapel und 2048-px-PNG ohne Wasserzeichen nutze Cutlo auf iOS & Android.",
    bridgeCta: "Hilfe & Support",
    geoBody: "Cutlo (com.devluce.cutlo) ist eine Offline-App für lokale KI-Freistellung, Produktfotos und transparente PNG-Stanz-Sticker auf iOS und Android – ganz ohne Cloud-Upload oder Konto, mit 12 Studiohintergründen, Kontaktschatten, 0–28-px-Umriss, 2,5x-Lupe, 5er-Stapel und lokalem JSON-Backup.",
  },
  "zh-hant": {
    appName: "Cutlo — 商品攝影去背與貼紙工作室",
    altName: "Cutlo: Product Photo & Cutout",
    webToolName: "Cutlo 瀏覽器本機去背・商品棚拍與刀模貼紙工具",
    title: "Cutlo — 本機 AI 去背・商品棚拍工作室與白邊貼紙",
    desc: "照片不上傳雲端，於裝置本機快速分離主體。在 iOS、Android 或瀏覽器本機工具中打造接觸陰影、12 款棚拍背景與透明 PNG 刀模貼紙。",
    ogDesc: "零位元組上傳伺服器 — 直接在瀏覽器本機體驗去背、棚拍接觸陰影與 6 色刀模白邊透明 PNG 貼紙匯出。",
    navTool: "本機棚拍工具",
    toolTitle: "瀏覽器本機去背・商品陰影與刀模貼紙工具",
    pillLocal: "零位元組上傳",
    pillCanvas: "本機畫布・透明 PNG",
    toolSub: "立即切換內建棚拍範例或開啟自己的照片，於瀏覽器記憶體內完成去背、接觸陰影商品照與刀模貼紙 PNG 匯出。",
    btnUpload: "開啟照片",
    btnBefore: "原圖對照",
    btnDownload: "下載 PNG",
    sampleSneaker: "運動鞋",
    samplePet: "柯基犬",
    sampleCeramic: "陶藝花器",
    tabStudio: "商品棚拍",
    tabSticker: "刀模貼紙",
    tabRefine: "筆刷修邊",
    labelBackdrop: "棚拍背景",
    bgCyclorama: "暖無縫棚",
    bgSageLinen: "鼠尾草麻",
    bgClayArch: "陶土拱門",
    bgTravertine: "洞石展台",
    bgOak: "原木桌面",
    bgConcrete: "細緻水泥",
    bgWhite: "純白",
    bgTransparent: "透明 PNG",
    labelRatio: "畫面比例",
    labelShadow: "接觸陰影",
    shadowOn: "接觸陰影：開",
    labelAngle: "光線角度",
    labelReflect: "地面倒影",
    labelOutlineWidth: "刀模外框寬度",
    labelOutlineColor: "外框色彩（6 色）",
    stickerNote: "匯出 100% 保留透明通道的 PNG 貼紙（暖灰棋盤格僅供透明預覽）。",
    labelCutoutSense: "背景分離靈敏度",
    labelFeather: "邊緣羽化",
    labelBrushTool: "遮罩修邊筆刷",
    brushRestore: "復原主體",
    brushErase: "擦除背景",
    labelBrushSize: "筆刷大小",
    btnResetMask: "重設遮罩",
    refineNote: "直接在畫布上拖曳即可於本機復原邊緣細節或擦除殘留背景。",
    stageHint: "將照片拖放至畫布或直接貼上・外部傳輸 0 位元組",
    statusInit: "本機就緒・外部傳輸 0B",
    bridgeCopy: "複雜實景 0.3 秒本機 AI 去背、60fps 2.5 倍放大鏡修邊、一次 5 張批次套用與無浮水印 2048px PNG，請使用 iOS / Android 版 Cutlo。",
    bridgeCta: "指南與支援",
    geoBody: "Cutlo（com.devluce.cutlo）是一款全程於裝置本機執行的離線 AI 去背、商品棚拍與刀模貼紙 App（iOS／Android）。不上傳雲端、無須帳號，內建 12 款無縫與質感棚拍背景、接觸陰影與地面倒影、0–28px 6 色白邊透明 PNG 貼紙、2.5 倍放大鏡筆刷、5 張批次套用與本機 JSON 預設組備份。",
  },
};

export function renderCutlo(langKey) {
  const D = CT_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("cutlo", langKey);
  const appPath = pagePath("cutlo", langKey);
  const privHref = privacyPath("cutlo", langKey);
  const suppHref = supportPath("cutlo", langKey);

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
        "@id": `${SITE_ORIGIN}/cutlo/#app`,
        name: D.appName,
        alternateName: D.altName,
        applicationCategory: "PhotographyApplication",
        operatingSystem: "iOS, Android",
        softwareVersion: "1.0.0",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/cutlo.png`,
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
        "@id": `${SITE_ORIGIN}/cutlo/#webtool`,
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
          "100% browser-local HTML5 Canvas subject cutout and studio photo compositor with zero server uploads",
          "Built-in photographic studio samples plus local photo upload with border-seeded segmentation and restore/erase brush",
          "Product Studio mode with warm cyclorama, sage linen, clay arch, travertine, oak, concrete, white, and alpha PNG backdrops",
          "1:1, 4:5, and 9:16 ratios with live dual-layer contact shadow, light angle, and floor reflection",
          "Die-cut transparent PNG sticker mode with 0–24px uniform outline across 6 curated studio colors",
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
  <meta name="theme-color" content="#F6F2EA" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("cutlo")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/cutlo-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/cutlo-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/cutlo.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/cutlo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/cutlo/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/cutlo-192.png" alt="Cutlo icon" width="192" height="192" fetchpriority="high" />
        <span>Cutlo</span>
        <span class="brand__tag">STUDIO</span>
      </a>
      <nav class="nav-links" aria-label="Cutlo navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${appPath}" aria-current="page">${escHtml(D.navTool)}</a>
        <a href="${privHref}">${escHtml(U.privacy)}</a>
        <a href="${suppHref}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="cutlo-tool" class="ct-shell" data-lang="${langKey}" data-mode="studio" data-sample="sneaker" data-bg="cyclorama" data-ratio="1:1" data-shadow="58" data-outline="12" data-ready="false">
          <div class="ct-head">
            <div class="ct-head__info">
              <div class="ct-head__top">
                <h3 class="ct-head__title">${escHtml(D.toolTitle)}</h3>
                <span class="ct-pill ct-pill--sage">${escHtml(D.pillLocal)}</span>
                <span class="ct-pill ct-pill--clay">${escHtml(D.pillCanvas)}</span>
              </div>
              <p class="ct-head__sub">${escHtml(D.toolSub)}</p>
            </div>
            <div class="ct-head__actions">
              <input class="ct-file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-role="file-input" aria-label="${escHtml(D.btnUpload)}" />
              <button type="button" class="ct-btn ct-btn--sm" data-role="upload-btn">${escHtml(D.btnUpload)}</button>
              <button type="button" class="ct-btn ct-btn--sm" data-role="before-btn" aria-pressed="false">${escHtml(D.btnBefore)}</button>
            </div>
          </div>

          <div class="ct-layout">
            <div class="ct-stage-col">
              <div class="ct-sample-bar">
                <div class="ct-sample-group" role="group" aria-label="Studio samples">
                  <button type="button" class="ct-chip is-active" data-sample-pick="sneaker" aria-pressed="true">${escHtml(D.sampleSneaker)}</button>
                  <button type="button" class="ct-chip" data-sample-pick="pet" aria-pressed="false">${escHtml(D.samplePet)}</button>
                  <button type="button" class="ct-chip" data-sample-pick="ceramic" aria-pressed="false">${escHtml(D.sampleCeramic)}</button>
                </div>
                <span class="ct-status-badge" data-role="status-badge" aria-live="polite">${escHtml(D.statusInit)}</span>
              </div>

              <div class="ct-stage-frame" data-role="stage-frame">
                <canvas class="ct-canvas" data-role="canvas" width="600" height="600" aria-label="${escHtml(D.webToolName)}"></canvas>
              </div>

              <div class="ct-stage-foot">
                <span>${escHtml(D.stageHint)}</span>
              </div>
            </div>

            <div class="ct-inspector">
              <div class="ct-mode-tabs" role="tablist" aria-label="Studio modes">
                <button type="button" class="ct-tab is-active" role="tab" aria-selected="true" data-mode-tab="studio">${escHtml(D.tabStudio)}</button>
                <button type="button" class="ct-tab" role="tab" aria-selected="false" data-mode-tab="sticker">${escHtml(D.tabSticker)}</button>
                <button type="button" class="ct-tab" role="tab" aria-selected="false" data-mode-tab="refine">${escHtml(D.tabRefine)}</button>
              </div>

              <div class="ct-panel" data-panel="studio">
                <div class="ct-field">
                  <span class="ct-label">${escHtml(D.labelBackdrop)}</span>
                  <div class="ct-swatch-grid" role="group" aria-label="${escHtml(D.labelBackdrop)}">
                    <button type="button" class="ct-bg-swatch is-active" data-backdrop="cyclorama" aria-pressed="true">
                      <span class="ct-bg-chip" style="background:linear-gradient(155deg,#FAF6EE,#E8DFD1)"></span>
                      <span class="ct-bg-name">${escHtml(D.bgCyclorama)}</span>
                    </button>
                    <button type="button" class="ct-bg-swatch" data-backdrop="sage-linen" aria-pressed="false">
                      <span class="ct-bg-chip" style="background:linear-gradient(155deg,#D5E3DC,#AFC6BA)"></span>
                      <span class="ct-bg-name">${escHtml(D.bgSageLinen)}</span>
                    </button>
                    <button type="button" class="ct-bg-swatch" data-backdrop="clay-arch" aria-pressed="false">
                      <span class="ct-bg-chip" style="background:linear-gradient(155deg,#E7CFC0,#C79B82)"></span>
                      <span class="ct-bg-name">${escHtml(D.bgClayArch)}</span>
                    </button>
                    <button type="button" class="ct-bg-swatch" data-backdrop="travertine" aria-pressed="false">
                      <span class="ct-bg-chip" style="background:linear-gradient(155deg,#EFE8DC,#D5C9B6)"></span>
                      <span class="ct-bg-name">${escHtml(D.bgTravertine)}</span>
                    </button>
                    <button type="button" class="ct-bg-swatch" data-backdrop="oak" aria-pressed="false">
                      <span class="ct-bg-chip" style="background:linear-gradient(155deg,#E5D0B4,#C19E72)"></span>
                      <span class="ct-bg-name">${escHtml(D.bgOak)}</span>
                    </button>
                    <button type="button" class="ct-bg-swatch" data-backdrop="concrete" aria-pressed="false">
                      <span class="ct-bg-chip" style="background:linear-gradient(155deg,#E8E5E0,#C8C4BC)"></span>
                      <span class="ct-bg-name">${escHtml(D.bgConcrete)}</span>
                    </button>
                    <button type="button" class="ct-bg-swatch" data-backdrop="white" aria-pressed="false">
                      <span class="ct-bg-chip" style="background:#FFFFFF"></span>
                      <span class="ct-bg-name">${escHtml(D.bgWhite)}</span>
                    </button>
                    <button type="button" class="ct-bg-swatch" data-backdrop="transparent" aria-pressed="false">
                      <span class="ct-bg-chip ct-bg-chip--checker"></span>
                      <span class="ct-bg-name">${escHtml(D.bgTransparent)}</span>
                    </button>
                  </div>
                </div>

                <div class="ct-field">
                  <span class="ct-label">${escHtml(D.labelRatio)}</span>
                  <div class="ct-chip-row" role="group" aria-label="${escHtml(D.labelRatio)}">
                    <button type="button" class="ct-chip is-active" data-ratio-pick="1:1" aria-pressed="true">1:1</button>
                    <button type="button" class="ct-chip" data-ratio-pick="4:5" aria-pressed="false">4:5</button>
                    <button type="button" class="ct-chip" data-ratio-pick="9:16" aria-pressed="false">9:16</button>
                  </div>
                </div>

                <div class="ct-field">
                  <div class="ct-field__head">
                    <label class="ct-label" for="cutlo-shadow-slider">${escHtml(D.labelShadow)}</label>
                    <button type="button" class="ct-btn ct-btn--sm is-active" data-role="shadow-toggle" aria-pressed="true">${escHtml(D.shadowOn)}</button>
                  </div>
                  <div class="ct-field__head">
                    <input id="cutlo-shadow-slider" class="ct-slider" type="range" min="0" max="100" step="2" value="58" data-role="shadow-slider" />
                    <span class="ct-val tabular" data-role="shadow-val">58%</span>
                  </div>
                </div>

                <div class="ct-field">
                  <div class="ct-field__head">
                    <label class="ct-label" for="cutlo-angle-slider">${escHtml(D.labelAngle)}</label>
                    <span class="ct-val tabular" data-role="angle-val">+14°</span>
                  </div>
                  <input id="cutlo-angle-slider" class="ct-slider" type="range" min="-45" max="45" step="1" value="14" data-role="angle-slider" />
                </div>

                <div class="ct-field">
                  <div class="ct-field__head">
                    <label class="ct-label" for="cutlo-reflect-slider">${escHtml(D.labelReflect)}</label>
                    <span class="ct-val tabular" data-role="reflect-val">16%</span>
                  </div>
                  <input id="cutlo-reflect-slider" class="ct-slider" type="range" min="0" max="35" step="1" value="16" data-role="reflect-slider" />
                </div>
              </div>

              <div class="ct-panel" data-panel="sticker" hidden>
                <div class="ct-field">
                  <div class="ct-field__head">
                    <label class="ct-label" for="cutlo-outline-slider">${escHtml(D.labelOutlineWidth)}</label>
                    <span class="ct-val tabular" data-role="outline-val">12px</span>
                  </div>
                  <input id="cutlo-outline-slider" class="ct-slider" type="range" min="0" max="24" step="1" value="12" data-role="outline-slider" />
                </div>

                <div class="ct-field">
                  <span class="ct-label">${escHtml(D.labelOutlineColor)}</span>
                  <div class="ct-color-row" role="group" aria-label="${escHtml(D.labelOutlineColor)}">
                    <button type="button" class="ct-color-btn is-active" data-sticker-color="#FFFFFF" aria-label="Studio White" aria-pressed="true" style="background:#FFFFFF"></button>
                    <button type="button" class="ct-color-btn" data-sticker-color="#FAF3E4" aria-label="Warm Cream" aria-pressed="false" style="background:#FAF3E4"></button>
                    <button type="button" class="ct-color-btn" data-sticker-color="#255E4E" aria-label="Deep Sage" aria-pressed="false" style="background:#255E4E"></button>
                    <button type="button" class="ct-color-btn" data-sticker-color="#8F3B22" aria-label="Terracotta Clay" aria-pressed="false" style="background:#8F3B22"></button>
                    <button type="button" class="ct-color-btn" data-sticker-color="#1F1D1A" aria-label="Charcoal Ink" aria-pressed="false" style="background:#1F1D1A"></button>
                    <button type="button" class="ct-color-btn" data-sticker-color="#CFE5DB" aria-label="Soft Mint" aria-pressed="false" style="background:#CFE5DB"></button>
                  </div>
                </div>

                <p class="ct-note">${escHtml(D.stickerNote)}</p>
              </div>

              <div class="ct-panel" data-panel="refine" hidden>
                <div class="ct-field" data-role="upload-cutout-controls" hidden>
                  <div class="ct-field__head">
                    <label class="ct-label" for="cutlo-tol-slider">${escHtml(D.labelCutoutSense)}</label>
                    <span class="ct-val tabular" data-role="tolerance-val">34</span>
                  </div>
                  <input id="cutlo-tol-slider" class="ct-slider" type="range" min="10" max="85" step="1" value="34" data-role="tolerance-slider" />

                  <div class="ct-field__head">
                    <label class="ct-label" for="cutlo-feather-slider">${escHtml(D.labelFeather)}</label>
                    <span class="ct-val tabular" data-role="feather-val">1px</span>
                  </div>
                  <input id="cutlo-feather-slider" class="ct-slider" type="range" min="0" max="4" step="1" value="1" data-role="feather-slider" />
                </div>

                <div class="ct-field">
                  <span class="ct-label">${escHtml(D.labelBrushTool)}</span>
                  <div class="ct-chip-row" role="group" aria-label="${escHtml(D.labelBrushTool)}">
                    <button type="button" class="ct-chip" data-brush-mode="restore" aria-pressed="false">${escHtml(D.brushRestore)}</button>
                    <button type="button" class="ct-chip is-active" data-brush-mode="erase" aria-pressed="true">${escHtml(D.brushErase)}</button>
                    <button type="button" class="ct-btn ct-btn--sm" data-role="reset-mask-btn">${escHtml(D.btnResetMask)}</button>
                  </div>
                </div>

                <div class="ct-field">
                  <div class="ct-field__head">
                    <label class="ct-label" for="cutlo-brush-slider">${escHtml(D.labelBrushSize)}</label>
                    <span class="ct-val tabular" data-role="brush-size-val">28px</span>
                  </div>
                  <input id="cutlo-brush-slider" class="ct-slider" type="range" min="12" max="64" step="2" value="28" data-role="brush-size-slider" />
                </div>

                <p class="ct-note">${escHtml(D.refineNote)}</p>
              </div>

              <div class="ct-export-bar">
                <button type="button" class="ct-btn ct-btn--sage ct-export-btn" data-role="download-btn">${escHtml(D.btnDownload)}</button>
              </div>
            </div>
          </div>

          <div class="ct-bridge">
            <p class="ct-bridge__copy">${escHtml(D.bridgeCopy)}</p>
            <a class="ct-btn ct-btn--clay ct-btn--sm" href="${suppHref}">${escHtml(D.bridgeCta)}</a>
          </div>

          <div class="ct-toast" data-role="toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>
  </main>

  <script src="/cutlo/cutlo-engine.js"></script>
  <script src="/cutlo/cutlo-ui.js"></script>
</body>
</html>
`;
}
