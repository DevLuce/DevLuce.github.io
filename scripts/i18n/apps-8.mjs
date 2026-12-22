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
 * 15. NUMDRAFT (App #16 — Swiss Millimeter Drafting 2-Min 5-Question Numerical Aptitude Web Check)
 * ============================================================ */
const ND_DATA = {
  en: {
    appName: "NumDraft: Numerical & Aptitude",
    altName: "NumDraft — 非言語・適性検査対策ドリル",
    webToolName: "NumDraft 2-Min 5-Question Numerical Aptitude Check & Scratchpad",
    title: "NumDraft — 2-Min Numerical Aptitude Test & Scratchpad",
    desc: "Try a 2-min, 5-question numerical reasoning & data aptitude check in your browser with a live scratchpad. Instant percentile, 0 login, offline.",
    ogDesc: "Run a 2-minute 5-question numerical reasoning & 4×3 data-table diagnostic synced with NumDraft's mulberry32 math engine, translucent finger scratchpad with 35% ghost ink, and 9:16 score card PNG export.",
    navDemo: "2-Min Web Check",
    themeAria: "Toggle Crisp Drafting Vellum light or Midnight Blueprint dark theme",
    badges: [
      "Google Play · 6 Languages",
      "1-Tap Finger Scratchpad · 35% Ghost Ink",
      "Offline · Local SQLite",
    ],
    h1: "Swiss Drafting Precision. Endless Numerical Aptitude Drills.",
    lead: "Test your speed across 5 core quantitative & 4×3 data-table questions right in your browser—powered by the exact deterministic mulberry32 math engine of NumDraft. Sketch directly over tables with the translucent scratchpad (35% ghost ink stays visible when closed), pace against the 60-second ruler, and save a 9:16 score card PNG.",
    deskTitle: "2-Min 5-Question Speed Aptitude Check",
    scratchBtn: "Scratchpad",
    newSetBtn: "New 5Q Set",
    inkLabels: ["Graphite ink", "Prussian Blue ink", "Signal Orange ink"],
    undoBtn: "Undo",
    clearBtn: "Clear",
    doneBtn: "Done (Keep 35% Ghost)",
    nextBtn: "Next Question →",
    pngBtn: "Save 9:16 Score Card PNG",
    copyLinkBtn: "Copy Daily Seed Link",
    replayBtn: "Try Fresh 5-Question Set",
    geoQ: "What is NumDraft?",
    geoBody: "NumDraft (com.devluce.numdraft) is an offline numerical reasoning, quantitative logic, and data interpretation aptitude trainer for iOS and Android. Designed with clean Swiss millimeter drafting geometry, NumDraft uses a deterministic mulberry32 mathematical engine across 10 core exam categories and 32 parametric variants to generate endless verified questions with zero typos, 4 realistic trap choices, and 3-step formula explanations. Its signature 1-tap translucent Tracing Scratchpad lets learners write equations directly over word problems and 4×3 data tables with 3 ink colors and 35% ghost-ink persistence after closing. Paired with a 60-second precision pace bar, Daily 10-Question Seed Challenges, a 10-topic weakness heatmap, an automatic mistake review queue, and 9:16 score cards, NumDraft runs completely offline with local storage and zero mid-drill ads.",
    bridgeCopy: "5-question check complete! Continue in NumDraft on Google Play for endless 10-category × 32-variant drills, Daily 10-Question Seeds, 10-topic Weakness Heatmaps, Auto Mistake Queue, and the 10-Formula Codex, running offline on device.",
    reportStoreCta: "Continue on Google Play — Endless Drills",
    ctaSupport: "Get on Google Play",
    featH2: "1-Tap Finger Scratchpad, 0% Typo Math Engine & 60s Precision Pace Ruler",
    feats: [
      ["01 / TRACING SCRATCHPAD", "Draw Directly Over Tables & Keep 35% Ghost Ink", "Tap once to open a smooth translucent drafting overlay right over any word problem or 4×3 table. Write with Graphite, Prussian Blue, or Signal Orange—when you tap Done, your work stays subtly visible at 35% ghost ink so you can pick ①–⑤ immediately."],
      ["02 / PROCEDURAL MATH ENGINE", "10 Core Categories × 32 Variants × 0% Typos", "Every question across Ratios, Speed & Harmonic Mean, Work Rate, Cost & Double Discounts, Probability, Mixtures, Sequences, Sets/Logic, 4×3 Data Tables, and Fast Estimation is verified programmatically with 4 realistic trap choices and 3-step formula explanations."],
      ["03 / 60s PACE RULER & HEATMAP", "Train Real Speed Without Forced Interruptions", "Track every question against a crisp 60-second precision ruler bar, pinpoint slow or weak topics inside the 10-category Weakness Heatmap, and automatically drill missed items until mastered in the Mistake Review Queue."],
      ["04 / DAILY SEEDS & 9:16 CARDS", "Daily 10-Question Global Seed · 10-Formula Codex", "Challenge the global Daily 10-Question mulberry32 seed with a monthly stamp calendar, review mental math shortcuts in the 10-Formula Codex, switch between Drafting Light & Blueprint Dark themes, and export 1080×1920 9:16 score cards."],
    ],
    honestH2: "Zero Account · Zero Mid-Drill Ads · offline Independent Trainer",
    honestBody: "NumDraft is an offline trainer with zero accounts, zero phone numbers, and for all ages (4+/G). Active drill desks, scratchpad overlays, score cards, and settings display zero banners and zero mid-drill interruptions. Supported transparently by G-rated Google AdMob banners isolated only to the Stats/Daily and 10-Formula Codex screens, spaced breaks after complete sets, and 3 voluntary rewards (extra full-set 3-step explanation packs, targeted 10-question weakness drills, and 20-question pace reports or daily retries—with offline fallback). NumDraft is an independent practice tool not affiliated with or endorsed by any testing organization or employer.",
    footerTag: "Swiss Millimeter Drafting Numerical Aptitude Trainer · 1-Tap Finger Scratchpad · Offline.",
  },
  ko: {
    appName: "NumDraft — 수리·추리 인적성 무한 드릴",
    altName: "NumDraft: Numerical & Aptitude",
    webToolName: "NumDraft 2분 5문항 수리·자료해석 적성 진단 & 손가락 계산 연습장",
    title: "NumDraft — 무계정 2분 수리·추리 인적성 5문항 진단",
    desc: "회원가입 없이 2분 5문항 수리·자료해석 적성 진단! 화면 손가락 계산 연습장으로 바로 풀고 추정 백분위·평균 속도·9:16 성적표를 확인하세요.",
    ogDesc: "앱과 동일한 mulberry32 수학 엔진으로 2분 5문항 수리·자료해석 진단을 바로 풀고 35% 고스트 잉크 손가락 연습장과 9:16 스위스 성적표 PNG를 저장하세요.",
    navDemo: "2분 진단",
    themeAria: "스위스 제도지 라이트 / 야간 청사진 다크 테마 전환",
    badges: [
      "Google Play 출시 · 6개 언어",
      "1탭 손가락 연습장 · 35% 고스트 잉크",
      "오프라인 · 로컬 SQLite",
    ],
    h1: "스위스 제도지 정밀도. 무계정 수리·추리 인적성 드릴.",
    lead: "회원가입·전화번호 없이 브라우저에서 2분 5문항 수리·자료해석 적성 진단을 바로 풀어보세요. 앱과 동일한 mulberry32 수학 엔진, 문제와 4×3 표 위에 바로 쓰는 반투명 손가락 계산 연습장(닫아도 35% 고스트 잉크 잔류), 60초 정밀 눈금자 페이스 바, 9:16 스위스 성적표 PNG 저장까지 즉시 체험할 수 있습니다.",
    deskTitle: "2분 5문항 스피드 수리·자료해석 진단",
    scratchBtn: "손가락 연습장",
    newSetBtn: "새 5문항",
    inkLabels: ["그래파이트 잉크", "프러시안 블루 잉크", "시그널 오렌지 잉크"],
    undoBtn: "실행 취소",
    clearBtn: "지우기",
    doneBtn: "완료 (35% 고스트 유지)",
    nextBtn: "다음 문항 →",
    pngBtn: "9:16 스위스 성적표 PNG 저장",
    copyLinkBtn: "오늘 데일리 시드 링크 복사",
    replayBtn: "새 5문항 다시 풀기",
    geoQ: "NumDraft(넘드래프트)란 무엇인가요?",
    geoBody: "NumDraft(com.devluce.numdraft)는 회원가입, 전화번호 입력, 오프라인으로 이용하는 수리·추리·자료해석 적성검사 무한 드릴 앱(iOS·Android)입니다. 스위스 밀리미터 제도지 인터페이스 위에 10대 출제 유형×32종 변형의 결정론 mulberry32 수학 엔진을 탑재해 오타 0%의 검산 완료 문항과 함정 보기 4개, 3단 공식 해설을 무한 생성합니다. 문제와 4×3 자료표 바로 위에 손가락으로 식을 쓰고 닫은 뒤에도 35% 고스트 잉크로 확인할 수 있는 1탭 반투명 계산 연습장, 60초 눈금자 페이스 바, 매일 동일 시드 10문항 챌린지, 10유형 약점 히트맵, 자동 오답 복습 큐, 10대 공식 도감, 9:16 성적표 저장을 제공하며 풀이 중 배너·강제 광고 0회를 유지합니다.",
    bridgeCopy: "2분 5문항 진단 완료! Google Play의 NumDraft 앱에서 10유형×32변형 무한 드릴, 매일 10문항 챌린지, 10유형 약점 히트맵, 자동 오답 복습 큐, 10대 공식 도감을 오프라인으로 이어가세요.",
    reportStoreCta: "Google Play에서 무한 드릴 이어하기",
    ctaSupport: "Google Play에서 받기",
    featH2: "1탭 손가락 계산 연습장 · 오타 0% 수학 엔진 · 60초 정밀 눈금자",
    feats: [
      ["01 / 반투명 손가락 연습장", "자료표 위 1초 필기 & 35% 고스트 잉크 잔류", "상단 연습장 버튼을 한 번 누르면 문제와 4×3 수치 표 바로 위에 3색 펜(그래파이트·프러시안 블루·시그널 오렌지) 트레이싱 레이어가 열립니다. 완료로 닫아도 필기가 35%로 남아 계산 결과를 보며 ①~⑤를 즉시 탭할 수 있습니다."],
      ["02 / 결정론 수학 무한 엔진", "10대 핵심 유형 × 32종 변형 × 오타 0%", "비율·속력(조화평균)·일률·원가/이중할인·확률·농도·수열·집합/추론·4×3 자료해석·빠른 추정까지 매 문항을 프로그램으로 자동 검산해 4개 함정 보기와 3단 공식 해설(식 세우기→계산→함정 경계)을 생성합니다."],
      ["03 / 60초 눈금자 & 약점 히트맵", "강제 종료 없는 실전 속도 감각 & 자동 오답 큐", "60초 정밀 눈금자 페이스 바로 실전 감각을 익히고, 10유형 약점 히트맵으로 느리거나 자주 틀리는 영역을 포착해 자동 오답 복습 큐에서 맞힐 때까지 집중 훈련합니다."],
      ["04 / 데일리 10문항 & 9:16 성적표", "매일 글로벌 동일 시드 · 10대 공식 도감 · 로컬 백업", "매일 동일 mulberry32 시드 10문항 챌린지(월간 스탬프 캘린더), 10초 단축 암산 공식 도감, 제도지 라이트/청사진 다크 2테마, 1080×1920 9:16 스위스 모의 성적표 PNG 저장과 JSON 백업을 지원합니다."],
    ],
    honestH2: "무계정 · 풀이 중 광고 0회 · 독립 수험 훈련 도구 선언",
    honestBody: "NumDraft는 회원가입·전화번호 없이 오프라인으로 이용하는 전체 이용가(4+/G) 앱입니다. 문제 풀이 데스크, 손가락 연습장, 성적표, 설정 화면에는 배너와 풀이 중 강제 광고가 전혀 노출되지 않습니다(0회). 약점 히트맵/데일리 및 10대 공식 도감 하단 격리 배너(G등급 AdMob), 전체 세트 완주 후 쿨다운 전환, 자발적 선택 보상형 3종(일 3회 후 세트 전체 3단 해설 팩·최약 2유형 10문항 처방·20문항 페이스 리포트/데일리 재도전, 오프라인 폴백)으로 투명하게 운영합니다. NumDraft는 독립 학습 도구이며 어떠한 특정 시험 주관 기관·기업·공식 시험 브랜드와도 제휴하지 않습니다.",
    footerTag: "스위스 제도지 수리·추리 인적성 무한 드릴 · 1탭 손가락 연습장 · 오프라인.",
  },
  ja: {
    appName: "NumDraft — 非言語・適性検査対策ドリル",
    altName: "NumDraft: Numerical & Aptitude",
    webToolName: "NumDraft 2分5問 非言語・数的推理 適性診断＆手書き計算メモ",
    title: "NumDraft — 登録不要・2分 非言語 適性検査5問診断＆計算メモ",
    desc: "会員登録なし・営業電話ゼロ！ブラウザで今すぐ2分5問の非言語・数的推理テストを体験。画面に書ける手書き計算メモと即時上位%・平均秒数判定付。",
    ogDesc: "登録不要で今すぐ2分5問の非言語・資料解釈テストを体験！アプリ同一mulberry32数学エンジン、35%ゴーストインク手書き計算メモ、9:16模擬成績カードPNG保存。",
    navDemo: "2分5問診断",
    themeAria: "製図ライト／夜間青写真ダークテーマ切替",
    badges: [
      "Google Play 公開中 · 6言語対応",
      "画面手書き計算メモ・35%ゴースト",
      "オフライン・端末内完結",
    ],
    h1: "登録不要・営業電話ゼロ。画面に書ける非言語ドリル。",
    lead: "会員登録も電話番号も不要で、ブラウザから今すぐ2分5問の非言語・資料解釈テストを体験！アプリと完全同一のmulberry32数学エンジン、問題や4×3データ表の上に直接書ける半透明「手書き計算メモ」（閉じた後も35%のゴーストインクが残存）、60秒精密ルーラーペース計、9:16成績カードPNG保存まで体験できます。",
    deskTitle: "2分5問 スピード非言語・資料解釈診断",
    scratchBtn: "手書き計算メモ",
    newSetBtn: "新しい5問",
    inkLabels: ["グラファイト", "プルシアンブルー", "シグナルオレンジ"],
    undoBtn: "戻す",
    clearBtn: "全消去",
    doneBtn: "完了（35%ゴースト残す）",
    nextBtn: "次の問題 →",
    pngBtn: "9:16 模擬成績カード PNG 保存",
    copyLinkBtn: "本日のシードURLコピー",
    replayBtn: "新しい5問に挑戦",
    geoQ: "NumDraft（ナムドラフト）とは？",
    geoBody: "NumDraft（com.devluce.numdraft）は、会員登録なし・電話番号不要・営業電話ゼロ・課金なしのオフライン完結の非言語・数的推理・資料解釈の適性検査対策アプリ（iOS・Android）です。10分野×32パターンの決定論数学エンジン（mulberry32）が毎問すべて自動検算済みの問題と3段階公式解説を無限生成するため、誤植ゼロ・問題枯渇ゼロを実現します。問題文や4×3データ表の上に指で直接途中式を書ける半透明「1タップ計算メモ」（3色ペン・閉じた後も35%残るゴーストインク機能）、60秒精密ルーラーペースバー、毎日同シード10問チャレンジ、10分野弱点ヒートマップ、自動間違い復習キュー、9:16成績カード保存を搭載し、解答中のバナー・強制広告ゼロで集中して学習できます。",
    bridgeCopy: "2分5問診断完了！Google Playの NumDraft アプリなら、会員登録なしで10分野×32パターンの無限演習、毎日10問チャレンジ、弱点ヒートマップ、自動間違い復習キュー、10大公式図鑑までオフラインでじっくり演習できます。",
    reportStoreCta: "Google Playで無限演習を続ける",
    ctaSupport: "Google Playで入手",
    featH2: "1タップ手書き計算メモ・誤植ゼロ数学エンジン・60秒ルーラーペース計",
    feats: [
      ["01 / 半透明手書き計算メモ", "問題や4×3データ表の上に直接書けて35%残存", "ボタン1タップで問題文・表の上に滑らかな半透明メモ層を展開。3色ペン（グラファイト・プルシアンブルー・シグナルオレンジ）で途中式を書き、閉じた後も35%ゴーストインクを見ながら5択を即タップできます。"],
      ["02 / 決定論数学無限エンジン", "10分野×32パターン×全問自動検算で誤植ゼロ", "割合・速さ（調和平均）・仕事算・損益算・確率・濃度・数列・集合推論・4×3資料解釈・概算の全問をプログラム検算し、ひっかけ選択肢4つと3段階公式解説を無限生成します。"],
      ["03 / 60秒ルーラー＆弱点マップ", "強制終了なしで実戦速度を養成＆自動復習キュー", "60秒精密ルーラーペースバーでスピード感覚を鍛え、10分野弱点ヒートマップと自動間違い復習キューで苦手分野だけを最短克服できます。"],
      ["04 / 毎日10問＆9:16成績カード", "世界共通シード毎日10問・10大公式図鑑・バックアップ", "毎日同シード10問チャレンジ（スタンプカレンダー）、10秒時短暗算公式図鑑、製図ライト／青写真ダーク2テーマ、1080×1920模擬成績カードPNG保存とJSONバックアップに対応します。"],
    ],
    honestH2: "登録不要・解答中広告ゼロ・独立学習ツール宣言",
    honestBody: "NumDraftは個人情報の入力も課金壁も一切ない全年齢（4+/G）オフラインアプリです。解答画面・計算メモ・成績画面・設定ではバナーも強制広告もゼロ（0回）。統計・公式図鑑下部の隔離バナー（G指定AdMob）、1セット完走後のクールダウン、任意の選択報酬3種（1日3回後の全解説パック・弱点2分野10問処方・20問ペース詳細レポート／毎日再挑戦、オフラインフォールバック）のみで運営しています。免責事項：NumDraftは独立した学習ツールであり、特定の試験実施機関・採用企業・公式試験ブランドとは一切提携・関係ありません。",
    footerTag: "スイス製図デザイン非言語・適性検査ドリル・1タップ手書き計算メモ・オフライン。",
  },
  es: {
    appName: "NumDraft: Test Psicotécnicos",
    altName: "NumDraft: Numerical & Aptitude",
    webToolName: "NumDraft Test Psicotécnico en 2 Minutos (5 Preguntas y Borrador)",
    title: "NumDraft — Test Psicotécnico en 2 Min y Borrador",
    desc: "Haz un test psicotécnico numérico de 5 preguntas en 2 minutos con borrador táctil en pantalla. Percentil al instante, sin registro y offline.",
    ogDesc: "Prueba 5 preguntas de cálculo numérico y tablas 4×3 en 2 minutos con el motor mulberry32 de NumDraft, borrador translúcido con tinta fantasma al 35 % y tarjeta 9:16 PNG.",
    navDemo: "Test Web 2 Min",
    themeAria: "Cambiar entre tema claro Papel Milimetrado y oscuro Plano Nocturno",
    badges: [
      "Google Play · 6 Idiomas",
      "Borrador Táctil · Tinta Fantasma 35 %",
      "Offline · SQLite Local",
    ],
    h1: "Precisión Suiza. Test Psicotécnicos Numéricos Infinitos.",
    lead: "Mide tu velocidad en 5 preguntas clave de cálculo y tablas 4×3 directamente en tu navegador, con el mismo motor determinista mulberry32 de NumDraft. Escribe operaciones sobre cada tabla con el borrador translúcido (mantiene un 35 % de tinta fantasma al cerrar), controla tu ritmo en la regla de 60 segundos y descarga tu tarjeta 9:16 PNG.",
    deskTitle: "Diagnóstico Psicotécnico Rápido · 5 Preguntas en 2 Min",
    scratchBtn: "Borrador Táctil",
    newSetBtn: "Nuevo Set 5P",
    inkLabels: ["Tinta Grafito", "Tinta Azul Prusia", "Tinta Naranja Señal"],
    undoBtn: "Deshacer",
    clearBtn: "Borrar",
    doneBtn: "Listo (35 % Fantasma)",
    nextBtn: "Siguiente Pregunta →",
    pngBtn: "Guardar Tarjeta 9:16 PNG",
    copyLinkBtn: "Copiar Enlace Diario",
    replayBtn: "Nuevo Set de 5 Preguntas",
    geoQ: "¿Qué es NumDraft?",
    geoBody: "NumDraft (com.devluce.numdraft) es un entrenador offline y sin cuenta de cálculo numérico, razonamiento lógico e interpretación de tablas para iOS y Android. Inspirado en papel milimetrado de precisión suizo, emplea un motor matemático determinista mulberry32 con 10 categorías y 32 variantes para generar preguntas verificadas sin erratas, 4 distractores realistas y explicaciones en 3 pasos. Su borrador táctil translúcido en 1 toque permite escribir sobre tablas 4×3 en 3 colores y conserva tinta fantasma al 35 % tras cerrarlo, junto con regla de ritmo de 60 s, reto diario de 10 preguntas, mapa de puntos débiles, cola automática de errores y tarjetas 9:16—en modo offline.",
    bridgeCopy: "¡Diagnóstico de 5 preguntas completado! Sigue en la app NumDraft en Google Play con ejercicios infinitos de 10 categorías × 32 variantes, Reto Diario de 10 preguntas, Mapa de Puntos Débiles, Cola de Errores y Códice de 10 Fórmulas—offline.",
    reportStoreCta: "Seguir en Google Play — Ejercicios infinitos",
    ctaSupport: "Obtener en Google Play",
    featH2: "Borrador Táctil 1 Toque, Motor 0 % Erratas y Regla de Ritmo de 60 s",
    feats: [
      ["01 / BORRADOR TRANSLÚCIDO", "Escribe Sobre Tablas y Conserva 35 % Tinta Fantasma", "Toca una vez para abrir una capa translúcida directamente sobre el enunciado y la tabla 4×3 con 3 colores (Grafito, Azul Prusia y Naranja Señal). Al cerrar, tus notas siguen visibles al 35 % para elegir tu opción al instante."],
      ["02 / MOTOR MATEMÁTICO", "10 Categorías × 32 Variantes × 0 % Erratas", "Porcentajes, velocidad y media armónica, ritmo de trabajo, costes y descuentos, probabilidad, mezclas, series, lógica de conjuntos, tablas 4×3 y estimación rápida con verificación matemática y guía en 3 pasos."],
      ["03 / RITMO 60s Y MAPA DÉBIL", "Entrena Velocidad Real Sin Cortes Forzados", "La regla de 60 segundos señala tu ritmo sin cortar tu ejercicio, mientras el mapa de 10 temas y la cola automática de errores enfocan tu práctica donde más puntos ganas."],
      ["04 / RETO DIARIO Y 9:16 PNG", "Semilla Global Diaria · Códice de 10 Fórmulas · Offline", "Compite contra tu marca en el Reto Diario de 10 preguntas, consulta atajos en el Códice de 10 Fórmulas, alterna tema claro/plano nocturno y exporta tarjetas 1080×1920 PNG."],
    ],
    honestH2: "Sin Cuenta · Cero Anuncios al Resolver · Herramienta Independiente offline",
    honestBody: "NumDraft es offline, sin cuentas ni muros de pago para todas las edades (4+/G). La mesa de ejercicios, el borrador, los resultados y los ajustes nunca muestran banners ni anuncios forzados a mitad del test. Solo incluye banners silenciosos aptos para todo público (G) en estadísticas y códice, pausas espaciadas al terminar un bloque y 3 recompensas opcionales con respaldo offline. Aviso: NumDraft es una herramienta independiente de entrenamiento numérico y no está afiliada ni avalada por ningún organismo oficial de evaluación ni empresa.",
    footerTag: "Test Psicotécnicos Numéricos · Borrador Táctil 1 Toque · offline.",
  },
  de: {
    appName: "NumDraft: Einstellungstest",
    altName: "NumDraft: Numerical & Aptitude",
    webToolName: "NumDraft 2-Minuten Einstellungstest Mathe-Check & Schmierzettel",
    title: "NumDraft — 2-Min Einstellungstest Mathe-Check",
    desc: "Teste in 2 Minuten 5 Mathe- & Tabellenaufgaben für den Einstellungstest direkt im Browser mit Finger-Schmierzettel. Sofort-Perzentil, ohne Konto.",
    ogDesc: "Löse 5 Mathe- & 4×3-Tabellenaufgaben in 2 Minuten mit dem deterministischen mulberry32-Generator von NumDraft, halbtransparentem Schmierzettel (35 % Geister-Tinte) & 9:16-Ergebniskarte PNG.",
    navDemo: "2-Min Web-Check",
    themeAria: "Helles Millimeterpapier oder dunkles Blaupausen-Design umschalten",
    badges: [
      "Google Play · 6 Sprachen",
      "1-Tap-Schmierzettel · 35 % Geister-Tinte",
      "Offline · Lokal gespeichert",
    ],
    h1: "Schweizer Millimeter-Präzision. Endlose Mathe-Drills.",
    lead: "Prüfe dein Tempo mit 5 Kernaufgaben aus Zahlenlogik und 4×3-Datentabellen direkt im Browser – angetrieben von exakt derselben deterministischen mulberry32-Mathe-Engine wie in NumDraft. Rechne direkt über der Tabelle auf dem halbtransparenten Schmierzettel (35 % Geister-Tinte bleiben beim Wählen sichtbar) und lade deine 9:16-Ergebniskarte als PNG.",
    deskTitle: "2-Minuten-Check · 5 Einstellungstest-Aufgaben",
    scratchBtn: "Schmierzettel",
    newSetBtn: "Neue 5 Fragen",
    inkLabels: ["Graphit-Stift", "Preußischblau-Stift", "Signalorange-Stift"],
    undoBtn: "Rückgängig",
    clearBtn: "Leeren",
    doneBtn: "Fertig (35 % Geist)",
    nextBtn: "Nächste Frage →",
    pngBtn: "9:16 Ergebniskarte PNG speichern",
    copyLinkBtn: "Tages-Seed-Link kopieren",
    replayBtn: "Neue 5 Fragen starten",
    geoQ: "Was ist NumDraft?",
    geoBody: "NumDraft (com.devluce.numdraft) ist ein Offline-Trainer ohne Konto für Zahlenlogik, Textaufgaben und Tabellenauswertung im Einstellungstest (iOS & Android). Im Design von Schweizer Millimeterpapier erzeugt die deterministische mulberry32-Mathe-Engine über 10 Themen und 32 Varianten endlose automatisch geprüfte Aufgaben ohne Tippfehler, mit 4 Fangantworten und 3-Schritt-Formelerklärungen. Der halbtransparente 1-Tap-Finger-Schmierzettel lässt dich direkt über Texten und 4×3-Tabellen in 3 Farben rechnen und zeigt nach dem Schließen 35 % Geister-Tinte – ergänzt um 60-Sekunden-Tempolineal, tägliche 10-Fragen-Challenge, Schwächen-Heatmap, automatische Fehler-Warteschlange und 9:16-Karten ohne Werbung beim Lösen.",
    bridgeCopy: "5-Fragen-Check abgeschlossen! Trainiere in der NumDraft-App bei Google Play weiter mit endlosen Aufgaben (10 Themen × 32 Varianten), täglicher 10-Fragen-Challenge, Schwächen-Heatmap, Fehler-Warteschlange und 10-Formel-Kodex – offline.",
    reportStoreCta: "Bei Google Play weiter — Endlose Drills",
    ctaSupport: "Bei Google Play holen",
    featH2: "1-Tap-Schmierzettel, 0 %-Fehler-Engine & 60-Sekunden-Tempolineal",
    feats: [
      ["01 / FINGER-SCHMIERZETTEL", "Direkt Über Tabellen Rechnen & 35 % Geister-Tinte", "Ein Tipp öffnet eine transparente Zeichenfolie direkt über Aufgabe und 4×3-Tabelle mit 3 Farben (Graphit, Preußischblau, Signalorange). Nach dem Schließen bleiben Notizen mit 35 % sichtbar für die sofortige Antwortwahl."],
      ["02 / MATHE-GENERATOR", "10 Themen × 32 Varianten × 0 % Tippfehler", "Prozentrechnung, Geschwindigkeit & harmonisches Mittel, Arbeitsleistung, Kosten/Rabatt, Wahrscheinlichkeit, Mischungen, Zahlenreihen, Mengenlogik, 4×3-Tabellen und Schätzen – jede Lösung rechnerisch verifiziert."],
      ["03 / 60s-LINEAL & HEATMAP", "Reales Prüfungstempo Ohne Zwangsabbruch", "Das 60-Sekunden-Präzisionslineal schult dein Tempo sanft ohne Abbruch, während die 10-Themen-Heatmap und die automatische Fehler-Warteschlange gezielt Lücken schließen."],
      ["04 / TAGES-SEED & 9:16 PNG", "Tägliche 10-Fragen-Challenge · 10-Formel-Kodex", "Meistere die weltweite Tages-Challenge mit Monatskalender, schlage Rechentricks im 10-Formel-Kodex nach, wechsle zwischen hellem Papier und Blaupause und exportiere 1080×1920-Karten."],
    ],
    honestH2: "Ohne Konto · Null Werbung beim Lösen · Unabhängiger-Trainer",
    honestBody: "NumDraft läuft offline ohne Konto und ohne Bezahlschranke für alle Altersgruppen (4+/G). Aufgabenblatt, Schmierzettel, Ergebnis und Einstellungen zeigen null Banner und null Unterbrechungen beim Lösen. Finanziert über ruhige AdMob-Banner (G) nur in Statistik und Kodex, eine Pause erst nach einem abgeschlossenen Set sowie 3 freiwillige Boni mit Offline-Fallback. Hinweis: NumDraft ist ein unabhängiges Trainingswerkzeug und steht in keiner Verbindung zu bestimmten Prüfungsinstitutionen oder Arbeitgebern.",
    footerTag: "Schweizer Millimeter-Mathe-Trainer · 1-Tap-Schmierzettel · offline.",
  },
  "zh-hant": {
    appName: "NumDraft — 數理邏輯適性測驗練習題庫",
    altName: "NumDraft: Numerical & Aptitude",
    webToolName: "NumDraft 免註冊2 分鐘數理邏輯適性測驗 5 題診斷與草稿紙",
    title: "NumDraft — 免註冊2 分鐘數理邏輯適性測驗 5 題診斷",
    desc: "免註冊零付費牆！2 分鐘線上試做 5 題數理與圖表判讀測驗，支援螢幕手寫草稿紙、即時百分位與平均作答秒數診斷，並可匯出 9:16 成績單。",
    ogDesc: "與手機 App 同步 mulberry32 數學引擎，免登入 2 分鐘試做 5 題數理與 4×3 數據表診斷，體驗 35% 柔和筆跡手寫草稿紙並下載 9:16 成績單 PNG。",
    navDemo: "2 分鐘診斷",
    themeAria: "切換製圖淺色或藍圖深色主題",
    badges: [
      "Google Play 已上架 · 6 國語言",
      "一鍵螢幕草稿紙・35% 筆跡保留",
      "離線運作・本機 SQLite",
    ],
    h1: "瑞士製圖精密工藝。免註冊無限數理適性測驗。",
    lead: "免登入立即在瀏覽器試做 2 分鐘 5 題數理邏輯與 4×3 數據表判讀診斷——採用與 NumDraft 手機 App 完全一致的決定論 mulberry32 數學引擎。開啟半透明螢幕手寫草稿紙直接在表格上列式（收合後保留 35% 柔和筆跡方便選答），搭配 60 秒精密尺規配速條與 9:16 成績單 PNG 下載。",
    deskTitle: "2 分鐘 5 題極速數理與圖表判讀診斷",
    scratchBtn: "螢幕手寫草稿紙",
    newSetBtn: "新 5 題",
    inkLabels: ["石墨灰畫筆", "普魯士藍畫筆", "訊號橘畫筆"],
    undoBtn: "復原",
    clearBtn: "清除",
    doneBtn: "完成（保留 35% 筆跡）",
    nextBtn: "下一題 →",
    pngBtn: "下載 9:16 成績單 PNG",
    copyLinkBtn: "複製今日種子連結",
    replayBtn: "再做一組新 5 題",
    geoQ: "什麼是 NumDraft？",
    geoBody: "NumDraft（com.devluce.numdraft）是一款免註冊、免填電話、零付費牆且 離線的數理邏輯與圖表判讀適性測驗訓練 App（iOS 與 Android）。以瑞士精密方格製圖紙美學打造，內建 10 大核心題型 × 32 種變體的決定論 mulberry32 數學引擎，自動驗算零誤植題目、4 個誘答選項與 3 步驟公式詳解。獨家一鍵半透明螢幕手寫草稿紙支援 3 色畫筆，收合後筆跡以 35% 保留於題目與 4×3 數據表上方便立即選答；並結合 60 秒精密尺規配速條、每日全球同種子 10 題挑戰、10 大弱點熱力圖、自動錯題複習佇列、10 大公式圖鑑與 9:16 成績單，作答中零橫幅零強制廣告。",
    bridgeCopy: "2 分鐘 5 題診斷完成！在 Google Play 的 NumDraft App 中免註冊無限練習 10 大題型 × 32 種變體、每日 10 題挑戰、10 大弱點熱力圖、自動錯題佇列與 10 大速算公式圖鑑——離線運作。",
    reportStoreCta: "前往 Google Play 續練無限題庫",
    ctaSupport: "前往 Google Play 下載",
    featH2: "一鍵螢幕草稿紙・零誤植數學引擎・60 秒精密尺規配速",
    feats: [
      ["01 / 半透明螢幕草稿紙", "直接在數據表上列式・收合保留 35% 柔和筆跡", "點擊按鈕即於題目與 4×3 數據表上方展開 3 色（石墨灰・普魯士藍・訊號橘）半透明手寫層；點擊完成後筆跡仍以 35% 留存，對照算式立即點擊 ①–⑤ 選項。"],
      ["02 / 決定論數學引擎", "10 大核心題型 × 32 種變體 × 零誤植自動驗算", "涵蓋比例、速率與調和平均、工程速率、成本與雙重折扣、機率、濃度混合、數列規律、集合排序、4×3 數據表與快速估算，每題均經程式驗算並附 3 步驟詳解。"],
      ["03 / 60 秒配速與熱力圖", "不強制中斷的實戰配速・自動錯題複習佇列", "60 秒尺規配速條培養實戰節奏，搭配 10 大弱點熱力圖與答錯自動收錄的錯題佇列，精準攻克最耗時的題型。"],
      ["04 / 每日挑戰與 9:16 成績單", "全球同種子每日 10 題・10 大速算公式圖鑑", "挑戰每日同種子 10 題並收集月曆印章、查閱 10 大公式速算技巧、切換製圖淺色／藍圖深色主題，並一鍵匯出 1080×1920 9:16 成績單 PNG 與本機 JSON 備份。"],
    ],
    honestH2: "免註冊・作答中零廣告・獨立自我訓練工具聲明",
    honestBody: "NumDraft 免帳號、零付費牆，適合全年齡（4+/G）安心使用。作答畫面、手寫草稿紙、成績單與設定皆不放置橫幅或中途強制廣告；僅於統計與公式圖鑑頁底部配置靜音全齡安全（G 級）AdMob 橫幅、整組完成後冷卻插頁，以及 3 種完全自願的獎勵影片（離線自動替代）。免責聲明：NumDraft 為獨立的數理邏輯與圖表判讀自我訓練工具，與任何特定測驗主辦單位、企業或官方考試品牌皆無合作、隸屬或背書關係。",
    footerTag: "瑞士製圖數理邏輯適性測驗・一鍵螢幕手寫草稿紙・離線。",
  },
};

const ND_PLAY_BASE = "https://play.google.com/store/apps/details?id=com.devluce.numdraft";
const PLAY_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.1l-.1.1zm12.6 12.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1zm-12.5 7 9.9-5.6-3.2-3.2-6.7 8.8zm0-19.6 6.7 8.8 3.2-3.2-9.9-5.6z"/></svg>`;

export function renderNumDraft(langKey) {
  const D = ND_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("numdraft", langKey);
  const appPath = pagePath("numdraft", langKey);
  const privHref = privacyPath("numdraft", langKey);
  const suppHref = supportPath("numdraft", langKey);
  const reportPlayHref = playStoreUrlWithAttr(ND_PLAY_BASE, "numdraft", "tool_report");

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
          url: `${SITE_ORIGIN}/assets/icons/numdraft.png`,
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
        "@id": `${SITE_ORIGIN}/numdraft/#app`,
        name: D.appName,
        alternateName: D.altName,
        operatingSystem: "iOS, Android",
        applicationCategory: "EducationalApplication",
        url: canonUrl,
        installUrl: ND_PLAY_BASE,
        downloadUrl: ND_PLAY_BASE,
        sameAs: [ND_PLAY_BASE],
        image: `${SITE_ORIGIN}/assets/icons/numdraft.png`,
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
        "@id": `${SITE_ORIGIN}/numdraft/#webdemo`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "EducationalApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "100% client-side HTML5 2-minute 5-question numerical reasoning and 4x3 data-table diagnostic synced with app mulberry32 seed",
          "Built-in translucent HTML5 Canvas mouse and finger scratchpad with 3 ink colors, undo, clear, and 35% ghost ink",
          "Instant estimated percentile, average seconds per question, 3-step formula review, and 1080x1920 9:16 score card PNG export",
          "6-language switcher (en, ko, ja, es, de, zh-Hant) with zero login and zero data upload",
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
  <meta name="theme-color" content="#F3F6F9" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("numdraft")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/numdraft-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/numdraft-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/numdraft.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/numdraft.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Space+Grotesk:wght@600;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/numdraft/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/numdraft-192.png" alt="NumDraft icon" width="192" height="192" fetchpriority="high" />
        <span>NumDraft</span>
        <span class="brand__tag">QUANT</span>
      </a>
      <nav class="nav-links" aria-label="NumDraft navigation">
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
          <span class="badge badge--prussian">${escHtml(D.badges[0])}</span>
          <span class="badge badge--signal">${escHtml(D.badges[1])}</span>
          <span class="badge badge--teal">${escHtml(D.badges[2])}</span>
        </div>
        <h1>${escHtml(D.h1)}</h1>
        <p class="lead">${escHtml(D.lead)}</p>
      </div>
    </section>

    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="numdraft-demo" class="desk-shell" data-lang="${langKey}">
          <div class="desk-topbar">
            <div class="desk-meta">
              <span class="desk-title">${escHtml(D.deskTitle)}</span>
              <span class="pill pill--prussian tabular" data-role="seed-badge">2026-12-07</span>
              <span class="pill tabular" data-role="q-counter">Q 1 / 5</span>
              <div class="q-dots" data-role="q-dots" aria-hidden="true"></div>
            </div>
            <div class="desk-controls">
              <button type="button" class="btn btn--sm" data-role="scratch-toggle" aria-pressed="false">${escHtml(D.scratchBtn)}</button>
              <button type="button" class="btn btn--sm" data-role="new-seed-btn">${escHtml(D.newSetBtn)}</button>
            </div>
          </div>

          <div class="pace-strip">
            <div class="pace-strip__meta">
              <span data-role="pace-label">60s PACE RULER</span>
              <span>
                <span class="pace-strip__timer tabular" data-role="q-timer">00:00</span>
                ·
                <span class="tabular" data-role="total-timer">0s</span>
              </span>
            </div>
            <div class="ruler-track">
              <div class="ruler-fill" data-role="ruler-fill"></div>
              <div class="ruler-ticks" aria-hidden="true">
                <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
              </div>
            </div>
            <div class="ruler-labels" aria-hidden="true">
              <span>0s</span><span>15s</span><span>30s</span><span>45s</span><span>60s</span>
            </div>
          </div>

          <div data-role="drill-pane">
            <div class="problem-stage" data-role="problem-stage">
              <div class="problem-head">
                <span class="pill pill--prussian" data-role="cat-badge">4×3 Data Table</span>
              </div>
              <p class="problem-text" data-role="prompt-text"></p>
              <div class="data-table-wrap" data-role="table-wrap" hidden></div>
              <span class="scratch-banner" data-role="scratch-banner" hidden></span>
              <canvas class="scratch-canvas" data-role="scratch-canvas" aria-label="${escHtml(D.scratchBtn)}"></canvas>
            </div>

            <div class="scratch-toolbar" data-role="scratch-toolbar" hidden>
              <div class="scratch-toolbar__colors" role="group" aria-label="Ink colors">
                <button type="button" class="ink-swatch" data-ink="graphite" aria-label="${escHtml(D.inkLabels[0])}" aria-pressed="false"><span style="background:#1E293B;"></span></button>
                <button type="button" class="ink-swatch is-active" data-ink="prussian" aria-label="${escHtml(D.inkLabels[1])}" aria-pressed="true"><span style="background:#0F4C81;"></span></button>
                <button type="button" class="ink-swatch" data-ink="signal" aria-label="${escHtml(D.inkLabels[2])}" aria-pressed="false"><span style="background:#C84B11;"></span></button>
              </div>
              <div class="scratch-toolbar__actions">
                <button type="button" class="btn btn--sm" data-role="undo-btn">${escHtml(D.undoBtn)}</button>
                <button type="button" class="btn btn--sm" data-role="clear-btn">${escHtml(D.clearBtn)}</button>
                <button type="button" class="btn btn--sm btn--prussian" data-role="done-btn">${escHtml(D.doneBtn)}</button>
              </div>
            </div>

            <div class="choices-list" data-role="choices-list"></div>

            <div class="explain-card" data-role="explain-card" hidden aria-live="polite">
              <div class="explain-card__head">
                <span class="explain-card__verdict" data-role="explain-verdict"></span>
              </div>
              <ol class="explain-steps" data-role="explain-steps"></ol>
            </div>

            <div class="desk-footer-bar">
              <span class="desk-hint" data-role="desk-hint"></span>
              <button type="button" class="btn btn--prussian" data-role="next-btn" hidden>${escHtml(D.nextBtn)}</button>
            </div>
          </div>

          <div class="report-panel" data-role="report-panel" hidden aria-live="polite">
            <div class="report-header">
              <div>
                <h3 style="margin:0;font-family:var(--font-display);font-size:1.35rem;" data-role="report-title"></h3>
              </div>
              <div class="grade-stamp" data-role="grade-stamp">
                <span class="grade-stamp__letter" data-role="grade-letter">A</span>
                <span class="grade-stamp__sub" data-role="grade-sub">GRADE</span>
              </div>
            </div>
            <div class="report-stats" data-role="report-stats"></div>
            <div class="report-ledger" data-role="report-ledger"></div>
            <div class="report-actions">
              <button type="button" class="btn btn--prussian" data-role="png-btn">${escHtml(D.pngBtn)}</button>
              <button type="button" class="btn btn--teal" data-role="copy-link-btn">${escHtml(D.copyLinkBtn)}</button>
              <button type="button" class="btn" data-role="replay-btn">${escHtml(D.replayBtn)}</button>
            </div>
            <p class="report-bridge">${escHtml(D.bridgeCopy)}</p>
            <div class="report-store">
              <a class="btn btn--prussian report-store__play-btn" href="${escHtml(reportPlayHref)}" rel="noopener noreferrer" data-analytics-event="store_cta_click" data-app="numdraft" data-store="google_play" data-slot="tool_report">${PLAY_ICON_SVG}<span>${escHtml(D.reportStoreCta)}</span></a>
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
            <a class="btn btn--prussian" href="${suppHref}">${escHtml(D.ctaSupport)}</a>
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
          <div class="site-footer__brand">NumDraft · DevLuce App Studio</div>
          <p class="site-footer__tag">${escHtml(D.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">DevLuce Studio</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("numdraft", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:devluce.studio@gmail.com">devluce.studio@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/numdraft/numdraft-engine.js"></script>
  <script src="/numdraft/numdraft-ui.js"></script>
</body>
</html>
`;
}
