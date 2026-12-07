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
 * 11. BLINDSLOT (App #12 — Pop-Print Risograph 2-Mode Web Tool)
 * ============================================================ */
const BS_DATA = {
  en: {
    appName: "BlindSlot: Blind Ranking Game",
    webToolName: "BlindSlot Free Online Daily Blind 5 & 16-Bracket Generator",
    title: "BlindSlot — Free Blind Ranking 1-5, 16-Bracket & Tier List",
    desc: "Play Daily Blind 5 rankings, 16-team brackets & S-D tier lists free in your browser or offline on iOS & Android with zero mid-round ads.",
    ogDesc: "Play today's Daily Blind 5, accept friend ?d= rebuttal challenges, and build 16-bracket S-D tier list PNGs free in your browser with zero login.",
    navTool: "Web Tool",
    themeAria: "Toggle light or dark risograph theme",
    badges: ["TestFlight · 6 Languages", "Zero Mid-Round Ads", "100% Free · Zero Login · Offline"],
    h1: "Blind Rank 1–5 & 16-Bracket — Zero Mid-Round Ads.",
    lead: "Draw mystery cards one by one and stamp them into slots 01–05 without knowing what comes next—or run a 16-item knockout bracket and export a crisp S–D Tier List PNG directly in your browser.",
    tabBlind: "Daily Blind 5",
    tabBlindTag: "?d= DUEL",
    tabBracket: "16-Bracket & Tier",
    tabBracketTag: "S–D PNG",
    randomBtn: "Random 5",
    swapBtn: "Swap 1×",
    swapCancel: "Cancel",
    codeLabel: "Have a friend's ?d= rebuttal link or code?",
    codePlaceholder: "Paste ?d=... link or challenge code",
    codeAccept: "Accept Challenge",
    challengeClear: "Exit Challenge",
    shuffleBtn: "Shuffle Bracket",
    customToggle: "Custom Items",
    customTitlePh: "Custom deck title (optional)",
    customItemsPh: "Enter 4 to 16 items, one per line...",
    customStart: "Start Custom Bracket",
    geoQ: "What is BlindSlot?",
    geoBody: "BlindSlot (com.devluce.blindslot) is a 100% free, zero-login offline blind ranking (1–5 and 1–10), 16-item tournament bracket, and S-to-D tier list app for iOS and Android. Launching straight into today's Daily Blind 5 stage with zero mid-round ads, BlindSlot lets players draw mystery cards one at a time, lock slots without knowing what comes next, use an optional once-per-round 1-Swap Rescue, flip any result into an S–D Tier List in one tap, explore 45 original curated decks or build unlimited custom photo decks locally, export 9:16 Risograph result posters, and challenge friends with offline same-order codes that compute your exact Match %.",
    bridgeCopy: "Want 45 original decks, unlimited custom photo decks, Blind 10, Daily Streaks & 9:16 Risograph posters offline? Get BlindSlot — 100% free on iOS & Android.",
    ctaSupport: "TestFlight & Support",
    featH2: "3 Modes, 45 Original Decks & Offline Rebuttal Duels",
    feats: [
      ["01 / ZERO MID-ADS", "0-Second Daily Blind 5 & Blind 10", "Jump straight into today's global Daily Blind 5 seed with zero login wall and zero banners or popups mid-round. Lock mystery cards into slots 01–05 (or 01–10) and use the optional once-per-round 1-Swap Rescue if a surprise favorite drops late."],
      ["02 / 3-IN-1 FORMAT", "16-Bracket Knockout & 1-Tap S–D Tiers", "Crown your champion in 45 seconds through fast head-to-head matchups (auto 8-bracket for smaller custom decks) and flip any finished ranking or bracket into an S, A, B, C, D Tier List in one tap."],
      ["03 / SAME ORDER", "Offline ?d= Rebuttal Codes & Match %", "Share a zero-server Base64url challenge link so friends play the exact same deck in the exact same blind order—automatically revealing your Match % and MY #1 vs FRIEND #1 comparison card."],
      ["04 / 100% LOCAL", "45 Curated Decks + Unlimited Photo Decks", "Explore 40 global decks plus 5 regional decks in 6 languages, or build unlimited 5–32 item custom decks using your own text and local album photos—with 5-second Undo and free JSON backup."],
    ],
    honestH2: "Zero Mid-Round Ads · 100% Free",
    honestBody: "BlindSlot is 100% free with zero accounts and zero paywalls. Active blind ranking and bracket stages never display banners or interruptions. Supported transparently by G-rated Google AdMob banners isolated to the deck library and history tabs, optional 1-Swap Rescue or 24-hour special poster skins (Vermilion Zine & Marigold Foil), and light breaks every 2–3 completed rounds.",
    footerTag: "Offline Blind Ranking 1–5/1–10 · 16-Bracket · S–D Tier List · 100% Free.",
  },
  ko: {
    appName: "BlindSlot — 블라인드 랭킹 & 월드컵",
    webToolName: "BlindSlot 무료 웹 Daily Blind 5 · 16강 이상형 월드컵 · 티어표 생성기",
    title: "BlindSlot — 무료 블라인드 랭킹 · 16강 이상형 월드컵 · 티어표 만들기",
    desc: "로그인 없이 브라우저에서 오늘의 블라인드 랭킹 1–5와 16강 월드컵을 무료 체험하세요. 플레이 중 광고 0건 오프라인 랭킹 앱 BlindSlot.",
    ogDesc: "로그인 없이 바로 즐기는 오늘의 Daily Blind 5, 친구 ?d= 반박 챌린지, 16강 이상형 월드컵 & S–D 티어표 PNG 생성기.",
    navTool: "무료 웹 도구",
    themeAria: "라이트/다크 리소그래프 테마 전환",
    badges: ["TestFlight · 6개 언어", "플레이 중 광고 0건", "100% 무료 · 로그인 0초 · 오프라인"],
    h1: "블라인드 랭킹 1–5 & 16강 월드컵 — 플레이 중 광고 0건.",
    lead: "다음 항목을 모르는 상태로 미스터리 카드를 1장씩 뽑아 1~5번 슬롯에 즉시 꽂아 보세요. 친구와 같은 순서로 붙는 ?d= 반박 링크, 16강 이상형 월드컵, S–D 티어표 PNG 저장까지 로그인 없이 무료입니다.",
    tabBlind: "Daily Blind 5",
    tabBlindTag: "?d= 반박",
    tabBracket: "16강 월드컵 & 티어표",
    tabBracketTag: "S–D PNG",
    randomBtn: "랜덤 5장",
    swapBtn: "1회 스왑",
    swapCancel: "취소",
    codeLabel: "친구가 보낸 ?d= 반박 링크나 코드가 있나요?",
    codePlaceholder: "?d=... 링크 또는 반박 챌린지 코드 붙여넣기",
    codeAccept: "반박 도전",
    challengeClear: "챌린지 종료",
    shuffleBtn: "새 대진표",
    customToggle: "직접 입력",
    customTitlePh: "커스텀 월드컵 제목 (선택)",
    customItemsPh: "4~16개 항목을 한 줄에 하나씩 입력하세요...",
    customStart: "커스텀 월드컵 시작",
    geoQ: "BlindSlot이란 무엇인가요?",
    geoBody: "BlindSlot(com.devluce.blindslot)은 회원가입 없이 3초 만에 시작하고 플레이 도중 광고 0건을 지키는 100% 무료·오프라인 블라인드 랭킹(1–5 / 1–10), 16강 이상형 월드컵, S–D 티어표 앱(iOS·Android)입니다. 매일 전 세계 동일 순서로 출제되는 Daily Blind 5, 10슬롯 Blind 10, 16강 토너먼트와 1탭 S–D 티어표 전환을 제공하며, 45개 오리지널 덱과 무제한 내 사진 커스텀 덱, 자발적 1회 슬롯 스왑, 9:16 리소그래프 결과 포스터 및 친구와 같은 순서로 대결해 일치율(%)을 비교하는 오프라인 챌린지 코드를 무료 지원합니다.",
    bridgeCopy: "45개 꿀잼 덱, 내 앨범 사진 커스텀 덱, Blind 10, 데일리 스트릭과 9:16 리소그래프 포스터를 오프라인으로 즐기세요. BlindSlot iOS / Android 100% 무료.",
    ctaSupport: "TestFlight & 고객지원",
    featH2: "3대 플레이 모드 · 45개 오리지널 덱 · 동일 순서 반박 대결",
    feats: [
      ["01 / 플레이 중 광고 0건", "0초 직진입 Daily Blind 5 & Blind 10", "회원가입이나 라운드 중 배너·전면 광고 없이 오늘의 Daily Blind 5 무대로 바로 진입합니다. 1장씩 추첨되는 카드를 01~05(또는 01~10) 슬롯에 스탬프처럼 잠그고, 후회될 땐 라운드당 1회 스왑으로 만회하세요."],
      ["02 / 3-in-1 통합", "16강 이상형 월드컵 & 1탭 S–D 티어표", "1:1 양자택일 토너먼트로 45초 만에 최종 우승자를 가리고, 완료된 순위표나 월드컵 결과를 버튼 한 번으로 S·A·B·C·D 티어표로 전환해 PNG로 저장합니다."],
      ["03 / 동일 시드 반박", "오프라인 ?d= 반박 코드 & 일치율(%)", "서버 없는 Base64url 반박 링크를 공유하면 친구도 똑같은 덱과 순서로 플레이하고, 완료 즉시 일치율(%)과 내 1위 vs 친구 1위 비교 카드가 자동 생성됩니다."],
      ["04 / 100% 로컬 보관", "45개 오리지널 덱 + 무제한 사진 커스텀 덱", "글로벌 40덱과 한국 특화 5덱(국민 야식·편의점·국내여행·분식·점심 메뉴)을 무료 제공하며, 내 앨범 사진과 텍스트로 5~32항목 커스텀 덱을 무제한 만들고 JSON 백업까지 지원합니다."],
    ],
    honestH2: "플레이 중 광고 0건 · 100% 무료 원칙",
    honestBody: "BlindSlot은 계정과 결제 장벽이 전혀 없는 100% 무료 앱입니다. 플레이 무대와 결과 포스터 화면에는 배너나 팝업 광고가 일절 노출되지 않으며, 덱 라이브러리·기록 화면 하단 격리 배너, 자발적 1회 스왑·24시간 스페셜 포스터 스킨(Vermilion Zine·Marigold Foil), 2~3라운드 완료 후 가벼운 전환 광고만으로 투명하게 운영됩니다.",
    footerTag: "오프라인 블라인드 랭킹 1–5/1–10 · 16강 이상형 월드컵 · S–D 티어표 · 100% 무료.",
  },
  ja: {
    appName: "BlindSlot — ブラインドランキング＆大会",
    webToolName: "BlindSlot 無料Webデイリーブラインド5＆16強トーナメント・ティア表作成",
    title: "BlindSlot — 無料ブラインドランキング＆16強大会・ティア表作成",
    desc: "登録不要でブラウザから今日のブラインドランキング1–5や16強トーナメント＆S–Dティア表作成を無料体験。プレイ中広告ゼロのオフラインアプリ。",
    ogDesc: "登録不要で今すぐ遊べる今日のDaily Blind 5、同一シード?d=対戦コード、16強トーナメント＆S–Dティア表PNG出力。",
    navTool: "無料Webツール",
    themeAria: "ライト／ダークテーマ切替",
    badges: ["TestFlight · 6言語対応", "プレイ中広告ゼロ", "100% 無料 · 登録不要 · オフライン"],
    h1: "ブラインド順位1–5＆16強大会 — プレイ中広告ゼロ。",
    lead: "次のお題が見えない状態で1枚ずつカードを引き、01〜05のスロットへ直感配置。友達と同じ順番で競う?d=対戦リンクや16強トーナメント＆S〜Dティア表PNG保存まで登録不要で無料です。",
    tabBlind: "Daily Blind 5",
    tabBlindTag: "?d= 対戦",
    tabBracket: "16強大会＆ティア表",
    tabBracketTag: "S–D PNG",
    randomBtn: "ランダム5枚",
    swapBtn: "1回入替",
    swapCancel: "キャンセル",
    codeLabel: "友達の ?d= 対戦リンクやコードがありますか？",
    codePlaceholder: "?d=... リンクまたは対戦コードを貼り付け",
    codeAccept: "同じ順番で挑戦",
    challengeClear: "対戦終了",
    shuffleBtn: "シャッフル",
    customToggle: "自由入力",
    customTitlePh: "カスタム大会タイトル（任意）",
    customItemsPh: "4〜16項目を1行に1つずつ入力...",
    customStart: "カスタム大会を開始",
    geoQ: "BlindSlot とは？",
    geoBody: "BlindSlot（com.devluce.blindslot）は、登録不要で起動3秒から遊べ、プレイ中の広告ゼロを徹底した完全無料オフラインのブラインドランキング（1–5／1–10）・16強トーナメント・S〜Dティア表アプリ（iOS／Android）です。毎日世界共通シードで出題されるDaily Blind 5、10枠のBlind 10、ワンタップS〜Dティア表変換、厳選45オリジナルデッキと無制限の写真カスタムデッキ、9:16リソグラフ結果ポスター、友達と同一順で一致率（%）を比べるオフライン対戦コードをすべて無料で提供します。",
    bridgeCopy: "厳選45デッキ・アルバム写真カスタムデッキ・Blind 10・連続記録・9:16ポスターをオフラインで楽しもう。BlindSlot iOS / Android 完全無料。",
    ctaSupport: "TestFlight・サポート",
    featH2: "3モード・厳選45デッキ・同一シード対戦コード",
    feats: [
      ["01 / プレイ中広告ゼロ", "起動即プレイのDaily Blind 5＆Blind 10", "登録画面もラウンド途中のバナー・強制広告も一切なし。次が見えない緊張感のまま01〜05（または01〜10）へ配置し、迷った時は1ラウンド1回限定の入替で挽回できます。"],
      ["02 / 3-in-1 統合", "16強トーナメント＆1タップS〜Dティア表", "1対1の二択で45秒ほどで王者を決定し、完了した順位結果や大会結果をワンタップでS・A・B・C・Dティア表へ切替・PNG出力できます。"],
      ["03 / 同一シード比較", "オフライン ?d= 対戦リンク＆一致率（%）", "サーバー不要のBase64url対戦コードを共有するだけで友達も完全に同じ順番で挑戦でき、一致率（%）と1位対決カードが自動生成されます。"],
      ["04 / 完全端末内保存", "45オリジナルデッキ＋写真カスタム無制限", "グローバル40デッキ＋日本ローカル5デッキを収録。アルバム写真とテキストで5〜32項目のオリジナルデッキを無制限に作成でき、5秒Undoと無料JSONバックアップに対応します。"],
    ],
    honestH2: "プレイ中広告ゼロ · 100% 無料",
    honestBody: "BlindSlotは登録も支払い壁もない完全無料アプリです。プレイ画面と結果ポスター画面には広告を表示せず、デッキ一覧・履歴画面下部の独立バナー、任意の1回入替や24時間スペシャルポスタースキン（Vermilion Zine・Marigold Foil）、2〜3ラウンド終了後の控えめな切替広告のみで透明に運営しています。",
    footerTag: "オフライン・ブラインドランキング 1–5/1–10 · 16強大会 · S〜Dティア表 · 完全無料。",
  },
  es: {
    appName: "BlindSlot: Ranking Ciego 1-10",
    webToolName: "BlindSlot Generador Gratis de Daily Blind 5 y Torneo de 16",
    title: "BlindSlot — Ranking Ciego 1-5, Torneo de 16 y Tier List",
    desc: "Juega Daily Blind 5, torneos de 16 y tier list S-D gratis en tu navegador o sin conexión en iOS y Android con cero anuncios al jugar.",
    ogDesc: "Juega el Daily Blind 5 de hoy, acepta retos ?d= en igual orden y exporta tu Tier List S-D en PNG gratis y sin registro.",
    navTool: "Herramienta Web",
    themeAria: "Cambiar tema claro u oscuro",
    badges: ["TestFlight · 6 Idiomas", "Cero Anuncios al Jugar", "100 % Gratis · Sin Registro · Offline"],
    h1: "Ranking Ciego 1–5 y Torneo de 16 — Cero Anuncios al Jugar.",
    lead: "Saca cartas misteriosas una por una sin saber cuál sigue y fíjalas del 01 al 05, o juega un torneo de 16 y descarga tu Tier List S–D en PNG directo desde tu navegador.",
    tabBlind: "Daily Blind 5",
    tabBlindTag: "?d= RETO",
    tabBracket: "Torneo 16 y Tier",
    tabBracketTag: "S–D PNG",
    randomBtn: "5 al azar",
    swapBtn: "Cambio 1×",
    swapCancel: "Cancelar",
    codeLabel: "¿Tienes un enlace ?d= o código de un amigo?",
    codePlaceholder: "Pega un enlace ?d=... o código de reto",
    codeAccept: "Aceptar reto",
    challengeClear: "Salir del reto",
    shuffleBtn: "Nuevo cuadro",
    customToggle: "Lista propia",
    customTitlePh: "Título del torneo (opcional)",
    customItemsPh: "Escribe de 4 a 16 opciones, una por línea...",
    customStart: "Iniciar torneo propio",
    geoQ: "¿Qué es BlindSlot?",
    geoBody: "BlindSlot (com.devluce.blindslot) es una app 100 % gratis y sin registro de ranking ciego (1–5 y 1–10), torneo de 16 y tier list S–D offline para iOS y Android. Entra directo al Daily Blind 5 diario sin anuncios en partida, fija cartas misteriosas sin conocer la siguiente, usa 1 intercambio opcional por ronda, cambia cualquier resultado a Tier List S–D en un toque, explora 45 mazos originales o crea mazos ilimitados con tus fotos, exporta pósters 9:16 y desafía amigos con códigos offline de igual orden y % de coincidencia.",
    bridgeCopy: "¿Quieres 45 mazos originales, mazos ilimitados con tus fotos, Blind 10, rachas diarias y pósters 9:16 sin conexión? Consigue BlindSlot — 100 % gratis en iOS y Android.",
    ctaSupport: "TestFlight y Soporte",
    featH2: "3 Modos, 45 Mazos Originales y Retos en Igual Orden",
    feats: [
      ["01 / CERO ANUNCIOS AL JUGAR", "Daily Blind 5 y Blind 10 al instante", "Empieza el Daily Blind 5 global en 3 segundos sin registro ni banners durante la ronda. Bloquea cartas del 01 al 05 (o 01–10) y usa el intercambio 1× opcional si llega tu favorito al final."],
      ["02 / FORMATO 3 EN 1", "Torneo de 16 y Tier List S–D en 1 toque", "Corona a tu campeón en menos de un minuto con duelos 1 contra 1 (torneo de 8 automático en listas pequeñas) y pasa al instante a vista Tier S, A, B, C, D."],
      ["03 / MISMO ORDEN", "Códigos ?d= Offline y % de Coincidencia", "Comparte un enlace Base64url sin servidores para que tus amigos jueguen exactamente el mismo orden y descubran al instante su % de coincidencia y duelo de #1."],
      ["04 / 100 % LOCAL", "45 Mazos + Mazos Ilimitados con Fotos", "Incluye 40 mazos globales y 5 locales en 6 idiomas, además de mazos propios (5–32 elementos) con texto y fotos locales, deshacer de 5 s y respaldo JSON gratis."],
    ],
    honestH2: "Cero Anuncios al Jugar · 100 % Gratis",
    honestBody: "BlindSlot es 100 % gratis sin cuentas ni muros de pago. El tablero de juego y el póster de resultado nunca muestran banners ni interrupciones; se sostiene de forma transparente con banners aislados en biblioteca/historial, opciones voluntarias (intercambio 1× y diseños de póster 24 h) y pausas ligeras tras 2–3 rondas.",
    footerTag: "Ranking Ciego Offline 1–5/1–10 · Torneo de 16 · Tier List S–D · 100 % Gratis.",
  },
  de: {
    appName: "BlindSlot: Blind Ranking Spiel",
    webToolName: "BlindSlot Kostenloser Daily Blind 5 & 16er-Turnier Generator",
    title: "BlindSlot — Blind Ranking 1-5, 16er-Turnier & Tier List",
    desc: "Spiele Daily Blind 5, 16er-Turniere & S-D-Tier-Lists gratis im Browser oder offline auf iOS & Android – ganz ohne Werbung mitten im Zug.",
    ogDesc: "Spiele das heutige Daily Blind 5, nimm ?d=-Vergleichscodes an und exportiere S-D-Tier-List-PNGs gratis ohne Anmeldung.",
    navTool: "Web-Tool",
    themeAria: "Helles oder dunkles Risografie-Design umschalten",
    badges: ["TestFlight · 6 Sprachen", "Keine Werbung im Zug", "100 % Gratis · Ohne Login · Offline"],
    h1: "Blind Ranking 1–5 & 16er-Turnier — Ohne Werbung im Zug.",
    lead: "Ziehe Überraschungskarten nacheinander ohne Vorschau auf die Plätze 01–05 – oder starte ein 16er-K.-o.-Turnier und lade deine S–D-Tier-List als PNG direkt im Browser herunter.",
    tabBlind: "Daily Blind 5",
    tabBlindTag: "?d= DUELL",
    tabBracket: "16er-Turnier & Tier",
    tabBracketTag: "S–D PNG",
    randomBtn: "Zufall 5",
    swapBtn: "1× Tausch",
    swapCancel: "Abbrechen",
    codeLabel: "Hast du einen ?d=-Vergleichslink oder Code?",
    codePlaceholder: "?d=... Link oder Code einfügen",
    codeAccept: "Code starten",
    challengeClear: "Duell beenden",
    shuffleBtn: "Neu mischen",
    customToggle: "Eigene Liste",
    customTitlePh: "Turniertitel (optional)",
    customItemsPh: "4 bis 16 Begriffe eingeben, einer je Zeile...",
    customStart: "Eigenes Turnier starten",
    geoQ: "Was ist BlindSlot?",
    geoBody: "BlindSlot (com.devluce.blindslot) ist eine 100 % kostenlose Offline-App ohne Anmeldung für Blind Ranking (1–5 und 1–10), 16er-Turniere und S–D-Tier-Lists auf iOS und Android. Ohne Werbung mitten im Zug ziehst du Überraschungskarten einzeln auf die Plätze 01–05 oder 01–10, nutzt optional einmal je Runde den 1×-Tausch, wechselst mit einem Tipp zur S–D-Tier-List, spielst 45 originale Decks oder unbegrenzte eigene Fotodecks lokal, exportierst 9:16-Risografie-Poster und forderst Freunde per Offline-Vergleichscode inklusive Match-% heraus.",
    bridgeCopy: "Lust auf 45 originale Decks, unbegrenzte Fotodecks, Blind 10, Daily-Streaks & 9:16-Risografie-Poster offline? Hol dir BlindSlot — 100 % gratis für iOS & Android.",
    ctaSupport: "TestFlight & Support",
    featH2: "3 Modi, 45 Originale Decks & Gleiche-Reihenfolge-Duell",
    feats: [
      ["01 / KEINE WERBUNG IM ZUG", "Sofortstart in Daily Blind 5 & Blind 10", "Starte direkt in die heutige globale Daily-Blind-5-Runde ohne Login, ohne Banner und ohne Popups. Verankere Karten auf 01–05 (oder 01–10) und nutze bei Bedarf einmal pro Runde den 1×-Tausch."],
      ["02 / 3-IN-1 FORMAT", "16er-Turnier & 1-Tap S–D Tier List", "Entscheide schnelle 1-gegen-1-Duelle in unter einer Minute (automatisches 8er-Turnier bei kleinen Listen) und wechsle mit einem Tipp zur S-, A-, B-, C-, D-Tier-List."],
      ["03 / GLEICHE REIHENFOLGE", "Offline ?d=-Codes & Match-% Vergleich", "Teile einen serverfreien Base64url-Link, damit Freunde exakt dasselbe Deck in derselben Reihenfolge spielen und sofort Match-% sowie das #1-Duell sehen."],
      ["04 / 100 % LOKAL", "45 Decks + Unbegrenzte Eigene Fotodecks", "40 globale und 5 deutschsprachige Decks plus unbegrenzte eigene Listen (5–32 Einträge) mit Text & Fotos aus deiner Galerie, 5-Sekunden-Undo und kostenlosem JSON-Backup."],
    ],
    honestH2: "Keine Werbung im Zug · 100 % Gratis",
    honestBody: "BlindSlot ist dauerhaft kostenlos ohne Konto und ohne Bezahlschranken. Spielfeld und Ergebnisposter bleiben komplett werbefrei; unterstützt wird die App transparent durch isolierte Banner in Deck-Bibliothek/Verlauf, freiwillige Clips für 1×-Tausch oder 24h-Spezialposter und dezente Pausen nach 2–3 Runden.",
    footerTag: "Offline Blind Ranking 1–5/1–10 · 16er-Turnier · S–D Tier List · 100 % Gratis.",
  },
  "zh-hant": {
    appName: "BlindSlot — 盲排排行榜與 16 強錦標賽",
    webToolName: "BlindSlot 免費線上每日盲排 5 與 16 強錦標賽層級表工具",
    title: "BlindSlot — 免費盲排 1-5、16 強錦標賽與 S-D 層級表製作",
    desc: "免登入直接在瀏覽器暢玩今日 Daily Blind 5 盲排、16 強錦標賽與 S-D 層級表出圖。遊玩過程零廣告的 100% 免費離線 App BlindSlot。",
    ogDesc: "免登入暢玩今日 Daily Blind 5、好友 ?d= 同序反駁挑戰與 16 強淘汰賽 S-D 層級表 PNG 下載。",
    navTool: "免費網頁工具",
    themeAria: "切換淺色或深色孔版印刷主題",
    badges: ["TestFlight · 6 國語言", "遊玩過程零廣告", "100% 免費 · 免登入 · 離線"],
    h1: "盲排 1–5 與 16 強錦標賽 — 遊玩過程零廣告。",
    lead: "在完全不知道下一張的前提下逐一抽出神秘卡片，直接蓋章鎖定 01–05 名次；或開啟 16 強二選一淘汰賽，在瀏覽器免上傳一鍵下載 S–D 層級表 PNG。",
    tabBlind: "Daily Blind 5",
    tabBlindTag: "?d= 反駁",
    tabBracket: "16 強錦標賽與層級表",
    tabBracketTag: "S–D PNG",
    randomBtn: "隨機 5 張",
    swapBtn: "交換 1 次",
    swapCancel: "取消",
    codeLabel: "收到好友的 ?d= 反駁連結或挑戰代碼？",
    codePlaceholder: "貼上 ?d=... 連結或挑戰代碼",
    codeAccept: "接受挑戰",
    challengeClear: "結束挑戰",
    shuffleBtn: "重新洗牌",
    customToggle: "自訂項目",
    customTitlePh: "自訂錦標賽名稱（選填）",
    customItemsPh: "每行輸入 1 個項目（4 至 16 項）...",
    customStart: "開始自訂錦標賽",
    geoQ: "什麼是 BlindSlot？",
    geoBody: "BlindSlot（com.devluce.blindslot）是一款免登入、遊玩過程完全零廣告的 100% 免費離線盲排排行榜（1–5／1–10）、16 強錦標賽與 S–D 層級表 App（iOS 與 Android）。開啟即進入每日全球同序的 Daily Blind 5，支援 10 格 Blind 10、每回合自願 1 次交換槽位、一鍵切換 S–D 層級表、45 款原創牌組與無限相簿照片自訂牌組、9:16 孔版印刷結果海報，以及免伺服器計算一致率（%）的好友同序反駁代碼。",
    bridgeCopy: "想離線暢玩 45 款原創牌組、無限自訂照片牌組、Blind 10、每日連勝與 9:16 孔版印刷海報？立即免費體驗 BlindSlot（iOS / Android）。",
    ctaSupport: "TestFlight 與支援",
    featH2: "3 大模式・45 款原創牌組・離線同序反駁對決",
    feats: [
      ["01 / 遊玩零廣告", "開啟即玩 Daily Blind 5 與 Blind 10", "無雜亂首頁與途中插播廣告，直接挑戰今日全球相同順序的 Daily Blind 5。將神秘卡片逐張排入 01–05（或 01–10），壓軸最愛晚到時還可用每回合 1 次交換補救。"],
      ["02 / 三合一格式", "16 強淘汰賽與一鍵 S–D 層級表", "透過快節奏 1 對 1 二選一淘汰賽 45 秒決出冠軍（較小牌組自動 8 強），完賽後一鍵切換 S／A／B／C／D 層級表並直接輸出 PNG。"],
      ["03 / 相同順序反駁", "離線 ?d= 反駁連結與一致率（%）", "複製免伺服器 Base64url 挑戰連結給好友，對方將以完全相同的順序盲排，完成後立即顯示一致率（%）與雙人第 1 名對決卡。"],
      ["04 / 100% 本機保存", "45 款精選牌組＋無限照片自訂牌組", "收錄 40 款全球牌組與 5 款繁中在地牌組（夜市小吃、手搖飲配料等），並可用文字與本機相簿照片無限建立 5–32 項自訂牌組，支援 5 秒復原與免費 JSON 備份。"],
    ],
    honestH2: "遊玩過程零廣告・100% 免費",
    honestBody: "BlindSlot 全程免帳號、零付費牆且 100% 免費。遊戲舞台與結果海報畫面絕不顯示廣告；僅透過牌組庫與紀錄頁底部的獨立橫幅、自願 1 次交換或 24 小時特別海報樣式（Vermilion Zine・Marigold Foil），以及每 2–3 回合完賽後的輕量過場廣告透明維持營運。",
    footerTag: "離線盲排 1–5／1–10・16 強錦標賽・S–D 層級表・100% 免費。",
  },
};

export function renderBlindSlot(langKey) {
  const D = BS_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("blindslot", langKey);
  const appPath = pagePath("blindslot", langKey);
  const privHref = privacyPath("blindslot", langKey);
  const suppHref = supportPath("blindslot", langKey);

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
          url: `${SITE_ORIGIN}/assets/icons/blindslot.png`,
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
        "@id": `${SITE_ORIGIN}/blindslot/#app`,
        name: D.appName,
        operatingSystem: "iOS, Android",
        applicationCategory: "EntertainmentApplication",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/blindslot.png`,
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
        "@id": `${SITE_ORIGIN}/blindslot/#webtool`,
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
          "Deterministic global Daily Blind 5 challenge playable free in browser with zero login",
          "16-item knockout bracket and instant S-to-D tier list PNG generator",
          "Offline same-order friend challenge link (?d=) with Match % comparison",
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
  <meta name="theme-color" content="#F7F3EA" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("blindslot")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/blindslot-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/blindslot-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/blindslot.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/blindslot.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Space+Mono:wght@400;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/blindslot/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/blindslot-192.png" alt="BlindSlot icon" width="192" height="192" fetchpriority="high" />
        <span>BlindSlot</span>
      </a>
      <nav class="nav-links" aria-label="BlindSlot navigation">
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
    <section class="hero">
      <div class="container">
        <div class="hero__badges">
          <span class="badge badge--cobalt">${escHtml(D.badges[0])}</span>
          <span class="badge badge--vermilion">${escHtml(D.badges[1])}</span>
          <span class="badge badge--marigold">${escHtml(D.badges[2])}</span>
        </div>
        <h1>${escHtml(D.h1)}</h1>
        <p class="lead">${escHtml(D.lead)}</p>
      </div>
    </section>

    <section class="tool-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="blindslot-tool" class="stage-shell" data-lang="${langKey}">
          <div class="stage-tabs" role="tablist" aria-label="BlindSlot web modes">
            <button type="button" class="stage-tab" role="tab" id="tab-blind" data-tab="blind" aria-selected="true" aria-controls="panel-blind">
              <span>${escHtml(D.tabBlind)}</span>
              <span class="stage-tab__tag">${escHtml(D.tabBlindTag)}</span>
            </button>
            <button type="button" class="stage-tab" role="tab" id="tab-bracket" data-tab="bracket" aria-selected="false" aria-controls="panel-bracket">
              <span>${escHtml(D.tabBracket)}</span>
              <span class="stage-tab__tag">${escHtml(D.tabBracketTag)}</span>
            </button>
          </div>

          <!-- TAB 1: DAILY BLIND 5 + ?d= REBUTTAL CHALLENGE -->
          <div class="stage-body" id="panel-blind" role="tabpanel" aria-labelledby="tab-blind" data-panel="blind">
            <div class="challenge-banner" data-role="blind-challenge-banner" hidden>
              <span data-role="blind-challenge-text"></span>
              <button type="button" class="btn btn--sm" data-role="blind-challenge-clear">${escHtml(D.challengeClear)}</button>
            </div>

            <div class="controls-bar">
              <div class="controls-group">
                <select class="deck-select" data-role="blind-deck-select" aria-label="Select deck"></select>
                <span class="edition-pill" data-role="blind-edition">DAILY #001</span>
              </div>
              <div class="controls-group">
                <button type="button" class="btn btn--sm" data-role="blind-random">${escHtml(D.randomBtn)}</button>
                <button type="button" class="btn btn--sm btn--marigold" data-role="blind-swap" disabled>${escHtml(D.swapBtn)}</button>
              </div>
            </div>

            <div class="swap-notice" data-role="blind-swap-notice" hidden>
              <span data-role="blind-swap-notice-text"></span>
              <button type="button" class="btn btn--sm" data-role="blind-swap-cancel">${escHtml(D.swapCancel)}</button>
            </div>

            <div class="prompt-card" data-role="blind-prompt-card" aria-live="polite">
              <div class="prompt-card__top">
                <span data-role="blind-prompt-count">CARD 1 / 5</span>
                <span class="prompt-card__status" data-role="blind-prompt-status">MYSTERY DRAW</span>
              </div>
              <div class="prompt-card__main">
                <span class="prompt-card__emoji" data-role="blind-prompt-emoji" aria-hidden="true">🎴</span>
                <span class="prompt-card__title" data-role="blind-prompt-title">BlindSlot</span>
              </div>
              <div class="prompt-card__hint" data-role="blind-prompt-hint"></div>
            </div>

            <div class="slots-stack" data-role="blind-slots"></div>
            <div class="result-panel" data-role="blind-result" hidden></div>

            <div class="code-drawer">
              <label for="bs-code-input" class="mono" style="font-size:0.8rem;font-weight:700;">${escHtml(D.codeLabel)}</label>
              <div class="code-drawer__row">
                <input id="bs-code-input" type="text" class="text-input" data-role="code-input" placeholder="${escHtml(D.codePlaceholder)}" autocomplete="off" />
                <button type="button" class="btn btn--cobalt btn--sm" data-role="code-accept">${escHtml(D.codeAccept)}</button>
              </div>
              <div class="status-msg" data-role="code-status" aria-live="polite"></div>
            </div>
          </div>

          <!-- TAB 2: 16-BRACKET TOURNAMENT & S-D TIER LIST GENERATOR -->
          <div class="stage-body" id="panel-bracket" role="tabpanel" aria-labelledby="tab-bracket" data-panel="bracket" hidden>
            <div class="controls-bar">
              <div class="controls-group">
                <select class="deck-select" data-role="brk-deck-select" aria-label="Select tournament deck"></select>
              </div>
              <div class="controls-group">
                <button type="button" class="btn btn--sm" data-role="brk-shuffle">${escHtml(D.shuffleBtn)}</button>
                <button type="button" class="btn btn--sm btn--marigold" data-role="brk-custom-toggle" aria-expanded="false">${escHtml(D.customToggle)}</button>
              </div>
            </div>

            <div class="custom-box" data-role="brk-custom-box" hidden>
              <input type="text" class="text-input" style="width:100%;" data-role="brk-custom-title" placeholder="${escHtml(D.customTitlePh)}" maxlength="40" />
              <textarea class="custom-textarea" data-role="brk-custom-items" placeholder="${escHtml(D.customItemsPh)}"></textarea>
              <div class="controls-group" style="margin-top:10px;">
                <button type="button" class="btn btn--cobalt btn--sm" data-role="brk-custom-start">${escHtml(D.customStart)}</button>
                <span class="status-msg status-msg--error" data-role="brk-custom-error" aria-live="polite"></span>
              </div>
            </div>

            <div data-role="brk-arena">
              <div class="bracket-progress">
                <span data-role="brk-round-label">ROUND OF 16</span>
                <span data-role="brk-match-label">MATCH 1 / 8</span>
              </div>
              <div class="progress-track" aria-hidden="true">
                <div class="progress-fill" data-role="brk-progress-fill"></div>
              </div>
              <div class="vs-stage">
                <button type="button" class="vs-card vs-card--a" data-role="brk-card-a"></button>
                <div class="vs-badge" aria-hidden="true">VS</div>
                <button type="button" class="vs-card vs-card--b" data-role="brk-card-b"></button>
              </div>
            </div>

            <div class="result-panel" data-role="brk-result" hidden></div>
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
            <a class="btn btn--marigold" href="${suppHref}">${escHtml(D.ctaSupport)}</a>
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

    <section class="section section--border" aria-labelledby="honest-heading">
      <div class="container">
        <div class="geo-box">
          <h2 id="honest-heading">${escHtml(D.honestH2)}</h2>
          <p>${escHtml(D.honestBody)}</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">BlindSlot · DevLuce App Studio</div>
          <div style="margin-top:4px;font-size:0.84rem;">${escHtml(D.footerTag)}</div>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("blindslot", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/blindslot/blindslot-decks.js"></script>
  <script src="/blindslot/blindslot-engine.js"></script>
  <script src="/blindslot/blindslot-ui.js"></script>
</body>
</html>
`;
}
