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
  termsPath,
  renderHreflangTags,
  renderOgLocales,
  renderStudioLangScript,
  renderStudioSharedCss,
  pretendardLink,
} from "./common.mjs";

/* ============================================================
 * 26. FLOOR2D (App #28 — iPhone + iPad Universal 2D Architectural Floor Plan CAD)
 * SOP v4.0 Paid/IAP Flagship: Zero AdMob, Apple Privacy Data Not Collected,
 * Non-Renewing 30-Day Moving Pass & Lifetime Pro, Apple Standard EULA (/floor2d/terms/).
 * ============================================================ */
const F2D_DATA = {
  en: {
    appName: "Floor2D: LiDAR Plan & CAD",
    altName: "Floor2D — 방 평면도·가구 배치 CAD",
    webToolName: "Floor2D 30-Second Browser 2D Room Floor Plan & Collision Simulator",
    title: "Floor2D — 2D Room Floor Plan CAD & Layout Simulator",
    desc: "Test room sizes, 90-degree door swings, and 24-inch walkways in our browser 2D floor plan calculator, then draft or LiDAR-scan offline on iPhone & iPad.",
    ogDesc: "0 bytes uploaded — draw a true-scale 2D room plan in your browser, drag & rotate furniture, check 90-degree door clashes & 60cm walkways, and save a blueprint PNG.",
    navTool: "2D Simulator",
    toolTitle: "30-Second Browser 2D Room Floor Plan & Collision Simulator",
    pillLocal: "0 BYTES UPLOADED",
    pillCad: "TRUE-SCALE 2D CAD · 4 UNITS",
    toolSub: "Pick a room preset or adjust wall dimensions, drag and rotate true-scale furniture, catch 90-degree door swings and narrow 60cm (24in) walkways in real time, and export a local blueprint PNG.",
    defaultPreset: "master",
    defaultUnit: "sqft",
    btnTheme: "Blueprint Mode",
    btnReset: "Reset Room",
    labelPresets: "Room Presets & Size",
    preset6p: "6P Studio",
    preset6j: "6-Tatami",
    presetMaster: "Master Bed",
    presetStudio: "Open Studio",
    labelWidth: "Width",
    labelDepth: "Depth",
    labelAdd: "Add 2D Furniture (Tap to Place)",
    itemQueen: "Queen Bed",
    itemSingle: "Single Bed",
    itemSofa: "3-Seat Sofa",
    itemDesk: "Desk 120",
    itemWardrobe: "Wardrobe",
    itemDining: "Dining 4P",
    labelDoor: "Hinged Door Edge (90° Swing)",
    doorBottom: "Bottom",
    doorTop: "Top",
    doorLeft: "Left",
    doorRight: "Right",
    labelBom: "Placed Furniture (BOM)",
    btnRotate: "90° Rotate",
    btnDelete: "Delete",
    btnExport: "Save Blueprint PNG (Local)",
    exportNote: "Renders a 1600×1120 architectural plan with title block & BOM directly in browser memory via canvas.toBlob (0B uploaded).",
    stageHint: "Drag furniture on the grid (5cm magnetic snap) · live wall clearances & door-clash hatching update instantly · 0B uploaded",
    bridgeCopy: "Need LiDAR 30-second Apple RoomPlan scanning, L-shaped or 12-corner polygon walls, 120+ CAD furniture symbols, and scaled 1:50/1:100 architectural PDF exports? Open Floor2D on iPhone & iPad (iOS 17+).",
    bridgeCta: "iPhone & iPad Guide",
    geoBody: "Floor2D (com.devluce.floor2d) is a true-scale 2D architectural floor plan CAD and furniture layout planner for iPhone and iPad (iOS/iPadOS 17.0+). It runs offline with zero accounts, zero advertising SDKs, and Apple App Privacy Data Not Collected. Build rectangular, L-shaped, or custom polygon rooms with automatic area conversion across sq ft, m2, Korean pyeong, and Japanese tatami, test 90-degree door swing interference and 60cm (24in) walkway clearances in real time, scan rooms in 30 seconds via Apple RoomPlan on LiDAR-equipped iPhone Pro and iPad Pro models, switch between Drafting Vellum and Cyanotype Blueprint themes, and export 1:50 or 1:100 scaled PDF plans with an itemized Bill of Furniture (BOM).",
  },
  ko: {
    appName: "Floor2D — 방 평면도·가구 배치 CAD",
    altName: "Floor2D: LiDAR Plan & CAD",
    webToolName: "Floor2D 브라우저 30초 2D 방 평면도 & 가구 충돌 시뮬레이터",
    title: "Floor2D — 2D 방 평면도 CAD & 실치수 가구 배치 계산기",
    desc: "브라우저에서 방 치수와 가구 배치, 방문 90° 열림·60cm 통로 충돌을 바로 계산하고 iPhone·iPad Floor2D 앱으로 LiDAR 스캔과 1:50 PDF 도면을 완성하세요.",
    ogDesc: "서버 전송 0바이트 — 30초 만에 실치수 2D 방 평면도를 그리고 가구 드래그·90° 회전·방문 열림 간섭·60cm 통로 경고와 청사진 PNG 저장을 브라우저에서 바로 체험하세요.",
    navTool: "2D 시뮬레이터",
    toolTitle: "브라우저 30초 2D 방 평면도 · 가구 배치 · 충돌 시뮬레이터",
    pillLocal: "서버 전송 0B",
    pillCad: "실치수 2D CAD · 4단위 환산",
    toolSub: "6평 원룸·6畳·안방 프리셋과 벽 치수를 조절하고 실치수 가구를 드래그·90° 회전해 방문 90° 열림 간섭과 60cm 통로 충돌을 즉시 확인한 뒤 로컬 청사진 PNG로 저장하세요.",
    defaultPreset: "studio6p",
    defaultUnit: "pyeong",
    btnTheme: "청사진 모드",
    btnReset: "도면 초기화",
    labelPresets: "방 프리셋 & 벽 치수",
    preset6p: "6평 원룸",
    preset6j: "6畳 룸",
    presetMaster: "안방",
    presetStudio: "스튜디오",
    labelWidth: "가로 폭",
    labelDepth: "세로 깊이",
    labelAdd: "실치수 2D 가구 추가",
    itemQueen: "퀸 침대",
    itemSingle: "싱글 침대",
    itemSofa: "3인 소파",
    itemDesk: "책상 120",
    itemWardrobe: "2문 옷장",
    itemDining: "4인 식탁",
    labelDoor: "여닫이문 위치 (90° 열림 반경)",
    doorBottom: "하단",
    doorTop: "상단",
    doorLeft: "좌측",
    doorRight: "우측",
    labelBom: "배치 가구 목록 (BOM)",
    btnRotate: "90° 회전",
    btnDelete: "삭제",
    btnExport: "로컬 청사진 PNG 저장",
    exportNote: "1600×1120 건축 타이틀 블록과 가구 목록표(BOM)가 담긴 청사진 PNG를 브라우저 메모리에서 즉시 저장합니다(서버 전송 0B).",
    stageHint: "가구를 드래그해 5cm 자석 스냅 배치 · 실시간 벽 여유 치수선 및 문 간섭·60cm 통로 경고 표시 · 외부 전송 0B",
    bridgeCopy: "LiDAR 탑재 iPhone Pro·iPad Pro 30초 자동 스캔(Apple RoomPlan), L자·12꼭짓점 다각형 벽 편집, 120+ 실치수 가구 도감과 1:50·1:100 축척 건축 PDF는 iOS 17+ Floor2D 앱에서 만나보세요.",
    bridgeCta: "iPhone·iPad 가이드",
    geoBody: "Floor2D(com.devluce.floor2d)는 iPhone과 iPad(iOS/iPadOS 17.0+)용 순정 2D 축척 방 평면도 CAD 및 실치수 가구 배치 플래너입니다. 계정 로그인과 광고 SDK가 전혀 없는 Apple Data Not Collected 로컬 오프라인 앱으로, 사각·L자·다각형 방 제도와 m²·평·畳·sq ft 4단위 자동 환산, 방문 90° 열림 간섭 및 60cm 통로 충돌 실시간 경고, LiDAR 기기 Apple RoomPlan 30초 스캔, Drafting Vellum·Cyanotype Blueprint 테마 전환, 1:50/1:100 축척 건축 PDF와 가구 규격 목록표(BOM) 내보내기를 제공합니다.",
  },
  ja: {
    appName: "Floor2D — 間取り図・家具配置CAD",
    altName: "Floor2D: LiDAR Plan & CAD",
    webToolName: "Floor2D ブラウザ30秒2D間取り図・家具配置シミュレーター",
    title: "Floor2D — 2D間取り図CAD＆実寸家具配置シミュレーター",
    desc: "ブラウザで部屋の縦横寸法・畳数・ドア90°開閉と60cm通路干渉を即チェック・iPhone・iPad版Floor2DでLiDAR採寸と1:50縮尺建築PDFを作成できます。",
    ogDesc: "サーバー送信0バイト・実寸2D間取り図で家具ドラッグ・90°回転・ドア開閉干渉・60cm通路警告・青写真モード切替とローカルPNG保存を即体験。",
    navTool: "2Dシミュレーター",
    toolTitle: "ブラウザ30秒・実寸2D間取り図＆家具干渉シミュレーター",
    pillLocal: "サーバー送信 0B",
    pillCad: "実寸2D CAD・4単位換算",
    toolSub: "6畳ワンルームや寝室の寸法を設定し、実寸家具をドラッグ・90°回転してドア90°開閉軌跡と60cm通路幅の干渉をリアルタイム確認・青写真PNGをローカル保存できます。",
    defaultPreset: "tatami6",
    defaultUnit: "tatami",
    btnTheme: "青写真モード",
    btnReset: "間取りリセット",
    labelPresets: "部屋プリセット・寸法",
    preset6p: "6坪スタジオ",
    preset6j: "6畳ルーム",
    presetMaster: "主寝室",
    presetStudio: "広めワンルーム",
    labelWidth: "横幅",
    labelDepth: "奥行",
    labelAdd: "実寸2D家具を追加",
    itemQueen: "クイーンベッド",
    itemSingle: "シングルベッド",
    itemSofa: "3人掛けソファ",
    itemDesk: "デスク120",
    itemWardrobe: "クローゼット",
    itemDining: "4人ダイニング",
    labelDoor: "開き戸の位置（90°軌跡）",
    doorBottom: "下辺",
    doorTop: "上辺",
    doorLeft: "左辺",
    doorRight: "右辺",
    labelBom: "配置家具リスト（BOM）",
    btnRotate: "90°回転",
    btnDelete: "削除",
    btnExport: "青写真PNGをローカル保存",
    exportNote: "1600×1120の表題欄・家具寸法表（BOM）付き建築PNGをブラウザ内canvas.toBlobで直接保存します（通信0B）。",
    stageHint: "家具をドラッグして5cmマグネット配置・リアルタイム余白寸法とドア干渉・60cm通路警告を表示・外部送信0B",
    bridgeCopy: "LiDAR搭載iPhone Pro・iPad Proでの30秒自動採寸（Apple RoomPlan）、L字・12頂点多角形ルーム、120種以上の建築家具記号と1:50縮尺PDFはiOS 17+版Floor2Dでご利用いただけます。",
    bridgeCta: "iPhone・iPadガイド",
    geoBody: "Floor2D（com.devluce.floor2d）はiPhone・iPad（iOS/iPadOS 17.0以降）両対応の実寸2D間取り図CAD＆家具配置プランナーです。アカウント不要・広告SDKゼロのApple Data Not Collectedオフライン設計で、m²・畳・坪・sq ftの4単位換算、ドア90°開閉軌跡と60cm通路干渉の即時警告、Apple RoomPlanによるLiDAR 30秒スキャン、製図紙Vellumと青写真Blueprintの1タップ切替、1:50・1:100縮尺PDFおよび家具一覧表（BOM）書き出しに対応します。",
  },
  es: {
    appName: "Floor2D: Plano 2D y Muebles",
    altName: "Floor2D: LiDAR Plan & CAD",
    webToolName: "Floor2D Simulador Web 2D de Planos de Habitación y Colisiones",
    title: "Floor2D — Plano 2D CAD y Calculadora de Muebles",
    desc: "Comprueba medidas, giros de puerta de 90° y pasillos de 60 cm en el navegador y sigue offline con LiDAR y PDF 1:50 en Floor2D para iPhone y iPad.",
    ogDesc: "0 bytes subidos: diseña tu habitación 2D a escala real en el navegador, gira muebles 90°, detecta choques de puerta y pasillos de 60 cm y guarda un plano PNG local.",
    navTool: "Simulador 2D",
    toolTitle: "Simulador 2D de Planos de Habitación y Colisiones en 30 s",
    pillLocal: "0 BYTES SUBIDOS",
    pillCad: "CAD 2D REAL · 4 UNIDADES",
    toolSub: "Ajusta medidas de la estancia, arrastra y gira muebles a escala real, detecta choques con el arco de puerta de 90° o pasos menores de 60 cm y exporta un plano PNG local.",
    defaultPreset: "studio",
    defaultUnit: "m2",
    btnTheme: "Modo Cianotipo",
    btnReset: "Reiniciar plano",
    labelPresets: "Plantillas y Medidas",
    preset6p: "Estudio 6P",
    preset6j: "6 Tatami",
    presetMaster: "Dormitorio",
    presetStudio: "Estudio amplio",
    labelWidth: "Ancho",
    labelDepth: "Fondo",
    labelAdd: "Añadir muebles 2D",
    itemQueen: "Cama Queen",
    itemSingle: "Cama Indiv.",
    itemSofa: "Sofá 3P",
    itemDesk: "Escritorio",
    itemWardrobe: "Armario",
    itemDining: "Mesa 4P",
    labelDoor: "Posición puerta (arco 90°)",
    doorBottom: "Abajo",
    doorTop: "Arriba",
    doorLeft: "Izq.",
    doorRight: "Der.",
    labelBom: "Lista de muebles (BOM)",
    btnRotate: "Girar 90°",
    btnDelete: "Eliminar",
    btnExport: "Guardar plano PNG local",
    exportNote: "Genera una lámina arquitectónica 1600×1120 con cajetín y lista BOM directamente en memoria del navegador (0B subidos).",
    stageHint: "Arrastra muebles con ajuste de 5 cm · cotas libres en vivo y alertas de puerta y pasillo de 60 cm · 0B subidos",
    bridgeCopy: "Lleva tus planos a iPhone y iPad (iOS 17+) con escaneo LiDAR Apple RoomPlan en 30 s, salas en L o polígonos de 12 vértices, 120+ muebles y exportación PDF vectorial 1:50 y 1:100.",
    bridgeCta: "Guía iPhone y iPad",
    geoBody: "Floor2D (com.devluce.floor2d) es una app CAD 2D de planos de habitaciones y distribución de muebles a escala real para iPhone y iPad (iOS/iPadOS 17.0+). Funciona 100 % sin conexión, sin cuentas ni SDK de anuncios (Apple Privacy: Data Not Collected), con conversión automática entre m², sq ft, pyeong y tatami, alertas de giro de puerta de 90° y pasillos de 60 cm, escaneo LiDAR Apple RoomPlan en 30 segundos, modo Vellum y Cianotipo, y exportación PDF 1:50/1:100 con lista de muebles (BOM).",
  },
  de: {
    appName: "Floor2D: Grundriss & Möbel CAD",
    altName: "Floor2D: LiDAR Plan & CAD",
    webToolName: "Floor2D 30-Sekunden 2D-Grundriss & Kollisions-Rechner im Browser",
    title: "Floor2D — 2D-Grundriss CAD & Möbel-Stellplan Rechner",
    desc: "Prüfe Raummaße, 90°-Türanschläge und 60-cm-Durchgänge im Browser und erstelle offline mit LiDAR und 1:50-PDF deinen Grundriss in Floor2D für iOS.",
    ogDesc: "0 Bytes Upload: Zeichne maßstabsgetreue 2D-Räume im Browser, drehe Möbel um 90°, erkenne Tür-Kollisionen und 60-cm-Durchgänge und sichere eine Blaupause als PNG.",
    navTool: "2D-Rechner",
    toolTitle: "30-Sekunden 2D-Raumplaner & Kollisions-Simulator im Browser",
    pillLocal: "0 BYTES UPLOAD",
    pillCad: "ECHTER 2D-MASSSTAB · 4 EINHEITEN",
    toolSub: "Raummaße wählen, maßstabsgetreue Möbel verschieben und um 90° drehen, 90°-Türbögen sowie 60-cm-Durchgänge sofort prüfen und die Blaupause lokal als PNG sichern.",
    defaultPreset: "studio",
    defaultUnit: "m2",
    btnTheme: "Blaupause-Modus",
    btnReset: "Raum zurücksetzen",
    labelPresets: "Raum-Vorlagen & Maße",
    preset6p: "15,6 m² Studio",
    preset6j: "6 Tatami",
    presetMaster: "Schlafzimmer",
    presetStudio: "Großes Studio",
    labelWidth: "Breite",
    labelDepth: "Tiefe",
    labelAdd: "2D-Möbel hinzufügen",
    itemQueen: "Queen-Bett",
    itemSingle: "Einzelbett",
    itemSofa: "3er-Sofa",
    itemDesk: "Schreibtisch",
    itemWardrobe: "Schrank",
    itemDining: "Esstisch 4P",
    labelDoor: "Türposition (90°-Bogen)",
    doorBottom: "Unten",
    doorTop: "Oben",
    doorLeft: "Links",
    doorRight: "Rechts",
    labelBom: "Möbelliste (BOM)",
    btnRotate: "90° drehen",
    btnDelete: "Löschen",
    btnExport: "Blaupause als PNG sichern",
    exportNote: "Erzeugt ein 1600×1120 Architekturblatt mit Plankopf und Möbelliste (BOM) direkt im Browser-Speicher via canvas.toBlob (0B Upload).",
    stageHint: "Möbel mit 5-cm-Raster verschieben · Live-Abstände, Türbogen-Schraffur & 60-cm-Prüfung · 0B Upload",
    bridgeCopy: "Für 30-Sekunden-LiDAR-Scan per Apple RoomPlan, L-Form- und 12-Ecken-Polygone, 120+ CAD-Symbole sowie maßstabsgetreuen 1:50/1:100-PDF-Export nutze Floor2D auf iPhone & iPad (iOS 17+).",
    bridgeCta: "iPhone- & iPad-Hilfe",
    geoBody: "Floor2D (com.devluce.floor2d) ist ein maßstabsgetreuer 2D-Grundriss- und Möbelplaner für iPhone und iPad (iOS/iPadOS 17.0+). Die App arbeitet vollständig offline ohne Konto und ohne Werbe-SDKs (Apple Privacy: Data Not Collected) und bietet automatische Umrechnung zwischen m², sq ft, Pyeong und Tatami, sofortige 90°-Türanschlag- und 60-cm-Durchgangswarnungen, Apple-RoomPlan-LiDAR-Scans auf Pro-Modellen, Vellum- und Blaupause-Modus sowie 1:50/1:100-PDF-Export mit Möbelliste (BOM).",
  },
  "zh-hant": {
    appName: "Floor2D — 平面圖・家具配置 CAD",
    altName: "Floor2D: LiDAR Plan & CAD",
    webToolName: "Floor2D 瀏覽器 30 秒 2D 房間平面圖與家具碰撞模擬器",
    title: "Floor2D — 2D 房間平面圖 CAD 與實尺家具配置模擬器",
    desc: "在瀏覽器即時計算房間尺寸、坪數、90° 開門半徑與 60cm 走道寬度，並透過 iPhone 與 iPad 版 Floor2D 離線使用 LiDAR 掃描與 1:50 建築 PDF。",
    ogDesc: "零位元組上傳 — 在瀏覽器即時繪製實尺 2D 房間平面圖，拖曳旋轉家具、檢查 90° 開門干涉與 60cm 走道寬度，一鍵本機儲存藍圖 PNG。",
    navTool: "2D 模擬器",
    toolTitle: "瀏覽器 30 秒 2D 房間平面圖・家具配置・碰撞模擬器",
    pillLocal: "零位元組上傳",
    pillCad: "實尺 2D CAD・四單位換算",
    toolSub: "選擇房型預設或調整牆面長寬，拖曳並 90° 旋轉實尺家具，即時偵測 90° 開門半徑干涉與 60cm 走道寬度，一鍵切換藍圖模式並於本機匯出 PNG。",
    defaultPreset: "studio",
    defaultUnit: "m2",
    btnTheme: "藍圖模式",
    btnReset: "重設房間",
    labelPresets: "房型預設與尺寸",
    preset6p: "套房 6 坪",
    preset6j: "6 疊房",
    presetMaster: "主臥室",
    presetStudio: "寬敞套房",
    labelWidth: "寬度",
    labelDepth: "深度",
    labelAdd: "加入實尺 2D 家具",
    itemQueen: "雙人床",
    itemSingle: "單人床",
    itemSofa: "三人沙發",
    itemDesk: "書桌 120",
    itemWardrobe: "雙門衣櫃",
    itemDining: "四人餐桌",
    labelDoor: "平開門位置（90° 圓弧）",
    doorBottom: "下方",
    doorTop: "上方",
    doorLeft: "左側",
    doorRight: "右側",
    labelBom: "已配置家具清單（BOM）",
    btnRotate: "旋轉 90°",
    btnDelete: "刪除",
    btnExport: "本機儲存藍圖 PNG",
    exportNote: "透過 canvas.toBlob 直接在瀏覽器記憶體產生 1600×1120 含標題欄與家具規格表（BOM）的建築藍圖 PNG（外部傳輸 0B）。",
    stageHint: "拖曳家具享 5cm 磁吸對齊・即時牆距標線與開門干涉／60cm 走道警示・外部傳輸 0B",
    bridgeCopy: "需要 LiDAR 30 秒 Apple RoomPlan 掃描、L 型與 12 頂點多邊形牆體、120+ 實尺家具圖庫與 1:50／1:100 縮尺建築 PDF 嗎？立即在 iPhone 與 iPad（iOS 17+）使用 Floor2D。",
    bridgeCta: "iPhone 與 iPad 指南",
    geoBody: "Floor2D（com.devluce.floor2d）是專為 iPhone 與 iPad（iOS/iPadOS 17.0+）打造的實尺 2D 建築平面圖 CAD 與家具配置工具。免帳號、零廣告 SDK 並符合 Apple Data Not Collected 隱私標準，提供矩形、L 型與多邊形空間繪製、m²・坪・畳・sq ft 四單位自動換算、房門 90° 開啟半徑與 60cm 走道即時警示、LiDAR 機型 Apple RoomPlan 30 秒掃描、描圖紙與建築藍圖一鍵切換，以及 1:50／1:100 縮尺向量 PDF 與家具規格清單（BOM）匯出。",
  },
};

export function renderFloor2D(langKey) {
  const D = F2D_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("floor2d", langKey);
  const appPath = pagePath("floor2d", langKey);
  const privHref = privacyPath("floor2d", langKey);
  const termsHref = termsPath("floor2d", langKey);
  const suppHref = supportPath("floor2d", langKey);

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
        "@id": `${SITE_ORIGIN}/floor2d/#app`,
        name: D.appName,
        alternateName: D.altName,
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: "Architecture & Interior CAD",
        operatingSystem: "iOS 17.0+, iPadOS 17.0+",
        softwareVersion: "1.0.0",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/floor2d.png`,
        inLanguage: ALL_IN_LANGUAGE,
        offers: [
          {
            "@type": "Offer",
            name: "Starter Room Access",
            price: "0",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "30-Day Moving Pass (Non-Renewing)",
            price: "6.99",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Lifetime Pro (One-Time)",
            price: "19.99",
            priceCurrency: "USD",
          },
        ],
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        description: D.geoBody,
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_ORIGIN}/floor2d/#webtool`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and HTML5 Canvas",
        inLanguage: ALL_IN_LANGUAGE,
        featureList: [
          "100% browser-local true-scale 2D room floor plan CAD simulator with zero server uploads",
          "4-unit automatic area and dimension conversion across m2, Korean pyeong, Japanese tatami, and sq ft",
          "Real-time 90-degree hinged door swing interference and 60cm (24-inch) minimum walkway collision alerts",
          "One-tap Drafting Vellum to Cyanotype Blueprint switch and local 1600x1120 PNG blueprint export with BOM",
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "DevLuce Studio",
            item: `${SITE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Floor2D",
            item: canonUrl,
          },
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
  <meta name="theme-color" content="#F4F2EC" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("floor2d")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/floor2d-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/floor2d-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/floor2d.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/floor2d.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/floor2d/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/floor2d-192.png" alt="Floor2D icon" width="192" height="192" fetchpriority="high" />
        <span>Floor2D</span>
        <span class="brand__tag">iPHONE &amp; iPAD</span>
      </a>
      <nav class="nav-links" aria-label="Floor2D navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${appPath}" aria-current="page">${escHtml(D.navTool)}</a>
        <a href="${privHref}">${escHtml(U.privacy)}</a>
        <a href="${termsHref}">${escHtml(U.terms)}</a>
        <a href="${suppHref}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="floor2d-tool" class="f2d-shell" data-lang="${langKey}" data-theme="vellum" data-default-preset="${D.defaultPreset}" data-default-unit="${D.defaultUnit}" data-ready="false">
          <div class="f2d-head">
            <div class="f2d-head__info">
              <div class="f2d-head__top">
                <h3 class="f2d-head__title">${escHtml(D.toolTitle)}</h3>
                <span class="f2d-pill f2d-pill--local">${escHtml(D.pillLocal)}</span>
                <span class="f2d-pill f2d-pill--cad">${escHtml(D.pillCad)}</span>
              </div>
              <p class="f2d-head__sub">${escHtml(D.toolSub)}</p>
            </div>
            <div class="f2d-head__actions">
              <button type="button" class="f2d-btn f2d-btn--primary f2d-btn--sm" data-role="theme-btn" aria-pressed="false">${escHtml(D.btnTheme)}</button>
              <button type="button" class="f2d-btn f2d-btn--sm" data-role="reset-btn">${escHtml(D.btnReset)}</button>
            </div>
          </div>

          <div class="f2d-topbar">
            <div class="f2d-unit-group" role="group" aria-label="Measurement units">
              <button type="button" class="f2d-seg" data-unit="m2" aria-pressed="false">m²</button>
              <button type="button" class="f2d-seg" data-unit="pyeong" aria-pressed="false">평</button>
              <button type="button" class="f2d-seg" data-unit="tatami" aria-pressed="false">畳</button>
              <button type="button" class="f2d-seg" data-unit="sqft" aria-pressed="false">sq ft</button>
            </div>
            <div class="f2d-status-strip">
              <span class="f2d-area-badge tabular" data-role="area-badge">17.1 m²</span>
              <span class="f2d-alert-badge tabular" data-role="alert-badge" aria-live="polite">OK</span>
            </div>
          </div>

          <div class="f2d-layout">
            <div class="f2d-stage-col">
              <div class="f2d-canvas-frame">
                <canvas class="f2d-canvas" data-role="canvas" width="720" height="540" aria-label="${escHtml(D.webToolName)}"></canvas>
              </div>

              <div class="f2d-sel-bar">
                <div class="f2d-sel-meta">
                  <span class="f2d-sel-name" data-role="sel-name">${escHtml(D.itemQueen)}</span>
                  <span class="f2d-sel-dim tabular" data-role="sel-dim">150 cm × 200 cm · 0°</span>
                </div>
                <div class="f2d-sel-controls">
                  <div class="f2d-nudge-pad" role="group" aria-label="Move selected furniture">
                    <button type="button" class="f2d-btn f2d-btn--sm" data-nudge="left" aria-label="Move left">&larr;</button>
                    <button type="button" class="f2d-btn f2d-btn--sm" data-nudge="up" aria-label="Move up">&uarr;</button>
                    <button type="button" class="f2d-btn f2d-btn--sm" data-nudge="down" aria-label="Move down">&darr;</button>
                    <button type="button" class="f2d-btn f2d-btn--sm" data-nudge="right" aria-label="Move right">&rarr;</button>
                  </div>
                  <button type="button" class="f2d-btn f2d-btn--sm" data-role="rotate-btn">${escHtml(D.btnRotate)}</button>
                  <button type="button" class="f2d-btn f2d-btn--sm f2d-btn--danger" data-role="delete-btn">${escHtml(D.btnDelete)}</button>
                </div>
              </div>

              <p class="f2d-stage-hint">${escHtml(D.stageHint)}</p>
            </div>

            <div class="f2d-inspector">
              <div class="f2d-card">
                <div class="f2d-label">${escHtml(D.labelPresets)}</div>
                <div class="f2d-preset-group" role="group" aria-label="${escHtml(D.labelPresets)}">
                  <button type="button" class="f2d-seg" data-preset="studio6p" aria-pressed="false">${escHtml(D.preset6p)}</button>
                  <button type="button" class="f2d-seg" data-preset="tatami6" aria-pressed="false">${escHtml(D.preset6j)}</button>
                  <button type="button" class="f2d-seg" data-preset="master" aria-pressed="false">${escHtml(D.presetMaster)}</button>
                  <button type="button" class="f2d-seg" data-preset="studio" aria-pressed="false">${escHtml(D.presetStudio)}</button>
                </div>
                <div class="f2d-sliders">
                  <label class="f2d-slider-row">
                    <span class="f2d-slider-head">
                      <span>${escHtml(D.labelWidth)}</span>
                      <span class="tabular" data-role="room-w-val">380 cm</span>
                    </span>
                    <input type="range" min="220" max="650" step="10" value="380" data-role="room-w" />
                  </label>
                  <label class="f2d-slider-row">
                    <span class="f2d-slider-head">
                      <span>${escHtml(D.labelDepth)}</span>
                      <span class="tabular" data-role="room-h-val">450 cm</span>
                    </span>
                    <input type="range" min="240" max="700" step="10" value="450" data-role="room-h" />
                  </label>
                </div>
              </div>

              <div class="f2d-card">
                <div class="f2d-label">${escHtml(D.labelAdd)}</div>
                <div class="f2d-chip-grid" role="group" aria-label="${escHtml(D.labelAdd)}">
                  <button type="button" class="f2d-chip" data-add-item="queen-bed"><span>${escHtml(D.itemQueen)}</span><span class="f2d-chip__sub">150×200 cm</span></button>
                  <button type="button" class="f2d-chip" data-add-item="single-bed"><span>${escHtml(D.itemSingle)}</span><span class="f2d-chip__sub">100×200 cm</span></button>
                  <button type="button" class="f2d-chip" data-add-item="sofa-3"><span>${escHtml(D.itemSofa)}</span><span class="f2d-chip__sub">210×90 cm</span></button>
                  <button type="button" class="f2d-chip" data-add-item="desk-120"><span>${escHtml(D.itemDesk)}</span><span class="f2d-chip__sub">120×60 cm</span></button>
                  <button type="button" class="f2d-chip" data-add-item="wardrobe"><span>${escHtml(D.itemWardrobe)}</span><span class="f2d-chip__sub">90×60 cm</span></button>
                  <button type="button" class="f2d-chip" data-add-item="dining-4"><span>${escHtml(D.itemDining)}</span><span class="f2d-chip__sub">140×80 cm</span></button>
                </div>
              </div>

              <div class="f2d-card">
                <div class="f2d-label">${escHtml(D.labelDoor)}</div>
                <div class="f2d-door-row" role="group" aria-label="${escHtml(D.labelDoor)}">
                  <button type="button" class="f2d-seg" data-door-edge="bottom" aria-pressed="true">${escHtml(D.doorBottom)}</button>
                  <button type="button" class="f2d-seg" data-door-edge="top" aria-pressed="false">${escHtml(D.doorTop)}</button>
                  <button type="button" class="f2d-seg" data-door-edge="left" aria-pressed="false">${escHtml(D.doorLeft)}</button>
                  <button type="button" class="f2d-seg" data-door-edge="right" aria-pressed="false">${escHtml(D.doorRight)}</button>
                </div>
              </div>

              <div class="f2d-card">
                <div class="f2d-label">${escHtml(D.labelBom)}</div>
                <ul class="f2d-bom-list" data-role="bom-list"></ul>
              </div>

              <div class="f2d-card">
                <button type="button" class="f2d-btn f2d-btn--primary f2d-btn--full" data-role="export-btn">${escHtml(D.btnExport)}</button>
                <p class="f2d-note">${escHtml(D.exportNote)}</p>
              </div>
            </div>
          </div>

          <div class="f2d-bridge">
            <p class="f2d-bridge__copy">${escHtml(D.bridgeCopy)}</p>
            <a class="f2d-btn f2d-btn--primary f2d-btn--sm" href="${suppHref}">${escHtml(D.bridgeCta)}</a>
          </div>

          <div class="f2d-toast" data-role="toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>
  </main>

  <script src="/floor2d/floor2d-engine.js"></script>
  <script src="/floor2d/floor2d-ui.js"></script>
</body>
</html>
`;
}
