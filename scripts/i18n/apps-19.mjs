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
 * 26. PITCH9 (App #27 — 9th-Inning Clutch Pitch Duel & 2026 ABS Roguelike)
 * ============================================================ */
const P9_DATA = {
  en: {
    appName: "Pitch9: Clutch Baseball & ABS",
    altNames: ["피치9", "ピッチ9"],
    webToolName: "Pitch9 30s ABS & Walk-Off Browser Demo",
    title: "Pitch9 — 9th-Inning Baseball Pitch Duel & 2026 ABS Demo",
    desc: "Play a 30s 9th-inning 2-out pitch tunnel & 0.1cm ABS strike-zone review demo in your browser, then continue in Pitch9 offline on iOS and Android.",
    ogDesc: "Bottom 9th, 2 outs, runners on 1st & 2nd. Lock your 2x2 guess zone, overturn a -0.4cm borderline slider with 2026 ABS 3D replay, and crush a 154 km/h walk-off locally.",
    navTool: "30s ABS Demo",
    toolTitle: "30-Second 2026 ABS & Walk-Off Clutch Demo",
    pillLocal: "0 BYTES UPLOADED",
    pillZone: "0.1cm 3D ABS · 60FPS TUNNEL",
    toolSub: "Bottom 9th, 2 outs, runners on 1st & 2nd, down 3–4. Lock a 2×2 guess zone, challenge the -0.4cm borderline slider with a 2026 ABS cap-tap replay, and crush the 154 km/h 4-seam walk-off.",
    btnSoundOff: "Sound Off",
    btnReset: "Reset At-Bat",
    step1Label: "1 · Lock 2×2",
    step2Label: "2 · ABS 0.4cm",
    step3Label: "3 · 154 Walk-Off",
    statusInit: "Pick a 2×2 Guess Zone to start Pitch 1 · 0B uploaded",
    statInning: "Situation",
    statInningVal: "BOT 9 · 2 OUT",
    statCount: "Count",
    statAbs: "ABS Left",
    statMomentum: "Momentum",
    guessHeading: "2×2 Guess Zone (Tap Canvas or Quadrant)",
    qHighIn: "High-In",
    qHighOut: "High-Out",
    qLowIn: "Low-In",
    qLowOut: "Low-Out",
    btnPitchStart: "Lock & Start Pitch 1",
    btnAbsTap: "Cap Tap · ABS Challenge",
    btnSwing: "SWING · 154 km/h",
    stageHint: "Tap any 2×2 quadrant on the K-Zone or click the buttons · Keyboard: 1–4 zone, A = ABS, Space = Swing · 0B uploaded",
    resTitle: "Walk-Off Boxscore & ABS Pitch Chart",
    resExitVel: "Exit Velocity",
    resAbsMargin: "ABS Overturn",
    resClutch: "Clutch Score",
    btnSaveCard: "Save 9:16 ABS Card PNG",
    btnReplay: "Play Again (30s)",
    exportNote: "Renders a 720×1280 night-stadium ABS & pitch-chart poster locally via HTML5 Canvas (0B uploaded).",
    bridgeCopy: "Continue with 5-stage 3-minute offline runs, 5 pitch tunnels, 3×3 closing pitching with Tunnel Combos (+35% whiff), 24 tactical relics, and the Global Daily 9th Seed on iOS & Android.",
    bridgeCta: "Guide & Support",
    geoBody: "Pitch9 (com.devluce.pitch9) is a portrait one-hand 9th-inning baseball pitch duel roguelike for iOS and Android built for 3-minute offline runs. Lock a 2x2 Guess Zone and read five live pitch tunnels (4-Seam, Slider, Curveball, Changeup, Splitter) in 0.55 seconds, paint oversized 3x3 strike zones with Tunnel Combos (+35% whiff), tap your cap within 2.0 seconds for 0.1cm 2026 ABS 3D electronic strike-zone replays, draft 24 tactical relics, run the global Daily 9th Seed, and save 9:16 ABS pitch-chart cards with local JSON backup.",
  },
  ko: {
    appName: "Pitch9 — 9회말 투구 수싸움 야구",
    altNames: ["피치9", "ピッチ9"],
    webToolName: "Pitch9 브라우저 30초 2026 ABS 판독 & 끝내기 체험",
    title: "Pitch9 — 9회말 투구 수싸움 야구 & 30초 ABS 전자존 체험",
    desc: "브라우저에서 30초 9회말 2아웃 투구 터널과 0.1cm ABS 전자존 판독을 바로 체험하고, iOS와 Android 오프라인 앱으로 3분 클러치 런을 이어가세요.",
    ogDesc: "서버 전송 0바이트 — 9회말 2아웃 1·2루 1점 차에서 2×2 노림수 선택, -0.4cm 보더라인 2026 ABS 모자 톡 판독 번복, 154 km/h 포심 끝내기 타격을 브라우저에서 체험하세요.",
    navTool: "30초 ABS 데모",
    toolTitle: "브라우저 30초 · 2026 ABS 모자 톡 & 끝내기 데모",
    pillLocal: "서버 전송 0B",
    pillZone: "0.1cm 3D ABS · 60FPS 터널",
    toolSub: "9회말 2아웃 1·2루, 3 대 4 한 점 차 극한 타석. 2×2 노림수를 찍고 -0.4cm 보더라인 슬라이더를 2026 ABS 모자 톡 3D 리플레이로 번복한 뒤, 154 km/h 포심으로 끝내기를 터뜨리세요.",
    btnSoundOff: "소리 꺼짐",
    btnReset: "타석 초기화",
    step1Label: "1 · 2×2 노림수",
    step2Label: "2 · ABS 0.4cm 번복",
    step3Label: "3 · 154 끝내기",
    statusInit: "2×2 노림수 구역을 선택해 1구를 시작하세요 · 서버 전송 0B",
    statInning: "경기 상황",
    statInningVal: "9회말 · 2아웃",
    statCount: "볼카운트",
    statAbs: "ABS 기회",
    statMomentum: "기세 보너스",
    guessHeading: "2×2 노림수 구역 (캔버스 또는 버튼 선택)",
    qHighIn: "인코스 하이",
    qHighOut: "바깥쪽 하이",
    qLowIn: "인코스 로우",
    qLowOut: "바깥쪽 로우",
    btnPitchStart: "노림수 확정 · 1구 투구",
    btnAbsTap: "모자 톡 · ABS 판독 요청",
    btnSwing: "스윙 · 154 km/h 포심",
    stageHint: "존 위 2×2 구역을 직접 탭하거나 버튼으로 진행 · 단축키: 1~4 구역, A = ABS 판독, Space = 스윙 · 외부 전송 0B",
    resTitle: "끝내기 스코어보드 & ABS 투구 차트",
    resExitVel: "타구 속도",
    resAbsMargin: "ABS 판독 번복",
    resClutch: "클러치 점수",
    btnSaveCard: "9:16 ABS 투구 카드 PNG 저장",
    btnReplay: "다시 30초 도전",
    exportNote: "720×1280 야간 중계 ABS 투구 차트 포스터를 HTML5 Canvas로 브라우저 안에서 즉시 저장합니다(서버 전송 0B).",
    bridgeCopy: "5스테이지 3분 오프라인 클러치 런, 5구종 피치 터널, 대형 3×3 마무리 투구와 터널 콤보(헛스윙 +35%), 24종 전술 유물, 글로벌 데일리 9회말 시드는 iOS · Android 앱에서 이어가세요.",
    bridgeCta: "가이드 · 고객지원",
    geoBody: "Pitch9(com.devluce.pitch9)은 세로 한 손 엄지 조작으로 3분 만에 완결하는 iOS·Android 오프라인 9회말 야구 투구 수싸움 로그라이크입니다. 2x2 노림수 타격과 포심·슬라이더·커브·체인지업·스플리터 5구종 0.55초 피치 터널, 핫존·콜드존을 공략하는 대형 3x3 마무리 투구 및 터널 콤보(헛스윙 +35%), 경계선 2.5cm 보더라인 투구 0.1cm 3D 2026 ABS 모자 톡 판독 리플레이, 24종 전술 유물, 글로벌 데일리 9회말 시드, 9:16 ABS 차트 카드 및 기기 내 JSON 백업을 지원합니다.",
  },
  ja: {
    appName: "Pitch9 — 9回裏・配球駆け引き野球",
    altNames: ["피치9", "ピッチ9"],
    webToolName: "Pitch9 ブラウザ30秒 2026 ABS電子判定＆サヨナラ体験",
    title: "Pitch9 — 9回裏配球駆け引き野球＆30秒ABS電子ゾーン体験",
    desc: "ブラウザで30秒の9回裏2アウト配球勝負と0.1cm精度のABS判定リプレイを体験・iOSとAndroidの縦画面オフライン野球ローグライクPitch9へ。",
    ogDesc: "サーバー送信0バイト・9回裏2アウト一二塁1点差から2×2狙いゾーン指定、-0.4cmスライダーの2026 ABS判定覆し、154 km/h直球サヨナラ打をブラウザで体感できます。",
    navTool: "30秒ABSデモ",
    toolTitle: "ブラウザ30秒・2026 ABS電子判定＆サヨナラ打席デモ",
    pillLocal: "サーバー送信 0B",
    pillZone: "0.1cm 3D ABS・60FPS軌道",
    toolSub: "9回裏2アウト一二塁、3対4の1点差。2×2の狙いゾーンを決め、-0.4cm際どいスライダーを2026 ABSキャップタップ3Dリプレイで覆し、154 km/hフォーシームでサヨナラを決めます。",
    btnSoundOff: "消音中",
    btnReset: "打席リセット",
    step1Label: "1・2×2狙い",
    step2Label: "2・ABS 0.4cm",
    step3Label: "3・154サヨナラ",
    statusInit: "2×2狙いゾーンを選んで第1球を開始・送信 0B",
    statInning: "試合状況",
    statInningVal: "9回裏・2アウト",
    statCount: "カウント",
    statAbs: "ABS残数",
    statMomentum: "勢い補正",
    guessHeading: "2×2狙いゾーン（画面タップまたはボタン）",
    qHighIn: "内角高め",
    qHighOut: "外角高め",
    qLowIn: "内角低め",
    qLowOut: "外角低め",
    btnPitchStart: "狙い確定・第1球投球",
    btnAbsTap: "キャップタップ・ABS要求",
    btnSwing: "スイング・154 km/h直球",
    stageHint: "ゾーンの2×2マスをタップまたはボタン操作・キー操作：1〜4ゾーン、A＝ABS要求、Space＝スイング・通信0B",
    resTitle: "サヨナラ成績＆ABS配球チャート",
    resExitVel: "打球速度",
    resAbsMargin: "ABS判定覆し",
    resClutch: "クラッチ得点",
    btnSaveCard: "9:16 ABS配球カードPNG保存",
    btnReplay: "もう一度30秒挑戦",
    exportNote: "720×1280のナイター中継風ABS配球ポスターをHTML5 Canvasでブラウザ内に直接保存します（通信0B）。",
    bridgeCopy: "全5ステージ3分オフラインラン、5球種ピッチトンネル、大型3×3抑え配球とトンネルコンボ（空振り+35%）、24種戦術遺物、世界共通デイリー9回裏シードはiOS・Android版で遊べます。",
    bridgeCta: "ガイド・サポート",
    geoBody: "Pitch9（com.devluce.pitch9）は縦画面片手で3分完結するiOS・Android向けオフライン9回裏野球戦術ローグライクです。2x2狙い打ち＆5球種0.55秒ピッチトンネル、ホット・コールドゾーンを読む大型3x3抑え投球とトンネルコンボ（空振り+35%）、境界2.5cmの0.1cm精度2026 ABS電子ゾーン3Dリプレイ、24種戦術遺物、世界共通デイリー9回裏シード、9:16配球ポスター保存とローカルJSONバックアップを備えます。",
  },
  es: {
    appName: "Pitch9: Béisbol Táctico y ABS",
    altNames: ["피치9", "ピッチ9"],
    webToolName: "Pitch9 Demo Web de 30s: Reto ABS 2026 y Walk-Off",
    title: "Pitch9 — Béisbol Táctico 9ª Entrada y Demo ABS de 30s",
    desc: "Prueba en el navegador un turno de 30 segundos en 9ª entrada con revisión ABS de 0.1cm y continúa en Pitch9 offline para iOS y Android.",
    ogDesc: "0 bytes enviados: novena entrada, 2 outs, corredores en 1ª y 2ª. Elige tu zona 2×2, revierte un slider a -0.4cm con ABS 2026 en 3D y batea el triunfo a 154 km/h.",
    navTool: "Demo ABS 30s",
    toolTitle: "Demo de 30s: Reto ABS 2026 y Turno Decisivo",
    pillLocal: "0 BYTES ENVIADOS",
    pillZone: "ABS 3D 0.1cm · TÚNEL 60FPS",
    toolSub: "Baja de la 9ª, 2 outs, 1ª y 2ª ocupadas, 3–4 abajo. Fija tu cuadrante 2×2, revierte el slider límite de -0.4cm con repetición 3D ABS 2026 y conecta la recta de 154 km/h.",
    btnSoundOff: "Silencio",
    btnReset: "Reiniciar turno",
    step1Label: "1 · Zona 2×2",
    step2Label: "2 · ABS 0.4cm",
    step3Label: "3 · Recta 154",
    statusInit: "Elige un cuadrante 2×2 para lanzar el pitcheo 1 · 0B enviados",
    statInning: "Situación",
    statInningVal: "9ª BAJA · 2 OUTS",
    statCount: "Cuenta",
    statAbs: "ABS Disp.",
    statMomentum: "Impulso",
    guessHeading: "Cuadrante 2×2 (toca el lienzo o un botón)",
    qHighIn: "Adentro Alta",
    qHighOut: "Afuera Alta",
    qLowIn: "Adentro Baja",
    qLowOut: "Afuera Baja",
    btnPitchStart: "Fijar y lanzar pitcheo 1",
    btnAbsTap: "Toque Gorra · Reto ABS",
    btnSwing: "SWING · 154 km/h",
    stageHint: "Toca un cuadrante 2×2 en la zona o usa los botones · Teclas: 1–4 zona, A = ABS, Espacio = Swing · 0B enviados",
    resTitle: "Pizarra Final y Gráfico de Pitcheos ABS",
    resExitVel: "Vel. de salida",
    resAbsMargin: "Reversión ABS",
    resClutch: "Puntos Clutch",
    btnSaveCard: "Guardar tarjeta 9:16 ABS PNG",
    btnReplay: "Jugar otra vez (30s)",
    exportNote: "Genera un póster vertical 720×1280 con gráfico ABS directo en memoria del navegador (0B enviados).",
    bridgeCopy: "Continúa con partidas offline de 3 minutos en 5 etapas, 5 pitcheos, zona 3×3 con Tunnel Combo (+35% ponche), 24 reliquias tácticas y Semilla Diaria en iOS y Android.",
    bridgeCta: "Guía y soporte",
    geoBody: "Pitch9 (com.devluce.pitch9) es un roguelike táctico vertical de béisbol en 9ª entrada para iOS y Android diseñado para partidas offline de 3 minutos a una mano. Selecciona cuadrantes 2x2 frente a cinco pitcheos en 0.55s, lanza a una zona 3x3 con Tunnel Combo (+35% ponche), pide revisiones 3D ABS 2026 con precisión de 0.1cm, combina 24 reliquias tácticas, compite en la Semilla Diaria global y exporta tarjetas 9:16 con respaldo JSON local.",
  },
  de: {
    appName: "Pitch9: Baseball-Duell & ABS",
    altNames: ["피치9", "ピッチ9"],
    webToolName: "Pitch9 30s Browser-Demo: 2026 ABS-Review & Walk-Off",
    title: "Pitch9 — 9. Inning Baseball-Duell & 30s ABS-Demo",
    desc: "Teste im Browser ein 30-Sekunden-Duell im 9. Inning samt 0,1 cm ABS-Zonen-Review und spiele Pitch9 offline auf iOS und Android weiter.",
    ogDesc: "0 Bytes Upload: 9. Inning, 2 Outs, Läufer auf 1. & 2. Base. Wähle deine 2×2-Zone, drehe den -0,4 cm Slider per 3D-ABS-Review und schlage den 154 km/h Walk-Off.",
    navTool: "30s ABS-Demo",
    toolTitle: "30-Sekunden-Demo: 2026 ABS-Review & Walk-Off",
    pillLocal: "0 BYTES UPLOAD",
    pillZone: "0,1 cm 3D-ABS · 60FPS TUNNEL",
    toolSub: "Unteres 9. Inning, 2 Outs, 1. & 2. Base besetzt, 3:4 Rückstand. Sperre deine 2×2-Zone, drehe den -0,4 cm Slider per 2026 ABS-Kappen-Tipp und triff den 154 km/h Fastball.",
    btnSoundOff: "Stumm",
    btnReset: "Neu starten",
    step1Label: "1 · 2×2 Zone",
    step2Label: "2 · ABS 0,4 cm",
    step3Label: "3 · 154 Walk-Off",
    statusInit: "Wähle eine 2×2-Zone für Wurf 1 · 0B Upload",
    statInning: "Situation",
    statInningVal: "9. INN · 2 OUTS",
    statCount: "Count",
    statAbs: "ABS Frei",
    statMomentum: "Momentum",
    guessHeading: "2×2-Ansagezone (Canvas oder Taste wählen)",
    qHighIn: "Innen Hoch",
    qHighOut: "Außen Hoch",
    qLowIn: "Innen Tief",
    qLowOut: "Außen Tief",
    btnPitchStart: "Zone sperren & Wurf 1",
    btnAbsTap: "Kappen-Tipp · ABS-Review",
    btnSwing: "SCHWUNG · 154 km/h",
    stageHint: "Tippe ein 2×2-Feld im K-Zone-Canvas oder nutze Tasten · Shortcuts: 1–4 Zone, A = ABS, Leertaste = Schwung · 0B Upload",
    resTitle: "Walk-Off-Anzeigetafel & ABS-Wurfkarte",
    resExitVel: "Schlagtempo",
    resAbsMargin: "ABS-Drehung",
    resClutch: "Clutch-Wert",
    btnSaveCard: "9:16 ABS-Karte als PNG sichern",
    btnReplay: "Nochmal (30s)",
    exportNote: "Erzeugt ein 720×1280 Nachtstadion-ABS-Poster direkt im Browser-Speicher (0B Upload).",
    bridgeCopy: "Weiter geht es mit 5-Etappen-Läufen in 3 Minuten offline, 5 Wurftypen, großer 3×3-Wurfzone mit Tunnel-Kombo (+35% Schwungfehler), 24 Relikten und Tages-Seed auf iOS & Android.",
    bridgeCta: "Hilfe & Support",
    geoBody: "Pitch9 (com.devluce.pitch9) ist ein taktisches Hochformat-Baseball-Roguelike für iOS und Android mit 3-Minuten-Läufen komplett offline. Sperre 2x2-Schlagzonen gegen fünf Wurftypen im 0,55-Sekunden-Tunnel, ziele auf neun große 3x3-Felder mit Tunnel-Kombo (+35% Schwungfehler), nutze 0,1 cm genaue 2026 ABS-3D-Reviews, sammle 24 Taktik-Relikte, spiele den globalen Tages-Seed und speichere 9:16-ABS-Karten mit lokalem JSON-Backup.",
  },
  "zh-hant": {
    appName: "Pitch9 — 九局下投打對決棒球",
    altNames: ["피치9", "ピッチ9"],
    webToolName: "Pitch9 瀏覽器 30 秒 2026 ABS 電子好球帶與再見安打體驗",
    title: "Pitch9 — 九局下投打對決棒球與 30 秒 ABS 電子好球帶體驗",
    desc: "直接在瀏覽器體驗 30 秒九局下兩出局球路隧道與 0.1cm ABS 電子好球帶重播，並於 iOS 與 Android 離線暢玩 Pitch9。",
    ogDesc: "零位元組上傳 — 九局下兩出局一二壘有人落後一分，鎖定 2×2 猜球區、以 2026 ABS 點帽重播改判 -0.4cm 滑球，再揮出 154 km/h 再見安打。",
    navTool: "30 秒 ABS 體驗",
    toolTitle: "瀏覽器 30 秒 · 2026 ABS 點帽改判與再見打席",
    pillLocal: "零位元組上傳",
    pillZone: "0.1cm 3D ABS · 60FPS 隧道",
    toolSub: "九局下兩出局一二壘有人，3 比 4 落後一分。鎖定 2×2 猜球象限，點擊帽沿以 2026 ABS 3D 電子好球帶改判 -0.4cm 邊界滑球，接著鎖定 154 km/h 速球轟出再見逆轉。",
    btnSoundOff: "靜音中",
    btnReset: "重設打席",
    step1Label: "1 · 鎖定 2×2",
    step2Label: "2 · ABS 0.4cm",
    step3Label: "3 · 154 再見安",
    statusInit: "請選擇 2×2 猜球區以開始第 1 球 · 外部傳輸 0B",
    statInning: "場上局勢",
    statInningVal: "9局下 · 2出局",
    statCount: "球數",
    statAbs: "ABS 剩餘",
    statMomentum: "氣勢加成",
    guessHeading: "2×2 猜球象限（點擊畫面或按鈕）",
    qHighIn: "內角偏高",
    qHighOut: "外角偏高",
    qLowIn: "內角偏低",
    qLowOut: "外角偏低",
    btnPitchStart: "鎖定象限 · 投出第 1 球",
    btnAbsTap: "點帽沿 · ABS 電子挑戰",
    btnSwing: "揮棒 · 154 km/h 四縫線",
    stageHint: "點擊好球帶 2×2 區塊或使用按鈕 · 快捷鍵：1–4 象限、A＝ABS 挑戰、空白鍵＝揮棒 · 傳輸 0B",
    resTitle: "再見逆轉記分板與 ABS 球路圖",
    resExitVel: "擊球初速",
    resAbsMargin: "ABS 改判幅度",
    resClutch: "關鍵得分",
    btnSaveCard: "儲存 9:16 ABS 球路卡 PNG",
    btnReplay: "再挑戰一次 (30秒)",
    exportNote: "透過 HTML5 Canvas 直接在瀏覽器記憶體匯出 720×1280 夜間球場 ABS 球路海報（外部傳輸 0B）。",
    bridgeCopy: "完整五階段三分鐘離線對決、五種球路隧道、大型 3×3 九宮格投球與隧道連擊（揮空率 +35%）、24 種戰術遺物與每日九局種子盡在 iOS 與 Android 版本。",
    bridgeCta: "指南與支援",
    geoBody: "Pitch9（com.devluce.pitch9）是一款為 iOS 與 Android 打造的單手直向離線九局下棒球戰術肉鴿遊戲。支援 2x2 猜球區與五種球路 0.55 秒隧道判讀、避開熱區的大型 3x3 九宮格投球與隧道連擊（揮空率 +35%）、邊界 2.5cm 的 0.1cm 3D 2026 ABS 電子好球帶重播、24 種戰術遺物、全球每日九局種子、9:16 ABS 球路海報與本機 JSON 備份。",
  },
};

export function renderPitch9(langKey) {
  const D = P9_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("pitch9", langKey);
  const appPath = pagePath("pitch9", langKey);
  const privHref = privacyPath("pitch9", langKey);
  const suppHref = supportPath("pitch9", langKey);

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
        "@id": `${SITE_ORIGIN}/pitch9/#app`,
        name: D.appName,
        alternateName: D.altNames,
        applicationCategory: "GameApplication",
        genre: ["Sports", "Strategy", "Roguelike"],
        operatingSystem: "iOS, Android",
        softwareVersion: "1.0.0",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/pitch9.png`,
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
        "@id": `${SITE_ORIGIN}/pitch9/#webtool`,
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
          "100% browser-local bottom 9th 2-out 2x2 Guess Zone batting with 0.55s 60fps pitch tunnel flight and zero server uploads",
          "Interactive 2026 ABS Cap-Tap Challenge with 0.1cm 3D electronic K-Zone laser replay overturning a -0.4cm borderline slider",
          "154 km/h 4-seam fastball walk-off swing with live scoreboard flip, ABS pitch-chart summary, and 720x1280 9:16 PNG card export",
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
  <meta name="theme-color" content="#0C1814" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("pitch9")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/pitch9-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/pitch9-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/pitch9.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/pitch9.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Saira+Condensed:wght@600;700;800&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/pitch9/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/pitch9-192.png" alt="Pitch9 icon" width="192" height="192" fetchpriority="high" />
        <span>Pitch9</span>
        <span class="brand__tag">ABS 2026</span>
      </a>
      <nav class="nav-links" aria-label="Pitch9 navigation">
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
        <div id="pitch9-demo" class="p9-shell" data-lang="${langKey}" data-phase="guess" data-guess="" data-abs-overturned="false" data-walkoff="false" data-ready="false">
          <div class="p9-head">
            <div class="p9-head__info">
              <div class="p9-head__top">
                <h3 class="p9-head__title">${escHtml(D.toolTitle)}</h3>
                <span class="p9-pill p9-pill--lime">${escHtml(D.pillLocal)}</span>
                <span class="p9-pill p9-pill--amber">${escHtml(D.pillZone)}</span>
              </div>
              <p class="p9-head__sub">${escHtml(D.toolSub)}</p>
            </div>
            <div class="p9-head__actions">
              <button type="button" class="p9-btn p9-btn--sm" data-role="sound-btn" aria-pressed="false">${escHtml(D.btnSoundOff)}</button>
              <button type="button" class="p9-btn p9-btn--sm" data-role="reset-btn">${escHtml(D.btnReset)}</button>
            </div>
          </div>

          <div class="p9-step-bar" role="status" aria-live="polite">
            <div class="p9-steps">
              <span class="p9-step is-active" data-step-pill="1">${escHtml(D.step1Label)}</span>
              <span class="p9-step" data-step-pill="2">${escHtml(D.step2Label)}</span>
              <span class="p9-step" data-step-pill="3">${escHtml(D.step3Label)}</span>
            </div>
            <span class="p9-status-badge" data-role="status-badge">${escHtml(D.statusInit)}</span>
          </div>

          <div class="p9-layout">
            <div class="p9-stage-col">
              <div class="p9-canvas-frame">
                <canvas class="p9-canvas" data-role="canvas" width="540" height="680" aria-label="${escHtml(D.webToolName)}"></canvas>
              </div>
              <div class="p9-stage-foot">
                <span>${escHtml(D.stageHint)}</span>
              </div>
            </div>

            <div class="p9-console">
              <div class="p9-telemetry">
                <div class="p9-stat">
                  <span class="p9-stat__label">${escHtml(D.statInning)}</span>
                  <span class="p9-stat__value tabular" data-role="val-inning">${escHtml(D.statInningVal)}</span>
                </div>
                <div class="p9-stat">
                  <span class="p9-stat__label">${escHtml(D.statCount)}</span>
                  <span class="p9-stat__value tabular" data-role="val-count">2-2</span>
                </div>
                <div class="p9-stat p9-stat--lime">
                  <span class="p9-stat__label">${escHtml(D.statAbs)}</span>
                  <span class="p9-stat__value tabular" data-role="val-abs">×2</span>
                </div>
                <div class="p9-stat p9-stat--amber">
                  <span class="p9-stat__label">${escHtml(D.statMomentum)}</span>
                  <span class="p9-stat__value tabular" data-role="val-momentum">+0%</span>
                </div>
              </div>

              <div class="p9-panel" data-role="guess-panel">
                <span class="p9-panel__label">${escHtml(D.guessHeading)}</span>
                <div class="p9-quad-grid" role="group" aria-label="${escHtml(D.guessHeading)}">
                  <button type="button" class="p9-quad-btn" data-guess-pick="high-in" aria-pressed="false">
                    <span class="p9-quad-btn__code">1</span>
                    <span>${escHtml(D.qHighIn)}</span>
                  </button>
                  <button type="button" class="p9-quad-btn" data-guess-pick="high-out" aria-pressed="false">
                    <span class="p9-quad-btn__code">2</span>
                    <span>${escHtml(D.qHighOut)}</span>
                  </button>
                  <button type="button" class="p9-quad-btn" data-guess-pick="low-in" aria-pressed="false">
                    <span class="p9-quad-btn__code">3</span>
                    <span>${escHtml(D.qLowIn)}</span>
                  </button>
                  <button type="button" class="p9-quad-btn" data-guess-pick="low-out" aria-pressed="false">
                    <span class="p9-quad-btn__code">4</span>
                    <span>${escHtml(D.qLowOut)}</span>
                  </button>
                </div>
              </div>

              <div class="p9-action-stack">
                <button type="button" class="p9-btn p9-btn--clay p9-btn--lg" data-role="start-btn">${escHtml(D.btnPitchStart)}</button>
                <button type="button" class="p9-btn p9-btn--abs p9-btn--lg" data-role="abs-btn" hidden>${escHtml(D.btnAbsTap)}</button>
                <button type="button" class="p9-btn p9-btn--swing p9-btn--lg" data-role="swing-btn" hidden>${escHtml(D.btnSwing)}</button>
              </div>

              <div class="p9-result" data-role="result-card" hidden>
                <div class="p9-result__head">
                  <h4 class="p9-result__title">${escHtml(D.resTitle)}</h4>
                  <span class="p9-result__score tabular" data-role="res-final-score">P9 5 - 4 CMT</span>
                </div>
                <div class="p9-result__grid">
                  <div class="p9-result__metric">
                    <span>${escHtml(D.resExitVel)}</span>
                    <strong class="tabular" data-role="res-exit-vel">174 km/h</strong>
                  </div>
                  <div class="p9-result__metric p9-result__metric--lime">
                    <span>${escHtml(D.resAbsMargin)}</span>
                    <strong class="tabular" data-role="res-abs-margin">0.4 cm</strong>
                  </div>
                  <div class="p9-result__metric p9-result__metric--amber">
                    <span>${escHtml(D.resClutch)}</span>
                    <strong class="tabular" data-role="res-clutch-score">4,820</strong>
                  </div>
                </div>
                <div class="p9-result__actions">
                  <button type="button" class="p9-btn p9-btn--lime" data-role="export-btn">${escHtml(D.btnSaveCard)}</button>
                  <button type="button" class="p9-btn p9-btn--sm" data-role="replay-btn">${escHtml(D.btnReplay)}</button>
                </div>
                <p class="p9-note">${escHtml(D.exportNote)}</p>
              </div>
            </div>
          </div>

          <div class="p9-bridge">
            <p class="p9-bridge__copy">${escHtml(D.bridgeCopy)}</p>
            <a class="p9-btn p9-btn--amber p9-btn--sm" href="${suppHref}">${escHtml(D.bridgeCta)}</a>
          </div>

          <div class="p9-toast" data-role="toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>
  </main>

  <script src="/pitch9/pitch9-engine.js"></script>
  <script src="/pitch9/pitch9-ui.js"></script>
</body>
</html>
`;
}
