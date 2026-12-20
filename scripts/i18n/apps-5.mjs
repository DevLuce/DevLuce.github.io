import {
  SITE_ORIGIN,
  ALL_IN_LANGUAGE,
  LANG_MAP,
  UI_COMMON,
  escHtml,
  pagePath,
  playStoreUrlWithAttr,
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
 * 12. GLAZESORT (App #13 — Kyoto Celadon & Smoked Walnut 30s Web Demo)
 * ============================================================ */
const GS_DATA = {
  en: {
    appName: "GlazeSort: Ceramic Bead Puzzle",
    webToolName: "GlazeSort 30-Second Daily Ceramic Bead Sort Demo",
    title: "GlazeSort — Large-Print Ceramic Bead Color Sort Puzzle",
    desc: "Play today's 30-second ceramic bead sort puzzle online! Embossed colorblind symbols, 100% solvable fair boards, no timer & zero mid-level ads.",
    ogDesc: "Play today's exact Morning Daily Warmup ceramic bead sort puzzle in your browser—with embossed Okabe-Ito symbols, Safe Branch Rewind, and 9:16 Porcelain Seal PNG export.",
    navDemo: "30s Web Demo",
    themeAria: "Toggle Cool Mist light or Deep Mist dark theme",
    badges: ["Google Play · 6 Languages", "100% Solvable · Zero Timers", "Offline · Local SQLite"],
    h1: "Kiln-Glazed Ceramic Bead Sort — Calm, Clear & 100% Fair.",
    lead: "Play today's Morning Daily Warmup (5 colors) right here in 30 seconds—synced via the exact same mulberry32 seed as the mobile app, with Okabe-Ito colorblind glazes, embossed symbols, zero timers, and 9:16 Porcelain Seal PNG export.",
    courseLabel: "Morning Daily #1 · Warmup (5 Glazes)",
    fairBadge: "100% Solvable ✓",
    symbolsOn: "Symbols ON",
    largeOff: "Large Print",
    movesLabel: "Moves",
    doneLabel: "Sorted",
    tapHintIdle: "Tap any frosted cylinder to lift its top ceramic beads.",
    rewindBtn: "Rewind to Safety",
    undoBtn: "Undo",
    restartBtn: "Restart",
    copyLinkBtn: "Share Today's Seed",
    clearTitle: "Today's Warmup Cleared!",
    downloadSealBtn: "Save 9:16 Porcelain Seal PNG",
    playAgainBtn: "Play Again",
    geoQ: "What is GlazeSort?",
    geoBody: "GlazeSort (com.devluce.glazesort) is an offline ceramic bead color sorting puzzle for iOS and Android designed for eye comfort, colorblind accessibility, and fair play. Instead of neon liquid tubes, GlazeSort arranges kiln-glazed porcelain beads (44–50pt) inside floating 3D glass cylinders on a calm Cool Mist canvas, pairing 10 Okabe-Ito colorblind-safe glazes with crisp 24–28pt embossed symbols and Atkinson Hyperlegible Large Print typography. Every stage across 100 curated levels, endless 101+ boards, and the Morning 3-Stage Daily Course is verified 100% solvable by an A* solver with zero extra slots required, backed by Safe Branch Rewind if you hit a dead end—with zero timers and zero mid-level forced ads.",
    bridgeCopy: "Cleared Today's Warmup? Continue offline with Focus (7 colors), Master (9 colors), 100+ fair stages, Safe Branch Rewind & Deep Mist Dark mode in GlazeSort on Android.",
    clearStoreCta: "Continue on Google Play — 100+ Stages",
    ctaSupport: "Get on Google Play",
    featH2: "Eye Comfort, Embossed Dual-Coding & 100% Verified Fairness",
    feats: [
      ["01 / EYE COMFORT", "Large Ceramic Beads & Embossed Symbols", "Wide frosted glass cylinders (52–68pt) and chunky kiln-glazed porcelain beads (44–50pt) pair 10 Okabe-Ito colorblind-safe glazes with crisp 24–28pt embossed symbols (Leaf, Wave, Blossom, Sun, Crescent, Diamond, Heart, Pine, Droplet, Hexagon) and Atkinson Hyperlegible Large Print."],
      ["02 / 100% SOLVABLE", "Solver-Verified Fair Boards & Safe Rewind", "Every board across 100 curated stages, endless 101+ stages, and daily courses is verified 100% solvable with zero extra slots by a forward A* solver. If a tricky move leads to a dead end, Safe Branch Rewind pinpoints the exact solvable turn to jump back to."],
      ["03 / MORNING ROUTINE", "3-Stage Daily Course & 9:16 Porcelain Seal", "Build a calm 5-minute daily focus habit with Warmup (5 colors), Focus (7 colors), and Master (9 colors). Stamp your Monthly Porcelain Seal Calendar and save or share a crisp 1080×1920 9:16 Porcelain Seal PNG with today's same-seed web link."],
      ["04 / ZERO TIMERS", "Cool Mist Light & Deep Mist Dark", "Play completely offline with zero timers, zero accounts, and local JSON backup—switching effortlessly between clean Cool Mist daylight and relaxing Deep Mist night mode."],
    ],
    honestH2: "Zero Mid-Level Forced Ads · offline",
    honestBody: "GlazeSort is offline with zero accounts and zero paywalls. Active puzzle boards, clear cards, and settings display zero banner ads and zero mid-level interruptions. Supported transparently by G-rated Google AdMob banners isolated to the Daily Calendar and Stage Codex, occasional cool-down breaks after multiple cleared stages, and optional voluntary helpers (Temporary Porcelain Dish +1 slot, Unlimited Undo, Best-Move Hint, and 7-day past Daily archive—with offline fallback).",
    footerTag: "Large-Print Ceramic Bead Sort · Embossed Symbols · 100% Solvable · offline.",
  },
  ko: {
    appName: "GlazeSort — 도자기 구슬 색깔 정렬",
    webToolName: "GlazeSort 30초 데일리 도자기 구슬 색깔 정렬 웹 데모",
    title: "GlazeSort — 큰글씨 도자기 구슬 색깔 정렬 퍼즐",
    desc: "양각 문양과 48pt 도자기 구슬로 색약·노안도 편안한 100% 해답 보장 색깔 정렬 퍼즐! 브라우저에서 오늘의 1판 30초 체험 후 오프라인 앱으로 즐기세요.",
    ogDesc: "앱과 100% 동일한 mulberry32 시드로 오늘의 아침 온열 5색 보드를 30초 체험하고 9:16 도자기 인장 PNG를 저장하세요.",
    navDemo: "30초 웹 데모",
    themeAria: "쿨 미스트 라이트 / 딥 미스트 다크 테마 전환",
    badges: ["Google Play 출시 · 6개 언어", "100% 해답 보장 · 무타이머", "오프라인 · 판 중간 광고 0회"],
    h1: "도자기 유약 구슬 색깔 정렬 — 눈이 편한 100% 공정 퍼즐.",
    lead: "앱의 아침 데일리 1번 코스(온열 5색)와 100% 동일한 mulberry32 시드로 지금 30초 만에 웹 체험해 보세요. 색각 안전 Okabe-Ito 유약과 양각 문양, 막힘 시 안전 분기 복귀, 9:16 도자기 인장 PNG 저장까지 로그인 없이 즐길 수 있습니다.",
    courseLabel: "아침 데일리 1코스 · 온열 (5색)",
    fairBadge: "100% 해답 보장 ✓",
    symbolsOn: "양각 문양 ON",
    largeOff: "큰 글씨",
    movesLabel: "이동",
    doneLabel: "완성",
    tapHintIdle: "도자기 구슬이 담긴 실린더를 탭해 맨 위 구슬을 들어 올리세요.",
    rewindBtn: "안전 분기 복귀",
    undoBtn: "되돌리기",
    restartBtn: "다시하기",
    copyLinkBtn: "오늘 보드 공유",
    clearTitle: "오늘의 온열 1코스 클리어!",
    downloadSealBtn: "9:16 도자기 인장 PNG 저장",
    playAgainBtn: "다시 풀기",
    geoQ: "GlazeSort란 무엇인가요?",
    geoBody: "GlazeSort(com.devluce.glazesort)는 40–50대 노안과 색각 접근성을 최우선으로 설계한 오프라인 도자기 유약 구슬 색깔 정렬 퍼즐(iOS·Android)입니다. 무프레임 쿨 미스트 입체 유리 튜브 안에 44~50pt 도자기 유약 구슬을 배치하고, Okabe-Ito 색각 안전 10색 중앙에 24~28pt 양각 문양과 Atkinson Hyperlegible 큰 글씨를 기본 적용해 누구나 한눈에 구별할 수 있습니다. 정규 100스테이지와 무한 공방, 아침 3판 데일리 코스 전 판이 정방향 A* 솔버로 추가 슬롯 0개 100% 해답이 검증되었으며, 막힘 시 안전 분기 복귀와 무타이머·판 중간 강제 광고 0회 원칙을 지킵니다.",
    bridgeCopy: "오늘의 온열 1판 클리어! 집중(7색)·명품(9색) 데일리 코스, 정규 100스테이지, 막힘 시 안전 분기 복귀와 야간 다크 모드까지 GlazeSort 앱에서 오프라인으로 이어서 즐기세요.",
    clearStoreCta: "Google Play에서 100+ 스테이지 이어하기",
    ctaSupport: "Google Play에서 받기",
    featH2: "노안·색각 듀얼코딩 · 100% 해답 보장 · 아침 3판 집중 루틴",
    feats: [
      ["01 / 눈 편안한 큰글씨 UI", "48pt 도자기 구슬 & 고대비 양각 문양", "52~68pt 넓은 서리 유리 실린더와 44~50pt 도자기 구슬, 색각 안전 Okabe-Ito 10색 중앙의 24~28pt 양각 문양(나뭇잎·물결·매화·태양·초승달 등)과 Atkinson Hyperlegible 큰 글씨로 오터치와 색 혼동을 원천 차단했습니다."],
      ["02 / 100% 공정 보드", "A* 솔버 사전 검증 & 안전 분기 복귀", "정규 100스테이지, 무한 공방 101+, 데일리 코스 전 판이 추가 슬롯 없이 100% 풀리는지 사전 검증됩니다. 실수로 막히더라도 몇 수 전 안전한 분기로 즉시 되돌리는 안전 분기 복귀를 제공합니다."],
      ["03 / 하루 5분 집중 습관", "아침 3판 데일리 코스 & 9:16 도자기 인장", "매일 아침 온열(5색)·집중(7색)·명품(9색) 3판 코스로 차분한 두뇌 회전 루틴을 만들고, 월간 청자 인장 캘린더와 1080×1920 9:16 도자기 인장 카드를 가족·지인과 나누세요."],
      ["04 / 무타이머·오프라인", "쿨 미스트 라이트 & 야간 딥 미스트 다크", "타이머·계정 없이 100% 오프라인으로 동작하며 로컬 JSON 백업, 눈부심 없는 쿨 미스트 라이트 모드와 눈이 편안한 야간 딥 미스트 다크 모드를 지원합니다."],
    ],
    honestH2: "판 중간 강제 광고 0회 · 오프라인",
    honestBody: "GlazeSort는 회원가입 없이 오프라인으로 즐기는 퍼즐 앱입니다. 플레이 중인 활성 보드와 설정·클리어 화면에는 배너나 팝업 광고가 일절 노출되지 않으며, 데일리 캘린더·도감 하단 격리 배너, 2~3판 완료 후 가벼운 쿨다운 전환, 선택형 도우미(+임시 도자기 접시 1칸·무제한 되돌리기·최선 1수 힌트·지난 7일 소급, 오프라인 폴백)로만 투명하게 운영됩니다.",
    footerTag: "큰글씨 도자기 구슬 색깔 정렬 · 양각 문양 듀얼코딩 · 100% 해답 보장 · 오프라인.",
  },
  ja: {
    appName: "GlazeSort — 陶器ビーズ色分けパズル",
    webToolName: "GlazeSort 30秒デイリー陶器ビーズ色分けWebデモ",
    title: "GlazeSort — 陶器ビーズ色分けパズル | DevLuce Studio",
    desc: "大きな陶器ビーズと浮き彫り模様で老眼・色覚に優しい100%必ず解ける色分けパズル。今日の1問をブラウザで30秒体験！時間制限なし・プレイ中広告ゼロ。",
    ogDesc: "アプリと完全同一のmulberry32シードで今日の朝ウォームアップ5色盤面を30秒体験。9:16陶器スタンプPNG保存対応。",
    navDemo: "30秒Webデモ",
    themeAria: "クールミストライト／ディープミストダーク切替",
    badges: ["Google Play 公開中 · 6言語対応", "100% 解ける検証済・時間制限なし", "オフライン・プレイ中広告ゼロ"],
    h1: "窯焼き陶器ビーズ色分け — 目に優しい100%公平パズル。",
    lead: "アプリの朝のデイリー1問目（ウォームアップ5色）と100%同じmulberry32シードを今すぐ30秒体験。色覚配慮Okabe-Ito釉薬と浮き彫り模様、安全分岐リワインド、9:16陶器スタンプPNG保存まで登録不要です。",
    courseLabel: "朝のデイリー1問目・ウォームアップ（5色）",
    fairBadge: "100% 解ける検証済 ✓",
    symbolsOn: "浮き彫り模様 ON",
    largeOff: "大きな文字",
    movesLabel: "手数",
    doneLabel: "完成",
    tapHintIdle: "すりガラス円筒をタップして一番上の陶器ビーズを持ち上げます。",
    rewindBtn: "安全分岐へ戻す",
    undoBtn: "戻す",
    restartBtn: "やり直す",
    copyLinkBtn: "同じ盤面を共有",
    clearTitle: "今日のウォームアップ達成！",
    downloadSealBtn: "9:16 陶器スタンプPNG保存",
    playAgainBtn: "もう一度遊ぶ",
    geoQ: "GlazeSort とは？",
    geoBody: "GlazeSort（com.devluce.glazesort）は、老眼や色覚の見やすさと公平性を最優先に設計したオフラインの陶器ビーズ色分けパズル（iOS・Android）です。立体ガラス管とクールミスト盤面に44〜50ptの大きな釉薬ビーズを並べ、色覚安全10色の中央に24〜28ptの浮き彫り模様とAtkinson Hyperlegible書体を標準搭載。全100ステージ、無限工房101+、朝の3問デイリーコースのすべてをA*ソルバーで追加枠なし100%解ける検証済みとし、手詰まり時の安全分岐リワインド・時間制限なし・プレイ中強制広告ゼロを徹底しています。",
    bridgeCopy: "今日の1問クリア！集中（7色）・名品（9色）の朝デイリー、厳選100ステージ、安全分岐リワインドとディープミストダークモードをGlazeSortアプリで続きから楽しめます。",
    clearStoreCta: "Google Playで100+ステージを続ける",
    ctaSupport: "Google Playで入手",
    featH2: "老眼・色覚デュアルコーディング・100%解ける検証・朝の脳トレ習慣",
    feats: [
      ["01 / 目に優しい工房UI", "大きな陶器ビーズ＆浮き彫り模様", "幅52〜68ptの広い円筒と直径44〜50ptの陶器ビーズに、色覚安全10色＋24〜28ptの浮き彫り模様（葉・波・梅・太陽・三日月など）と大きな文字を組み合わせて見やすさを追求しました。"],
      ["02 / 100% 必ず解ける", "A*ソルバー事前検証＆安全分岐戻し", "全100ステージ・無限工房101+・毎日デイリーの全盤面を追加スロット0個で必ず解けるよう検証済み。手詰まり時も安全な分岐点へワンタップで戻せます。"],
      ["03 / 毎日5分の集中習慣", "朝の3問デイリー＆9:16陶器スタンプ", "ウォームアップ（5色）・集中（7色）・名品（9色）の3問コースで穏やかな集中習慣を作り、月間スタンプ帳や1080×1920の9:16完走カードを共有できます。"],
      ["04 / 時間制限なし", "クールミストライト＆夜間ダークモード", "カウントダウンもログインもなく完全オフライン動作。ローカルJSONバックアップに加え、眩しくないクールミストライトと夜に優しいディープミストダークモードに対応します。"],
    ],
    honestH2: "プレイ中強制広告ゼロ・オフライン",
    honestBody: "GlazeSortはアカウント不要・支払い壁ゼロのオフラインアプリです。プレイ盤面・クリア画面・設定画面にバナーや割り込み広告は表示されず、カレンダー・図鑑下部の独立バナー、数ステージクリア後の控えめな切替広告、任意の補助機能（一時陶器皿+1枠・無制限アンドゥ・最善1手ヒント・過去7日デイリー解放／オフラインフォールバック）のみで透明に運営しています。",
    footerTag: "大きな文字の陶器ビーズ色分けパズル・浮き彫り模様・100%解ける・オフライン。",
  },
  es: {
    appName: "GlazeSort: Ordenar Bolas Color",
    webToolName: "GlazeSort Demo Web de 30 Segundos de Cuentas de Cerámica",
    title: "GlazeSort — Puzzle Cuentas de Cerámica Letra Grande",
    desc: "Prueba en 30s el puzzle de cuentas de cerámica con símbolos en relieve, 100 % resoluble, sin reloj y cero anuncios a mitad de partida.",
    ogDesc: "Juega hoy el calentamiento diario de 5 tonos con la misma semilla mulberry32 de la app, símbolos Okabe-Ito en relieve y sello PNG 9:16.",
    navDemo: "Demo Web 30 s",
    themeAria: "Cambiar entre tema claro Cool Mist y tema oscuro Deep Mist",
    badges: ["Google Play · 6 Idiomas", "100 % Resoluble · Sin Reloj", "Offline · Cero Anuncios en Partida"],
    h1: "Ordena Cuentas de Cerámica — Claro, Tranquilo y 100 % Justo.",
    lead: "Juega en 30 segundos el Calentamiento Matutino de hoy (5 tonos) con exactamente la misma semilla mulberry32 de la app móvil: esmaltes Okabe-Ito, símbolos en relieve, sin reloj y sello cerámico 9:16 en PNG.",
    courseLabel: "Reto Matutino #1 · Calentamiento (5 Tonos)",
    fairBadge: "100 % Resoluble ✓",
    symbolsOn: "Símbolos ON",
    largeOff: "Letra Grande",
    movesLabel: "Mov.",
    doneLabel: "Listos",
    tapHintIdle: "Toca un cilindro para levantar sus cuentas superiores de cerámica.",
    rewindBtn: "Volver a Punto Seguro",
    undoBtn: "Deshacer",
    restartBtn: "Reiniciar",
    copyLinkBtn: "Compartir Semilla",
    clearTitle: "¡Calentamiento de Hoy Superado!",
    downloadSealBtn: "Guardar Sello 9:16 PNG",
    playAgainBtn: "Jugar Otra Vez",
    geoQ: "¿Qué es GlazeSort?",
    geoBody: "GlazeSort (com.devluce.glazesort) es un puzzle offline y sin conexión de cuentas de cerámica esmaltada para iOS y Android diseñado para la comodidad visual, la accesibilidad para daltonismo y el juego justo. Sus cilindros amplios de vidrio esmerilado (52–68pt) sobre un lienzo sereno Cool Mist alojan cuentas grandes (44–50pt) en 10 tonos seguros Okabe-Ito con símbolos en relieve de 24–28pt y tipografía Atkinson Hyperlegible. Los 100 niveles, el modo infinito 101+ y el Circuito Matutino de 3 niveles están verificados al 100 % como resolubles con solucionador A* sin huecos extra, con Retroceso Seguro, sin reloj y cero anuncios a mitad de partida.",
    bridgeCopy: "¿Completaste el calentamiento de hoy? Sigue sin conexión con Enfoque (7 tonos), Maestro (9 tonos), más de 100 niveles justos, Retroceso Seguro y modo oscuro Deep Mist en GlazeSort.",
    clearStoreCta: "Seguir en Google Play — 100+ niveles",
    ctaSupport: "Obtener en Google Play",
    featH2: "Comodidad Visual, Doble Codificación y 100 % Resoluble",
    feats: [
      ["01 / COMODIDAD VISUAL", "Cuentas Grandes y Símbolos en Relieve", "Cilindros amplios (52–68pt) y cuentas de porcelana (44–50pt) combinan 10 esmaltes seguros Okabe-Ito con 10 símbolos nítidos en relieve (Hoja, Ola, Flor, Sol, Luna y más) más modo Letra Grande Atkinson Hyperlegible."],
      ["02 / 100 % RESOLUBLE", "Tableros Verificados A* y Retroceso Seguro", "Todos los tableros se comprueban antes de publicarse para garantizar solución al 100 % sin huecos extra. Si entras en un bloqueo, Retroceso Seguro te lleva de vuelta al último turno resoluble."],
      ["03 / HÁBITO DIARIO", "Circuito Matutino de 3 Niveles y Sello 9:16", "Cultiva 5 minutos diarios de enfoque con Calentamiento (5 tonos), Enfoque (7 tonos) y Maestro (9 tonos), estampa tu calendario mensual y comparte un sello PNG 1080×1920 con el enlace del mismo día."],
      ["04 / SIN RELOJ", "Tema Claro Cool Mist y Oscuro Deep Mist", "Funciona 100 % sin conexión, sin cuentas y con respaldo local JSON—eligiendo entre el modo claro sin reflejos y el modo oscuro nocturno."],
    ],
    honestH2: "Cero Anuncios a Mitad de Partida · offline",
    honestBody: "GlazeSort es offline sin cuentas ni muros de pago. El tablero activo, la tarjeta de victoria y los ajustes no muestran banners ni cortes durante el nivel. Se sostiene con banners aislados en calendario y catálogo, pausas suaves tras varios niveles y ayudas voluntarias (+Plato cerámico temporal, Deshacer ilimitado, Pista de mejor jugada y archivo de 7 días, con respaldo sin conexión).",
    footerTag: "Cuentas de Cerámica Letra Grande · Símbolos en Relieve · 100 % Resoluble · offline.",
  },
  de: {
    appName: "GlazeSort: Perlen Farbsortier",
    webToolName: "GlazeSort 30-Sekunden Keramik-Perlen Web-Demo",
    title: "GlazeSort — Farben sortieren | DevLuce Studio",
    desc: "Spiele das heutige Keramik-Perlen-Rätsel in 30 Sekunden im Browser! Große Relief-Symbole, 100 % lösbar, ohne Timer & null Werbung im Level.",
    ogDesc: "Spiele das heutige Morgen-Aufwärmen (5 Farben) mit demselben mulberry32-Seed wie in der App, Okabe-Ito-Relief-Symbolen und 9:16-Porzellanstempel-PNG.",
    navDemo: "30-Sek.-Demo",
    themeAria: "Helles Cool-Mist- oder dunkles Deep-Mist-Design umschalten",
    badges: ["Google Play · 6 Sprachen", "100 % Lösbar · Ohne Zeitdruck", "Offline · Null Werbung im Level"],
    h1: "Keramik-Perlen Farbsortieren — Klar, Ruhig & 100 % Fair.",
    lead: "Spiele das heutige Morgen-Aufwärmen (5 Farben) in 30 Sekunden direkt hier – mit exakt demselben mulberry32-Seed wie in der App, Okabe-Ito-Farben, Relief-Symbolen, ohne Timer und 9:16-Porzellanstempel-PNG.",
    courseLabel: "Morgen-Kurs #1 · Aufwärmen (5 Farben)",
    fairBadge: "100 % Lösbar ✓",
    symbolsOn: "Symbole AN",
    largeOff: "Großschrift",
    movesLabel: "Züge",
    doneLabel: "Fertig",
    tapHintIdle: "Tippe auf einen Glaszylinder, um die obersten Keramik-Perlen anzuheben.",
    rewindBtn: "Sicherer Rücksprung",
    undoBtn: "Rückgängig",
    restartBtn: "Neustart",
    copyLinkBtn: "Tages-Link teilen",
    clearTitle: "Heutiges Aufwärmen gelöst!",
    downloadSealBtn: "9:16-Porzellanstempel PNG",
    playAgainBtn: "Nochmal spielen",
    geoQ: "Was ist GlazeSort?",
    geoBody: "GlazeSort (com.devluce.glazesort) ist ein Offline-Keramik-Perlen-Farbsortierspiel für iOS und Android mit Fokus auf Augenfreundlichkeit, Barrierefreiheit und faires Rätseln. Breite Mattglas-Zylinder (52–68pt) auf einer ruhigen Cool-Mist-Fläche halten große glasierte Porzellan-Perlen (44–50pt) in 10 farbfehlsichtfreundlichen Okabe-Ito-Glasuren mit 24–28pt-Relief-Symbolen und Atkinson-Hyperlegible-Großschrift. Alle 100 Level, Endlos-Bretter 101+ und der 3-stufige Morgen-Kurs sind per A*-Solver ohne Zusatzplatz 100 % lösbar geprüft – mit Sicherem Rücksprung, ohne Timer und null Werbung mitten im Level.",
    bridgeCopy: "Heutiges Aufwärmen gelöst? Spiele offline weiter mit Fokus (7 Farben), Meister (9 Farben), 100+ fairen Leveln, Sicherem Rücksprung & Deep-Mist-Dunkelmodus in GlazeSort.",
    clearStoreCta: "Bei Google Play weiter — 100+ Level",
    ctaSupport: "Bei Google Play holen",
    featH2: "Große Relief-Symbole, 100 % Lösbar & Ruhiger Morgen-Kurs",
    feats: [
      ["01 / AUGENFREUNDLICH", "Große Keramik-Perlen & Relief-Symbole", "Breite Mattglas-Zylinder (52–68pt) und große Porzellan-Perlen (44–50pt) verbinden 10 Okabe-Ito-Glasuren mit 10 deutlichen Relief-Symbolen (Blatt, Welle, Blüte, Sonne, Sichel usw.) und Atkinson-Hyperlegible-Schrift."],
      ["02 / 100 % LÖSBAR", "A*-Geprüfte Boards & Sicherer Rücksprung", "Jedes Level wird vorab ohne Extraschale auf 100 % Lösbarkeit geprüft. Geräts du in eine Sackgasse, springt der Sichere Rücksprung exakt zum letzten lösbaren Zug zurück."],
      ["03 / TAGESROUTINE", "3-Stufen Morgen-Kurs & 9:16-Stempel", "Genieße 5 ruhige Minuten Gehirnjogging mit Aufwärmen (5 Farben), Fokus (7 Farben) und Meister (9 Farben), sammle Monatsstempel und teile deine 1080×1920-Stempelkarte samt Tages-Link."],
      ["04 / OHNE ZEITDRUCK", "Cool-Mist-Hellmodus & Deep-Mist-Dunkelmodus", "Komplett offline ohne Anmeldung, ohne Timer und mit lokalem JSON-Backup – entspannt spielbar bei Tageslicht wie abends."],
    ],
    honestH2: "Null Werbung Mitten im Level · offline",
    honestBody: "GlazeSort funktioniert komplett offline ohne Konto und ohne Bezahlschranken. Spielfeld, Siegeskarte und Einstellungen bleiben komplett frei von Bannern und Unterbrechungen; finanziert wird die App transparent über isolierte Banner im Kalender/Katalog, ruhige Pausen nach mehreren Leveln sowie freiwillige Helfer (+Temporäre Porzellanschale, Unbegrenztes Rückgängig, Beste-Zug-Tipp, 7-Tage-Archiv – mit Offline-Fallback).",
    footerTag: "Großschrift Keramik-Perlen Sortierspiel · Relief-Symbole · 100 % Lösbar · offline.",
  },
  "zh-hant": {
    appName: "GlazeSort — 陶瓷珠顏色分類益智拼圖",
    webToolName: "GlazeSort 30 秒線上每日陶瓷珠顏色分類試玩",
    title: "GlazeSort — 大字體陶瓷珠顏色分類益智拼圖",
    desc: "大顆窯燒陶瓷珠搭配立體浮雕紋樣，老花與色覺友善且 100% 必有解！立即在瀏覽器 30 秒試玩今日暖身關，不限時且中途零強制廣告。",
    ogDesc: "與手機 App 採用完全相同的 mulberry32 種子，免登入 30 秒體驗今日晨間暖身 5 色關卡，過關可儲存 9:16 青瓷印章 PNG。",
    navDemo: "30 秒試玩",
    themeAria: "切換清霧淺色或深霧暗色主題",
    badges: ["Google Play 已上架 · 6 國語言", "100% 必有解・不限時", "離線・中途零強制廣告"],
    h1: "窯燒陶瓷珠顏色分類 — 護眼清晰、100% 必有解。",
    lead: "免登入立即試玩今日晨間每日第 1 關（暖身 5 色）——與行動 App 採用完全相同的 mulberry32 種子，內建 Okabe-Ito 色覺安全釉色、立體浮雕紋樣、安全分歧回溯與 9:16 青瓷印章 PNG 儲存。",
    courseLabel: "晨間每日第 1 關・暖身（5 色）",
    fairBadge: "100% 必有解 ✓",
    symbolsOn: "浮雕紋樣 開",
    largeOff: "特大字體",
    movesLabel: "步數",
    doneLabel: "完成",
    tapHintIdle: "輕點霧面玻璃瓶，即可提起最上方的陶瓷珠。",
    rewindBtn: "回溯安全節點",
    undoBtn: "復原",
    restartBtn: "重來",
    copyLinkBtn: "分享今日盤面",
    clearTitle: "今日暖身關完成！",
    downloadSealBtn: "儲存 9:16 青瓷印章 PNG",
    playAgainBtn: "再玩一次",
    geoQ: "什麼是 GlazeSort？",
    geoBody: "GlazeSort（com.devluce.glazesort）是一款專為老花與色覺友善打造、離線的窯燒陶瓷珠顏色分類益智 App（iOS 與 Android）。無框清霧立體玻璃瓶（52–68pt）搭配 44–50pt 大顆陶瓷珠，結合 10 種 Okabe-Ito 色覺安全釉色、24–28pt 立體浮雕紋樣與 Atkinson Hyperlegible 特大字體。全數 100 道精選關卡、101+ 無限工房與晨間 3 關每日課程皆經 A* 演算法驗證免額外空位 100% 必有解，並內建安全分歧回溯、完全不限時與關卡中途零強制廣告。",
    bridgeCopy: "完成今日暖身關了嗎？前往 GlazeSort 離線暢玩專注（7 色）、名品（9 色）每日課程、100+ 公平關卡、安全分歧回溯與深霧暗色模式。",
    clearStoreCta: "前往 Google Play 續玩 100+ 關卡",
    ctaSupport: "前往 Google Play 下載",
    featH2: "護眼浮雕雙重編碼・100% 必有解驗證・晨間 5 分鐘專注習慣",
    feats: [
      ["01 / 護眼工藝介面", "大顆窯燒陶瓷珠＆立體浮雕紋樣", "加寬玻璃瓶（52–68pt）與大顆陶瓷珠（44–50pt），將 10 種 Okabe-Ito 色覺安全釉色與 10 款清晰浮雕紋樣（樹葉、波浪、梅花、太陽、新月等）及特大字體結合，單手輕點不誤觸。"],
      ["02 / 100% 必有解", "A* 演算法預驗證＆安全分歧回溯", "所有關卡出題前皆驗證免加空位 100% 可解，絕無逼課死局；若走入死胡同，安全分歧回溯可自動定位並一鍵回到最後有解步驟。"],
      ["03 / 每日健腦益智", "晨間 3 關課程＆9:16 青瓷印章卡", "每天早晨透過暖身（5 色）、專注（7 色）、名品（9 色）建立 5 分鐘專注節奏，蓋滿月曆印章並與親友分享 1080×1920 青瓷印章 PNG 與今日同款盤面連結。"],
      ["04 / 不限時離線", "清霧淺色＆深霧暗色模式", "免帳號 100% 離線運作且提供本機 JSON 備份，白天使用無眩光清霧淺色、夜間切換護眼深霧暗色模式，零倒數壓力。"],
    ],
    honestH2: "關卡中途零強制廣告・離線",
    honestBody: "GlazeSort 全程免登入、零付費牆且支援離線遊玩。遊戲桌面、過關印章卡與設定頁絕不出現橫幅或途中彈窗廣告；僅透過每日月曆與圖鑑底部的獨立安全區橫幅、多關過關後的溫和冷卻過場，以及自願選擇的輔助道具（臨時瓷盤 +1 格、無限復原、最佳一步提示、過去 7 日補完；離線時提供替代方案）透明營運。",
    footerTag: "大字體陶瓷珠顏色分類・立體浮雕紋樣・100% 必有解・離線。",
  },
};

const GS_PLAY_BASE = "https://play.google.com/store/apps/details?id=com.devluce.glazesort";
const PLAY_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.1l-.1.1zm12.6 12.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1zm-12.5 7 9.9-5.6-3.2-3.2-6.7 8.8zm0-19.6 6.7 8.8 3.2-3.2-9.9-5.6z"/></svg>`;

export function renderGlazeSort(langKey) {
  const D = GS_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("glazesort", langKey);
  const appPath = pagePath("glazesort", langKey);
  const privHref = privacyPath("glazesort", langKey);
  const suppHref = supportPath("glazesort", langKey);
  const clearPlayHref = playStoreUrlWithAttr(GS_PLAY_BASE, "glazesort", "tool_clear");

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
          url: `${SITE_ORIGIN}/assets/icons/glazesort.png`,
          width: 512,
          height: 512,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "devluce.studio@gmail.com",
          availableLanguage: ALL_IN_LANGUAGE,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/glazesort/#app`,
        name: D.appName,
        operatingSystem: "iOS, Android",
        applicationCategory: "GameApplication",
        genre: "Puzzle",
        url: canonUrl,
        installUrl: GS_PLAY_BASE,
        downloadUrl: GS_PLAY_BASE,
        sameAs: [GS_PLAY_BASE],
        image: `${SITE_ORIGIN}/assets/icons/glazesort.png`,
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
        "@id": `${SITE_ORIGIN}/glazesort/#webdemo`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "GameApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "100% client-side HTML5/SVG 30-second daily ceramic bead sorting puzzle synced via mulberry32 seed",
          "5-color Warmup board matching the mobile app Morning Daily Stage 1",
          "Embossed Okabe-Ito colorblind dual-coding symbols, Large Print mode, and Cool Mist Light / Deep Mist Dark themes",
          "6-language 1080x1920 9:16 Porcelain Seal PNG export with zero uploads and zero login",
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
  <meta name="theme-color" content="#F2EFE9" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("glazesort")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/glazesort-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/glazesort-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/glazesort.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/glazesort.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/glazesort/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/glazesort-192.png" alt="GlazeSort icon" width="192" height="192" fetchpriority="high" />
        <span>GlazeSort</span>
      </a>
      <nav class="nav-links" aria-label="GlazeSort navigation">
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
    <section class="hero">
      <div class="container">
        <div class="hero__badges">
          <span class="badge badge--celadon">${escHtml(D.badges[0])}</span>
          <span class="badge badge--brass">${escHtml(D.badges[1])}</span>
          <span class="badge badge--walnut">${escHtml(D.badges[2])}</span>
        </div>
        <h1>${escHtml(D.h1)}</h1>
        <p class="lead">${escHtml(D.lead)}</p>
      </div>
    </section>

    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="glazesort-demo" class="studio-shell" data-lang="${langKey}">
          <div class="studio-topbar">
            <div class="studio-course">
              <span class="studio-course__title">${escHtml(D.courseLabel)}</span>
              <span class="date-pill tabular" data-role="date-badge">2026-12-06</span>
              <span class="fair-pill">${escHtml(D.fairBadge)}</span>
            </div>
            <div class="studio-toggles">
              <button type="button" class="toggle-chip is-active" data-role="symbols-btn" aria-pressed="true">${escHtml(D.symbolsOn)}</button>
              <button type="button" class="toggle-chip" data-role="large-btn" aria-pressed="false">${escHtml(D.largeOff)}</button>
            </div>
          </div>

          <div class="meta-strip">
            <div class="stat-group">
              <div class="stat-chip">
                <span class="stat-chip__label">${escHtml(D.movesLabel)}</span>
                <span class="stat-chip__val tabular" data-role="moves-count">0</span>
              </div>
              <div class="stat-chip">
                <span class="stat-chip__label">${escHtml(D.doneLabel)}</span>
                <span class="stat-chip__val tabular" data-role="done-count">0 / 5</span>
              </div>
            </div>
            <p class="tap-hint" data-role="tap-hint" aria-live="polite">${escHtml(D.tapHintIdle)}</p>
          </div>

          <div class="kiln-tray" role="group" aria-label="${escHtml(D.courseLabel)}">
            <div class="tray-row" data-role="tray-row-top"></div>
            <div class="tray-row" data-role="tray-row-bottom"></div>
          </div>

          <div class="deadend-bar" data-role="deadend-bar" hidden aria-live="polite">
            <span data-role="deadend-text"></span>
            <button type="button" class="btn btn--brass" data-role="rewind-btn">${escHtml(D.rewindBtn)}</button>
          </div>

          <div class="thumb-dock">
            <div class="dock-group">
              <button type="button" class="btn" data-role="undo-btn" disabled>${escHtml(D.undoBtn)}</button>
              <button type="button" class="btn" data-role="restart-btn">${escHtml(D.restartBtn)}</button>
            </div>
            <div class="dock-group">
              <button type="button" class="btn btn--walnut" data-role="share-link-btn">${escHtml(D.copyLinkBtn)}</button>
            </div>
          </div>

          <div class="demo-toast" data-role="demo-toast" hidden aria-live="polite"></div>

          <div class="clear-panel" data-role="clear-panel" hidden aria-live="polite">
            <h2>${escHtml(D.clearTitle)}</h2>
            <p class="clear-panel__sub" data-role="clear-sub"></p>
            <div class="clear-panel__actions">
              <button type="button" class="btn btn--celadon" data-role="download-seal-btn">${escHtml(D.downloadSealBtn)}</button>
              <button type="button" class="btn btn--brass" data-role="clear-share-btn">${escHtml(D.copyLinkBtn)}</button>
              <button type="button" class="btn" data-role="play-again-btn">${escHtml(D.playAgainBtn)}</button>
            </div>
            <p class="clear-panel__bridge">${escHtml(D.bridgeCopy)}</p>
            <div class="clear-panel__store">
              <a class="btn btn--celadon clear-panel__play-btn" href="${escHtml(clearPlayHref)}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="glazesort" data-store="google_play" data-slot="tool_clear">${PLAY_ICON_SVG}<span>${escHtml(D.clearStoreCta)}</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--border" aria-labelledby="geo-heading">
      <div class="container">
        <div class="geo-box">
          <h2 id="geo-heading">${escHtml(D.geoQ)}</h2>
          <p>${escHtml(D.geoBody)}</p>
        </div>

        <div class="app-bridge">
          <p>${escHtml(D.bridgeCopy)}</p>
          <div class="app-bridge__actions">
            <a class="btn btn--celadon" href="${suppHref}">${escHtml(D.ctaSupport)}</a>
            <a class="btn" href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--border" aria-labelledby="features-heading">
      <div class="container">
        <h2 id="features-heading">${escHtml(D.featH2)}</h2>
        <div class="feat-grid">
${D.feats
  .map(
    ([kicker, title, body]) => `          <article class="feat-card">
            <span class="feat-card__kicker">${escHtml(kicker)}</span>
            <h3>${escHtml(title)}</h3>
            <p>${escHtml(body)}</p>
          </article>`
  )
  .join("\n")}
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">GlazeSort · DevLuce App Studio</div>
          <div style="margin-top:4px;font-size:0.84rem;">${escHtml(D.footerTag)}</div>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("glazesort", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:devluce.studio@gmail.com">devluce.studio@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/glazesort/glazesort-engine.js"></script>
  <script src="/glazesort/glazesort-ui.js"></script>
</body>
</html>
`;
}
