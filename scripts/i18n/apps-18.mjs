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
 * 25. POKBI (App #26 — iPhone-Only Dynamic Island, StandBy & Tactile Pocket Pet)
 * ============================================================ */
const PK_DATA = {
  en: {
    appName: "Pokbi: Island & StandBy Pet",
    altName: "Pokbi — 아일랜드 & 잠금화면 포켓 펫",
    webToolName: "Pokbi 60-Second Browser Pet Hatch & Dynamic Island Preview",
    title: "Pokbi — Dynamic Island, StandBy & Pocket Pet for iPhone",
    desc: "Hatch a tactile pocket pet in 15 seconds. Care from iPhone Dynamic Island, Lock Screen, Home Widgets, and StandBy. Try the 60s local browser preview.",
    ogDesc: "Tap the mint LCD egg 3 times to hatch your companion locally, test Feed/Pet/8h Walk keys, switch Dynamic Island & StandBy surfaces, and save a 9:16 PNG.",
    navTool: "60s Preview",
    toolTitle: "60-Second Browser Pet Hatch & Surface Preview",
    pillLocal: "0 BYTES UPLOADED",
    pillCanvas: "MINT LCD · ISLAND · STANDBY",
    toolSub: "Tap the mint LCD egg three times to hatch a pocket pet, care with the 3 rubber keys, preview Dynamic Island, StandBy, and Home Widgets live, and save a 9:16 PNG locally.",
    btnSoundOff: "Sound Off",
    btnReset: "Reset Egg",
    surfShell: "Shell LCD",
    surfIsland: "Dynamic Island",
    surfStandby: "StandBy",
    surfWidget: "Home Widget",
    statusInit: "Tap egg (0/3) · 0B uploaded",
    keyFeed: "Feed",
    keyPet: "Hatch",
    keyWalk: "8h Walk",
    stageHint: "Tap the egg 3 times on the mint LCD or press the center rose key · 0B leaves your browser",
    labelFullness: "Fullness",
    labelMood: "Mood",
    labelSpecies: "Pocket Pet (6 of 12)",
    spMochi: "Mochi Cat",
    spYuzu: "Yuzu Duck",
    spShiba: "Bean Shiba",
    spBunny: "Star Bunny",
    spFrog: "Matcha Frog",
    spOwl: "Galaxy Owl",
    labelHat: "Costume Hat",
    hatNone: "None",
    hatBeret: "Beret",
    hatRibbon: "Ribbon",
    hatCrown: "Crown",
    hatSprout: "Sprout",
    hatSunglasses: "Shades",
    hatWizard: "Wizard",
    labelRoom: "Pixel Room",
    roomMint: "Mint Studio",
    roomSunlit: "Sunlit Window",
    roomStarlight: "Starlight Camp",
    btnExportCard: "Save 9:16 Pet Card PNG",
    exportNote: "Renders a 720×1280 9:16 pet card directly in browser memory via HTML5 Canvas (0B uploaded).",
    bridgeCopy: "Bring your hatched pet to real iPhone Dynamic Island & Lock Screen 1-tap care, StandBy nightstand mode, 5 CoreHaptics waveforms, 3 sixty-second mini-games, and all 12 pets on iOS 17+.",
    bridgeCta: "iPhone Guide & Support",
    geoBody: "Pokbi (com.devluce.pokbi) is a native iPhone-only (iOS 17.0+) interactive pocket pet companion built for Dynamic Island, Lock Screen Live Activities, Home Screen Small and Medium widgets, StandBy mint-phosphor nightstand mode, and CoreHaptics. Tap a pulsing egg three times to hatch in 15 seconds, care directly from Dynamic Island or Lock Screen with Feed and Pet buttons, send companions on 8-hour walks for return gifts, play 3 one-hand 60-second tactile mini-games, raise 12 original pets across 4 evolution stages with 12 costumes and 6 rooms, and keep an offline Growth Journal with 4-second Undo, 9:16 share cards, and local JSON backup.",
  },
  ko: {
    appName: "Pokbi — 아일랜드 & 잠금화면 포켓 펫",
    altName: "Pokbi: Island & StandBy Pet",
    webToolName: "Pokbi 브라우저 60초 포켓 펫 부화 & 아일랜드·StandBy 프리뷰",
    title: "Pokbi — iPhone Dynamic Island · StandBy 촉각 포켓 펫",
    desc: "15초 만에 알에서 깨어나는 iPhone 순정 포켓 펫. Dynamic Island·잠금화면 1탭 돌봄, StandBy 펫 룸, 5종 정밀 촉각을 브라우저 60초 프리뷰로 체험하세요.",
    ogDesc: "서버 전송 0바이트 — 브라우저 민트 LCD 알을 3번 탭해 포켓 펫을 부화하고, Dynamic Island·StandBy·홈 위젯 실기 배치와 9:16 PNG 카드를 바로 체험하세요.",
    navTool: "60초 프리뷰",
    toolTitle: "브라우저 60초 포켓 펫 부화 & 아일랜드·StandBy 프리뷰",
    pillLocal: "서버 전송 0B",
    pillCanvas: "민트 LCD · 아일랜드 · STANDBY",
    toolSub: "민트 LCD 속 알을 3번 탭해 포켓 펫을 부화시키고, 러버 3키로 먹이·쓰다듬기·8시간 산책을 체험하며 Dynamic Island·StandBy·홈 위젯과 9:16 PNG 저장을 로컬에서 바로 확인하세요.",
    btnSoundOff: "소리 꺼짐",
    btnReset: "알 초기화",
    surfShell: "쉘 LCD",
    surfIsland: "Dynamic Island",
    surfStandby: "StandBy",
    surfWidget: "홈 위젯",
    statusInit: "알 탭 (0/3) · 서버 전송 0B",
    keyFeed: "먹이",
    keyPet: "부화",
    keyWalk: "8시간 산책",
    stageHint: "민트 LCD 위 알을 3번 탭하거나 가운데 로즈 키를 눌러 부화 · 외부 서버 전송 0바이트",
    labelFullness: "포만감",
    labelMood: "기분",
    labelSpecies: "포켓 펫 선택 (12종 중 6종)",
    spMochi: "모찌냥",
    spYuzu: "유자덕",
    spShiba: "콩시바",
    spBunny: "별토끼",
    spFrog: "말차개굴",
    spOwl: "은하부엉",
    labelHat: "코스튬 모자",
    hatNone: "없음",
    hatBeret: "베레모",
    hatRibbon: "리본",
    hatCrown: "왕관",
    hatSprout: "새싹",
    hatSunglasses: "선글라스",
    hatWizard: "마법사",
    labelRoom: "픽셀 룸 배경",
    roomMint: "민트 스튜디오",
    roomSunlit: "햇살 창가",
    roomStarlight: "별빛 캠프",
    btnExportCard: "9:16 펫 카드 PNG 저장",
    exportNote: "720×1280 세로 9:16 펫 인증 카드를 HTML5 Canvas로 브라우저 안에서 즉시 저장합니다(서버 전송 0B).",
    bridgeCopy: "28Hz 골골송 정밀 촉각 햅틱, 12종 오리지널 펫과 4단계 진화, 실제 iPhone Dynamic Island·잠금화면 8시간 산책과 60초 미니게임 3종은 iOS 17+ 앱에서 만나보세요.",
    bridgeCta: "iPhone 가이드 · 지원",
    geoBody: "Pokbi(com.devluce.pokbi)는 iPhone 전용(iOS 17.0+) 순정 SwiftUI 포켓 펫 동반자 앱입니다. 로그인 없이 알을 3번 탭해 15초 만에 부화시키고, Dynamic Island와 잠금화면 라이브 현황에서 1탭으로 먹이·쓰다듬기를 실행하며, 홈 화면 Small·Medium 위젯과 충전 거치 민트 인광 StandBy 펫 룸을 지원합니다. 5종 CoreHaptics 촉각 파형, 60초 촉각 미니게임 3종, 12종 펫 × 4단계 진화 × 12종 코스튬 × 6종 룸, 포만감 15% 하한 안심 돌봄, 7일 성장 일지와 4초 Undo, 9:16 인증 카드, 기기 내 JSON 백업을 제공합니다.",
  },
  ja: {
    appName: "Pokbi — アイランド＆ロック画面ペット",
    altName: "Pokbi: Island & StandBy Pet",
    webToolName: "Pokbi ブラウザ60秒ポケットペットふ化＆アイランドプレビュー",
    title: "Pokbi — iPhone Dynamic Island・StandBy触覚ポケットペット",
    desc: "15秒でふ化するiPhone専用ポケットペット。Dynamic Island・ロック画面での1タップお世話、StandByペットルーム、5種触覚ハプティクスを60秒ブラウザプレビューで体験。",
    ogDesc: "サーバー送信0バイト・ブラウザ内ミントLCDでタマゴを3回タップしてふ化を体験し、Dynamic IslandやStandBy表示と9:16 PNG保存をその場で試せます。",
    navTool: "60秒プレビュー",
    toolTitle: "ブラウザ60秒・ポケットペットふ化＆サーフェスプレビュー",
    pillLocal: "サーバー送信 0B",
    pillCanvas: "ミントLCD・アイランド・STANDBY",
    toolSub: "ミントLCDのタマゴを3回タップしてふ化を体験。ラバー3ボタンでごはん・なでなで・8時間お散歩を試し、Dynamic Island・StandBy・ホームウィジェット表示と9:16 PNG保存をローカルで完結できます。",
    btnSoundOff: "ミュート",
    btnReset: "タマゴに戻す",
    surfShell: "シェルLCD",
    surfIsland: "Dynamic Island",
    surfStandby: "StandBy",
    surfWidget: "ホームウィジェット",
    statusInit: "タマゴ (0/3)・送信 0B",
    keyFeed: "ごはん",
    keyPet: "ふ化",
    keyWalk: "8時間散歩",
    stageHint: "ミントLCDのタマゴを3回タップまたは中央ローズキーでふ化・外部送信 0バイト",
    labelFullness: "満腹度",
    labelMood: "きぶん",
    labelSpecies: "ポケットペット（12種中6種）",
    spMochi: "もちネコ",
    spYuzu: "ゆずダック",
    spShiba: "豆しば",
    spBunny: "星うさぎ",
    spFrog: "抹茶ガエル",
    spOwl: "銀河フクロウ",
    labelHat: "帽子・小物",
    hatNone: "なし",
    hatBeret: "ベレー帽",
    hatRibbon: "リボン",
    hatCrown: "王冠",
    hatSprout: "ふたば",
    hatSunglasses: "サングラス",
    hatWizard: "まほう帽",
    labelRoom: "ピクセルルーム",
    roomMint: "ミントスタジオ",
    roomSunlit: "日だまり窓辺",
    roomStarlight: "星空キャンプ",
    btnExportCard: "9:16 ペットカードPNG保存",
    exportNote: "720×1280の9:16成長カードをHTML5 Canvasでブラウザ内に直接保存します（通信0バイト）。",
    bridgeCopy: "28Hzゴロゴロ触覚ハプティクス・全12種のペットと4段階進化・本物のiPhone Dynamic Island 8時間お散歩と60秒ミニゲーム3種はiOS 17+アプリで体験できます。",
    bridgeCta: "iPhoneガイド・サポート",
    geoBody: "Pokbi（com.devluce.pokbi）はiPhone専用（iOS 17.0以降）の純正SwiftUIポケットペットアプリです。アカウント不要でタマゴを3回タップして15秒以内にふ化し、Dynamic Island・ロック画面から1タップでごはん・なでなでが可能。ホーム画面ウィジェット、ミント発光のStandByナイトスタンドルーム、5種CoreHaptics波形、60秒ミニゲーム3種、12種ペット×4段階進化×12種小物×6種ルーム、満腹度15%下限の安心設計、成長日誌と端末内JSONバックアップに対応します。",
  },
  es: {
    appName: "Pokbi: Mascota Isla y StandBy",
    altName: "Pokbi: Island & StandBy Pet",
    webToolName: "Pokbi Vista Previa Local de 60 s: Incubación y Dynamic Island",
    title: "Pokbi — Mascota Dynamic Island y StandBy para iPhone",
    desc: "Incuba tu mascota en 15 s y cuídala desde Dynamic Island, pantalla de bloqueo, widgets y StandBy con háptica real. Prueba la vista previa local de 60 s.",
    ogDesc: "0 bytes enviados: toca 3 veces el huevo en el LCD menta, usa los 3 botones de cuidado, cambia entre Dynamic Island y StandBy y guarda una tarjeta 9:16 PNG.",
    navTool: "Vista 60 s",
    toolTitle: "Vista previa local de 60 s: incubación y superficies",
    pillLocal: "0 BYTES ENVIADOS",
    pillCanvas: "LCD MENTA · ISLA · STANDBY",
    toolSub: "Toca tres veces el huevo sobre el LCD menta para incubar tu mascota, usa las 3 teclas táctiles, alterna Dynamic Island, StandBy o Widgets en vivo y exporta tu tarjeta 9:16 PNG en local.",
    btnSoundOff: "Silencio",
    btnReset: "Reiniciar huevo",
    surfShell: "LCD Carcasa",
    surfIsland: "Dynamic Island",
    surfStandby: "StandBy",
    surfWidget: "Widget Inicio",
    statusInit: "Toques al huevo (0/3) · 0B enviados",
    keyFeed: "Comida",
    keyPet: "Incubar",
    keyWalk: "Paseo 8h",
    stageHint: "Toca el huevo 3 veces en el LCD menta o pulsa la tecla central rosa · 0B enviados",
    labelFullness: "Saciedad",
    labelMood: "Ánimo",
    labelSpecies: "Mascota (6 de 12)",
    spMochi: "Gato Mochi",
    spYuzu: "Pato Yuzu",
    spShiba: "Shiba Frijol",
    spBunny: "Conejo Astro",
    spFrog: "Rana Matcha",
    spOwl: "Búho Galaxia",
    labelHat: "Accesorio",
    hatNone: "Ninguno",
    hatBeret: "Boina",
    hatRibbon: "Lazo",
    hatCrown: "Corona",
    hatSprout: "Brote",
    hatSunglasses: "Gafas",
    hatWizard: "Mago",
    labelRoom: "Sala pixelada",
    roomMint: "Estudio Menta",
    roomSunlit: "Ventana Solar",
    roomStarlight: "Campamento",
    btnExportCard: "Guardar tarjeta 9:16 PNG",
    exportNote: "Genera una tarjeta vertical 720×1280 PNG directamente en memoria del navegador (0B enviados).",
    bridgeCopy: "Disfruta ronroneo háptico de 28 Hz, 12 mascotas originales en 4 fases, paseos de 8 horas en Dynamic Island y 3 minijuegos de 60 s en la app nativa para iPhone (iOS 17+).",
    bridgeCta: "Guía iPhone y soporte",
    geoBody: "Pokbi (com.devluce.pokbi) es una mascota interactiva de bolsillo nativa para iPhone (iOS 17.0+) diseñada para Dynamic Island, pantalla de bloqueo, widgets de inicio, modo StandBy nocturno y CoreHaptics. Incuba en 15 segundos con 3 toques, cuida con un toque sin abrir la app, realiza paseos de 8 horas con regalos de regreso, juega 3 minijuegos táctiles de 60 s, colecciona 12 mascotas con 4 evoluciones, 12 accesorios y 6 salas, y guarda tu diario local con respaldo JSON.",
  },
  de: {
    appName: "Pokbi: Insel- & StandBy-Pet",
    altName: "Pokbi: Island & StandBy Pet",
    webToolName: "Pokbi 60-Sekunden-Browser-Vorschau: Ei ausbrüten & Island-Test",
    title: "Pokbi — Dynamic Island, StandBy & Haptik-Pet für iPhone",
    desc: "Brüte dein Taschen-Pet in 15 Sek. aus: Direktpflege in Dynamic Island, Sperrbildschirm, Widgets und StandBy mit Haptik. Teste die 60-Sek.-Vorschau.",
    ogDesc: "0 Bytes Upload: Tippe dreimal auf das Ei im Mint-LCD, pflege über 3 Gummitasten, wechsle live zwischen Dynamic Island & StandBy und speichere 9:16-PNG.",
    navTool: "60s-Vorschau",
    toolTitle: "60-Sekunden-Vorschau: Ei ausbrüten & Oberflächen-Test",
    pillLocal: "0 BYTES UPLOAD",
    pillCanvas: "MINT-LCD · ISLAND · STANDBY",
    toolSub: "Tippe dreimal auf das Ei im Mint-LCD, pflege dein Pet über 3 runde Tasten, schalte live zwischen Dynamic Island, StandBy und Home-Widget um und sichere eine 9:16-PNG-Karte lokal.",
    btnSoundOff: "Stumm",
    btnReset: "Ei zurücksetzen",
    surfShell: "Gehäuse-LCD",
    surfIsland: "Dynamic Island",
    surfStandby: "StandBy",
    surfWidget: "Home-Widget",
    statusInit: "Ei-Tipp (0/3) · 0B Upload",
    keyFeed: "Füttern",
    keyPet: "Schlüpfen",
    keyWalk: "8h-Gang",
    stageHint: "Ei 3× auf dem Mint-LCD antippen oder mittlere Rosé-Taste drücken · 0B Upload",
    labelFullness: "Satt",
    labelMood: "Laune",
    labelSpecies: "Taschen-Pet (6 von 12)",
    spMochi: "Mochi-Katze",
    spYuzu: "Yuzu-Ente",
    spShiba: "Bohnen-Shiba",
    spBunny: "Stern-Hase",
    spFrog: "Matcha-Frosch",
    spOwl: "Galaxie-Eule",
    labelHat: "Outfit & Hut",
    hatNone: "Keines",
    hatBeret: "Barett",
    hatRibbon: "Schleife",
    hatCrown: "Krone",
    hatSprout: "Spross",
    hatSunglasses: "Sonnenbrille",
    hatWizard: "Zauberhut",
    labelRoom: "Pixel-Raum",
    roomMint: "Mint-Studio",
    roomSunlit: "Sonnenfenster",
    roomStarlight: "Sternencamp",
    btnExportCard: "9:16-Pet-Karte als PNG sichern",
    exportNote: "Erzeugt eine 720×1280 9:16-Erinnerungskarte direkt im Browser-Speicher (0B Upload).",
    bridgeCopy: "Erlebe echtes 28-Hz-Schnurren per CoreHaptics, alle 12 eigenen Pets mit 4 Stufen, 8-Stunden-Spaziergänge in Dynamic Island und 3 60-Sek.-Minispiele auf dem iPhone (iOS 17+).",
    bridgeCta: "iPhone-Hilfe & Support",
    geoBody: "Pokbi (com.devluce.pokbi) ist ein natives iPhone-Taschen-Haustier (iOS 17.0+) für Dynamic Island, Sperrbildschirm Live-Aktivitäten, Home-Widgets, StandBy-Nachttischmodus und CoreHaptics. Brüte dein Pet mit 3 Tipps in 15 Sekunden aus, pflege direkt per 1-Tipp-Taste, starte 8-Stunden-Spaziergänge mit Rückkehr-Geschenken, spiele 3 einhändige 60-Sekunden-Minispiele, sammle 12 originelle Tiere mit 4 Stufen, 12 Outfits und 6 Räumen und sichere dein Tagebuch lokal als JSON.",
  },
  "zh-hant": {
    appName: "Pokbi — 動態島與鎖定畫面口袋寵物",
    altName: "Pokbi: Island & StandBy Pet",
    webToolName: "Pokbi 瀏覽器 60 秒口袋寵物孵化與動態島預覽工具",
    title: "Pokbi — iPhone 動態島・待機模式與觸覺口袋寵物",
    desc: "15 秒孵出你的 iPhone 原生口袋寵物。支援動態島、鎖定畫面一鍵照護、StandBy 夜間寵物房與 5 種觸覺波形，立即在瀏覽器體驗 60 秒孵化預覽。",
    ogDesc: "零位元組上傳 — 在瀏覽器薄荷 LCD 輕敲神秘蛋 3 下孵化夥伴，操作 3 鍵照護並即時切換動態島、StandBy 與桌面小工具預覽，一鍵儲存 9:16 PNG。",
    navTool: "60 秒預覽",
    toolTitle: "瀏覽器 60 秒口袋寵物孵化與多畫面即時預覽",
    pillLocal: "零位元組上傳",
    pillCanvas: "薄荷 LCD・動態島・STANDBY",
    toolSub: "在薄荷 LCD 輕敲神秘蛋 3 下孵出口袋寵物，以圓形 3 鍵體驗餵食、撫摸與 8 小時散步，即時同步預覽 Dynamic Island、StandBy 與主畫面小工具並於本機儲存 9:16 PNG。",
    btnSoundOff: "靜音",
    btnReset: "重設寵物蛋",
    surfShell: "主機 LCD",
    surfIsland: "Dynamic Island",
    surfStandby: "StandBy",
    surfWidget: "桌面小工具",
    statusInit: "輕敲蛋 (0/3)・傳輸 0B",
    keyFeed: "餵食",
    keyPet: "孵化",
    keyWalk: "8小時散步",
    stageHint: "點擊薄荷 LCD 上的神秘蛋 3 下或按中央玫瑰色按鍵孵化・外部傳輸 0 位元組",
    labelFullness: "飽足度",
    labelMood: "心情",
    labelSpecies: "選擇口袋寵物（12 隻中精選 6 隻）",
    spMochi: "麻糬貓",
    spYuzu: "柚子鴨",
    spShiba: "豆柴",
    spBunny: "星星兔",
    spFrog: "抹茶蛙",
    spOwl: "銀河貓頭鷹",
    labelHat: "帽子配件",
    hatNone: "無",
    hatBeret: "貝雷帽",
    hatRibbon: "蝴蝶結",
    hatCrown: "皇冠",
    hatSprout: "嫩芽",
    hatSunglasses: "墨鏡",
    hatWizard: "巫師帽",
    labelRoom: "像素房間",
    roomMint: "薄荷工作室",
    roomSunlit: "暖陽窗邊",
    roomStarlight: "星光營地",
    btnExportCard: "儲存 9:16 寵物卡 PNG",
    exportNote: "透過 HTML5 Canvas 直接在瀏覽器記憶體匯出 720×1280 9:16 成長卡（外部傳輸 0B）。",
    bridgeCopy: "前往 iPhone（iOS 17+）體驗真實 28Hz 呼嚕觸覺回饋、12 隻原創寵物 4 階段進化、8 小時動態島散步與 3 款 60 秒單手小遊戲。",
    bridgeCta: "iPhone 指南與支援",
    geoBody: "Pokbi（com.devluce.pokbi）是一款專為 iPhone（iOS 17.0+）打造的原生互動口袋寵物夥伴，深度整合動態島、鎖定畫面即時動態、主畫面小型與中型小工具、StandBy 薄荷微光夜間寵物房與 CoreHaptics 精密觸覺回饋。無須帳號登入，輕敲蛋 3 下於 15 秒內孵化，直接從動態島與鎖定畫面一鍵餵食與撫摸，出發 8 小時散步領取歸來禮物，遊玩 3 款 60 秒單手小遊戲，收集 12 隻原創寵物、4 階段進化、12 款配件與 6 款房間主題，並具備離線成長日記與本機 JSON 備份。",
  },
};

export function renderPokbi(langKey) {
  const D = PK_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("pokbi", langKey);
  const appPath = pagePath("pokbi", langKey);
  const privHref = privacyPath("pokbi", langKey);
  const suppHref = supportPath("pokbi", langKey);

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
        "@id": `${SITE_ORIGIN}/pokbi/#app`,
        name: D.appName,
        alternateName: D.altName,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "iOS 17.0+",
        softwareVersion: "1.0.0",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/pokbi.png`,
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
        "@id": `${SITE_ORIGIN}/pokbi/#webtool`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and HTML5 Canvas",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "100% browser-local 3-tap pocket pet egg hatch inside pastel lavender shell and mint LCD with zero server uploads",
          "Tactile 3-key care controls (Feed, Pet 28Hz purr, 8-hour Walk countdown and return gift box preview)",
          "Live synced surface switcher across Shell LCD, Dynamic Island (Compact & Expanded), StandBy nightstand room, and Home Widgets",
          "6 selectable original pocket pets, 6 costume hats, 3 pixel rooms, optional local Web Audio synth, and 9:16 PNG pet card export",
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
  <meta name="theme-color" content="#ECE8F8" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("pokbi")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/pokbi-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/pokbi-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/pokbi.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/pokbi.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/pokbi/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/pokbi-192.png" alt="Pokbi icon" width="192" height="192" fetchpriority="high" />
        <span>Pokbi</span>
        <span class="brand__tag">iPHONE</span>
      </a>
      <nav class="nav-links" aria-label="Pokbi navigation">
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
        <div id="pokbi-tool" class="pk-shell" data-lang="${langKey}" data-hatched="false" data-egg-taps="0" data-surface="shell" data-species="mochi-cat" data-hat="beret" data-room="mint-studio" data-walking="false" data-ready="false">
          <div class="pk-head">
            <div class="pk-head__info">
              <div class="pk-head__top">
                <h3 class="pk-head__title">${escHtml(D.toolTitle)}</h3>
                <span class="pk-pill pk-pill--mint">${escHtml(D.pillLocal)}</span>
                <span class="pk-pill pk-pill--plum">${escHtml(D.pillCanvas)}</span>
              </div>
              <p class="pk-head__sub">${escHtml(D.toolSub)}</p>
            </div>
            <div class="pk-head__actions">
              <button type="button" class="pk-btn pk-btn--sm" data-role="sound-btn" aria-pressed="false">${escHtml(D.btnSoundOff)}</button>
              <button type="button" class="pk-btn pk-btn--sm" data-role="reset-btn">${escHtml(D.btnReset)}</button>
            </div>
          </div>

          <div class="pk-surface-bar">
            <div class="pk-surface-tabs" role="tablist" aria-label="iPhone surface preview">
              <button type="button" class="pk-surface-tab is-active" role="tab" aria-selected="true" data-surface-tab="shell">${escHtml(D.surfShell)}</button>
              <button type="button" class="pk-surface-tab" role="tab" aria-selected="false" data-surface-tab="island">${escHtml(D.surfIsland)}</button>
              <button type="button" class="pk-surface-tab" role="tab" aria-selected="false" data-surface-tab="standby">${escHtml(D.surfStandby)}</button>
              <button type="button" class="pk-surface-tab" role="tab" aria-selected="false" data-surface-tab="widget">${escHtml(D.surfWidget)}</button>
            </div>
            <span class="pk-status-badge" data-role="status-badge" aria-live="polite">${escHtml(D.statusInit)}</span>
          </div>

          <div class="pk-layout">
            <div class="pk-stage-col">
              <div class="pk-device-shell">
                <div class="pk-shell-topbar">
                  <div class="pk-stat-pills">
                    <span class="pk-stat-pill tabular">♥ <span data-role="hearts-val">120</span></span>
                    <span class="pk-stat-pill tabular" data-role="level-val">LV.01</span>
                  </div>
                  <span class="pk-stat-pill pk-stat-pill--walk tabular" data-role="walk-pill">COZY</span>
                </div>

                <div class="pk-stage-frame">
                  <canvas class="pk-canvas" data-role="canvas" width="640" height="480" aria-label="${escHtml(D.webToolName)}"></canvas>
                </div>

                <div class="pk-rubber-keys" role="group" aria-label="Pocket pet 3-key care controls">
                  <div class="pk-key-wrap">
                    <button type="button" class="pk-key pk-key--side" data-role="key-feed" aria-label="${escHtml(D.keyFeed)}">o</button>
                    <span class="pk-key__label">${escHtml(D.keyFeed)}</span>
                  </div>
                  <div class="pk-key-wrap">
                    <button type="button" class="pk-key pk-key--center" data-role="key-pet" aria-label="${escHtml(D.keyPet)}">O</button>
                    <span class="pk-key__label pk-key__label--rose" data-role="key-pet-label">${escHtml(D.keyPet)}</span>
                  </div>
                  <div class="pk-key-wrap">
                    <button type="button" class="pk-key pk-key--side" data-role="key-walk" aria-label="${escHtml(D.keyWalk)}">o</button>
                    <span class="pk-key__label" data-role="key-walk-label">${escHtml(D.keyWalk)}</span>
                  </div>
                </div>
              </div>

              <div class="pk-stage-foot">
                <span>${escHtml(D.stageHint)}</span>
              </div>
            </div>

            <div class="pk-inspector">
              <div class="pk-gauges">
                <div class="pk-gauge-card">
                  <div class="pk-gauge-head">
                    <span>${escHtml(D.labelFullness)}</span>
                    <span class="pk-gauge-val tabular" data-role="full-val">74%</span>
                  </div>
                  <div class="pk-bar">
                    <div class="pk-bar__fill pk-bar__fill--full" data-role="full-bar" style="width:74%"></div>
                  </div>
                </div>
                <div class="pk-gauge-card">
                  <div class="pk-gauge-head">
                    <span>${escHtml(D.labelMood)}</span>
                    <span class="pk-gauge-val tabular" data-role="mood-val">78%</span>
                  </div>
                  <div class="pk-bar">
                    <div class="pk-bar__fill pk-bar__fill--mood" data-role="mood-bar" style="width:78%"></div>
                  </div>
                </div>
              </div>

              <div class="pk-field">
                <span class="pk-label">${escHtml(D.labelSpecies)}</span>
                <div class="pk-chip-grid" role="group" aria-label="${escHtml(D.labelSpecies)}">
                  <button type="button" class="pk-chip is-active" data-species-pick="mochi-cat" aria-pressed="true">${escHtml(D.spMochi)}</button>
                  <button type="button" class="pk-chip" data-species-pick="yuzu-duck" aria-pressed="false">${escHtml(D.spYuzu)}</button>
                  <button type="button" class="pk-chip" data-species-pick="bean-shiba" aria-pressed="false">${escHtml(D.spShiba)}</button>
                  <button type="button" class="pk-chip" data-species-pick="star-bunny" aria-pressed="false">${escHtml(D.spBunny)}</button>
                  <button type="button" class="pk-chip" data-species-pick="matcha-frog" aria-pressed="false">${escHtml(D.spFrog)}</button>
                  <button type="button" class="pk-chip" data-species-pick="galaxy-owl" aria-pressed="false">${escHtml(D.spOwl)}</button>
                </div>
              </div>

              <div class="pk-field">
                <span class="pk-label">${escHtml(D.labelHat)}</span>
                <div class="pk-chip-row" role="group" aria-label="${escHtml(D.labelHat)}">
                  <button type="button" class="pk-chip pk-chip--rose" data-hat-pick="none" aria-pressed="false">${escHtml(D.hatNone)}</button>
                  <button type="button" class="pk-chip pk-chip--rose is-active" data-hat-pick="beret" aria-pressed="true">${escHtml(D.hatBeret)}</button>
                  <button type="button" class="pk-chip pk-chip--rose" data-hat-pick="ribbon" aria-pressed="false">${escHtml(D.hatRibbon)}</button>
                  <button type="button" class="pk-chip pk-chip--rose" data-hat-pick="crown" aria-pressed="false">${escHtml(D.hatCrown)}</button>
                  <button type="button" class="pk-chip pk-chip--rose" data-hat-pick="sprout" aria-pressed="false">${escHtml(D.hatSprout)}</button>
                  <button type="button" class="pk-chip pk-chip--rose" data-hat-pick="sunglasses" aria-pressed="false">${escHtml(D.hatSunglasses)}</button>
                  <button type="button" class="pk-chip pk-chip--rose" data-hat-pick="wizard" aria-pressed="false">${escHtml(D.hatWizard)}</button>
                </div>
              </div>

              <div class="pk-field">
                <span class="pk-label">${escHtml(D.labelRoom)}</span>
                <div class="pk-chip-grid" role="group" aria-label="${escHtml(D.labelRoom)}">
                  <button type="button" class="pk-chip is-active" data-room-pick="mint-studio" aria-pressed="true">${escHtml(D.roomMint)}</button>
                  <button type="button" class="pk-chip" data-room-pick="sunlit-window" aria-pressed="false">${escHtml(D.roomSunlit)}</button>
                  <button type="button" class="pk-chip" data-room-pick="starlight-camp" aria-pressed="false">${escHtml(D.roomStarlight)}</button>
                </div>
              </div>

              <div class="pk-export-bar">
                <button type="button" class="pk-btn pk-btn--plum" data-role="export-btn">${escHtml(D.btnExportCard)}</button>
                <p class="pk-note">${escHtml(D.exportNote)}</p>
              </div>
            </div>
          </div>

          <div class="pk-bridge">
            <p class="pk-bridge__copy">${escHtml(D.bridgeCopy)}</p>
            <a class="pk-btn pk-btn--rose pk-btn--sm" href="${suppHref}">${escHtml(D.bridgeCta)}</a>
          </div>

          <div class="pk-toast" data-role="toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>
  </main>

  <script src="/pokbi/pokbi-engine.js"></script>
  <script src="/pokbi/pokbi-ui.js"></script>
</body>
</html>
`;
}
