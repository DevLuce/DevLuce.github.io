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

const HUB_FILTER_UI = {
  en: {
    aria: "Filter apps by category",
    all: "All Apps (15)",
    tools: "Free Web Tools (9)",
    games: "Games (7)",
    utilities: "Utilities & Study (8)",
    count: "Showing {n} of 15 apps",
    heroCtaTools: "Explore 9 Free Web Tools",
    heroCtaApps: "Browse All 15 Apps",
  },
  ko: {
    aria: "카테고리별 앱 필터",
    all: "전체 앱 (15)",
    tools: "무료 웹 도구 (9)",
    games: "게임 (7)",
    utilities: "유틸리티·학습 (8)",
    count: "총 15개 중 {n}개 표시",
    heroCtaTools: "9종 무료 웹 도구 바로가기",
    heroCtaApps: "전체 15개 앱 보기",
  },
  ja: {
    aria: "カテゴリー別アプリ絞り込み",
    all: "すべて (15)",
    tools: "無料Webツール (9)",
    games: "ゲーム (7)",
    utilities: "ユーティリティ・学習 (8)",
    count: "全15アプリ中 {n}件表示",
    heroCtaTools: "9種の無料Webツールを試す",
    heroCtaApps: "全15アプリを見る",
  },
  es: {
    aria: "Filtrar apps por categoría",
    all: "Todas (15)",
    tools: "Herramientas Web (9)",
    games: "Juegos (7)",
    utilities: "Utilidades y Estudio (8)",
    count: "Mostrando {n} de 15 apps",
    heroCtaTools: "Probar 9 Herramientas Web",
    heroCtaApps: "Ver las 15 Apps",
  },
  de: {
    aria: "Apps nach Kategorie filtern",
    all: "Alle Apps (15)",
    tools: "Gratis Web-Tools (9)",
    games: "Spiele (7)",
    utilities: "Tools & Lernen (8)",
    count: "{n} von 15 Apps angezeigt",
    heroCtaTools: "9 Gratis Web-Tools testen",
    heroCtaApps: "Alle 15 Apps ansehen",
  },
  "zh-hant": {
    aria: "依分類篩選 App",
    all: "全部 App (15)",
    tools: "免費網頁工具 (9)",
    games: "遊戲 (7)",
    utilities: "工具與學習 (8)",
    count: "顯示 {n} / 15 款 App",
    heroCtaTools: "立即體驗 9 款免費工具",
    heroCtaApps: "瀏覽全部 15 款 App",
  },
};

const HUB_LOCALE = {
  en: {
    title: "DevLuce App Studio — 15 Free Privacy-First Apps & Tools",
    desc: "Explore all 15 privacy-first iOS & Android apps by DevLuce App Studio—plus 9 free web tools for NumDraft, AkeFuda, FoilClash & more.",
    ogDesc: "Honest, 100% free iOS and Android utilities, numerical aptitude trainer with finger scratchpad, fair-seed Hanafuda Koi-Koi card game, foil booster pack auto-battle RPG, ceramic bead color sort puzzle, blind ranking & 16-bracket party game, live retro filter camera, home & study tools, fitness logs, and offline games.",
    twDesc: "15 privacy-first iOS & Android apps plus 9 free interactive browser web tools.",
    navAria: "Primary navigation",
    navTools: "Free Web Tools",
    navApps: "All 15 Apps",
    navSupport: "Support",
    heroH1: "Honest mobile craft. 100% free forever.",
    heroLead: "DevLuce App Studio builds 15 fast, privacy-first iOS and Android apps—a Swiss drafting numerical aptitude trainer with 1-tap finger scratchpad, SHA-256 fair-seed Hanafuda Koi-Koi card game, foil booster pack & 2×3 squad auto-battle RPG, large-print ceramic bead sort puzzle, blind ranking & 16-bracket party game, live 60fps retro filter camera, utilities, home, study and gym trackers, and offline strategy games—all 100% free with local on-device persistence and zero forced sign-ups.",
    dossier: [
      ["15 Apps", "iOS 15.1+ & Android 10+"],
      ["$0", "100% Free Forever"],
      ["100%", "On-Device SQLite Data"],
      ["9 Tools", "Quant, Hanafuda, Packs & Sort"],
    ],
    catalogHead: "Studio Catalog · 15 Active Apps",
    toolsH2: "Try 9 Free Interactive Web Tools & Demos",
    toolsSub: "Run directly in your browser with zero login—powered by the exact same engines as our iOS and Android apps.",
    spotlights: {
      loadrack: {
        badge: "Interactive Web Calculator",
        title: "LoadRack — IWF Plate, Warm-Up Ramp & 1RM",
        desc: "Visualize per-side IWF 7-color bumper plates in kg or lb (20/15/10kg & 45/35/25lb bars), auto-calculate 3-to-4-step warm-up ramps, dial one-hand step keys, and compute Epley 1RM loads instantly.",
        cta: "Open Plate Calculator",
      },
      peakdeck: {
        badge: "Playable Today’s Fair Deal",
        title: "PeakDeck — Daily Portrait TriPeaks",
        desc: "Play today’s mathematically verified 100% solvable fair TriPeaks Solitaire seed right now—with 5-chain free Wild Cards, 3 free Undos, and 4-color suit accessibility.",
        cta: "Play Free Daily Demo",
      },
      neatloop: {
        badge: "Interactive Schedule Generator",
        title: "NeatLoop — Room Cleaning & NL1",
        desc: "Build a custom Studio, Couple, or Family room cleaning schedule in seconds and export a bit-identical offline NL1: code directly into the NeatLoop mobile app.",
        cta: "Open Schedule Generator",
      },
      retrohue: {
        badge: "1-Tap HTML5 Canvas Editor · 0 Uploads",
        title: "RetroHue — 10 Retro Filters & Light Leaks",
        desc: "Grade local photos directly in your browser with all 10 original RetroHue moods, live intensity slider, grain, warm or prism light leaks, and glowing ’98 quartz date stamps—zero uploads and zero watermarks.",
        cta: "Open 1-Tap Retro Editor",
      },
      blindslot: {
        badge: "Daily Blind 5 + 16-Bracket & S–D Tier PNG",
        title: "BlindSlot — Blind Ranking & 16-Bracket Tool",
        desc: "Play today’s deterministic Daily Blind 5 with 1-Swap Rescue, challenge friends via zero-server ?d= rebuttal links with Match % comparison, or run a 16-item knockout bracket and export a 9:16 S–D Tier List PNG.",
        cta: "Play Free Blind Ranking Tool",
      },
      glazesort: {
        badge: "30s Daily Warmup · 9:16 Porcelain Seal PNG",
        title: "GlazeSort — Ceramic Bead Color Sort Demo",
        desc: "Play today’s Morning Daily Warmup (5 kiln-glazed ceramic colors) synced via the exact same mulberry32 seed as the app—with embossed Okabe-Ito colorblind symbols, Safe Branch Rewind, and 9:16 Seal PNG export.",
        cta: "Play 30s Ceramic Sort Demo",
      },
      foilclash: {
        badge: "3-Pack Foil Opener · 2×3 Squad & 4v4 Battle",
        title: "FoilClash — 3-Pack Foil & Auto-Battle Demo",
        desc: "Swipe to rip 3 free foil booster packs (transparent 60/27/10/3% odds + Epic+ guarantee in demo), arrange your 2×3 faction synergy squad on a midnight velvet mat, watch a 4v4 mini battle, and export a 9:16 Prismatic PNG.",
        cta: "Rip 3 Free Foil Packs",
      },
      akefuda: {
        badge: "1-Round Koi-Koi · SHA-256 Fair Seed Proof",
        title: "AkeFuda — 48-Card Hanafuda Koi-Koi Web Demo",
        desc: "Play a full 1-round game of Japanese Hanafuda Koi-Koi on sunlit Edo tatami synced with the app's mulberry32 & WebCrypto SHA-256 Fair Seed—with gold-leaf match glow, live 10-yaku radar, and 9:16 Ukiyo-e scroll PNG export.",
        cta: "Play 1-Round Hanafuda Demo",
      },
      numdraft: {
        badge: "2-Min 5Q Aptitude Check · 35% Ghost Scratchpad",
        title: "NumDraft — Numerical Aptitude & Finger Scratchpad",
        desc: "Test your speed across 5 deterministic mulberry32 quantitative & 4×3 data-table questions with a live translucent finger scratchpad (35% ghost ink), 60s pace ruler, instant percentile, and 9:16 Swiss score card PNG export.",
        cta: "Start Free 2-Min Check",
      },
    },
    portfolioH2: "Complete Studio Portfolio (15 Active Apps)",
    portfolioSub: "Every app is 100% free with zero cloud accounts, local on-device persistence, and transparent Privacy & Support documentation.",
    statusLive: "LIVE · iOS & Android",
    statusReview: "Store Review",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · Interactive Web Tool",
    statusTfDemo: "TestFlight · Free Web Demo",
    statusTfSched: "TestFlight · Web Schedule Tool",
    statusTfEditor: "TestFlight · 1-Tap Web Editor",
    statusTfBlind: "TestFlight · 2-Mode Web Tool",
    statusTfGlaze: "TestFlight · 30s Web Demo",
    statusTfFoil: "Coming Soon · 3-Pack Web Demo",
    statusTfAke: "Coming Soon · 1-Round Web Demo",
    statusTfNum: "Coming Soon · 2-Min Web Check",
    openPage: "Official Page",
    tryTool: "Try Free Tool",
    playDemo: "Play Free Demo",
    openSched: "Schedule Generator",
    openEditor: "1-Tap Web Editor",
    openBlind: "Play Blind 5 & Bracket",
    openGlaze: "Play 30s Web Demo",
    openFoil: "Rip 3 Free Foil Packs",
    openAke: "Play 1-Round Koi-Koi",
    openNum: "Take 2-Min Speed Check",
    apps: {
      swipeclean: {
        appName: "SwipeClean: Free Photo Cleaner",
        chip: "Photo Cleaner",
        cat: "Utilities · Swipe Photo Cleaner",
        desc: "Reclaim gigabytes of iPhone and Android storage with month-by-month swipes, on-device 64-bit dHash similar-photo grouping, large video scrubbing, and crash-safe SQLite auto-save.",
      },
      crowngrid: {
        appName: "CrownGrid: Daily Logic Puzzle",
        chip: "LIVE · Logic Puzzle",
        cat: "Games · Daily Region Logic Puzzle",
        desc: "Daily 1-minute Queens logic puzzle with verified unique solutions, 6-step deduction hints, spoiler-free share cards, and zero-account friend time duels. Live now on App Store and Google Play.",
      },
      zeroslip: {
        appName: "ZeroSlip — No-Buy Receipt",
        chip: "No-Buy Receipt",
        cat: "Finance · No-Buy Receipt Challenge",
        desc: "Print a tactile thermal receipt of everything you didn’t buy. Features 10-second 1-tap presets, a 24-Hour Impulse Pause Vault, 7-row Anti-Streak heatmap with 4 monthly Grace Passes, and zero bank linking.",
      },
      studyblock: {
        appName: "StudyBlock: Free Study Timer",
        chip: "10-Min Timetable",
        cat: "Education · 3-Second Study Timer & Timetable",
        desc: "Zero-account 3-second study timer with auto-filled 24h × 10-minute highlighter subject timetables, Study Shelf hardcover progression, 9:16 share cards, screen-off safe timing, and free JSON/CSV backup.",
      },
      piprelic: {
        appName: "PipRelic: Dice Roguelike",
        chip: "Dice Roguelike",
        cat: "Games · Offline Roguelike Dice Synergy Builder",
        desc: "Roll 5 tactile ivory dice with Fair-RNG anti-repeat, ±1 Pip Nudges, Round 4 Face Forging, and 28 synergy relics igniting in a 0.12s Points × Mult cascade—100% offline with zero mid-turn ads.",
      },
      ricoflux: {
        appName: "RicoFlux: Brick Roguelike",
        chip: "Brick Roguelike",
        cat: "Games · Angle-Bounce Brick Roguelike",
        desc: "Start Wave 1 with 12 kinetic balls on a 60fps Kinetic Ceramic Court, line up 2-bounce trick shots, stack 24 barrage perks across 4 roles, and tap Fast-Recall anytime—with zero hearts and zero play-board ads.",
      },
      loadrack: {
        appName: "LoadRack: Gym Log & Plate Calc",
        chip: "Web Plate Calc",
        cat: "Health & Fitness · IWF Plate, Warm-Up Ramp & Gym Log",
        desc: "Zero-login offline lifting log in 6 languages with ghost prefill, one-hand step keys (-5/-2.5/+2.5/+5 kg), auto-start -15s/+30s zero-drift rest timer, 33-path anatomical muscle heatmap, and a live IWF plate & warm-up ramp web calculator.",
      },
      peakdeck: {
        appName: "PeakDeck: TriPeaks Solitaire",
        chip: "Web Daily Demo",
        cat: "Games · One-Hand Portrait TriPeaks Solitaire",
        desc: "One-hand portrait TriPeaks Solitaire with mathematically verified 100% solvable fair deals, 6 sculpted 7-column layouts, 5-chain free Wild Cards, and today’s playable daily fair seed right in your browser.",
      },
      neatloop: {
        appName: "NeatLoop: Cleaning Schedule",
        chip: "Web Cleaning Schedule",
        cat: "Lifestyle · Guilt-Free Room Cleaning Tracker",
        desc: "100% free offline home cleaning tracker with unlimited rooms, 3-second Studio/Couple/Family presets, 5/15/30-minute auto sprints, free Vacation Pause, 6 native languages, and a free web NL1 schedule generator.",
      },
      retrohue: {
        appName: "RetroHue: Film & Filter Camera",
        chip: "1-Tap Retro Editor",
        cat: "Photo & Video · Live 60fps Retro Filter Camera",
        desc: "100% free, zero-watermark 60fps live retro filter camera, 30fps retro video recorder, and 1-tap album editor powered by a native 64³ 3D LUT GPU engine—featuring 10 original analog moods, grain, warm/prism light leaks, and glowing ’98 quartz date stamps.",
      },
      blindslot: {
        appName: "BlindSlot: Blind Ranking Game",
        chip: "Blind 5 & 16-Cup",
        cat: "Entertainment · Blind Ranking, 16-Bracket & Tier List",
        desc: "Zero mid-round ads! Play Daily Blind 5, Blind 10 & 16-Bracket with 1-tap S–D Tier List view, 45 original decks, unlimited local custom photo decks, 9:16 Risograph posters, and offline ?d= same-order friend challenges.",
      },
      glazesort: {
        appName: "GlazeSort: Ceramic Bead Puzzle",
        chip: "30s Ceramic Sort",
        cat: "Games · Large-Print Ceramic Bead Color Sort",
        desc: "Calm, eye-friendly ceramic bead color sorting with 10 Okabe-Ito glazes, crisp embossed symbols, Atkinson Hyperlegible Large Print, 100% solver-verified fair boards, Safe Branch Rewind, no timers, and zero mid-level ads.",
      },
      foilclash: {
        appName: "FoilClash: Pack & Squad RPG",
        chip: "3-Pack Foil Demo",
        cat: "Games · Foil Booster Pack & 2×3 Auto-Battle RPG",
        desc: "Swipe to rip metallic foil booster packs on a midnight velvet mat, collect 96 prismatic enamel crests with transparent 60/27/10/3% odds & 5-pack Epic+ pity, build 2×3 faction synergy squads, and battle 50 waves—100% free offline.",
      },
      akefuda: {
        appName: "AkeFuda: Hanafuda Koi-Koi",
        chip: "1-Round Hanafuda",
        cat: "Games · Fair-Seed Edo Hanafuda Koi-Koi",
        desc: "Play authentic 48-card Neo-Ukiyo-e Hanafuda Koi-Koi on sunlit Edo tatami with verifiable SHA-256 Fair Seed shuffles, Zero-Peeking 3-tier AI, live 10-yaku radar, optional 1-12 month badges, Daily 12-Month Seed, and zero mid-match ads.",
      },
      numdraft: {
        appName: "NumDraft: Numerical & Aptitude",
        chip: "2-Min Quant Check",
        cat: "Education · Numerical & Data Aptitude Drills",
        desc: "Zero-account offline numerical reasoning, logic & 4×3 data-table trainer with a 1-tap translucent finger scratchpad (35% ghost ink), 10-category × 32-variant verified math engine, 60s pace ruler, weakness heatmap, and zero mid-drill ads.",
      },
    },
    principlesH2: "Studio Engineering Principles",
    principlesSub: "Every app we ship is held to three non-negotiable engineering and ethics standards.",
    principles: [
      ["100% On-Device Persistence", "Photos, study timetables, workout sets, savings receipts, and game runs stay locally in SQLite on your phone with zero accounts, zero logins, and free JSON backup portability."],
      ["100% Free · Zero Paywalls", "We never lock core features behind surprise paywalls. Every app is 100% free ($0)—supported transparently by family-safe G-rated Google AdMob."],
      ["Offline-First Craft", "Deterministic daily seeds, lossless background timers, high-contrast colorblind accessibility, and zero-CLS layouts keep every session immediate, calm, and dependable even in airplane mode."],
    ],
    footerTagline: "Official 15-app hub, 9 free interactive web tools, transparent privacy policies, and direct support for iOS and Android.",
    footerColApps: "All 15 Apps",
    footerColPrivacy: "Privacy & Contact",
  },
  ko: {
    title: "DevLuce App Studio — 100% 무료 프라이버시 앱 15종 & 웹 도구",
    desc: "DevLuce App Studio의 100% 무료 온디바이스 iOS·Android 앱 15종과 NumDraft 수리 진단·AkeFuda 화투·FoilClash 등 9종 무료 웹 도구.",
    ogDesc: "로그인·페이월 없는 100% 무료 iOS·Android 유틸리티, 손가락 계산 연습장 탑재 수리·추리 인적성 무한 드릴, SHA-256 공정 시드 일본 화투 코이코이, 호일 부스터 팩 스쿼드 RPG, 도자기 구슬 색깔 정렬, 블라인드 랭킹·16강 월드컵, 60fps 레트로 카메라, 공부·헬스·집안일 트래커 및 오프라인 게임 15종.",
    twDesc: "100% 무료 온디바이스 앱 15종과 브라우저에서 바로 쓰는 인터랙티브 웹 도구 9종.",
    navAria: "주요 탐색",
    navTools: "무료 웹 도구",
    navApps: "전체 15개 앱",
    navSupport: "고객지원",
    heroH1: "정직한 모바일 공예. 영구 100% 무료.",
    heroLead: "DevLuce App Studio는 1탭 손가락 계산 연습장 탑재 수리·추리 인적성 무한 드릴, SHA-256 공정 시드 일본 화투 코이코이, 호일 부스터 팩 오토배틀 RPG, 도자기 구슬 색깔 정렬, 블라인드 랭킹·16강 월드컵, 60fps 실시간 레트로 필터 카메라, 사진 정리·절약·공부·헬스·청소 트래커, 오프라인 전략 게임까지 총 15종의 프라이버시 중심 iOS·Android 앱을 만듭니다. 강제 회원가입 없이 100% 기기 로컬 저장과 100% 무료로 제공합니다.",
    dossier: [
      ["15개 앱", "iOS 15.1+ · Android 10+"],
      ["$0", "영구 100% 무료"],
      ["100%", "온디바이스 SQLite 로컬 저장"],
      ["9종 도구", "인적성·화투·호일팩·정렬·랭킹"],
    ],
    catalogHead: "스튜디오 카탈로그 · 활성 15개 앱",
    toolsH2: "로그인 없이 바로 쓰는 9종 무료 웹 도구 & 데모",
    toolsSub: "iOS·Android 앱과 100% 동일한 엔진으로 브라우저에서 즉시 실행됩니다.",
    spotlights: {
      loadrack: {
        badge: "인터랙티브 웹 계산기",
        title: "LoadRack — IWF 원판·워밍업 램프·1RM",
        desc: "kg/lb 바벨(20/15/10kg · 45/35/25lb)에 꽂을 IWF 7색 컬러 원판 조합, 3~4단계 워밍업 램프, 한 손 스텝 키, Epley 1RM을 즉시 계산하세요.",
        cta: "무료 원판 계산기 열기",
      },
      peakdeck: {
        badge: "오늘의 공정 덱 무료 플레이",
        title: "PeakDeck — 세로 1핸드 데일리 트라이픽스",
        desc: "수학적으로 100% 해답이 검증된 오늘의 공정 트라이픽스 시드를 브라우저에서 바로 플레이하세요. 5연쇄 무료 와일드카드·무료 Undo 3회·4색 무늬를 지원합니다.",
        cta: "무료 데일리 데모 플레이",
      },
      neatloop: {
        badge: "인터랙티브 청소표 생성기",
        title: "NeatLoop — 방별 청소 주기 & NL1 코드",
        desc: "원룸·신혼·패밀리 맞춤 방별 청소 주기표를 몇 초 만에 만들고, 앱과 비트 단위로 동일한 오프라인 NL1: 코드를 바로 복사해 가져오세요.",
        cta: "무료 청소 주기 생성기 열기",
      },
      retrohue: {
        badge: "1탭 HTML5 Canvas 보정기 · 업로드 0바이트",
        title: "RetroHue — 10종 레트로 필터 & 빛샘",
        desc: "서버 전송 없이 브라우저에서 10종 오리지널 레트로 색감, 강도 슬라이더, 그레인, 웜/프리즘 빛샘, ’98 쿼츠 날짜 스탬프를 적용하고 워터마크 없이 저장하세요.",
        cta: "1탭 레트로 보정기 열기",
      },
      blindslot: {
        badge: "Daily Blind 5 + 16강 월드컵 · S–D 티어표",
        title: "BlindSlot — 블라인드 랭킹 & 16강 월드컵",
        desc: "오늘의 Daily Blind 5와 1회 스왑, 서버 없는 ?d= 친구 반박 링크(일치율 % 비교), 16강 이상형 월드컵 및 9:16 S–D 티어표 PNG 저장을 로그인 없이 바로 즐기세요.",
        cta: "블라인드 랭킹 · 월드컵 열기",
      },
      glazesort: {
        badge: "30초 데일리 온열 5색 · 9:16 도자기 인장 PNG",
        title: "GlazeSort — 도자기 구슬 색깔 정렬 데모",
        desc: "앱과 100% 동일한 mulberry32 시드로 오늘의 아침 온열 5색 보드를 30초 무료 체험하세요. Okabe-Ito 양각 문양, 막힘 시 안전 분기 복귀, 9:16 도자기 인장 PNG 저장을 지원합니다.",
        cta: "30초 도자기 정렬 체험하기",
      },
      foilclash: {
        badge: "3팩 호일 개봉 · 2×3 스쿼드 · 4v4 오토배틀",
        title: "FoilClash — 호일 팩 개봉 & 오토배틀 데모",
        desc: "스와이프로 무료 호일 부스터 팩 3장을 찢고(60/27/10/3% 투명 확률 · 데모 Epic+ 1장 확정), 2×3 벨벳 매트 진영 시너지 배치와 4v4 미니 오토배틀, 9:16 프리즈매틱 인장 PNG 저장까지 바로 체험하세요.",
        cta: "3팩 무료 호일 데모 체험",
      },
      akefuda: {
        badge: "1국 무료 코이코이 · SHA-256 48패 검증",
        title: "AkeFuda — 에도 다다미 화투 코이코이 웹 데모",
        desc: "앱과 동일한 mulberry32 · WebCrypto SHA-256 공정 시드로 정통 일본 화투 코이코이 1국을 무료 체험하세요. 금박 매칭 발광, 실시간 10대 족보 레이더, 9:16 우키요에 두루마리 PNG 저장까지 지원합니다.",
        cta: "1국 화투 코이코이 무료 체험",
      },
      numdraft: {
        badge: "2분 5문항 수리 진단 · 35% 고스트 연습장",
        title: "NumDraft — 수리·추리 인적성 2분 무료 진단",
        desc: "앱과 동일한 mulberry32 수학 엔진으로 5대 핵심 수리·4×3 자료해석 문항을 2분간 무료 진단하세요. 문제 위 반투명 손가락 계산 연습장(35% 고스트 잉크), 60초 눈금자, 9:16 성적표 PNG 저장을 지원합니다.",
        cta: "2분 5문항 무료 진단 시작",
      },
    },
    portfolioH2: "스튜디오 전체 포트폴리오 (활성 15개 앱)",
    portfolioSub: "모든 앱은 클라우드 계정 없이 100% 무료이며 기기 로컬 저장과 투명한 개인정보처리방침·고객지원을 제공합니다.",
    statusLive: "LIVE · iOS & Android",
    statusReview: "스토어 심사 중",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · 무료 웹 계산기",
    statusTfDemo: "TestFlight · 무료 웹 데모",
    statusTfSched: "TestFlight · 무료 웹 생성기",
    statusTfEditor: "TestFlight · 1탭 웹 보정기",
    statusTfBlind: "TestFlight · 2모드 웹 도구",
    statusTfGlaze: "TestFlight · 30초 무료 데모",
    statusTfFoil: "출시 예정 · 3팩 무료 데모",
    statusTfAke: "출시 예정 · 1국 무료 데모",
    statusTfNum: "출시 예정 · 2분 무료 진단",
    openPage: "공식 페이지",
    tryTool: "무료 계산기",
    playDemo: "무료 데모",
    openSched: "청소표 생성기",
    openEditor: "1탭 웹 보정기",
    openBlind: "블라인드 5 & 월드컵",
    openGlaze: "30초 무료 데모",
    openFoil: "3팩 무료 데모",
    openAke: "1국 화투 무료 체험",
    openNum: "2분 5문항 무료 진단",
    apps: {
      swipeclean: {
        appName: "SwipeClean - 무료 스와이프 사진 정리",
        chip: "사진 정리",
        cat: "유틸리티 · 스와이프 사진 정리",
        desc: "월별 스와이프 정리, 온디바이스 64-bit dHash 유사·연사 사진 베스트 샷 묶음, 대용량 동영상 인라인 탐색, 즉시 SQLite 자동 저장으로 안전하게 용량을 비우세요.",
      },
      crowngrid: {
        appName: "CrownGrid - 데일리 왕관 로직 퍼즐",
        chip: "LIVE · 로직 퍼즐",
        cat: "게임 · 데일리 영역 로직 퍼즐",
        desc: "유일해 검증을 통과한 하루 1분 퀸즈 로직 퍼즐. 6단계 논리 설명 힌트, 스포일러 없는 공유 카드, 무계정 친구 기록 대결을 App Store와 Google Play에서 만나보세요.",
      },
      zeroslip: {
        appName: "ZeroSlip — 무지출 영수증",
        chip: "무지출 영수증",
        cat: "금융 · 무지출 감열지 영수증 챌린지",
        desc: "오늘 안 산 돈을 감열지 영수증으로 출력하세요. 10초 원탭 프리셋, 24시간 충동구매 보류 금고, 월 4회 면제일이 포함된 7행 Anti-Streak 히트맵, 은행 연동 0%.",
      },
      studyblock: {
        appName: "StudyBlock - 순공표 무료 공부 타이머",
        chip: "10분 순공표",
        cat: "교육 · 무계정 3초 공부 타이머 & 순공표",
        desc: "회원가입 없이 3초 만에 시작하는 공부 타이머. 24시간×10분 형광펜 과목 순공표 자동 색칠, 스터디 책장, 9:16 공유 카드, 화면 잠금 무손실 유지, 무료 JSON/CSV 백업.",
      },
      piprelic: {
        appName: "PipRelic — 주사위 로그라이크",
        chip: "주사위 로그라이크",
        cat: "게임 · 오프라인 주사위 시너지 빌더",
        desc: "Fair-RNG 안티-억까 5주사위 굴림, ±1 눈금 조작, 4라운드 주사위 면 각인, 28종 유물 0.12초 Points × Mult 연쇄 점화—턴 도중 광고 없는 100% 오프라인 게임.",
      },
      ricoflux: {
        appName: "RicoFlux — 벽돌깨기 로그라이크",
        chip: "벽돌깨기 로그라이크",
        cat: "게임 · 각도 반사 벽돌깨기 로그라이크",
        desc: "60fps 세라믹 코트에서 첫 턴부터 12볼 시작, 2단 반사 조준선, 4역할 24종 탄막 시너지, 즉시 회수(Fast-Recall)—하트 제한과 플레이 보드 광고가 전혀 없습니다.",
      },
      loadrack: {
        appName: "LoadRack — 헬스 기록 & 원판 계산기",
        chip: "웹 원판 계산기",
        cat: "건강 및 피트니스 · IWF 원판·워밍업·헬스 기록",
        desc: "6개 언어 지원 로그인 0초 오프라인 운동 일지. 고스트 프리필, 한 손 스텝 키(-5/-2.5/+2.5/+5kg), 자동 시작 -15s/+30s 0초 오차 휴식 타이머, 33패스 해부학 근육 히트맵, 웹 원판·워밍업 계산기.",
      },
      peakdeck: {
        appName: "PeakDeck — 트라이픽스 카드 솔리테어",
        chip: "웹 데일리 데모",
        cat: "게임 · 세로 1핸드 트라이픽스 솔리테어",
        desc: "수학적으로 100% 해답이 검증된 공정 덱, 6종 7열 세로 조각 피크, 5연쇄 무료 와일드카드, 브라우저에서 바로 플레이하는 오늘의 공정 데일리 시드.",
      },
      neatloop: {
        appName: "NeatLoop — 청소 루틴 & 집안일 관리",
        chip: "웹 청소표 생성기",
        cat: "라이프스타일 · 죄책감 없는 방별 청소 트래커",
        desc: "방 개수 무제한 100% 무료 오프라인 청소 트래커. 3초 원룸/신혼/패밀리 프리셋, 5·15·30분 자동 스프린트, 무료 휴가 일시정지, 6개 언어, 무료 웹 NL1 청소표 생성기.",
      },
      retrohue: {
        appName: "RetroHue — 실시간 레트로 필터 카메라",
        chip: "1탭 레트로 보정기",
        cat: "사진 및 비디오 · 60fps 실시간 레트로 필터 카메라",
        desc: "네이티브 64³ 3D LUT GPU 엔진 기반 60fps 실시간 사진·30fps 필터 영상 촬영 카메라 & 1탭 사진첩 보정기. 10종 오리지널 색감, 그레인, 웜/프리즘 빛샘, ’98 날짜 스탬프, 워터마크 0건.",
      },
      blindslot: {
        appName: "BlindSlot — 블라인드 랭킹 & 월드컵",
        chip: "블라인드 5 & 16강",
        cat: "엔터테인먼트 · 블라인드 랭킹 · 16강 월드컵 · 티어표",
        desc: "플레이 도중 광고 0건! Daily Blind 5·Blind 10·16강 이상형 월드컵·1탭 S–D 티어표, 45개 오리지널 덱, 무제한 내 사진 커스텀 덱, 9:16 리소그래프 포스터, 오프라인 ?d= 친구 반박 대결.",
      },
      glazesort: {
        appName: "GlazeSort — 도자기 구슬 색깔 정렬",
        chip: "30초 도자기 정렬",
        cat: "게임 · 큰글씨·양각 문양 도자기 구슬 정렬",
        desc: "노안·색각을 배려한 48pt 도자기 유약 구슬과 10대 양각 문양 듀얼코딩, 100% 해답 보장 공정 보드, 막힘 시 안전 분기 복귀, 아침 3판 데일리 코스 & 판 중간 강제 광고 0회.",
      },
      foilclash: {
        appName: "FoilClash — 호일 팩 스쿼드 RPG",
        chip: "3팩 호일 데모",
        cat: "게임 · 호일 부스터 팩 · 2×3 오토배틀 RPG",
        desc: "미드나잇 벨벳 매트 위 스와이프 호일 팩 개봉, 60/27/10/3% 투명 확률과 5팩 확정 Epic+ 천장의 96종 프리즘 도감, 4진영 2×3 스쿼드 4v4 오토배틀 50웨이브—전투 중 광고 0회 100% 무료.",
      },
      akefuda: {
        appName: "AkeFuda — 일본 화투 코이코이 무료",
        chip: "1국 화투 데모",
        cat: "게임 · SHA-256 공정 시드 에도 화투 코이코이",
        desc: "SHA-256 공정 시드로 48장 배패 조작 0%를 수학 증명하는 정통 에도 다다미 일본 화투 코이코이. Zero-Peeking 3단계 AI, 실시간 10대 족보 레이더, 1~12월 배지, 데일리 12월전, 대국 중 광고 0회.",
      },
      numdraft: {
        appName: "NumDraft — 수리·추리 인적성 무한 드릴",
        chip: "2분 수리 진단",
        cat: "교육 · 무계정 수리·자료해석 적성 드릴",
        desc: "회원가입·결제 장벽 없는 오프라인 수리·추리·4×3 자료해석 무한 드릴. 1탭 반투명 손가락 계산 연습장(35% 고스트 잉크), 10유형×32변형 오타 0% 수학 엔진, 60초 눈금자, 약점 히트맵, 풀이 중 광고 0회.",
      },
    },
    principlesH2: "스튜디오 엔지니어링 원칙",
    principlesSub: "DevLuce가 출시하는 모든 앱은 타협 없는 세 가지 엔지니어링·윤리 기준을 따릅니다.",
    principles: [
      ["100% 온디바이스 로컬 저장", "사진, 순공표, 운동 세트, 절약 영수증, 게임 기록은 계정·로그인 없이 휴대폰 로컬 SQLite에만 저장되며 무료 JSON 백업으로 언제든 내보낼 수 있습니다."],
      ["100% 무료 · 페이월 제로", "핵심 기능을 페이월 뒤에 숨기지 않습니다. 모든 앱은 100% 무료($0)이며 전체 이용가(G등급) Google AdMob으로 투명하게 운영됩니다."],
      ["오프라인 퍼스트 크래프트", "결정적 데일리 시드, 화면 잠금 무손실 타이머, 고대비 색맹 접근성, Zero-CLS 레이아웃으로 비행기 모드에서도 쾌적하고 안정적인 경험을 제공합니다."],
    ],
    footerTagline: "공식 15개 앱 허브, 9종 무료 인터랙티브 웹 도구, 투명한 개인정보처리방침 및 iOS·Android 직접 고객지원.",
    footerColApps: "전체 15개 앱",
    footerColPrivacy: "개인정보 & 문의",
  },
  ja: {
    title: "DevLuce App Studio — 完全無料プライバシー重視アプリ15選",
    desc: "DevLuce App Studioの完全無料・端末内完結iOS/Androidアプリ15選とNumDraft適性診断・AkeFuda花札・ホイルパック等無料Webツール9種。",
    ogDesc: "登録不要・完全無料のiOS/Androidユーティリティ、手書き計算メモ付の非言語適性検査ドリル、SHA-256公正配札の花札こいこい、ホイルパック開封自動バトルRPG、陶器ビーズ色分けパズル、ブラインドランキング＆16強大会、60fpsレトロカメラ、学習・家事・筋トレ記録、オフライン戦略ゲーム15選。",
    twDesc: "プライバシー重視の完全無料アプリ15選＋ブラウザで使える無料インタラクティブWebツール9種。",
    navAria: "メインナビゲーション",
    navTools: "無料Webツール",
    navApps: "全15アプリ",
    navSupport: "サポート",
    heroH1: "誠実なモバイル設計。ずっと完全無料。",
    heroLead: "DevLuce App Studioは、登録不要・画面手書き計算メモ付の非言語適性検査ドリル、SHA-256公正配札の花札こいこい、ホイルパック開封×2×3部隊自動バトルRPG、大きな文字の陶器ビーズ色分けパズル、ブラインドランキング＆16強大会、60fpsリアルタイムレトロカメラ、写真整理・節約・学習・筋トレ・掃除トラッカー、オフライン戦略ゲームまで15本のプライバシー重視iOS/Androidアプリを制作しています。強制登録ゼロ・端末内SQLite保存・100%無料です。",
    dossier: [
      ["15アプリ", "iOS 15.1+ / Android 10+"],
      ["$0", "ずっと100%無料"],
      ["100%", "端末内SQLite完結"],
      ["9ツール", "適性診断・花札・開封・色分け"],
    ],
    catalogHead: "スタジオ一覧 · 全15アプリ",
    toolsH2: "登録不要で試せる9種の無料インタラクティブWebツール",
    toolsSub: "iOS/Androidアプリと同一のエンジンをブラウザ上で今すぐ体験できます。",
    spotlights: {
      loadrack: {
        badge: "インタラクティブWeb計算機",
        title: "LoadRack — IWFプレート・ウォームアップ・1RM",
        desc: "kg/lbバーベル（20/15/10kg・45/35/25lb）の片側IWF 7色プレート構成、3〜4段階ウォームアップ自動算出、片手ステップキー、Epley 1RMを瞬時に計算します。",
        cta: "無料プレート計算機を開く",
      },
      peakdeck: {
        badge: "今日の公正デッキ無料体験",
        title: "PeakDeck — 縦画面デイリー・トライピークス",
        desc: "数学的に100%解法保証された今日の公正トライピークス・シードをブラウザで今すぐプレイ。5連鎖無料ワイルド・無料Undo3回・4色スート対応。",
        cta: "無料デイリーデモを遊ぶ",
      },
      neatloop: {
        badge: "掃除スケジュール自動作成",
        title: "NeatLoop — 部屋別掃除周期＆NL1コード",
        desc: "一人暮らし・二人暮らし・ファミリー向けの掃除スケジュールを数秒で作成し、アプリと完全互換のオフラインNL1:コードをそのまま取り込めます。",
        cta: "無料掃除表ツールを開く",
      },
      retrohue: {
        badge: "1タップHTML5 Canvas加工 · 送信0バイト",
        title: "RetroHue — 10種レトロフィルター＆光漏れ",
        desc: "画像をサーバー送信せずブラウザ内で10種のオリジナル色調、強度スライダー、粒子、ウォーム／プリズム光漏れ、’98日付スタンプを適用し透かしゼロで保存。",
        cta: "1タップレトロ加工を開く",
      },
      blindslot: {
        badge: "Daily Blind 5 + 16強大会＆S–Dティア表PNG",
        title: "BlindSlot — ブラインド順位＆16強トーナメント",
        desc: "今日のDaily Blind 5と1回入替、サーバー不要の?d=同一シード対戦リンク（一致率%比較）、16強トーナメント＆9:16 S–Dティア表PNG出力を登録不要で体験。",
        cta: "無料ブラインド順位ツールを開く",
      },
      glazesort: {
        badge: "30秒デイリー5色 · 9:16陶器スタンプPNG",
        title: "GlazeSort — 陶器ビーズ色分けWebデモ",
        desc: "アプリと完全同一のmulberry32シードで今日の朝ウォームアップ5色盤面を30秒無料体験。色覚配慮Okabe-Ito浮き彫り模様、安全分岐戻し、9:16陶器スタンプPNG保存に対応。",
        cta: "30秒無料デモを遊ぶ",
      },
      foilclash: {
        badge: "3パック無料開封 · 2×3部隊＆4v4バトル",
        title: "FoilClash — ホイルパック＆自動バトルデモ",
        desc: "スワイプで無料ホイルパック3連開封（60/27/10/3%透明確率・デモEpic+確定）、2×3ベルベットマットの陣営シナジー編成、4v4ミニ自動バトル＆9:16プリズムPNG保存を今すぐ体験。",
        cta: "3パック無料デモを遊ぶ",
      },
      akefuda: {
        badge: "1局無料こいこい · SHA-256全48枚検証",
        title: "AkeFuda — 江戸畳・花札こいこい無料Webデモ",
        desc: "アプリと同一のmulberry32＋WebCrypto SHA-256公正シードで本格「花札こいこい」を今すぐ1局無料体験。金箔発光ガイド、リアルタイム10大役レーダー、9:16浮世絵役絵巻PNG保存に対応。",
        cta: "1局無料花札デモを遊ぶ",
      },
      numdraft: {
        badge: "2分5問非言語診断 · 35%ゴースト計算メモ",
        title: "NumDraft — 非言語・数的推理 2分無料診断",
        desc: "アプリ同一のmulberry32数学エンジンで5分野（4×3資料解釈・割合・損益・速さ・数列）を2分無料体験。画面に書ける半透明計算メモ（35%ゴースト残存）、60秒ルーラー＆9:16成績カードPNG保存に対応。",
        cta: "2分5問無料診断を始める",
      },
    },
    portfolioH2: "スタジオ全ポートフォリオ（全15アプリ）",
    portfolioSub: "全アプリがアカウント不要・100%無料・端末内保存で、透明なプライバシーポリシーとサポートを提供します。",
    statusLive: "公開中 · iOS & Android",
    statusReview: "ストア審査中",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · 無料Web計算機",
    statusTfDemo: "TestFlight · 無料Webデモ",
    statusTfSched: "TestFlight · 無料Web作成ツール",
    statusTfEditor: "TestFlight · 1タップWeb加工",
    statusTfBlind: "TestFlight · 2モードWebツール",
    statusTfGlaze: "TestFlight · 30秒無料Webデモ",
    statusTfFoil: "まもなく配信 · 3パック無料デモ",
    statusTfAke: "まもなく配信 · 1局無料花札デモ",
    statusTfNum: "まもなく配信 · 2分無料診断",
    openPage: "公式ページ",
    tryTool: "無料計算機",
    playDemo: "無料デモ",
    openSched: "掃除表作成",
    openEditor: "1タップWeb加工",
    openBlind: "ブラインド5＆大会",
    openGlaze: "30秒無料デモ",
    openFoil: "3パック無料デモ",
    openAke: "1局無料デモを遊ぶ",
    openNum: "2分5問無料診断",
    apps: {
      swipeclean: {
        appName: "SwipeClean — 無料スワイプ写真整理",
        chip: "写真整理",
        cat: "ユーティリティ · スワイプ写真整理",
        desc: "月別スワイプ整理、端末内64-bit dHash類似写真グループ化＆ベストショット提案、大容量動画インライン再生、即時SQLite自動保存で安全に空き容量を確保。",
      },
      crowngrid: {
        appName: "CrownGrid — 王冠ロジックパズル",
        chip: "公開中 · ロジックパズル",
        cat: "ゲーム · デイリー領域ロジックパズル",
        desc: "唯一解検証済みの1日1問クイーンズ推理パズル。6段階の論理解説ヒント、ネタバレなし共有カード、登録不要の友達タイム対戦。App Store・Google Playで公開中。",
      },
      zeroslip: {
        appName: "ZeroSlip — つもり貯金・無買レシート",
        chip: "無買レシート",
        cat: "ファイナンス · つもり貯金レシート",
        desc: "買わなかったお金を感熱紙レシートに印刷。10秒1タッププリセット、衝動買い24時間保留金庫、月4回の免除日付き7行ヒートマップ、銀行連携ゼロ。",
      },
      studyblock: {
        appName: "StudyBlock — 無料学習タイマー＆10分表",
        chip: "10分学習表",
        cat: "教育 · 3秒開始タイマー＆10分タイムテーブル",
        desc: "登録不要で3秒開始できる学習タイマー。24時間×10分マーカー自動色塗り表、Study Shelf本棚成長、9:16共有カード、画面ロック対応、無料JSON/CSVバックアップ。",
      },
      piprelic: {
        appName: "PipRelic — サイコロローグライク",
        chip: "サイコロローグライク",
        cat: "ゲーム · オフライン遺物コンボ戦略",
        desc: "Fair-RNG 5サイコロ、±1出目操作、ラウンド4面強化、28種の遺物が0.12秒ごとに連鎖するPoints × Mult爆発—プレイ中広告ゼロの100%オフライン戦略ゲーム。",
      },
      ricoflux: {
        appName: "RicoFlux — ブロック崩しローグライク",
        chip: "ブロック崩し",
        cat: "ゲーム · 角度反射ブロック崩しローグライク",
        desc: "60fpsセラミックコートで最初から12球出撃、2段反射照準、4役割24種の弾幕スキル、即時回収（Fast-Recall）—ハート制限もプレイ画面広告もゼロ。",
      },
      loadrack: {
        appName: "LoadRack — 筋トレ記録＆プレート計算",
        chip: "Webプレート計算",
        cat: "ヘルスケア · IWFプレート＆筋トレ記録",
        desc: "6言語対応・登録不要のオフライン筋トレ記録。前回ゴースト入力、片手ステップキー（-5/-2.5/+2.5/+5kg）、自動開始-15s/+30sタイマー、33部位筋肉マップ、Web計算機搭載。",
      },
      peakdeck: {
        appName: "PeakDeck — トライピークス ソリティア",
        chip: "Webデイリーデモ",
        cat: "ゲーム · 片手縦画面トライピークス",
        desc: "100%解法保証の公正デッキ、6種の縦画面7列ピークレイアウト、5連鎖無料ワイルドカード、ブラウザで今すぐ遊べる今日のデイリーシード。",
      },
      neatloop: {
        appName: "NeatLoop — 掃除ルーティン＆家事管理",
        chip: "Web掃除表作成",
        cat: "ライフスタイル · 罪悪感ゼロ掃除トラッカー",
        desc: "部屋数無制限・完全無料オフライン掃除トラッカー。3秒プリセット、5・15・30分自動スプリント、無料の休暇一時停止、6言語ネイティブ、無料Web NL1掃除表作成ツール。",
      },
      retrohue: {
        appName: "RetroHue — レトロフィルター＆フィルムカメラ",
        chip: "1タップWeb加工",
        cat: "写真／ビデオ · 60fpsレトロフィルターカメラ",
        desc: "ネイティブ64³ 3D LUT GPUによる60fps写真＆30fpsレトロ動画カメラ・アルバム1タップ加工アプリ。10種のオリジナル色調、粒子、光漏れ、’98日付スタンプ、透かしゼロ。",
      },
      blindslot: {
        appName: "BlindSlot — ブラインドランキング＆大会",
        chip: "ブラインド5＆16強",
        cat: "エンターテインメント · ブラインド順位・16強・ティア表",
        desc: "プレイ中広告ゼロ！Daily Blind 5・Blind 10・16強トーナメント＆1タップS–Dティア表、厳選45デッキ、写真カスタムデッキ無制限、9:16ポスター＆オフライン?d=同一シード対戦。",
      },
      glazesort: {
        appName: "GlazeSort — 陶器ビーズ色分けパズル",
        chip: "30秒陶器ソート",
        cat: "ゲーム · 大きな文字・浮き彫り模様色分けパズル",
        desc: "大きな陶器ビーズ＆色覚安全10色・浮き彫り模様デュアルコーディング、100%解ける検証済みボード、安全分岐リワインド、朝の3問デイリー＆プレイ中強制広告ゼロ。",
      },
      foilclash: {
        appName: "FoilClash — ホイルパック自動バトル",
        chip: "3パック無料デモ",
        cat: "ゲーム · ホイルパック開封×2×3自動バトルRPG",
        desc: "ベルベットマット上でホイルパックをスワイプ開封し96種プリズム図鑑（60/27/10/3%透明確率・5パック天井）を収集。4陣営2×3シナジー4v4自動バトル50ウェーブ、戦闘中広告ゼロで完全無料。",
      },
      akefuda: {
        appName: "AkeFuda — 花札こいこい・オフライン無料",
        chip: "1局無料花札デモ",
        cat: "ゲーム · SHA-256公正配札・江戸畳花札こいこい",
        desc: "SHA-256公正シードで全48枚のイカサマなしを数学証明する江戸畳48枚ネオ浮世絵花札こいこい。梅竹松3段階Zero-Peeking AI、リアルタイム10大役レーダー、毎日12月戦、対局中広告ゼロで完全無料。",
      },
      numdraft: {
        appName: "NumDraft — 非言語・適性検査対策ドリル",
        chip: "2分5問無料診断",
        cat: "教育 · 登録不要・手書き計算メモ付適性検査",
        desc: "会員登録なし・電話番号不要・営業電話ゼロの完全無料オフライン非言語・資料解釈ドリル。1タップ半透明手書き計算メモ（35%ゴースト残存）、10分野×32パターン誤植ゼロ数学エンジン、60秒ルーラー、解答中広告ゼロ。",
      },
    },
    principlesH2: "スタジオ開発原則",
    principlesSub: "私たちが届けるすべてのアプリは、妥協のない3つの設計基準を守ります。",
    principles: [
      ["100% 端末内ローカル保存", "写真・学習記録・筋トレ・節約レシート・ゲーム進行はすべて端末内SQLiteに保存。ログイン不要で無料JSONバックアップにも対応します。"],
      ["100% 無料・ペイウォールゼロ", "基本機能を制限壁の奥に隠しません。全アプリ完全無料（$0）で、全年齢向け（G指定）Google AdMobにより透明に運営します。"],
      ["オフラインファースト設計", "決定論的デイリーシード、画面ロック対応タイマー、高コントラスト色覚補助、Zero-CLSレイアウトで機内モードでも快適に動作します。"],
    ],
    footerTagline: "公式15アプリハブ、9種の無料インタラクティブWebツール、透明なプライバシーポリシーとiOS/Androidサポート。",
    footerColApps: "全15アプリ",
    footerColPrivacy: "プライバシー・お問い合わせ",
  },
  es: {
    title: "DevLuce App Studio — 15 Apps Gratis y Herramientas Web",
    desc: "Descubre las 15 apps 100 % gratis y locales de DevLuce App Studio para iOS y Android, más 9 herramientas web interactivas sin registro.",
    ogDesc: "15 apps honestas y 100 % gratis para iOS y Android: test psicotécnicos con borrador táctil, Hanafuda Koi-Koi con prueba SHA-256, RPG de sobres foil y escuadrón 2x3, puzzle de cuentas de cerámica, ranking ciego y torneo de 16, cámara retro 60fps, utilidades, hogar, estudio, gimnasio y juegos offline.",
    twDesc: "15 apps 100 % gratis enfocadas en privacidad + 9 herramientas web interactivas en tu navegador.",
    navAria: "Navegación principal",
    navTools: "Herramientas Web",
    navApps: "Las 15 Apps",
    navSupport: "Soporte",
    heroH1: "Artesanía móvil honesta. 100 % gratis.",
    heroLead: "DevLuce App Studio crea 15 apps rápidas y locales para iOS y Android: entrenador de test psicotécnicos con borrador táctil en pantalla, Hanafuda Koi-Koi japonés con verificación justa SHA-256, RPG de sobres foil y auto batalla 2×3, puzzle de cuentas de cerámica con letra grande, juego de ranking ciego y torneo de 16, cámara con filtros retro a 60fps, limpieza de fotos, ahorro, estudio, gimnasio, limpieza del hogar y juegos de estrategia offline—100 % gratis y sin cuentas obligatorias.",
    dossier: [
      ["15 Apps", "iOS 15.1+ y Android 10+"],
      ["$0", "100 % Gratis Siempre"],
      ["100%", "Datos Locales SQLite"],
      ["9 Tools", "Psicotécnicos, Hanafuda y Más"],
    ],
    catalogHead: "Catálogo del Estudio · 15 Apps Activas",
    toolsH2: "Prueba 9 Herramientas Web Interactivas Gratis",
    toolsSub: "Se ejecutan en tu navegador sin iniciar sesión, impulsadas por los mismos motores de nuestras apps iOS y Android.",
    spotlights: {
      loadrack: {
        badge: "Calculadora Web Interactiva",
        title: "LoadRack — Discos IWF, Calentamiento y 1RM",
        desc: "Visualiza discos IWF de 7 colores por lado en kg o lb (barras 20/15/10 kg y 45/35/25 lb), calcula rampas de calentamiento de 3–4 pasos y estima tu 1RM Epley al instante.",
        cta: "Abrir Calculadora de Discos",
      },
      peakdeck: {
        badge: "Mano Justa Diaria Jugable",
        title: "PeakDeck — TriPeaks Vertical Diario",
        desc: "Juega ahora mismo la semilla diaria 100 % resoluble de Solitario TriPeaks verificada matemáticamente, con comodines cada 5 en racha, 3 deshacer gratis y 4 colores.",
        cta: "Jugar Demo Diaria Gratis",
      },
      neatloop: {
        badge: "Generador de Rutinas",
        title: "NeatLoop — Limpieza del Hogar y NL1",
        desc: "Crea tu rutina de Estudio, Pareja o Familia en segundos y exporta un código offline NL1: idéntico bit a bit para importarlo directo en la app NeatLoop.",
        cta: "Abrir Generador de Limpieza",
      },
      retrohue: {
        badge: "Editor HTML5 Canvas · 0 Subidas",
        title: "RetroHue — 10 Filtros Retro y Fugas de Luz",
        desc: "Edita fotos locales en tu navegador con los 10 estilos originales de RetroHue, intensidad en vivo, grano, fugas cálidas o prisma y fecha de cuarzo ’98 sin marcas de agua.",
        cta: "Abrir Editor Retro 1 Toque",
      },
      blindslot: {
        badge: "Daily Blind 5 + Torneo de 16 y Tier List PNG",
        title: "BlindSlot — Ranking Ciego y Torneo de 16",
        desc: "Juega el Daily Blind 5 de hoy con cambio 1×, reta amigos con enlaces offline ?d= (con % de coincidencia) o disputa un torneo de 16 y exporta tu Tier List S–D en PNG.",
        cta: "Abrir Ranking Ciego y Torneo",
      },
      glazesort: {
        badge: "Demo Diaria 30 s · Sello Cerámico 9:16 PNG",
        title: "GlazeSort — Ordenar Cuentas de Cerámica",
        desc: "Juega el Calentamiento Matutino de hoy (5 esmaltes) con la misma semilla mulberry32 de la app, símbolos Okabe-Ito en relieve, Retroceso Seguro y sello PNG 9:16.",
        cta: "Jugar Demo Web 30 s",
      },
      foilclash: {
        badge: "3 Sobres Foil · Escuadrón 2×3 y Combate 4v4",
        title: "FoilClash — Demo de 3 Sobres Foil y Auto Batalla",
        desc: "Abre 3 sobres foil gratis (tasas 60/27/10/3 % + 1 Épica+ garantizada en demo), forma tu escuadrón 2×3 con sinergias, mira la batalla 4v4 y guarda tu tarjeta 9:16 PNG.",
        cta: "Abrir 3 Sobres Gratis",
      },
      akefuda: {
        badge: "1 Ronda Koi-Koi · Prueba SHA-256 Fair Seed",
        title: "AkeFuda — Demo Web Hanafuda Koi-Koi 48 Cartas",
        desc: "Juega 1 ronda gratis de Hanafuda Koi-Koi sobre tatami Edo con semilla mulberry32 y verificación WebCrypto SHA-256 de las 48 cartas, radar de 10 yaku y pergamino 9:16 PNG.",
        cta: "Jugar 1 Ronda de Hanafuda",
      },
      numdraft: {
        badge: "Test 2 Min (5 Preg.) · Borrador Tinta Fantasma 35 %",
        title: "NumDraft — Test Psicotécnico y Borrador Táctil",
        desc: "Haz 5 preguntas de cálculo y tablas 4×3 con el motor determinista mulberry32, escribe directo sobre cada tabla con el borrador translúcido (35 % tinta fantasma), regla de 60 s y tarjeta 9:16 PNG.",
        cta: "Hacer Test Gratis en 2 Min",
      },
    },
    portfolioH2: "Portafolio Completo del Estudio (15 Apps Activas)",
    portfolioSub: "Cada app es 100 % gratis sin cuentas en la nube, con almacenamiento local en tu dispositivo y documentación transparente de privacidad y soporte.",
    statusLive: "DISPONIBLE · iOS y Android",
    statusReview: "En Revisión",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · Herramienta Web",
    statusTfDemo: "TestFlight · Demo Web Gratis",
    statusTfSched: "TestFlight · Generador Web",
    statusTfEditor: "TestFlight · Editor Web 1 Toque",
    statusTfBlind: "TestFlight · Herramienta 2 Modos",
    statusTfGlaze: "TestFlight · Demo Web 30 s",
    statusTfFoil: "Próximamente · Demo 3 Sobres",
    statusTfAke: "Próximamente · Demo 1 Ronda",
    statusTfNum: "Próximamente · Test Web 2 Min",
    openPage: "Página Oficial",
    tryTool: "Probar Herramienta",
    playDemo: "Jugar Demo Gratis",
    openSched: "Generador de Rutina",
    openEditor: "Editor Web 1 Toque",
    openBlind: "Jugar Blind 5 y Torneo",
    openGlaze: "Jugar Demo 30 s",
    openFoil: "Abrir 3 Sobres Gratis",
    openAke: "Jugar 1 Ronda Koi-Koi",
    openNum: "Hacer Test en 2 Min",
    apps: {
      swipeclean: {
        appName: "SwipeClean: Limpiar Fotos",
        chip: "Limpiar Fotos",
        cat: "Utilidades · Limpiador de Fotos",
        desc: "Libera gigabytes deslizando mes a mes, con agrupación local dHash de 64 bits para fotos similares, revisión de videos grandes y autoguardado seguro en SQLite.",
      },
      crowngrid: {
        appName: "CrownGrid: Puzzle de Lógica",
        chip: "EN VIVO · Puzzle Lógica",
        cat: "Juegos · Puzzle Diario de Regiones",
        desc: "Puzzle diario de 1 minuto con solución única verificada, pistas lógicas de 6 pasos, tarjetas sin spoilers y duelos de tiempo sin cuenta. Disponible en App Store y Google Play.",
      },
      zeroslip: {
        appName: "ZeroSlip — Recibo Sin Compras",
        chip: "Recibo Sin Compras",
        cat: "Finanzas · Reto Sin Compras",
        desc: "Imprime un recibo térmico táctil de todo lo que decidiste no comprar. Accesos rápidos en 10 segundos, Bóveda de Pausa 24h, mapa de calor con 4 Días de Gracia y cero bancos.",
      },
      studyblock: {
        appName: "StudyBlock: Temporizador Estudio",
        chip: "Horario 10 Min",
        cat: "Educación · Temporizador y Horario 10 Min",
        desc: "Temporizador sin registro en 3 segundos con cuadrícula automática de 24h × 10 min por materia, Estantería de Estudio, tarjetas 9:16 y respaldo gratuito JSON/CSV.",
      },
      piprelic: {
        appName: "PipRelic: Dados Roguelike",
        chip: "Dados Roguelike",
        cat: "Juegos · Sinergia de Dados Offline",
        desc: "Lanza 5 dados con Fair-RNG, ajustes ±1, Forja de Caras en Ronda 4 y 28 reliquias encadenadas cada 0,12 s en cascada Puntos × Mult—100 % offline y sin cortes en turno.",
      },
      ricoflux: {
        appName: "RicoFlux: Ladrillos Rogue",
        chip: "Ladrillos Rogue",
        cat: "Juegos · Rompe Ladrillos Roguelike",
        desc: "Empieza la Oleada 1 con 12 bolas a 60fps, guía de doble rebote, 24 mejoras en 4 roles y Fast-Recall en un toque—sin vidas ni anuncios en el tablero.",
      },
      loadrack: {
        appName: "LoadRack: Diario Gym y Discos",
        chip: "Calc. Discos Web",
        cat: "Salud y Fitness · Discos IWF y Diario Gym",
        desc: "Diario de pesas offline en 6 idiomas sin registro: prefijado fantasma, teclas a una mano (-5/-2.5/+2.5/+5 kg), temporizador automático -15s/+30s, mapa muscular de 33 zonas y calculadora web.",
      },
      peakdeck: {
        appName: "PeakDeck: Solitario TriPeaks",
        chip: "Demo Diaria Web",
        cat: "Juegos · TriPeaks Vertical a Una Mano",
        desc: "Solitario TriPeaks vertical con barajas 100 % resolubles verificadas, 6 formaciones de 7 columnas, comodines cada 5 en racha y demo diaria jugable en tu navegador.",
      },
      neatloop: {
        appName: "NeatLoop: Rutina de Limpieza",
        chip: "Generador Web",
        cat: "Estilo de vida · Limpieza Sin Culpa",
        desc: "Organizador de limpieza offline con cuartos ilimitados, plantillas de 3 segundos, sprints automáticos de 5/15/30 min, Pausa de Vacaciones gratis, 6 idiomas y generador web NL1.",
      },
      retrohue: {
        appName: "RetroHue: Cámara Filtro Retro",
        chip: "Editor Retro Web",
        cat: "Foto y Video · Cámara Retro 60fps en Vivo",
        desc: "Cámara retro en vivo 60fps para fotos, video retro 30fps y editor de galería en 1 toque con motor GPU 3D LUT 64³: 10 estilos originales, grano, fugas de luz y fecha ’98 sin marcas de agua.",
      },
      blindslot: {
        appName: "BlindSlot: Ranking Ciego 1-10",
        chip: "Blind 5 y Torneo 16",
        cat: "Entretenimiento · Ranking Ciego, Torneo y Tier List",
        desc: "¡Cero anuncios al jugar! Daily Blind 5, Blind 10 y Torneo de 16 con vista Tier List S–D en 1 toque, 45 mazos originales, mazos ilimitados con fotos, pósters 9:16 y retos offline ?d=.",
      },
      glazesort: {
        appName: "GlazeSort: Ordenar Bolas Color",
        chip: "Demo Cerámica 30 s",
        cat: "Juegos · Puzzle de Cuentas de Cerámica Letra Grande",
        desc: "Cuentas grandes de cerámica esmaltada en 10 tonos Okabe-Ito con símbolos en relieve, tableros 100 % resolubles verificados, Retroceso Seguro, sin reloj y cero anuncios a mitad de partida.",
      },
      foilclash: {
        appName: "FoilClash: Sobres y Escuadrón",
        chip: "Demo 3 Sobres Foil",
        cat: "Juegos · Sobres Foil y Auto Batalla 2×3",
        desc: "Rasga sobres foil táctiles, reúne 96 emblemas con tasas 60/27/10/3 % y garantía Épica+ cada 5 sobres, arma escuadrones 2×3 con sinergias y supera 50 oleadas gratis offline.",
      },
      akefuda: {
        appName: "AkeFuda: Hanafuda Koi-Koi",
        chip: "Demo Hanafuda 1 Ronda",
        cat: "Juegos · Hanafuda Koi-Koi Con Prueba SHA-256",
        desc: "Auténtico Hanafuda Koi-Koi de 48 cartas neo-ukiyo-e sobre tatami Edo con barajado verificable SHA-256 Fair Seed, IA de 3 niveles sin trampas, radar de 10 yaku, insignias 1-12 y cero anuncios en partida.",
      },
      numdraft: {
        appName: "NumDraft: Test Psicotécnicos",
        chip: "Test 2 Min y Borrador",
        cat: "Educación · Cálculo Numérico y Tablas 4×3",
        desc: "Entrenador offline sin cuenta de test psicotécnicos numéricos y tablas 4×3 con borrador táctil translúcido (35 % tinta fantasma), motor verificado 10×32 sin erratas, regla de 60 s y cero anuncios al resolver.",
      },
    },
    principlesH2: "Principios de Ingeniería del Estudio",
    principlesSub: "Cada app que lanzamos cumple tres estándares técnicos y éticos innegociables.",
    principles: [
      ["100 % Persistencia Local", "Fotos, horarios, series de gimnasio, recibos de ahorro y partidas viven en SQLite local sin cuentas, sin inicios de sesión y con copia de seguridad JSON gratuita."],
      ["100 % Gratis · Cero Muros", "Nunca bloqueamos funciones clave tras muros de pago. Todas las apps son 100 % gratis ($0), financiadas de forma transparente con Google AdMob apto para todo público (G)."],
      ["Diseño Offline Primero", "Semillas diarias deterministas, temporizadores precisos con pantalla bloqueada, modo daltónico de alto contraste y cero CLS incluso en modo avión."],
    ],
    footerTagline: "Hub oficial de 15 apps, 9 herramientas web interactivas gratis, políticas de privacidad transparentes y soporte directo para iOS y Android.",
    footerColApps: "Las 15 Apps",
    footerColPrivacy: "Privacidad y Contacto",
  },
  de: {
    title: "DevLuce App Studio — 15 Gratis-Apps & Web-Tools",
    desc: "Entdecke alle 15 datenschutzfreundlichen iOS- & Android-Apps von DevLuce App Studio – plus 9 kostenlose interaktive Web-Tools ohne Login.",
    ogDesc: "Ehrliche, 100 % kostenlose iOS- und Android-Tools: Einstellungstest-Mathetrainer mit Finger-Schmierzettel, Hanafuda Koi-Koi mit SHA-256 Fair Seed, Foil-Booster-Pack Auto-Kampf RPG, Keramik-Perlen-Farbsortierspiel, Blind Ranking & 16er-Turnier, 60fps Retro-Kamera, Lern-, Haushalts- & Fitness-Logs sowie Offline-Spiele.",
    twDesc: "15 kostenlose Datenschutz-Apps für iOS & Android plus 9 interaktive Browser-Tools ohne Login.",
    navAria: "Hauptnavigation",
    navTools: "Gratis Web-Tools",
    navApps: "Alle 15 Apps",
    navSupport: "Support",
    heroH1: "Ehrliches App-Handwerk. 100 % gratis.",
    heroLead: "DevLuce App Studio baut 15 schnelle, datenschutzfreundliche iOS- und Android-Apps – vom Einstellungstest-Mathetrainer mit Finger-Schmierzettel und fairen SHA-256 Hanafuda Koi-Koi Kartenspiel über das Foil-Booster-Pack & 2×3-Squad-RPG, Großschrift-Keramik-Perlen-Sortierspiel, Blind Ranking & 16er-Turnier und 60fps-Live-Retro-Kamera bis zu Foto-, Spar-, Lern-, Gym- & Putz-Tools sowie Offline-Spielen. 100 % kostenlos, lokal gespeichert und ohne Kontozwang.",
    dossier: [
      ["15 Apps", "iOS 15.1+ & Android 10+"],
      ["$0", "Dauerhaft 100 % Gratis"],
      ["100%", "Lokale SQLite-Daten"],
      ["9 Tools", "Mathe-Check, Hanafuda & Mehr"],
    ],
    catalogHead: "Studio-Katalog · 15 Aktive Apps",
    toolsH2: "9 Kostenlose Interaktive Web-Tools & Demos",
    toolsSub: "Laufen direkt im Browser ohne Anmeldung – mit exakt denselben Engines wie unsere iOS- und Android-Apps.",
    spotlights: {
      loadrack: {
        badge: "Interaktiver Web-Rechner",
        title: "LoadRack — IWF-Scheiben, Aufwärmrampe & 1RM",
        desc: "Visualisiere IWF-Farbscheiben je Seite in kg oder lb (20/15/10 kg & 45/35/25 lb Stangen), berechne 3–4-stufige Aufwärmrampen und schätze dein Epley-1RM sofort.",
        cta: "Scheibenrechner öffnen",
      },
      peakdeck: {
        badge: "Spielbares Fair-Deck des Tages",
        title: "PeakDeck — Tägliches Hochformat-TriPeaks",
        desc: "Spiele den heutigen mathematisch geprüften, 100 % lösbaren TriPeaks-Solitär-Seed sofort im Browser – mit 5er-Kombo-Jokern, 3× Gratis-Undo und 4-Farben-Blatt.",
        cta: "Gratis Tages-Demo spielen",
      },
      neatloop: {
        badge: "Interaktiver Putzplan-Generator",
        title: "NeatLoop — Putzplan & NL1-Code",
        desc: "Erstelle in Sekunden deinen Studio-, Paar- oder Familien-Putzplan und exportiere einen bit-identischen Offline-NL1:-Code direkt in die NeatLoop-App.",
        cta: "Putzplan-Generator öffnen",
      },
      retrohue: {
        badge: "1-Tap HTML5 Canvas Editor · 0 Uploads",
        title: "RetroHue — 10 Retro-Filter & Lichtlecks",
        desc: "Bearbeite lokale Fotos direkt im Browser mit allen 10 originalen RetroHue-Looks, Intensitätsregler, Korn, Warm-/Prisma-Lichtlecks und ’98-Datumsstempel – ohne Upload und ohne Wasserzeichen.",
        cta: "1-Tap Retro-Editor öffnen",
      },
      blindslot: {
        badge: "Daily Blind 5 + 16er-Turnier & S–D Tier PNG",
        title: "BlindSlot — Blind Ranking & 16er-Turnier",
        desc: "Spiele das heutige Daily Blind 5 mit 1×-Tausch, fordere Freunde per serverfreiem ?d=-Link mit Match-% heraus oder erstelle ein 16er-Turnier mit S–D-Tier-List-PNG.",
        cta: "Blind Ranking & Turnier öffnen",
      },
      glazesort: {
        badge: "30-Sek. Tages-Demo · 9:16-Stempel PNG",
        title: "GlazeSort — Keramik-Perlen Farbsortier-Demo",
        desc: "Spiele das heutige Morgen-Aufwärmen (5 Farben) mit demselben mulberry32-Seed wie in der App – mit Okabe-Ito-Relief-Symbolen, Sicherem Rücksprung und 9:16-Porzellanstempel-PNG.",
        cta: "30-Sek.-Demo spielen",
      },
      foilclash: {
        badge: "3 Foil-Packs · 2×3-Squad & 4v4 Auto-Kampf",
        title: "FoilClash — 3-Pack Foil & Auto-Kampf Demo",
        desc: "Reiße 3 Gratis-Foil-Packs auf (60/27/10/3 %-Raten + Episch+-Garantie in der Demo), stelle dein 2×3-Synergie-Squad auf, starte den 4v4-Kampf und lade deine 9:16 Prism-Karte als PNG.",
        cta: "3 Gratis-Foil-Packs öffnen",
      },
      akefuda: {
        badge: "1 Runde Koi-Koi · SHA-256 Fair-Seed-Nachweis",
        title: "AkeFuda — 48-Karten Hanafuda Koi-Koi Demo",
        desc: "Spiele 1 kostenlose Runde Hanafuda Koi-Koi auf hellem Edo-Tatami mit App-identischem mulberry32- & WebCrypto-SHA-256-Nachweis, Live-Yaku-Radar und 9:16-Schriftrollen-PNG.",
        cta: "1 Runde Hanafuda spielen",
      },
      numdraft: {
        badge: "2-Min 5-Fragen-Check · 35 % Geister-Tinte",
        title: "NumDraft — Einstellungstest Mathe & Schmierzettel",
        desc: "Teste 5 deterministische mulberry32-Mathe- & 4×3-Tabellenaufgaben im Browser mit halbtransparentem Finger-Schmierzettel (35 % Geister-Tinte), 60s-Tempolineal, Perzentil und 9:16-Ergebniskarte PNG.",
        cta: "Gratis 2-Min-Check starten",
      },
    },
    portfolioH2: "Gesamtes Studio-Portfolio (15 Aktive Apps)",
    portfolioSub: "Jede App ist 100 % kostenlos ohne Cloud-Konto, speichert lokal auf deinem Gerät und bietet klare Datenschutz- und Support-Seiten.",
    statusLive: "LIVE · iOS & Android",
    statusReview: "Store-Prüfung",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · Interaktives Web-Tool",
    statusTfDemo: "TestFlight · Gratis Web-Demo",
    statusTfSched: "TestFlight · Web-Putzplan-Tool",
    statusTfEditor: "TestFlight · 1-Tap Web-Editor",
    statusTfBlind: "TestFlight · 2-Modi Web-Tool",
    statusTfGlaze: "TestFlight · 30-Sek.-Demo",
    statusTfFoil: "Bald verfügbar · 3-Pack-Demo",
    statusTfAke: "Bald verfügbar · 1-Runde-Demo",
    statusTfNum: "Bald verfügbar · 2-Min Web-Check",
    openPage: "Offizielle Seite",
    tryTool: "Gratis Tool testen",
    playDemo: "Gratis Demo spielen",
    openSched: "Putzplan-Generator",
    openEditor: "1-Tap Web-Editor",
    openBlind: "Blind 5 & 16er-Turnier",
    openGlaze: "30-Sek.-Demo spielen",
    openFoil: "3 Gratis-Packs öffnen",
    openAke: "1 Runde Koi-Koi spielen",
    openNum: "2-Min Mathe-Check starten",
    apps: {
      swipeclean: {
        appName: "SwipeClean: Fotos Aufräumen",
        chip: "Foto-Cleaner",
        cat: "Dienstprogramme · Wisch-Foto-Cleaner",
        desc: "Schaffe Gigabyte Speicherplatz mit monatsweisem Wischen, lokaler 64-Bit-dHash-Gruppierung ähnlicher Fotos, Video-Vorschau und sofortigem SQLite-Autosave.",
      },
      crowngrid: {
        appName: "CrownGrid: Logikrätsel Täglich",
        chip: "LIVE · Logikrätsel",
        cat: "Spiele · Tägliches Regionen-Logikrätsel",
        desc: "Tägliches 1-Minuten-Damen-Logikrätsel mit geprüfter eindeutiger Lösung, 6-stufigen Erklär-Hinweisen, spoilerfreien Karten und Freunde-Duellen ohne Konto. Jetzt im App Store & bei Google Play.",
      },
      zeroslip: {
        appName: "ZeroSlip — No-Buy Spar-Beleg",
        chip: "Spar-Beleg",
        cat: "Finanzen · No-Buy-Beleg-Challenge",
        desc: "Drucke einen Thermobeleg für alles, was du nicht gekauft hast: 10-Sekunden-Vorlagen, 24h-Kaufpause-Tresor, 7-Zeilen-Heatmap mit 4 Ausnahmetagen und null Bankanbindung.",
      },
      studyblock: {
        appName: "StudyBlock: Gratis Lerntimer",
        chip: "10-Min-Plan",
        cat: "Bildung · 3-Sek-Lerntimer & 10-Min-Plan",
        desc: "Kontofreier 3-Sekunden-Lerntimer mit automatisch gefülltem 24h×10-Min-Fachraster, Bücherregal-Fortschritt, 9:16-Karten, Hintergrund-Timer und kostenlosem JSON/CSV-Backup.",
      },
      piprelic: {
        appName: "PipRelic: Würfel-Roguelike",
        chip: "Würfel-Roguelike",
        cat: "Spiele · Offline Würfel-Synergie-Builder",
        desc: "Wirf 5 Würfel mit Fair-RNG, ±1-Augen-Taktik, Runde-4-Schmiede und 28 Relikten in 0,12s-Kettenreaktionen – 100 % offline und ohne Werbung im Spielzug.",
      },
      ricoflux: {
        appName: "RicoFlux: Brick Roguelike",
        chip: "Brick Roguelike",
        cat: "Spiele · Winkel-Abprall Brick-Roguelike",
        desc: "Starte Welle 1 mit 12 Bällen bei 60fps, ziele per 2-fach-Abpralllinie, kombiniere 24 Skills aus 4 Rollen und nutze Schnellrückruf – null Herzen, null Spielfeld-Werbung.",
      },
      loadrack: {
        appName: "LoadRack: Gym Log & Scheiben",
        chip: "Web-Scheibenrechner",
        cat: "Gesundheit & Fitness · IWF-Rechner & Gym Log",
        desc: "Kontofreies Offline-Krafttrainings-Logbuch in 6 Sprachen mit Ghost-Prefill, Einhand-Tasten (-5/-2,5/+2,5/+5 kg), automatischem -15s/+30s-Timer, 33-Pfad-Muskel-Heatmap und Live-Web-Rechner.",
      },
      peakdeck: {
        appName: "PeakDeck: TriPeaks Solitär",
        chip: "Web Tages-Demo",
        cat: "Spiele · Einhändiges Hochformat-TriPeaks",
        desc: "Hochformat-TriPeaks mit 100 % lösbaren Fair-Decks, 6 skulptierten 7-Spalten-Layouts, 5er-Kombo-Jokern und spielbarem Tages-Seed direkt im Browser.",
      },
      neatloop: {
        appName: "NeatLoop: Putzplan & Haushalt",
        chip: "Web-Putzplan",
        cat: "Lifestyle · Entspannter Raum-Putzplan",
        desc: "100 % kostenloser Offline-Putzplan mit unbegrenzten Räumen, 3-Sek-Vorlagen, automatischen 5/15/30-Min-Sprints, kostenloser Urlaubspause, 6 Sprachen und Web-NL1-Generator.",
      },
      retrohue: {
        appName: "RetroHue: Retro Filter Kamera",
        chip: "1-Tap Retro-Editor",
        cat: "Foto & Video · 60fps Live-Retro-Filter-Kamera",
        desc: "100 % kostenlose 60fps-Live-Retro-Fotokamera, 30fps-Retro-Videokamera und 1-Tap-Fotoeditor mit nativer 64³-3D-LUT-GPU-Engine: 10 originale Looks, Korn, Lichtlecks und ’98-Datum ohne Wasserzeichen.",
      },
      blindslot: {
        appName: "BlindSlot: Blind Ranking Spiel",
        chip: "Blind 5 & 16er-Cup",
        cat: "Unterhaltung · Blind Ranking, 16er-Turnier & Tier List",
        desc: "Keine Werbung im Zug! Spiele Daily Blind 5, Blind 10 & 16er-Turnier mit 1-Tap-S–D-Tier-List, 45 Decks, unbegrenzten Fotodecks, 9:16-Risografie-Postern und ?d=-Vergleichscodes.",
      },
      glazesort: {
        appName: "GlazeSort: Perlen Farbsortier",
        chip: "30-Sek. Perlen-Demo",
        cat: "Spiele · Großschrift Keramik-Perlen Sortierspiel",
        desc: "Große glasierte Keramik-Perlen in 10 Okabe-Ito-Farben mit Relief-Symbolen, 100 % lösbare Boards, Sicherer Rücksprung, 3-Stufen Morgen-Kurs, ohne Timer & null Werbung im Level.",
      },
      foilclash: {
        appName: "FoilClash: Pack & Squad RPG",
        chip: "3-Pack Foil-Demo",
        cat: "Spiele · Foil-Booster-Packs & 2×3 Auto-Kampf RPG",
        desc: "Öffne Foil-Booster-Packs auf einer Samtmatte, sammle 96 Prism-Wappen mit 60/27/10/3 %-Raten & 5-Pack-Garantie, stelle 2×3-Synergie-Squads auf und meistere 50 Wellen – 100 % gratis offline.",
      },
      akefuda: {
        appName: "AkeFuda: Hanafuda Koi-Koi",
        chip: "1-Runde Hanafuda",
        cat: "Spiele · Faires Edo Hanafuda Koi-Koi",
        desc: "Authentisches 48-Karten-Hanafuda Koi-Koi auf hellem Edo-Tatami mit nachprüfbarem SHA-256 Fair Seed, fairer 3-Stufen-KI ohne Kartenblick, Live-Yaku-Radar, Monatszahlen 1-12 und null Werbung im Spiel.",
      },
      numdraft: {
        appName: "NumDraft: Einstellungstest",
        chip: "2-Min Mathe-Check",
        cat: "Bildung · Zahlenlogik & 4×3-Tabellen-Trainer",
        desc: "Kontofreier Offline-Mathe- & Tabellen-Trainer mit halbtransparentem 1-Tap-Finger-Schmierzettel (35 % Geister-Tinte), geprüftem 10×32-Generator ohne Tippfehler, 60s-Lineal und null Werbung beim Lösen.",
      },
    },
    principlesH2: "Studio-Entwicklungsprinzipien",
    principlesSub: "Jede App, die wir veröffentlichen, folgt drei verbindlichen Technik- und Ethik-Standards.",
    principles: [
      ["100 % Lokale Datenhaltung", "Fotos, Lernpläne, Trainingssätze, Sparbelege und Spielstände bleiben lokal in SQLite auf deinem Gerät – ohne Konto und mit kostenlosem JSON-Backup."],
      ["100 % Gratis · Keine Bezahlschranken", "Wir verstecken keine Kernfunktionen hinter Bezahlschranken. Jede App ist dauerhaft kostenlos ($0), transparent finanziert durch familienfreundliches Google AdMob (G)."],
      ["Offline-First-Handwerk", "Deterministische Tages-Seeds, präzise Hintergrund-Timer, farbenblindenfreundliche Kontraste und Zero-CLS-Layouts funktionieren selbst im Flugmodus zuverlässig."],
    ],
    footerTagline: "Offizieller 15-Apps-Hub, 9 kostenlose interaktive Web-Tools, transparente Datenschutzerklärungen und direkter Support für iOS und Android.",
    footerColApps: "Alle 15 Apps",
    footerColPrivacy: "Datenschutz & Kontakt",
  },
  "zh-hant": {
    title: "DevLuce App Studio — 15 款免費本機隱私 App 與網頁工具",
    desc: "探索 DevLuce App Studio 15 款 100% 免費本機 iOS 與 Android App，以及 NumDraft 數理診斷、AkeFuda 花札、箔卡拆包等 9 款免費網頁工具。",
    ogDesc: "誠實且 100% 免費的 iOS 與 Android 工具：內建螢幕手寫草稿紙的數理邏輯適性測驗、SHA-256 公正配牌花札來來、箔卡拆包小隊自動戰鬥 RPG、大字體陶瓷珠分類拼圖、盲排與 16 強錦標賽、60fps 即時復古濾鏡相機、學習、居家、重訓紀錄與離線策略遊戲。",
    twDesc: "15 款隱私優先免費 App ＋ 9 款免登入瀏覽器互動網頁工具。",
    navAria: "主要導覽",
    navTools: "免費網頁工具",
    navApps: "全部 15 款 App",
    navSupport: "支援",
    heroH1: "誠實的行動工藝。永久 100% 免費。",
    heroLead: "DevLuce App Studio 打造 15 款快速、隱私優先的 iOS 與 Android App——涵蓋內建螢幕手寫草稿紙的數理邏輯適性測驗、SHA-256 公正種子花札來來、箔卡補充包 2×3 自動戰鬥 RPG、大字體陶瓷珠顏色分類拼圖、盲排與 16 強錦標賽、60fps 即時復古濾鏡相機、相片清理、省錢、學習、重訓、打掃與離線策略遊戲，全數 100% 免費、本機 SQLite 儲存且免強制登入。",
    dossier: [
      ["15 款 App", "iOS 15.1+ 與 Android 10+"],
      ["$0", "永久 100% 免費"],
      ["100%", "本機 SQLite 隱私儲存"],
      ["9 款工具", "數理・花札・箔卡・陶瓷珠・盲排"],
    ],
    catalogHead: "工作室目錄 · 15 款上架與測試 App",
    toolsH2: "免登入立即體驗 9 款免費互動網頁工具",
    toolsSub: "與 iOS / Android App 採用相同核心引擎，打開瀏覽器即可零延遲使用。",
    spotlights: {
      loadrack: {
        badge: "互動網頁計算機",
        title: "LoadRack — IWF 槓片、暖身組與 1RM",
        desc: "即時視覺化單邊 IWF 7 色槓片（支援 kg/lb 與 20/15/10 kg、45/35/25 lb 槓鈴），自動算出 3–4 階段暖身斜坡與 Epley 1RM。",
        cta: "開啟免費槓片計算機",
      },
      peakdeck: {
        badge: "今日必有解牌局免費試玩",
        title: "PeakDeck — 直式每日三峰接龍",
        desc: "立即在瀏覽器暢玩經數學驗證 100% 必有解的今日公平三峰接龍種子——內建 5 連擊免費萬用牌、3 次免費復原與四色花色輔助。",
        cta: "免費試玩每日牌局",
      },
      neatloop: {
        badge: "互動打掃排程產生器",
        title: "NeatLoop — 房間清潔週期與 NL1",
        desc: "幾秒內建立套房、雙人或家庭專屬打掃排程，並匯出與 NeatLoop App 位元一致的離線 NL1: 代碼一鍵匯入。",
        cta: "開啟打掃排程產生器",
      },
      retrohue: {
        badge: "一鍵 HTML5 Canvas 修圖 · 零上傳",
        title: "RetroHue — 10 款復古濾鏡與漏光",
        desc: "免上傳伺服器，在瀏覽器直接套用全部 10 款原創 RetroHue 色調、即時強度、顆粒、暖色／稜鏡漏光與發光 ’98 日期印記，零浮水印下載。",
        cta: "開啟一鍵復古修圖器",
      },
      blindslot: {
        badge: "Daily Blind 5 + 16 強錦標賽與 S–D 層級表",
        title: "BlindSlot — 盲排排行榜與 16 強錦標賽",
        desc: "免登入暢玩今日 Daily Blind 5 與 1 次交換、免伺服器 ?d= 好友同序反駁連結（一致率 % 比較），或進行 16 強淘汰賽並匯出 9:16 S–D 層級表 PNG。",
        cta: "開啟盲排與 16 強網頁工具",
      },
      glazesort: {
        badge: "30 秒每日暖身 5 色・9:16 青瓷印章 PNG",
        title: "GlazeSort — 陶瓷珠顏色分類免費試玩",
        desc: "與手機 App 採用相同 mulberry32 種子，免登入 30 秒試玩今日晨間暖身 5 色盤面——內建 Okabe-Ito 浮雕紋樣、安全分歧回溯與 9:16 青瓷印章 PNG 下載。",
        cta: "開啟 30 秒免費試玩",
      },
      foilclash: {
        badge: "3 包箔卡拆包・2×3 小隊與 4v4 戰鬥",
        title: "FoilClash — 3 包箔卡與自動戰鬥試玩",
        desc: "滑動撕開 3 包免費箔卡（60/27/10/3% 透明機率與試玩 Epic+ 保底），在絲絨墊配置 2×3 陣營羈絆展開 4v4 自動戰鬥並下載 9:16 稜鏡收藏卡 PNG。",
        cta: "立即撕開 3 包免費箔卡",
      },
      akefuda: {
        badge: "1 局免費花札來來・SHA-256 48 牌驗證",
        title: "AkeFuda — 江戶榻榻米花札來來免費試玩",
        desc: "與手機 App 同步 mulberry32 與 WebCrypto SHA-256 公正種子，免登入免費試玩 1 局 48 張新浮世繪花札來來，含金箔配對發光、即時 10 大役種雷達與 9:16 浮世繪卷軸 PNG。",
        cta: "免費試玩 1 局花札來來",
      },
      numdraft: {
        badge: "2 分鐘 5 題數理診斷・35% 柔和筆跡草稿紙",
        title: "NumDraft — 數理邏輯適性測驗與手寫草稿紙",
        desc: "與手機 App 同步 mulberry32 數學引擎，免登入 2 分鐘試做 5 題數理與 4×3 數據表判讀，支援半透明螢幕手寫草稿紙（收合保留 35% 筆跡）、60 秒配速條與 9:16 成績單 PNG。",
        cta: "立即開始 2 分鐘免費診斷",
      },
    },
    portfolioH2: "工作室完整產品陣容（15 款 App）",
    portfolioSub: "每一款皆為 100% 免費、免雲端帳號、本機儲存，並提供透明的隱私權政策與支援文件。",
    statusLive: "已上架 · iOS & Android",
    statusReview: "商店審核中",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · 免費網頁計算機",
    statusTfDemo: "TestFlight · 免費網頁試玩",
    statusTfSched: "TestFlight · 網頁排程工具",
    statusTfEditor: "TestFlight · 一鍵網頁修圖",
    statusTfBlind: "TestFlight · 雙模式網頁工具",
    statusTfGlaze: "TestFlight · 30 秒免費試玩",
    statusTfFoil: "即將推出 · 3 包免費試玩",
    statusTfAke: "即將推出 · 1 局免費花札試玩",
    statusTfNum: "即將推出 · 2 分鐘免費診斷",
    openPage: "官方頁面",
    tryTool: "試用免費工具",
    playDemo: "免費網頁試玩",
    openSched: "排程產生器",
    openEditor: "一鍵網頁修圖",
    openBlind: "盲排 5 與 16 強",
    openGlaze: "30 秒免費試玩",
    openFoil: "3 包免費試玩",
    openAke: "免費試玩 1 局花札",
    openNum: "2 分鐘免費數理診斷",
    apps: {
      swipeclean: {
        appName: "SwipeClean — 免費滑動照片清理",
        chip: "照片清理",
        cat: "工具程式 · 滑動照片清理",
        desc: "按月滑動釋放數 GB 空間，本機 64-bit dHash 自動分組相似連拍並推薦最佳照片，支援大影片時間軸預覽與即時 SQLite 自動儲存。",
      },
      crowngrid: {
        appName: "CrownGrid — 每日皇冠邏輯謎題",
        chip: "已上架 · 邏輯謎題",
        cat: "遊戲 · 每日色塊邏輯謎題",
        desc: "1 分鐘全球每日皇后邏輯謎題，保證唯一解、6 步驟推理解說提示、無劇透分享卡與免帳號好友計時對戰。已於 App Store 與 Google Play 上架。",
      },
      zeroslip: {
        appName: "ZeroSlip — 無消費省錢收據",
        chip: "無消費收據",
        cat: "財經 · 無消費感熱紙收據挑戰",
        desc: "把忍住沒花的錢印成感熱紙收據。內建 10 秒一鍵按鈕、24 小時冷靜金庫、每月 4 次免費豁免日 7 列熱圖，免綁銀行卡。",
      },
      studyblock: {
        appName: "StudyBlock — 免費專注讀書計時器",
        chip: "10 分鐘課表",
        cat: "教育 · 3 秒讀書計時器與 10 分鐘課表",
        desc: "免帳號 3 秒開始專注計時，自動填滿 24 小時 × 10 分鐘螢光筆科目時間表、累積讀書書架、9:16 分享卡與免費 JSON/CSV 備份。",
      },
      piprelic: {
        appName: "PipRelic — 骰子肉鴿策略",
        chip: "骰子肉鴿",
        cat: "遊戲 · 離線骰子遺物連鎖構築",
        desc: "Fair-RNG 防重複 5 顆骰子、±1 點數微調、第 4 回合骰面鍛造與 28 種遺物 0.12 秒連鎖點燃——100% 離線且回合中零廣告。",
      },
      ricoflux: {
        appName: "RicoFlux — 打磚塊肉鴿彈幕",
        chip: "打磚塊肉鴿",
        cat: "遊戲 · 角度反彈打磚塊肉鴿",
        desc: "60fps 陶瓷場地開局 12 顆彈球、二段反彈瞄準線、4 定位 24 種彈幕技能與一鍵回收（Fast-Recall）——零體力牆、遊玩畫面零廣告。",
      },
      loadrack: {
        appName: "LoadRack — 重訓紀錄與槓片計算機",
        chip: "網頁槓片計算",
        cat: "健康與健身 · IWF 槓片、暖身組與重訓紀錄",
        desc: "支援 6 語言免登入離線重訓日誌：上次紀錄預填、單手微調鍵（-5/-2.5/+2.5/+5 kg）、自動啟動 -15s/+30s 零誤差計時器、33 路徑解剖學肌群熱力圖與網頁計算機。",
      },
      peakdeck: {
        appName: "PeakDeck — 三峰接龍單人紙牌",
        chip: "網頁每日試玩",
        cat: "遊戲 · 單手直式三峰接龍紙牌",
        desc: "單手直式三峰接龍，數學驗證 100% 必有解公平牌局、6 種 7 欄山峰牌陣、5 連擊免費萬用牌，直接在瀏覽器試玩今日公平種子。",
      },
      neatloop: {
        appName: "NeatLoop — 打掃排程與家事清單",
        chip: "網頁打掃產生器",
        cat: "生活風格 · 零罪惡感房間清潔追蹤",
        desc: "無上限房間 100% 免費離線打掃追蹤器：3 秒套房／雙人／家庭範本、5/15/30 分鐘自動清潔衝刺、免費休假暫停、6 語言介面與網頁 NL1 排程產生器。",
      },
      retrohue: {
        appName: "RetroHue — 即時復古濾鏡與底片相機",
        chip: "一鍵網頁修圖",
        cat: "照片與影片 · 60fps 即時復古濾鏡相機",
        desc: "原生 64³ 3D LUT GPU 引擎驅動，支援 60fps 拍照、30fps 復古濾鏡錄影與相簿一鍵修圖：10 款原創底片色調、顆粒、暖色／稜鏡漏光與 ’98 日期印記，零浮水印 100% 免費。",
      },
      blindslot: {
        appName: "BlindSlot — 盲排排行榜與 16 強錦標賽",
        chip: "盲排 5 與 16 強",
        cat: "娛樂 · 盲排排行榜・16 強淘汰賽・層級表",
        desc: "遊玩過程零廣告！支援 Daily Blind 5、Blind 10、16 強錦標賽與一鍵 S–D 層級表、45 款原創牌組、無限相簿照片自訂牌組、9:16 海報與離線 ?d= 同序反駁挑戰。",
      },
      glazesort: {
        appName: "GlazeSort — 陶瓷珠顏色分類益智拼圖",
        chip: "30 秒陶瓷珠試玩",
        cat: "遊戲 · 大字體與浮雕紋樣陶瓷珠顏色分類",
        desc: "大顆窯燒陶瓷珠搭配 10 種 Okabe-Ito 釉色與立體浮雕紋樣、100% 必有解公平關卡、安全分歧回溯、晨間 3 關每日課程、不限時且中途零強制廣告。",
      },
      foilclash: {
        appName: "FoilClash — 箔卡拆包小隊自動戰鬥",
        chip: "3 包箔卡試玩",
        cat: "遊戲 · 箔卡補充包拆包・2×3 自動戰鬥 RPG",
        desc: "在午夜絲絨墊上滑動撕開箔卡包，收集 96 種稜鏡徽章（60/27/10/3% 透明機率與每 5 包保底 Epic+），組建 2×3 陣營羈絆小隊突破 50 波次，戰鬥中途零廣告 100% 免費離線。",
      },
      akefuda: {
        appName: "AkeFuda — 花札來來・免費離線公正配牌",
        chip: "1 局花札試玩",
        cat: "遊戲 · SHA-256 公正配牌江戶花札來來",
        desc: "以 SHA-256 公正種子驗證 48 張牌序零作弊的正統江戶榻榻米花札來來：48 張新浮世繪向量花札、梅竹松三階零偷看 AI、即時 10 大役種雷達、每日 12 月戰與對局中零廣告。",
      },
      numdraft: {
        appName: "NumDraft — 數理邏輯適性測驗免費題庫",
        chip: "2 分鐘數理診斷",
        cat: "教育 · 免註冊數理邏輯與 4×3 圖表判讀",
        desc: "免註冊免付費牆的離線數理與圖表判讀適性測驗：一鍵半透明螢幕手寫草稿紙（收合保留 35% 筆跡）、10 大題型 × 32 種變體零誤植數學引擎、60 秒尺規配速條與作答中零廣告。",
      },
    },
    principlesH2: "工作室工程原則",
    principlesSub: "我們打造的每一款 App 都嚴守三項絕不妥協的技術與誠信標準。",
    principles: [
      ["100% 本機持久化儲存", "照片、讀書時間表、重訓組數、省錢收據與遊戲進度全部儲存在手機本機 SQLite，免註冊帳號並支援免費 JSON 備份。"],
      ["100% 免費・零付費牆", "絕不把核心功能鎖在付費牆後。每一款 App 皆 100% 免費（$0），僅由全齡安全（G 級）Google AdMob 透明支持營運。"],
      ["離線優先工藝", "決定論每日種子、鎖定螢幕零誤差計時器、高對比色盲輔助與 Zero-CLS 版面，讓飛航模式下也能即開即用。"],
    ],
    footerTagline: "官方 15 款 App 總覽中心、9 款免費互動網頁工具、透明隱私權政策與 iOS / Android 直接支援。",
    footerColApps: "全部 15 款 App",
    footerColPrivacy: "隱私權與聯絡",
  },
};

const APP_META = [
  { slug: "swipeclean", name: "SwipeClean", schemaCat: "UtilitiesApplication", catGroup: "utilities", hasTool: false, btnClass: "btn--swipeclean", statusType: "review", ctaKey: "openPage", hasStore: false },
  { slug: "crowngrid", name: "CrownGrid", schemaCat: "GameApplication", catGroup: "games", hasTool: false, btnClass: "btn--crowngrid", statusType: "live", ctaKey: "openPage", hasStore: true },
  { slug: "zeroslip", name: "ZeroSlip", schemaCat: "FinanceApplication", catGroup: "utilities", hasTool: false, btnClass: "btn--zeroslip", statusType: "tf", ctaKey: "openPage", hasStore: false },
  { slug: "studyblock", name: "StudyBlock", schemaCat: "EducationApplication", catGroup: "utilities", hasTool: false, btnClass: "btn--studyblock", statusType: "tf", ctaKey: "openPage", hasStore: false },
  { slug: "piprelic", name: "PipRelic", schemaCat: "GameApplication", catGroup: "games", hasTool: false, btnClass: "btn--piprelic", statusType: "tf", ctaKey: "openPage", hasStore: false },
  { slug: "ricoflux", name: "RicoFlux", schemaCat: "GameApplication", catGroup: "games", hasTool: false, btnClass: "btn--ricoflux", statusType: "tf", ctaKey: "openPage", hasStore: false },
  { slug: "loadrack", name: "LoadRack", schemaCat: "HealthApplication", catGroup: "utilities", hasTool: true, btnClass: "btn--loadrack", statusType: "tfTool", ctaKey: "tryTool", hasStore: false },
  { slug: "peakdeck", name: "PeakDeck", schemaCat: "GameApplication", catGroup: "games", hasTool: true, btnClass: "btn--peakdeck", statusType: "tfDemo", ctaKey: "playDemo", hasStore: false },
  { slug: "neatloop", name: "NeatLoop", schemaCat: "LifestyleApplication", catGroup: "utilities", hasTool: true, btnClass: "btn--neatloop", statusType: "tfSched", ctaKey: "openSched", hasStore: false },
  { slug: "retrohue", name: "RetroHue", schemaCat: "PhotographyApplication", catGroup: "utilities", hasTool: true, btnClass: "btn--retrohue", statusType: "tfEditor", ctaKey: "openEditor", hasStore: false },
  { slug: "blindslot", name: "BlindSlot", schemaCat: "EntertainmentApplication", catGroup: "utilities", hasTool: true, btnClass: "btn--blindslot", statusType: "tfBlind", ctaKey: "openBlind", hasStore: false },
  { slug: "glazesort", name: "GlazeSort", schemaCat: "GameApplication", catGroup: "games", hasTool: true, btnClass: "btn--glazesort", statusType: "tfGlaze", ctaKey: "openGlaze", hasStore: false },
  { slug: "foilclash", name: "FoilClash", schemaCat: "GameApplication", catGroup: "games", hasTool: true, btnClass: "btn--foilclash", statusType: "tfFoil", ctaKey: "openFoil", hasStore: false },
  { slug: "akefuda", name: "AkeFuda", schemaCat: "GameApplication", catGroup: "games", hasTool: true, btnClass: "btn--akefuda", statusType: "tfAke", ctaKey: "openAke", hasStore: false },
  { slug: "numdraft", name: "NumDraft", schemaCat: "EducationalApplication", catGroup: "utilities", hasTool: true, btnClass: "btn--numdraft", statusType: "tfNum", ctaKey: "openNum", hasStore: false },
];

export function renderHubPage(langKey) {
  const L = HUB_LOCALE[langKey];
  const U = UI_COMMON[langKey];
  const F = HUB_FILTER_UI[langKey] || HUB_FILTER_UI.en;
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("", langKey);
  const ogImg = langKey === "ko" ? `${SITE_ORIGIN}/swipeclean/assets/og-ko.jpg` : `${SITE_ORIGIN}/swipeclean/assets/og-en.jpg`;

  const statusPill = (type) => {
    if (type === "live") return `<span class="status-pill status-pill--live">${escHtml(L.statusLive)}</span>`;
    if (type === "review") return `<span class="status-pill status-pill--review">${escHtml(L.statusReview)}</span>`;
    if (type === "tfTool") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfTool)}</span>`;
    if (type === "tfDemo") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfDemo)}</span>`;
    if (type === "tfSched") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfSched)}</span>`;
    if (type === "tfEditor") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfEditor)}</span>`;
    if (type === "tfBlind") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfBlind)}</span>`;
    if (type === "tfGlaze") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfGlaze)}</span>`;
    if (type === "tfFoil") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfFoil)}</span>`;
    if (type === "tfAke") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfAke)}</span>`;
    if (type === "tfNum") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfNum)}</span>`;
    return `<span class="status-pill status-pill--tf">${escHtml(L.statusTf)}</span>`;
  };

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
          url: `${SITE_ORIGIN}/assets/icons/swipeclean.png`,
          width: 512,
          height: 512,
        },
        sameAs: ["https://github.com/DevLuce"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "whchoi000@gmail.com",
          availableLanguage: ALL_IN_LANGUAGE,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${canonUrl}#website`,
        url: canonUrl,
        name: "DevLuce App Studio",
        inLanguage: langObj.htmlLang,
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "ItemList",
        "@id": `${canonUrl}#apps`,
        name: L.portfolioH2,
        numberOfItems: APP_META.length,
        itemListElement: APP_META.map((a, idx) => {
          const item = {
            "@type": "SoftwareApplication",
            "@id": `${SITE_ORIGIN}/${a.slug}/#app`,
            name: L.apps[a.slug].appName,
            applicationCategory: a.schemaCat,
            operatingSystem: "iOS 15.1+, Android 10+",
            inLanguage: ALL_IN_LANGUAGE,
            url: fullUrl(a.slug, langKey),
            image: `${SITE_ORIGIN}/assets/icons/${a.slug}.png`,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
              ...(a.hasStore ? { availability: "https://schema.org/InStock" } : {}),
            },
          };
          if (a.slug === "crowngrid") {
            item.downloadUrl = [
              "https://apps.apple.com/app/id6841664173",
              "https://play.google.com/store/apps/details?id=com.devluce.crowngrid",
            ];
          }
          return { "@type": "ListItem", position: idx + 1, item };
        }),
      },
    ],
  };

  const quickChipsHtml = APP_META.map((a, idx) => {
    const fetchAttr = idx < 3 ? ' fetchpriority="high"' : "";
    return `            <a class="specimen-chip" href="${pagePath(a.slug, langKey)}">
              <img class="specimen-chip__icon" src="/assets/icons/${a.slug}-192.png" alt="${a.name} icon" width="192" height="192"${fetchAttr} />
              <div class="specimen-chip__body"><div class="specimen-chip__name">${a.name}</div><div class="specimen-chip__tag">${escHtml(L.apps[a.slug].chip)}</div></div>
            </a>`;
  }).join("\n");

  const cardsHtml = APP_META.map((a) => {
    const info = L.apps[a.slug];
    const appHref = pagePath(a.slug, langKey);
    const privHref = privacyPath(a.slug, langKey);
    const suppHref = supportPath(a.slug, langKey);
    const storeLinks =
      a.slug === "crowngrid"
        ? `              <a href="https://apps.apple.com/app/id6841664173" rel="noopener noreferrer">App Store</a>\n              <a href="https://play.google.com/store/apps/details?id=com.devluce.crowngrid" rel="noopener noreferrer">Google Play</a>\n`
        : "";
    return `          <article id="app-${a.slug}" class="app-card" data-app-cat="${a.catGroup}" data-has-tool="${a.hasTool ? "true" : "false"}">
            <div class="app-card__top">
              <img class="app-card__icon" src="/assets/icons/${a.slug}-192.png" alt="${a.name} icon" width="192" height="192" loading="lazy" />
              <div class="app-card__meta">
                <h3 class="app-card__title">${a.name}</h3>
                <div class="app-card__cat">${escHtml(info.cat)}</div>
                ${statusPill(a.statusType)}
              </div>
            </div>
            <p class="app-card__desc">${escHtml(info.desc)}</p>
            <div class="btn-group">
              <a class="btn ${a.btnClass}" href="${appHref}">${escHtml(L[a.ctaKey])}</a>
            </div>
            <div class="app-card__footer">
${storeLinks}              <a href="${privHref}">${escHtml(U.privacy)}</a>
              <a href="${suppHref}">${escHtml(U.support)}</a>
            </div>
          </article>`;
  }).join("\n\n");

  const principleSvgs = [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5c0-1.1 1.1-2 2.5-2s2.5.9 2.5 2-1.1 2-2.5 2-2.5.9-2.5 2 1.1 2 2.5 2 2.5-.9 2.5-2"/><path d="M12 5.5v13"/><path d="m4.5 4.5 15 15"/></svg>',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
  ];

  const principlesHtml = L.principles
    .map(
      ([heading, body], i) => `          <div class="principle-col">
            <div class="principle-col__head">
              <span class="principle-col__icon" aria-hidden="true">${principleSvgs[i]}</span>
              <h3>${escHtml(heading)}</h3>
            </div>
            <p>${escHtml(body)}</p>
          </div>`
    )
    .join("\n");

  const footerAppsHtml = APP_META.map(
    (a) => `            <a href="${pagePath(a.slug, langKey)}">${a.name}</a>`
  ).join("\n");

  const footerPrivacyHtml = APP_META.map(
    (a) => `            <a href="${privacyPath(a.slug, langKey)}">${a.name} ${escHtml(U.privacy)}</a>`
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(L.title)}</title>
  <meta name="description" content="${escHtml(L.desc)}" />
  <meta name="theme-color" content="#F7F8FA" />
  <meta name="google-site-verification" content="q7UaKq9YNbIY6PAWJCSX1yqnPh4crTgOBEl8P8Lsk4E" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/swipeclean-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/swipeclean-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(L.title)}" />
  <meta property="og:description" content="${escHtml(L.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:width" content="1024" />
  <meta property="og:image:height" content="500" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(L.title)}" />
  <meta name="twitter:description" content="${escHtml(L.twDesc)}" />
  <meta name="twitter:image" content="${ogImg}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/studio.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${hubPath(langKey)}">
        <span class="brand__monogram" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h6a7 7 0 0 1 0 14H5V5z"/><path d="M16 5v14h4"/></svg>
        </span>
        <span>DevLuce</span>
        <span class="brand__sub">App Studio</span>
      </a>
      <nav class="nav-links" aria-label="${escHtml(L.navAria)}">
        <a href="#interactive-tools">${escHtml(L.navTools)}</a>
        <a href="#portfolio">${escHtml(L.navApps)}</a>
        <a href="${pagePath("numdraft", langKey)}">NumDraft</a>
        <a href="${pagePath("akefuda", langKey)}">AkeFuda</a>
        <a href="mailto:whchoi000@gmail.com">${escHtml(L.navSupport)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="studio-hero">
      <div class="container studio-hero__grid">
        <div class="studio-hero__copy">
          <h1>${escHtml(L.heroH1)}</h1>
          <p class="lead">${escHtml(L.heroLead)}</p>
          <div class="hero-actions">
            <a class="btn btn--primary" href="#interactive-tools">${escHtml(F.heroCtaTools)}</a>
            <a class="btn btn--secondary" href="#portfolio">${escHtml(F.heroCtaApps)}</a>
          </div>
          <div class="studio-dossier" aria-label="${escHtml(L.principlesH2)}">
${L.dossier
  .map(
    ([v, lbl]) => `            <div class="studio-dossier__item">
              <span class="studio-dossier__val">${escHtml(v)}</span>
              <span class="studio-dossier__label">${escHtml(lbl)}</span>
            </div>`
  )
  .join("\n")}
          </div>
        </div>

        <aside class="specimen-panel" aria-label="${escHtml(L.catalogHead)}">
          <div class="specimen-panel__head">
            <span>${escHtml(L.catalogHead)}</span>
            <span class="tabular">2026</span>
          </div>
          <div class="specimen-grid-8">
${quickChipsHtml}
          </div>
        </aside>
      </div>
    </section>

    <section id="interactive-tools" class="section section--border" aria-labelledby="tools-heading">
      <div class="container">
        <div class="section-bar">
          <h2 id="tools-heading">${escHtml(L.toolsH2)}</h2>
          <p>${escHtml(L.toolsSub)}</p>
        </div>

        <div class="spotlight-grid">
          <article class="spotlight-card spotlight-card--loadrack">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/loadrack-192.png" alt="LoadRack icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--lr">${escHtml(L.spotlights.loadrack.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.loadrack.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.loadrack.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--loadrack" href="${pagePath("loadrack", langKey)}">${escHtml(L.spotlights.loadrack.cta)}</a>
            </div>
          </article>

          <article class="spotlight-card spotlight-card--peakdeck">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/peakdeck-192.png" alt="PeakDeck icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--pd">${escHtml(L.spotlights.peakdeck.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.peakdeck.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.peakdeck.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--peakdeck" href="${pagePath("peakdeck", langKey)}">${escHtml(L.spotlights.peakdeck.cta)}</a>
            </div>
          </article>

          <article class="spotlight-card spotlight-card--neatloop">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/neatloop-192.png" alt="NeatLoop icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--nl">${escHtml(L.spotlights.neatloop.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.neatloop.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.neatloop.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--neatloop" href="${pagePath("neatloop", langKey)}">${escHtml(L.spotlights.neatloop.cta)}</a>
            </div>
          </article>

          <article class="spotlight-card spotlight-card--retrohue">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/retrohue-192.png" alt="RetroHue icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--rh">${escHtml(L.spotlights.retrohue.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.retrohue.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.retrohue.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--retrohue" href="${pagePath("retrohue", langKey)}">${escHtml(L.spotlights.retrohue.cta)}</a>
            </div>
          </article>

          <article class="spotlight-card spotlight-card--blindslot">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/blindslot-192.png" alt="BlindSlot icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--bs">${escHtml(L.spotlights.blindslot.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.blindslot.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.blindslot.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--blindslot" href="${pagePath("blindslot", langKey)}">${escHtml(L.spotlights.blindslot.cta)}</a>
            </div>
          </article>

          <article class="spotlight-card spotlight-card--glazesort">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/glazesort-192.png" alt="GlazeSort icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--gs">${escHtml(L.spotlights.glazesort.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.glazesort.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.glazesort.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--glazesort" href="${pagePath("glazesort", langKey)}">${escHtml(L.spotlights.glazesort.cta)}</a>
            </div>
          </article>

          <article class="spotlight-card spotlight-card--foilclash">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/foilclash-192.png" alt="FoilClash icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--fc">${escHtml(L.spotlights.foilclash.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.foilclash.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.foilclash.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--foilclash" href="${pagePath("foilclash", langKey)}">${escHtml(L.spotlights.foilclash.cta)}</a>
            </div>
          </article>

          <article class="spotlight-card spotlight-card--akefuda">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/akefuda-192.png" alt="AkeFuda icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--af">${escHtml(L.spotlights.akefuda.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.akefuda.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.akefuda.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--akefuda" href="${pagePath("akefuda", langKey)}">${escHtml(L.spotlights.akefuda.cta)}</a>
            </div>
          </article>

          <article class="spotlight-card spotlight-card--numdraft">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/numdraft-192.png" alt="NumDraft icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--nd">${escHtml(L.spotlights.numdraft.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.numdraft.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.numdraft.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--numdraft" href="${pagePath("numdraft", langKey)}">${escHtml(L.spotlights.numdraft.cta)}</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="portfolio" class="section section--border" aria-labelledby="portfolio-heading">
      <div class="container">
        <div class="section-bar">
          <h2 id="portfolio-heading">${escHtml(L.portfolioH2)}</h2>
          <p>${escHtml(L.portfolioSub)}</p>
        </div>

        <div class="filter-bar-wrap">
          <div class="filter-bar" role="group" aria-label="${escHtml(F.aria)}" data-portfolio-filter>
            <button type="button" class="filter-pill is-active" data-filter="all" aria-pressed="true">${escHtml(F.all)}</button>
            <button type="button" class="filter-pill" data-filter="tools" aria-pressed="false">${escHtml(F.tools)}</button>
            <button type="button" class="filter-pill" data-filter="games" aria-pressed="false">${escHtml(F.games)}</button>
            <button type="button" class="filter-pill" data-filter="utilities" aria-pressed="false">${escHtml(F.utilities)}</button>
          </div>
          <span class="filter-count tabular" data-portfolio-count data-count-template="${escHtml(F.count)}" aria-live="polite">${escHtml(F.count.replace("{n}", "15"))}</span>
        </div>

        <div class="catalog-grid" data-portfolio-grid>
${cardsHtml}
        </div>
      </div>
    </section>

    <section class="section section--border" aria-labelledby="principles">
      <div class="container">
        <div class="section-bar">
          <h2 id="principles">${escHtml(L.principlesH2)}</h2>
          <p>${escHtml(L.principlesSub)}</p>
        </div>
        <div class="principles-ledger">
${principlesHtml}
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">DevLuce App Studio</div>
          <p class="site-footer__tagline">${escHtml(L.footerTagline)}</p>
        </div>
        <div>
          <div class="site-footer__col-title">${escHtml(L.footerColApps)}</div>
          <div class="site-footer__links site-footer__links--cols">
${footerAppsHtml}
          </div>
        </div>
        <div>
          <div class="site-footer__col-title">${escHtml(L.footerColPrivacy)}</div>
          <div class="site-footer__links site-footer__links--cols">
${footerPrivacyHtml}
            <a href="https://github.com/DevLuce" rel="noopener noreferrer">GitHub (@DevLuce)</a>
            <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a>
          </div>
        </div>
      </div>
${renderFooterLangBar("", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>
  <script src="/studio-hub.js" defer></script>
</body>
</html>
`;
}
