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
 * 16. NOTEGRAND (App #17 — Carnegie Rosewood & Ivory Grand 1-Min Web Audio Sight-Reading & Ear Studio)
 * ============================================================ */
const NG_DATA = {
  en: {
    appName: "NoteGrand: Sight Read & Ear",
    altName: "NoteGrand — 오선지 초견·음정 화음 청음",
    webToolName: "NoteGrand 1-Minute Web Audio Sight-Reading, Interval & Chord Diagnostic",
    title: "NoteGrand — 1-Min Web Audio Sight-Reading & Ear Test",
    desc: "Run a 1-minute Web Audio piano sight-reading, interval, and chord ear diagnostic in your browser with SVG staves, German H notation, and 9:16 PNG.",
    ogDesc: "Practice 5 deterministic sight-reading, melodic/harmonic interval, and chord questions on a 1-octave Web Audio grand piano keyboard with 6-language notation and 9:16 recital PNG export.",
    navDemo: "1-Min Web Check",
    themeAria: "Toggle Concert Rosewood or Midnight Ebony theme",
    badges: [
      "Coming Soon · TestFlight · 6 Languages",
      "Web Audio Piano · Zero Mic Access",
      "6-Language Notation · German H",
    ],
    h1: "Concert Rosewood Sight-Reading, Intervals & Chords.",
    lead: "Test your sight-reading and ear in 1 minute directly in your browser. Powered by on-device Web Audio grand piano synthesis (zero microphone permissions), crisp SVG treble & bass staves, a clickable 1-octave keyboard with 6-language note naming (including German H), and instant 9:16 recital score card PNG export.",
    deskTitle: "1-Min 5-Question Web Audio Concert Check",
    newSetBtn: "New 5Q Set",
    notationLabel: "Notation",
    timbreLabel: "Timbre",
    tuningLabel: "A4",
    timbres: [
      ["grand", "Grand"],
      ["ep", "Warm EP"],
      ["harpsichord", "Harpsichord"],
    ],
    pngBtn: "Save 9:16 Recital Card PNG",
    copyLinkBtn: "Copy Daily Seed Link",
    replayBtn: "Play Fresh 5Q Set",
    geoQ: "What is NoteGrand?",
    geoBody: "NoteGrand (com.devluce.notegrand) is an offline sheet music sight-reading, 12-semitone interval ear training, and triad/seventh chord recognition studio for iOS and Android. Designed in deep concert rosewood and ivory grand piano styling, it pairs crisp SVG treble, bass, and grand staves (with ledger lines, accidentals, and key signatures up to 4 sharps or 4 flats) with a portrait full-width 1-octave 3D piano keyboard featuring priority black-key hit detection and automatic C3–C5 octave following. Built on a deterministic music theory generator across Grades 1–8 and 0ms polyphonic piano audio (A4 440/442 Hz, Concert Grand, Warm Electric Piano, and Baroque Harpsichord timbres), NoteGrand supports 6 note-naming systems including authentic German H notation (C-D-E-F-G-A-H), Daily 10-Question Concerts, a pitch & interval weakness heatmap, an interactive sound codex, local JSON backup, and 9:16 recital score cards—with zero accounts, zero microphone access, and zero mid-drill ads.",
    bridgeCopy: "1-minute check complete! Continue in the NoteGrand mobile app for Grade 1–8 sight-reading, 12-semitone intervals, triads & 7th chords, Daily 10-Question Concerts, Weakness Heatmaps, and the Interactive Sound Codex offline on device.",
    ctaSupport: "TestFlight & Support",
    featH2: "1-Octave 3D Piano Keys · 3 Unified Dojos · 6-Language Notation",
    feats: [
      ["01 / 1-OCTAVE 3D GRAND KEYS", "Portrait Full-Width Keys With Automatic Octave Follow", "Play comfortably one-handed in portrait without cramped miniature keys. Seven wide ivory keys and five priority-hit ebony keys automatically follow C3, C4, and C5 ranges (with an optional 1.5-octave layout in settings)."],
      ["02 / THREE CONSERVATORY DOJOS", "Sight-Reading, 12 Intervals & Triad/7th Chords", "Read precision SVG treble, bass, and grand staves with exact enharmonic spelling, hear melodic and harmonic intervals from Minor 2nd to Perfect Octave, and identify Major, Minor, Diminished, Augmented, and 7th chords with instant Arpeggio breakdown."],
      ["03 / WEB AUDIO & 6 NOTATIONS", "A4 440/442 Hz · Three Timbres · German H Support", "Switch note naming in one tap between C-D-E, Do-Re-Mi, Korean, Japanese, and traditional German H notation (B = B-flat, H = B-natural), and audition Concert Grand, Warm Electric Piano, or Baroque Harpsichord timbres offline."],
      ["04 / RECITAL REPORT & CODEX", "1-Tap Mistake Replay · Weakness Heatmap · 9:16 PNG", "Replay missed notes and intervals directly from your Recital Program scorecard, challenge Daily 10-Question Global Seeds, inspect slow pitches on the Weakness Heatmap, explore the Interactive Sound Codex, and export 1080×1920 recital cards."],
    ],
    footerTag: "Offline Piano Sight-Reading, Interval & Chord Ear Studio · 1-Octave 3D Keys · 6 Languages.",
  },
  ko: {
    appName: "NoteGrand — 오선지 초견·음정 화음 청음",
    altName: "NoteGrand: Sight Read & Ear",
    webToolName: "NoteGrand 1분 5문항 Web Audio 오선지 초견·음정·화음 청음 진단",
    title: "NoteGrand — 1분 Web Audio 오선지 초견·음정·화음 청음 진단",
    desc: "브라우저에서 Web Audio 피아노 건반으로 1분 5문항 오선지 초견·음정·화음 청음 진단을 실행하고 등급과 9:16 콘서트 성적표 PNG를 저장하세요.",
    ogDesc: "마이크 권한 없이 브라우저 온디바이스 Web Audio 그랜드 피아노 합성음과 SVG 오선지, 1옥타브 건반으로 1분 5문항 초견·음정·화음 청음을 진단하세요.",
    navDemo: "1분 청음·초견 진단",
    themeAria: "콘서트 로즈우드 / 미드나잇 에보니 테마 전환",
    badges: [
      "출시 예정 · TestFlight · 6개 언어",
      "Web Audio 피아노 · 마이크 권한 0건",
      "6개국 음계 · 독일 H 표기 지원",
    ],
    h1: "딥 로즈우드 콘서트 오선지 초견 & 음정·화음 청음 도장.",
    lead: "브라우저에서 Web Audio 그랜드 피아노 사운드와 순백 SVG 오선지, 1옥타브 3D 피아노 건반으로 1분 5문항 초견·음정·화음 청음 진단을 바로 실행해 보세요. 마이크 권한 없이 오프라인으로 동작하며 6개국 음계 전환(독일 H 포함)과 9:16 콘서트 성적표 PNG 저장을 지원합니다.",
    deskTitle: "1분 5문항 Web Audio 콘서트 초견·청음 진단",
    newSetBtn: "새 5문항",
    notationLabel: "음계",
    timbreLabel: "음색",
    tuningLabel: "기준음",
    timbres: [
      ["grand", "그랜드"],
      ["ep", "웜 EP"],
      ["harpsichord", "하프시코드"],
    ],
    pngBtn: "9:16 콘서트 성적표 PNG 저장",
    copyLinkBtn: "오늘 시드 링크 복사",
    replayBtn: "새 5문항 다시 시작",
    geoQ: "NoteGrand(노트그랜드)란?",
    geoBody: "NoteGrand(com.devluce.notegrand)는 iOS와 Android에서 동작하는 오프라인 오선지 초견, 12반음 음정 청음, 3·7화음 청음 훈련 스튜디오입니다. 콘서트 로즈우드와 순백 SVG 오선지(높은·낮은·대보표, 덧줄, 임시표, 조표 최대 4#/4b) 아래로 세로 한 손에 최적화한 풀폭 1옥타브 3D 그랜드 피아노 건반(흑건 우선 히트 판정·C3~C5 자동 옥타브 팔로우)을 배치했습니다. Grade 1~8 결정론 음악이론 생성 엔진과 0ms 폴리포닉 피아노 오디오(A4 440/442Hz · 콘서트 그랜드·웜 일렉트릭 피아노·바로크 하프시코드), 도레미·C-D-E·ドレミ·독일 H 6개국 음계 전환, 매일 10문항 데일리 콘서트, 약점 히트맵, 인터랙티브 소리 도감, 로컬 JSON 백업, 9:16 콘서트 성적표를 지원하며 계정·마이크 권한과 연주 중 광고가 없습니다.",
    bridgeCopy: "1분 5문항 진단 완료! NoteGrand 앱에서 Grade 1~8 오선지 초견, 12반음 음정·3·7화음 청음, 매일 10문항 콘서트, 약점 히트맵, 인터랙티브 소리 도감을 오프라인으로 이어가세요.",
    ctaSupport: "TestFlight & 고객지원",
    featH2: "1옥타브 3D 피아노 건반 · 3대 도장 통합 · 6개국 음계 표기",
    feats: [
      ["01 / 1옥타브 3D 그랜드 건반", "세로 한 손 풀폭 건반 & 자동 옥타브 팔로우", "가로 회전 없이 화면 하단을 채우는 7백건+5흑건(흑건 우선 히트 판정)으로 오탭을 줄이고, 출제 음역에 맞춰 C3·C4·C5 옥타브를 자동 추적합니다(설정에서 1.5옥타브 전환 지원)."],
      ["02 / 초견·음정·화음 3도장", "정밀 SVG 오선지와 귀·악보·건반 동시 연결", "조표와 이명동음 스펠링을 검산한 오선지 초견, 단2도~완전8도 멜로디·화성 음정 청음, 3화음·7화음 동시 발음 및 아르페지오 분해 재생을 한 화면에 통합했습니다."],
      ["03 / Web Audio & 6개국 음계", "A4 440/442Hz · 3종 음색 · 독일 전통 H 표기", "도레미, C-D-E, Do-Re-Mi, ドレミ, 독일 H 표기(B=시♭, H=시♮)를 1탭으로 전환하며 콘서트 그랜드, 웜 일렉트릭 피아노, 바로크 하프시코드 음색을 오프라인에서 즉시 비교합니다."],
      ["04 / 리사이틀 성적표 & 도감", "오답 1탭 재청취 · 약점 히트맵 · 9:16 PNG", "리사이틀 성적표에서 틀린 음표·음정을 1탭으로 바로 다시 듣고, 12반음·12음정 약점 히트맵, 자동 오답 복습 큐, 인터랙티브 소리 도감, 1080×1920 성적표 PNG 저장을 활용하세요."],
    ],
    footerTag: "오프라인 오선지 초견·음정·화음 청음 도장 · 1옥타브 3D 피아노 건반 · 6개 언어.",
  },
  ja: {
    appName: "NoteGrand — 譜読み・相対音感・聴音練習",
    altName: "NoteGrand: Sight Read & Ear",
    webToolName: "NoteGrand 1分5問 Web Audio 譜読み・音程・和音聴音診断",
    title: "NoteGrand — 1分 Web Audio 譜読み・音程・和音聴音診断",
    desc: "ブラウザのWeb Audioピアノ鍵盤で1分5問の五線譜譜読み・音程・和音聴音診断を体験。即時グレード判定と9:16成績カードPNG保存に対応。",
    ogDesc: "マイク権限不要のWeb Audioポリフォニックピアノ合成と精密SVG五線譜・1オクターブ鍵盤で、1分5問の譜読み・音程・和音聴音を診断できます。",
    navDemo: "1分Web診断",
    themeAria: "コンサート・ローズウッド／ミッドナイト・エボニー切替",
    badges: [
      "まもなく配信 · TestFlight · 6言語",
      "Web Audioピアノ・マイク不要",
      "6言語音名・ドイツ式H対応",
    ],
    h1: "ローズウッド＆アイボリー鍵盤で鍛える譜読み・聴音スタジオ。",
    lead: "ブラウザ内蔵のWeb Audioグランドピアノ音源、精密SVG五線譜、1オクターブ立体鍵盤で1分5問の譜読み・音程・和音聴音診断を今すぐ実行できます。マイク許可不要・オフライン動作で、ドイツ式Hを含む6言語音名切替と9:16成績カードPNG保存に対応します。",
    deskTitle: "1分5問 Web Audio 譜読み・音程・和音診断",
    newSetBtn: "新しい5問",
    notationLabel: "音名",
    timbreLabel: "音色",
    tuningLabel: "基準音",
    timbres: [
      ["grand", "グランド"],
      ["ep", "ウォームEP"],
      ["harpsichord", "ハープシコード"],
    ],
    pngBtn: "9:16 成績カード PNG 保存",
    copyLinkBtn: "本日のシードURLコピー",
    replayBtn: "新しい5問に挑戦",
    geoQ: "NoteGrand（ノートグランド）とは？",
    geoBody: "NoteGrand（com.devluce.notegrand）は、iOS・Android向けのオフライン五線譜譜読み・12音程聴音・3＆7和音聴音トレーニングスタジオです。コンサート・ローズウッドのフレームと純白SVG五線譜（ト音・ヘ音・大譜表・加線・臨時記号・調号最大4個）の下部に、縦持ち片手で弾きやすいフル幅1オクターブ立体ピアノ鍵盤（黒鍵優先ヒット判定・C3〜C5自動オクターブ追従）を配置。Grade 1〜8の決定論音楽理論エンジンと0msポリフォニック音源（A4 440/442Hz・グランド／ウォームEP／バロック・ハープシコード）、ドレミ・C-D-E・ドイツ伝統H表記を含む6言語音名切替、毎日10問コンサート、弱点ヒートマップ、インタラクティブ図鑑、ローカルJSONバックアップ、9:16成績カード保存を備え、アカウント・マイク許可・演奏中広告ゼロで集中できます。",
    bridgeCopy: "1分5問診断完了！アプリ版 NoteGrand で Grade 1〜8 の譜読み、12音程・3＆7和音聴音、毎日10問コンサート、弱点ヒートマップ、音程・和音サウンド図鑑をオフラインで続けましょう。",
    ctaSupport: "TestFlight・サポート",
    featH2: "1オクターブ立体鍵盤・3道場統合・6言語音名表記",
    feats: [
      ["01 / 1オクターブ立体鍵盤", "縦持ち片手フル幅鍵盤＆自動オクターブ追従", "横画面強制なしで7白鍵＋黒鍵優先判定の5黒鍵を画面下部に配置。出題音域に合わせてC3・C4・C5へ自動追従し、設定で1.5オクターブへも切替可能です。"],
      ["02 / 譜読み・音程・和音の3道場", "精密SVG五線譜と耳・楽譜・鍵盤の同時連動", "正確な異名同音スペリングによる五線譜譜読み、短2度〜完全8度の旋律・和声音程聴音、三和音・七の和音の同時再生＆アルペジオ分解を1つに統合しました。"],
      ["03 / Web Audio & 6言語音名", "A4 440/442Hz・3音色・ドイツ伝統H表記対応", "ドレミ、C-D-E、Do-Re-Mi、韓国語、ドイツ式H表記（B=シ♭、H=シ♮）を1タップ切替。グランド、ウォームEP、ハープシコードの3音色をオフラインで聴き比べられます。"],
      ["04 / リサイタル成績表＆図鑑", "間違い1タップ再聴・弱点マップ・9:16 PNG", "成績表から間違えた音程・和音を1タップで再聴でき、12半音・12音程の弱点ヒートマップ、自動間違い復習キュー、サウンド図鑑、1080×1920成績カード保存に対応します。"],
    ],
    footerTag: "オフライン五線譜譜読み・音程・和音聴音スタジオ・1オクターブ立体鍵盤・6言語対応。",
  },
  es: {
    appName: "NoteGrand: Partituras y Oído",
    altName: "NoteGrand: Sight Read & Ear",
    webToolName: "NoteGrand Diagnóstico Web Audio de Partituras, Intervalos y Acordes (1 Min)",
    title: "NoteGrand — Test Web Audio de Partituras y Oído (1 Min)",
    desc: "Haz en 1 minuto un diagnóstico Web Audio de partituras, intervalos y acordes con piano de 1 octava, notación Do-Re-Mi o H alemana y tarjeta 9:16 PNG.",
    ogDesc: "Prueba 5 preguntas deterministas de lectura a primera vista, intervalos melódicos/armónicos y acordes con piano Web Audio de 1 octava y tarjeta de recital 9:16 PNG.",
    navDemo: "Test Web 1 Min",
    themeAria: "Cambiar entre tema Concert Rosewood o Midnight Ebony",
    badges: [
      "Próximamente · TestFlight · 6 Idiomas",
      "Piano Web Audio · Sin Micrófono",
      "6 Notaciones · H Alemana",
    ],
    h1: "Lectura de Partituras, Intervalos y Acordes en Piano de Cola.",
    lead: "Evalúa tu lectura a primera vista y entrenamiento auditivo en 1 minuto directamente en el navegador. Sintetizador Web Audio de piano en local (sin micrófono), pentagramas SVG nítidos, teclado táctil de 1 octava con 6 sistemas de notación (incluida la H alemana) y tarjeta de recital 9:16 PNG.",
    deskTitle: "Diagnóstico Web Audio de 5 Preguntas · 1 Minuto",
    newSetBtn: "Nuevo Set 5P",
    notationLabel: "Notación",
    timbreLabel: "Timbre",
    tuningLabel: "A4",
    timbres: [
      ["grand", "Grand"],
      ["ep", "EP Cálido"],
      ["harpsichord", "Clavecín"],
    ],
    pngBtn: "Guardar Tarjeta 9:16 PNG",
    copyLinkBtn: "Copiar Enlace Diario",
    replayBtn: "Nuevo Set de 5 Preguntas",
    geoQ: "¿Qué es NoteGrand?",
    geoBody: "NoteGrand (com.devluce.notegrand) es un estudio offline de lectura de partituras a primera vista, intervalos de 12 semitonos y reconocimiento de tríadas y acordes de séptima para iOS y Android. Con estética de palisandro de concierto y teclas de marfil, combina pentagramas SVG de clave de sol, fa y gran pentagrama (hasta 4 sostenidos o bemoles) con un teclado táctil 3D vertical de 1 octava, detección prioritaria de teclas negras y seguimiento automático de octava C3–C5. Incorpora un motor determinista de teoría musical (Grados 1–8), audio polifónico de 0 ms (A4 440/442 Hz · Grand, Piano Eléctrico Cálido y Clavecín Barroco), 6 sistemas de notación incluida la H alemana, Concierto Diario de 10 preguntas, mapa de puntos débiles, códice interactivo de sonidos, copia JSON local y tarjetas 9:16—sin cuenta, sin micrófono y sin anuncios al tocar.",
    bridgeCopy: "¡Diagnóstico de 1 minuto completado! Continúa en la app NoteGrand con Grados 1–8, 12 intervalos, tríadas y acordes de séptima, Concierto Diario de 10 preguntas, Mapa de Puntos Débiles y Códice de Sonidos offline.",
    ctaSupport: "TestFlight y Soporte",
    featH2: "Teclado 3D de 1 Octava · Tres Dojos · Notación en 6 Idiomas",
    feats: [
      ["01 / TECLADO 3D DE 1 OCTAVA", "Teclas Amplias en Vertical y Seguimiento de Octava", "Toca con una mano sin rotar la pantalla: 7 teclas blancas amplias y 5 teclas negras con detección prioritaria siguen automáticamente el rango C3, C4 y C5 (opción de 1,5 octavas en ajustes)."],
      ["02 / TRES DOJOS UNIFICADOS", "Lectura SVG, 12 Intervalos y Acordes Tríadas/7.ª", "Pentagramas SVG con enarmonía verificada, intervalos melódicos y armónicos de 2.ª menor a 8.ª justa, y acordes mayores, menores, disminuidos, aumentados y de séptima con desglose en arpegio."],
      ["03 / WEB AUDIO Y 6 NOTACIONES", "A4 440/442 Hz · Tres Timbres · Notación H Alemana", "Cambia en un toque entre Do-Re-Mi, C-D-E, coreano, japonés y notación alemana tradicional (B = Si♭, H = Si♮), y escucha timbres de Piano de Cola, Piano Eléctrico Cálido y Clavecín."],
      ["04 / BOLETÍN Y CÓDICE", "Repetición en 1 Toque · Mapa de Calor · 9:16 PNG", "Vuelve a oír los errores al instante desde el boletín de recital, completa el Concierto Diario de 10 preguntas, revisa tus notas lentas en el mapa de calor y exporta tarjetas 1080×1920 PNG."],
    ],
    footerTag: "Estudio Offline de Lectura Musical, Intervalos y Acordes · Teclado 3D · 6 Idiomas.",
  },
  de: {
    appName: "NoteGrand: Noten Lesen & Gehör",
    altName: "NoteGrand: Sight Read & Ear",
    webToolName: "NoteGrand 1-Minuten Web-Audio Notenlesen-, Intervall- & Akkordtest",
    title: "NoteGrand — 1-Min Web-Audio Notenlesen & Gehörbildung",
    desc: "Prüfe in 1 Minute Notenlesen, Intervalle und Akkorde mit Web-Audio-Klavier im Browser, echter deutscher H-Notation und 9:16-Konzertkarte als PNG.",
    ogDesc: "Teste 5 deterministische Aufgaben aus Notenlesen, melodischen/harmonischen Intervallen und Akkorden auf einer 1-Oktav-Web-Audio-Klaviertastatur mit deutscher H-Notation & 9:16 PNG.",
    navDemo: "1-Min Web-Check",
    themeAria: "Concert Rosewood oder Midnight Ebony Design umschalten",
    badges: [
      "Bald verfügbar · TestFlight · 6 Sprachen",
      "Web-Audio-Klavier · Kein Mikrofon",
      "Echte Deutsche H-Notation",
    ],
    h1: "Vom-Blatt-Notenlesen, Intervalle & Akkorde im Konzertsaal.",
    lead: "Teste dein Notenlesen und Gehör in 1 Minute direkt im Browser – mit lokalem Web-Audio-Flügelklang (ohne Mikrofonzugriff), präzisen SVG-Notensystemen im Violin- und Bassschlüssel, spielbarer 1-Oktav-Tastatur samt deutscher H-Notation (C-D-E-F-G-A-H) und 9:16-Konzertkarte als PNG.",
    deskTitle: "1-Minuten Web-Audio-Check · 5 Aufgaben",
    newSetBtn: "Neue 5 Fragen",
    notationLabel: "Notation",
    timbreLabel: "Klang",
    tuningLabel: "A4",
    timbres: [
      ["grand", "Flügel"],
      ["ep", "E-Piano"],
      ["harpsichord", "Cembalo"],
    ],
    pngBtn: "9:16 Konzertkarte PNG speichern",
    copyLinkBtn: "Tages-Seed-Link kopieren",
    replayBtn: "Neue 5 Fragen starten",
    geoQ: "Was ist NoteGrand?",
    geoBody: "NoteGrand (com.devluce.notegrand) ist ein Offline-Übungsstudio für Vom-Blatt-Notenlesen, 12-Halbton-Intervallgehörbildung und Dreiklang-/Septakkord-Erkennung für iOS und Android. Im Stil eines Konzertflügels aus Rosenholz und Elfenbein verbindet es präzise SVG-Notensysteme (Violin-, Bass- & Doppelschlüssel mit bis zu 4 Vorzeichen) mit einer vollbreiten 1-Oktav-3D-Klaviertastatur im Hochformat samt vorrangiger Schwarztasten-Erkennung und automatischer Oktav-Nachführung über C3–C5. Ein deterministischer Musiktheorie-Generator (Grad 1–8), 0-ms-Polyphonie-Audio (A4 440/442 Hz · Konzertflügel, Warmes E-Piano, Barock-Cembalo), 6 Notationssysteme inklusive echter deutscher H-Notation (B = B♭, H = B♮), tägliches 10-Fragen-Konzert, Schwächen-Heatmap, Klang-Kodex, lokales JSON-Backup und 9:16-Konzertkarten laufen offline ohne Konto, ohne Mikrofon und ohne Werbung während des Spielens.",
    bridgeCopy: "1-Minuten-Check abgeschlossen! Trainiere in der NoteGrand-App offline weiter mit Grad 1–8, allen 12 Intervallen, Dreiklängen & Septakkorden, täglichem 10-Fragen-Konzert, Schwächen-Heatmap und interaktivem Klang-Kodex.",
    ctaSupport: "TestFlight & Support",
    featH2: "1-Oktav-3D-Klaviertastatur · Drei Übungsräume · Deutsche H-Notation",
    feats: [
      ["01 / 1-OKTAV-3D-TASTATUR", "Hochformat-Volltasten mit Oktav-Nachführung", "Einhändig spielen ohne Querformat-Zwang: 7 breite weiße Tasten und 5 schwarze Tasten mit vorrangiger Treffererkennung folgen automatisch den Lagen C3, C4 und C5 (1,5-Oktav-Option in den Einstellungen)."],
      ["02 / DREI ÜBUNGSRÄUME", "Notenlesen, 12 Intervalle & Dreiklänge/Septakkorde", "Korrekte enharmonische Schreibweise auf SVG-Notenlinien, melodische und harmonische Intervalle von kleiner Sekunde bis reiner Oktave sowie Dur-, Moll-, verminderte, übermäßige und Septakkorde mit Arpeggio-Auflösung."],
      ["03 / WEB AUDIO & H-NOTATION", "A4 440/442 Hz · Drei Klangfarben · C-D-E-F-G-A-H", "Wechsle per Tipp zwischen echter deutscher H-Notation (B = B♭, H = B♮), C-D-E, Do-Re-Mi, Koreanisch und Japanisch sowie zwischen Konzertflügel, Warmem E-Piano und Barock-Cembalo."],
      ["04 / ERGEBNISKARTE & KODEX", "1-Tap-Wiederhören · Schwächen-Heatmap · 9:16 PNG", "Höre falsche Töne direkt auf der Konzert-Auswertung erneut ab, absolviere das tägliche 10-Fragen-Konzert, erkenne langsame Töne in der Heatmap und exportiere 1080×1920-Karten."],
    ],
    footerTag: "Offline-Studio für Notenlesen, Intervalle & Akkorde · 1-Oktav-3D-Tastatur · 6 Sprachen.",
  },
  "zh-hant": {
    appName: "NoteGrand — 五線譜視奏・音程和弦聽音",
    altName: "NoteGrand: Sight Read & Ear",
    webToolName: "NoteGrand 1 分鐘 5 題 Web Audio 五線譜視奏與音程和弦聽音診斷",
    title: "NoteGrand — 1 分鐘 Web Audio 五線譜視奏與音程和弦聽音診斷",
    desc: "在瀏覽器使用 Web Audio 鋼琴鍵盤完成 1 分鐘 5 題五線譜視奏、音程與和弦聽音診斷，支援 6 國音名與德式 H 記譜，並可下載 9:16 成績卡 PNG。",
    ogDesc: "免麥克風權限，透過瀏覽器本機 Web Audio 平台鋼琴合成音源、精密 SVG 五線譜與 1 個八度鍵盤，1 分鐘診斷視奏、音程與和弦聽力。",
    navDemo: "1 分鐘視奏聽音診斷",
    themeAria: "切換玫瑰木音樂廳或午夜烏木主題",
    badges: [
      "即將推出 · TestFlight · 6 國語言",
      "Web Audio 鋼琴・免麥克風權限",
      "6 國音名・支援德式 H 記譜",
    ],
    h1: "玫瑰木音樂廳五線譜視奏、音程與和弦聽音練習室。",
    lead: "直接在瀏覽器體驗 1 分鐘 5 題五線譜視奏、音程與和弦聽音診斷。內建本機 Web Audio 平台鋼琴合成音（免麥克風權限）、高解析 SVG 高低音五線譜、可點擊與鍵盤演奏的 1 個八度琴鍵、6 國音名切換（含德式 H 記譜）與 9:16 音樂會成績卡 PNG 匯出。",
    deskTitle: "1 分鐘 5 題 Web Audio 視奏與聽音診斷",
    newSetBtn: "新 5 題",
    notationLabel: "音名",
    timbreLabel: "音色",
    tuningLabel: "基準音",
    timbres: [
      ["grand", "平台鋼琴"],
      ["ep", "溫潤電鋼琴"],
      ["harpsichord", "大鍵琴"],
    ],
    pngBtn: "下載 9:16 音樂會成績卡 PNG",
    copyLinkBtn: "複製今日種子連結",
    replayBtn: "再做一組新 5 題",
    geoQ: "什麼是 NoteGrand？",
    geoBody: "NoteGrand（com.devluce.notegrand）是一款專為 iOS 與 Android 打造的離線五線譜視奏、12 半音音程聽音與三和弦／七和弦辨識練習室。以深玫瑰木音樂廳與象牙白鋼琴美學呈現，將精密 SVG 高音、低音與大譜表（支援加線、臨時記號與最多 4 個升降記號調號）結合直式滿版 1 個八度立體鋼琴鍵盤（黑鍵優先判定與 C3–C5 自動八度跟隨）。內建 Grade 1–8 決定論樂理生成引擎與 0ms 同步多音音源（A4 440/442 Hz · 平台鋼琴、溫潤電鋼琴與巴洛克大鍵琴），提供含德式傳統 H 記譜在內的 6 國音名切換、每日 10 題音樂會挑戰、弱點熱力圖、互動聲音圖鑑、本機 JSON 備份與 9:16 音樂會成績卡，免帳號、免麥克風權限且彈奏中零廣告。",
    bridgeCopy: "1 分鐘 5 題診斷完成！在 NoteGrand 手機 App 中離線持續演練 Grade 1–8 五線譜視奏、12 半音音程與三／七和弦聽音、每日 10 題音樂會挑戰、弱點熱力圖與互動聲音圖鑑。",
    ctaSupport: "TestFlight 與支援",
    featH2: "1 個八度立體鋼琴鍵盤・三大道場合一・6 國音名系統",
    feats: [
      ["01 / 1 個八度立體琴鍵", "直式單手滿版琴鍵與自動八度跟隨", "免強制橫向旋轉，以 7 顆寬版白鍵與黑鍵優先判定的 5 顆黑鍵降低誤觸，並依題目音域自動切換 C3、C4、C5（設定中可選 1.5 個八度）。"],
      ["02 / 視奏・音程・和弦道場", "精密 SVG 五線譜串聯聽覺、視覺與手感", "嚴謹同音異名拼法的五線譜視奏、小二度至完全八度的旋律與和聲音程聽音，以及大三、小三、減三、增三與七和弦的同步發聲與琶音分解。"],
      ["03 / Web Audio 與 6 國音名", "A4 440/442 Hz・三種音色・德式 H 記譜", "一鍵切換 C-D-E、Do-Re-Mi、韓文、日文與德式傳統 H 記譜（B=降Si、H=還原Si），並離線試聽平台鋼琴、溫潤電鋼琴與巴洛克大鍵琴。"],
      ["04 / 音樂會成績單與圖鑑", "錯音一鍵重聽・弱點熱力圖・9:16 PNG", "於成績單直接重聽答錯音符與音程，搭配每日 10 題全球同種子挑戰、12 半音與音程弱點熱力圖、互動聲音圖鑑與 1080×1920 成績卡匯出。"],
    ],
    footerTag: "離線五線譜視奏、音程與和弦聽音練習室・1 個八度立體琴鍵・6 國語言。",
  },
};

function fontLinkForLang(langKey) {
  if (langKey === "ko") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Gowun+Batang:wght@700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
  }
  if (langKey === "ja") {
    return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Kaisei+Opti:wght@700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
  }
  return `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" />`;
}

export function renderNoteGrand(langKey) {
  const D = NG_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("notegrand", langKey);
  const appPath = pagePath("notegrand", langKey);
  const privHref = privacyPath("notegrand", langKey);
  const suppHref = supportPath("notegrand", langKey);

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
          url: `${SITE_ORIGIN}/assets/icons/notegrand.png`,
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
        "@id": `${SITE_ORIGIN}/notegrand/#app`,
        name: D.appName,
        alternateName: D.altName,
        operatingSystem: "iOS, Android",
        applicationCategory: "EducationalApplication",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/notegrand.png`,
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
        "@id": `${SITE_ORIGIN}/notegrand/#webdemo`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "EducationalApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and Web Audio API",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "100% client-side 1-minute 5-question sight-reading, melodic/harmonic interval, and chord ear diagnostic synced via deterministic mulberry32 seed",
          "On-device Web Audio API polyphonic grand piano synthesizer (A4 440/442 Hz, 3 timbres) with zero microphone permissions",
          "Crisp SVG treble and bass staves paired with an interactive 1-octave keyboard and 6-language note naming including German H",
          "Instant recital grade badge, 1-tap question audio replay, and 1080x1920 9:16 score card PNG export",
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
  <meta name="theme-color" content="#261015" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("notegrand")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/notegrand-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/notegrand-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/notegrand.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/notegrand.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
${fontLinkForLang(langKey)}
${pretendardLink(langKey)}  <link rel="stylesheet" href="/notegrand/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/notegrand-192.png" alt="NoteGrand icon" width="192" height="192" fetchpriority="high" />
        <span>NoteGrand</span>
        <span class="brand__tag">PIANO EAR</span>
      </a>
      <nav class="nav-links" aria-label="NoteGrand navigation">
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
          <span class="badge badge--brass">${escHtml(D.badges[0])}</span>
          <span class="badge badge--felt">${escHtml(D.badges[1])}</span>
          <span class="badge badge--ivory">${escHtml(D.badges[2])}</span>
        </div>
        <h1>${escHtml(D.h1)}</h1>
        <p class="lead">${escHtml(D.lead)}</p>
      </div>
    </section>

    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="notegrand-demo" class="concert-shell" data-lang="${langKey}">
          <div class="baton-bar">
            <div class="baton-meta">
              <span class="baton-title">${escHtml(D.deskTitle)}</span>
              <span class="pill pill--brass tabular" data-role="seed-badge">2026-12-07</span>
              <span class="pill tabular" data-role="q-counter">Q 1 / 5</span>
              <div class="q-dots" data-role="q-dots" aria-hidden="true"></div>
            </div>
            <div class="baton-controls">
              <button type="button" class="btn btn--sm" data-role="new-set-btn">${escHtml(D.newSetBtn)}</button>
            </div>
          </div>

          <div class="console-strip">
            <div class="console-group" role="group" aria-label="${escHtml(D.notationLabel)}">
              <span class="console-label">${escHtml(D.notationLabel)}</span>
              <button type="button" class="chip-btn" data-notation="cde" aria-pressed="false">C-D-E</button>
              <button type="button" class="chip-btn" data-notation="solfege" aria-pressed="false">Do-Re-Mi</button>
              <button type="button" class="chip-btn" data-notation="ko" aria-pressed="false">도레미</button>
              <button type="button" class="chip-btn" data-notation="ja" aria-pressed="false">ドレミ</button>
              <button type="button" class="chip-btn" data-notation="de" aria-pressed="false">DE (H)</button>
            </div>
            <div class="console-group" role="group" aria-label="${escHtml(D.timbreLabel)}">
              <span class="console-label">${escHtml(D.timbreLabel)}</span>
${D.timbres
  .map(
    ([id, label], idx) =>
      `              <button type="button" class="chip-btn${idx === 0 ? " is-active" : ""}" data-timbre="${id}" aria-pressed="${idx === 0 ? "true" : "false"}">${escHtml(label)}</button>`
  )
  .join("\n")}
              <span class="console-label" style="margin-left:6px;">${escHtml(D.tuningLabel)}</span>
              <button type="button" class="chip-btn is-active" data-a4="440" aria-pressed="true">440 Hz</button>
              <button type="button" class="chip-btn" data-a4="442" aria-pressed="false">442 Hz</button>
            </div>
          </div>

          <div data-role="drill-pane">
            <div class="score-stage">
              <div class="score-sheet">
                <div class="score-sheet__top">
                  <span class="dojo-pill" data-role="dojo-pill">SIGHT-READING</span>
                  <span class="score-meta-text tabular" data-role="score-meta">Treble Clef · Key C</span>
                </div>
                <p class="score-prompt" data-role="score-prompt"></p>
                <div class="staff-canvas-wrap" data-role="staff-wrap"></div>
                <div class="audio-bar">
                  <div class="audio-bar__actions">
                    <button type="button" class="btn btn--score" data-role="play-btn">▶ Play Audio</button>
                    <button type="button" class="btn btn--score-outline" data-role="arp-btn" hidden>♪ Arpeggio</button>
                  </div>
                  <span class="octave-indicator tabular" data-role="octave-indicator">Octave C4–B4</span>
                </div>
              </div>

              <div class="choice-pads" data-role="choice-pads" hidden></div>

              <div class="feedback-strip" data-role="feedback-strip" hidden aria-live="polite">
                <div>
                  <div class="feedback-text" data-role="feedback-text"></div>
                  <div class="feedback-sub" data-role="feedback-sub"></div>
                </div>
                <button type="button" class="btn btn--brass btn--sm" data-role="next-btn">Next →</button>
              </div>
            </div>

            <div class="felt-strip" aria-hidden="true"></div>
            <div class="keyboard-wrap">
              <div class="piano-keyboard" data-role="piano-keyboard" role="group" aria-label="1-octave grand piano keyboard"></div>
              <div class="keyboard-hint">
                <span data-role="keyboard-hint"></span>
              </div>
            </div>
          </div>

          <div class="recital-panel" data-role="recital-panel" hidden aria-live="polite">
            <div class="recital-card">
              <div class="recital-head">
                <div>
                  <h3 class="recital-title" data-role="recital-title"></h3>
                  <p class="recital-sub" data-role="recital-sub"></p>
                </div>
                <div class="grade-seal">
                  <span class="grade-seal__letter" data-role="grade-letter">A</span>
                  <span class="grade-seal__label" data-role="grade-label">GRADE</span>
                </div>
              </div>
              <div class="recital-kpis" data-role="recital-kpis"></div>
              <div class="recital-ledger" data-role="recital-ledger"></div>
              <div class="recital-actions">
                <button type="button" class="btn btn--brass" data-role="png-btn">${escHtml(D.pngBtn)}</button>
                <button type="button" class="btn btn--score" data-role="copy-link-btn">${escHtml(D.copyLinkBtn)}</button>
                <button type="button" class="btn btn--score-outline" data-role="replay-btn">${escHtml(D.replayBtn)}</button>
              </div>
              <p class="recital-bridge">${escHtml(D.bridgeCopy)}</p>
            </div>
          </div>

          <div class="demo-toast" data-role="demo-toast" hidden aria-live="polite"></div>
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
            <a class="btn btn--brass" href="${suppHref}">${escHtml(D.ctaSupport)}</a>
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
            <div class="feat-card__kicker">${escHtml(kicker)}</div>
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
          <div class="site-footer__brand">NoteGrand · DevLuce App Studio</div>
          <p class="site-footer__tag">${escHtml(D.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">DevLuce Studio</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("notegrand", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/notegrand/notegrand-audio.js"></script>
  <script src="/notegrand/notegrand-ui.js"></script>
</body>
</html>
`;
}
