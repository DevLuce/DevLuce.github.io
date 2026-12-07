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
 * 4. STUDYBLOCK
 * ============================================================ */
const SB_DATA = {
  en: {
    appName: "StudyBlock: Free Study Timer",
    title: "StudyBlock — Free Study Timer & 10-Min Timetable",
    desc: "Start studying in 3 seconds with zero login. Auto-filled 10-minute subject timetable, Study Shelf & free local JSON/CSV backup. 100% free.",
    navOverview: "Overview",
    badges: ["TestFlight Beta", "100% Free · Zero Login", "iOS 15.1+ & Android 10+"],
    h1: "Start studying in 3 seconds. Fill every 10-minute block.",
    lead: "StudyBlock is a 100% free, zero-login study timer and 10-minute subject timetable app built by DevLuce for iOS and Android. Open the app, pick a subject, and tap Start—with zero sign-up walls and zero ads on the active timer screen. Completed focus sessions automatically color your 24h × 10-minute (144-block) planner grid, grow your Study Shelf, and export cleanly with free JSON/CSV backups.",
    cta1: "TestFlight & Launch Status",
    cta2: "Read Privacy Policy",
    sheetTitle: "Today’s 10-Min Timetable",
    legend: ["Math 1h 30m", "English 40m", "Science 50m", "Deep Work 30m", "Review 30m"],
    featH2: "Built for uninterrupted deep study",
    featSub: "Every detail removes friction before, during, and after your study session.",
    feats: [
      ["Zero-Account 3-Second Start", "No registration, email verification, or onboarding questionnaires. Pick a ready-made subject or create unlimited custom subjects in 8 highlighter ink colors, then launch Count-Up Stopwatch or Pomodoro (25/50/custom min) in one tap."],
      ["Auto-Filled 10-Minute Subject Timetable", "Completed sessions automatically paint your 24-hour × 10-minute (144-block) grid by subject. Midnight-crossing sessions split cleanly across both days, and 1-tap log edits fix forgotten stop taps."],
      ["Study Shelf & 9:16 Share Cards", "Every 15+ minute focus block adds a hardcover book spine to your wooden Study Shelf (15m paperback, 30m standard volume, 50m+ hardcover) plus 6 collectible desk props. Export crisp 9:16 study cards in 6 editorial themes."],
      ["Lossless Background Timer & Local Backup", "Absolute timestamp tracking keeps exact study time when your screen is locked or closed. Export and restore your full study log free via local JSON backup or CSV anytime."],
    ],
    shelfH3: "Your Study Shelf grows volume by volume",
    shelfSub: "Longer focus sessions earn thicker book spines in each subject’s highlighter color—no account required.",
    honestH2: "100% Free & Family-Safe Ad Promise",
    honestBody: "Zero Paywalls · Zero Ads While Timing: StudyBlock v1.0.0 is 100% free ($0). The active timer screen and early-exit dialogs never display banner or pop-up ads. Supported transparently by G-rated Google AdMob with zero interstitials during your first 3 sessions and optional rewarded unlocks for extra card skins, desk props, or 24-hour deep reports.",
    footerTag: "Zero-Login Study Timer · 10-Minute Timetable · 100% Local SQLite.",
  },
  ko: {
    appName: "StudyBlock - 순공표 무료 공부 타이머",
    title: "StudyBlock — 무계정 3초 100% 무료 공부 타이머 & 10분 순공표",
    desc: "회원가입 없이 3초 만에 시작하는 100% 무료 공부 타이머! 10분 과목 타임테이블 자동 색칠, 스터디 책장, 9:16 공스타그램 카드, 로컬 JSON/CSV 백업.",
    navOverview: "개요",
    badges: ["TestFlight 베타", "100% 무료 · 무계정", "iOS 15.1+ & Android 10+"],
    h1: "회원가입 없이 3초 만에 시작. 오늘의 10분 블록을 채우세요.",
    lead: "StudyBlock은 오직 순공과 깔끔한 기록에 집중할 수 있도록 만든 100% 무료 무계정 공부 타이머 & 10분 과목 타임테이블 앱입니다. 앱을 켜자마자 과목을 고르고 1탭으로 시작하면 24시간×10분(144블록) 순공표가 형광펜으로 자동 색칠되고 스터디 책장에 책이 쌓입니다.",
    cta1: "TestFlight & 출시 안내",
    cta2: "개인정보처리방침 보기",
    sheetTitle: "오늘의 10분 순공표",
    legend: ["수학 1시간 30분", "영어 40분", "과학 50분", "전공 30분", "복습 30분"],
    featH2: "끊김 없는 깊은 순공을 위한 설계",
    featSub: "공부 시작 전·중·후의 모든 마찰을 제거했습니다.",
    feats: [
      ["회원가입 0초 · 3초 즉시 시작", "강제 계정 생성이나 긴 설문 없이 기본 과목 또는 8색 형광펜 무제한 커스텀 과목을 골라 순공 스톱워치와 뽀모도로(25/50/맞춤)를 1탭으로 시작하세요."],
      ["자동 색칠 10분 과목 순공표", "공부를 마치는 즉시 24시간×10분(144블록) 격자가 과목 색으로 채워집니다. 자정을 넘긴 심야 공부도 이틀로 자동 분할되며 1탭 보정을 지원합니다."],
      ["스터디 책장 & 9:16 공스타그램 카드", "15분 이상 집중할 때마다 과목 색상 책(15분 문고판 · 30분 단행본 · 50분+ 양장본)이 책장에 꽂히며, 6종 에디토리얼 9:16 공유 카드를 원탭 출력합니다."],
      ["화면 잠금 무손실 & 무료 JSON/CSV 백업", "절대 시각 기반 타이머로 화면을 잠그거나 앱을 닫아도 시간이 1초도 유실되지 않으며, 무료 로컬 JSON 백업/복원과 CSV 내보내기를 지원합니다."],
    ],
    shelfH3: "집중할수록 한 권씩 채워지는 나만의 스터디 책장",
    shelfSub: "길게 몰입할수록 더 두꺼운 양장본 책등이 과목 형광펜 색으로 꽂힙니다.",
    honestH2: "100% 무료 · 타이머 화면 광고 0건 약속",
    honestBody: "페이월 0원 · 집중 중 광고 0건: StudyBlock v1.0.0은 100% 무료($0)입니다. 활성 타이머 화면과 중단 화면에는 광고가 단 1건도 뜨지 않으며, 첫 3세션 무광고·전체 이용가(G등급) Google AdMob과 자발적 보상형 해제만으로 운영됩니다.",
    footerTag: "무계정 3초 공부 타이머 · 10분 과목 순공표 · 100% 로컬 SQLite.",
  },
  ja: {
    appName: "StudyBlock — 無料学習タイマー＆10分表",
    title: "StudyBlock — 登録不要3秒・完全無料学習タイマー＆10分表",
    desc: "登録なしで3秒スタート！10分単位の科目タイムテーブル自動塗りつぶし、本棚成長、9:16学習カード、無料JSON/CSVバックアップ対応。",
    navOverview: "概要",
    badges: ["TestFlight ベータ", "100% 無料・登録不要", "iOS 15.1+ / Android 10+"],
    h1: "登録なしで3秒スタート。10分ブロックを積み上げよう。",
    lead: "StudyBlockはアカウント作成ゼロで即開始できる100%無料学習タイマー＆10分タイムテーブルアプリです。集中を終えるたびに24時間×10分（144ブロック）表が自動で色づき、本棚にハードカバー本が並びます。",
    cta1: "TestFlight・公開案内",
    cta2: "プライバシーポリシー",
    sheetTitle: "今日の10分タイムテーブル",
    legend: ["数学 1時間30分", "英語 40分", "理科 50分", "集中 30分", "復習 30分"],
    featH2: "深い集中を妨げないミニマル設計",
    featSub: "学習の開始前・集中途中・記録後のあらゆる手間を削ぎ落としました。",
    feats: [
      ["アカウント不要で3秒開始", "登録やアンケートなしで8色マーカーの科目を無制限作成。カウントアップ計測とポモドーロ（25/50/自由設定）を1タップで切り替えられます。"],
      ["自動塗りつぶし10分科目タイムテーブル", "完了した集中時間が24時間×10分（144枠）グリッドへ自動反映。日付をまたぐ深夜勉強も正確に分割記録されます。"],
      ["Study Shelf 本棚＆9:16 共有カード", "15分以上の集中ごとに科目カラーの本（15分文庫・30分単行本・50分+上製本）が本棚に増加。6種テーマの9:16カードも1タップ出力。"],
      ["画面ロック対応＆無料JSON/CSVバックアップ", "絶対時刻ベース計測で画面オフ中も1秒の誤差なく記録。無料ローカルJSONバックアップ／復元とCSV出力に対応。"],
    ],
    shelfH3: "集中するほど1冊ずつ増えるあなたの本棚",
    shelfSub: "長い集中ほど厚みのある背表紙が科目カラーで並びます。アカウント登録は不要です。",
    honestH2: "100% 無料・計測中広告ゼロの約束",
    honestBody: "ペイウォールゼロ・タイマー画面広告ゼロ：StudyBlock v1.0.0 は完全無料（$0）です。タイマー作動中に広告は一切表示されず、初回3セッション広告なし・全年齢向け（G指定）Google AdMobのみで透明に運営します。",
    footerTag: "登録不要3秒学習タイマー · 10分タイムテーブル · 100%ローカルSQLite。",
  },
  es: {
    appName: "StudyBlock: Temporizador Estudio",
    title: "StudyBlock — Temporizador de Estudio y Horario 10 Min",
    desc: "Empieza a estudiar en 3 segundos sin registro. Cuadrícula automática de 10 min por materia, Estantería de Estudio y respaldo JSON/CSV gratis.",
    navOverview: "Resumen",
    badges: ["Beta TestFlight", "100 % Gratis · Sin Cuenta", "iOS 15.1+ y Android 10+"],
    h1: "Empieza a estudiar en 3 segundos. Llena cada bloque de 10 min.",
    lead: "StudyBlock es un temporizador de estudio 100 % gratis y sin cuenta para iOS y Android. Abre la app, elige una materia y pulsa Iniciar: cada sesión pinta automáticamente tu cuadrícula de 24h × 10 minutos (144 bloques), suma libros a tu Estantería y guarda respaldo JSON/CSV local.",
    cta1: "Estado TestFlight y Lanzamiento",
    cta2: "Leer Privacidad",
    sheetTitle: "Horario de 10 Min de Hoy",
    legend: ["Mate 1h 30m", "Inglés 40m", "Ciencia 50m", "Enfoque 30m", "Repaso 30m"],
    featH2: "Creado para estudiar sin interrupciones",
    featSub: "Elimina toda fricción antes, durante y después de tu sesión de enfoque.",
    feats: [
      ["Inicio en 3 Segundos Sin Cuenta", "Sin registro ni encuestas. Crea materias ilimitadas en 8 colores de resaltador y alterna entre Cronómetro y Pomodoro (25/50/personalizado) en un toque."],
      ["Horario Automático de 10 Minutos", "Cada bloque completado colorea tu cuadrícula de 24h × 10 min por materia. Las sesiones tras medianoche se dividen limpiamente entre ambos días."],
      ["Estantería de Estudio y Tarjetas 9:16", "Cada bloque de 15+ min añade un libro de tu materia a la estantería (15m, 30m, 50m+) y exporta tarjetas verticales 9:16 en 6 temas editoriales."],
      ["Temporizador Sin Pérdidas y Respaldo Local", "Seguimiento por marca de tiempo preciso incluso con pantalla bloqueada, más copia de seguridad JSON y exportación CSV 100 % gratis."],
    ],
    shelfH3: "Tu Estantería crece libro a libro",
    shelfSub: "Las sesiones más largas añaden volúmenes más gruesos en el color de cada materia.",
    honestH2: "100 % Gratis y Cero Anuncios al Medir",
    honestBody: "Sin muros ni anuncios durante el temporizador: StudyBlock v1.0.0 es 100 % gratis ($0). La pantalla activa jamás muestra banners ni ventanas emergentes; financiado con Google AdMob clasificación G y recompensas opcionales.",
    footerTag: "Temporizador Sin Cuenta · Horario de 10 Min · 100 % SQLite Local.",
  },
  de: {
    appName: "StudyBlock: Gratis Lerntimer",
    title: "StudyBlock — Gratis Lerntimer & 10-Minuten-Stundenplan",
    desc: "In 3 Sekunden ohne Konto loslernen. Automatischer 10-Min-Fachplan, Bücherregal-Fortschritt & kostenloses lokales JSON/CSV-Backup.",
    navOverview: "Überblick",
    badges: ["TestFlight Beta", "100 % Gratis · Kein Konto", "iOS 15.1+ & Android 10+"],
    h1: "In 3 Sekunden lernen. Jeden 10-Minuten-Block füllen.",
    lead: "StudyBlock ist ein 100 % kostenloser Lerntimer ohne Konto für iOS und Android. App öffnen, Fach wählen, Start tippen – abgeschlossene Blöcke füllen automatisch dein 24h × 10-Minuten-Raster (144 Blöcke), lassen dein Bücherregal wachsen und sichern alles lokal.",
    cta1: "TestFlight- & Start-Status",
    cta2: "Datenschutz lesen",
    sheetTitle: "Heutiger 10-Min-Plan",
    legend: ["Mathe 1h 30m", "Englisch 40m", "Physik 50m", "Fokus 30m", "Wdh. 30m"],
    featH2: "Gebaut für ungestörtes tiefes Lernen",
    featSub: "Kein Kontozwang, keine ablenkende Werbung beim Lernen und kein Datenverlust.",
    feats: [
      ["3-Sekunden-Start Ohne Konto", "Kein Login, keine Umfragen. Erstelle unbegrenzt Fächer in 8 Textmarker-Farben und wechsle mit 1 Tipp zwischen Stoppuhr und Pomodoro (25/50/frei)."],
      ["Automatischer 10-Minuten-Fachplan", "Jede Sitzung färbt dein 24h × 10-Min-Raster automatisch ein. Mitternachts-Sitzungen werden sauber getrennt und per 1 Tipp korrigierbar."],
      ["Bücherregal & 9:16-Lernkarten", "Jeder 15+-Min-Fokusblock stellt ein gebundenes Buch in Fachfarbe ins Regal (15m, 30m, 50m+) plus 9:16-Karten in 6 Designs."],
      ["Verlustfreier Hintergrund-Timer & Backup", "Zeitstempel-genaues Messen bei gesperrtem Bildschirm sowie kostenloser lokaler JSON-Backup- & CSV-Export jederzeit."],
    ],
    shelfH3: "Dein Bücherregal wächst Band für Band",
    shelfSub: "Längere Lerneinheiten verdienen dickere Buchrücken in der jeweiligen Fachfarbe.",
    honestH2: "100 % Gratis & Null Werbung beim Timer",
    honestBody: "Keine Paywalls · Null Timer-Werbung: StudyBlock v1.0.0 ist 100 % kostenlos ($0). Während der aktiven Sitzung erscheinen weder Banner noch Pop-ups; unterstützt durch G-bewertetes Google AdMob und freiwillige Clips.",
    footerTag: "Kontofreier Lerntimer · 10-Min-Plan · 100 % Lokales SQLite.",
  },
  "zh-hant": {
    appName: "StudyBlock — 免費專注讀書計時器",
    title: "StudyBlock — 免帳號 3 秒免費讀書計時器與 10 分鐘時間表",
    desc: "免註冊 3 秒開讀！自動填色 10 分鐘科目時間表、讀書書架累積、9:16 打卡分享卡與免費本機 JSON/CSV 備份，100% 免費。",
    navOverview: "總覽",
    badges: ["TestFlight 測試", "100% 免費 · 免帳號", "iOS 15.1+ 與 Android 10+"],
    h1: "免登入 3 秒開讀。填滿每一個 10 分鐘專注方塊。",
    lead: "StudyBlock 是專為考生與深度學習者打造的 100% 免費免帳號讀書計時器。打開即選科開計，計時畫面零廣告，每次完成自動填滿 24 小時 × 10 分鐘（144 格）螢光筆時間表並累積專屬讀書書架。",
    cta1: "TestFlight 與上架狀態",
    cta2: "閱讀隱私權政策",
    sheetTitle: "今日 10 分鐘科目時間表",
    legend: ["數學 1h 30m", "英文 40m", "自然 50m", "深度專注 30m", "複習 30m"],
    featH2: "為不被打斷的深度學習而生",
    featSub: "從開啟計時到複盤匯出，移除一切多餘阻力。",
    feats: [
      ["免帳號 3 秒立即開始", "免註冊、免驗證信與問卷。自由建立無上限科目與 8 色螢光筆標籤，一鍵切換正計時碼表或番茄鐘（25/50/自訂）。"],
      ["自動填色 10 分鐘科目時間表", "每次結束自動將 24 小時 × 10 分鐘（144 格）格線塗上科目色。跨午夜讀書自動拆分兩日，並支援一鍵微調紀錄。"],
      ["讀書書架與 9:16 分享卡", "每完成 15 分鐘以上專注即在書架上架一本科目精裝書（15m、30m、50m+），並可匯出 6 款風格 9:16 讀書打卡卡。"],
      ["鎖屏零誤差計時與免費本機備份", "以絕對時間戳精準計算，鎖定螢幕或關閉 App 都不漏算一秒，並提供完全免費的本機 JSON 備份還原與 CSV 匯出。"],
    ],
    shelfH3: "你的讀書書架隨專注時數一本本成長",
    shelfSub: "越長的專注時段會收穫越厚實的精裝書背，全程無需註冊帳號。",
    honestH2: "100% 免費・計時畫面零廣告承諾",
    honestBody: "零付費牆・專注中零廣告：StudyBlock v1.0.0 完全免費（$0）。計時進行畫面絕不顯示橫幅或彈窗廣告，前 3 次專注無插頁，僅以全齡安全（G 級）Google AdMob 透明維運。",
    footerTag: "免帳號讀書計時器 · 10 分鐘時間表 · 100% 本機 SQLite。",
  },
};

export function renderStudyBlock(langKey) {
  const d = SB_DATA[langKey];
  const U = UI_COMMON[langKey];
  const l = LANG_MAP[langKey];
  const canon = fullUrl("studyblock", langKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/assets/icons/studyblock.png`, width: 512, height: 512 },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "whchoi000@gmail.com", availableLanguage: ALL_IN_LANGUAGE },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/studyblock/#app`,
        name: d.appName,
        applicationCategory: "EducationApplication",
        operatingSystem: "iOS 15.1+, Android 10+",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        image: `${SITE_ORIGIN}/assets/icons/studyblock.png`,
        description: d.desc,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/PreOrder" },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
    ],
  };

  const swatches = ["#2563EB", "#DC5B42", "#0F766E", "#7C3AED", "#CA8A04"];

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(d.title)}</title>
  <meta name="description" content="${escHtml(d.desc)}" />
  <meta name="theme-color" content="#FAF7F0" />
  <link rel="canonical" href="${canon}" />
${renderHreflangTags("studyblock")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/studyblock-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/studyblock-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(d.title)}" />
  <meta property="og:description" content="${escHtml(d.desc)}" />
  <meta property="og:url" content="${canon}" />
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/studyblock.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(d.title)}" />
  <meta name="twitter:description" content="${escHtml(d.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/studyblock.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/studyblock/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${pagePath("studyblock", langKey)}">
        <img class="brand__icon" src="/assets/icons/studyblock-192.png" alt="StudyBlock icon" width="192" height="192" />
        <span>StudyBlock</span>
      </a>
      <nav class="nav-links" aria-label="StudyBlock navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${pagePath("studyblock", langKey)}" aria-current="page">${escHtml(d.navOverview)}</a>
        <a href="${privacyPath("studyblock", langKey)}">${escHtml(U.privacy)}</a>
        <a href="${supportPath("studyblock", langKey)}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container hero__grid">
        <div>
          <div class="status-row">
            <span class="badge badge--brand">${escHtml(d.badges[0])}</span>
            <span class="badge badge--brass">${escHtml(d.badges[1])}</span>
            <span class="badge">${escHtml(d.badges[2])}</span>
          </div>
          <h1>${escHtml(d.h1)}</h1>
          <p class="lead">${escHtml(d.lead)}</p>
          <div class="btn-group">
            <a class="btn btn--primary" href="${supportPath("studyblock", langKey)}#launch">${escHtml(d.cta1)}</a>
            <a class="btn btn--secondary" href="${privacyPath("studyblock", langKey)}">${escHtml(d.cta2)}</a>
          </div>
        </div>

        <aside class="planner-sheet" aria-label="${escHtml(d.sheetTitle)}">
          <div class="planner-sheet__head">
            <span class="planner-sheet__title">${escHtml(d.sheetTitle)}</span>
            <span class="planner-sheet__total tabular">03:40:00</span>
          </div>
          <div class="timetable" role="img" aria-label="10-minute timetable grid">
            <span class="tt-hr tabular">09</span>
            <span class="tt-cell tt-c1"></span><span class="tt-cell tt-c1"></span><span class="tt-cell tt-c1"></span><span class="tt-cell tt-c1"></span><span class="tt-cell tt-c1"></span><span class="tt-cell"></span>
            <span class="tt-hr tabular">10</span>
            <span class="tt-cell tt-c2"></span><span class="tt-cell tt-c2"></span><span class="tt-cell tt-c2"></span><span class="tt-cell tt-c2"></span><span class="tt-cell"></span><span class="tt-cell"></span>
            <span class="tt-hr tabular">11</span>
            <span class="tt-cell"></span><span class="tt-cell tt-c3"></span><span class="tt-cell tt-c3"></span><span class="tt-cell tt-c3"></span><span class="tt-cell tt-c3"></span><span class="tt-cell tt-c3"></span>
            <span class="tt-hr tabular">14</span>
            <span class="tt-cell tt-c4"></span><span class="tt-cell tt-c4"></span><span class="tt-cell tt-c4"></span><span class="tt-cell"></span><span class="tt-cell tt-c1"></span><span class="tt-cell tt-c1"></span>
            <span class="tt-hr tabular">15</span>
            <span class="tt-cell tt-c1"></span><span class="tt-cell tt-c1"></span><span class="tt-cell"></span><span class="tt-cell tt-c5"></span><span class="tt-cell tt-c5"></span><span class="tt-cell tt-c5"></span>
          </div>
          <div class="planner-legend">
${d.legend.map((txt, i) => `            <span><i class="swatch" style="background:${swatches[i]}"></i>${escHtml(txt)}</span>`).join("\n")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section" aria-labelledby="core-features">
      <div class="container">
        <h2 id="core-features">${escHtml(d.featH2)}</h2>
        <p class="lead">${escHtml(d.featSub)}</p>
        <div class="feature-ledger">
${d.feats.map(([ft, fb]) => `          <div class="feature-row"><h3>${escHtml(ft)}</h3><p>${escHtml(fb)}</p></div>`).join("\n")}
        </div>

        <div class="shelf-card" aria-label="${escHtml(d.shelfH3)}">
          <h3>${escHtml(d.shelfH3)}</h3>
          <p class="lead" style="margin-bottom:14px;">${escHtml(d.shelfSub)}</p>
          <div class="shelf-books" aria-hidden="true">
            <div class="book" style="width:28px;height:82px;background:#2563EB;"></div>
            <div class="book" style="width:20px;height:68px;background:#DC5B42;"></div>
            <div class="book" style="width:28px;height:80px;background:#0F766E;"></div>
            <div class="book" style="width:14px;height:58px;background:#7C3AED;"></div>
            <div class="book" style="width:20px;height:70px;background:#CA8A04;"></div>
            <div class="book" style="width:28px;height:82px;background:#BE185D;"></div>
            <div class="book" style="width:20px;height:68px;background:#475569;"></div>
            <div class="book" style="width:14px;height:58px;background:#4D7C0F;"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="honest-promise">
      <div class="container container--prose">
        <h2 id="honest-promise">${escHtml(d.honestH2)}</h2>
        <div class="callout callout--brand">${escHtml(d.honestBody)}</div>
        <div class="btn-group">
          <a class="btn btn--secondary" href="${privacyPath("studyblock", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a class="btn btn--secondary" href="${supportPath("studyblock", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">StudyBlock by DevLuce</div>
          <p style="margin:6px 0 0;">${escHtml(d.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privacyPath("studyblock", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("studyblock", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
${renderFooterLangBar("studyblock", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

/* ============================================================
 * 5. PIPRELIC
 * ============================================================ */
const PR_DATA = {
  en: {
    appName: "PipRelic: Dice Roguelike",
    title: "PipRelic — Offline Roguelike Dice Synergy Builder",
    desc: "Roll 5 dice, nudge pips by +/-1, and chain 28 relics into huge Points x Mult combos. 100% free offline dice roguelike with zero mid-turn ads.",
    navOverview: "Overview",
    badges: ["TestFlight Beta", "100% Free · Offline", "6 Languages · 0 Mid-Turn Ads"],
    h1: "Roll 5 dice. Nudge pips. Chain 28 relics.",
    lead: "PipRelic is a 100% free, offline roguelike dice synergy builder crafted by DevLuce for crisp 3-to-5-minute one-handed runs on iOS and Android. Bend the odds with Fair-RNG anti-repeat rerolls, ±1 Pip Nudges, Round 4 Face Forging, and a reorderable 5-relic tray igniting every 0.12s in a Points × Mult cascade.",
    cta1: "TestFlight & Launch Status",
    cta2: "Read Privacy Policy",
    featH2: "Strategy over luck in every 8-round run",
    feats: [
      ["Fair-RNG & ±1 Pip Nudge", "Unlocked dice never reroll into the exact same face back-to-back. Spend 2 Pip Nudges per round to shift any die by −1 or +1 and lock in 5-Runs, Full Sets, Quads, or Pentas."],
      ["28 Synergy Relics & 0.12s Chain Ignition", "Draft Common, Rare, and Mythic relics with instant math badges and reorder all 5 slots to multiply triggers. Watch dice and relics ignite left-to-right every 0.12s with haptic escalation (1×/2× speed & Reduced Motion)."],
      ["Round 4 Face Forge & 6 Boss Modifiers", "Imprint a die with Amber (+25 PTS), Echo (double trigger), or Prism (±1 flexible matching), then outsmart 6 boss twists at Rounds 4 and 8 before pushing into Endless Mode (R9+)."],
      ["Daily Seed, 9:16 Build Ticket & Auto-Resume", "Play the same deterministic Daily Seed shared globally with zero account, export a 1080×1920 Build Ticket PNG of your 5-relic combo, and resume mid-run anytime via local SQLite and free JSON backup."],
    ],
    honestH2: "Family-Safe Board Game Design · Zero Mid-Turn Ads",
    honestBody: "100% Free · General Audience (G): PipRelic is an arcade tabletop score builder with zero paywalls, zero energy bars, and zero ads on the active dice board. Supported strictly by G-rated Google AdMob with a 2-run honeymoon and optional rewarded shop rerolls, last-chance hand, or 24h tactile dice skins.",
    footerTag: "Offline Roguelike Dice Synergy Builder · 6 Languages · 100% Free.",
  },
  ko: {
    appName: "PipRelic — 주사위 로그라이크",
    title: "PipRelic — 오프라인 로그라이크 주사위 시너지 빌더",
    desc: "5주사위 굴림과 ±1 눈금 조작, 28종 유물 0.12초 연쇄 점화로 거대한 콤보를 폭발시키세요! 8라운드·데일리 시드·빌드 티켓, 오프라인 100% 무료.",
    navOverview: "개요",
    badges: ["TestFlight 베타", "100% 무료 · 오프라인", "6개 언어 · 턴 중 광고 0"],
    h1: "5주사위 굴림. ±1 눈금 조작. 28종 유물 연쇄 폭발.",
    lead: "PipRelic은 한 손으로 3~5분 만에 즐기는 100% 무료 오프라인 주사위 로그라이크 시너지 빌더입니다. Fair-RNG 안티-억까 리롤, ±1 눈금 조작, 4라운드 주사위 각인, 5유물 순서 재배치로 0.12초 Points × Mult 연쇄 폭발을 직접 설계하세요.",
    cta1: "TestFlight & 출시 안내",
    cta2: "개인정보처리방침 보기",
    featH2: "운빨이 아닌 손끝 전략으로 돌파하는 8라운드",
    feats: [
      ["Fair-RNG & ±1 눈금 조작 (Nudge)", "고정하지 않은 주사위는 직전 눈금이 연속 중복되지 않습니다. 라운드당 2회 눈금을 −1/+1 조정해 5연속 런, 풀 세트, 포 오브 카인드, 펜타를 완성하세요."],
      ["28종 시너지 유물 & 0.12초 연쇄 점화", "Common·Rare·Mythic 28종 유물의 수학 배지를 조합하고 5슬롯 발동 순서를 재배치하세요. 좌→우 0.12초 간격 점화와 햅틱(1×/2× 배속 · 동작 줄이기)을 지원합니다."],
      ["4라운드 주사위 각인 & 6종 보스 변칙", "주사위 1개에 앰버(+25점)·에코(2회 점화)·프리즘(±1 유연 매칭)을 각인하고 4·8라운드 보스 변칙을 돌파해 엔들리스(R9+)에 도전하세요."],
      ["데일리 시드 · 9:16 빌드 티켓 · 자동 복구", "매일 전 세계 공통 데일리 시드에 참여하고 1080×1920 빌드 티켓 PNG를 공유하며, 로컬 SQLite 자동 저장과 무료 JSON 백업으로 기록을 안전하게 지키세요."],
    ],
    honestH2: "전체 이용가 보드게임 설계 · 턴 중 광고 0건",
    honestBody: "100% 무료 · 전체 이용가(G등급): PipRelic은 에너지 제한·페이월·플레이 보드 광고가 전혀 없는 오프라인 전략 게임입니다. 첫 2런 무광고 허니문과 G등급 Google AdMob, 자발적 보상형 상점 리롤/기사회생/24h 스킨으로 운영됩니다.",
    footerTag: "오프라인 주사위 로그라이크 시너지 빌더 · 6개 언어 · 100% 무료.",
  },
  ja: {
    appName: "PipRelic — サイコロローグライク",
    title: "PipRelic — オフライン・サイコロローグライク遺物戦略",
    desc: "5個のサイコロと±1出目操作、28種遺物の0.12秒連鎖コンボ！8ラウンド制・デイリーシード・9:16ビルドカード対応、完全無料オフライン。",
    navOverview: "概要",
    badges: ["TestFlight ベータ", "100% 無料・オフライン", "6言語・プレイ中広告ゼロ"],
    h1: "5個のサイコロ。±1出目操作。28種の遺物連鎖。",
    lead: "PipRelicは片手3〜5分で遊べる完全無料オフライン・サイコロローグライク戦略ゲームです。連続同目を防ぐFair-RNG、±1出目操作、ラウンド4面強化、5遺物の並び替えで0.12秒ごとにPoints × Multが連鎖爆発します。",
    cta1: "TestFlight・公開案内",
    cta2: "プライバシーポリシー",
    featH2: "運任せじゃない、戦略で制する8ラウンド",
    feats: [
      ["Fair-RNG ＆ ±1出目操作（Nudge）", "ロックしていないサイコロは直前と同じ目が連続出現しません。毎ラウンド2回の±1調整で5連ラン・フルセット・クワッド・ペンタを狙い撃ち。"],
      ["28種の遺物＆0.12秒連鎖点火", "Common・Rare・Mythic 28種の遺物を数式バッジで直感的に構築し、5枠の発動順を自由に入れ替え。1×/2×速度と視覚効果軽減に対応。"],
      ["ラウンド4面強化＆6種ボス変則", "アンバー（+25点）・エコー（2回発動）・プリズム（±1柔軟判定）を刻印し、R4・R8ボスを突破してエンドレス（R9+）へ挑めます。"],
      ["デイリーシード・9:16カード・自動再開", "毎日共通のデイリーシードで腕試しし、9:16 Build Ticket PNGを共有。ローカルSQLite自動保存と無料JSONバックアップ完備。"],
    ],
    honestH2: "全年齢向けボードゲーム設計・プレイ中広告ゼロ",
    honestBody: "100%無料・全年齢（G指定）：ペイウォールもスタミナ制限もプレイ盤面の広告もゼロ。初回2ラン広告なし・G指定Google AdMobおよび任意のショップ再抽選・復活・24hテーマのみで運営します。",
    footerTag: "オフライン・サイコロローグライク · 6言語対応 · 100%無料。",
  },
  es: {
    appName: "PipRelic: Dados Roguelike",
    title: "PipRelic — Dados Roguelike Offline y 28 Reliquias",
    desc: "Lanza 5 dados, ajusta caras +/-1 y encadena 28 reliquias en combos Puntos x Mult. 100 % gratis offline y sin anuncios en turno.",
    navOverview: "Resumen",
    badges: ["Beta TestFlight", "100 % Gratis · Offline", "6 Idiomas · 0 Ads en Turno"],
    h1: "Lanza 5 dados. Ajusta ±1. Encadena 28 reliquias.",
    lead: "PipRelic es un roguelike de dados 100 % gratis y sin WiFi para partidas rápidas de 3 a 5 minutos con una mano. Domina el tablero con Fair-RNG, ajustes ±1, Forja de Caras en Ronda 4 y 5 reliquias que explotan cada 0,12 s.",
    cta1: "Estado TestFlight y Lanzamiento",
    cta2: "Leer Privacidad",
    featH2: "Estrategia real en cada partida de 8 rondas",
    feats: [
      ["Fair-RNG y Ajuste ±1 (Nudge)", "Los dados libres nunca repiten el mismo número seguido. Usa 2 ajustes ±1 por ronda para completar Escaleras de 5, Full Sets, Cuartetos o Pentas."],
      ["28 Reliquias y Reacción en Cadena de 0,12 s", "Combina 28 reliquias con etiquetas matemáticas claras y reordena los 5 espacios para multiplicar activaciones (velocidad 1×/2× y Movimiento Reducido)."],
      ["Forja en Ronda 4 y 6 Modificadores de Jefe", "Graba un dado con Ámbar (+25 PTS), Eco (doble disparo) o Prisma (±1 flexible) y supera 6 jefes antes de entrar al Modo Infinito (R9+)."],
      ["Semilla Diaria, Tarjeta 9:16 y Autoguardado", "Compite en la misma Semilla Diaria global sin cuenta, exporta tu Build Ticket 9:16 PNG y guarda todo en SQLite local con respaldo JSON gratis."],
    ],
    honestH2: "Juego de Mesa Familiar · Cero Anuncios en Turno",
    honestBody: "100 % gratis · Clasificación G: Sin muros de pago, sin barras de energía y sin anuncios sobre el tablero. Dos partidas iniciales libres de cortes, Google AdMob familiar y recompensas opcionales.",
    footerTag: "Dados Roguelike Offline · 6 Idiomas · 100 % Gratis.",
  },
  de: {
    appName: "PipRelic: Würfel-Roguelike",
    title: "PipRelic — Offline Würfel-Roguelike & 28 Relikte",
    desc: "Wirf 5 Würfel, drehe Augen um +/-1 und zünde 28 Relikte in 0,12s-Kettenkombos. 100 % kostenlos, offline und ohne Werbung im Zug.",
    navOverview: "Überblick",
    badges: ["TestFlight Beta", "100 % Gratis · Offline", "6 Sprachen · 0 Zug-Werbung"],
    h1: "5 Würfel werfen. ±1 drehen. 28 Relikte zünden.",
    lead: "PipRelic ist ein 100 % kostenloses Einhand-Würfel-Roguelike für knackige 3-bis-5-Minuten-Läufe ohne WLAN. Steuere die Chancen mit Fair-RNG, ±1-Nudges, Runde-4-Schmiede und 5 frei sortierbaren Relikten im 0,12s-Kettentakt.",
    cta1: "TestFlight- & Start-Status",
    cta2: "Datenschutz lesen",
    featH2: "Echte Taktik in jedem 8-Runden-Lauf",
    feats: [
      ["Fair-RNG & ±1-Augen-Taktik (Nudge)", "Freie Würfel zeigen beim Neuwurf nie zweimal dieselbe Zahl in Folge. Mit 2 Nudges pro Runde formst du 5er-Reihen, Full Sets, Vierlinge oder Pentas."],
      ["28 Synergie-Relikte & 0,12s-Kettenzündung", "Kombiniere 28 Relikte mit klaren Mathe-Badges und sortiere alle 5 Plätze frei um – inklusive 1×/2×-Tempo und Reduzierter Bewegung."],
      ["Runde-4-Würfelschmiede & 6 Boss-Effekte", "Präge Bernstein (+25 Pkt), Echo (doppelte Auslösung) oder Prisma (±1 flexibel) ein und meistere 6 Bosse bis zum Endlosmodus (R9+)."],
      ["Tages-Seed, 9:16-Build-Ticket & Auto-Fortsetzen", "Spiele weltweit denselben Tages-Seed ohne Konto, teile dein 9:16-Build-Ticket-PNG und sichere Stände per lokalem SQLite & kostenlosem JSON-Backup."],
    ],
    honestH2: "Familienfreundliches Brettspiel · Keine Zug-Werbung",
    honestBody: "100 % gratis · G-bewertet: Keine Paywalls, keine Energieleisten und null Werbung auf dem Spielbrett. Zwei werbefreie Startläufe, dezentes Google AdMob und rein freiwillige Belohnungs-Clips.",
    footerTag: "Offline Würfel-Roguelike · 6 Sprachen · 100 % Gratis.",
  },
  "zh-hant": {
    appName: "PipRelic — 骰子肉鴿策略",
    title: "PipRelic — 100% 免費離線骰子肉鴿遺物構築遊戲",
    desc: "擲 5 顆骰子、±1 點數微調與 28 種遺物 0.12 秒連鎖點燃！8 回合快節奏、每日種子與 9:16 構築卡，回合中零廣告 100% 免費。",
    navOverview: "總覽",
    badges: ["TestFlight 測試", "100% 免費 · 離線", "6 國語言 · 回合零廣告"],
    h1: "擲出 5 顆骰子。±1 微調。點燃 28 種遺物連鎖。",
    lead: "PipRelic 是專為單手 3–5 分鐘對局打造的 100% 免費離線骰子肉鴿策略遊戲。透過 Fair-RNG 防連重複、±1 點數微調、第 4 回合骰面鍛造與 5 格遺物順序編排，引爆 0.12 秒 Points × Mult 連鎖高分。",
    cta1: "TestFlight 與上架狀態",
    cta2: "閱讀隱私權政策",
    featH2: "8 回合皆靠真實策略決勝負",
    feats: [
      ["Fair-RNG 與 ±1 點數微調（Nudge）", "未鎖定骰子重骰不會連續重複相同點數。每回合 2 次 ±1 微調，關鍵時刻湊齊 5 連順、滿組、四條或五條。"],
      ["28 種遺物與 0.12 秒連鎖點燃", "蒐集普通・稀有・神話 28 種清晰數學徽章遺物，自由拖曳調整 5 格觸發順序（支援 1×/2× 倍速與減少動態）。"],
      ["第 4 回合骰面鍛造與 6 種首領規則", "替骰子刻印琥珀（+25 分）、回響（雙重觸發）或稜鏡（±1 彈性匹配），破解 6 種首領變則並前進無盡模式（R9+）。"],
      ["每日種子・9:16 構築卡・即時續玩", "挑戰全球同步每日種子、匯出 1080×1920 Build Ticket PNG，並透過本機 SQLite 與免費 JSON 備份完整保留進度。"],
    ],
    honestH2: "全齡桌遊設計・回合中零廣告",
    honestBody: "100% 免費・全齡安全（G 級）：零付費牆、零體力限制、遊玩盤面零廣告。前 2 局免插頁，僅由 G 級 Google AdMob 與自願性商店重刷／逆轉 +1 手／24 小時造型維持營運。",
    footerTag: "離線骰子肉鴿策略構築 · 6 國語言 · 100% 免費。",
  },
};

export function renderPipRelic(langKey) {
  const d = PR_DATA[langKey];
  const U = UI_COMMON[langKey];
  const l = LANG_MAP[langKey];
  const canon = fullUrl("piprelic", langKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/assets/icons/piprelic.png`, width: 512, height: 512 },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "whchoi000@gmail.com", availableLanguage: ALL_IN_LANGUAGE },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/piprelic/#app`,
        name: d.appName,
        applicationCategory: "GameApplication",
        applicationSubCategory: "Strategy Board Game",
        operatingSystem: "iOS 15.1+, Android 10+",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        image: `${SITE_ORIGIN}/assets/icons/piprelic.png`,
        description: d.desc,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/PreOrder" },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
    ],
  };

  const die6 = `<div class="die die--held"><svg width="34" height="34" viewBox="0 0 36 36"><circle cx="10" cy="10" r="3.2" fill="#D94A2B"/><circle cx="26" cy="10" r="3.2" fill="#D94A2B"/><circle cx="10" cy="18" r="3.2" fill="#D94A2B"/><circle cx="26" cy="18" r="3.2" fill="#D94A2B"/><circle cx="10" cy="26" r="3.2" fill="#D94A2B"/><circle cx="26" cy="26" r="3.2" fill="#D94A2B"/></svg></div>`;
  const die3 = `<div class="die"><svg width="34" height="34" viewBox="0 0 36 36"><circle cx="11" cy="11" r="3.2" fill="#1A2238"/><circle cx="18" cy="18" r="3.2" fill="#1A2238"/><circle cx="25" cy="25" r="3.2" fill="#1A2238"/></svg></div>`;

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(d.title)}</title>
  <meta name="description" content="${escHtml(d.desc)}" />
  <meta name="theme-color" content="#101526" />
  <link rel="canonical" href="${canon}" />
${renderHreflangTags("piprelic")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/piprelic-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/piprelic-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(d.title)}" />
  <meta property="og:description" content="${escHtml(d.desc)}" />
  <meta property="og:url" content="${canon}" />
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/piprelic.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(d.title)}" />
  <meta name="twitter:description" content="${escHtml(d.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/piprelic.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@600;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/piprelic/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${pagePath("piprelic", langKey)}">
        <img class="brand__icon" src="/assets/icons/piprelic-192.png" alt="PipRelic icon" width="192" height="192" />
        <span>PipRelic</span>
      </a>
      <nav class="nav-links" aria-label="PipRelic navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${pagePath("piprelic", langKey)}" aria-current="page">${escHtml(d.navOverview)}</a>
        <a href="${privacyPath("piprelic", langKey)}">${escHtml(U.privacy)}</a>
        <a href="${supportPath("piprelic", langKey)}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container hero__grid">
        <div>
          <div class="status-row">
            <span class="badge badge--points">${escHtml(d.badges[0])}</span>
            <span class="badge badge--mult">${escHtml(d.badges[1])}</span>
            <span class="badge">${escHtml(d.badges[2])}</span>
          </div>
          <h1>${escHtml(d.h1)}</h1>
          <p class="lead">${escHtml(d.lead)}</p>
          <div class="btn-group">
            <a class="btn btn--primary" href="${supportPath("piprelic", langKey)}#launch">${escHtml(d.cta1)}</a>
            <a class="btn btn--secondary" href="${privacyPath("piprelic", langKey)}">${escHtml(d.cta2)}</a>
          </div>
        </div>

        <aside class="tabletop-board" aria-label="PipRelic Points x Mult tabletop preview">
          <div class="relic-strip">
            <div class="relic-chip"><div class="relic-chip__math tabular">ODD +15P</div><div class="relic-chip__name">Odd Totem</div></div>
            <div class="relic-chip"><div class="relic-chip__math tabular">6 +2M</div><div class="relic-chip__name">Apex Seal</div></div>
            <div class="relic-chip"><div class="relic-chip__math tabular">LAST &times;2</div><div class="relic-chip__name">Final Spark</div></div>
            <div class="relic-chip"><div class="relic-chip__math tabular">5 DICE &times;2.5</div><div class="relic-chip__name">Full Sigil</div></div>
          </div>
          <div class="eqn-bar">
            <div class="eqn-box eqn-box--pts tabular">145 PTS</div>
            <span style="font-weight:800;color:#8B9AC0;">&times;</span>
            <div class="eqn-box eqn-box--mult tabular">&times; 16.0</div>
          </div>
          <div class="eqn-total tabular">= 2,320 FULL SET</div>
          <div class="dice-tray" role="img" aria-label="Five ivory tabletop dice">
            ${die6}${die6}${die6}${die3}${die3}
          </div>
        </aside>
      </div>
    </section>

    <section class="section" aria-labelledby="piprelic-features">
      <div class="container">
        <h2 id="piprelic-features">${escHtml(d.featH2)}</h2>
        <div class="feature-ledger">
${d.feats.map(([ft, fb]) => `          <div class="feature-row"><h3>${escHtml(ft)}</h3><p>${escHtml(fb)}</p></div>`).join("\n")}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="piprelic-honest">
      <div class="container container--prose">
        <h2 id="piprelic-honest">${escHtml(d.honestH2)}</h2>
        <div class="callout callout--mult">${escHtml(d.honestBody)}</div>
        <div class="btn-group">
          <a class="btn btn--secondary" href="${privacyPath("piprelic", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a class="btn btn--secondary" href="${supportPath("piprelic", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">PipRelic by DevLuce</div>
          <p style="margin:6px 0 0;">${escHtml(d.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privacyPath("piprelic", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("piprelic", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
${renderFooterLangBar("piprelic", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

/* ============================================================
 * 6. RICOFLUX
 * ============================================================ */
const RF_DATA = {
  en: {
    appName: "RicoFlux: Brick Roguelike",
    title: "RicoFlux — Angle Bounce Brick Roguelike Arcade",
    desc: "Start with 12 balls, aim a 2-bounce trajectory line, and chain 24 barrage perks across 20 waves. RicoFlux is 100% free, offline, with 0 hearts.",
    navOverview: "Overview",
    badges: ["TestFlight Beta", "100% Free · 0 Hearts", "60fps Offline · 6 Languages"],
    h1: "Aim once. Chain 50+ balls. Shatter every wave.",
    lead: "RicoFlux is a 100% free, offline one-handed physics brick-breaking roguelike crafted by DevLuce for iOS and Android. Launch Wave 1 with 12 kinetic balls on a Kinetic Ceramic Court, line up precision 2-bounce shots, and stack 24 barrage perks across Split, Pierce, Blast, and Support—with zero hearts and zero play-board ads.",
    cta1: "TestFlight & Launch Status",
    cta2: "Read Privacy Policy",
    roles: ["Split", "Pierce", "Blast", "Support"],
    featH2: "Zero slow starts, zero horizontal stalls",
    feats: [
      ["12-Ball Start & Precision 2-Bounce Aim Line", "Drag anywhere with one hand to preview your exact first impact and reflected second bounce before firing. Launch 12 balls from Wave 1 and scale up to 60 active balls plus split fragments."],
      ["24 Barrage Perks Across 4 Roles (Lv.1 → Lv.3)", "Draft 1 of 3 full-width perk cards after every wave across Split, Pierce, Blast, and Support builds, shattering Ceramic Bricks, +Ball Rings, 45° Prism Bumpers, 3×3 Blast Crates, and Shield Bosses."],
      ["4-Layer Anti-Stuck 60fps Physics", "Sub-step deterministic physics eliminate tunneling and waiting: minimum ±8° launch clamping, automatic downward deflection after 4 horizontal bounces, automatic 2×/3× speed-up, and one-tap Fast-Recall."],
      ["20 Waves, Endless, Daily Seed & 9:16 Combo Cards", "Clear Wave 20 to unlock Endless Mode (W21+), test your craft on the global Daily Seed with a YOU vs PAR bar, export 9:16 Combo Run Cards, and keep instant SQLite auto-save and free JSON backup."],
    ],
    honestH2: "Zero Energy Hearts · Zero Play-Board Ads",
    honestBody: "100% Free · Play-Board Ad Ban: RicoFlux never places banner or pop-up ads on the play board where your aiming thumb rests. Supported solely by G-rated Google AdMob on non-play screens with voluntary rewarded options (bottom-2-row blast rescue once per run, perk reroll, or 24h court trail themes).",
    footerTag: "Offline Angle-Bounce Brick Roguelike · 60fps Physics · Zero Hearts.",
  },
  ko: {
    appName: "RicoFlux — 벽돌깨기 로그라이크",
    title: "RicoFlux — 오프라인 각도 반사 벽돌깨기 로그라이크",
    desc: "첫 턴부터 12볼 시작! 2단 반사 조준선과 24종 탄막 스킬, 즉시 회수(Fast-Recall), 하트 제한 0 · 플레이 보드 광고 0 · 100% 무료 오프라인.",
    navOverview: "개요",
    badges: ["TestFlight 베타", "100% 무료 · 하트 0", "60fps 오프라인 · 6개 언어"],
    h1: "한 번의 각도 조준. 50볼 연쇄 폭발. 20웨이브 돌파.",
    lead: "RicoFlux는 세라믹 코트 위에서 한 손으로 즐기는 100% 무료 오프라인 각도 반사 벽돌깨기 로그라이크입니다. 첫 웨이브부터 12볼로 출발해 2단 반사 조준선으로 틈새를 노리고, 4역할 24종 탄막 스킬을 조합하세요.",
    cta1: "TestFlight & 출시 안내",
    cta2: "개인정보처리방침 보기",
    roles: ["분열 Split", "관통 Pierce", "폭발 Blast", "지원 Support"],
    featH2: "지루한 초반도, 답답한 수평 끼임도 제로",
    feats: [
      ["12볼 시작 & 정밀 2단 반사 조준선", "화면 어디든 한 손으로 드래그해 1차 충돌점과 2차 반사 궤적을 미리 보고 발사하세요. 12볼로 시작해 최대 60볼(+분열탄)까지 폭주합니다."],
      ["4역할 24종 탄막 시너지 (Lv.1 → Lv.3)", "매 웨이브 3택 카드로 분열·관통·폭발·지원 빌드를 강화하며 세라믹 벽돌, +Ball 링, 45° 프리즘 범퍼, 3×3 폭발 상자, 방패 보스를 파괴하세요."],
      ["4중 수평 끼임 방지 60fps 물리", "최소 ±8° 발사 클램핑, 벽 4회 연속 반사 시 자동 하향 편향, 4초 2× / 8초 3× 자동 가속, 0.18초 즉시 회수(Fast-Recall)로 기다림을 없앴습니다."],
      ["20웨이브 · 엔들리스 · 데일리 시드 · 9:16 카드", "20웨이브 클리어 후 엔들리스(W21+)와 YOU vs PAR 데일리 시드에 도전하고, 9:16 콤보 런 카드 공유와 로컬 SQLite 자동 저장·무료 JSON 백업을 누리세요."],
    ],
    honestH2: "하트 제한 0 · 플레이 보드 광고 0건",
    honestBody: "100% 무료 · 플레이 보드 무광고: RicoFlux는 조준하는 엄지 영역에 배너나 팝업 광고를 절대 띄우지 않습니다. 비플레이 화면의 G등급 Google AdMob과 자발적 보상형(하단 2줄 폭발 이어하기·스킬 재추첨·24h 트레일 테마)만으로 운영됩니다.",
    footerTag: "오프라인 각도 반사 벽돌깨기 로그라이크 · 60fps 물리 · 하트 제한 0.",
  },
  ja: {
    appName: "RicoFlux — ブロック崩しローグライク",
    title: "RicoFlux — 角度反射ブロック崩しローグライク 無料",
    desc: "最初から12球出撃！2段反射照準と24種弾幕スキル、即時回収、ハート制限ゼロ・プレイ画面広告ゼロの100%無料オフラインゲーム。",
    navOverview: "概要",
    badges: ["TestFlight ベータ", "100% 無料・ハート0", "60fps オフライン・6言語"],
    h1: "一撃の角度で50球連鎖爆発。全20ウェーブを砕け。",
    lead: "RicoFluxは洗練されたセラミックコート上で片手3〜6分遊べる完全無料オフライン角度反射ブロック崩しローグライクです。最初から12球発射、2段反射ライン、4役割24種の弾幕スキルを自在に構築。",
    cta1: "TestFlight・公開案内",
    cta2: "プライバシーポリシー",
    roles: ["分裂 Split", "貫通 Pierce", "爆発 Blast", "支援 Support"],
    featH2: "退屈な序盤も水平ループ待ちもゼロ",
    feats: [
      ["最初から12球スタート＆2段反射ライン", "片手ドラッグで1回目の衝突点と2段反射軌道をリアルタイム予測。最大60球＋分裂弾の大弾幕へ加速します。"],
      ["4役割・24種の弾幕スキル（Lv.1 → Lv.3）", "毎ウェーブ3択で分裂・貫通・爆発・支援を強化。+Ballリング、45°プリズム、3×3爆破箱、シールドボスを粉砕しましょう。"],
      ["4重アンチスタック60fps物理", "最小±8°クランプ、連続壁反射時の自動下向き補正、4秒2×・8秒3×自動加速、0.18秒ワントップ即時回収（Fast-Recall）を搭載。"],
      ["20ウェーブ・エンドレス・デイリー＆9:16カード", "W20突破後のエンドレス（W21+）やYOU vs PARデイリーシード、9:16 Combo Run Card出力、無料JSONバックアップに対応。"],
    ],
    honestH2: "ハート制限ゼロ・プレイ画面広告ゼロ",
    honestBody: "100%無料・盤面広告禁止：照準操作するプレイ盤面にバナーやポップアップは一切表示しません。全年齢向け（G指定）Google AdMobと任意のリワード機能のみで透明に運営します。",
    footerTag: "オフライン角度反射ブロック崩しローグライク · 60fps物理 · ハート0。",
  },
  es: {
    appName: "RicoFlux: Ladrillos Rogue",
    title: "RicoFlux — Rompe Ladrillos Roguelike Offline Gratis",
    desc: "Empieza con 12 bolas, guía de doble rebote y 24 mejoras en 20 oleadas. Fast-Recall, 3x auto y cero vidas—100 % gratis y sin WiFi.",
    navOverview: "Resumen",
    badges: ["Beta TestFlight", "100 % Gratis · 0 Vidas", "60fps Offline · 6 Idiomas"],
    h1: "Apunta una vez. Encadena 50+ bolas. Arrasa cada oleada.",
    lead: "RicoFlux es un roguelike arcade de romper ladrillos 100 % gratis y offline para una mano. Comienza la Oleada 1 con 12 bolas, apunta con guía de doble rebote y acumula 24 mejoras en 4 roles sin corazones ni anuncios en el tablero.",
    cta1: "Estado TestFlight y Lanzamiento",
    cta2: "Leer Privacidad",
    roles: ["Split", "Pierce", "Blast", "Support"],
    featH2: "Sin arranques lentos ni bucles horizontales",
    feats: [
      ["Inicio con 12 Bolas y Guía de Doble Rebote", "Arrastra con una mano para ver el primer impacto y el segundo rebote exacto. Escala de 12 hasta 60 bolas activas más fragmentos."],
      ["24 Mejoras Roguelike en 4 Roles (Nv.1 → Nv.3)", "Elige 1 de 3 tarjetas tras cada oleada entre División, Perforación, Explosión y Apoyo contra prismas 45°, cajas 3×3 y Jefes con Escudo."],
      ["Física 60fps Anti-Atasco en 4 Capas", "Ángulo mínimo ±8°, desvío automático tras 4 rebotes en pared, aceleración automática 2×/3× y Fast-Recall en 180 ms."],
      ["20 Oleadas, Infinito, Reto Diario y Tarjeta 9:16", "Supera la Oleada 20 para abrir el Modo Infinito (W21+), reta la Semilla Diaria YOU vs PAR y respalda localmente en JSON gratis."],
    ],
    honestH2: "Cero Vidas · Cero Anuncios en el Tablero",
    honestBody: "100 % gratis · Tablero limpio: RicoFlux nunca muestra banners ni anuncios emergentes en la zona de juego. Financiado únicamente con Google AdMob familiar (G) fuera del tablero y recompensas opcionales.",
    footerTag: "Rompe Ladrillos Roguelike Offline · Física 60fps · 0 Vidas.",
  },
  de: {
    appName: "RicoFlux: Brick Roguelike",
    title: "RicoFlux — Offline Winkel-Abprall Brick-Roguelike",
    desc: "Starte mit 12 Bällen, 2-fach-Abpralllinie & 24 Skills über 20 Wellen. Schnellrückruf, 3x-Tempo & null Herzen – 100 % gratis offline.",
    navOverview: "Überblick",
    badges: ["TestFlight Beta", "100 % Gratis · 0 Herzen", "60fps Offline · 6 Sprachen"],
    h1: "Einmal zielen. 50+ Bälle verketten. Jede Welle brechen.",
    lead: "RicoFlux ist ein 100 % kostenloses Einhand-Brick-Roguelike ohne WLAN. Starte Welle 1 direkt mit 12 Bällen auf dem Keramik-Spielfeld, ziele mit 2-fach-Abpralllinie und staple 24 Skills aus 4 Rollen – ohne Herzen und ohne Spielfeld-Werbung.",
    cta1: "TestFlight- & Start-Status",
    cta2: "Datenschutz lesen",
    roles: ["Split", "Pierce", "Blast", "Support"],
    featH2: "Kein zäher Start, keine Endlos-Schleifen",
    feats: [
      ["12-Ball-Start & Präzise 2-fach-Abpralllinie", "Ziehe einhändig überall, um Treffer 1 und den exakten 2. Abprall live zu sehen. Wachse von 12 auf bis zu 60 aktive Bälle plus Splitter."],
      ["24 Roguelike-Skills in 4 Rollen (St.1 → St.3)", "Wähle nach jeder Welle 1 von 3 Karten aus Split, Pierce, Blast und Support gegen 45°-Prismen, 3×3-Sprengkisten und Schild-Bosse."],
      ["4-fache Anti-Stuck-60fps-Physik", "Mindestwinkel ±8°, automatische Abwärtslenkung nach 4 Wandtreffern, Auto-2×/3×-Tempo und 180ms-Schnellrückruf (Fast-Recall)."],
      ["20 Wellen, Endlos, Tages-Seed & 9:16-Kombo-Karten", "Nach Welle 20 wartet der Endlosmodus (W21+), der globale Tages-Seed mit YOU-vs-PAR-Balken sowie 9:16-Karten und kostenloses JSON-Backup."],
    ],
    honestH2: "Null Energie-Herzen · Null Spielfeld-Werbung",
    honestBody: "100 % gratis · Sauberes Spielfeld: Auf dem Spielfeld erscheinen niemals Banner oder Pop-ups. Finanziert durch G-bewertetes Google AdMob abseits des Boards plus freiwillige Clips.",
    footerTag: "Offline Winkel-Abprall Brick-Roguelike · 60fps · Null Herzen.",
  },
  "zh-hant": {
    appName: "RicoFlux — 打磚塊肉鴿彈幕",
    title: "RicoFlux — 100% 免費離線角度反彈打磚塊肉鴿街機",
    desc: "開局即配 12 顆彈球！二段反彈瞄準、24 種彈幕技能、一鍵回收、零體力限制與遊玩畫面零廣告—100% 免費離線。",
    navOverview: "總覽",
    badges: ["TestFlight 測試", "100% 免費 · 零體力", "60fps 離線 · 6 國語言"],
    h1: "一次精準瞄準。引爆 50 球連鎖。炸穿 20 波關卡。",
    lead: "RicoFlux 是專為單手 3–6 分鐘快節奏打造的 100% 免費離線打磚塊肉鴿街機。第 1 波直接以 12 顆彈球出擊，透過二段反彈瞄準線切入縫隙，構築 4 大定位 24 種彈幕技能——零體力、遊玩畫面零廣告。",
    cta1: "TestFlight 與上架狀態",
    cta2: "閱讀隱私權政策",
    roles: ["分裂 Split", "貫穿 Pierce", "爆破 Blast", "支援 Support"],
    featH2: "告別慢熱開局與水平卡球等待",
    feats: [
      ["開局 12 球與二段反彈即時瞄準線", "單手隨處拖曳即可預覽第一撞擊點與第二段反彈軌跡，一路擴張至 60 顆彈球與分裂子彈。"],
      ["4 大定位 24 種彈幕技能（Lv.1 → Lv.3）", "每波結束 3 選 1 強化分裂、貫穿、爆破、支援流派，擊碎陶瓷磚、+Ball 光環、45° 稜鏡、3×3 爆破箱與護盾首領。"],
      ["4 重防卡頓 60fps 物理引擎", "最小 ±8° 發射角限制、連撞牆 4 次自動下偏、4 秒 2×／8 秒 3× 自動加速與 0.18 秒一鍵回收（Fast-Recall）。"],
      ["20 波關卡・無盡模式・每日種子與 9:16 戰報卡", "通關第 20 波解鎖無盡模式（W21+），挑戰 YOU vs PAR 每日種子、匯出 9:16 Combo Run Card 與免費本機 JSON 備份。"],
    ],
    honestH2: "零愛心體力牆・遊玩盤面零廣告",
    honestBody: "100% 免費・盤面零干擾：RicoFlux 絕不在瞄準盤面顯示橫幅或插頁廣告。僅由非遊玩頁的 G 級 Google AdMob 與自願性獎勵選項支持營運。",
    footerTag: "離線角度反彈打磚塊肉鴿 · 60fps 物理 · 零體力限制。",
  },
};

export function renderRicoFlux(langKey) {
  const d = RF_DATA[langKey];
  const U = UI_COMMON[langKey];
  const l = LANG_MAP[langKey];
  const canon = fullUrl("ricoflux", langKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/assets/icons/ricoflux.png`, width: 512, height: 512 },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "whchoi000@gmail.com", availableLanguage: ALL_IN_LANGUAGE },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/ricoflux/#app`,
        name: d.appName,
        applicationCategory: "GameApplication",
        applicationSubCategory: "Arcade",
        operatingSystem: "iOS 15.1+, Android 10+",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        image: `${SITE_ORIGIN}/assets/icons/ricoflux.png`,
        description: d.desc,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/PreOrder" },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
    ],
  };

  const roleStyles = [
    "background:rgba(192,132,252,0.18);color:#C084FC;",
    "background:rgba(56,189,248,0.18);color:#38BDF8;",
    "background:rgba(255,122,47,0.18);color:#FF7A2F;",
    "background:rgba(184,255,59,0.16);color:#B8FF3B;",
  ];

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(d.title)}</title>
  <meta name="description" content="${escHtml(d.desc)}" />
  <meta name="theme-color" content="#0B1614" />
  <link rel="canonical" href="${canon}" />
${renderHreflangTags("ricoflux")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/ricoflux-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/ricoflux-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(d.title)}" />
  <meta property="og:description" content="${escHtml(d.desc)}" />
  <meta property="og:url" content="${canon}" />
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/ricoflux.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(d.title)}" />
  <meta name="twitter:description" content="${escHtml(d.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/ricoflux.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/ricoflux/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>
  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${pagePath("ricoflux", langKey)}">
        <img class="brand__icon" src="/assets/icons/ricoflux-192.png" alt="RicoFlux icon" width="192" height="192" />
        <span>RicoFlux</span>
      </a>
      <nav class="nav-links" aria-label="RicoFlux navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${pagePath("ricoflux", langKey)}" aria-current="page">${escHtml(d.navOverview)}</a>
        <a href="${privacyPath("ricoflux", langKey)}">${escHtml(U.privacy)}</a>
        <a href="${supportPath("ricoflux", langKey)}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container hero__grid">
        <div>
          <div class="status-row">
            <span class="badge badge--volt">${escHtml(d.badges[0])}</span>
            <span class="badge badge--blast">${escHtml(d.badges[1])}</span>
            <span class="badge">${escHtml(d.badges[2])}</span>
          </div>
          <h1>${escHtml(d.h1)}</h1>
          <p class="lead">${escHtml(d.lead)}</p>
          <div class="btn-group">
            <a class="btn btn--primary" href="${supportPath("ricoflux", langKey)}#launch">${escHtml(d.cta1)}</a>
            <a class="btn btn--secondary" href="${privacyPath("ricoflux", langKey)}">${escHtml(d.cta2)}</a>
          </div>
        </div>

        <aside class="court-panel" aria-label="Kinetic Ceramic Court 2-bounce aim diagram">
          <div class="court-hud tabular">
            <span>WAVE 8 / 20 &middot; PAR 6</span>
            <strong>&times;38 COMBO</strong>
          </div>
          <div class="court-canvas">
            <svg viewBox="0 0 320 220" width="320" height="220" style="width:100%;height:auto;" role="img" aria-label="Kinetic Ceramic Court 2-bounce aim trajectory">
              <rect x="8" y="8" width="42" height="28" rx="6" fill="#FF7A2F"/><text x="29" y="27" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">24</text>
              <rect x="56" y="8" width="42" height="28" rx="6" fill="#E11D48"/><text x="77" y="27" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">48</text>
              <rect x="104" y="8" width="42" height="28" rx="6" fill="#FBBF24"/><text x="125" y="27" text-anchor="middle" fill="#291704" font-size="13" font-weight="800">16</text>
              <rect x="200" y="8" width="42" height="28" rx="6" fill="#2DD4BF"/><text x="221" y="27" text-anchor="middle" fill="#082F2A" font-size="13" font-weight="800">9</text>
              <rect x="248" y="8" width="64" height="28" rx="6" fill="#E11D48"/><rect x="252" y="10" width="56" height="4" rx="2" fill="#F8FAFC"/><text x="280" y="29" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">BOSS</text>
              <rect x="56" y="44" width="42" height="28" rx="6" fill="#FBBF24"/><text x="77" y="63" text-anchor="middle" fill="#291704" font-size="13" font-weight="800">14</text>
              <rect x="152" y="44" width="42" height="28" rx="6" fill="#FF7A2F"/><text x="173" y="63" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">3x3</text>
              <circle cx="224" cy="58" r="11" fill="none" stroke="#B8FF3B" stroke-width="2.5"/><text x="224" y="62" text-anchor="middle" fill="#B8FF3B" font-size="11" font-weight="800">+1</text>
              <polygon points="274,44 294,72 254,72" fill="#38BDF8" opacity="0.9"/>
              <polyline points="160,204 298,112 198,44" fill="none" stroke="#B8FF3B" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round"/>
              <circle cx="298" cy="112" r="5" fill="#B8FF3B"/>
              <circle cx="160" cy="204" r="7" fill="#B8FF3B"/>
              <text x="184" y="208" fill="#F2FBF7" font-size="12" font-weight="800">&times;24</text>
            </svg>
          </div>
          <div class="role-chips">
${d.roles.map((r, i) => `            <span class="role-chip" style="${roleStyles[i]}">${escHtml(r)}</span>`).join("\n")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section" aria-labelledby="ricoflux-features">
      <div class="container">
        <h2 id="ricoflux-features">${escHtml(d.featH2)}</h2>
        <div class="feature-ledger">
${d.feats.map(([ft, fb]) => `          <div class="feature-row"><h3>${escHtml(ft)}</h3><p>${escHtml(fb)}</p></div>`).join("\n")}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="ricoflux-honest">
      <div class="container container--prose">
        <h2 id="ricoflux-honest">${escHtml(d.honestH2)}</h2>
        <div class="callout callout--volt">${escHtml(d.honestBody)}</div>
        <div class="btn-group">
          <a class="btn btn--secondary" href="${privacyPath("ricoflux", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a class="btn btn--secondary" href="${supportPath("ricoflux", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">RicoFlux by DevLuce</div>
          <p style="margin:6px 0 0;">${escHtml(d.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privacyPath("ricoflux", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("ricoflux", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
${renderFooterLangBar("ricoflux", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}
