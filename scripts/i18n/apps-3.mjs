import {
  SITE_ORIGIN,
  ALL_IN_LANGUAGE,
  LANG_MAP,
  UI_COMMON,
  escHtml,
  pagePath,
  appStoreUrlWithAttr,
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
 * 7. LOADRACK (v2.0)
 * ============================================================ */
const LR_DATA = {
  en: {
    appName: "LoadRack: Gym Log & Plate Calc",
    webToolName: "LoadRack Barbell Plate, Warm-Up Ramp & 1RM Calculator",
    title: "LoadRack — IWF Plate, Warm-Up Ramp & 1RM Calc",
    desc: "Calculate IWF barbell plates, 4-step warm-up ramps & Epley 1RM online. LoadRack: zero-login offline gym log with -15s/+30s timer.",
    navTool: "Calculator & App",
    badges: ["App Store & Google Play · 6 Languages", "Live IWF Plate & Warm-Up Tool", "Zero Login · Offline"],
    h1: "IWF Plate Rack, Warm-Up Ramp & 1RM Calculator — offline.",
    lead: "Enter any target weight in kg or lb, pick your barbell (20/15/10 kg or 45/35/25 lb), dial loads with one-hand step keys (-5/-2.5/+2.5/+5 kg · -10/-5/+5/+10 lb), build a 3-to-4-step progressive warm-up ramp, and check your Epley 1RM directly in your browser.",
    targetWeightLabel: "Target barbell weight",
    paletteHead: "Tap any IWF color plate to add a pair (+2 sides)",
    removePair: "Remove Outer Pair",
    emptyBar: "Empty Bar",
    tabRamp: "Warm-Up Ramp",
    tabRm: "Epley 1RM",
    rampWorking: "Working Set Target (Bar · 50% · 75% · 90%)",
    onBar: "On Bar",
    rampNote: "Snapped automatically to your smallest plate increment (2.5 kg / 5 lb). Inside the LoadRack app, insert all warm-up sets at the top of your barbell lift in 1 tap (PR-safe with 5-second Undo).",
    rmEstLabel: "Estimated 1RM (Epley)",
    repsPrompt: "Reps at loaded weight:",
    dbOff: "Dumbbell ×2 OFF",
    rmCols: ["Target", "% 1RM", "Est. Load", "Rack"],
    geoQ: "What is LoadRack?",
    geoBody: "LoadRack (com.devluce.loadrack) is an offline, zero-login gym workout log and interactive IWF color barbell plate & warm-up ramp calculator for iOS and Android. Calculate exact per-side barbell plates (20/15/10 kg and 45/35/25 lb bars), auto-generate 3-to-4-step warm-up ramps (Bar, 50%, 75%, 90%) with 1-tap atomic insert and 5-second Undo, log unlimited custom splits with previous-session ghost prefill (PREV 80×8) and one-hand step keys (-5/-2.5/+2.5/+5 kg), run an auto-start zero-drift -15s/+30s offline rest timer, and track 30-day volume, Big 3 totals, and a 33-path front/back anatomical SVG muscle heatmap—with JSON backup.",
    bridgeCopy: "Need this offline in a basement gym with ghost prefill, one-hand step keys & a zero-drift -15s/+30s auto-start rest timer? Get LoadRack on the App Store or Google Play.",
    rampCtaLabel: "Insert all warm-up sets in 1 tap in LoadRack",
    rmCtaLabel: "Track 1RM & PRs offline in LoadRack",
    ctaLaunch: "App Store & Google Play",
    featH2: "Built for basement gyms — 100% offline",
    feats: [
      ["IWF Plate Rack & 1-Tap Warm-Up Ramp", "Launch the interactive IWF 7-color plate rack (25 Red, 20 Blue, 15 Yellow, 10 Green, 5 Chalk, 2.5 Black, 1.25 Silver) from any barbell lift, auto-calculate 3-to-4-step warm-up ramps (Bar, 50%, 75%, 90%), and insert all warm-up sets atomically in 1 tap with 5-second Undo."],
      ["Ghost Prefill & One-Hand Step Keys", "Start in 0 seconds with 5 built-in splits (Push, Pull, Legs, Upper/Lower, Big 3) or unlimited custom routines. Previous-session ghost prefill (PREV 80×8) commits sets in 1 tap, while inline one-hand step keys (-5/-2.5/+2.5/+5 kg or -10/-5/+5/+10 lb) and Dumbbell ×2 toggle speed up heavy sets."],
      ["Auto-Start Zero-Drift Rest Timer (-15s / +30s)", "Timestamp-accurate background rest timer (auto-start toggle, 60/90/120/180s presets, -15s / +30s / Skip) maintains 0-second drift even when your screen is locked, with finish haptics and optional local alerts."],
      ["33-Path Anatomical Muscle Heatmap & 9:16 PR Sheet", "Track 7-day load across a 33-path front/back anatomical SVG muscle heatmap, 30-day weekly volume, Big 3 total, and Epley 1RM across 96 exercises. Export brutalist 9:16 PR Spec Sheet PNGs, share offline routine codes, and keep local JSON backups."],
    ],
    honestH2: "Zero Keypad Banners · offline",
    honestBody: "offline, Supported by Non-Intrusive Ads: Active workout logging never displays bottom banners near your keypad or step keys. Every core tracking feature—unlimited routines, IWF plate & warm-up ramp calculator, 33-path muscle heatmap, 1RM tracking, and JSON backup—is completely free, with optional short rewarded ads for 24h All-Time 1RM trends and themes. Designed for general workout tracking only; does not provide medical advice.",
    footerTag: "Offline Gym Log · IWF Barbell Plate, Warm-Up Ramp & 1RM Calculator · offline.",
  },
  ko: {
    appName: "LoadRack — 헬스 기록 & 원판 계산기",
    webToolName: "LoadRack IWF 바벨 원판·워밍업 램프·1RM 계산기",
    title: "LoadRack — IWF 원판·워밍업 램프·1RM 계산기",
    desc: "IWF 컬러 바벨 원판 조합, 4단계 워밍업 램프, Epley 1RM을 계산하세요. 로그인 0초·한 손 스텝 키·-15s/+30s 타이머·33부위 근육맵.",
    navTool: "계산기 & 앱",
    badges: ["App Store · Google Play 출시 · 6개 언어", "인터랙티브 IWF 원판·워밍업 도구", "로그인 0초 · 오프라인 · 로컬 SQLite"],
    h1: "IWF 원판 랙 · 워밍업 램프 · 1RM 계산기 — 오프라인.",
    lead: "아래 웹 계산기에서 kg/lb 단위와 바벨(20/15/10kg · 45/35/25lb)을 고르고 한 손 스텝 키(-5/-2.5/+2.5/+5kg · -10/-5/+5/+10lb)로 중량을 조절해 보세요. 편측 IWF 7색 원판 조합, 3~4단계 워밍업 램프, Epley 1RM을 로그인 없이 즉시 계산합니다.",
    targetWeightLabel: "목표 바벨 중량",
    paletteHead: "IWF 컬러 원판을 탭해 양쪽 1쌍(+2면)씩 추가하세요",
    removePair: "바깥 원판 1쌍 제거",
    emptyBar: "빈 바벨로 초기화",
    tabRamp: "워밍업 램프",
    tabRm: "Epley 1RM",
    rampWorking: "목표 본세트 중량 (빈 봉 · 50% · 75% · 90%)",
    onBar: "적재됨",
    rampNote: "최소 원판 단위(2.5kg / 5lb)로 자동 보정됩니다. LoadRack 앱에서는 워밍업 세트 전체를 해당 종목 최상단에 1탭으로 일괄 삽입합니다(PR 무오염 · 5초 Undo).",
    rmEstLabel: "추정 1RM (Epley 공식)",
    repsPrompt: "현재 적재 중량 반복 횟수:",
    dbOff: "덤벨 ×2 꺼짐",
    rmCols: ["목표", "% 1RM", "추정 중량", "적재"],
    geoQ: "LoadRack이란 무엇인가요?",
    geoBody: "LoadRack(com.devluce.loadrack)은 회원가입 없이 0초 만에 시작하는 오프라인 헬스 운동 기록 및 IWF 컬러 바벨 원판·워밍업 램프 계산기 앱입니다. 편측 7색 원판 조합(20/15/10kg · 45/35/25lb)과 3~4단계 워밍업 램프(빈 봉·50%·75%·90%) 1탭 삽입, 직전 세션 고스트 프리필(PREV 80×8)과 한 손 스텝 키(-5/-2.5/+2.5/+5kg), 자동 시작 0초 오차 휴식 타이머(-15s/+30s), 전면/후면 33패스 해부학 근육 히트맵, 96종목, JSON 백업을 기기 로컬에 제공합니다.",
    bridgeCopy: "지하 헬스장 오프라인에서 고스트 프리필·한 손 스텝 키·자동 휴식 타이머(-15s/+30s)를 쓰고 싶다면 App Store 또는 Google Play에서 LoadRack을 받아보세요.",
    rampCtaLabel: "LoadRack 앱에서 워밍업 1탭 자동 입력",
    rmCtaLabel: "LoadRack 앱에서 1RM·PR 오프라인 기록",
    ctaLaunch: "App Store · Google Play",
    featH2: "지하 헬스장 100% 오프라인 실전 설계",
    feats: [
      ["IWF 원판 랙 & 1탭 워밍업 램프", "바벨 종목에서 IWF 7색 원판 랙(25 레드·20 블루·15 옐로우·10 그린·5 화이트·2.5 블랙·1.25 실버)과 3~4단계 워밍업 램프를 즉시 산출하고 1탭으로 일괄 삽입하세요(5초 Undo)."],
      ["고스트 프리필 & 한 손 직각 스텝 키", "5종 기본 분할(Push·Pull·Legs·상하체·3대 운동)과 무제한 커스텀 루틴, 이전 세션 고스트 프리필(PREV 80×8) 1탭 확정, 한 손 스텝 키(-5/-2.5/+2.5/+5kg)와 덤벨 ×2 토글을 지원합니다."],
      ["자동 시작 0초 오차 휴식 타이머 (-15s / +30s)", "본세트 완료 시 자동 시작되는(설정 ON/OFF) 타임스탬프 기반 휴식 타이머(60/90/120/180초, -15s/+30s/건너뛰기)는 화면 잠금 중에도 오차 0초로 동기화됩니다."],
      ["33패스 해부학 근육맵 & 9:16 PR 스펙시트", "전면/후면 33패스 해부학 SVG 근육 히트맵(7일), 30일 주간 볼륨, 3대 합계, 96종목 1RM을 추적하고 9:16 PR 스펙시트 PNG·오프라인 루틴 코드·JSON 백업을 활용하세요."],
    ],
    honestH2: "키패드 배너 0건 · 오프라인",
    honestBody: "비침습 광고 기반 오프라인: 활성 세트 입력 화면과 키패드 근처에는 배너 광고가 전혀 노출되지 않습니다. 무제한 루틴, IWF 원판·워밍업 계산기, 33패스 근육 히트맵, 1RM 추적, JSON 백업이 모두 이며 전체 기간 추이와 테마는 자발적 짧은 광고로 24시간 개방됩니다. 본 앱은 일반 운동 기록 도구이며 의학적 조언을 제공하지 않습니다.",
    footerTag: "오프라인 헬스 기록 · IWF 바벨 원판·워밍업 램프·1RM 계산기 · 오프라인.",
  },
  ja: {
    appName: "LoadRack — 筋トレ記録＆プレート計算",
    webToolName: "LoadRack IWF バーベルプレート・ウォームアップ・1RM 計算機",
    title: "LoadRack — IWF プレート・ウォームアップ・1RM計算",
    desc: "IWFカラーバーベルプレート構成・4段階ウォームアップ・Epley 1RMを計算。登録ゼロ・片手ステップキー・-15s/+30sタイマー・33部位筋肉マップ。",
    navTool: "計算機＆アプリ",
    badges: ["App Store・Google Play 公開中・6言語", "IWFプレート＆ウォームアップ計算", "登録不要・オフライン"],
    h1: "IWF プレートラック・ウォームアップ・1RM計算機 — オフライン。",
    lead: "目標重量（kg / lb）とバー（20/15/10kg・45/35/25lb）を選び、片手ステップキー（-5/-2.5/+2.5/+5kg）で微調整。片側IWF 7色プレート構成、3〜4段階ウォームアップ、Epley 1RMを登録不要で即算出します。",
    targetWeightLabel: "目標バーベル重量",
    paletteHead: "IWFカラープレートをタップして両側1組（+2枚）追加",
    removePair: "外側1組を外す",
    emptyBar: "バーのみに戻す",
    tabRamp: "ウォームアップ",
    tabRm: "Epley 1RM",
    rampWorking: "本番セット目標（バー · 50% · 75% · 90%）",
    onBar: "積載中",
    rampNote: "最小プレート単位（2.5kg / 5lb）に自動スナップ。LoadRackアプリならウォームアップ全セットを1タップで種目先頭に一括挿入できます（PR非汚染・5秒Undo）。",
    rmEstLabel: "推定 1RM（Epley式）",
    repsPrompt: "現在重量での反復回数:",
    dbOff: "ダンベル ×2 OFF",
    rmCols: ["目標", "% 1RM", "推定重量", "適用"],
    geoQ: "LoadRack とは？",
    geoBody: "LoadRack（com.devluce.loadrack）は登録不要・オフラインのオフライン筋トレ記録＆IWFカラープレート・ウォームアップ計算機アプリです。片側IWF 7色プレート構成、3〜4段階ウォームアップ1タップ挿入、前回ゴースト入力（PREV 80×8）と片手ステップキー（-5/-2.5/+2.5/+5kg）、-15s/+30s自動休憩タイマー、前後33パス解剖学筋肉ヒートマップ、96種目、JSONバックアップを端末内完結で提供します。",
    bridgeCopy: "電波の届かない地下ジムでも前回ゴースト入力・片手ステップキー・-15s/+30s自動タイマーを使いたいなら App Store・Google Play で LoadRack を入手できます。",
    rampCtaLabel: "LoadRackアプリでウォームアップを1タップ挿入",
    rmCtaLabel: "LoadRackアプリで1RM・PRをオフライン記録",
    ctaLaunch: "App Store・Google Play",
    featH2: "地下ジム特化の完全オフライン設計",
    feats: [
      ["IWF プレートラック＆1タップ・ウォームアップ", "IWF 7色カラープレート構成と3〜4段階ウォームアップランプ（バー・50%・75%・90%）を自動計算し、アプリ内で1タップ一括挿入（5秒Undo対応）。"],
      ["前回ゴースト入力＆片手ステップキー", "5種プリセットと無制限カスタムメニュー。前回記録ゴースト（PREV 80×8）をチェック1タップ確定、片手ステップキー（-5/-2.5/+2.5/+5kg）とダンベル×2切替を搭載。"],
      ["0秒誤差・自動休憩タイマー（-15s / +30s）", "メインセット完了で自動開始するタイムスタンプ式タイマー（60/90/120/180秒、-15s/+30s/スキップ）。画面ロック後も誤差ゼロで同期。"],
      ["33パス解剖学筋肉マップ＆9:16 PRシート", "前後33パスSVG筋肉ヒートマップ（7日間）、30日週間ボリューム、BIG3合計、96種目1RM、9:16 PRスペックシートPNG＆JSONバックアップ対応。"],
    ],
    honestH2: "入力中バナーゼロ・100% ",
    honestBody: "控えめな広告による100%運営：アクティブなセット記録画面とキーパッド周辺にバナー広告は一切表示されません。無制限メニュー、IWFプレート＆ウォームアップ計算、33部位筋肉マップ、JSONバックアップまですべて。一般的な筋トレ記録ツールであり医療助言は行いません。",
    footerTag: "オフライン筋トレ記録 · IWFプレート・ウォームアップ・1RM計算機 · オフライン。",
  },
  es: {
    appName: "LoadRack: Diario Gym y Discos",
    webToolName: "LoadRack Calculadora de Discos IWF, Calentamiento y 1RM",
    title: "LoadRack — Calculadora de Discos IWF y 1RM",
    desc: "Calcula discos IWF por lado, rampas de calentamiento de 4 pasos y 1RM Epley online. Diario de gimnasio offline con temporizador -15s/+30s.",
    navTool: "Calculadora y App",
    badges: ["App Store y Google Play · 6 Idiomas", "Calculadora IWF y Calentamiento", "Sin Cuenta · Offline"],
    h1: "Discos IWF, Rampa de Calentamiento y 1RM — offline.",
    lead: "Introduce tu peso objetivo en kg o lb, elige barra (20/15/10 kg o 45/35/25 lb), ajusta con teclas a una mano (-5/-2.5/+2.5/+5 kg), genera una rampa de 3–4 pasos y estima tu 1RM Epley al instante.",
    targetWeightLabel: "Peso objetivo en barra",
    paletteHead: "Toca un disco IWF para añadir un par (+2 lados)",
    removePair: "Quitar par exterior",
    emptyBar: "Vaciar barra",
    tabRamp: "Calentamiento",
    tabRm: "1RM Epley",
    rampWorking: "Objetivo serie efectiva (Barra · 50% · 75% · 90%)",
    onBar: "En barra",
    rampNote: "Ajustado al disco mínimo (2.5 kg / 5 lb). En la app LoadRack, inserta todas las series de calentamiento al inicio del ejercicio en 1 toque (sin alterar PR y con deshacer 5 s).",
    rmEstLabel: "1RM Estimado (Epley)",
    repsPrompt: "Repeticiones con este peso:",
    dbOff: "Mancuernas ×2 NO",
    rmCols: ["Meta", "% 1RM", "Carga est.", "Barra"],
    geoQ: "¿Qué es LoadRack?",
    geoBody: "LoadRack (com.devluce.loadrack) es un diario de pesas Offline y sin registro con calculadora interactiva de discos IWF a color, rampa de calentamiento (Barra, 50%, 75%, 90%), prefijado fantasma (PREV 80×8), teclas a una mano (-5/-2.5/+2.5/+5 kg), temporizador automático -15s/+30s sin desfase, mapa muscular anatómico de 33 zonas, 96 ejercicios y respaldo JSON gratuito.",
    bridgeCopy: "¿Lo necesitas sin señal en tu gimnasio con prefijado fantasma, teclas a una mano y temporizador -15s/+30s? Consigue LoadRack en App Store o Google Play.",
    rampCtaLabel: "Inserta el calentamiento en 1 toque en LoadRack",
    rmCtaLabel: "Registra tu 1RM y PRs offline en LoadRack",
    ctaLaunch: "App Store y Google Play",
    featH2: "Diseñado para gimnasios sin cobertura — 100 % offline",
    feats: [
      ["Discos IWF y Rampa de Calentamiento en 1 Toque", "Visualiza discos IWF de 7 colores por lado y genera rampas progresivas de 3–4 pasos (Barra, 50%, 75%, 90%) insertables en 1 toque con deshacer de 5 segundos."],
      ["Prefijado Fantasma y Teclas a Una Mano", "Empieza en 0 segundos con 5 rutinas base o rutinas ilimitadas. Confirma tu marca previa (PREV 80×8) en 1 toque y ajusta peso con teclas rápidas (-5/-2.5/+2.5/+5 kg) o Mancuernas ×2."],
      ["Temporizador Automático Sin Desfase (-15s / +30s)", "Temporizador preciso por marca de tiempo (60/90/120/180 s con -15s / +30s / Saltar) que sigue exacto con pantalla bloqueada."],
      ["Mapa Anatómico de 33 Zonas y Ficha PR 9:16", "Controla carga de 7 días en mapa SVG frontal/posterior de 33 trazos, volumen de 30 días, total de los 3 Grandes, 96 ejercicios, fichas PNG 9:16 y respaldo JSON."],
    ],
    honestH2: "Cero Banners en Teclado · offline",
    honestBody: "offline con anuncios no intrusivos: jamás mostramos banners junto al teclado durante el registro activo. Rutinas ilimitadas, calculadora IWF, mapa de 33 zonas, 1RM y respaldo JSON son. Herramienta deportiva general; no ofrece consejo médico.",
    footerTag: "Diario Gym Offline · Discos IWF, Calentamiento y 1RM · offline.",
  },
  de: {
    appName: "LoadRack: Gym Log & Scheiben",
    webToolName: "LoadRack IWF-Hantelscheiben-, Aufwärm- & 1RM-Rechner",
    title: "LoadRack — IWF-Scheiben-, Aufwärm- & 1RM-Rechner",
    desc: "IWF-Hantelscheiben je Seite, 4-Stufen-Aufwärmrampe & Epley-1RM online berechnen. Kontofreies Offline-Gym-Log mit -15s/+30s Timer.",
    navTool: "Rechner & App",
    badges: ["App Store & Google Play · 6 Sprachen", "Live IWF- & Aufwärmrechner", "Kein Konto · Offline"],
    h1: "IWF-Scheibenrechner, Aufwärmrampe & 1RM — offline.",
    lead: "Zielgewicht in kg oder lb eingeben, Stange wählen (20/15/10 kg oder 45/35/25 lb), mit Einhand-Tasten (-5/-2,5/+2,5/+5 kg) feinjustieren und Aufwärmrampe plus Epley-1RM sofort im Browser berechnen.",
    targetWeightLabel: "Zielgewicht Langhantel",
    paletteHead: "IWF-Farbscheibe antippen für ein Paar (+2 Seiten)",
    removePair: "Äußeres Paar entfernen",
    emptyBar: "Leere Stange",
    tabRamp: "Aufwärmrampe",
    tabRm: "Epley 1RM",
    rampWorking: "Arbeitssatz-Ziel (Stange · 50% · 75% · 90%)",
    onBar: "Auf Stange",
    rampNote: "Automatisch auf das kleinste Scheibenmaß (2,5 kg / 5 lb) gerundet. In der LoadRack-App fügst du alle Aufwärmsätze per 1 Tipp oben ein (PR-neutral mit 5-Sek-Undo).",
    rmEstLabel: "Geschätztes 1RM (Epley)",
    repsPrompt: "Wiederholungen mit geladenem Gewicht:",
    dbOff: "Kurzhantel ×2 AUS",
    rmCols: ["Ziel", "% 1RM", "Schätzlast", "Stange"],
    geoQ: "Was ist LoadRack?",
    geoBody: "LoadRack (com.devluce.loadrack) ist ein 100 % s, kontofreies Offline-Krafttraining-Logbuch mit interaktivem IWF-Farbscheibenrechner, 3–4-stufiger Aufwärmrampe (Stange, 50%, 75%, 90%), Ghost-Prefill (PREV 80×8), Einhand-Schritttasten (-5/-2,5/+2,5/+5 kg), automatischem driftfreiem -15s/+30s Pausentimer, 33-Pfad-Muskel-Heatmap, 96 Übungen und lokalem JSON-Backup.",
    bridgeCopy: "Du brauchst das offline im Keller-Gym mit Ghost-Prefill, Einhand-Tasten & -15s/+30s Auto-Timer? Hol dir LoadRack im App Store oder bei Google Play.",
    rampCtaLabel: "Aufwärmsätze per 1 Tipp in LoadRack einfügen",
    rmCtaLabel: "1RM & PRs offline in LoadRack erfassen",
    ctaLaunch: "App Store & Google Play",
    featH2: "Gebaut für Keller-Gyms — 100 % offline",
    feats: [
      ["IWF-Scheibenrack & 1-Tap-Aufwärmrampe", "Berechne IWF-7-Farben-Scheiben je Seite und 3–4-stufige Aufwärmrampen (Stange, 50%, 75%, 90%) und füge sie in der App per 1 Tipp oben ein (5-Sek-Undo)."],
      ["Ghost-Prefill & Einhand-Schritttasten", "Starte in 0 Sek. mit 5 Basis-Splits oder unbegrenzten Plänen. Ghost-Prefill (PREV 80×8) bestätigt Sätze per 1 Tipp, Einhand-Tasten (-5/-2,5/+2,5/+5 kg) und Kurzhantel ×2 sparen Zeit."],
      ["Driftfreier Auto-Pausentimer (-15s / +30s)", "Zeitstempelgenauer Hintergrund-Timer (60/90/120/180 s mit -15s / +30s / Überspringen) läuft auch bei gesperrtem Display ohne Drift."],
      ["33-Pfad-Muskel-Heatmap & 9:16-PR-Spec-Sheet", "Verfolge 7-Tage-Belastung per 33-Pfad-SVG-Muskelkarte, 30-Tage-Volumen, KDK-Total und 1RM für 96 Übungen – plus 9:16-PR-Karten und s JSON-Backup."],
    ],
    honestH2: "Keine Tastatur-Banner · offline",
    honestBody: "100 % mit dezenter Werbung: Während der aktiven Satzeingabe erscheinen niemals Banner an Tastenfeld oder Schritttasten. Unbegrenzte Pläne, IWF-Rechner, 33-Zonen-Heatmap, 1RM und JSON-Backup sind. Nur zur allgemeinen Trainingsdokumentation – keine medizinische Beratung.",
    footerTag: "Offline Gym Log · IWF-Scheiben-, Aufwärm- & 1RM-Rechner · offline.",
  },
  "zh-hant": {
    appName: "LoadRack — 重訓紀錄與槓片計算機",
    webToolName: "LoadRack IWF 槓片、暖身組與 1RM 計算機",
    title: "LoadRack — IWF 彩色槓片、暖身組與 1RM 計算機",
    desc: "線上計算 IWF 槓片組合、4 階段暖身斜坡與 Epley 1RM。免登入離線重訓紀錄，內建單手微調鍵、-15s/+30s 計時器與 33 部位肌群圖。",
    navTool: "計算機與 App",
    badges: ["App Store・Google Play 已上架 · 6 語言", "互動 IWF 槓片與暖身計算", "免登入 · 離線"],
    h1: "IWF 槓片架・暖身組斜坡・1RM 計算機 — 離線。",
    lead: "輸入目標重量（kg / lb）、選擇槓鈴（20/15/10 kg 或 45/35/25 lb），用單手微調鍵（-5/-2.5/+2.5/+5 kg）調整重量，立即顯示單邊 IWF 7 色槓片組合、3–4 階段暖身組與 Epley 1RM。",
    targetWeightLabel: "目標槓鈴重量",
    paletteHead: "點擊任一 IWF 彩色槓片加入一對（左右各 1 片）",
    removePair: "卸下最外側一對",
    emptyBar: "清空為空槓",
    tabRamp: "暖身組斜坡",
    tabRm: "Epley 1RM",
    rampWorking: "正式組目標重量（空槓 · 50% · 75% · 90%）",
    onBar: "已裝上",
    rampNote: "自動對齊最小槓片級距（2.5 kg / 5 lb）。在 LoadRack App 中可一鍵將整組暖身組插入該動作頂端（不影響 PR 並支援 5 秒復原）。",
    rmEstLabel: "預估 1RM（Epley 公式）",
    repsPrompt: "目前重量可完成次數：",
    dbOff: "啞鈴 ×2 關閉",
    rmCols: ["目標", "% 1RM", "預估重量", "套用"],
    geoQ: "什麼是 LoadRack？",
    geoBody: "LoadRack（com.devluce.loadrack）是一款免登入、離線的離線重訓紀錄與互動式 IWF 彩色槓片、暖身組斜坡與 1RM 計算機 App。支援單邊 7 色槓片計算、3–4 階段暖身斜坡一鍵插入、上次紀錄灰階預填（PREV 80×8）與單手微調鍵（-5/-2.5/+2.5/+5 kg）、自動啟動零誤差 -15s/+30s 組間計時器、正背面 33 路徑解剖學肌群熱力圖、96 種動作與本機 JSON 備份。",
    bridgeCopy: "想在無訊號地下室健身房使用上次預填、單手微調鍵與 -15s/+30s 自動計時器？立即前往 App Store 或 Google Play 取得 LoadRack。",
    rampCtaLabel: "在 LoadRack App 中一鍵匯入暖身組",
    rmCtaLabel: "在 LoadRack App 中離線紀錄 1RM 與 PR",
    ctaLaunch: "App Store 與 Google Play",
    featH2: "為地下室健身房打造 — 100% 離線",
    feats: [
      ["IWF 彩色槓片架與一鍵暖身斜坡", "從任何槓鈴動作呼叫 IWF 7 色槓片架並自動算出 3–4 階段暖身組（空槓・50%・75%・90%），一鍵批量插入且支援 5 秒復原。"],
      ["上次紀錄預填與單手微調鍵", "內建 5 套課表與無上限自訂課表。灰階預填（PREV 80×8）按一下即紀錄，搭配單手微調鍵（-5/-2.5/+2.5/+5 kg）與啞鈴 ×2 切換。"],
      ["零誤差自動組間計時器（-15s / +30s）", "正式組打勾即自動開始（設定可開關）的時間戳計時器（60/90/120/180 秒，-15s/+30s/略過），鎖定螢幕依舊零誤差。"],
      ["33 路徑解剖學肌群圖與 9:16 PR 戰績卡", "追蹤 7 日正背面 33 路徑 SVG 肌群熱力圖、30 日週容量、三項總和與 96 動作 1RM，支援 9:16 PR 卡匯出與 JSON 備份。"],
    ],
    honestH2: "鍵盤區零橫幅・離線",
    honestBody: "非侵入式廣告維持 離線：訓練紀錄與微調鍵盤畫面絕不出現底部橫幅。無上限課表、IWF 槓片與暖身計算機、33 路徑肌群熱力圖、1RM 與 JSON 備份皆開放。僅供一般健身紀錄，不提供醫療建議。",
    footerTag: "離線重訓紀錄 · IWF 槓片、暖身組與 1RM 計算機 · 離線。",
  },
};

const LR_IOS_BASE = "https://apps.apple.com/app/id6842466492";
const LR_PLAY_BASE = "https://play.google.com/store/apps/details?id=com.devluce.loadrack";
const LR_APPLE_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z"/></svg>`;
const LR_PLAY_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.1l-.1.1zm12.6 12.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1zm-12.5 7 9.9-5.6-3.2-3.2-6.7 8.8zm0-19.6 6.7 8.8 3.2-3.2-9.9-5.6z"/></svg>`;

export function renderLoadRack(langKey) {
  const d = LR_DATA[langKey];
  const U = UI_COMMON[langKey];
  const l = LANG_MAP[langKey];
  const canon = fullUrl("loadrack", langKey);
  const rampIosHref = appStoreUrlWithAttr(LR_IOS_BASE, "loadrack", "tool_ramp");
  const rampPlayHref = playStoreUrlWithAttr(LR_PLAY_BASE, "loadrack", "tool_ramp");
  const rmIosHref = appStoreUrlWithAttr(LR_IOS_BASE, "loadrack", "tool_rm");
  const rmPlayHref = playStoreUrlWithAttr(LR_PLAY_BASE, "loadrack", "tool_rm");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/assets/icons/loadrack.png`, width: 512, height: 512 },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "whchoi000@gmail.com", availableLanguage: ALL_IN_LANGUAGE },
      },
      {
        "@type": "WebApplication",
        "@id": `${canon}#webtool`,
        name: d.webToolName,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: d.desc,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/loadrack/#app`,
        name: d.appName,
        identifier: "com.devluce.loadrack",
        applicationCategory: "HealthApplication",
        operatingSystem: "iOS 15.1+, Android 10+",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        installUrl: [LR_IOS_BASE, LR_PLAY_BASE],
        downloadUrl: [LR_IOS_BASE, LR_PLAY_BASE],
        sameAs: [LR_IOS_BASE, LR_PLAY_BASE],
        image: `${SITE_ORIGIN}/assets/icons/loadrack.png`,
        description: d.desc,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(d.title)}</title>
  <meta name="description" content="${escHtml(d.desc)}" />
  <meta name="theme-color" content="#0F1012" />
  <link rel="canonical" href="${canon}" />
${renderHreflangTags("loadrack")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/loadrack-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/loadrack-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(d.title)}" />
  <meta property="og:description" content="${escHtml(d.desc)}" />
  <meta property="og:url" content="${canon}" />
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/loadrack.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(d.title)}" />
  <meta name="twitter:description" content="${escHtml(d.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/loadrack.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@600;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/loadrack/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>
  <div class="iwf-stripe" aria-hidden="true"></div>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${pagePath("loadrack", langKey)}">
        <img class="brand__icon" src="/assets/icons/loadrack-192.png" alt="LoadRack icon" width="192" height="192" />
        <span>LoadRack</span>
      </a>
      <nav class="nav-links" aria-label="LoadRack navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${pagePath("loadrack", langKey)}" aria-current="page">${escHtml(d.navTool)}</a>
        <a href="${privacyPath("loadrack", langKey)}">${escHtml(U.privacy)}</a>
        <a href="${supportPath("loadrack", langKey)}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container">
        <div class="hero__intro">
          <div class="status-row">
            <span class="badge badge--red">${escHtml(d.badges[0])}</span>
            <span class="badge badge--gold">${escHtml(d.badges[1])}</span>
            <span class="badge">${escHtml(d.badges[2])}</span>
          </div>
          <h1>${escHtml(d.h1)}</h1>
          <p class="lead">${escHtml(d.lead)}</p>
        </div>

        <div id="loadrack-calc" class="calc-grid" data-lang="${langKey}">
          <section class="rack-card" aria-label="${escHtml(d.webToolName)}">
            <div class="rack-topbar">
              <div class="seg-group" role="group" aria-label="kg / lb">
                <button type="button" class="seg-btn is-active" data-unit="kg">kg</button>
                <button type="button" class="seg-btn" data-unit="lb">lb</button>
              </div>
              <div id="lr-bar-row" class="seg-group" role="group" aria-label="Barbell"></div>
            </div>

            <div class="weight-control">
              <div class="weight-stepper" aria-label="Step keys">
                <button type="button" id="lr-step-minus-major" class="step-btn step-btn--major">-5</button>
                <button type="button" id="lr-step-minus" class="step-btn">-2.5</button>
                <div class="weight-input-wrap">
                  <label for="lr-weight-input" class="skip-link">${escHtml(d.targetWeightLabel)}</label>
                  <input id="lr-weight-input" class="weight-input" type="number" step="0.5" min="0" max="1200" value="100" inputmode="decimal" />
                  <span id="lr-unit-label" class="weight-unit">kg</span>
                </div>
                <button type="button" id="lr-step-plus" class="step-btn">+2.5</button>
                <button type="button" id="lr-step-plus-major" class="step-btn step-btn--major">+5</button>
              </div>
              <div id="lr-presets" class="preset-row" aria-label="Presets"></div>
            </div>

            <div class="barbell-well">
              <svg id="lr-barbell-svg" class="barbell-svg" viewBox="0 0 640 156" width="640" height="156" role="img" aria-label="IWF barbell plate visualization"></svg>
            </div>

            <div class="breakdown-bar tabular">
              <span id="lr-breakdown">20kg &times; 2</span>
              <strong id="lr-loaded">100 kg</strong>
            </div>

            <div id="lr-snap" class="snap-note" role="status">
              <span id="lr-snap-text"></span>
              <button type="button" id="lr-snap-btn" class="snap-btn"></button>
            </div>

            <div class="plate-palette-head">
              <span>${escHtml(d.paletteHead)}</span>
            </div>
            <div id="lr-plate-chips" class="plate-chips"></div>

            <div class="rack-actions">
              <button type="button" id="lr-strip-last" class="rack-action-btn">${escHtml(d.removePair)}</button>
              <button type="button" id="lr-clear-bar" class="rack-action-btn">${escHtml(d.emptyBar)}</button>
            </div>
          </section>

          <section class="rm-card" aria-label="${escHtml(d.tabRamp)} &amp; ${escHtml(d.tabRm)}">
            <div class="panel-tabs" role="tablist">
              <button type="button" class="panel-tab is-active" role="tab" aria-selected="true" data-panel-tab="ramp">${escHtml(d.tabRamp)}</button>
              <button type="button" class="panel-tab" role="tab" aria-selected="false" data-panel-tab="rm">${escHtml(d.tabRm)}</button>
            </div>

            <div id="lr-pane-ramp" class="panel-pane" role="tabpanel">
              <div class="ramp-head">
                <div>
                  <div class="ramp-head__label">${escHtml(d.rampWorking)}</div>
                  <div id="lr-ramp-working" class="ramp-head__val tabular">100 kg</div>
                </div>
                <button type="button" id="lr-ramp-reset-work" class="rm-load-btn">${escHtml(d.onBar)}</button>
              </div>
              <div id="lr-ramp-list" class="ramp-list"></div>
              <p class="ramp-note">${escHtml(d.rampNote)}</p>
              <div class="tool-store-cta">
                <p class="tool-store-cta__label">${escHtml(d.rampCtaLabel)}</p>
                <div class="tool-store-cta__btns">
                  <a class="btn btn--primary tool-store-cta__btn" href="${escHtml(rampIosHref)}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="loadrack" data-store="app_store" data-slot="tool_ramp">${LR_APPLE_SVG}<span>App Store</span></a>
                  <a class="btn btn--secondary tool-store-cta__btn" href="${escHtml(rampPlayHref)}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="loadrack" data-store="google_play" data-slot="tool_ramp">${LR_PLAY_SVG}<span>Google Play</span></a>
                </div>
              </div>
            </div>

            <div id="lr-pane-rm" class="panel-pane" role="tabpanel" hidden>
              <div class="rm-hero">
                <span class="rm-hero__label">${escHtml(d.rmEstLabel)}</span>
                <span id="lr-1rm-val" class="rm-hero__val tabular">116.7 kg</span>
              </div>
              <div class="rm-controls-head">
                <span>${escHtml(d.repsPrompt)}</span>
                <button type="button" id="lr-db-x2" class="db-toggle" aria-pressed="false">${escHtml(d.dbOff)}</button>
              </div>
              <div id="lr-reps-row" class="reps-row" role="group"></div>
              <table class="rm-table">
                <thead>
                  <tr>
${d.rmCols.map((c) => `                    <th scope="col">${escHtml(c)}</th>`).join("\n")}
                  </tr>
                </thead>
                <tbody id="lr-rm-tbody"></tbody>
              </table>
              <div class="tool-store-cta">
                <p class="tool-store-cta__label">${escHtml(d.rmCtaLabel)}</p>
                <div class="tool-store-cta__btns">
                  <a class="btn btn--primary tool-store-cta__btn" href="${escHtml(rmIosHref)}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="loadrack" data-store="app_store" data-slot="tool_rm">${LR_APPLE_SVG}<span>App Store</span></a>
                  <a class="btn btn--secondary tool-store-cta__btn" href="${escHtml(rmPlayHref)}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="loadrack" data-store="google_play" data-slot="tool_rm">${LR_PLAY_SVG}<span>Google Play</span></a>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div class="geo-summary">
          <strong>${escHtml(d.geoQ)}</strong> ${escHtml(d.geoBody)}
        </div>

        <div class="bridge-cta">
          <p>${escHtml(d.bridgeCopy)}</p>
          <a class="btn btn--primary" href="${supportPath("loadrack", langKey)}#launch">${escHtml(d.ctaLaunch)}</a>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="loadrack-features">
      <div class="container">
        <h2 id="loadrack-features">${escHtml(d.featH2)}</h2>
        <div class="feature-ledger">
${d.feats.map(([ft, fb]) => `          <div class="feature-row"><h3>${escHtml(ft)}</h3><p>${escHtml(fb)}</p></div>`).join("\n")}
        </div>
        <div class="lang-pill-row" aria-label="Supported languages">
          <span class="lang-pill">English (en)</span>
          <span class="lang-pill">한국어 (ko)</span>
          <span class="lang-pill">日本語 (ja)</span>
          <span class="lang-pill">Español (es)</span>
          <span class="lang-pill">Deutsch (de)</span>
          <span class="lang-pill">繁體中文 (zh-Hant)</span>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">LoadRack by DevLuce Studio</div>
          <p style="margin:6px 0 0;">${escHtml(d.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privacyPath("loadrack", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("loadrack", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
${renderFooterLangBar("loadrack", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>
  <script src="/loadrack/plate-calc.js" defer></script>
</body>
</html>
`;
}

/* ============================================================
 * 8. PEAKDECK
 * ============================================================ */
const PD_DATA = {
  en: {
    appName: "PeakDeck: TriPeaks Solitaire",
    webToolName: "PeakDeck Daily Fair Deal Web Demo",
    title: "PeakDeck — Fair Portrait TriPeaks Solitaire (Demo)",
    desc: "Play today's 100% solvable fair TriPeaks Solitaire deal in your browser. Portrait one-hand card game with 0 coins, 0 hearts & 6 layouts.",
    navDemo: "Daily Demo",
    badges: ["TestFlight Beta", "100% Solvable Fair Deals", "6 Languages · 0 Coins"],
    h1: "One-Hand Portrait TriPeaks — Zero Coins, 100% Solvable.",
    lead: "PeakDeck is an offline-first portrait TriPeaks Solitaire card game by DevLuce for comfortable one-hand play. Every deal is generated with a deterministic xoshiro128** solver and verified 100% solvable with zero wildcards before your first tap.",
    pills: ["7-Column Portrait Peaks (6 Layouts)", "100% Solvable Verified Deals", "5-Chain Wild Card Surge", "4-Color Suit Accessibility", "6 Languages · 100% Offline"],
    howTo: "How to play today’s web demo: Tap any highlighted card that is 1 rank higher or lower than the Waste pile (Aces wrap seamlessly with Kings and 2s). Chain 5 matches without drawing from Stock to charge a Wild Card, and use 3 Undos per deal.",
    ctaLaunch: "Beta & Launch Status",
    demoDaily: "Daily Fair Seed",
    demoScore: "Score 0",
    demoChain: "0 Chain",
    demoWildRule: "5 Chain = Wild +1",
    demoUndo: "Undo",
    demoWild: "Wild",
    demoFourColor: "4-Color Suits",
    demoRestart: "Restart Daily Seed",
    featH2: "Why portrait TriPeaks feels better on PeakDeck",
    feats: [
      ["6 Sculpted 7-Column Portrait Layouts", "Cycle cleanly through Three Peaks, Twin Arch, Cascade Crown, Canyon Ridge, Sun Spire, and Diamond Crest—engineered for jumbo cards on vertical phone screens."],
      ["Verified 100% Solvable Fair Seeds", "Every stage and daily seed is verified solvable by a deterministic solver with zero wildcards before play starts, ending frustrating dead-end shuffles."],
      ["5-Chain Wild Surge & 3 Undos", "String together 5 matches without touching Stock to charge a Wild Card (up to 2 banked) and undo mistakes freely up to 3 times per deal."],
      ["Offline · Local SQLite · JSON Backup", "Zero coins, zero energy bars, and zero accounts. Supported strictly by G-rated Google AdMob with full local SQLite persistence and JSON backup/restore."],
    ],
    footerTag: "One-Hand Portrait TriPeaks Solitaire · 100% Solvable Fair Deals.",
  },
  ko: {
    appName: "PeakDeck — 트라이픽스 카드 솔리테어",
    webToolName: "PeakDeck 오늘의 공정 트라이픽스 1판 웹 데모",
    title: "PeakDeck — 오늘의 공정 트라이픽스 솔리테어 1판 플레이",
    desc: "코인·하트 없는 100% 해답 보장 트라이픽스 솔리테어 오늘의 시드 1판을 브라우저에서 웹 체험하세요. 세로 1핸드·6종 피크·4색 무늬.",
    navDemo: "데일리 데모",
    badges: ["TestFlight 베타", "100% 해답 보장 공정 덱", "6개 언어 · 코인·하트 0"],
    h1: "한 손 세로 트라이픽스 — 코인·하트 0, 100% 해답 보장.",
    lead: "PeakDeck은 가로 전환 없이 한 손 세로로 즐기는 오프라인 트라이픽스 카드 솔리테어입니다. 모든 판은 결정적 xoshiro128** 역산 솔버로 와일드카드 없이도 반드시 클리어 가능한 100% 공정 덱으로 출제됩니다.",
    pills: ["7열 세로 조각 피크 (6종 레이아웃)", "100% 해답 보장 공정 덱", "5연쇄 와일드카드", "4색 무늬 접근성", "6개 언어 · 100% 오프라인"],
    howTo: "오늘의 웹 데모 플레이 방법: 하단 웨이스트 카드보다 숫자가 1 크거나 작은 강조 카드를 탭하세요(A와 K는 순환 연결). 스톡을 뽑지 않고 5연쇄하면 와일드카드가 충전되며, Undo 3회를 사용할 수 있습니다.",
    ctaLaunch: "베타 & 출시 안내",
    demoDaily: "오늘의 공정 시드",
    demoScore: "점수 0",
    demoChain: "0 연쇄",
    demoWildRule: "5연쇄 = 와일드 +1",
    demoUndo: "되돌리기",
    demoWild: "와일드",
    demoFourColor: "4색 무늬",
    demoRestart: "데일리 다시 풀기",
    featH2: "세로 1핸드 트라이픽스가 PeakDeck에서 더 쾌적한 이유",
    feats: [
      ["6종 세로 7열 조각 피크 레이아웃", "Three Peaks, Twin Arch, Cascade Crown, Canyon Ridge, Sun Spire, Diamond Crest 6종 피크를 세로 한 손 점보 카드로 편안히 즐기세요."],
      ["100% 해답 보장 공정 시드 검증", "모든 스테이지와 데일리 시드는 시작 전 독립 솔버 검증을 거쳐 조작 셔플이나 막다른 패 없이 100% 풀 수 있습니다."],
      ["5연쇄 와일드카드 & 3회 Undo", "스톡을 뽑지 않고 5연속으로 카드를 맞추면 와일드카드가 자동 충전(최대 2장)되며 판당 3회 되돌리기를 제공합니다."],
      ["오프라인 · 로컬 SQLite · JSON 백업", "코인·하트·회원가입 없이 비행기 모드에서도 쾌적하게 플레이하고 로컬 SQLite 저장과 JSON 백업/복원을 이용할 수 있습니다."],
    ],
    footerTag: "세로 1핸드 공정 트라이픽스 솔리테어 · 100% 해답 보장.",
  },
  ja: {
    appName: "PeakDeck — トライピークス ソリティア",
    webToolName: "PeakDeck 今日の公正トライピークス Webデモ",
    title: "PeakDeck — 片手縦画面トライピークス Webデモ",
    desc: "100%解法保証の今日の公正トライピークスをブラウザで体験！コイン・ハート不要、6種レイアウト、5連鎖ワイルド、4色スート対応。",
    navDemo: "デイリーデモ",
    badges: ["TestFlight ベータ", "100% 解法保証デッキ", "6言語・コイン不要"],
    h1: "片手縦画面トライピークス — コイン不要・100%解法保証。",
    lead: "PeakDeckは横持ち不要で片手縦画面のまま遊べるオフライン・トライピークス・ソリティアです。すべての盤面は決定論的xoshiro128**ソルバーによりワイルドカードなしで必ず解けることを検証済み。",
    pills: ["縦画面7列ピーク（6種レイアウト）", "100% 解法保証の公正デッキ", "5連鎖でワイルド獲得", "4色スート視認性切替", "6言語・完全オフライン"],
    howTo: "遊び方：場札（Waste）より数字が1つ大きい、または小さいカードをタップ（AとKは循環）。ストックを引かずに5連鎖するとワイルドカードがチャージされ、Undoも3回使えます。",
    ctaLaunch: "ベータ・公開案内",
    demoDaily: "今日の公正シード",
    demoScore: "スコア 0",
    demoChain: "0 連鎖",
    demoWildRule: "5連鎖 = ワイルド +1",
    demoUndo: "やり直し",
    demoWild: "ワイルド",
    demoFourColor: "4色スート",
    demoRestart: "デイリー再挑戦",
    featH2: "PeakDeck の縦画面トライピークスが心地よい理由",
    feats: [
      ["6種の縦画面7列ピークレイアウト", "Three Peaks、Twin Arch、Cascade Crown、Canyon Ridge、Sun Spire、Diamond Crestの6盤面を大きく見やすい縦画面カードでプレイ。"],
      ["100% 解法保証の公正シード", "全ステージとデイリーシードを開始前に独立ソルバーで検証し、理不尽な詰みシャッフルを根絶しました。"],
      ["5連鎖ワイルド＆Undo 3回", "ストックを使わず5連鎖するとワイルドカードが自動チャージ（最大2枚）。毎ゲーム3回のやり直し付き。"],
      ["100%・オフライン・JSONバックアップ", "コインもハートもアカウントも不要。全年齢向けGoogle AdMobとローカルSQLite保存・JSONバックアップに対応。"],
    ],
    footerTag: "片手縦画面トライピークス・ソリティア · 100%解法保証。",
  },
  es: {
    appName: "PeakDeck: Solitario TriPeaks",
    webToolName: "PeakDeck Demo Web Diaria de Solitario TriPeaks",
    title: "PeakDeck — Solitario TriPeaks Vertical (Demo)",
    desc: "Juega hoy la baraja 100 % resoluble de TriPeaks en tu navegador. Vertical a una mano, 0 monedas, 6 picos y baraja de 4 colores.",
    navDemo: "Demo Diaria",
    badges: ["Beta TestFlight", "Barajas 100 % Resolubles", "6 Idiomas · 0 Monedas"],
    h1: "TriPeaks Vertical a Una Mano — 0 Monedas, 100 % Resoluble.",
    lead: "PeakDeck es un Solitario TriPeaks vertical offline diseñado para jugar con una mano. Cada mano se genera con xoshiro128** y se verifica como 100 % resoluble sin comodines antes de tu primer toque.",
    pills: ["7 Columnas Verticales (6 Picos)", "Barajas 100 % Resolubles", "Comodín Cada 5 en Racha", "Baraja de 4 Colores", "6 Idiomas · 100 % Offline"],
    howTo: "Cómo jugar la demo de hoy: Toca cualquier carta resaltada un rango mayor o menor que la pila de descarte (el As enlaza con el Rey y el 2). Encadena 5 sin robar del mazo para ganar un Comodín y usa 3 Deshacer.",
    ctaLaunch: "Estado Beta y Lanzamiento",
    demoDaily: "Semilla Diaria Justa",
    demoScore: "Puntos 0",
    demoChain: "0 Racha",
    demoWildRule: "5 Racha = Comodín +1",
    demoUndo: "Deshacer",
    demoWild: "Comodín",
    demoFourColor: "4 Colores",
    demoRestart: "Reiniciar Reto Diario",
    featH2: "Por qué TriPeaks vertical se siente mejor en PeakDeck",
    feats: [
      ["6 Formaciones Verticales de 7 Columnas", "Alterna entre Three Peaks, Twin Arch, Cascade Crown, Canyon Ridge, Sun Spire y Diamond Crest con cartas grandes y cómodas para el pulgar."],
      ["Semillas Justas 100 % Resolubles", "Cada etapa y reto diario se valida antes de empezar sin necesidad de comodines, eliminando barajas imposibles."],
      ["Comodín Cada 5 en Racha y 3 Deshacer", "Encadena 5 cartas seguidas para cargar un comodín (hasta 2 acumulados) y deshaz jugadas hasta 3 veces por partida."],
      ["Offline · Respaldo JSON", "Sin monedas, sin vidas y sin registro. Financiado solo con Google AdMob familiar (G) y respaldo local JSON."],
    ],
    footerTag: "Solitario TriPeaks Vertical · Barajas 100 % Resolubles ·.",
  },
  de: {
    appName: "PeakDeck: TriPeaks Solitär",
    webToolName: "PeakDeck Tages-Seed TriPeaks-Web-Demo",
    title: "PeakDeck — Faires Hochformat-TriPeaks (Demo)",
    desc: "Spiele den heutigen 100 % lösbaren TriPeaks-Solitär-Seed im Browser. Einhändig im Hochformat, 0 Münzen, 6 Layouts & 4-Farben-Blatt.",
    navDemo: "Tages-Demo",
    badges: ["TestFlight Beta", "100 % Lösbare Fair-Decks", "6 Sprachen · 0 Münzen"],
    h1: "Hochformat-TriPeaks für eine Hand — 0 Münzen, 100 % Lösbar.",
    lead: "PeakDeck ist ein Offline-TriPeaks-Solitär im Hochformat. Jedes Deck wird mit deterministischem xoshiro128** erzeugt und ohne Joker auf 100 % Lösbarkeit geprüft.",
    pills: ["7-Spalten Hochformat (6 Layouts)", "100 % Lösbare Fair-Decks", "5er-Kombo-Joker", "4-Farben-Blatt", "6 Sprachen · 100 % Offline"],
    howTo: "So spielst du die heutige Demo: Tippe eine markierte Karte an, die 1 höher oder niedriger ist als die Ablage (Ass verbindet König und 2). 5 Treffer ohne Nachziehen laden einen n Joker; 3×-Undo inklusive.",
    ctaLaunch: "Beta- & Start-Status",
    demoDaily: "Tages-Fair-Seed",
    demoScore: "Punkte 0",
    demoChain: "0 Kombo",
    demoWildRule: "5 Kombo = Joker +1",
    demoUndo: "Zurück",
    demoWild: "Joker",
    demoFourColor: "4-Farben-Blatt",
    demoRestart: "Tages-Seed neu starten",
    featH2: "Warum Hochformat-TriPeaks in PeakDeck besser flutscht",
    feats: [
      ["6 Skulptierte 7-Spalten-Layouts", "Spiele Three Peaks, Twin Arch, Cascade Crown, Canyon Ridge, Sun Spire und Diamond Crest auf großen, klaren Hochformat-Karten."],
      ["Geprüfte 100 % Lösbare Fair-Seeds", "Jede Stufe und jeder Tages-Seed wird vor dem Start per unabhängigem Solver geprüft – Schluss mit unlösbaren Mischungen."],
      ["5er-Kombo-Joker & 3×-Undo", "5 Treffer am Stück ohne Stapel laden einen n Joker (bis zu 2 speicherbar) plus 3 Rückgängig-Züge je Runde."],
      ["Offline · JSON-Backup", "Keine Münzen, keine Herzen, kein Konto. Finanziert durch G-bewertetes Google AdMob mit lokalem SQLite und lokalem JSON-Backup."],
    ],
    footerTag: "Hochformat-TriPeaks Solitär · 100 % Lösbare Fair-Decks ·.",
  },
  "zh-hant": {
    appName: "PeakDeck — 三峰接龍單人紙牌",
    webToolName: "PeakDeck 今日公平三峰接龍網頁試玩",
    title: "PeakDeck — 單手直式三峰接龍（今日牌局試玩）",
    desc: "在瀏覽器暢玩今日 100% 必有解公平三峰接龍！單手直式操作、免金幣愛心、6 種山峰牌陣、5 連擊萬用牌與四色花色。",
    navDemo: "每日試玩",
    badges: ["TestFlight 測試", "100% 必有解公平牌局", "6 國語言 · 免金幣"],
    h1: "單手直式三峰接龍 — 免金幣、100% 必有解。",
    lead: "PeakDeck 是一款專為單手直式操作打造的 離線三峰接龍。每一局皆以決定論 xoshiro128** 演算法生成並通過求解器驗證，不使用萬用牌也能 100% 順利通關。",
    pills: ["直式 7 欄山峰（6 種牌陣）", "100% 必有解驗證牌局", "5 連擊萬用牌", "四色花色清晰輔助", "6 國語言 · 100% 離線"],
    howTo: "今日網頁試玩規則：點擊比棄牌堆數字大 1 或小 1 的亮框卡牌（A 與 K 可循環相連）。不抽底牌連續消除 5 張即可獲得 1 張萬用牌，每局標配 3 次復原。",
    ctaLaunch: "測試與上架狀態",
    demoDaily: "今日公平種子",
    demoScore: "分數 0",
    demoChain: "0 連擊",
    demoWildRule: "5 連擊 = 萬用牌 +1",
    demoUndo: "復原",
    demoWild: "萬用牌",
    demoFourColor: "四色花色",
    demoRestart: "重玩每日種子",
    featH2: "為什麼在 PeakDeck 玩直式三峰接龍更順手",
    feats: [
      ["6 種立體 7 欄直式山峰牌陣", "輪替挑戰 Three Peaks、Twin Arch、Cascade Crown、Canyon Ridge、Sun Spire 與 Diamond Crest，大角標直式卡片單手輕鬆點擊。"],
      ["數學驗證 100% 必有解公平種子", "每個關卡與每日種子開局前皆由獨立求解器驗證，徹底告別無解卡關洗牌。"],
      ["5 連擊萬用牌與 3 次復原", "不抽底牌連續消除 5 張自動充能 1 張萬用牌（上限 2 張），每局並附 3 次復原。"],
      ["離線・JSON 備份", "免金幣、免愛心、免登入。僅由全齡安全（G 級）Google AdMob 支持，支援本機 SQLite 與 JSON 備份還原。"],
    ],
    footerTag: "單手直式三峰接龍單人紙牌 · 100% 必有解公平牌局。",
  },
};

export function renderPeakDeck(langKey) {
  const d = PD_DATA[langKey];
  const U = UI_COMMON[langKey];
  const l = LANG_MAP[langKey];
  const canon = fullUrl("peakdeck", langKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/assets/icons/peakdeck.png`, width: 512, height: 512 },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "whchoi000@gmail.com", availableLanguage: ALL_IN_LANGUAGE },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/peakdeck/#app`,
        name: d.appName,
        applicationCategory: "GameApplication",
        applicationSubCategory: "Card",
        operatingSystem: "iOS 15.1+, Android 10+",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        image: `${SITE_ORIGIN}/assets/icons/peakdeck.png`,
        description: d.desc,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/PreOrder" },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "WebApplication",
        "@id": `${canon}#webdemo`,
        name: d.webToolName,
        applicationCategory: "GameApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: d.desc,
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(d.title)}</title>
  <meta name="description" content="${escHtml(d.desc)}" />
  <meta name="theme-color" content="#F5EFE6" />
  <link rel="canonical" href="${canon}" />
${renderHreflangTags("peakdeck")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/peakdeck-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/peakdeck-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(d.title)}" />
  <meta property="og:description" content="${escHtml(d.desc)}" />
  <meta property="og:url" content="${canon}" />
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/peakdeck.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(d.title)}" />
  <meta name="twitter:description" content="${escHtml(d.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/peakdeck.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/peakdeck/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${pagePath("peakdeck", langKey)}">
        <img class="brand__icon" src="/assets/icons/peakdeck-192.png" alt="PeakDeck icon" width="192" height="192" />
        <span>PeakDeck</span>
      </a>
      <nav class="nav-links" aria-label="PeakDeck navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${pagePath("peakdeck", langKey)}" aria-current="page">${escHtml(d.navDemo)}</a>
        <a href="${privacyPath("peakdeck", langKey)}">${escHtml(U.privacy)}</a>
        <a href="${supportPath("peakdeck", langKey)}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container hero__grid">
        <div>
          <div class="status-row">
            <span class="badge badge--terra">${escHtml(d.badges[0])}</span>
            <span class="badge badge--sage">${escHtml(d.badges[1])}</span>
            <span class="badge">${escHtml(d.badges[2])}</span>
          </div>
          <h1>${escHtml(d.h1)}</h1>
          <p class="lead">${escHtml(d.lead)}</p>
          <ul class="pill-list">
${d.pills.map((p) => `            <li>${escHtml(p)}</li>`).join("\n")}
          </ul>
          <p class="lead">${escHtml(d.howTo)}</p>
          <div class="btn-group">
            <a class="btn btn--primary" href="${supportPath("peakdeck", langKey)}#launch">${escHtml(d.ctaLaunch)}</a>
            <a class="btn btn--secondary" href="${privacyPath("peakdeck", langKey)}">${escHtml(U.privacyPolicy)}</a>
          </div>
        </div>

        <section id="peakdeck-demo" class="demo-shell" data-lang="${langKey}" aria-label="${escHtml(d.webToolName)}">
          <div class="demo-hud">
            <span id="daily-title">${escHtml(d.demoDaily)}</span>
            <span id="score-readout" class="tabular">${escHtml(d.demoScore)}</span>
          </div>

          <div class="streak-bar">
            <span id="streak-text" class="tabular">${escHtml(d.demoChain)}</span>
            <div class="dots" id="streak-dots" aria-hidden="true">
              <div class="dot"></div><div class="dot"></div><div class="dot"></div><div class="dot"></div><div class="dot"></div>
            </div>
            <span>${escHtml(d.demoWildRule)}</span>
          </div>

          <div class="table-mat">
            <div id="board"></div>
          </div>

          <div class="dock">
            <div class="piles">
              <button id="stock-btn" class="pile-btn" type="button" aria-label="Draw from stock">
                <span class="stock-badge" id="stock-count">24</span>
              </button>
              <div id="waste-slot" class="waste-slot" aria-label="Waste card"></div>
            </div>

            <div class="controls">
              <button id="undo-btn" class="ctrl-btn" type="button">↺ 3<br/>${escHtml(d.demoUndo)}</button>
              <button id="wild-btn" class="ctrl-btn" type="button">★ 0/2<br/>${escHtml(d.demoWild)}</button>
            </div>
          </div>

          <div class="demo-tools">
            <label><input type="checkbox" id="four-color-toggle" /> ${escHtml(d.demoFourColor)}</label>
            <button id="restart-btn" class="ctrl-btn" style="min-height:34px;padding:4px 10px;" type="button">${escHtml(d.demoRestart)}</button>
          </div>

          <div id="status-msg" class="status-msg" role="status"></div>
        </section>
      </div>
    </section>

    <section class="section" aria-labelledby="peakdeck-highlights">
      <div class="container">
        <h2 id="peakdeck-highlights">${escHtml(d.featH2)}</h2>
        <div class="feature-ledger">
${d.feats.map(([ft, fb]) => `          <div class="feature-row"><h3>${escHtml(ft)}</h3><p>${escHtml(fb)}</p></div>`).join("\n")}
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">PeakDeck by DevLuce</div>
          <p style="margin:6px 0 0;">${escHtml(d.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privacyPath("peakdeck", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("peakdeck", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
${renderFooterLangBar("peakdeck", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>
  <script src="/peakdeck/peakdeck-engine.js"></script>
  <script src="/peakdeck/peakdeck-ui.js"></script>
</body>
</html>
`;
}

/* ============================================================
 * 9. NEATLOOP
 * ============================================================ */
const NL_DATA = {
  en: {
    appName: "NeatLoop: Cleaning Schedule",
    webToolName: "NeatLoop Room Cleaning Schedule Generator",
    title: "NeatLoop — Room Cleaning Schedule Generator",
    desc: "Room-by-room cleaning schedule generator & offline tracker. Unlimited rooms, 5/15/30m sprints, Vacation Pause, and NL1 codes.",
    navTool: "Schedule Tool",
    badges: ["TestFlight · iOS & Android", "Offline", "6 Native Languages"],
    h1: "Room-by-Room Cleaning Schedule Generator & Guilt-Home Tracker",
    lead: "NeatLoop is an offline home cleaning schedule tracker for iOS and Android with unlimited rooms, 5, 15, and 30-minute automatic cleaning sprints, Vacation Pause, and 6 native languages. Pick a Studio, Couple, or Family preset below, adjust any room cycle, and copy your offline NL1: code directly into the app.",
    pills: ["Unlimited Rooms ($0)", "5 · 15 · 30m Auto Sprints", "Vacation Pause", "6 Languages Native", "Offline NL1 Code Bridge"],
    step1H2: "1. Customize Your Home Schedule",
    presets: [["Studio / Solo", "4 rooms · 16 tasks"], ["Couple", "5 rooms · 26 tasks"], ["Family / House", "7 rooms · 40 tasks"]],
    step2H2: "2. Your Offline NL1 Schedule Code",
    step2Lead: "Generated bit-for-bit identically to the NeatLoop mobile app. Standard task keys automatically translate into your device language (EN, KO, JA, ES, DE, ZH-Hant).",
    copyBtn: "Copy NL1 Code",
    openBtn: "Open in NeatLoop App",
    featH2: "Calm, Guilt-Home Care",
    feats: [
      ["Zero Guilt, Calm Ceramic Tides", "Freshness tanks fade smoothly from eucalyptus mint to warm honey and soft clay—never harsh red overdue warnings."],
      ["1-Tap 5 · 15 · 30 Min Sprints", "Pick how much time you have and NeatLoop clusters the most urgent tasks in the same room so you finish without walking back and forth."],
      ["100% Local & Private", "Zero logins, zero backend servers, and JSON backups plus NL1 codes so your household routine always belongs to you."],
    ],
    footerTag: "Guilt-Room Cleaning Tracker · Offline NL1 Codes · offline.",
  },
  ko: {
    appName: "NeatLoop — 청소 루틴 & 집안일 관리",
    webToolName: "NeatLoop 방별 청소 주기 생성기",
    title: "NeatLoop — 방별 맞춤 청소 주기 생성기 & 15분 청소 루틴",
    desc: "원룸·신혼·패밀리 방별 청소 주기표를 만들고 NL1: 코드로 앱에 1탭 가져오기 하세요. 죄책감 없는 15분 자동 청소 스프린트 오프라인 앱.",
    navTool: "청소표 생성기",
    badges: ["TestFlight · iOS & Android", "오프라인 · 로컬 SQLite", "6개 언어 네이티브"],
    h1: "방별 청소 주기 생성기 & 죄책감 없는 집안일 트래커",
    lead: "NeatLoop은 방 개수 무제한, 5·15·30분 1탭 자동 청소 스프린트, 휴가 일시정지를 제공하는 오프라인 집안일 트래커입니다. 아래에서 원룸·신혼·패밀리 프리셋을 고르고 주기를 맞춘 뒤 오프라인 NL1: 코드를 앱으로 바로 가져오세요.",
    pills: ["방·과제 무제한 ($0)", "5·15·30분 자동 스프린트", "휴가 일시정지", "6개 언어 지원", "오프라인 NL1 코드 연동"],
    step1H2: "1. 우리 집 청소 주기표 맞춤 설정",
    presets: [["원룸 / 1인가구", "4개 방 · 16과제"], ["신혼 / 2인가구", "5개 방 · 26과제"], ["패밀리 / 아파트", "7개 방 · 40과제"]],
    step2H2: "2. 오프라인 NL1 청소표 코드 발급",
    step2Lead: "NeatLoop 모바일 앱과 비트 단위로 동일한 코드가 생성됩니다. 표준 과제 키는 기기 언어(EN·KO·JA·ES·DE·ZH-Hant)에 맞춰 자동 번역됩니다.",
    copyBtn: "NL1 코드 복사",
    openBtn: "NeatLoop 앱에서 열기",
    featH2: "빨간 경고 없는 차분한 집안일 관리",
    feats: [
      ["죄책감 제로 · 세라믹 물결 청결도", "유칼립투스 민트에서 웜 허니·소프트 클레이로 부드럽게 변하며 빨간 밀림 경고 대신 가벼운 리셋을 제안합니다."],
      ["1탭 5 · 15 · 30분 자동 청소 스프린트", "남은 시간만 고르면 방별 동선을 최소화해 지금 가장 필요한 집안일을 자동으로 묶어 안내합니다."],
      ["100% 로컬 프라이버시", "회원가입과 외부 서버 없이 기기 로컬에 저장되며 JSON 백업과 오프라인 NL1 코드를 지원합니다."],
    ],
    footerTag: "죄책감 없는 방별 청소 주기 트래커 · 오프라인 NL1 코드 · 오프라인.",
  },
  ja: {
    appName: "NeatLoop — 掃除ルーティン＆家事管理",
    webToolName: "NeatLoop 部屋別掃除スケジュール作成ツール",
    title: "NeatLoop —  部屋別掃除ルーティン表作成＆15分スプリント",
    desc: "一人暮らし・二人暮らし・ファミリーの部屋別掃除表を作成し、NL1コードでアプリへ1タップ取込。部屋数無制限・休暇一時停止対応。",
    navTool: "掃除表作成",
    badges: ["TestFlight · iOS & Android", "100% ・オフライン", "6言語ネイティブ"],
    h1: "部屋別掃除スケジュール作成＆罪悪感ゼロ家事管理",
    lead: "NeatLoopは部屋数無制限、5・15・30分自動掃除スプリント、休暇一時停止を備えたオフライン掃除ルーティンアプリです。下でプリセットを選び周期を調整して、オフラインNL1:コードをアプリへ取り込めます。",
    pills: ["部屋数無制限 ($0)", "5・15・30分 自動スプリント", "休暇一時停止", "6言語対応", "オフラインNL1コード"],
    step1H2: "1. 我が家の掃除周期をカスタマイズ",
    presets: [["一人暮らし", "4部屋 · 16タスク"], ["二人暮らし", "5部屋 · 26タスク"], ["ファミリー", "7部屋 · 40タスク"]],
    step2H2: "2. オフライン NL1 掃除表コード",
    step2Lead: "NeatLoopアプリと完全互換のコードを生成します。標準タスクキーは端末の言語（EN・KO・JA・ES・DE・ZH-Hant）へ自動翻訳されます。",
    copyBtn: "NL1コードをコピー",
    openBtn: "NeatLoop アプリで開く",
    featH2: "穏やかで罪悪感ゼロの暮らし整理",
    feats: [
      ["赤い警告なしのセラミック清潔度ゲージ", "ミント→ハニー→ソフトクレイへ穏やかに変化。期限を過ぎても責めずに優しいリセットを提案します。"],
      ["1タップ 5・15・30分 自動掃除スプリント", "使える時間を選ぶだけで、部屋移動を減らした優先タスクを自動でまとめてガイドします。"],
      ["100% ローカル＆プライバシー", "ログインもサーバーも不要。JSONバックアップとNL1コードで家族やルームメイトとも共有できます。"],
    ],
    footerTag: "罪悪感ゼロの部屋別掃除ルーティン · オフラインNL1コード · オフライン。",
  },
  es: {
    appName: "NeatLoop: Rutina de Limpieza",
    webToolName: "NeatLoop Generador de Calendario de Limpieza",
    title: "NeatLoop — Generador de Rutina de Limpieza",
    desc: "Crea tu calendario de limpieza por cuartos e impórtalo con código NL1. Cuartos ilimitados, sprints de 5/15/30 min y pausa de vacaciones.",
    navTool: "Generador",
    badges: ["TestFlight · iOS y Android", "Offline", "6 Idiomas Nativos"],
    h1: "Generador de Calendario de Limpieza y Organizador Sin Culpa",
    lead: "NeatLoop es un organizador de limpieza Offline con cuartos ilimitados, sprints automáticos de 5, 15 y 30 minutos, Pausa de Vacaciones y 6 idiomas. Ajusta tu plan abajo y copia tu código offline NL1: en un toque.",
    pills: ["Cuartos Ilimitados ($0)", "Sprints 5 · 15 · 30m", "Pausa de Vacaciones", "6 Idiomas Nativos", "Puente Offline NL1"],
    step1H2: "1. Personaliza tu Plan de Limpieza",
    presets: [["Estudio / Solo", "4 cuartos · 16 tareas"], ["Pareja", "5 cuartos · 26 tareas"], ["Familia / Casa", "7 cuartos · 40 tareas"]],
    step2H2: "2. Tu Código Offline NL1",
    step2Lead: "Idéntico bit a bit a la app NeatLoop. Las tareas estándar se traducen automáticamente al idioma de tu dispositivo (EN, KO, JA, ES, DE, ZH-Hant).",
    copyBtn: "Copiar Código NL1",
    openBtn: "Abrir en NeatLoop",
    featH2: "Cuidado del Hogar Calmado y Sin Culpa",
    feats: [
      ["Tanques Cerámicos Sin Estrés", "La frescura pasa suavemente de menta a miel cálida y arcilla suave, sin alertas rojas agresivas."],
      ["Sprints Automáticos de 5 · 15 · 30 Min", "Elige cuánto tiempo tienes y NeatLoop agrupa las tareas prioritarias en la misma habitación para ahorrar pasos."],
      ["100 % Local y Privado", "Sin registro ni servidores externos; respaldo JSON gratuito y códigos offline NL1 siempre bajo tu control."],
    ],
    footerTag: "Rutina de Limpieza Sin Culpa · Códigos Offline NL1 · offline.",
  },
  de: {
    appName: "NeatLoop: Putzplan & Haushalt",
    webToolName: "NeatLoop Raum-Putzplan-Generator",
    title: "NeatLoop — Putzplan-Generator & 15-Min-Sprints",
    desc: "Erstelle deinen n Raum-Putzplan online & importiere per NL1-Code. Unbegrenzte Räume, 5/15/30-Min-Sprints & Urlaubspause.",
    navTool: "Putzplan-Tool",
    badges: ["TestFlight · iOS & Android", "Offline", "6 Sprachen Nativ"],
    h1: "Raum-Putzplan-Generator & Entspannter Haushalts-Tracker",
    lead: "NeatLoop ist ein Offline-Putzplan für iOS und Android mit unbegrenzten Räumen, automatischen 5-, 15- und 30-Minuten-Sprints, Urlaubspause und 6 Sprachen. Passe deinen Plan an und kopiere den Offline-NL1:-Code direkt in die App.",
    pills: ["Unbegrenzte Räume ($0)", "5 · 15 · 30m Auto-Sprints", "Urlaubspause", "6 Sprachen Nativ", "Offline NL1-Code"],
    step1H2: "1. Deinen Haushalts-Putzplan Anpassen",
    presets: [["Studio / Solo", "4 Räume · 16 Aufgaben"], ["Paar", "5 Räume · 26 Aufgaben"], ["Familie / Haus", "7 Räume · 40 Aufgaben"]],
    step2H2: "2. Dein Offline-NL1-Plancode",
    step2Lead: "Bit-identisch zur NeatLoop-App erzeugt. Standard-Aufgaben erscheinen automatisch in deiner Gerätesprache (EN, KO, JA, ES, DE, ZH-Hant).",
    copyBtn: "NL1-Code kopieren",
    openBtn: "In NeatLoop öffnen",
    featH2: "Ruhige Haushaltsroutine ohne Schuldgefühle",
    feats: [
      ["Sanfte Keramik-Frische-Pegel", "Die Anzeige wechselt sanft von Eukalyptus-Minze zu warmem Honig und Ton – ohne rote Stress-Warnungen."],
      ["1-Tap 5 · 15 · 30 Min Sprints", "Wähle deine verfügbare Zeit und NeatLoop bündelt dringende Aufgaben raumweise für kurze Wege."],
      ["100 % Lokal & Privat", "Kein Konto, kein Server – s JSON-Backup und NL1-Plancodes bleiben vollständig bei dir."],
    ],
    footerTag: "Entspannter Raum-Putzplan · Offline NL1-Codes · offline.",
  },
  "zh-hant": {
    appName: "NeatLoop — 打掃排程與家事清單",
    webToolName: "NeatLoop 房間打掃排程產生器",
    title: "NeatLoop — 房間打掃排程產生器與 15 分鐘清潔衝刺",
    desc: "建立套房、雙人或家庭房間打掃週期表並透過 NL1 代碼一鍵匯入 App。無上限房間、5/15/30 分鐘衝刺與休假暫停。",
    navTool: "排程產生器",
    badges: ["TestFlight · iOS 與 Android", "離線 · 離線", "6 國語言介面"],
    h1: "房間打掃排程產生器與零罪惡感居家清潔追蹤",
    lead: "NeatLoop 是一款 離線、免登入的離線打掃排程 App，提供無上限房間、5/15/30 分鐘自動清潔衝刺、休假暫停與 6 國語言。在下方挑選套房、雙人或家庭範本調整週期，複製 NL1: 代碼即可直接匯入 App。",
    pills: ["無上限房間 ($0)", "5 · 15 · 30 分鐘衝刺", "休假暫停", "6 國語言原生", "離線 NL1 代碼橋接"],
    step1H2: "1. 自訂你的居家清潔週期表",
    presets: [["套房 / 單身", "4 房 · 16 項家事"], ["雙人 / 情侶", "5 房 · 26 項家事"], ["家庭 / 整層", "7 房 · 40 項家事"]],
    step2H2: "2. 你的離線 NL1 排程代碼",
    step2Lead: "與 NeatLoop 手機 App 位元完全一致。標準家事鍵值會依裝置語言（EN、KO、JA、ES、DE、ZH-Hant）自動翻譯顯示。",
    copyBtn: "複製 NL1 代碼",
    openBtn: "在 NeatLoop App 開啟",
    featH2: "溫和無壓力的日常居家整理",
    feats: [
      ["零罪惡感・陶瓷波浪潔淨度", "潔淨度從尤加利薄荷漸變為蜂蜜與柔和陶土，絕不使用焦慮的紅色逾期警告。"],
      ["一鍵 5 · 15 · 30 分鐘自動清潔衝刺", "選擇你有空閒的時間，系統自動依同房間動線打包最優先家事，減少來回奔波。"],
      ["100% 本機隱私安全", "免帳號登入、零雲端伺服器，完整支援本機 JSON 備份與離線 NL1 代碼分享。"],
    ],
    footerTag: "零罪惡感房間清潔追蹤 · 離線 NL1 代碼 · 離線。",
  },
};

export function renderNeatLoop(langKey) {
  const d = NL_DATA[langKey];
  const U = UI_COMMON[langKey];
  const l = LANG_MAP[langKey];
  const canon = fullUrl("neatloop", langKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/assets/icons/neatloop.png`, width: 512, height: 512 },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "whchoi000@gmail.com", availableLanguage: ALL_IN_LANGUAGE },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/neatloop/#app`,
        name: d.appName,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "iOS 15.1+, Android 10+",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        image: `${SITE_ORIGIN}/assets/icons/neatloop.png`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: d.desc,
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "WebApplication",
        "@id": `${canon}#webtool`,
        name: d.webToolName,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: d.desc,
      },
    ],
  };

  const presetKeys = ["studio", "couple", "family"];

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(d.title)}</title>
  <meta name="description" content="${escHtml(d.desc)}" />
  <meta name="theme-color" content="#F6F4EE" />
  <link rel="canonical" href="${canon}" />
${renderHreflangTags("neatloop")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/neatloop-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/neatloop-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(d.title)}" />
  <meta property="og:description" content="${escHtml(d.desc)}" />
  <meta property="og:url" content="${canon}" />
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/neatloop.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(d.title)}" />
  <meta name="twitter:description" content="${escHtml(d.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/neatloop.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/neatloop/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${pagePath("neatloop", langKey)}">
        <img class="brand__icon" src="/assets/icons/neatloop-192.png" alt="NeatLoop icon" width="192" height="192" />
        <span>NeatLoop</span>
      </a>
      <nav class="nav-links" aria-label="NeatLoop navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${pagePath("neatloop", langKey)}" aria-current="page">${escHtml(d.navTool)}</a>
        <a href="${privacyPath("neatloop", langKey)}">${escHtml(U.privacy)}</a>
        <a href="${supportPath("neatloop", langKey)}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container">
        <div class="hero-card">
          <div class="status-row">
            <span class="badge badge--tf">${escHtml(d.badges[0])}</span>
            <span class="badge badge--euc">${escHtml(d.badges[1])}</span>
            <span class="badge">${escHtml(d.badges[2])}</span>
          </div>
          <h1>${escHtml(d.h1)}</h1>
          <p class="lead">${escHtml(d.lead)}</p>
          <ul class="pill-list">
${d.pills.map((p) => `            <li>${escHtml(p)}</li>`).join("\n")}
          </ul>
        </div>
      </div>
    </section>

    <section id="neatloop-generator" class="generator-section" data-lang="${langKey}" aria-label="${escHtml(d.webToolName)}">
      <div class="container">
        <div class="generator">
          <div class="panel">
            <h2>${escHtml(d.step1H2)}</h2>
            <div class="preset-tabs" role="group">
${d.presets
  .map(
    ([pt, ps], i) => `              <button type="button" class="preset-btn${i === 0 ? " active" : ""}" data-preset="${presetKeys[i]}" aria-pressed="${i === 0 ? "true" : "false"}">
                <strong>${escHtml(pt)}</strong>
                <span>${escHtml(ps)}</span>
              </button>`
  )
  .join("\n")}
            </div>
            <div id="rooms-container"></div>
          </div>

          <div class="panel panel--sticky">
            <h2>${escHtml(d.step2H2)}</h2>
            <p class="lead" style="font-size:0.9rem;margin-bottom:10px;">${escHtml(d.step2Lead)}</p>
            <p id="summary-line" class="summary-line"></p>
            <textarea id="nl1-output" class="code-box" readonly aria-label="NL1 schedule code"></textarea>
            <div class="actions">
              <button type="button" id="copy-btn" class="btn btn--primary">${escHtml(d.copyBtn)}</button>
              <a id="deeplink-btn" class="btn btn--sky" href="neatloop://import">${escHtml(d.openBtn)}</a>
            </div>
            <p id="copy-status" class="status-note" role="status" aria-live="polite"></p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="features-heading">
      <div class="container">
        <h2 id="features-heading">${escHtml(d.featH2)}</h2>
        <div class="feature-grid">
${d.feats
  .map(
    ([ft, fb]) => `          <article class="feature-card">
            <h3>${escHtml(ft)}</h3>
            <p>${escHtml(fb)}</p>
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
        <div class="site-footer__brand">NeatLoop by DevLuce</div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privacyPath("neatloop", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("neatloop", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
${renderFooterLangBar("neatloop", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/neatloop/neatloop-nl1.js"></script>
  <script src="/neatloop/neatloop-ui.js"></script>
</body>
</html>
`;
}
