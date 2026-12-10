import {
  SITE_ORIGIN,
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
  renderBrandMarkSvg,
  renderStudioFaviconLinks,
  renderStudioLangScript,
  renderStudioSharedCss,
} from "./common.mjs";

/* ============================================================
 * 21. LODARA (App #22 — 2D lantern mining & greenhouse farm, 8×20 browser demo)
 * Copy: 06-marketing.md v1.2 (§2-3 promo, §2-4 store description, §3 screenshot lines,
 *       §4-3 app bridge line, §4-4 title/description, §4-5 GEO answer, §4-6 JSON-LD).
 * In-game names: app build 5be2e8c src/i18n/translations.ts.
 * Guards: no `offers`, no FAQPage, no /vs/ pages, no price words, no third-party requests.
 * ============================================================ */

const SUPPORT_EMAIL = "whchoi000@gmail.com";
const OG_IMAGE = (langKey) => `${SITE_ORIGIN}/lodara/og/og-${langKey}.png`;

// Stratum palette (src/theme/tokens.ts WORLD.strata) + texture tile per stratum
const STRATA = [
  { base: "#5B4330", glow: "#FFB27A", tile: "tile-s1-loam", ore: "item-ore-copper", from: 0, to: 12, demo: true },
  { base: "#3D4552", glow: "#C8CDD4", tile: "tile-s2-slate", ore: "item-ore-iron", from: 12, to: 24, demo: true },
  { base: "#23332F", glow: "#8CF5C6", tile: "tile-s3-geode", ore: null, from: 24, to: 36, demo: false },
  { base: "#4A2D1B", glow: "#FFD27A", tile: "tile-s4-resin", ore: null, from: 36, to: 48, demo: false },
  { base: "#1B1522", glow: "#C3CCFF", tile: "tile-s5-obsidian", ore: null, from: 48, to: 60, demo: false },
];

const LD = {
  en: {
    title: "Lodara — 2D Mining & Forge Game in Your Browser",
    desc: "Dig an 8×20 mine by lantern light, smelt copper and iron, and save a cross-section poster. The full game adds 5 layers and a greenhouse.",
    kicker: "Underground Digging & Crafting",
    lead: "Light your lantern, dig through five cave layers, then haul your ore home to smelt it, forge a better pickaxe and grow ancient seeds in a twilight greenhouse.",
    geo: "Lodara is a 2D mining and farming game for iPhone and Android, played in one hand in portrait mode. You dig through five underground layers, from Mossy Loam down to the Obsidian Core, by lantern light. Each trip lasts 90 to 120 seconds. You bring ore back to a surface camp to smelt it and forge a better pickaxe, lantern, satchel and rope, and you grow ancient seeds in a greenhouse that become meals for your next trip. Digging, farming and forging work without an internet connection. At the end of each day your real tunnel is saved as a 9:16 cross-section poster. You can try an 8×20 mine with the first two layers on this page.",
    platforms: "iPhone & Android",
    status: "In testing",
    nav: { demo: "Demo", layers: "Layers", poster: "Posters", support: "Support" },
    demoTitle: "Try an 8×20 mine",
    demoSub: "Layers 1 and 2, 60 seconds of lantern oil.",
    keys: "Arrow keys + Space",
    layersTitle: "A greenhouse above, a mine below",
    layersBody: "Your camp sits on the surface: a twilight glass greenhouse, a brick furnace and an anvil. Below it lie five rock layers, each darker, deeper and richer than the last.",
    badgeDemo: "Demo",
    badgeApp: "In the app",
    strata: ["Mossy Loam", "Slate Shale", "Emerald Geode Cavern", "Fossilized Amber Vault", "Obsidian Core"],
    range: "{from}–{to} m",
    featTitle: "What you do in Lodara",
    feats: [
      ["Dig by lantern light", "Tap or hold next to your miner to break the rock. Cracks spread, shards fly and ore veins glint at the edge of your lantern's glow."],
      ["Five layers to explore", "Mossy Loam with copper veins, Slate Shale with iron, the glowing Emerald Geode Cavern, the Fossilized Amber Vault and, at the very bottom, the Obsidian Core with its star-ore."],
      ["Smelt and forge at camp", "Smelt ore into ingots in the furnace, then forge on the anvil: a sharper pickaxe, a longer-burning lantern, a bigger satchel and a faster rope."],
      ["Grow in the twilight greenhouse", "Plant the ancient seeds you found and cook the harvest before your next trip. Each meal helps a different part of your dig."],
    ],
    posterTitle: "Save your tunnel as a cross-section poster",
    posterBody: "At the end of each day, your real tunnel becomes a 9:16 cross-section poster, from the greenhouse roof to your deepest point.",
    posterCaps: ["Day {d}", "−{m} m"],
    appLine: "All five layers, the greenhouse and the 33-entry collection are in the app",
    appSub: "Digging, farming and forging work without an internet connection.",
    nextLabel: "Next in Studio",
    shotAlt: ["Lodara camp: greenhouse, headframe and furnace above the shaft", "Digging by lantern light in Mossy Loam", "Furnace and anvil with four gear tracks", "Planting an ancient seed in the greenhouse"],
    posterAlt: "Lodara cross-section poster, day {d}, {m} m deep",
    demo: {
      oil: "Oil", depth: "Depth", copper: "Copper ore", iron: "Iron ore", pickaxe: "Pickaxe",
      hudCu: "Copper", hudFe: "Iron",
      startTitle: "Light the lantern",
      startBody: "Tap or hold the rock next to your miner to dig. Tap an open tunnel to walk. Veins glint at the edge of the light.",
      startBtn: "Start digging",
      goUp: "Go up",
      canvas: "Lodara 8×20 mine. Tap or use the arrow keys to dig next to the miner.",
      forgeTitle: "Mini furnace",
      forgeRatio: "3 ore → 1 ingot",
      ingotCopper: "Copper ingot", ingotIron: "Iron ingot",
      posterBtn: "Make my poster",
      againBtn: "Dig again",
      saveBtn: "Save PNG",
      posterReady: "Your cross-section poster",
      i18n: {
        oil_s: "{s}s",
        hint_dig: "Tap or hold the rock below your miner.",
        toast_layer2: "Slate Shale: 6 hits per rock with a T1 pickaxe.",
        toast_locked: "Layers 3 to 5 are in the app.",
        toast_dry: "Your lantern ran dry. The rope pulls you up.",
        forge_smelting: "Smelting…",
        forge_up: "{n} ingots ready. Your pickaxe gets sharper.",
        forge_none: "3 ore make 1 ingot. Dig a little longer next time.",
        pick_tier: "Pickaxe T{a} → T{b}",
        live: "Deepest {m} m. Copper ore {cu}, iron ore {fe}.",
        poster_alt: "Cross-section poster, day {day}, {m} m deep",
        poster_title: "LODARA",
        poster_day: "DAY {day}",
        poster_deepest: "DEEPEST",
        poster_unexplored: "??? Unexplored",
        range: "{from}–{to} m",
      },
    },
  },
  ko: {
    title: "Lodara — 브라우저에서 하는 지하 채광·단조 게임",
    desc: "랜턴 불빛으로 8×20 갱도를 파고 구리와 철을 제련해 굴착 단면 포스터를 저장하세요. 앱에서는 지하 5지층과 지상 온실이 이어집니다.",
    kicker: "채굴 크래프팅·대장간 단조 모험",
    lead: "랜턴을 켜고 지하 5지층을 파 내려가세요. 캐 온 광석은 지상 용광로에서 제련해 더 단단한 곡괭이로 단조하고, 황혼 유리 온실에서는 고대 씨앗을 키웁니다.",
    geo: "Lodara(로다라)는 아이폰과 안드로이드에서 한 손 세로 화면으로 즐기는 2D 채광·농장 게임입니다. 랜턴 불빛으로 이끼 양토층부터 흑요석 핵까지 지하 5지층을 파 내려가며, 한 번의 탐사는 90~120초입니다. 캐 온 광석을 지상 캠프에서 제련해 곡괭이·랜턴·배낭·밧줄을 단조하고, 온실에서 키운 고대 씨앗은 다음 탐사를 돕는 요리가 됩니다. 채굴·농사·단조는 인터넷 연결 없이도 플레이할 수 있습니다. 하루를 마감하면 그날 판 갱도가 9:16 단면 포스터로 저장됩니다. 이 페이지에서 1·2지층의 8×20 갱도를 바로 체험해 보세요.",
    platforms: "아이폰 · 안드로이드",
    status: "테스트 중",
    nav: { demo: "체험", layers: "지층", poster: "포스터", support: "고객지원" },
    demoTitle: "8×20 갱도 체험",
    demoSub: "1·2지층, 랜턴 기름 60초.",
    keys: "방향키 + 스페이스",
    layersTitle: "위에는 유리 온실, 아래에는 나만의 광산",
    layersBody: "지상에는 황혼 유리 온실과 벽돌 용광로, 모루가 있는 캠프가 있고, 그 아래로 내려갈수록 어둡고 깊고 풍요로워지는 다섯 개의 지층이 펼쳐집니다.",
    badgeDemo: "체험",
    badgeApp: "앱 전용",
    strata: ["이끼 양토층", "점판 셰일층", "에메랄드 정동굴", "화석 호박 보관층", "흑요석 핵"],
    range: "{from}–{to}m",
    featTitle: "Lodara에서 하는 일",
    feats: [
      ["랜턴 불빛 아래 채굴", "광부 옆 칸을 탭하거나 길게 눌러 바위를 깨세요. 금이 가고 파편이 튀고, 랜턴 불빛 끝에서 광맥이 반짝입니다."],
      ["다섯 개의 지층", "구리 광맥이 숨은 이끼 양토층, 철광석의 점판 셰일층, 스스로 빛나는 에메랄드 정동굴, 화석 호박 보관층, 그리고 가장 깊은 곳 별광석이 박힌 흑요석 핵까지."],
      ["캠프에서 제련과 단조", "용광로에서 광석을 주괴로 녹이고, 모루에서 더 날카로운 곡괭이, 더 오래 타는 랜턴, 더 큰 배낭, 더 빠른 밧줄을 단조합니다."],
      ["황혼 유리 온실", "찾아온 고대 씨앗을 심어 수확하고 다음 탐사 전에 요리하세요. 요리마다 채굴을 돕는 방식이 다릅니다."],
    ],
    posterTitle: "내가 판 굴을 단면 포스터로 저장",
    posterBody: "하루를 마감하면 그날 실제로 판 갱도가 온실 지붕부터 가장 깊은 곳까지 9:16 단면 포스터로 그려집니다.",
    posterCaps: ["{d}일차", "−{m}m"],
    appLine: "5지층 전체 · 온실 · 33종 도감은 앱에서",
    appSub: "채굴·농사·단조는 인터넷 연결 없이도 플레이할 수 있습니다.",
    nextLabel: "스튜디오의 다음 앱",
    shotAlt: ["Lodara 캠프: 갱도 위 온실, 헤드프레임, 용광로", "이끼 양토층에서 랜턴 불빛으로 채굴", "용광로와 모루, 단조 4트랙", "온실 밭에 고대 씨앗 심기"],
    posterAlt: "Lodara 단면 포스터, {d}일차, 깊이 {m}m",
    demo: {
      oil: "기름", depth: "깊이", copper: "구리 광석", iron: "철광석", pickaxe: "곡괭이",
      hudCu: "구리", hudFe: "철",
      startTitle: "랜턴을 켜세요",
      startBody: "광부 옆 바위를 탭하거나 길게 눌러 파세요. 뚫린 칸을 탭하면 걸어갑니다. 광맥은 불빛 끝에서 반짝입니다.",
      startBtn: "채굴 시작",
      goUp: "지상으로",
      canvas: "Lodara 8×20 갱도. 탭하거나 방향키로 광부 옆 칸을 파세요.",
      forgeTitle: "미니 용광로",
      forgeRatio: "광석 3 → 주괴 1",
      ingotCopper: "구리 주괴", ingotIron: "철 주괴",
      posterBtn: "포스터 만들기",
      againBtn: "다시 파기",
      saveBtn: "PNG 저장",
      posterReady: "나의 굴착 단면 포스터",
      i18n: {
        oil_s: "{s}초",
        hint_dig: "광부 아래 바위를 탭하거나 길게 누르세요.",
        toast_layer2: "점판 셰일층: T1 곡괭이로 바위당 6타.",
        toast_locked: "3~5지층은 앱에서 이어집니다.",
        toast_dry: "랜턴 기름이 다 됐어요. 밧줄이 끌어올립니다.",
        forge_smelting: "제련 중…",
        forge_up: "주괴 {n}개 완성. 곡괭이가 더 단단해졌어요.",
        forge_none: "광석 3개가 주괴 1개가 됩니다. 다음엔 조금 더 파 보세요.",
        pick_tier: "곡괭이 T{a} → T{b}",
        live: "최대 깊이 {m}m. 구리 광석 {cu}, 철광석 {fe}.",
        poster_alt: "단면 포스터, {day}일차, 깊이 {m}m",
        poster_title: "로다라",
        poster_day: "{day}일차",
        poster_deepest: "최대 깊이",
        poster_unexplored: "??? 미탐사",
        range: "{from}–{to}m",
      },
    },
  },
  ja: {
    title: "Lodara — ブラウザで遊べる洞窟採掘・鍛冶ゲーム",
    desc: "ランタンの灯りで8×20の坑道を掘り、銅と鉄を精錬して断面ポスターを保存。アプリでは地下5層と地上の温室が待っています。",
    kicker: "地下5層を掘って鍛冶と温室栽培",
    lead: "ランタンを灯して地下5層を掘り進めよう。持ち帰った鉱石は地上の溶鉱炉で精錬し、より強いツルハシに鍛え直す。たそがれのガラス温室では古代の種が芽吹きます。",
    geo: "Lodara（ロダラ）は、iPhoneとAndroidで片手・縦画面で遊べる2D採掘＆農園ゲームです。ランタンの灯りで苔むす壌土層から黒曜石の核まで地下5層を掘り進め、1回の探索は90〜120秒。持ち帰った鉱石を地上のキャンプで精錬し、ツルハシ・ランタン・リュック・ロープを鍛えます。温室で育てた古代の種は次の探索を助ける料理になります。採掘・農作業・鍛冶はインターネット接続なしで遊べます。1日を終えると、その日に掘ったトンネルが9:16の断面ポスターとして保存されます。このページで第1・第2層の8×20坑道をすぐに試せます。",
    platforms: "iPhone・Android",
    status: "テスト中",
    nav: { demo: "体験", layers: "地層", poster: "ポスター", support: "サポート" },
    demoTitle: "8×20の坑道を体験",
    demoSub: "第1・第2層、ランタンの油は60秒。",
    keys: "矢印キー＋スペース",
    layersTitle: "地上にはガラス温室、地下には自分だけの鉱山",
    layersBody: "地上にはたそがれのガラス温室とレンガの溶鉱炉、金床のあるキャンプ。その下には、深くなるほど暗く、豊かになる5つの地層が広がります。",
    badgeDemo: "体験",
    badgeApp: "アプリ",
    strata: ["苔むす壌土層", "粘板岩層", "エメラルド晶洞", "化石コハクの宝庫", "黒曜石の核"],
    range: "{from}–{to}m",
    featTitle: "Lodaraでできること",
    feats: [
      ["ランタンの灯りで採掘", "採掘者の隣のマスをタップ、または長押しして岩を砕きます。ひびが走り、破片が飛び、灯りの端で鉱脈がきらめきます。"],
      ["5つの地層", "銅の鉱脈が眠る苔むす壌土層、鉄鉱石の粘板岩層、自ら光るエメラルド晶洞、化石コハクの宝庫、そして最深部の星鉱が光る黒曜石の核へ。"],
      ["キャンプで精錬と鍛冶", "溶鉱炉で鉱石をインゴットにし、金床で鋭いツルハシ、長く灯るランタン、大きなリュック、速いロープを鍛えます。"],
      ["たそがれのガラス温室", "見つけた古代の種を植えて収穫し、次の探索の前に料理しましょう。料理ごとに採掘を助ける形が違います。"],
    ],
    posterTitle: "掘ったトンネルを断面ポスターに保存",
    posterBody: "1日を終えると、その日に掘ったトンネルが温室の屋根から最深部まで9:16の断面ポスターになります。",
    posterCaps: ["{d}日目", "−{m}m"],
    appLine: "全5層・温室・33項目の図鑑はアプリで",
    appSub: "採掘・農作業・鍛冶はインターネット接続なしで遊べます。",
    nextLabel: "スタジオの次のアプリ",
    shotAlt: ["Lodaraのキャンプ：坑道の上の温室、櫓、溶鉱炉", "苔むす壌土層をランタンの灯りで採掘", "溶鉱炉と金床、4つの装備トラック", "温室の畑に古代の種を植える"],
    posterAlt: "Lodara断面ポスター、{d}日目、深さ{m}m",
    demo: {
      oil: "油", depth: "深さ", copper: "銅鉱石", iron: "鉄鉱石", pickaxe: "ツルハシ",
      hudCu: "銅", hudFe: "鉄",
      startTitle: "ランタンを灯そう",
      startBody: "採掘者の隣の岩をタップ、または長押しで掘ります。空いたマスをタップすると歩きます。鉱脈は灯りの端できらめきます。",
      startBtn: "採掘スタート",
      goUp: "地上へ",
      canvas: "Lodara 8×20坑道。タップまたは矢印キーで採掘者の隣を掘ります。",
      forgeTitle: "ミニ溶鉱炉",
      forgeRatio: "鉱石3 → インゴット1",
      ingotCopper: "銅インゴット", ingotIron: "鉄インゴット",
      posterBtn: "ポスターを作る",
      againBtn: "もう一度掘る",
      saveBtn: "PNGを保存",
      posterReady: "あなたの断面ポスター",
      i18n: {
        oil_s: "{s}秒",
        hint_dig: "採掘者の下の岩をタップ、または長押し。",
        toast_layer2: "粘板岩層：T1のツルハシで岩1つに6回。",
        toast_locked: "第3〜5層はアプリで遊べます。",
        toast_dry: "ランタンの油が切れました。ロープで引き上げます。",
        forge_smelting: "精錬中…",
        forge_up: "インゴット{n}個が完成。ツルハシが鋭くなりました。",
        forge_none: "鉱石3個でインゴット1個。次はもう少し掘ってみよう。",
        pick_tier: "ツルハシ T{a} → T{b}",
        live: "最大深度{m}m。銅鉱石{cu}、鉄鉱石{fe}。",
        poster_alt: "断面ポスター、{day}日目、深さ{m}m",
        poster_title: "ロダラ",
        poster_day: "{day}日目",
        poster_deepest: "最大深度",
        poster_unexplored: "??? 未踏",
        range: "{from}–{to}m",
      },
    },
  },
  es: {
    title: "Lodara — Juego de Minería y Forja 2D en el Navegador",
    desc: "Excava una mina de 8×20 a la luz del farol, funde cobre y hierro y guarda un póster de tu excavación. La app añade 5 capas y un invernadero.",
    kicker: "Excavar y Granja sin Internet",
    lead: "Enciende el farol y excava cinco capas de cueva. Funde el mineral en la superficie, forja un pico mejor y cultiva semillas antiguas en un invernadero al atardecer.",
    geo: "Lodara es un juego acogedor de minería y granja en 2D para iPhone y Android que se juega con una mano y en vertical. Excavas cinco capas subterráneas a la luz del farol, desde la Marga musgosa hasta el Núcleo de obsidiana, y cada expedición dura de 90 a 120 segundos. En el campamento de la superficie fundes el mineral, forjas un pico, un farol, una mochila y una cuerda mejores, y cultivas semillas antiguas en el invernadero. Excavar, cultivar y forjar funciona sin conexión a internet. Al cerrar cada día, tu túnel real se guarda como un póster de corte 9:16. En esta página puedes probar una mina de 8×20 con las dos primeras capas.",
    platforms: "iPhone y Android",
    status: "En pruebas",
    nav: { demo: "Demo", layers: "Capas", poster: "Pósteres", support: "Soporte" },
    demoTitle: "Prueba una mina de 8×20",
    demoSub: "Capas 1 y 2, 60 segundos de aceite.",
    keys: "Flechas + Espacio",
    layersTitle: "Un invernadero arriba, una mina abajo",
    layersBody: "En la superficie está tu campamento: el Invernadero del atardecer, un horno de ladrillo y un yunque. Debajo esperan cinco capas de roca, cada una más oscura, profunda y rica que la anterior.",
    badgeDemo: "Demo",
    badgeApp: "En la app",
    strata: ["Marga musgosa", "Pizarra y esquisto", "Caverna de geodas", "Bóveda de ámbar fósil", "Núcleo de obsidiana"],
    range: "{from}–{to} m",
    featTitle: "Qué haces en Lodara",
    feats: [
      ["Excava a la luz del farol", "Toca o mantén pulsado junto a tu minero para romper la roca. Saltan grietas y esquirlas, y las vetas brillan en el borde de la luz."],
      ["Cinco capas por explorar", "Marga musgosa con vetas de cobre, Pizarra y esquisto con hierro, la luminosa Caverna de geodas, la Bóveda de ámbar fósil y, al fondo, el Núcleo de obsidiana con su mineral estelar."],
      ["Funde y forja en el campamento", "Funde el mineral en lingotes y fórjalos en el yunque: un pico más afilado, un farol que dura más, una mochila más grande y una cuerda más rápida."],
      ["Cultiva en el invernadero", "Planta las semillas antiguas que encontraste y cocina la cosecha antes de tu próxima expedición. Cada plato ayuda de una forma distinta."],
    ],
    posterTitle: "Guarda tu túnel como póster de corte",
    posterBody: "Al cerrar cada día, tu túnel real se convierte en un póster de corte transversal 9:16, desde el techo del invernadero hasta tu punto más profundo.",
    posterCaps: ["Día {d}", "−{m} m"],
    appLine: "Las cinco capas, el invernadero y la colección de 33 entradas están en la app",
    appSub: "Excavar, cultivar y forjar funciona sin conexión a internet.",
    nextLabel: "Siguiente en el estudio",
    shotAlt: ["Campamento de Lodara: invernadero, castillete y horno sobre el pozo", "Excavando a la luz del farol en la Marga musgosa", "Horno y yunque con cuatro mejoras de equipo", "Plantando una semilla antigua en el invernadero"],
    posterAlt: "Póster de corte de Lodara, día {d}, {m} m de profundidad",
    demo: {
      oil: "Aceite", depth: "Profundidad", copper: "Mineral de cobre", iron: "Mineral de hierro", pickaxe: "Pico",
      hudCu: "Cobre", hudFe: "Hierro",
      startTitle: "Enciende el farol",
      startBody: "Toca o mantén pulsada la roca junto a tu minero para excavar. Toca un túnel abierto para caminar. Las vetas brillan en el borde de la luz.",
      startBtn: "Empezar a excavar",
      goUp: "Subir",
      canvas: "Mina de 8×20 de Lodara. Toca o usa las flechas para excavar junto al minero.",
      forgeTitle: "Mini horno",
      forgeRatio: "3 minerales → 1 lingote",
      ingotCopper: "Lingote de cobre", ingotIron: "Lingote de hierro",
      posterBtn: "Crear mi póster",
      againBtn: "Excavar otra vez",
      saveBtn: "Guardar PNG",
      posterReady: "Tu póster de corte",
      i18n: {
        oil_s: "{s} s",
        hint_dig: "Toca o mantén pulsada la roca bajo tu minero.",
        toast_layer2: "Pizarra y esquisto: 6 golpes por roca con un pico T1.",
        toast_locked: "Las capas 3 a 5 están en la app.",
        toast_dry: "El farol se quedó sin aceite. La cuerda te sube.",
        forge_smelting: "Fundiendo…",
        forge_up: "{n} lingotes listos. Tu pico está más afilado.",
        forge_none: "3 minerales hacen 1 lingote. La próxima vez excava un poco más.",
        pick_tier: "Pico T{a} → T{b}",
        live: "Máximo {m} m. Mineral de cobre {cu}, mineral de hierro {fe}.",
        poster_alt: "Póster de corte, día {day}, {m} m de profundidad",
        poster_title: "LODARA",
        poster_day: "DÍA {day}",
        poster_deepest: "MÁXIMO",
        poster_unexplored: "??? Sin explorar",
        range: "{from}–{to} m",
      },
    },
  },
  de: {
    title: "Lodara — 2D-Bergbau & Schmiede im Browser",
    desc: "Grabe im Laternenlicht durch eine 8×20-Mine, schmelze Kupfer und Eisen und speichere ein Querschnittsposter. Die App hat 5 Schichten und ein Gewächshaus.",
    kicker: "Graben, Schmieden, Gartenbau",
    lead: "Zünde die Laterne an und grabe dich durch fünf Höhlenschichten. Schmelze Erz an der Oberfläche, schmiede eine bessere Spitzhacke und zieh uralte Samen im Gewächshaus.",
    geo: "Lodara ist ein gemütliches 2D-Bergbau- und Farmspiel für iPhone und Android, gespielt mit einer Hand im Hochformat. Im Laternenlicht gräbst du dich durch fünf Schichten, vom Moosigen Lehm bis zum Obsidiankern; eine Tour dauert 90 bis 120 Sekunden. Im Lager an der Oberfläche schmilzt du Erz, schmiedest eine bessere Spitzhacke, Laterne, Ranzen und ein Seil und ziehst uralte Samen im Glashaus. Graben, Gärtnern und Schmieden funktionieren ohne Internetverbindung. Am Ende jedes Tages wird dein echter Tunnel als 9:16-Querschnittsposter gespeichert. Auf dieser Seite kannst du eine 8×20-Mine mit den ersten beiden Schichten ausprobieren.",
    platforms: "iPhone & Android",
    status: "Im Test",
    nav: { demo: "Demo", layers: "Schichten", poster: "Poster", support: "Support" },
    demoTitle: "Probiere eine 8×20-Mine",
    demoSub: "Schicht 1 und 2, 60 Sekunden Laternenöl.",
    keys: "Pfeiltasten + Leertaste",
    layersTitle: "Oben ein Glashaus, unten deine Mine",
    layersBody: "Oben liegt dein Lager mit dem Dämmerungs-Glashaus, dem Ziegelofen und dem Amboss. Darunter warten fünf Gesteinsschichten, jede dunkler, tiefer und reicher als die letzte.",
    badgeDemo: "Demo",
    badgeApp: "In der App",
    strata: ["Moosiger Lehm", "Schiefer & Tonstein", "Smaragd-Geodenhöhle", "Bernstein-Fossilgewölbe", "Obsidiankern"],
    range: "{from}–{to} m",
    featTitle: "Was du in Lodara machst",
    feats: [
      ["Graben im Laternenlicht", "Tippe neben deinen Bergmann oder halte gedrückt, um den Fels zu brechen. Risse laufen, Splitter fliegen, und am Rand des Lichts glitzern Erzadern."],
      ["Fünf Schichten", "Moosiger Lehm mit Kupferadern, Schiefer & Tonstein mit Eisen, die leuchtende Smaragd-Geodenhöhle, das Bernstein-Fossilgewölbe und ganz unten der Obsidiankern mit Sternerz."],
      ["Schmelzen und Schmieden im Lager", "Schmelze Erz zu Barren und schmiede auf dem Amboss eine schärfere Spitzhacke, eine länger brennende Laterne, einen größeren Ranzen und ein schnelleres Seil."],
      ["Anbau im Dämmerungs-Glashaus", "Pflanze die uralten Samen und koche die Ernte vor der nächsten Tour. Jedes Gericht hilft auf seine eigene Art."],
    ],
    posterTitle: "Dein Tunnel als Querschnittsposter",
    posterBody: "Am Ende jedes Tages wird dein echter Tunnel zu einem 9:16-Querschnittsposter, vom Gewächshausdach bis zum tiefsten Punkt.",
    posterCaps: ["Tag {d}", "−{m} m"],
    appLine: "Alle fünf Schichten, das Glashaus und die Sammlung mit 33 Einträgen gibt es in der App",
    appSub: "Graben, Gärtnern und Schmieden funktionieren ohne Internetverbindung.",
    nextLabel: "Als Nächstes im Studio",
    shotAlt: ["Lodara-Lager: Glashaus, Förderturm und Ofen über dem Schacht", "Graben im Laternenlicht im Moosigen Lehm", "Ofen und Amboss mit vier Ausrüstungsstufen", "Ein uralter Same wird im Glashaus gepflanzt"],
    posterAlt: "Lodara-Querschnittsposter, Tag {d}, {m} m tief",
    demo: {
      oil: "Öl", depth: "Tiefe", copper: "Kupfererz", iron: "Eisenerz", pickaxe: "Spitzhacke",
      hudCu: "Kupfer", hudFe: "Eisen",
      startTitle: "Zünde die Laterne an",
      startBody: "Tippe auf den Fels neben deinem Bergmann oder halte gedrückt, um zu graben. Tippe auf einen offenen Gang, um zu gehen. Erzadern glitzern am Rand des Lichts.",
      startBtn: "Graben starten",
      goUp: "Nach oben",
      canvas: "Lodara-Mine 8×20. Tippe oder nutze die Pfeiltasten, um neben dem Bergmann zu graben.",
      forgeTitle: "Mini-Ofen",
      forgeRatio: "3 Erz → 1 Barren",
      ingotCopper: "Kupferbarren", ingotIron: "Eisenbarren",
      posterBtn: "Poster erstellen",
      againBtn: "Nochmal graben",
      saveBtn: "PNG speichern",
      posterReady: "Dein Querschnittsposter",
      i18n: {
        oil_s: "{s} s",
        hint_dig: "Tippe auf den Fels unter deinem Bergmann oder halte gedrückt.",
        toast_layer2: "Schiefer & Tonstein: 6 Schläge pro Fels mit einer T1-Spitzhacke.",
        toast_locked: "Die Schichten 3 bis 5 gibt es in der App.",
        toast_dry: "Die Laterne ist leer. Das Seil zieht dich hoch.",
        forge_smelting: "Schmelzen…",
        forge_up: "{n} Barren fertig. Deine Spitzhacke wird schärfer.",
        forge_none: "3 Erz ergeben 1 Barren. Grabe beim nächsten Mal etwas länger.",
        pick_tier: "Spitzhacke T{a} → T{b}",
        live: "Tiefster Punkt {m} m. Kupfererz {cu}, Eisenerz {fe}.",
        poster_alt: "Querschnittsposter, Tag {day}, {m} m tief",
        poster_title: "LODARA",
        poster_day: "TAG {day}",
        poster_deepest: "TIEFSTER PUNKT",
        poster_unexplored: "??? Unerforscht",
        range: "{from}–{to} m",
      },
    },
  },
  "zh-hant": {
    title: "Lodara — 瀏覽器 2D 挖礦與鍛造遊戲",
    desc: "在提燈光下挖掘 8×20 坑道、冶煉銅與鐵並儲存挖掘剖面海報。App 版還有地下五層與地面溫室。",
    kicker: "地下五層採礦・鍛造・種植冒險",
    lead: "點亮提燈，向下挖穿五層地底。把礦石帶回地面熔爐冶煉、鍛造更好的十字鎬，再到暮光玻璃溫室種下古代種子。",
    geo: "Lodara 是一款在 iPhone 與 Android 上單手直式操作的 2D 挖礦與農場遊戲。你在提燈光下從苔蘚壤土層一路挖到黑曜石核心，每趟探索持續 90～120 秒。把礦石帶回地面營地冶煉，鍛造更好的十字鎬、提燈、背包與繩索，並在溫室種下古代種子，做成幫助下一趟探索的料理。挖礦、耕作與鍛造不需網路連線也能遊玩。每天收工時，當天實際挖出的隧道會存成 9:16 剖面海報。在這個頁面可以直接試玩前兩層的 8×20 坑道。",
    platforms: "iPhone・Android",
    status: "測試中",
    nav: { demo: "試玩", layers: "地層", poster: "海報", support: "支援" },
    demoTitle: "試玩 8×20 坑道",
    demoSub: "第一、二層，提燈油 60 秒。",
    keys: "方向鍵＋空白鍵",
    layersTitle: "地面是玻璃溫室，地底是你的礦坑",
    layersBody: "地面上是你的營地：暮光玻璃溫室、磚砌熔爐與鐵砧；地底下則有五層岩層，越往下越暗、越深，也越豐富。",
    badgeDemo: "試玩",
    badgeApp: "App 版",
    strata: ["苔蘚壤土層", "板岩頁岩層", "翡翠晶洞", "化石琥珀窖", "黑曜石核心"],
    range: "{from}–{to} 公尺",
    featTitle: "在 Lodara 裡做什麼",
    feats: [
      ["提燈下的挖掘", "點擊或長按礦工旁的格子來敲碎岩石。裂痕蔓延、碎片飛濺，礦脈在燈光邊緣閃爍。"],
      ["五層地底", "藏著銅礦脈的苔蘚壤土層、產鐵的板岩頁岩層、自己發光的翡翠晶洞、化石琥珀窖，以及最深處嵌著星礦的黑曜石核心。"],
      ["營地冶煉與鍛造", "用熔爐把礦石煉成錠，在鐵砧上鍛造更鋒利的十字鎬、更耐燒的提燈、更大的背包與更快的繩索。"],
      ["暮光玻璃溫室", "種下找到的古代種子，收成後在下一趟探索前做料理。每道料理以不同方式幫助挖掘。"],
    ],
    posterTitle: "把挖掘紀錄存成剖面海報",
    posterBody: "每天收工時，當天實際挖出的隧道會畫成從溫室屋頂到最深處的 9:16 剖面海報。",
    posterCaps: ["第 {d} 天", "−{m} 公尺"],
    appLine: "完整五層地底、溫室與 33 項圖鑑都在 App 版",
    appSub: "挖礦、耕作與鍛造不需網路連線也能遊玩。",
    nextLabel: "工作室的下一款 App",
    shotAlt: ["Lodara 營地：礦井上方的溫室、井架與熔爐", "在苔蘚壤土層用提燈光挖掘", "熔爐與鐵砧的四項裝備鍛造", "在溫室田裡種下古代種子"],
    posterAlt: "Lodara 剖面海報，第 {d} 天，深 {m} 公尺",
    demo: {
      oil: "燈油", depth: "深度", copper: "銅礦", iron: "鐵礦", pickaxe: "十字鎬",
      hudCu: "銅", hudFe: "鐵",
      startTitle: "點亮提燈",
      startBody: "點擊或長按礦工旁的岩石來挖掘。點擊已挖開的格子就會走過去。礦脈會在燈光邊緣閃爍。",
      startBtn: "開始挖掘",
      goUp: "回到地面",
      canvas: "Lodara 8×20 坑道。點擊或用方向鍵挖掘礦工旁的格子。",
      forgeTitle: "迷你熔爐",
      forgeRatio: "礦石 3 → 錠 1",
      ingotCopper: "銅錠", ingotIron: "鐵錠",
      posterBtn: "製作我的海報",
      againBtn: "再挖一次",
      saveBtn: "儲存 PNG",
      posterReady: "你的挖掘剖面海報",
      i18n: {
        oil_s: "{s} 秒",
        hint_dig: "點擊或長按礦工下方的岩石。",
        toast_layer2: "板岩頁岩層：T1 十字鎬每塊岩石要敲 6 下。",
        toast_locked: "第三到第五層在 App 版。",
        toast_dry: "提燈油用完了，繩索把你拉回地面。",
        forge_smelting: "冶煉中…",
        forge_up: "完成 {n} 塊錠，十字鎬變得更鋒利。",
        forge_none: "3 塊礦石煉成 1 塊錠，下次再多挖一點。",
        pick_tier: "十字鎬 T{a} → T{b}",
        live: "最深 {m} 公尺。銅礦 {cu}，鐵礦 {fe}。",
        poster_alt: "剖面海報，第 {day} 天，深 {m} 公尺",
        poster_title: "LODARA",
        poster_day: "第 {day} 天",
        poster_deepest: "最深",
        poster_unexplored: "??? 未探索",
        range: "{from}–{to} 公尺",
      },
    },
  },
};

// Gear and stratum names come straight from the app dictionary (translations.ts @ 5be2e8c).
const GEAR = {
  en: ["Pickaxe", "Lantern", "Satchel", "Rope"],
  ko: ["곡괭이", "랜턴", "배낭", "밧줄"],
  ja: ["ツルハシ", "ランタン", "リュック", "ロープ"],
  es: ["Pico", "Farol", "Mochila", "Cuerda"],
  de: ["Spitzhacke", "Laterne", "Ranzen", "Seil"],
  "zh-hant": ["十字鎬", "提燈", "背包", "繩索"],
};

const POSTERS = [
  { src: "/lodara/img/poster-1.webp", day: 0, m: 7 },
  { src: "/lodara/img/poster-2.webp", day: 3, m: 24 },
  { src: "/lodara/img/poster-3.webp", day: 9, m: 60 },
];
const SHOTS = ["/assets/screens/lodara-s1.webp", "/assets/screens/lodara-s2.webp", "/assets/screens/lodara-s3.webp", "/assets/screens/lodara-s4.webp"];

const APPLE_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z"/></svg>`;
const PLAY_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.1l-.1.1zm12.6 12.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1zm-12.5 7 9.9-5.6-3.2-3.2-6.7 8.8zm0-19.6 6.7 8.8 3.2-3.2-9.9-5.6z"/></svg>`;

function fill(str, params) {
  return Object.entries(params).reduce((s, [k, v]) => s.split(`{${k}}`).join(String(v)), str);
}

function fontPreloads(langKey) {
  const links = [];
  if (langKey === "ko") links.push("/lodara/fonts/gasoek-one-ko.woff2");
  else if (langKey === "ja") links.push("/lodara/fonts/murecho-800-ja.woff2");
  else links.push("/lodara/fonts/zilla-slab-700.woff2");
  return links.map((h) => `  <link rel="preload" href="${h}" as="font" type="font/woff2" crossorigin />`).join("\n");
}

function renderHeader(langKey, D, { onLanding }) {
  const nav = onLanding
    ? `        <a class="v3-nav__link" href="#demo">${escHtml(D.nav.demo)}</a>
        <a class="v3-nav__link" href="#layers">${escHtml(D.nav.layers)}</a>
        <a class="v3-nav__link v3-nav__link--desktop" href="#posters">${escHtml(D.nav.poster)}</a>
        <a class="v3-nav__link v3-nav__link--desktop" href="${supportPath("lodara", langKey)}">${escHtml(D.nav.support)}</a>`
    : `        <a class="v3-nav__link" href="${pagePath("lodara", langKey)}">${escHtml(D.nav.demo)}</a>
        <a class="v3-nav__link" href="${supportPath("lodara", langKey)}">${escHtml(D.nav.support)}</a>`;
  return `  <header class="v3-header v3-header--app">
    <div class="v3-container v3-header__inner">
      <div class="v3-crumb">
        <a class="v3-crumb__hub" href="${hubPath(langKey)}">
          ${renderBrandMarkSvg(22, "v3-brand__svg v3-crumb__mark")}
          <span>DevLuce</span>
        </a>
        <span class="v3-crumb__sep" aria-hidden="true">/</span>
        <a class="v3-crumb__app" href="${pagePath("lodara", langKey)}">
          <img class="v3-crumb__icon" src="/assets/icons/lodara-192.png" alt="" width="192" height="192" />
          <span>Lodara</span>
        </a>
      </div>
      <nav class="v3-nav" aria-label="Lodara navigation">
${nav}
      </nav>
    </div>
  </header>`;
}

function renderFooter(langKey, D, langBar) {
  const U = UI_COMMON[langKey];
  return `  <footer class="site-footer v3-footer">
    <div class="v3-container">
      <div class="v3-footer__grid v3-footer__grid--app">
        <div>
          <div class="v3-footer__brand">${renderBrandMarkSvg(20, "v3-footer__mark")}<span>Lodara · DevLuce Studio</span></div>
          <p class="v3-footer__tagline">${escHtml(D.kicker)}</p>
        </div>
        <div class="v3-footer__inline-links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privacyPath("lodara", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("lodara", langKey)}">${escHtml(U.support)}</a>
          <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
        </div>
      </div>
${langBar}
      <div class="site-footer__copy v3-footer__copy">
        <span>© 2026 DevLuce Studio.</span>
      </div>
    </div>
  </footer>`;
}

function renderDemo(langKey, D) {
  const X = D.demo;
  const gear = GEAR[langKey];
  const S = LD[langKey].strata;
  const i18n = {
    ...X.i18n,
    stratum_1: S[0],
    stratum_2: S[1],
    stratum_3: S[2],
    gear_pickaxe: gear[0],
    gear_lantern: gear[1],
    gear_satchel: gear[2],
    gear_rope: gear[3],
  };
  // JSON inside <script type="application/json"> — escape "<" so it can never close the tag.
  const i18nJson = JSON.stringify(i18n).replace(/</g, "\\u003c");
  return `        <div id="lodara-demo" class="dig ld-slab" data-phase="ready" data-img="/lodara/img/">
          <div class="dig__in ld-slab__in">
            <div class="dig__head">
              <div>
                <h2 class="dig__title" id="demo-title">${escHtml(D.demoTitle)}</h2>
                <p class="dig__sub">${escHtml(D.demoSub)}</p>
              </div>
            </div>
            <div class="dig__hud">
              <div class="dig__stat dig__stat--oil">
                <span class="dig__label">${escHtml(X.oil)}</span>
                <span class="dig__val"><span class="dig__bar"><i data-hud="oilbar"></i></span><b data-hud="oil">60</b></span>
              </div>
              <div class="dig__stat">
                <span class="dig__label">${escHtml(X.depth)}</span>
                <span class="dig__val"><b data-hud="depth">−0 m</b></span>
              </div>
              <div class="dig__stat">
                <span class="dig__label">${escHtml(X.hudCu)}</span>
                <span class="dig__val"><img src="/lodara/img/item-ore-copper.webp" alt="${escHtml(X.copper)}" width="96" height="96" /><b data-hud="copper">0</b></span>
              </div>
              <div class="dig__stat">
                <span class="dig__label">${escHtml(X.hudFe)}</span>
                <span class="dig__val"><img src="/lodara/img/item-ore-iron.webp" alt="${escHtml(X.iron)}" width="96" height="96" /><b data-hud="iron">0</b></span>
              </div>
            </div>
            <div class="dig__stage">
              <canvas tabindex="0" role="application" aria-roledescription="game" aria-label="${escHtml(X.canvas)}" width="384" height="576"></canvas>
              <div class="dig__toast" data-role="toast" role="status" hidden></div>
              <div class="dig__panel dig__panel--ready" data-panel="ready">
                <h3>${escHtml(X.startTitle)}</h3>
                <p>${escHtml(X.startBody)}</p>
                <button type="button" class="ld-btn" data-action="start">${escHtml(X.startBtn)}</button>
              </div>
              <div class="dig__panel dig__panel--forge" data-panel="forge" hidden>
                <h3>${escHtml(X.forgeTitle)}</h3>
                <p class="ld-mono">${escHtml(X.forgeRatio)}</p>
                <div class="dig__forge">
                  <div class="dig__row"><img src="/lodara/img/item-ore-copper.webp" alt="${escHtml(X.copper)}" width="96" height="96" /><span>${escHtml(X.copper)}</span><b data-f="ore-copper">0</b><span class="dig__arrow" aria-hidden="true">→</span><img src="/lodara/img/item-ingot-copper.webp" alt="${escHtml(X.ingotCopper)}" width="96" height="96" /><b data-f="bar-copper">0</b></div>
                  <div class="dig__row"><img src="/lodara/img/item-ore-iron.webp" alt="${escHtml(X.iron)}" width="96" height="96" /><span>${escHtml(X.iron)}</span><b data-f="ore-iron">0</b><span class="dig__arrow" aria-hidden="true">→</span><img src="/lodara/img/item-ingot-iron.webp" alt="${escHtml(X.ingotIron)}" width="96" height="96" /><b data-f="bar-iron">0</b></div>
                </div>
                <p class="dig__tier" data-f="tier" aria-live="polite"></p>
                <p data-f="note" aria-live="polite"></p>
                <div class="dig__actions" data-f="actions" hidden>
                  <button type="button" class="ld-btn" data-action="poster">${escHtml(X.posterBtn)}</button>
                  <button type="button" class="ld-btn ld-btn--ghost" data-action="again">${escHtml(X.againBtn)}</button>
                </div>
              </div>
              <div class="dig__panel dig__panel--poster" data-panel="poster" hidden>
                <h3>${escHtml(X.posterReady)}</h3>
                <img class="dig__poster" src="/lodara/img/poster-1.webp" alt="" width="540" height="960" />
                <div class="dig__actions">
                  <a class="ld-btn" data-role="save" href="#demo" download="lodara-poster.png">${escHtml(X.saveBtn)}</a>
                  <button type="button" class="ld-btn ld-btn--ghost" data-action="again">${escHtml(X.againBtn)}</button>
                </div>
                <p class="dig__bridge">${escHtml(D.appLine)}</p>
              </div>
            </div>
            <div class="dig__foot">
              <button type="button" class="ld-btn ld-btn--ghost" data-action="go-up" data-role="go-up" disabled>↑ ${escHtml(X.goUp)}</button>
              <span class="dig__keys">${escHtml(D.keys)}</span>
              <span class="dig__tier">${escHtml(X.pickaxe)} <b data-hud="tier">T1</b></span>
            </div>
            <p class="sr-only" data-role="live" aria-live="polite"></p>
          </div>
          <script type="application/json" id="lodara-i18n">${i18nJson}</script>
        </div>`;
}

function jsonLdFor(langKey, D) {
  const langObj = LANG_MAP[langKey];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/icon-512.png`, width: 512, height: 512 },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: SUPPORT_EMAIL,
          availableLanguage: ["en", "ko", "ja", "es", "de", "zh-Hant"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: "DevLuce Studio",
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": ["SoftwareApplication", "VideoGame"],
        "@id": `${SITE_ORIGIN}/lodara/#app`,
        name: "Lodara",
        alternateName: ["로다라", "ロダラ"],
        applicationCategory: "GameApplication",
        applicationSubCategory: "Adventure",
        gamePlatform: ["iOS", "Android"],
        operatingSystem: "iOS 15.1+, Android 10+",
        inLanguage: langObj.hreflang,
        description: D.geo,
        url: fullUrl("lodara", langKey),
        image: OG_IMAGE(langKey),
        author: { "@id": `${SITE_ORIGIN}/#organization` },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        contentRating: "4+",
      },
    ],
  };
}

function headCommon({ langKey, title, desc, canonical, hreflangBlock, ogImage, ogType = "website" }) {
  return `  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}" />
  <meta name="theme-color" content="#15100D" />
  <meta name="color-scheme" content="dark" />
  <link rel="canonical" href="${canonical}" />
${hreflangBlock}
${renderStudioLangScript()}
${renderStudioFaviconLinks()}
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(title)}" />
  <meta property="og:description" content="${escHtml(desc)}" />
  <meta property="og:url" content="${canonical}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(title)}" />
  <meta name="twitter:description" content="${escHtml(desc)}" />
  <meta name="twitter:image" content="${ogImage}" />
${fontPreloads(langKey)}
${renderStudioSharedCss()}
  <link rel="stylesheet" href="/lodara/styles.css" />`;
}

export function renderLodara(langKey) {
  const D = LD[langKey];
  const langObj = LANG_MAP[langKey];
  const canonical = fullUrl("lodara", langKey);
  const jsonLd = jsonLdFor(langKey, D);

  const strataHtml = STRATA.map((s, i) => {
    const bg = s.tile ? ` background-image:url(/lodara/img/${s.tile}.webp);` : "";
    const ore = s.ore
      ? `<span class="ld-stratum__ore"><img src="/lodara/img/${s.ore}.webp" alt="" width="96" height="96" style="width:20px;height:20px" />${escHtml(i === 0 ? D.demo.copper : D.demo.iron)}</span> `
      : "";
    const badge = s.demo
      ? `<span class="ld-badge ld-badge--demo">${escHtml(D.badgeDemo)}</span>`
      : `<span class="ld-badge ld-badge--app">${escHtml(D.badgeApp)}</span>`;
    return `            <li class="ld-stratum${s.demo ? "" : " is-app"}" style="--st-base:${s.base};--st-glow:${s.glow};${bg}">
              <span><span class="ld-stratum__name">${escHtml(D.strata[i])}</span><span class="ld-stratum__range">${escHtml(fill(D.range, { from: s.from, to: s.to }))}</span></span>
              <span>${ore}${badge}</span>
            </li>`;
  }).join("\n");

  const featsHtml = D.feats
    .map(
      ([h, p], i) => `          <article class="ld-feat ld-slab">
            <div class="ld-slab__in">
              <figure class="ld-phone"><img src="${SHOTS[i]}" alt="${escHtml(D.shotAlt[i])}" width="460" height="1000" loading="lazy" decoding="async" /></figure>
              <div>
                <span class="ld-feat__n">0${i + 1}</span>
                <h3>${escHtml(h)}</h3>
                <p>${escHtml(p)}</p>
              </div>
            </div>
          </article>`
    )
    .join("\n");

  const postersHtml = POSTERS.map(
    (p) => `          <li>
            <figure class="ld-poster">
              <img src="${p.src}" alt="${escHtml(fill(D.posterAlt, { d: p.day, m: p.m }))}" width="540" height="960" loading="lazy" decoding="async" />
              <figcaption>${escHtml(fill(D.posterCaps[0], { d: p.day }))} · <b>${escHtml(fill(D.posterCaps[1], { m: p.m }))}</b></figcaption>
            </figure>
          </li>`
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${headCommon({ langKey, title: D.title, desc: D.desc, canonical, hreflangBlock: renderHreflangTags("lodara"), ogImage: OG_IMAGE(langKey) })}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body class="v3-app-page ld-page" data-app-skin="lodara">
  <a class="skip-link" href="#main">${escHtml(UI_COMMON[langKey].skip)}</a>

${renderHeader(langKey, D, { onLanding: true })}

  <main id="main">
    <section class="ld-hero" id="demo" aria-labelledby="ld-h1">
      <div class="ld-wrap ld-hero__grid">
        <div class="ld-hero__copy">
          <p class="ld-kicker">${escHtml(D.kicker)}</p>
          <h1 class="ld-title" id="ld-h1"><img src="/assets/icons/lodara-192.png" alt="" width="192" height="192" fetchpriority="high" />Lodara</h1>
          <p class="ld-lead">${escHtml(D.lead)}</p>
          <p class="ld-geo">${escHtml(D.geo)}</p>
          <ul class="ld-meta">
            <li class="ld-chip">${APPLE_SVG}${PLAY_SVG}<span>${escHtml(D.platforms)}</span></li>
            <li class="ld-chip ld-chip--status"><span>${escHtml(D.status)}</span></li>
          </ul>
        </div>
${renderDemo(langKey, D)}
      </div>
    </section>

    <section class="ld-band" id="layers" aria-labelledby="layers-h">
      <div class="ld-wrap ld-cut">
        <div>
          <div class="ld-surface" aria-hidden="true">
            <img class="is-house" src="/lodara/img/surface-glasshouse.webp" alt="" width="288" height="480" loading="lazy" decoding="async" />
            <img class="is-frame" src="/lodara/img/surface-headframe.webp" alt="" width="192" height="480" loading="lazy" decoding="async" />
            <img class="is-forge" src="/lodara/img/surface-forge.webp" alt="" width="320" height="480" loading="lazy" decoding="async" />
          </div>
          <ol class="ld-strata">
${strataHtml}
          </ol>
        </div>
        <div class="ld-band__head">
          <h2 class="ld-h2" id="layers-h">${escHtml(D.layersTitle)}</h2>
          <p>${escHtml(D.layersBody)}</p>
        </div>
      </div>
    </section>

    <section class="ld-band" id="features" aria-labelledby="features-h">
      <div class="ld-wrap">
        <div class="ld-band__head">
          <h2 class="ld-h2" id="features-h">${escHtml(D.featTitle)}</h2>
        </div>
        <div class="ld-feats">
${featsHtml}
        </div>
      </div>
    </section>

    <section class="ld-band" id="posters" aria-labelledby="posters-h">
      <div class="ld-wrap">
        <div class="ld-band__head">
          <h2 class="ld-h2" id="posters-h">${escHtml(D.posterTitle)}</h2>
          <p>${escHtml(D.posterBody)}</p>
        </div>
        <ul class="ld-posters">
${postersHtml}
        </ul>
      </div>
    </section>

    <section class="ld-band" aria-labelledby="app-h">
      <div class="ld-wrap">
        <div class="ld-app ld-slab">
          <div class="ld-slab__in">
            <div>
              <h2 class="ld-app__line" id="app-h">${escHtml(D.appLine)}</h2>
              <p class="ld-app__sub">${escHtml(D.appSub)}</p>
              <ul class="ld-meta">
                <li class="ld-chip">${APPLE_SVG}<span>iPhone</span></li>
                <li class="ld-chip">${PLAY_SVG}<span>Android</span></li>
                <li class="ld-chip ld-chip--status"><span>${escHtml(D.status)}</span></li>
              </ul>
            </div>
            <img class="ld-app__icon" src="/assets/icons/lodara.png" alt="Lodara" width="512" height="512" loading="lazy" decoding="async" />
          </div>
        </div>
        <div class="ld-next">
          <a class="ld-next__app" href="${pagePath("celrik", langKey)}"><span>${escHtml(D.nextLabel)}</span><img src="/assets/icons/celrik-192.png" alt="" width="192" height="192" loading="lazy" decoding="async" /><span>Celrik</span></a>
          <span class="ld-next__legal"><a href="${privacyPath("lodara", langKey)}">${escHtml(UI_COMMON[langKey].privacyPolicy)}</a><a href="${supportPath("lodara", langKey)}">${escHtml(UI_COMMON[langKey].support)}</a></span>
        </div>
      </div>
    </section>
  </main>

${renderFooter(langKey, D, renderFooterLangBar("lodara", langKey))}
  <script src="/lodara/lodara-demo.js" defer></script>
</body>
</html>
`;
}

/* ---------------- privacy & support (EN with a Japanese section, KO) ---------------- */

const POLICY = {
  privacy: {
    en: {
      title: "Privacy Policy — Lodara",
      desc: "How Lodara handles data: progress stays on your device, no account, G-rated AdMob ads with consent, and a browser demo that uploads nothing.",
      h1: "Lodara Privacy Policy",
      lead: "Lodara (com.devluce.lodara) is a 2D mining and farming game from DevLuce Studio. Your progress lives on your device. There is no account and no sign-in.",
      meta: "Effective December 10, 2026 · DevLuce Studio",
      body: `
        <h2>1. What stays on your device</h2>
        <p>Your gear, camp, greenhouse beds, collection and each day's shaft are saved in a local database on your phone. Lodara has no server of its own and does not upload your progress. You can export a JSON backup and restore it in Settings, and you can reset all progress there too.</p>
        <h2>2. Photos</h2>
        <p>Lodara asks for permission to add an image to your photo library only when you tap Save on a cross-section poster. It only writes the poster. It does not read or browse the photos already on your device.</p>
        <h2>3. Ads and consent</h2>
        <p>Lodara shows ads through Google AdMob with the content rating set to G. There are no banners or full-screen ads while you dig or work in the greenhouse. Full-screen ads may appear when you return from a trip or end a day, with a cooldown between them. Reward videos play only when you choose to watch one.</p>
        <p>Where consent is required (for example in the EEA, the UK and Switzerland), Lodara shows Google's consent form before ads load. You can change your choice any time under Settings › Ad privacy options. On iPhone, App Tracking Transparency controls whether ads may use your device's advertising identifier.</p>
        <h2>4. Usage statistics</h2>
        <p>Lodara sends anonymous gameplay events to Google Analytics for Firebase, such as a trip starting, a poster being saved or a gear upgrade. These events carry no name, email address or contact details, and we use them only to find problems and improve the game.</p>
        <h2>5. Web demo on this site</h2>
        <p>The 8×20 demo on <a href="/lodara/">devluce-studio.web.app/lodara/</a> runs entirely in your browser. The poster PNG is drawn on your device and is never uploaded. This site sets no cookies and loads no ad or analytics scripts. If you pick a language in the footer, your browser remembers that choice in local storage on your device.</p>
        <h2>6. Children</h2>
        <p>Lodara is rated 4+ and does not knowingly collect personal information from children.</p>
        <h2>7. Contact</h2>
        <p>Questions about privacy: <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>. More help is on the <a href="/lodara/support/">support page</a>.</p>`,
      ja: `
        <h2>日本語の概要</h2>
        <p>Lodara（ロダラ）は、アカウントもログインも不要な2D採掘＆農園ゲームです。進行データは端末内のデータベースに保存され、サーバーには送信されません。設定からJSONバックアップの書き出しと復元ができます。</p>
        <p>写真ライブラリへのアクセスは、断面ポスターの保存をタップしたときにポスターを書き込むためだけに使い、既存の写真を読み取ることはありません。広告はGoogle AdMob（コンテンツレーティングG）で、採掘中と温室作業中は表示されません。地域の規則に応じて同意画面を表示し、設定の「広告のプライバシー」からいつでも変更できます。匿名のプレイイベントをGoogle Analytics for Firebaseで集計しますが、氏名や連絡先は含みません。</p>
        <p>このサイトのブラウザ体験版は端末内だけで動作し、Cookieを使わず、ポスター画像もアップロードしません。お問い合わせ：<a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></p>`,
    },
    ko: {
      title: "개인정보처리방침 — Lodara",
      desc: "Lodara의 데이터 처리 방식: 진행은 기기에만 저장되고 계정이 없으며, 동의를 거친 G 등급 AdMob 광고와 아무것도 업로드하지 않는 웹 체험판.",
      h1: "Lodara 개인정보처리방침",
      lead: "Lodara(로다라, com.devluce.lodara)는 DevLuce Studio의 2D 채광·농장 게임입니다. 진행 데이터는 기기에만 저장되며 계정이나 로그인이 없습니다.",
      meta: "시행일 2026년 12월 10일 · DevLuce Studio",
      body: `
        <h2>1. 기기에 저장되는 정보</h2>
        <p>장비, 캠프, 온실 밭, 도감, 그날의 갱도는 휴대폰 안의 로컬 데이터베이스에 저장됩니다. Lodara는 자체 서버가 없고 진행 데이터를 업로드하지 않습니다. 설정에서 JSON 백업을 내보내고 복원할 수 있으며, 전체 진행 초기화도 할 수 있습니다.</p>
        <h2>2. 사진</h2>
        <p>단면 포스터에서 저장을 눌렀을 때만 사진 보관함에 이미지를 추가할 권한을 요청합니다. 포스터를 저장만 하고, 기기에 있는 기존 사진을 읽거나 열람하지 않습니다.</p>
        <h2>3. 광고와 동의</h2>
        <p>Lodara는 콘텐츠 등급을 G로 설정한 Google AdMob 광고를 표시합니다. 채굴 중이나 온실 작업 중에는 배너도 전면 광고도 나오지 않습니다. 전면 광고는 탐사에서 돌아오거나 하루를 마감할 때 쿨다운을 두고 나올 수 있습니다. 보상형 영상은 직접 선택했을 때만 재생됩니다.</p>
        <p>동의가 필요한 지역(EEA, 영국, 스위스 등)에서는 광고를 불러오기 전에 Google 동의 화면을 보여 줍니다. 설정 › 광고 개인정보 옵션에서 언제든 바꿀 수 있습니다. 아이폰에서는 앱 추적 투명성(ATT) 설정에 따라 광고 식별자 사용 여부가 정해집니다.</p>
        <h2>4. 사용 통계</h2>
        <p>탐사 시작, 포스터 저장, 장비 강화 같은 익명 플레이 이벤트를 Google Analytics for Firebase로 보냅니다. 이름, 이메일, 연락처는 포함되지 않으며 문제를 찾고 게임을 다듬는 데에만 씁니다.</p>
        <h2>5. 이 사이트의 웹 체험판</h2>
        <p><a href="/lodara/ko/">devluce-studio.web.app/lodara/ko/</a>의 8×20 체험판은 브라우저 안에서만 동작합니다. 포스터 PNG는 기기에서 그려지며 업로드되지 않습니다. 이 사이트는 쿠키를 쓰지 않고 광고·분석 스크립트를 불러오지 않습니다. 푸터에서 언어를 고르면 그 선택이 브라우저의 로컬 저장소에 기억됩니다.</p>
        <h2>6. 아동</h2>
        <p>Lodara는 4세 이상 등급이며 아동의 개인정보를 의도적으로 수집하지 않습니다.</p>
        <h2>7. 문의</h2>
        <p>개인정보 관련 문의: <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>. 다른 도움말은 <a href="/lodara/ko/support/">고객지원 페이지</a>에 있습니다.</p>`,
    },
  },
  support: {
    en: {
      title: "Support — Lodara",
      desc: "Help for Lodara: offline play, the lantern oil and rope, saving cross-section posters, JSON backup and restore, and how to reach DevLuce Studio.",
      h1: "Lodara Support",
      lead: "Something not working, or a question about digging, the greenhouse or your poster? Write to us and we will get back to you.",
      meta: "Email: " + SUPPORT_EMAIL,
      body: `
        <h2>Contact</h2>
        <p>Email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>. It helps to include your device model, iOS or Android version, the app version (Settings, bottom of the screen) and what you were doing when the problem happened.</p>
        <h2>Common questions</h2>
        <h3>Do I need an internet connection?</h3>
        <p>No. Digging, farming and forging all work offline. Ads need a connection to load.</p>
        <h3>My lantern ran out underground. What happens?</h3>
        <p>Climbing back up with the rope costs oil, so watch the return mark. If the oil runs too low, you can watch an optional Emergency Rope video to come back with your whole satchel, or head up and lose half of the ore you were carrying.</p>
        <h3>Where is my cross-section poster?</h3>
        <p>When you end a day, the settlement screen draws your tunnel as a 9:16 poster. Tap Save to add it to your photo library, or share it directly.</p>
        <h3>How do I back up or move my progress?</h3>
        <p>Open Settings and export a JSON backup. On the new device, choose Restore JSON and pick that file.</p>
        <h3>How do I start over?</h3>
        <p>Settings › Reset all progress. Hold the button for 1.5 seconds. You can undo for 10 seconds afterwards.</p>
        <h3>What is in the web demo?</h3>
        <p>The demo on <a href="/lodara/">this site</a> is an 8×20 mine with the first two layers, copper and iron, a mini furnace and a poster you can save. The app has all five layers, the greenhouse, the forge tracks and the 33-entry collection.</p>
        <h2>Availability</h2>
        <p>Lodara is in testing for iPhone and Android. It supports English, Korean, Japanese, Spanish, German and Traditional Chinese.</p>`,
      ja: `
        <h2>日本語サポート</h2>
        <p>お問い合わせは <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> まで。端末名、OSのバージョン、アプリのバージョン（設定画面の下部）、起きたことを書いていただけると助かります。</p>
        <p>採掘・農作業・鍛冶はオフラインで遊べます（広告の読み込みには接続が必要です）。進行データは設定からJSONバックアップとして書き出し、別の端末で「JSONを復元」から読み込めます。断面ポスターは1日の終わりの精算画面で保存できます。</p>`,
    },
    ko: {
      title: "고객지원 — Lodara",
      desc: "Lodara 도움말: 오프라인 플레이, 랜턴 기름과 밧줄, 단면 포스터 저장, JSON 백업과 복원, DevLuce Studio 문의 방법.",
      h1: "Lodara 고객지원",
      lead: "잘 안 되는 부분이 있거나 채굴, 온실, 포스터에 대해 궁금한 점이 있으면 메일을 보내 주세요.",
      meta: "이메일: " + SUPPORT_EMAIL,
      body: `
        <h2>문의</h2>
        <p><a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>로 보내 주세요. 기기 모델, iOS·안드로이드 버전, 앱 버전(설정 화면 맨 아래), 문제가 생겼을 때 하던 일을 함께 적어 주시면 빨리 확인할 수 있습니다.</p>
        <h2>자주 묻는 질문</h2>
        <h3>인터넷 연결이 필요한가요?</h3>
        <p>아니요. 채굴, 농사, 단조는 모두 오프라인에서 됩니다. 광고를 불러올 때만 연결이 필요합니다.</p>
        <h3>지하에서 랜턴 기름이 떨어지면 어떻게 되나요?</h3>
        <p>밧줄로 올라가는 데에도 기름이 들어서 귀환선을 잘 봐야 합니다. 기름이 모자라면 원할 때만 보는 비상 귀환 밧줄 영상을 보고 배낭을 그대로 가져오거나, 그냥 올라가면서 들고 있던 광석의 절반을 잃게 됩니다.</p>
        <h3>단면 포스터는 어디에 있나요?</h3>
        <p>하루를 마감하면 정산 화면에서 그날 판 갱도가 9:16 포스터로 그려집니다. 저장을 누르면 사진 보관함에 추가되고, 바로 공유할 수도 있습니다.</p>
        <h3>진행을 백업하거나 옮기려면?</h3>
        <p>설정에서 JSON 백업을 내보내세요. 새 기기에서 JSON 복원을 누르고 그 파일을 고르면 됩니다.</p>
        <h3>처음부터 다시 하려면?</h3>
        <p>설정 › 전체 진행 초기화에서 버튼을 1.5초 누르세요. 초기화 후 10초 동안 되돌릴 수 있습니다.</p>
        <h3>웹 체험판에는 무엇이 있나요?</h3>
        <p><a href="/lodara/ko/">이 사이트의 체험판</a>은 1·2지층의 8×20 갱도, 구리와 철, 미니 용광로, 저장할 수 있는 포스터로 이루어져 있습니다. 앱에는 5지층 전체, 온실, 단조 트랙, 33종 도감이 있습니다.</p>
        <h2>출시 상태</h2>
        <p>Lodara는 아이폰과 안드로이드에서 테스트 중입니다. 영어, 한국어, 일본어, 스페인어, 독일어, 번체 중국어를 지원합니다.</p>`,
    },
  },
};

export function renderLodaraPolicy(section, langKey) {
  const P = POLICY[section][langKey];
  const D = LD[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const enUrl = `${SITE_ORIGIN}/lodara/${section}/`;
  const koUrl = `${SITE_ORIGIN}/lodara/ko/${section}/`;
  const canonical = langKey === "ko" ? koUrl : enUrl;
  const hreflangBlock = [
    `  <link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `  <link rel="alternate" hreflang="ko" href="${koUrl}" />`,
    `  <link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
  ].join("\n");
  const crumbName = section === "privacy" ? U.privacyPolicy : U.support;
  const jaBlock = P.ja ? `\n        <section class="ld-doc__alt" lang="ja">${P.ja}\n        </section>` : "";
  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${headCommon({ langKey, title: P.title, desc: P.desc, canonical, hreflangBlock, ogImage: OG_IMAGE(langKey), ogType: "article" })}
</head>
<body class="v3-app-page ld-page" data-app-skin="lodara">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

${renderHeader(langKey, D, { onLanding: false })}

  <main id="main" class="ld-doc">
    <div class="ld-wrap">
      <article class="ld-doc__in">
        <ol class="ld-crumbs">
          <li><a href="${hubPath(langKey)}">DevLuce</a></li>
          <li><a href="${pagePath("lodara", langKey)}">Lodara</a></li>
          <li><span aria-current="page">${escHtml(crumbName)}</span></li>
        </ol>
        <h1>${escHtml(P.h1)}</h1>
        <p class="ld-lead">${escHtml(P.lead)}</p>
        <p class="ld-doc__meta">${escHtml(P.meta)}</p>${P.body}${jaBlock}
      </article>
    </div>
  </main>

${renderFooter(langKey, D, renderFooterLangBar("lodara", langKey, { koOnly: true, section }))}
</body>
</html>
`;
}

/** Strings set in the display face (headings + poster title/day) — used to subset the self-hosted fonts. */
export function lodaraDisplayText(langKey) {
  const D = LD[langKey];
  const X = D.demo;
  const parts = ["Lodara", D.demoTitle, D.layersTitle, D.featTitle, ...D.feats.map((f) => f[0]), D.posterTitle, D.appLine,
    X.startTitle, X.forgeTitle, X.posterReady, X.i18n.poster_title, X.i18n.poster_day, "0123456789"];
  if (langKey === "en" || langKey === "ko") parts.push(POLICY.privacy[langKey].h1, POLICY.support[langKey].h1);
  return parts.join(" ");
}
