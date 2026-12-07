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
 * 17. REELYN (App #18 — Twilight Tide & Brass Reel 60s HTML5 Canvas Casting & Tension Reel Demo)
 * ============================================================ */
const RL_DATA = {
  en: {
    appName: "Reelyn: Cozy Fishing & Atlas",
    altName: "Reelyn — 원터치 릴 낚시 도감",
    webToolName: "Reelyn 60-Second Browser Casting & Tension Reel Demo",
    title: "Reelyn — Portrait Tension Reel Fishing & Fish Atlas",
    desc: "Cast and reel in 60 marine species with one thumb across 5 twilight waters. Try the 60-second browser tension reel demo and save 9:16 brass ruler cards.",
    ogDesc: "Cast with one thumb on twilight waters, scan underwater sonar, control live brass reel tension, and export 9:16 Brass Ruler trophy PNG cards.",
    navDemo: "60s Web Demo",
    themeAria: "Toggle Twilight Tide or Midnight Abyss theme",
    deskTitle: "60s Coastal Bay Tension Reel Demo",
    newSeedBtn: "New Tide Seed",
    weatherLabel: "Weather",
    unitLabel: "Units",
    soundLabel: "Sound",
    weathers: [
      ["dusk", "Dusk"],
      ["dawn", "Dawn"],
      ["night", "Night"],
      ["rain", "Rain"],
    ],
    distLabel: "Line Distance",
    tensLabel: "Line Tension",
    pngBtn: "Save 9:16 Trophy PNG",
    copyLinkBtn: "Copy Tide Seed Link",
    castAgainBtn: "Cast Again",
    geoQ: "What is Reelyn?",
    geoBody: "Reelyn (com.devluce.reelyn) is an offline portrait fishing simulator and natural history marine atlas for iOS and Android. Built around a full-bleed 60fps twilight water horizon and an underwater sonar cross-section, Reelyn lets players cast, hook-set, and fight fish with a single thumb on a circular brushed brass tension reel. Real-time Bezier line flex, tension-scaled haptics, on-device synthesized water and reel ratchet audio, and 5 distinct fish fighting AI behaviors bring every pull to life. Players explore 5 coastal and deep-sea habitats across Dawn, Dusk, Night, and Rain to catalog 60 vector-illustrated marine species in metric (cm/kg) or imperial (in/lb), upgrade 15 rods, reels, and lures through catch coins, compete on Daily 5-Cast Tide seeds, export 9:16 Brass Ruler trophy cards (1080x1920), and back up logs locally as JSON without creating an account.",
    bridgeCopy: "Your catch is on the brass ruler. Open Reelyn on iOS or Android to fish all 5 waters, complete the 60-species atlas, take the Daily 5-Cast Tide challenge, and save every log offline.",
  },
  ko: {
    appName: "Reelyn — 원터치 릴 낚시 도감",
    altName: "Reelyn: Cozy Fishing & Atlas",
    webToolName: "Reelyn 60초 브라우저 원터치 캐스팅 & 장력 릴 데모",
    title: "Reelyn — 세로 한 손 장력 릴 낚시 & 60종 바다 어류 도감",
    desc: "황혼 해수면과 수중 소나 단면, 실시간 장력 릴로 5대 해역 60종 어류를 낚는 세로 한 손 오프라인 낚시 도감. 브라우저에서 60초 캐스팅 데모를 바로 체험하세요.",
    ogDesc: "세로 한 손으로 던지고 장력 릴을 감아 60종 바다 어종을 기록하는 Reelyn의 60초 HTML5 Canvas 캐스팅·릴 데모와 9:16 황동 계측자 PNG 저장.",
    navDemo: "60초 웹 데모",
    themeAria: "황혼 해수면 / 심야 심해 테마 전환",
    deskTitle: "60초 연안 만 장력 릴 데모",
    newSeedBtn: "새 조류 시드",
    weatherLabel: "날씨",
    unitLabel: "단위",
    soundLabel: "음향",
    weathers: [
      ["dusk", "황혼"],
      ["dawn", "새벽"],
      ["night", "밤"],
      ["rain", "비"],
    ],
    distLabel: "남은 거리",
    tensLabel: "실시간 장력",
    pngBtn: "9:16 트로피 PNG 저장",
    copyLinkBtn: "조류 시드 링크 복사",
    castAgainBtn: "다시 캐스팅",
    geoQ: "Reelyn(릴린)이란?",
    geoBody: "Reelyn(com.devluce.reelyn)은 세로 한 손으로 캐스팅하고 장력 릴을 감아 5대 해역 60종 해양 어류를 수집하는 오프라인 낚시 시뮬레이터 겸 자연사 어류 도감 앱(iOS·Android)입니다. 상단 황혼 해수면과 하단 수중 소나 단면이 풀블리드로 나뉜 60fps 캔버스 위에서 원형 황동 릴 버튼을 홀드·릴리즈하며 25~75% 안전 장력을 유지하는 직관적 손맛을 구현했습니다. 베지어 낚싯줄 휘어짐, 장력 비례 햅틱, 온디바이스 합성 물보라·황동 릴 라쳇 클릭음, 5종 어류 파이팅 AI를 지원하며, 새벽·황혼·밤·비 환경에 따라 출몰하는 60종 어류의 cm/kg·in/lb 실측 기록, S-Rank 금장, 포획 코인 조구 업그레이드(15종), 데일리 5투 조류 시드, 9:16 황동 계측자 트로피 카드 저장, 로컬 JSON 백업을 제공합니다.",
    bridgeCopy: "방금 잡은 어종이 황동 눈금자에 기록되었습니다. Reelyn 앱에서 5대 해역과 60종 자연사 어류 도감, 데일리 5투 조류 챌린지, 조구 업그레이드를 오프라인으로 이어가세요.",
  },
  ja: {
    appName: "Reelyn — 釣り・オフライン魚図鑑",
    altName: "Reelyn: Cozy Fishing & Atlas",
    webToolName: "Reelyn 60秒ブラウザ片手キャスト＆張力リール体験",
    title: "Reelyn — 縦持ち片手・張力リール釣り＆60種自然史魚図鑑",
    desc: "黄昏の海面と水中ソナー断面、リアルタイム張力リールで5海域60種の魚を釣り上げる縦持ち片手オフライン釣り図鑑。ブラウザで60秒キャスト体験が可能。",
    ogDesc: "黄昏海面と水中ソナー、真鍮テンションリール操作をブラウザで60秒体験し、9:16真鍮メジャートロフィーPNGを保存できます。",
    navDemo: "60秒Web体験",
    themeAria: "黄昏海面／深海ダーク切替",
    deskTitle: "60秒 沿岸の湾 張力リール体験",
    newSeedBtn: "新しい潮流シード",
    weatherLabel: "天候",
    unitLabel: "単位",
    soundLabel: "音響",
    weathers: [
      ["dusk", "黄昏"],
      ["dawn", "夜明け"],
      ["night", "夜"],
      ["rain", "雨"],
    ],
    distLabel: "残り距離",
    tensLabel: "ライン張力",
    pngBtn: "9:16 トロフィー PNG 保存",
    copyLinkBtn: "潮流シードURLコピー",
    castAgainBtn: "もう一度投げる",
    geoQ: "Reelyn（リーリン）とは？",
    geoBody: "Reelyn（com.devluce.reelyn）は、縦持ち片手でキャストし、リアルタイム張力リールで5海域60種の海洋魚を集めるオフライン釣りシミュレーター兼自然史魚図鑑アプリ（iOS・Android）です。60fpsの黄昏海面と水中ソナー断面を1画面に収め、円形の真鍮リールを押して巻く・離して緩めるシンプルな親指操作で25〜75%の適正テンションを保ちます。ベジェ釣糸のしなり、張力連動の振動、端末内合成の水しぶき＆リールクリック音、5種の魚ファイトAIを搭載。夜明け・黄昏・夜・雨で変化する5海域60種の実測サイズ（cm/kg・in/lb）やSランク記録、釣果コインによる15種の釣具強化、毎日5投の潮流シード、9:16真鍮メジャートロフィーカード保存、ローカルJSONバックアップに対応しています。",
    bridgeCopy: "釣果を真鍮メジャーに記録しました。Reelyn アプリで 5 海域・60 種の魚図鑑、毎日 5 投の潮流チャレンジ、タックル強化をオフラインで楽しめます。",
  },
  es: {
    appName: "Reelyn: Simulador de Pesca",
    altName: "Reelyn: Cozy Fishing & Atlas",
    webToolName: "Reelyn Demo Web de Pesca Vertical con Carrete (60 s)",
    title: "Reelyn — Pesca Vertical con 1 Mano y Guía de 60 Peces",
    desc: "Lanza y controla la tensión del carrete con un pulgar en 5 aguas marinas. Prueba la demo de pesca de 60 segundos en el navegador y guarda tarjetas 9:16.",
    ogDesc: "Lanza sobre aguas al atardecer, observa el sonar submarino, controla la tensión del carrete de latón y exporta tarjetas trofeo 9:16 PNG.",
    navDemo: "Demo Web 60 s",
    themeAria: "Alternar tema Marea al Atardecer o Abismo Nocturno",
    deskTitle: "Demo de 60 s · Bahía Costera y Carrete",
    newSeedBtn: "Nueva Semilla",
    weatherLabel: "Clima",
    unitLabel: "Unidades",
    soundLabel: "Audio",
    weathers: [
      ["dusk", "Atardecer"],
      ["dawn", "Amanecer"],
      ["night", "Noche"],
      ["rain", "Lluvia"],
    ],
    distLabel: "Distancia",
    tensLabel: "Tensión",
    pngBtn: "Guardar Tarjeta 9:16 PNG",
    copyLinkBtn: "Copiar Enlace Diario",
    castAgainBtn: "Lanzar de Nuevo",
    geoQ: "¿Qué es Reelyn?",
    geoBody: "Reelyn (com.devluce.reelyn) es un simulador de pesca vertical offline y guía natural de peces marinos para iOS y Android. Construido en torno a un horizonte al atardecer a 60 fps y un sonar submarino, permite lanzar, clavar y controlar la tensión del carrete circular de latón con un solo pulgar. Incluye sedal Bézier dinámico, háptica progresiva, audio marino sintetizado en el dispositivo, 5 patrones de lucha, 5 aguas con 4 climas, 60 especies marinas en cm/kg o in/lb, 15 mejoras de equipo con monedas de captura, reto diario de 5 lances, tarjetas trofeo 9:16 PNG y copia JSON local sin cuenta.",
    bridgeCopy: "Tu captura ya está en la regla de latón. Abre Reelyn en iOS o Android para explorar 5 aguas, completar la guía de 60 especies y jugar el reto diario sin conexión.",
  },
  de: {
    appName: "Reelyn: Angelspiel Offline",
    altName: "Reelyn: Cozy Fishing & Atlas",
    webToolName: "Reelyn 60-Sekunden-Browser-Demo für Einhand-Rollenangeln",
    title: "Reelyn — Einhand-Angelspiel & 60-Arten-Fischatlas",
    desc: "Wirf mit einem Daumen aus, spüre die Schnurspannung und sammle 60 Meeresfische in 5 Gewässern offline. Teste die 60-Sekunden-Browser-Demo direkt hier.",
    ogDesc: "Erlebe Dämmerungshorizont, Unterwasser-Sonar und Live-Messingrolle 60 Sekunden lang im Browser und speichere 9:16-Messinglineal-Karten als PNG.",
    navDemo: "60s Web-Demo",
    themeAria: "Dämmerungs- oder Tiefsee-Design umschalten",
    deskTitle: "60s Küstenbucht-Spannungsrollen-Demo",
    newSeedBtn: "Neuer Seed",
    weatherLabel: "Wetter",
    unitLabel: "Einheit",
    soundLabel: "Ton",
    weathers: [
      ["dusk", "Dämmerung"],
      ["dawn", "Morgen"],
      ["night", "Nacht"],
      ["rain", "Regen"],
    ],
    distLabel: "Distanz",
    tensLabel: "Spannung",
    pngBtn: "9:16 Trophäenkarte PNG",
    copyLinkBtn: "Seed-Link kopieren",
    castAgainBtn: "Neu Auswerfen",
    geoQ: "Was ist Reelyn?",
    geoBody: "Reelyn (com.devluce.reelyn) ist ein Offline-Angelspiel im Hochformat samt Naturkunde-Fischatlas für iOS und Android. Über einem 60-fps-Dämmerungshorizont und Unterwasser-Sonar steuerst du Auswurf, Anhieb und Drill mit einem Daumen über eine runde Messing-Spannungsrolle. Dynamische Bézier-Angelschnur, spannungsabhängige Haptik, lokal erzeugte Wasser- und Rollen-Klickgeräusche sowie 5 Fisch-Kampfmuster begleiten dich durch 5 Gewässer und 4 Wetterlagen. Entdecke 60 Meeresarten in cm/kg oder in/lb, verbessere 15 Ruten, Rollen und Köder über Fangmünzen, spiele tägliche 5-Wurf-Gezeiten-Seeds und speichere 9:16-Messinglineal-Karten und JSON-Backups lokal ohne Konto.",
    bridgeCopy: "Dein Fang liegt auf dem Messinglineal. Öffne Reelyn auf iOS oder Android für alle 5 Gewässer, den 60-Arten-Atlas, die tägliche 5-Wurf-Challenge und Offline-Spiel.",
  },
  "zh-hant": {
    appName: "Reelyn — 單機休閒釣魚圖鑑",
    altName: "Reelyn: Cozy Fishing & Atlas",
    webToolName: "Reelyn 60 秒網頁單手甩竿與張力捲線體驗",
    title: "Reelyn — 直式單手張力捲線釣魚與 60 種海洋魚類圖鑑",
    desc: "在黃昏海面與水下聲納剖面一指甩竿、掌控捲線張力，離線探索 5 大海域 60 種海洋魚類。立即在瀏覽器體驗 60 秒甩竿捲線與 9:16 黃銅量尺紀念卡。",
    ogDesc: "於瀏覽器即時體驗黃昏海面、水下聲納與黃銅張力捲線器操作，並下載 1080x1920 9:16 黃銅量尺紀念卡 PNG。",
    navDemo: "60 秒網頁體驗",
    themeAria: "切換黃昏海面或深夜深海主題",
    deskTitle: "60 秒沿岸海灣張力捲線體驗",
    newSeedBtn: "新潮汐種子",
    weatherLabel: "天候",
    unitLabel: "單位",
    soundLabel: "音效",
    weathers: [
      ["dusk", "黃昏"],
      ["dawn", "黎明"],
      ["night", "夜晚"],
      ["rain", "雨天"],
    ],
    distLabel: "剩餘距離",
    tensLabel: "即時張力",
    pngBtn: "儲存 9:16 紀念卡 PNG",
    copyLinkBtn: "複製潮汐種子連結",
    castAgainBtn: "再次甩竿",
    geoQ: "什麼是 Reelyn？",
    geoBody: "Reelyn（com.devluce.reelyn）是一款專為 iOS 與 Android 打造的離線直式單手釣魚模擬與自然海洋魚類圖鑑 App。畫面以 60fps 黃昏海面與水下聲納剖面上下銜接，透過下方圓形黃銅捲線鈕一指完成蓄力甩竿、咬餌揚竿與 25–75% 安全張力搏魚。內建貝茲釣線彎曲物理、漸進震動、本機合成水花與捲線棘輪音效，以及 5 種魚類搏魚行為 AI；支援 5 大海域 × 4 種時段天候共 60 種海洋魚類（cm/kg 與 in/lb 切換）、漁獲金幣釣具升級（15 種）、每日 5 竿潮汐種子、9:16 黃銅量尺紀念卡與本機 JSON 備份，免註冊即可離線遊玩。",
    bridgeCopy: "你的漁獲已記錄在黃銅量尺上。在 iOS 或 Android 開啟 Reelyn，離線探索 5 大海域、收集 60 種海洋魚類圖鑑並挑戰每日 5 竿潮汐。",
  },
};

function fontLinkForLang(langKey) {
  if (langKey === "ko") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Hahmlet:wght@700&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
  }
  if (langKey === "ja") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Zen+Old+Mincho:wght@700&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
  }
  return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
}

export function renderReelyn(langKey) {
  const D = RL_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("reelyn", langKey);
  const appPath = pagePath("reelyn", langKey);
  const privHref = privacyPath("reelyn", langKey);
  const suppHref = supportPath("reelyn", langKey);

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
        "@id": `${SITE_ORIGIN}/reelyn/#app`,
        name: D.appName,
        alternateName: D.altName,
        operatingSystem: "iOS, Android",
        applicationCategory: "GameApplication",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/reelyn.png`,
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
        "@id": `${SITE_ORIGIN}/reelyn/#webdemo`,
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
          "Client-side 60-second HTML5 Canvas one-hand casting, underwater sonar bite detection, and live tension reel loop synced with deterministic mulberry32 seeds",
          "Real-time 25-75% emerald tension gauge with Coastal Bay species and metric/imperial ruler measurement",
          "Instant 1080x1920 9:16 Brass Ruler trophy card PNG export with Web Audio splash and brass ratchet cues",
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
  <meta name="theme-color" content="#0B2838" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("reelyn")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/reelyn-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/reelyn-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/reelyn.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/reelyn.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
${fontLinkForLang(langKey)}
${pretendardLink(langKey)}  <link rel="stylesheet" href="/reelyn/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/reelyn-192.png" alt="Reelyn icon" width="192" height="192" fetchpriority="high" />
        <span>Reelyn</span>
        <span class="brand__tag">TIDE ATLAS</span>
      </a>
      <nav class="nav-links" aria-label="Reelyn navigation">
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
        <div id="reelyn-demo" class="tide-shell" data-lang="${langKey}">
          <div class="tide-bar">
            <div class="tide-meta">
              <span class="tide-title">${escHtml(D.deskTitle)}</span>
              <span class="pill pill--brass tabular" data-role="seed-badge">2026-12-08</span>
              <span class="pill tabular" data-role="timer-badge">60.0s</span>
              <span class="pill pill--emerald tabular" data-role="catch-badge">0</span>
            </div>
            <div class="tide-controls">
              <button type="button" class="btn btn--sm" data-role="new-seed-btn">${escHtml(D.newSeedBtn)}</button>
            </div>
          </div>

          <div class="console-strip">
            <div class="console-group" role="group" aria-label="${escHtml(D.weatherLabel)}">
              <span class="console-label">${escHtml(D.weatherLabel)}</span>
${D.weathers
  .map(
    ([id, label], idx) =>
      `              <button type="button" class="chip-btn${idx === 0 ? " is-active" : ""}" data-weather="${id}" aria-pressed="${idx === 0 ? "true" : "false"}">${escHtml(label)}</button>`
  )
  .join("\n")}
            </div>
            <div class="console-group" role="group" aria-label="${escHtml(D.unitLabel)}">
              <span class="console-label">${escHtml(D.unitLabel)}</span>
              <button type="button" class="chip-btn is-active" data-unit="metric" aria-pressed="true">cm / kg</button>
              <button type="button" class="chip-btn" data-unit="imperial" aria-pressed="false">in / lb</button>
              <button type="button" class="chip-btn is-active" data-role="sound-btn" aria-pressed="true">${escHtml(D.soundLabel)}</button>
            </div>
          </div>

          <div class="water-stage">
            <div class="canvas-frame">
              <canvas class="reelyn-canvas" data-role="stage-canvas" width="720" height="450" aria-label="${escHtml(D.webToolName)}"></canvas>
              <div class="canvas-cue" data-role="canvas-cue" data-state="default" aria-live="polite"></div>
            </div>

            <div class="reel-dock">
              <div class="telemetry-box">
                <span class="telemetry-kicker">${escHtml(D.distLabel)}</span>
                <span class="telemetry-val tabular" data-role="dist-val">--</span>
                <span class="telemetry-sub" data-role="dist-sub"></span>
              </div>

              <button type="button" class="brass-reel-btn" data-role="reel-btn" data-phase="idle">
                <span class="brass-reel-btn__main" data-role="reel-main">Hold</span>
                <span class="brass-reel-btn__sub" data-role="reel-sub">HOLD</span>
              </button>

              <div class="telemetry-box telemetry-box--right">
                <span class="telemetry-kicker">${escHtml(D.tensLabel)}</span>
                <span class="telemetry-val tabular" data-role="tens-val">0%</span>
                <div class="tension-track" aria-hidden="true">
                  <div class="tension-track__sweet"></div>
                  <div class="tension-track__fill" data-role="tens-fill"></div>
                </div>
                <span class="telemetry-sub" data-role="tens-sub"></span>
              </div>
            </div>

            <p class="reel-hint" data-role="reel-hint"></p>
          </div>

          <div class="trophy-panel" data-role="trophy-panel" hidden aria-live="polite">
            <div class="field-card">
              <div class="brass-ruler" aria-hidden="true">
                <span>0</span><span>20</span><span>40</span><span>60</span><span>80</span><span>100cm</span>
              </div>
              <div class="field-card__body">
                <div class="field-card__head">
                  <div>
                    <h3 class="field-card__species" data-role="trophy-species"></h3>
                    <p class="field-card__stamp" data-role="trophy-stamp"></p>
                  </div>
                  <div class="rank-seal">
                    <span class="rank-seal__tier" data-role="rank-tier">S</span>
                    <span class="rank-seal__sub" data-role="rank-sub">S-RANK</span>
                  </div>
                </div>
                <div class="trophy-kpis" data-role="trophy-kpis"></div>
                <div class="catch-ledger" data-role="catch-ledger"></div>
                <div class="trophy-actions">
                  <button type="button" class="btn btn--brass" data-role="png-btn">${escHtml(D.pngBtn)}</button>
                  <button type="button" class="btn btn--ocean" data-role="cast-again-btn">${escHtml(D.castAgainBtn)}</button>
                  <button type="button" class="btn btn--outline-dark" data-role="copy-link-btn">${escHtml(D.copyLinkBtn)}</button>
                </div>
                <p class="trophy-bridge">${escHtml(D.bridgeCopy)}</p>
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
          <div class="site-footer__brand">Reelyn · DevLuce Studio</div>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">DevLuce Studio</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("reelyn", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/reelyn/reelyn-engine.js"></script>
  <script src="/reelyn/reelyn-ui.js"></script>
</body>
</html>
`;
}
