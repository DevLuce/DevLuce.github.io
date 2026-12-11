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
 * 23. KOGVEL (App #24 — Clockwork Gear-Mesh Tower Defense)
 * ============================================================ */
const KG_DATA = {
  en: {
    appName: "Kogvel: Gear Tower Defense",
    altName: "Kogvel — 기어 타워 디펜스",
    webToolName: "Kogvel 30-Second Browser Gear-Mesh Demo",
    title: "Kogvel — Clockwork Gear-Mesh Tower Defense (iOS & Android)",
    desc: "Drag brass gears onto a bottom 5x4 board, merge 8 turrets and 5 support gears, and defend 8 clockwork waves offline. Try the 30-second browser demo.",
    ogDesc: "Snap brass gears onto a 5x4 cobalt board with exact 12-tooth orthogonal meshing, trigger 2x RPM overdrive, and test the 30-second HTML5 Canvas demo locally.",
    navTool: "30s Gear Demo",
    toolTitle: "30-Second Browser Gear-Mesh Demo",
    pillLocal: "100% LOCAL CANVAS",
    pillMesh: "N=12 PARITY MESH",
    toolSub: "Click or drag Bolt, Cannon, Frost, Coil, and Overdrive gears beside the brass drive axle—watch every tooth interlock at 60fps with zero server uploads.",
    statTimer: "Time Left",
    statRpm: "Chain RPM",
    statBots: "Bots Cleared",
    statWall: "Rampart HP",
    trayTitle: "Foundry Gear Tray",
    trayNote: "Click or Drag · Stack to Merge",
    btnSpeed: "1× RPM",
    btnRemove: "Salvage",
    btnSample: "Load Chain",
    btnReset: "Reset 30s",
    btnSound: "Sound Off",
    summaryTitle: "30s Blueprint Summary",
    summarySeed: "SEED #2026-1211",
    summaryPeak: "Peak RPM",
    summaryBots: "Bots Cleared",
    summaryGears: "Meshed",
    summaryReplay: "Run Again (30s)",
    bridgeCopy: "Continue with 8 turret gears, 5 support gears (Lv.1–4), 12 clockwork relics, 3 chapters, Daily Clockwork Seed, and 9:16 blueprint export on iOS & Android.",
    bridgeCta: "Guide & Support",
    geoBody: "Kogvel (com.devluce.kogvel) is an offline portrait clockwork gear-mesh tower defense game for iOS and Android built for one-hand 3-minute runs. Drag brass gears onto a bottom-thumb 5x4 cobalt board with exact 12-tooth orthogonal meshing, combine 8 turret gears and 5 support gears across Lv.1 to Lv.4, draft 12 clockwork relics after Waves 2, 4, and 6, conquer 3 chapters and Daily Clockwork Seed, upgrade 6 permanent Foundry stats, and save 9:16 blueprint posters with local JSON progress backup.",
  },
  ko: {
    appName: "Kogvel — 기어 타워 디펜스",
    altName: "Kogvel: Gear Tower Defense",
    webToolName: "Kogvel 브라우저 30초 기어 맞물림 데모",
    title: "Kogvel — 톱니바퀴 맞물림 오프라인 기어 타워 디펜스",
    desc: "하단 5×4 작업판에 황동 기어를 맞물려 8종 포탑과 5종 보조 기어로 8웨이브를 막는 오프라인 세로 디펜스. 브라우저 30초 기어 데모를 바로 체험하세요.",
    ogDesc: "서버 전송 0바이트 — 하단 5×4 코발트 작업판에 12톱니 황동 기어를 맞물려 회전시키고 2× RPM 가속과 성벽 방어를 브라우저에서 바로 체험하세요.",
    navTool: "30초 기어 데모",
    toolTitle: "브라우저 30초 기어 맞물림 데모",
    pillLocal: "로컬 실행 · 서버 0B",
    pillMesh: "12톱니 직교 맞물림",
    toolSub: "황동 구동축 옆에 볼트·캐논·프로스트·코일·증속 기어를 클릭하거나 드래그해 60fps 교대 회전과 미니 웨이브 요격을 체험하세요.",
    statTimer: "남은 시간",
    statRpm: "체인 RPM",
    statBots: "봇 격파",
    statWall: "성벽 내구",
    trayTitle: "공방 기어 트레이",
    trayNote: "클릭·드래그 배치 · 중첩 머지",
    btnSpeed: "1× RPM",
    btnRemove: "분해",
    btnSample: "예시 체인",
    btnReset: "30초 초기화",
    btnSound: "사운드 꺼짐",
    summaryTitle: "30초 설계도 요약",
    summarySeed: "시드 #2026-1211",
    summaryPeak: "최대 RPM",
    summaryBots: "봇 격파",
    summaryGears: "맞물린 기어",
    summaryReplay: "다시 30초 체험",
    bridgeCopy: "8종 포탑 × 5종 보조 기어(Lv.1~4), 12종 태엽 유물, 3개 챕터, 데일리 설계도 시드, 9:16 청사진 공유는 iOS / Android 앱에서 이어가세요.",
    bridgeCta: "가이드 · 고객지원",
    geoBody: "Kogvel(com.devluce.kogvel)은 하단 엄지존 5×4 코발트 작업판에 황동 기어를 맞물려 상단 성벽 포탑을 가속하는 100% 오프라인 세로 타워 디펜스 게임입니다. 12톱니 직교 맞물림과 8종 포탑·5종 보조 기어(Lv.1~4), 12종 태엽 유물 3택1 드래프트, 3개 챕터 각 8웨이브, 데일리 설계도 시드, 엔들리스 오버드라이브, 6종 영구 공방 강화, 9:16 코발트 청사진 포스터 및 로컬 JSON 백업을 지원합니다.",
  },
  ja: {
    appName: "Kogvel — ギア タワーディフェンス",
    altName: "Kogvel: Gear Tower Defense",
    webToolName: "Kogvel ブラウザ30秒 歯車連動デモ",
    title: "Kogvel — 歯車連動オフライン・タワーディフェンス（iOS / Android）",
    desc: "画面下5×4ボードに真鍮ギアを噛み合わせ、8種砲塔と5種補助ギアで8ウェーブを守る縦画面オフライン防衛戦略。ブラウザで30秒デモを体験。",
    ogDesc: "5×4コバルト盤に12歯の真鍮ギアを噛み合わせて60fps連動回転。2× RPM加速とミニウェーブ迎撃をブラウザで今すぐ体験できます。",
    navTool: "30秒ギアデモ",
    toolTitle: "ブラウザ30秒・歯車連動ミニデモ",
    pillLocal: "完全ローカル実行",
    pillMesh: "12歯・直交噛み合い",
    toolSub: "真鍮駆動軸の隣にボルト・キャノン・フロスト・コイル・増速ギアを配置して、60fps連動回転と迎撃を体験できます。",
    statTimer: "残り時間",
    statRpm: "チェーンRPM",
    statBots: "撃破数",
    statWall: "城壁耐久",
    trayTitle: "工房ギアトレイ",
    trayNote: "クリック・ドラッグ配置／重ねて合体",
    btnSpeed: "1× RPM",
    btnRemove: "分解",
    btnSample: "見本配置",
    btnReset: "30秒リセット",
    btnSound: "消音",
    summaryTitle: "30秒 設計図サマリー",
    summarySeed: "SEED #2026-1211",
    summaryPeak: "最大RPM",
    summaryBots: "撃破数",
    summaryGears: "連動数",
    summaryReplay: "もう一度30秒体験",
    bridgeCopy: "全8種砲塔×5種補助ギア（Lv.1〜4）、12種遺物、全3チャプター、デイリー設計図シードは iOS / Android 版で遊べます。",
    bridgeCta: "ガイド・サポート",
    geoBody: "Kogvel（com.devluce.kogvel）は、画面下5×4コバルトボードに真鍮ギアを噛み合わせて城壁砲塔を駆動する完全オフライン縦画面タワーディフェンスです。8種砲塔と5種補助ギアのLv.1〜4合体、12種のぜんまい遺物、3チャプター各8ウェーブ、デイリーシード、エンドレス、6種の恒久工房強化、9:16設計図ポスターとローカルJSONバックアップに対応します。",
  },
  es: {
    appName: "Kogvel: Defensa de Engranajes",
    altName: "Kogvel: Gear Tower Defense",
    webToolName: "Kogvel Demo Web de Engranajes de 30 s",
    title: "Kogvel — Defensa de Torres con Engranajes (iOS y Android)",
    desc: "Encaja engranajes de latón en un tablero inferior 5×4, combina 8 torretas y 5 piezas de apoyo y resiste 8 oleadas offline. Prueba la demo de 30 s.",
    ogDesc: "Engrana piezas de 12 dientes en un tablero cobalto 5×4 a 60 fps, activa turbo 2× RPM y prueba la demo local HTML5 Canvas de 30 segundos.",
    navTool: "Demo 30 s",
    toolTitle: "Demo de engranajes de 30 s en navegador",
    pillLocal: "100% LOCAL · 0B",
    pillMesh: "MALLA 12 DIENTES",
    toolSub: "Haz clic o arrastra Ballesta, Cañón, Escarcha, Bobina y Turbo junto al eje de latón para ver el giro sincronizado a 60 fps.",
    statTimer: "Tiempo",
    statRpm: "RPM Cadena",
    statBots: "Vencidos",
    statWall: "Muralla",
    trayTitle: "Bandeja del taller",
    trayNote: "Clic o arrastre · Apila para fusionar",
    btnSpeed: "1× RPM",
    btnRemove: "Desarmar",
    btnSample: "Cadena base",
    btnReset: "Reiniciar 30 s",
    btnSound: "Sonido: No",
    summaryTitle: "Resumen del plano (30 s)",
    summarySeed: "SEMILLA #2026-1211",
    summaryPeak: "RPM máx.",
    summaryBots: "Vencidos",
    summaryGears: "Activos",
    summaryReplay: "Repetir 30 s",
    bridgeCopy: "Continúa con 8 torretas, 5 engranajes de apoyo (Nv.1–4), 12 reliquias, 3 capítulos y Semilla Diaria en iOS y Android.",
    bridgeCta: "Guía y soporte",
    geoBody: "Kogvel (com.devluce.kogvel) es un juego vertical de defensa de torres 100% offline para iOS y Android con tablero inferior 5×4 de engranajes de 12 dientes. Combina 8 torretas y 5 engranajes de apoyo (Nv.1–4), 12 reliquias de relojería, 3 capítulos de 8 oleadas, Semilla Diaria, Sobrecarga Infinita, 6 mejoras del taller y copia JSON local.",
  },
  de: {
    appName: "Kogvel: Zahnrad Tower Defense",
    altName: "Kogvel: Gear Tower Defense",
    webToolName: "Kogvel 30-Sekunden-Browser-Getriebedemo",
    title: "Kogvel — Offline Zahnrad Tower Defense für iOS & Android",
    desc: "Kopple Messing-Zahnräder auf dem unteren 5×4-Brett, kombiniere 8 Türme mit 5 Hilfsrädern und halte 8 Wellen offline stand. Jetzt 30-Sek.-Demo testen.",
    ogDesc: "Exakte 12-Zahn-Verzahnung auf dem 5×4-Kobaltbrett bei 60 fps: Bolzen, Kanone, Frost, Spule und Turbo direkt im Browser testen.",
    navTool: "30-Sek.-Demo",
    toolTitle: "30-Sekunden-Browser-Getriebedemo",
    pillLocal: "100% LOKAL · 0B",
    pillMesh: "12-ZAHN-KOPPLUNG",
    toolSub: "Klicke oder ziehe Bolzen, Kanone, Frost, Spule und Turbo neben die Antriebswelle und erlebe 60-fps-Verzahnung im Browser.",
    statTimer: "Restzeit",
    statRpm: "Ketten-RPM",
    statBots: "Bots gestoppt",
    statWall: "Wall-HP",
    trayTitle: "Werkstatt-Zahnräder",
    trayNote: "Klick / Ziehen · Stapeln zum Fusionieren",
    btnSpeed: "1× RPM",
    btnRemove: "Zerlegen",
    btnSample: "Musterkette",
    btnReset: "30 s Neustart",
    btnSound: "Ton: Aus",
    summaryTitle: "30-Sek.-Bauplan",
    summarySeed: "SEED #2026-1211",
    summaryPeak: "Spitzen-RPM",
    summaryBots: "Gestoppt",
    summaryGears: "Gekoppelt",
    summaryReplay: "Nochmal 30 s",
    bridgeCopy: "Alle 8 Turm-Zahnräder, 5 Hilfsräder (Lv.1–4), 12 Relikte, 3 Kapitel und der Tages-Seed warten in der iOS-/Android-App.",
    bridgeCta: "Hilfe & Support",
    geoBody: "Kogvel (com.devluce.kogvel) ist ein 100% offline spielbares Hochformat-Tower-Defense für iOS und Android mit unterem 5×4-Zahnradbrett und orthogonaler 12-Zahn-Verzahnung. Kombiniere 8 Türme und 5 Hilfsräder (Lv.1–4), wähle 12 Uhrwerk-Relikte, meistere 3 Kapitel, Tages-Seeds, 6 Werkstatt-Upgrades und lokales JSON-Backup.",
  },
  "zh-hant": {
    appName: "Kogvel — 齒輪塔防策略",
    altName: "Kogvel: Gear Tower Defense",
    webToolName: "Kogvel 瀏覽器 30 秒齒輪咬合體驗版",
    title: "Kogvel — 發條齒輪咬合離線塔防遊戲（iOS / Android）",
    desc: "在下方 5×4 鋼板嵌合黃銅齒輪，搭配 8 種砲塔與 5 種輔助齒輪離線守住 8 波攻勢。立即在瀏覽器試玩 30 秒齒輪咬合體驗版。",
    ogDesc: "零位元組上傳 — 在瀏覽器 5×4 鈷藍齒輪盤體驗 12 齒正交咬合旋轉、2× RPM 超頻與 30 秒城牆防衛。",
    navTool: "30 秒齒輪試玩",
    toolTitle: "瀏覽器 30 秒齒輪咬合迷你體驗",
    pillLocal: "100% 本機執行",
    pillMesh: "12 齒正交咬合",
    toolSub: "點擊或拖曳弩箭、重砲、寒霜、線圈與增速齒輪至黃銅驅動軸旁，立即體驗 60fps 咬合旋轉與波次迎擊。",
    statTimer: "剩餘時間",
    statRpm: "齒輪鏈 RPM",
    statBots: "擊破數",
    statWall: "城牆耐久",
    trayTitle: "工坊齒輪盤",
    trayNote: "點擊或拖曳放置・相同齒輪可合成",
    btnSpeed: "1× RPM",
    btnRemove: "拆解",
    btnSample: "示範配置",
    btnReset: "重置 30 秒",
    btnSound: "音效：關",
    summaryTitle: "30 秒藍圖摘要",
    summarySeed: "種子 #2026-1211",
    summaryPeak: "最高 RPM",
    summaryBots: "擊破數",
    summaryGears: "咬合數",
    summaryReplay: "再試玩 30 秒",
    bridgeCopy: "完整 8 種砲塔 × 5 種輔助齒輪（Lv.1–4）、12 種發條遺物、3 大章節與每日藍圖種子請前往 iOS / Android 版體驗。",
    bridgeCta: "指南與支援",
    geoBody: "Kogvel（com.devluce.kogvel）是一款專為單手 3 分鐘一局打造的 100% 離線直向齒輪塔防遊戲（iOS／Android）。在底部 5×4 鈷藍盤面透過 12 齒正交咬合驅動 8 種砲塔與 5 種輔助齒輪（Lv.1–4），搭配 12 種發條遺物、3 大章節各 8 波關卡、每日藍圖種子、無盡超頻與本機 JSON 備份。",
  },
};

export function renderKogvel(langKey) {
  const D = KG_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("kogvel", langKey);
  const appPath = pagePath("kogvel", langKey);
  const privHref = privacyPath("kogvel", langKey);
  const suppHref = supportPath("kogvel", langKey);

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
        "@type": ["VideoGame", "SoftwareApplication"],
        "@id": `${SITE_ORIGIN}/kogvel/#app`,
        name: D.appName,
        alternateName: D.altName,
        applicationCategory: "GameApplication",
        genre: ["Tower Defense", "Strategy"],
        operatingSystem: "iOS, Android",
        playMode: "SinglePlayer",
        softwareVersion: "1.0.0",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/kogvel.png`,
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
        "@id": `${SITE_ORIGIN}/kogvel/#webtool`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "GameApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and HTML5 Canvas",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "100% client-side HTML5 Canvas 30-second gear-mesh tower defense demo with zero server uploads",
          "Exact N=12 orthogonal bipartite parity gear meshing across a 5x4 cobalt foundry board",
          "Interactive click or drag placement and merging for Bolt, Cannon, Frost, Coil, and Overdrive gears",
          "Real-time BFS power propagation, 1x/2x RPM speed toggle, rampart turret firing, and 30s blueprint summary",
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
  <meta name="theme-color" content="#0B1628" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("kogvel")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/kogvel-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/kogvel-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/kogvel.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/kogvel.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Instrument+Sans:wght@400;500;600;700&family=Share+Tech+Mono&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/kogvel/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/kogvel-192.png" alt="Kogvel icon" width="192" height="192" fetchpriority="high" />
        <span>Kogvel</span>
        <span class="brand__tag">FOUNDRY</span>
      </a>
      <nav class="nav-links" aria-label="Kogvel navigation">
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
        <div id="kogvel-demo" class="kg-shell" data-lang="${langKey}" data-rpm="60" data-bots="0" data-powered="0" data-speed="1">
          <div class="kg-head">
            <div class="kg-head__info">
              <div class="kg-head__top">
                <h3 class="kg-head__title">${escHtml(D.toolTitle)}</h3>
                <span class="kg-pill kg-pill--cyan">${escHtml(D.pillLocal)}</span>
                <span class="kg-pill kg-pill--brass">${escHtml(D.pillMesh)}</span>
              </div>
              <p class="kg-head__sub">${escHtml(D.toolSub)}</p>
            </div>
            <div class="kg-head__actions">
              <button type="button" class="kg-btn kg-btn--sm" data-role="sample-btn">${escHtml(D.btnSample)}</button>
              <button type="button" class="kg-btn kg-btn--sm" data-role="sound-btn" aria-pressed="false">${escHtml(D.btnSound)}</button>
              <button type="button" class="kg-btn kg-btn--sm" data-role="reset-btn">${escHtml(D.btnReset)}</button>
            </div>
          </div>

          <div class="kg-layout">
            <div class="kg-stage-col">
              <div class="kg-canvas-frame">
                <canvas class="kg-canvas" data-role="canvas" width="540" height="684" aria-label="${escHtml(D.webToolName)}"></canvas>
              </div>
            </div>

            <div class="kg-console">
              <div class="kg-telemetry" aria-live="polite">
                <div class="kg-stat">
                  <span class="kg-stat__label">${escHtml(D.statTimer)}</span>
                  <span class="kg-stat__value tabular" data-role="stat-timer">30.0s</span>
                </div>
                <div class="kg-stat kg-stat--rpm">
                  <span class="kg-stat__label">${escHtml(D.statRpm)}</span>
                  <span class="kg-stat__value tabular" data-role="stat-rpm">60</span>
                </div>
                <div class="kg-stat">
                  <span class="kg-stat__label">${escHtml(D.statBots)}</span>
                  <span class="kg-stat__value tabular" data-role="stat-bots">0</span>
                </div>
                <div class="kg-stat">
                  <span class="kg-stat__label">${escHtml(D.statWall)}</span>
                  <span class="kg-stat__value tabular" data-role="stat-hp">100%</span>
                  <div class="kg-hp-track"><div class="kg-hp-fill" data-role="hp-bar" data-level="ok"></div></div>
                </div>
              </div>

              <div class="kg-panel">
                <div class="kg-panel__head">
                  <h4 class="kg-panel__title">${escHtml(D.trayTitle)}</h4>
                  <span class="kg-panel__note">${escHtml(D.trayNote)}</span>
                </div>
                <div class="kg-gear-grid" role="group" aria-label="${escHtml(D.trayTitle)}">
                  <button type="button" class="kg-gear-btn is-selected" data-gear-type="bolt" aria-pressed="true">
                    <span class="kg-gear-swatch kg-gear-swatch--bolt" aria-hidden="true">B</span>
                    <span class="kg-gear-btn__text">
                      <span class="kg-gear-btn__name">Bolt</span>
                      <span class="kg-gear-btn__sub">Fast brass bolts</span>
                    </span>
                  </button>
                  <button type="button" class="kg-gear-btn" data-gear-type="cannon" aria-pressed="false">
                    <span class="kg-gear-swatch kg-gear-swatch--cannon" aria-hidden="true">C</span>
                    <span class="kg-gear-btn__text">
                      <span class="kg-gear-btn__name">Cannon</span>
                      <span class="kg-gear-btn__sub">Splash blast shell</span>
                    </span>
                  </button>
                  <button type="button" class="kg-gear-btn" data-gear-type="frost" aria-pressed="false">
                    <span class="kg-gear-swatch kg-gear-swatch--frost" aria-hidden="true">F</span>
                    <span class="kg-gear-btn__text">
                      <span class="kg-gear-btn__name">Frost</span>
                      <span class="kg-gear-btn__sub">Slows bots 45%</span>
                    </span>
                  </button>
                  <button type="button" class="kg-gear-btn" data-gear-type="coil" aria-pressed="false">
                    <span class="kg-gear-swatch kg-gear-swatch--coil" aria-hidden="true">⚡</span>
                    <span class="kg-gear-btn__text">
                      <span class="kg-gear-btn__name">Coil</span>
                      <span class="kg-gear-btn__sub">3× chain lightning</span>
                    </span>
                  </button>
                  <button type="button" class="kg-gear-btn kg-gear-btn--overdrive" data-gear-type="overdrive" aria-pressed="false">
                    <span class="kg-gear-swatch kg-gear-swatch--overdrive" aria-hidden="true">»</span>
                    <span class="kg-gear-btn__text">
                      <span class="kg-gear-btn__name">Overdrive</span>
                      <span class="kg-gear-btn__sub">×1.5 downstream RPM</span>
                    </span>
                  </button>
                </div>
              </div>

              <div class="kg-controls">
                <button type="button" class="kg-btn kg-btn--speed" data-role="speed-btn" aria-pressed="false">${escHtml(D.btnSpeed)}</button>
                <button type="button" class="kg-btn" data-role="remove-btn" aria-pressed="false">${escHtml(D.btnRemove)}</button>
              </div>

              <p class="kg-hint" data-role="hint-bar" aria-live="polite"></p>

              <div class="kg-summary" data-role="summary-card" hidden aria-live="polite">
                <div class="kg-summary__head">
                  <h4 class="kg-summary__title">${escHtml(D.summaryTitle)}</h4>
                  <span class="kg-summary__seed">${escHtml(D.summarySeed)}</span>
                </div>
                <div class="kg-summary__grid">
                  <div class="kg-summary__cell">
                    <span class="kg-summary__val tabular" data-role="summary-peak">60 RPM</span>
                    <span class="kg-summary__lbl">${escHtml(D.summaryPeak)}</span>
                  </div>
                  <div class="kg-summary__cell">
                    <span class="kg-summary__val tabular" data-role="summary-bots">0</span>
                    <span class="kg-summary__lbl">${escHtml(D.summaryBots)}</span>
                  </div>
                  <div class="kg-summary__cell">
                    <span class="kg-summary__val tabular" data-role="summary-gears">0</span>
                    <span class="kg-summary__lbl">${escHtml(D.summaryGears)}</span>
                  </div>
                </div>
                <div class="kg-summary__actions">
                  <button type="button" class="kg-btn kg-btn--brass kg-btn--sm" data-role="replay-btn">${escHtml(D.summaryReplay)}</button>
                  <a class="kg-btn kg-btn--sm" href="${suppHref}">${escHtml(D.bridgeCta)}</a>
                </div>
              </div>
            </div>
          </div>

          <div class="kg-bridge">
            <p class="kg-bridge__copy">${escHtml(D.bridgeCopy)}</p>
            <a class="kg-btn kg-btn--brass kg-btn--sm" href="${suppHref}">${escHtml(D.bridgeCta)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script src="/kogvel/kogvel-engine.js"></script>
  <script src="/kogvel/kogvel-ui.js"></script>
</body>
</html>
`;
}
