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
 * 19. CLOVRI (App #20 — Sunlit Pocket Island: 60s HTML5 Canvas Farm & Tile Expansion Demo)
 * ============================================================ */
const CL_DATA = {
  en: {
    appName: "Clovri: Cozy Island Farm",
    altName: "Clovri — 포켓 섬 농장·동물 마을",
    webToolName: "Clovri 60-Second Browser Pocket Island Demo",
    title: "Clovri — One-Hand Portrait Pocket Island Farm & Village",
    desc: "Plant crops, chop wood, and expand a sunlit pocket island in your browser. Explore four seasons, six animal villagers, and offline portrait play.",
    ogDesc: "Harvest crops, chop timber, mine stone, and raise ocean tiles on a sunlit 60-second HTML5 Canvas pocket island, then export a 9:16 postcard PNG.",
    navDemo: "60s Island Demo",
    themeAria: "Toggle Sunlit Meadow or Golden Dusk theme",
    deskTitle: "60s Sunlit Pocket Island Demo",
    resetBtn: "Reset",
    seasonLabel: "Season",
    seasons: [
      ["spring", "Spring"],
      ["summer", "Summer"],
      ["autumn", "Autumn"],
      ["winter", "Winter"],
    ],
    soundLabel: "Sound",
    coinsLabel: "Coins",
    woodLabel: "Wood",
    stoneLabel: "Stone",
    tilesLabel: "Island Tiles",
    dockHint: "Tap or drag tiles to auto-harvest, chop, mine, or tap glowing ocean + buoys (10c · 2w) to raise new land.",
    postcardBtn: "Save 9:16 Postcard PNG",
    continueBtn: "Keep Playing",
    bridgeCopy: "Your pocket island is growing. Open Clovri on iOS or Android to expand all 169 tiles, welcome 6 woodland animal villagers, bake 8 hearth dishes, and explore 4 seasons offline.",
    geoBody: "Clovri (com.devluce.clovri) is an offline portrait pocket island farming, gathering, crafting, and animal village simulation game for iOS and Android. Built on a sunlit 60fps aqua sea, Clovri uses one-hand tap-and-slide auto-tools to harvest 8 seasonal crops, chop timber, mine stone, and raise new land tiles from 7x7 up to 13x13 (169 tiles). Craft 5-tier tools, bake 8 hearth oven recipes, build 5 island landmarks to invite 6 original woodland animal villagers, fill a 36-item Island Almanac across 4 seasons, export live 9:16 Panorama Island Postcards, and keep local JSON backups.",
  },
  ko: {
    appName: "Clovri — 포켓 섬 농장·동물 마을",
    altName: "Clovri: Cozy Island Farm",
    webToolName: "Clovri 60초 브라우저 포켓 섬 농장·확장 체험 데모",
    title: "Clovri — 세로 한 손 포켓 섬 농장·채집·동물 주민 마을",
    desc: "브라우저에서 7×7 햇살 포켓 섬을 한 손으로 가꾸고 바다 타일을 넓혀 보세요. 앱에서는 사계절 8종 작물, 6명 동물 주민, 36종 도감과 9:16 섬 엽서를 오프라인으로 즐깁니다.",
    ogDesc: "60초 HTML5 Canvas 햇살 포켓 섬에서 원탭 수확·벌목·채광·바다 타일 확장을 체험하고 9:16 내 섬 엽서 PNG를 저장하세요.",
    navDemo: "60초 섬 데모",
    themeAria: "햇살 낮 / 노을 저녁 테마 전환",
    deskTitle: "60초 햇살 포켓 섬 체험 데모",
    resetBtn: "초기화",
    seasonLabel: "계절",
    seasons: [
      ["spring", "봄"],
      ["summer", "여름"],
      ["autumn", "가을"],
      ["winter", "겨울"],
    ],
    soundLabel: "음향",
    coinsLabel: "코인",
    woodLabel: "목재",
    stoneLabel: "돌",
    tilesLabel: "섬 타일",
    dockHint: "작물·나무·바위를 탭하거나 드래그하고, 해안가 바다 + 부표(코인 10 · 목재 2)를 눌러 섬을 넓혀 보세요.",
    postcardBtn: "9:16 엽서 PNG 저장",
    continueBtn: "계속 가꾸기",
    bridgeCopy: "첫 바다 타일이 육지로 솟아올랐습니다. Clovri 앱에서 13×13(169타일) 섬 확장, 6명 동물 주민 이사, 8종 화덕 요리, 36종 도감을 오프라인으로 이어가세요.",
    geoBody: "Clovri(com.devluce.clovri)는 가상 조이스틱과 도구 전환 휠, 에너지 대기 타이머 없이 세로 한 손으로 즐기는 오프라인 포켓 섬 농장·채집·제작·동물 마을 시뮬레이션 앱(iOS·Android)입니다. 60fps 햇살 아쿠아 바다 위 7×7 초기 섬에서 탭·드래그 자동 도구만으로 8종 작물 재배, 벌목·채석, 13×13(169타일) 바다 경계 확장을 진행합니다. 오두막·제작 공방·화덕 오븐·배송 부두·풍차를 지으면 6명의 오리지널 동물 주민이 이사 오며, 5티어 도구 강화, 8종 화덕 요리, 사계절 7일 주기, 36종 섬 도감, 실제 내 섬 파노라마 9:16 엽서 저장, 로컬 JSON 백업을 지원합니다.",
  },
  ja: {
    appName: "Clovri — スローライフ島農場",
    altName: "Clovri: Cozy Island Farm",
    webToolName: "Clovri 60秒ブラウザ片手ポケット島開拓体験",
    title: "Clovri — 片手縦画面のポケット島農場・スローライフ動物村",
    desc: "ブラウザ上で7×7の小さな島を片手で開拓し、収穫とタイル拡張を体験。アプリ版では四季の作物・6人の動物住民・36種の図鑑とパノラマ絵はがきをオフラインで楽しめます。",
    ogDesc: "陽射しの海の上で収穫・伐採・採掘・海の＋ブイ拡張を60秒HTML5 Canvasで体験し、9:16ポケット島絵はがきPNGを保存できます。",
    navDemo: "60秒島デモ",
    themeAria: "陽射しの昼／夕焼けテーマ切替",
    deskTitle: "60秒 ポケット島開拓デモ",
    resetBtn: "リセット",
    seasonLabel: "季節",
    seasons: [
      ["spring", "春"],
      ["summer", "夏"],
      ["autumn", "秋"],
      ["winter", "冬"],
    ],
    soundLabel: "音響",
    coinsLabel: "コイン",
    woodLabel: "木材",
    stoneLabel: "石材",
    tilesLabel: "島マス",
    dockHint: "作物・木・岩をタップまたはスライドして採集し、海岸の＋ブイ（コイン10・木材2）で海へ島を広げましょう。",
    postcardBtn: "9:16 絵はがき PNG 保存",
    continueBtn: "続けて遊ぶ",
    bridgeCopy: "最初の海タイルが新しい陸地になりました。Clovri アプリで13×13（169マス）開拓、6人の動物住民移住、8種の石窯料理、36種図鑑をオフラインで楽しめます。",
    geoBody: "Clovri（com.devluce.clovri）は、仮想スティックや道具切り替え、スタミナ待機なしで縦画面・片手で遊べるオフラインのポケット島農場・採集・クラフト・動物村シミュレーションアプリ（iOS・Android）です。60fpsの陽光あふれる海の上の7×7の島から、タップ＆スライドの自動ツール操作で8種作物栽培・伐採・採掘を行い、最大13×13（169マス）まで島を拡張できます。5つの島施設と6人のオリジナル動物住民、5段階ツール強化、8種石窯料理、四季サイクル、36種島図鑑、9:16パノラマ絵はがき保存、ローカルJSONバックアップに対応しています。",
  },
  es: {
    appName: "Clovri: Isla Granja Relajante",
    altName: "Clovri: Cozy Island Farm",
    webToolName: "Clovri Demo Web de Isla Granja de 60 Segundos",
    title: "Clovri — Isla Granja de Bolsillo y Aldea Animal Vertical",
    desc: "Siembra cultivos, tala madera y expande una isla soleada en tu navegador. Vive cuatro estaciones, seis vecinos animales y juego offline vertical.",
    ogDesc: "Cosecha, tala madera, extrae piedra y eleva casillas marinas en 60 segundos con HTML5 Canvas y exporta tu postal 9:16 PNG.",
    navDemo: "Demo de 60 s",
    themeAria: "Alternar tema pradera soleada o atardecer dorado",
    deskTitle: "Demo de 60 s · Isla de Bolsillo Soleada",
    resetBtn: "Reiniciar",
    seasonLabel: "Estación",
    seasons: [
      ["spring", "Primavera"],
      ["summer", "Verano"],
      ["autumn", "Otoño"],
      ["winter", "Invierno"],
    ],
    soundLabel: "Audio",
    coinsLabel: "Monedas",
    woodLabel: "Madera",
    stoneLabel: "Piedra",
    tilesLabel: "Casillas",
    dockHint: "Toca o desliza sobre cultivos, árboles y rocas, o toca las boyas + del mar (10m · 2mad) para ampliar tu isla.",
    postcardBtn: "Guardar Postal 9:16 PNG",
    continueBtn: "Seguir jugando",
    bridgeCopy: "Ya elevaste tu primera casilla sobre el mar. Abre Clovri en iOS o Android para ampliar 169 casillas, recibir a 6 vecinos animales, hornear 8 recetas y jugar offline.",
    geoBody: "Clovri (com.devluce.clovri) es un simulador offline vertical de granja isleña, recolección, crafteo y aldea animal para iOS y Android. Sobre un mar soleado a 60 fps, utiliza herramientas automáticas con una mano para cultivar 8 plantas de temporada, talar madera, picar piedra y expandir tu isla de 7x7 hasta 13x13 (169 casillas). Mejora herramientas en 5 niveles, hornea 8 platos, construye 5 edificios para 6 vecinos animales originales, completa el atlas de 36 hallazgos, exporta postales 9:16 y respalda en JSON local.",
  },
  de: {
    appName: "Clovri: Gemütliche Insel-Farm",
    altName: "Clovri: Cozy Island Farm",
    webToolName: "Clovri 60-Sekunden-Browser-Demo für die Tascheninsel-Farm",
    title: "Clovri — Gemütliche Tascheninsel-Farm & Tierdorf",
    desc: "Ernte Feldfrüchte und erweitere eine kleine Insel direkt im Browser. Erlebe vier Jahreszeiten, sechs Tiernachbarn und Offline-Hochformatspiel.",
    ogDesc: "Ernte Felder, sammle Holz, baue Stein ab und hebe neue Landfelder in 60 Sekunden im HTML5-Canvas-Demo samt 9:16-Postkarten-Export.",
    navDemo: "60s Insel-Demo",
    themeAria: "Sonnige Wiese oder Abenddämmerung umschalten",
    deskTitle: "60s Sonnige Tascheninsel-Demo",
    resetBtn: "Neu starten",
    seasonLabel: "Jahreszeit",
    seasons: [
      ["spring", "Frühling"],
      ["summer", "Sommer"],
      ["autumn", "Herbst"],
      ["winter", "Winter"],
    ],
    soundLabel: "Ton",
    coinsLabel: "Münzen",
    woodLabel: "Holz",
    stoneLabel: "Stein",
    tilesLabel: "Inselfelder",
    dockHint: "Tippe oder wische über Felder, Bäume und Felsen oder tippe auf Meeresbojen + (10M · 2H), um neues Land zu heben.",
    postcardBtn: "9:16-Postkarte PNG speichern",
    continueBtn: "Weiterspielen",
    bridgeCopy: "Dein erstes neues Landfeld steht. Öffne Clovri auf iOS oder Android für 169 Inselfelder, 6 Tiernachbarn, 8 Ofengerichte und alle vier Jahreszeiten offline.",
    geoBody: "Clovri (com.devluce.clovri) ist eine Offline-Inselfarm-, Sammel-, Crafting- und Tierdorf-Simulation im Hochformat für iOS und Android. Mit Einhand-Auto-Werkzeugen auf einem sonnigen 60-fps-Meer baust du 8 Feldfrüchte an, sammelst Holz und Stein und erweiterst deine Insel von 7x7 auf 13x13 (169 Felder). Verbessere Werkzeuge in 5 Stufen, backe 8 Ofengerichte, errichte 5 Inselgebäude für 6 originelle Tiernachbarn, fülle den 36-teiligen Insel-Atlas, speichere 9:16-Postkarten und nutze lokales JSON-Backup.",
  },
  "zh-hant": {
    appName: "Clovri — 療癒小島單機農場",
    altName: "Clovri: Cozy Island Farm",
    webToolName: "Clovri 60 秒網頁單手口袋小島開拓體驗",
    title: "Clovri — 單手直向口袋小島農場與療癒動物村落",
    desc: "在瀏覽器體驗單手種植、伐木與擴建 7×7 陽光小島的樂趣。下載 App 完整暢玩四季 8 種作物、6 位動物居民、36 種圖鑑與 9:16 全景明信片。",
    ogDesc: "60 秒 HTML5 Canvas 陽光口袋小島體驗：單點收成、伐木、採石、海面＋浮標擴建並匯出 9:16 實景小島明信片 PNG。",
    navDemo: "60 秒小島體驗",
    themeAria: "切換陽光草地或金黃夕陽主題",
    deskTitle: "60 秒陽光口袋小島互動體驗",
    resetBtn: "重設",
    seasonLabel: "季節",
    seasons: [
      ["spring", "春"],
      ["summer", "夏"],
      ["autumn", "秋"],
      ["winter", "冬"],
    ],
    soundLabel: "音效",
    coinsLabel: "金幣",
    woodLabel: "木材",
    stoneLabel: "石材",
    tilesLabel: "小島格數",
    dockHint: "輕點或滑過作物、樹木與岩石自動採集，再點海面＋浮標（10 金幣 · 2 木材）向外擴建新陸地。",
    postcardBtn: "儲存 9:16 明信片 PNG",
    continueBtn: "繼續佈置",
    bridgeCopy: "你的第一塊海面新陸地已經升起。在 iOS 或 Android 開啟 Clovri，離線擴建 169 格小島、迎接 6 位動物居民、烘焙 8 道石窯料理並蒐集 36 種圖鑑。",
    geoBody: "Clovri（com.devluce.clovri）是一款專為 iOS 與 Android 打造的單手直向離線口袋小島農場、採集、手作與動物村落模擬器。在 60fps 陽光海面上透過自動工具輕點或滑動即可種植 8 種季節作物、伐木採石，並從 7×7 逐步擴建至 13×13（169 格）。支援 5 階工具強化、8 道石窯料理、5 座島嶼地標建築、6 位原創森林動物居民、四季更迭、36 種小島自然圖鑑、9:16 全景明信片保存與本機 JSON 備份還原。",
  },
};

function fontLinkForLang(langKey) {
  if (langKey === "ko") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sunflower:wght@700&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
  }
  if (langKey === "ja") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@700&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
  }
  return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
}

export function renderClovri(langKey) {
  const D = CL_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("clovri", langKey);
  const appPath = pagePath("clovri", langKey);
  const privHref = privacyPath("clovri", langKey);
  const suppHref = supportPath("clovri", langKey);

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
        "@id": `${SITE_ORIGIN}/clovri/#app`,
        name: D.appName,
        alternateName: D.altName,
        operatingSystem: "iOS, Android",
        applicationCategory: "GameApplication",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/clovri.png`,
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
        "@id": `${SITE_ORIGIN}/clovri/#webdemo`,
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
          "Client-side 60-second HTML5 Canvas one-hand pocket island harvesting, woodcutting, stone mining, and ocean buoy tile expansion",
          "Four seasonal palettes with synthesized Web Audio marimba harvest and timber chopping cues",
          "Instant 1080x1920 9:16 pocket island postcard PNG export rendered directly from your current island",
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
  <meta name="theme-color" content="#2A89B0" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("clovri")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/clovri-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/clovri-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/clovri.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/clovri.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
${fontLinkForLang(langKey)}
${pretendardLink(langKey)}  <link rel="stylesheet" href="/clovri/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/clovri-192.png" alt="Clovri icon" width="192" height="192" fetchpriority="high" />
        <span>Clovri</span>
        <span class="brand__tag">POCKET ISLAND</span>
      </a>
      <nav class="nav-links" aria-label="Clovri navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${appPath}" aria-current="page">${escHtml(D.navDemo)}</a>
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
        <div id="clovri-demo" class="island-shell" data-lang="${langKey}">
          <div class="island-bar">
            <div class="island-bar__meta">
              <span class="island-title">${escHtml(D.deskTitle)}</span>
              <span class="pill pill--gold tabular" data-role="timer-badge">60.0s</span>
              <span class="pill pill--leaf">LOCAL CANVAS</span>
            </div>
            <div class="island-bar__actions">
              <button type="button" class="btn btn--sm btn--wood" data-role="reset-btn">${escHtml(D.resetBtn)}</button>
            </div>
          </div>

          <div class="hud-ribbon">
            <div class="hud-stat">
              <span class="hud-stat__label">${escHtml(D.coinsLabel)}</span>
              <span class="hud-stat__val tabular" data-role="coins-val">12</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat__label">${escHtml(D.woodLabel)}</span>
              <span class="hud-stat__val tabular" data-role="wood-val">3</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat__label">${escHtml(D.stoneLabel)}</span>
              <span class="hud-stat__val tabular" data-role="stone-val">2</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat__label">${escHtml(D.tilesLabel)}</span>
              <span class="hud-stat__val tabular" data-role="tiles-val">49 / 169</span>
            </div>
          </div>

          <div class="controls-strip">
            <div class="controls-group" role="group" aria-label="${escHtml(D.seasonLabel)}">
              <span class="controls-label">${escHtml(D.seasonLabel)}</span>
${D.seasons
  .map(
    ([id, label], idx) =>
      `              <button type="button" class="chip-btn${idx === 0 ? " is-active" : ""}" data-season="${id}" aria-pressed="${idx === 0 ? "true" : "false"}">${escHtml(label)}</button>`
  )
  .join("\n")}
            </div>
            <div class="controls-group">
              <button type="button" class="chip-btn is-active" data-role="sound-btn" aria-pressed="true">${escHtml(D.soundLabel)}</button>
            </div>
          </div>

          <div class="stage-wrap">
            <div class="canvas-frame">
              <canvas class="clovri-canvas" data-role="island-canvas" width="720" height="500" tabindex="0" aria-label="${escHtml(D.webToolName)}"></canvas>
              <div class="canvas-banner" data-role="canvas-banner" aria-live="polite"></div>
            </div>
          </div>

          <div class="dock-bar">
            <p class="dock-hint">${escHtml(D.dockHint)}</p>
            <div class="dock-actions">
              <button type="button" class="btn btn--terra" data-role="postcard-btn">${escHtml(D.postcardBtn)}</button>
            </div>
          </div>

          <div class="summary-panel" data-role="summary-panel" hidden aria-live="polite">
            <div class="summary-head">
              <h3 class="summary-title" data-role="summary-title"></h3>
              <span class="pill pill--leaf">9:16 POSTCARD READY</span>
            </div>
            <div class="summary-kpis" data-role="summary-kpis"></div>
            <p class="summary-bridge">${escHtml(D.bridgeCopy)}</p>
            <div class="summary-actions">
              <button type="button" class="btn btn--terra" data-role="summary-postcard-btn">${escHtml(D.postcardBtn)}</button>
              <button type="button" class="btn btn--leaf" data-role="continue-btn">${escHtml(D.continueBtn)}</button>
              <button type="button" class="btn" data-role="summary-reset-btn">${escHtml(D.resetBtn)}</button>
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
          <div class="site-footer__brand">Clovri · DevLuce Studio</div>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">DevLuce Studio</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("clovri", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/clovri/clovri-engine.js"></script>
  <script src="/clovri/clovri-ui.js"></script>
</body>
</html>
`;
}
