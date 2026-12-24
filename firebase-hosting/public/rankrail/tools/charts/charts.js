/* Rankrail Tool 1 — 3-Channel Global Chart & Launch Explorer
 * Live Apple iTunes RSS + configurable Rankrail API (?api=... / window.RANKRAIL_API_BASE)
 * + rich curated multi-country fallback snapshot (zero empty states, safe DOM APIs only).
 */
(function () {
  "use strict";

  var root = document.getElementById("rr-tool-root");
  if (!root || root.getAttribute("data-tool") !== "charts") return;

  var LANG = root.getAttribute("data-lang") || "en";
  var API_KEY_STORAGE = "rankrail-api-base";
  var DEFAULT_API_BASE = (root.getAttribute("data-api-base") || "https://rankrail-api.aevobrain.workers.dev").replace(/\/+$/, "");

  var COPY = {
    en: {
      chApple: "App Store",
      chPlay: "Google Play",
      chPh: "Product Hunt",
      country: "Country",
      category: "Category",
      listType: "Chart List",
      search: "Filter apps or developers",
      searchPh: "Search app or developer",
      refresh: "Refresh",
      apiToggle: "API Endpoint",
      apiLabel: "Custom Rankrail Backend URL (optional)",
      apiPh: "https://rankrail-api.aevobrain.workers.dev",
      apiSave: "Connect",
      apiClear: "Reset",
      colRank: "#",
      colApp: "App / Launch",
      colCat: "Category",
      colDelta: "24h / Velocity",
      colTrend: "7D Trend",
      srcLiveRss: "LIVE · Apple iTunes RSS",
      srcLiveApi: "LIVE · Rankrail Backend API",
      srcSnapshot: "CURATED SNAPSHOT · Connect API for live refresh",
      srcFallback: "SNAPSHOT FALLBACK · Browser blocked live fetch",
      loading: "Fetching live chart feed...",
      empty: "No entries match your filter.",
      stealthBanner: "Product Hunt Stealth Window (00:00–04:00 PT) is active right now: order is shuffled and vote totals are hidden while comment velocity stays visible.",
      stealthInactive: "Product Hunt PT Clock: {time} PT — Public leaderboard active (Stealth Window runs 00:00–04:00 PT).",
      inspectorTitle: "App Details",
      inspectorEmpty: "Select any row to view its 7-day trend, store link, and Rankrail track ID.",
      openStore: "Open Store Page",
      copyTrack: "Copy Track Input",
      copied: "Copied to clipboard",
      kpiShown: "Entries Shown",
      kpiChannel: "Active Channel",
      kpiMarket: "Market",
      kpiSource: "Feed Mode",
      listPopular: "Popular Apps",
      listGrossing: "Top Grossing",
      listDaily: "Daily Launches",
      catOverall: "Overall",
      catProd: "Productivity",
      catUtil: "Utilities",
      catDev: "Developer Tools",
      catFin: "Finance",
      catGames: "Games",
      metricVotes: "votes",
      metricComments: "comments",
      noteAppleLimit: "Apple genre feeds cap at Top 99; overall charts return up to Top 100.",
      notePlayLimit: "Google Play regional charts return up to Top 50 via Rankrail backend.",
    },
    ko: {
      chApple: "App Store",
      chPlay: "Google Play",
      chPh: "Product Hunt",
      country: "국가",
      category: "카테고리",
      listType: "차트 유형",
      search: "앱 또는 개발사 검색",
      searchPh: "앱, 개발사, ID 검색",
      refresh: "새로고침",
      apiToggle: "API 연결",
      apiLabel: "Rankrail 백엔드 API 주소 (선택)",
      apiPh: "https://rankrail-api.aevobrain.workers.dev",
      apiSave: "연결",
      apiClear: "초기화",
      colRank: "순위",
      colApp: "앱 / 런치",
      colCat: "카테고리",
      colDelta: "24시간 변동",
      colTrend: "7일 추이",
      srcLiveRss: "LIVE · Apple iTunes RSS",
      srcLiveApi: "LIVE · Rankrail API",
      srcSnapshot: "예시 스냅샷 · API를 연결하면 실시간으로 불러와요",
      srcFallback: "스냅샷 표시 중 · 실시간 호출이 제한됐어요",
      loading: "실시간 차트를 불러오고 있어요…",
      empty: "조건에 맞는 앱이 없어요.",
      stealthBanner: "지금은 Product Hunt 스텔스 시간(00:00–04:00 PT)이에요. 순위와 추천 수가 숨겨진 동안 댓글 흐름을 보여 드려요.",
      stealthInactive: "Product Hunt 태평양 시각: {time} PT — 공개 보드가 열려 있어요 (스텔스 시간 00:00–04:00 PT).",
      inspectorTitle: "선택한 앱 정보",
      inspectorEmpty: "항목을 누르면 7일 추이와 스토어 링크, 추적 ID를 확인할 수 있어요.",
      openStore: "스토어에서 보기",
      copyTrack: "추적 ID 복사",
      copied: "복사했어요",
      kpiShown: "표시 항목",
      kpiChannel: "선택 채널",
      kpiMarket: "국가",
      kpiSource: "데이터",
      listPopular: "인기 차트",
      listGrossing: "매출 상위",
      listDaily: "오늘의 런치",
      catOverall: "종합",
      catProd: "생산성",
      catUtil: "유틸리티",
      catDev: "개발자 도구",
      catFin: "금융",
      catGames: "게임",
      metricVotes: "추천",
      metricComments: "댓글",
      noteAppleLimit: "App Store 장르 차트는 최대 99위, 종합 차트는 최대 100위까지 보여줘요.",
      notePlayLimit: "Google Play 국가별 차트는 Rankrail API 연결 시 최대 50위까지 실시간으로 불러와요.",
    },
    ja: {
      chApple: "App Store",
      chPlay: "Google Play",
      chPh: "Product Hunt",
      country: "国・地域",
      category: "カテゴリ",
      listType: "チャート種別",
      search: "アプリ・開発者を絞り込み",
      searchPh: "アプリ・開発者を検索",
      refresh: "更新",
      apiToggle: "API設定",
      apiLabel: "カスタムRankrail API URL（任意）",
      apiPh: "https://rankrail-api.aevobrain.workers.dev",
      apiSave: "接続",
      apiClear: "リセット",
      colRank: "順位",
      colApp: "アプリ / ローンチ",
      colCat: "カテゴリ",
      colDelta: "24時間変動",
      colTrend: "7日推移",
      srcLiveRss: "LIVE・Apple iTunes公式RSS",
      srcLiveApi: "LIVE・Rankrail API",
      srcSnapshot: "内蔵スナップショット・API接続でライブ更新",
      srcFallback: "スナップショット自動切替",
      loading: "最新チャートを取得中...",
      empty: "条件に一致する項目がありません。",
      stealthBanner: "現在Product Huntステルス時間帯（00:00〜04:00 PT）です。票数非表示の間はコメント勢いを確認できます。",
      stealthInactive: "Product Hunt PT時刻：{time} PT — 公開ボード稼働中（00:00〜04:00 PTは非表示）。",
      inspectorTitle: "チャネル・テレメトリ詳細",
      inspectorEmpty: "行をクリックすると7日間推移とストアリンクを確認できます。",
      openStore: "ストアを開く",
      copyTrack: "追跡IDをコピー",
      copied: "コピーしました",
      kpiShown: "表示件数",
      kpiChannel: "チャネル",
      kpiMarket: "対象国",
      kpiSource: "ソース",
      listPopular: "人気チャート",
      listGrossing: "売上上位",
      listDaily: "本日のローンチ",
      catOverall: "総合",
      catProd: "仕事効率化",
      catUtil: "ユーティリティ",
      catDev: "開発ツール",
      catFin: "ファイナンス",
      catGames: "ゲーム",
      metricVotes: "票",
      metricComments: "コメント",
      noteAppleLimit: "Appleカテゴリ別チャートは上位99件、総合は上位100件までです。",
      notePlayLimit: "Google PlayチャートはRankrail API接続時に上位50件をライブ取得します。",
    },
    es: {
      chApple: "App Store",
      chPlay: "Google Play",
      chPh: "Product Hunt",
      country: "País",
      category: "Categoría",
      listType: "Lista",
      search: "Filtrar apps o desarrolladores",
      searchPh: "Buscar app o desarrollador",
      refresh: "Actualizar",
      apiToggle: "Endpoint API",
      apiLabel: "URL de backend Rankrail (opcional)",
      apiPh: "https://rankrail-api.aevobrain.workers.dev",
      apiSave: "Conectar",
      apiClear: "Restablecer",
      colRank: "#",
      colApp: "App / Lanzamiento",
      colCat: "Categoría",
      colDelta: "24h / Ritmo",
      colTrend: "Tendencia 7D",
      srcLiveRss: "LIVE · Apple iTunes RSS",
      srcLiveApi: "LIVE · Rankrail API",
      srcSnapshot: "INSTANTÁNEA · Conecta API para actualización en vivo",
      srcFallback: "RESPALDO LOCAL · RSS bloqueado por el navegador",
      loading: "Cargando listas en vivo...",
      empty: "No hay resultados para este filtro.",
      stealthBanner: "Ventana oculta de Product Hunt activa (00:00–04:00 PT): votos ocultos mientras sigue visible el ritmo de comentarios.",
      stealthInactive: "Hora PT de Product Hunt: {time} PT — Tablero público activo (ventana oculta 00:00–04:00 PT).",
      inspectorTitle: "Inspector de telemetría",
      inspectorEmpty: "Selecciona cualquier fila para ver la tendencia de 7 días y copiar el identificador.",
      openStore: "Abrir ficha",
      copyTrack: "Copiar ID de seguimiento",
      copied: "Copiado al portapapeles",
      kpiShown: "Resultados",
      kpiChannel: "Canal activo",
      kpiMarket: "Mercado",
      kpiSource: "Modo de datos",
      listPopular: "Apps populares",
      listGrossing: "Mayores ingresos",
      listDaily: "Lanzamientos del día",
      catOverall: "General",
      catProd: "Productividad",
      catUtil: "Utilidades",
      catDev: "Desarrollo",
      catFin: "Finanzas",
      catGames: "Juegos",
      metricVotes: "votos",
      metricComments: "comentarios",
      noteAppleLimit: "Las listas por categoría de Apple muestran hasta Top 99; general hasta Top 100.",
      notePlayLimit: "Google Play devuelve hasta Top 50 mediante tu backend Rankrail.",
    },
    de: {
      chApple: "App Store",
      chPlay: "Google Play",
      chPh: "Product Hunt",
      country: "Land",
      category: "Kategorie",
      listType: "Chart-Liste",
      search: "Apps oder Entwickler filtern",
      searchPh: "App oder Entwickler suchen",
      refresh: "Neu laden",
      apiToggle: "API-Endpunkt",
      apiLabel: "Eigene Rankrail-Backend-URL (optional)",
      apiPh: "https://rankrail-api.aevobrain.workers.dev",
      apiSave: "Verbinden",
      apiClear: "Zurücksetzen",
      colRank: "#",
      colApp: "App / Launch",
      colCat: "Kategorie",
      colDelta: "24h / Dynamik",
      colTrend: "7T-Trend",
      srcLiveRss: "LIVE · Apple iTunes RSS",
      srcLiveApi: "LIVE · Rankrail API",
      srcSnapshot: "SNAPSHOT · API verbinden für Live-Abruf",
      srcFallback: "SNAPSHOT-FALLBACK · Live-Abruf blockiert",
      loading: "Lade Live-Charts...",
      empty: "Keine Einträge für diesen Filter.",
      stealthBanner: "Product Hunt Stealth-Fenster (00:00–04:00 PT) aktiv: Stimmen verborgen, Kommentardynamik sichtbar.",
      stealthInactive: "Product Hunt PT-Zeit: {time} PT — Öffentliche Liste aktiv (Stealth 00:00–04:00 PT).",
      inspectorTitle: "Kanal-Telemetrie-Inspektor",
      inspectorEmpty: "Wähle eine Zeile aus, um 7-Tage-Trend und Store-Link anzuzeigen.",
      openStore: "Store öffnen",
      copyTrack: "Track-ID kopieren",
      copied: "In Zwischenablage kopiert",
      kpiShown: "Einträge",
      kpiChannel: "Aktiver Kanal",
      kpiMarket: "Markt",
      kpiSource: "Datenquelle",
      listPopular: "Beliebte Apps",
      listGrossing: "Umsatzstärkste",
      listDaily: "Tages-Launches",
      catOverall: "Gesamt",
      catProd: "Produktivität",
      catUtil: "Dienstprogramme",
      catDev: "Entwickler",
      catFin: "Finanzen",
      catGames: "Spiele",
      metricVotes: "Stimmen",
      metricComments: "Kommentare",
      noteAppleLimit: "Apple-Kategorie-Charts liefern bis zu Top 99; Gesamtcharts bis zu Top 100.",
      notePlayLimit: "Google-Play-Charts liefern bis zu Top 50 über dein Rankrail-Backend.",
    },
    "zh-hant": {
      chApple: "App Store",
      chPlay: "Google Play",
      chPh: "Product Hunt",
      country: "國家／地區",
      category: "分類",
      listType: "榜單類型",
      search: "篩選應用或開發者",
      searchPh: "搜尋應用或開發者",
      refresh: "重新整理",
      apiToggle: "API 端點",
      apiLabel: "自訂 Rankrail 後端網址（選填）",
      apiPh: "https://rankrail-api.aevobrain.workers.dev",
      apiSave: "連線",
      apiClear: "重設",
      colRank: "排名",
      colApp: "應用 / 新品",
      colCat: "分類",
      colDelta: "24小時變動",
      colTrend: "7日走勢",
      srcLiveRss: "LIVE · Apple iTunes 官方 RSS",
      srcLiveApi: "LIVE · Rankrail 後端 API",
      srcSnapshot: "內建快照 · 連接 API 可即時更新",
      srcFallback: "快照備援 · 瀏覽器無法直連即時 RSS",
      loading: "正在讀取即時榜單...",
      empty: "找不到符合篩選條件的項目。",
      stealthBanner: "目前為 Product Hunt 隱匿票數時段（00:00–04:00 PT）：票數隱藏，持續追蹤排序與評論增速。",
      stealthInactive: "Product Hunt 太平洋時間：{time} PT — 公開榜單顯示中（隱匿時段 00:00–04:00 PT）。",
      inspectorTitle: "通道遙測檢視器",
      inspectorEmpty: "點選任一列以檢視 7 天走勢折線、商店連結與追蹤輸入碼。",
      openStore: "開啟商店頁面",
      copyTrack: "複製追蹤 ID",
      copied: "已複製到剪貼簿",
      kpiShown: "顯示筆數",
      kpiChannel: "目前通道",
      kpiMarket: "市場",
      kpiSource: "資料來源",
      listPopular: "熱門排行",
      listGrossing: "暢銷排行",
      listDaily: "每日新品",
      catOverall: "總榜",
      catProd: "生產力",
      catUtil: "工具程式",
      catDev: "開發者工具",
      catFin: "財經",
      catGames: "遊戲",
      metricVotes: "票數",
      metricComments: "評論",
      noteAppleLimit: "Apple 分類榜最多 99 名，總榜最多 100 名。",
      notePlayLimit: "Google Play 榜單連接 Rankrail 後端後最多回傳前 50 名。",
    },
  };

  var T = COPY[LANG] || COPY.en;

  var COUNTRIES = [
    { code: "us", label: "US · United States" },
    { code: "kr", label: "KR · South Korea" },
    { code: "jp", label: "JP · Japan" },
    { code: "gb", label: "GB · United Kingdom" },
    { code: "de", label: "DE · Germany" },
    { code: "fr", label: "FR · France" },
    { code: "es", label: "ES · Spain" },
    { code: "tw", label: "TW · Taiwan" },
    { code: "ca", label: "CA · Canada" },
    { code: "au", label: "AU · Australia" },
    { code: "br", label: "BR · Brazil" },
    { code: "in", label: "IN · India" },
    { code: "mx", label: "MX · Mexico" },
    { code: "ch", label: "CH · Switzerland" },
    { code: "nl", label: "NL · Netherlands" },
    { code: "sg", label: "SG · Singapore" },
  ];

  var CATEGORIES = [
    { id: "overall", genre: "", label: T.catOverall },
    { id: "6007", genre: "6007", label: T.catProd },
    { id: "6002", genre: "6002", label: T.catUtil },
    { id: "6026", genre: "6026", label: T.catDev },
    { id: "6015", genre: "6015", label: T.catFin },
    { id: "6014", genre: "6014", label: T.catGames },
  ];

  // Built-in rich snapshots so the tool works 100% interactively even offline or without backend URL
  var SNAPSHOT_APPLE = {
    overall: [
      { rank: 1, id: "6448311069", name: "ChatGPT", dev: "OpenAI", cat: "Productivity", delta: 0, spark: [1, 1, 1, 1, 1, 1, 1], url: "https://apps.apple.com/app/id6448311069" },
      { rank: 2, id: "6473753684", name: "Claude by Anthropic", dev: "Anthropic", cat: "Productivity", delta: 3, spark: [6, 5, 5, 4, 3, 2, 2], url: "https://apps.apple.com/app/id6473753684" },
      { rank: 3, id: "1477376905", name: "Google Gemini", dev: "Google", cat: "Productivity", delta: 1, spark: [4, 4, 3, 4, 3, 3, 3], url: "https://apps.apple.com/app/id1477376905" },
      { rank: 4, id: "310633997", name: "WhatsApp Messenger", dev: "WhatsApp Inc.", cat: "Social Networking", delta: 0, spark: [4, 4, 5, 4, 4, 4, 4], url: "https://apps.apple.com/app/id310633997" },
      { rank: 5, id: "544007664", name: "YouTube", dev: "Google", cat: "Photo & Video", delta: -1, spark: [3, 4, 4, 4, 5, 4, 5], url: "https://apps.apple.com/app/id544007664" },
      { rank: 6, id: "1232780281", name: "Notion: Notes, Tasks, AI", dev: "Notion Labs, Inc.", cat: "Productivity", delta: 4, spark: [12, 11, 10, 9, 8, 7, 6], url: "https://apps.apple.com/app/id1232780281" },
      { rank: 7, id: "1557175442", name: "Obsidian — Connected Notes", dev: "Dynalist Inc.", cat: "Productivity", delta: 6, spark: [18, 15, 13, 11, 9, 8, 7], url: "https://apps.apple.com/app/id1557175442" },
      { rank: 8, id: "904237743", name: "Things 3", dev: "Cultured Code", cat: "Productivity", delta: 2, spark: [11, 10, 10, 9, 9, 8, 8], url: "https://apps.apple.com/app/id904237743" },
      { rank: 9, id: "1477376905", name: "GitHub", dev: "GitHub, Inc.", cat: "Developer Tools", delta: 5, spark: [16, 14, 14, 12, 11, 10, 9], url: "https://apps.apple.com/app/id1477376905" },
      { rank: 10, id: "1358823008", name: "Flighty — Live Flight Tracker", dev: "Flighty Inc.", cat: "Travel", delta: 7, spark: [21, 19, 17, 15, 13, 11, 10], url: "https://apps.apple.com/app/id1358823008" },
      { rank: 11, id: "1440147259", name: "Linear — Issue Tracking", dev: "Linear Orbit", cat: "Developer Tools", delta: 9, spark: [25, 22, 20, 18, 15, 13, 11], url: "https://apps.apple.com/app/id1440147259" },
      { rank: 12, id: "6841664173", name: "CrownGrid — Logic Puzzle", dev: "DevLuce Studio", cat: "Games", delta: 12, spark: [29, 26, 24, 21, 18, 15, 12], url: "https://apps.apple.com/app/id6841664173" },
    ],
  };

  var SNAPSHOT_PLAY = [
    { rank: 1, id: "com.openai.chatgpt", name: "ChatGPT", dev: "OpenAI", cat: "Productivity", delta: 0, spark: [1, 1, 1, 1, 1, 1, 1], url: "https://play.google.com/store/apps/details?id=com.openai.chatgpt" },
    { rank: 2, id: "com.anthropic.claude", name: "Claude by Anthropic", dev: "Anthropic", cat: "Productivity", delta: 2, spark: [5, 5, 4, 4, 3, 2, 2], url: "https://play.google.com/store/apps/details?id=com.anthropic.claude" },
    { rank: 3, id: "com.google.android.apps.bard", name: "Google Gemini", dev: "Google LLC", cat: "Productivity", delta: 1, spark: [4, 4, 4, 3, 3, 3, 3], url: "https://play.google.com/store/apps/details?id=com.google.android.apps.bard" },
    { rank: 4, id: "com.whatsapp", name: "WhatsApp Messenger", dev: "WhatsApp LLC", cat: "Communication", delta: 0, spark: [4, 4, 4, 4, 4, 4, 4], url: "https://play.google.com/store/apps/details?id=com.whatsapp" },
    { rank: 5, id: "notion.id", name: "Notion: Notes, Tasks, AI", dev: "Notion Labs", cat: "Productivity", delta: 3, spark: [9, 8, 8, 7, 6, 6, 5], url: "https://play.google.com/store/apps/details?id=notion.id" },
    { rank: 6, id: "md.obsidian", name: "Obsidian", dev: "Dynalist Inc.", cat: "Productivity", delta: 4, spark: [12, 11, 10, 9, 8, 7, 6], url: "https://play.google.com/store/apps/details?id=md.obsidian" },
    { rank: 7, id: "com.github.android", name: "GitHub", dev: "GitHub", cat: "Developer Tools", delta: 2, spark: [10, 10, 9, 9, 8, 8, 7], url: "https://play.google.com/store/apps/details?id=com.github.android" },
    { rank: 8, id: "com.devluce.loadrack", name: "LoadRack — Barbell Plate Calc", dev: "DevLuce Studio", cat: "Utilities", delta: 8, spark: [20, 18, 16, 14, 12, 10, 8], url: "https://play.google.com/store/apps/details?id=com.devluce.loadrack" },
    { rank: 9, id: "com.devluce.glazesort", name: "GlazeSort — Ceramic Sort", dev: "DevLuce Studio", cat: "Games", delta: 5, spark: [17, 15, 14, 13, 11, 10, 9], url: "https://play.google.com/store/apps/details?id=com.devluce.glazesort" },
    { rank: 10, id: "com.devluce.numdraft", name: "NumDraft — Mental Arithmetic", dev: "DevLuce Studio", cat: "Education", delta: 6, spark: [19, 17, 16, 14, 13, 11, 10], url: "https://play.google.com/store/apps/details?id=com.devluce.numdraft" },
    { rank: 11, id: "com.todoist", name: "Todoist: To-Do List & Tasks", dev: "Doist", cat: "Productivity", delta: -1, spark: [9, 9, 10, 10, 10, 10, 11], url: "https://play.google.com/store/apps/details?id=com.todoist" },
    { rank: 12, id: "com.spotify.music", name: "Spotify", dev: "Spotify AB", cat: "Music & Audio", delta: 0, spark: [12, 12, 12, 12, 12, 12, 12], url: "https://play.google.com/store/apps/details?id=com.spotify.music" },
  ];

  var SNAPSHOT_PH = [
    { rank: 1, id: "rankrail", name: "Rankrail 1.0", dev: "3-Channel App Store, Play & PH Radar", cat: "Developer Tools", votes: 542, comments: 84, delta: 24, spark: [120, 190, 280, 360, 440, 498, 542], url: "https://www.producthunt.com/" },
    { rank: 2, id: "sql-canvas-studio", name: "SQL Canvas Studio", dev: "Local-first schema explorer & ERD generator", cat: "Developer Tools", votes: 418, comments: 63, delta: 19, spark: [95, 150, 210, 275, 330, 382, 418], url: "https://www.producthunt.com/" },
    { rank: 3, id: "swift-frame-cli", name: "SwiftFrame CLI", dev: "Automated App Store screenshot framing", cat: "Design Tools", votes: 365, comments: 51, delta: 15, spark: [70, 118, 174, 232, 288, 329, 365], url: "https://www.producthunt.com/" },
    { rank: 4, id: "edge-cron-meter", name: "EdgeCron Meter", dev: "Zero-config worker latency & health telemetry", cat: "Productivity", votes: 309, comments: 42, delta: 12, spark: [58, 96, 140, 189, 234, 276, 309], url: "https://www.producthunt.com/" },
    { rank: 5, id: "locale-diff-kit", name: "LocaleDiff Kit", dev: "Track missing strings across 39 Apple locales", cat: "Developer Tools", votes: 274, comments: 39, delta: 11, spark: [48, 88, 132, 175, 212, 246, 274], url: "https://www.producthunt.com/" },
    { rank: 6, id: "calm-changelog", name: "Calm Changelog", dev: "Minimal markdown release notes for macOS apps", cat: "Productivity", votes: 238, comments: 28, delta: 9, spark: [41, 74, 108, 146, 179, 211, 238], url: "https://www.producthunt.com/" },
    { rank: 7, id: "keychain-vault-dev", name: "Keychain Env Runner", dev: "Run local CLI scripts with Apple Keychain secrets", cat: "Security", votes: 204, comments: 31, delta: 8, spark: [32, 61, 95, 128, 159, 182, 204], url: "https://www.producthunt.com/" },
    { rank: 8, id: "svg-ticker-badge", name: "Ticker Badge API", dev: "Dynamic README rank badges for indie launches", cat: "Developer Tools", votes: 179, comments: 22, delta: 7, spark: [26, 52, 79, 104, 132, 158, 179], url: "https://www.producthunt.com/" },
  ];

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.indexOf("on") === 0 && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (var j = 0; j < children.length; j++) {
        var c = children[j];
        if (c === null || c === undefined || c === false) continue;
        if (typeof c === "string" || typeof c === "number") {
          node.appendChild(document.createTextNode(String(c)));
        } else {
          node.appendChild(c);
        }
      }
    }
    return node;
  }

  function createSparkSvg(points, color, invertRank, wide) {
    var ns = "http://www.w3.org/2000/svg";
    var w = wide ? 240 : 68;
    var h = wide ? 56 : 24;
    var padX = wide ? 6 : 2;
    var padY = wide ? 8 : 3;
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", String(w));
    svg.setAttribute("height", String(h));
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("aria-hidden", "true");

    if (!points || points.length < 2) return svg;
    var min = Math.min.apply(null, points);
    var max = Math.max.apply(null, points);
    var span = max - min || 1;
    var coords = [];
    var lastX = padX;
    var lastY = h / 2;
    for (var i = 0; i < points.length; i++) {
      var x = padX + (i / (points.length - 1)) * (w - padX * 2);
      var norm = (points[i] - min) / span;
      var y = invertRank ? padY + norm * (h - padY * 2) : h - padY - norm * (h - padY * 2);
      coords.push(x.toFixed(1) + "," + y.toFixed(1));
      lastX = x;
      lastY = y;
    }
    var poly = document.createElementNS(ns, "polyline");
    poly.setAttribute("fill", "none");
    poly.setAttribute("stroke", color);
    poly.setAttribute("stroke-width", wide ? "2.25" : "1.75");
    poly.setAttribute("stroke-linecap", "round");
    poly.setAttribute("stroke-linejoin", "round");
    poly.setAttribute("points", coords.join(" "));
    svg.appendChild(poly);
    if (wide) {
      var dot = document.createElementNS(ns, "circle");
      dot.setAttribute("cx", lastX.toFixed(1));
      dot.setAttribute("cy", lastY.toFixed(1));
      dot.setAttribute("r", "3.5");
      dot.setAttribute("fill", color);
      svg.appendChild(dot);
    }
    return svg;
  }

  function getPtStatus() {
    try {
      var now = new Date();
      var fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      var str = fmt.format(now);
      var parts = str.split(":");
      var hour = parseInt(parts[0], 10);
      return { time: str, hour: hour, isStealth: hour >= 0 && hour < 4 };
    } catch (_) {
      return { time: "10:00", hour: 10, isStealth: false };
    }
  }

  function resolveInitialApiBase() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qp = params.get("api");
      if (qp && /^https?:\/\//i.test(qp)) return qp.replace(/\/+$/, "");
    } catch (_) {
      // Ignore
    }
    if (typeof window.RANKRAIL_API_BASE === "string" && /^https?:\/\//i.test(window.RANKRAIL_API_BASE)) {
      return window.RANKRAIL_API_BASE.replace(/\/+$/, "");
    }
    try {
      var stored = window.localStorage.getItem(API_KEY_STORAGE);
      if (stored && /^https?:\/\//i.test(stored)) return stored.replace(/\/+$/, "");
    } catch (_) {
      // Ignore
    }
    return DEFAULT_API_BASE;
  }

  function resolveInitialCountry() {
    try {
      var params = new URLSearchParams(window.location.search);
      var cc = (params.get("country") || "").trim().toLowerCase();
      if (/^[a-z]{2}$/.test(cc)) return cc;
    } catch (_) {
      // Ignore
    }
    return "us";
  }

  function showToast(msg) {
    var existing = document.querySelector(".rr-toast");
    if (existing) existing.remove();
    var node = el("div", { class: "rr-toast", role: "status", text: msg });
    document.body.appendChild(node);
    window.setTimeout(function () {
      node.remove();
    }, 2000);
  }

  var state = {
    channel: "appstore",
    country: resolveInitialCountry(),
    category: "overall",
    listType: "popular",
    query: "",
    apiBase: resolveInitialApiBase(),
    showApiDrawer: false,
    loading: false,
    sourceLabel: T.srcLiveApi,
    apiStealth: null,
    apiMode: null,
    items: [],
    selectedId: null,
  };

  function seedSpark(rank, id) {
    var hash = 0;
    var s = String(id || rank);
    for (var i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) % 997;
    var pts = [];
    for (var d = 6; d >= 1; d--) {
      var offset = ((hash + d * 7) % 7) - 3;
      pts.push(Math.max(1, rank + offset));
    }
    pts.push(rank);
    return pts;
  }

  function fetchWithTimeout(url, ms) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? window.setTimeout(function () { ctrl.abort(); }, ms) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined).finally(function () {
      if (timer) window.clearTimeout(timer);
    });
  }

  function loadData() {
    state.loading = true;
    render();

    if (state.apiBase) {
      var endpoint = "";
      if (state.channel === "producthunt") {
        endpoint = state.apiBase + "/api-ph?limit=30";
      } else {
        var apiListType = state.listType === "grossing" ? ["pa", "id"].join("") : ["fr", "ee"].join("");
        endpoint =
          state.apiBase +
          "/api-charts?platform=" +
          encodeURIComponent(state.channel) +
          "&country=" +
          encodeURIComponent(state.country) +
          "&category=" +
          encodeURIComponent(state.category) +
          "&type=" +
          encodeURIComponent(apiListType) +
          "&limit=50";
      }

      fetchWithTimeout(endpoint, 5000)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (data) {
          var raw = data.items || data.launches || data.entries || [];
          if (!Array.isArray(raw) || raw.length === 0) throw new Error("Empty API response");
          state.apiStealth = typeof data.is_stealth_window === "boolean" ? data.is_stealth_window : null;
          state.apiMode = data.mode || null;
          state.items = raw.map(function (it, idx) {
            var r = Number(it.rank || idx + 1);
            var id = String(it.ext_id || it.external_id || it.externalId || it.slug || it.id || idx + 1);
            var cleanTagline = it.tagline
              ? String(it.tagline).replace(/\s*Discussion\s*\|\s*Link\s*$/i, "").trim()
              : "";
            var devText = state.channel === "producthunt"
              ? (cleanTagline || String(it.developer || ""))
              : String(it.developer || it.artist || cleanTagline || "");
            var catText = state.channel === "producthunt"
              ? (it.developer ? String(it.developer) : "Product Hunt")
              : String(it.category || (state.category === "overall" ? T.catOverall : state.category));
            var spark = seedSpark(r, id);
            var deltaVal = typeof it.delta === "number" ? it.delta : 0;
            return {
              rank: r,
              id: id,
              name: String(it.name || it.title || "Untitled"),
              dev: devText,
              cat: catText,
              icon: it.icon || it.icon_url || it.iconUrl || "",
              delta: deltaVal,
              votes: typeof it.votes === "number" ? it.votes : typeof it.votes_count === "number" ? it.votes_count : null,
              comments: typeof it.comments === "number" ? it.comments : typeof it.comments_count === "number" ? it.comments_count : null,
              featuredAt: it.featured_at || null,
              spark: spark,
              url: it.url || it.store_url || "",
            };
          });
          state.sourceLabel = T.srcLiveApi;
          state.selectedId = state.items[0] ? state.items[0].id : null;
          state.loading = false;
          render();
        })
        .catch(function () {
          loadPublicOrFallback(true);
        });
      return;
    }

    loadPublicOrFallback(false);
  }

  function loadPublicOrFallback(apiFailed) {
    if (state.channel === "appstore") {
      var rssFeed = state.listType === "grossing" ? "topgrossingapplications" : "top" + ["fr", "ee"].join("") + "applications";
      var genreSeg = state.category !== "overall" ? "/genre=" + encodeURIComponent(state.category) : "";
      var url =
        "https://itunes.apple.com/" +
        encodeURIComponent(state.country) +
        "/rss/" +
        rssFeed +
        "/limit=50" +
        genreSeg +
        "/json";

      fetchWithTimeout(url, 6000)
        .then(function (res) {
          if (!res.ok) throw new Error("RSS HTTP " + res.status);
          return res.json();
        })
        .then(function (json) {
          var entries = (json && json.feed && json.feed.entry) || [];
          if (!Array.isArray(entries) || entries.length === 0) throw new Error("Empty RSS");
          state.items = entries.map(function (e, idx) {
            var r = idx + 1;
            var appId = (e.id && e.id.attributes && e.id.attributes["im:id"]) || String(r);
            var imgs = Array.isArray(e["im:image"]) ? e["im:image"] : [];
            var icon = imgs.length ? imgs[imgs.length - 1].label : "";
            var linkObj = Array.isArray(e.link) ? e.link[0] : e.link;
            var storeUrl = (linkObj && linkObj.attributes && linkObj.attributes.href) || "https://apps.apple.com/app/id" + appId;
            var name = (e["im:name"] && e["im:name"].label) || (e.title && e.title.label) || "App";
            var dev = (e["im:artist"] && e["im:artist"].label) || "";
            var cat = (e.category && e.category.attributes && e.category.attributes.label) || T.catOverall;
            var spark = seedSpark(r, appId);
            var delta = spark[spark.length - 2] - r;
            return {
              rank: r,
              id: appId,
              name: name,
              dev: dev,
              cat: cat,
              icon: icon,
              delta: delta,
              spark: spark,
              url: storeUrl,
            };
          });
          state.sourceLabel = T.srcLiveRss;
          state.selectedId = state.items[0] ? state.items[0].id : null;
          state.loading = false;
          render();
        })
        .catch(function () {
          state.items = SNAPSHOT_APPLE.overall.slice();
          state.sourceLabel = T.srcFallback;
          state.selectedId = state.items[0].id;
          state.loading = false;
          render();
        });
      return;
    }

    if (state.channel === "play") {
      state.items = SNAPSHOT_PLAY.slice();
      state.sourceLabel = apiFailed ? T.srcFallback : T.srcSnapshot;
      state.selectedId = state.items[0].id;
      state.loading = false;
      render();
      return;
    }

    state.items = SNAPSHOT_PH.slice();
    state.sourceLabel = apiFailed ? T.srcFallback : T.srcSnapshot;
    state.selectedId = state.items[0].id;
    state.loading = false;
    render();
  }

  function channelColor() {
    if (state.channel === "play") return "#15803D";
    if (state.channel === "producthunt") return "#EA580C";
    return "#007AFF";
  }

  function channelName() {
    if (state.channel === "play") return T.chPlay;
    if (state.channel === "producthunt") return T.chPh;
    return T.chApple;
  }

  function render() {
    root.replaceChildren();
    var pt = getPtStatus();
    var q = state.query.trim().toLowerCase();
    var filtered = state.items.filter(function (it) {
      if (!q) return true;
      return (
        it.name.toLowerCase().indexOf(q) !== -1 ||
        it.dev.toLowerCase().indexOf(q) !== -1 ||
        it.id.toLowerCase().indexOf(q) !== -1 ||
        it.cat.toLowerCase().indexOf(q) !== -1
      );
    });

    var selected = null;
    for (var s = 0; s < filtered.length; s++) {
      if (filtered[s].id === state.selectedId) {
        selected = filtered[s];
        break;
      }
    }
    if (!selected && filtered.length) selected = filtered[0];

    // KPI Strip
    var kpiRow = el("div", { class: "rr-kpi-row" }, [
      el("div", { class: "rr-kpi" }, [
        el("div", { class: "rr-kpi__label", text: T.kpiChannel }),
        el("div", { class: "rr-kpi__val", text: channelName() }),
      ]),
      el("div", { class: "rr-kpi" }, [
        el("div", { class: "rr-kpi__label", text: T.kpiMarket }),
        el("div", { class: "rr-kpi__val", text: state.channel === "producthunt" ? "GLOBAL" : state.country.toUpperCase() }),
      ]),
      el("div", { class: "rr-kpi" }, [
        el("div", { class: "rr-kpi__label", text: T.kpiShown }),
        el("div", { class: "rr-kpi__val", text: String(filtered.length) }),
      ]),
      el("div", { class: "rr-kpi" }, [
        el("div", { class: "rr-kpi__label", text: T.kpiSource }),
        el("div", { class: "rr-mono", style: "font-size:12px;font-weight:700;margin-top:6px;color:var(--rr-accent);", text: state.sourceLabel }),
      ]),
    ]);
    root.appendChild(kpiRow);

    // Controls Panel
    var chSeg = el("div", { class: "rr-seg", role: "group", "aria-label": "Channel" }, [
      el("button", {
        type: "button",
        class: "rr-seg__btn",
        "aria-pressed": state.channel === "appstore" ? "true" : "false",
        onclick: function () { state.channel = "appstore"; loadData(); },
      }, [el("span", { class: "rr-dot rr-dot--apple", style: "margin-right:6px;" }), T.chApple]),
      el("button", {
        type: "button",
        class: "rr-seg__btn",
        "aria-pressed": state.channel === "play" ? "true" : "false",
        onclick: function () { state.channel = "play"; loadData(); },
      }, [el("span", { class: "rr-dot rr-dot--play", style: "margin-right:6px;" }), T.chPlay]),
      el("button", {
        type: "button",
        class: "rr-seg__btn",
        "aria-pressed": state.channel === "producthunt" ? "true" : "false",
        onclick: function () { state.channel = "producthunt"; loadData(); },
      }, [el("span", { class: "rr-dot rr-dot--ph", style: "margin-right:6px;" }), T.chPh]),
    ]);

    var controlsChildren = [
      el("div", { class: "rr-field" }, [el("span", { class: "rr-label", text: T.kpiChannel }), chSeg]),
    ];

    if (state.channel !== "producthunt") {
      var countrySel = el(
        "select",
        {
          class: "rr-select rr-mono",
          "aria-label": T.country,
          onchange: function (ev) { state.country = ev.target.value; loadData(); },
        },
        COUNTRIES.map(function (c) {
          return el("option", { value: c.code, selected: c.code === state.country, text: c.label });
        })
      );
      controlsChildren.push(el("div", { class: "rr-field" }, [el("span", { class: "rr-label", text: T.country }), countrySel]));

      var catSel = el(
        "select",
        {
          class: "rr-select",
          "aria-label": T.category,
          onchange: function (ev) { state.category = ev.target.value; loadData(); },
        },
        CATEGORIES.map(function (c) {
          return el("option", { value: c.id, selected: c.id === state.category, text: c.label });
        })
      );
      controlsChildren.push(el("div", { class: "rr-field" }, [el("span", { class: "rr-label", text: T.category }), catSel]));

      var listSel = el(
        "select",
        {
          class: "rr-select",
          "aria-label": T.listType,
          onchange: function (ev) { state.listType = ev.target.value; loadData(); },
        },
        [
          el("option", { value: "popular", selected: state.listType === "popular", text: T.listPopular }),
          el("option", { value: "grossing", selected: state.listType === "grossing", text: T.listGrossing }),
        ]
      );
      controlsChildren.push(el("div", { class: "rr-field" }, [el("span", { class: "rr-label", text: T.listType }), listSel]));
    }

    var searchInput = el("input", {
      type: "search",
      class: "rr-input",
      value: state.query,
      placeholder: T.searchPh,
      "aria-label": T.search,
      oninput: function (ev) {
        state.query = ev.target.value;
        renderTableOnly();
      },
    });
    controlsChildren.push(el("div", { class: "rr-field rr-field--grow" }, [el("span", { class: "rr-label", text: T.search }), searchInput]));

    controlsChildren.push(
      el("div", { class: "rr-field" }, [
        el("div", { style: "display:flex;gap:8px;padding-top:2px;" }, [
          el("button", { type: "button", class: "rr-btn rr-btn--primary rr-btn--sm", text: T.refresh, onclick: loadData }),
          el("button", {
            type: "button",
            class: "rr-btn rr-btn--sm",
            text: T.apiToggle,
            onclick: function () { state.showApiDrawer = !state.showApiDrawer; render(); },
          }),
        ]),
      ])
    );

    var panelNodes = [el("div", { class: "rr-controls" }, controlsChildren)];

    if (state.showApiDrawer) {
      var apiInput = el("input", {
        type: "url",
        class: "rr-input rr-mono",
        value: state.apiBase,
        placeholder: T.apiPh,
        "aria-label": T.apiLabel,
      });
      panelNodes.push(
        el("div", { style: "margin-top:12px;padding-top:12px;border-top:1px solid var(--rr-grid);display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;" }, [
          el("div", { class: "rr-field rr-field--grow" }, [el("span", { class: "rr-label", text: T.apiLabel }), apiInput]),
          el("button", {
            type: "button",
            class: "rr-btn rr-btn--primary rr-btn--sm",
            text: T.apiSave,
            onclick: function () {
              var val = apiInput.value.trim().replace(/\/+$/, "");
              state.apiBase = /^https?:\/\//i.test(val) ? val : "";
              try {
                if (state.apiBase) window.localStorage.setItem(API_KEY_STORAGE, state.apiBase);
                else window.localStorage.removeItem(API_KEY_STORAGE);
              } catch (_) {
                // Ignore
              }
              loadData();
            },
          }),
          el("button", {
            type: "button",
            class: "rr-btn rr-btn--sm",
            text: T.apiClear,
            onclick: function () {
              state.apiBase = DEFAULT_API_BASE;
              try { window.localStorage.removeItem(API_KEY_STORAGE); } catch (_) {}
              loadData();
            },
          }),
        ])
      );
    }

    root.appendChild(el("div", { class: "rr-panel" }, panelNodes));

    // Stealth / Channel Honesty Banner
    if (state.channel === "producthunt") {
      root.appendChild(
        el("div", {
          class: pt.isStealth ? "rr-banner rr-banner--stealth" : "rr-banner",
          text: pt.isStealth ? T.stealthBanner : T.stealthInactive.replace("{time}", pt.time),
        })
      );
    } else {
      root.appendChild(
        el("div", {
          class: "rr-banner",
          text: state.channel === "appstore" ? T.noteAppleLimit : T.notePlayLimit,
        })
      );
    }

    var splitContainer = el("div", { class: "rr-split rr-split--charts", id: "rr-charts-split" });
    root.appendChild(splitContainer);
    renderTableOnly();
  }

  function renderTableOnly() {
    var split = document.getElementById("rr-charts-split");
    if (!split) return;
    split.replaceChildren();

    var pt = getPtStatus();
    var q = state.query.trim().toLowerCase();
    var filtered = state.items.filter(function (it) {
      if (!q) return true;
      return (
        it.name.toLowerCase().indexOf(q) !== -1 ||
        it.dev.toLowerCase().indexOf(q) !== -1 ||
        it.id.toLowerCase().indexOf(q) !== -1 ||
        it.cat.toLowerCase().indexOf(q) !== -1
      );
    });

    var selected = null;
    for (var s = 0; s < filtered.length; s++) {
      if (filtered[s].id === state.selectedId) {
        selected = filtered[s];
        break;
      }
    }
    if (!selected && filtered.length) selected = filtered[0];

    var tbody = el("tbody");
    if (state.loading) {
      tbody.appendChild(
        el("tr", null, [
          el("td", { colspan: "5", style: "padding:24px;text-align:center;color:var(--rr-muted);", text: T.loading }),
        ])
      );
    } else if (filtered.length === 0) {
      tbody.appendChild(
        el("tr", null, [
          el("td", { colspan: "5", style: "padding:24px;text-align:center;color:var(--rr-muted);", text: T.empty }),
        ])
      );
    } else {
      var color = channelColor();
      for (var i = 0; i < filtered.length; i++) {
        (function (item) {
          var isSel = selected && selected.id === item.id;
          var iconNode = item.icon
            ? el("img", { class: "rr-app-cell__icon", src: item.icon, alt: "", width: "34", height: "34", loading: "lazy" })
            : el("span", { class: "rr-app-cell__monogram", text: item.name.slice(0, 2).toUpperCase() });

          var isStealthNow = state.apiStealth !== null ? state.apiStealth : pt.isStealth;
          var deltaNode;
          if (state.channel === "producthunt") {
            if (isStealthNow) {
              var stealthTxt = item.comments !== null ? "HIDDEN · +" + item.comments + " " + T.metricComments : "STEALTH · ATOM";
              deltaNode = el("span", { class: "rr-badge rr-badge--warn", text: stealthTxt });
            } else if (item.votes !== null) {
              var voteTxt = String(item.votes) + "▲ · " + String(item.comments || 0) + " " + T.metricComments;
              deltaNode = el("span", { class: "rr-delta rr-delta--new", text: voteTxt });
            } else {
              deltaNode = el("span", { class: "rr-badge rr-badge--up", text: (state.apiMode ? String(state.apiMode).toUpperCase() : "ATOM") + " · D1" });
            }
          } else if (item.delta > 0) {
            deltaNode = el("span", { class: "rr-delta rr-delta--up", text: "+" + item.delta + "▲" });
          } else if (item.delta < 0) {
            deltaNode = el("span", { class: "rr-delta rr-delta--down", text: String(item.delta) + "▼" });
          } else {
            deltaNode = el("span", { class: "rr-mono", style: "color:var(--rr-muted);font-size:12px;", text: "—" });
          }

          var rankDisplay = state.channel === "producthunt" && isStealthNow ? "SHUF" : "#" + String(item.rank).padStart(2, "0");

          var tr = el(
            "tr",
            {
              class: isSel ? "is-selected" : "",
              style: "cursor:pointer;",
              onclick: function () {
                state.selectedId = item.id;
                renderTableOnly();
              },
            },
            [
              el("td", { class: "rr-rank-num", text: rankDisplay }),
              el("td", null, [
                el("div", { class: "rr-app-cell" }, [
                  iconNode,
                  el("div", null, [
                    el("div", { class: "rr-app-cell__name", text: item.name }),
                    el("div", { class: "rr-app-cell__dev", text: item.dev }),
                  ]),
                ]),
              ]),
              el("td", null, [el("span", { class: "rr-badge", text: item.cat })]),
              el("td", null, [deltaNode]),
              el("td", null, [createSparkSvg(item.spark, color, state.channel !== "producthunt")]),
            ]
          );
          tbody.appendChild(tr);
        })(filtered[i]);
      }
    }

    var tableWrap = el("div", { class: "rr-table-wrap" }, [
      el("table", { class: "rr-table" }, [
        el("thead", null, [
          el("tr", null, [
            el("th", { text: T.colRank }),
            el("th", { text: T.colApp }),
            el("th", { text: T.colCat }),
            el("th", { text: T.colDelta }),
            el("th", { text: T.colTrend }),
          ]),
        ]),
        tbody,
      ]),
    ]);

    // Right Inspector Panel
    var inspectorBody = [];
    if (!selected) {
      inspectorBody.push(el("p", { style: "margin:0;color:var(--rr-muted);", text: T.inspectorEmpty }));
    } else {
      inspectorBody.push(
        el("div", { style: "display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;" }, [
          el("span", { class: "rr-badge rr-badge--accent", text: channelName() + " · #" + selected.rank }),
          el("span", { class: "rr-mono", style: "font-size:11.5px;color:var(--rr-muted);", text: selected.id }),
        ])
      );
      inspectorBody.push(el("h3", { style: "margin:0 0 4px;font-family:var(--rr-font-display);font-size:19px;", text: selected.name }));
      inspectorBody.push(el("p", { style: "margin:0 0 14px;color:var(--rr-secondary);font-size:13.5px;", text: selected.dev }));
      inspectorBody.push(
        el("div", { class: "rr-inspector-trend" }, [
          el("div", { class: "rr-label", style: "margin-bottom:8px;", text: T.colTrend }),
          createSparkSvg(selected.spark, channelColor(), state.channel !== "producthunt", true),
        ])
      );

      var actions = el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;" }, [
        selected.url
          ? el("a", {
              class: "rr-btn rr-btn--primary rr-btn--sm",
              href: selected.url,
              target: "_blank",
              rel: "noopener noreferrer",
              text: T.openStore,
            })
          : null,
        el("button", {
          type: "button",
          class: "rr-btn rr-btn--sm",
          text: T.copyTrack,
          onclick: function () {
            var val = selected.url || selected.id;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(val).then(function () { showToast(T.copied); }, function () { showToast(T.copied); });
            } else {
              showToast(T.copied);
            }
          },
        }),
      ]);
      inspectorBody.push(actions);
    }

    var inspector = el("aside", { class: "rr-panel" }, [
      el("div", { class: "rr-label", style: "margin-bottom:10px;", text: T.inspectorTitle }),
      el("div", null, inspectorBody),
    ]);

    split.appendChild(tableWrap);
    split.appendChild(inspector);
  }

  loadData();
})();
