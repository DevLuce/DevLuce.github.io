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
    all: "All (16)",
    tools: "Web Tools (10)",
    games: "Games (7)",
    utilities: "Utilities & Study (9)",
    count: "Showing {n} of 16",
    heroCtaTools: "Open Web Tools",
    heroCtaApps: "Browse Apps",
  },
  ko: {
    aria: "카테고리별 앱 필터",
    all: "전체 (16)",
    tools: "웹 도구 (10)",
    games: "게임 (7)",
    utilities: "유틸리티·학습 (9)",
    count: "16개 중 {n}개 표시",
    heroCtaTools: "웹 도구 보기",
    heroCtaApps: "전체 앱 보기",
  },
  ja: {
    aria: "カテゴリー別アプリ絞り込み",
    all: "すべて (16)",
    tools: "Webツール (10)",
    games: "ゲーム (7)",
    utilities: "ツール・学習 (9)",
    count: "全16件中 {n}件表示",
    heroCtaTools: "Webツールを見る",
    heroCtaApps: "全16アプリを見る",
  },
  es: {
    aria: "Filtrar apps por categoría",
    all: "Todas (16)",
    tools: "Herramientas (10)",
    games: "Juegos (7)",
    utilities: "Utilidades y Estudio (9)",
    count: "{n} de 16 apps",
    heroCtaTools: "Ver herramientas",
    heroCtaApps: "Ver las 16 apps",
  },
  de: {
    aria: "Apps nach Kategorie filtern",
    all: "Alle (16)",
    tools: "Web-Tools (10)",
    games: "Spiele (7)",
    utilities: "Tools & Lernen (9)",
    count: "{n} von 16 Apps",
    heroCtaTools: "Web-Tools öffnen",
    heroCtaApps: "Alle 16 Apps",
  },
  "zh-hant": {
    aria: "依分類篩選 App",
    all: "全部 (16)",
    tools: "網頁工具 (10)",
    games: "遊戲 (7)",
    utilities: "工具與學習 (9)",
    count: "顯示 {n} / 16 款",
    heroCtaTools: "網頁工具",
    heroCtaApps: "瀏覽全部 App",
  },
};

const HUB_LOCALE = {
  en: {
    title: "DevLuce App Studio — 16 Mobile Apps & 10 Web Tools",
    desc: "16 iOS and Android apps and 10 browser tools built by DevLuce Studio for everyday tasks, study, music ear training, fitness, and offline games.",
    ogDesc: "16 iOS and Android apps and 10 interactive browser tools built by DevLuce Studio.",
    twDesc: "16 iOS & Android apps and 10 browser tools built by DevLuce.",
    navAria: "Primary navigation",
    navTools: "Web Tools",
    navApps: "All Apps",
    navSupport: "Support",
    heroH1: "Mobile apps & web tools.",
    heroLead: "16 iOS & Android apps and 10 browser tools built by DevLuce.",
    dossier: [
      ["16 Apps", "iOS & Android"],
      ["10 Tools", "Run in browser"],
      ["6 Languages", "EN · KO · JA · ES · DE · 繁中"],
      ["Offline", "On-device data"],
    ],
    catalogHead: "All 16 Apps",
    toolsH2: "Web Tools",
    toolsSub: "10 interactive browser tools and demos running the same engines as the apps.",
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
        desc: "Play today’s mathematically verified 100% solvable fair TriPeaks Solitaire seed right now—with 5-chain Wild Cards, 3 Undos, and 4-color suit accessibility.",
        cta: "Play Daily Demo",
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
        cta: "Play Blind Ranking Tool",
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
        desc: "Swipe to rip 3 foil booster packs (transparent 60/27/10/3% odds + Epic+ guarantee in demo), arrange your 2×3 faction synergy squad on a midnight velvet mat, watch a 4v4 mini battle, and export a 9:16 Prismatic PNG.",
        cta: "Rip 3 Foil Packs",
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
        cta: "Start 2-Min Check",
      },
      notegrand: {
        badge: "1-Min Web Audio Piano Check · 6 Notations",
        title: "NoteGrand — Sight-Reading, Intervals & Chords",
        desc: "Take a 1-minute 5-question browser diagnostic with on-device Web Audio piano synthesis (zero mic access), SVG treble/bass staves, clickable 1-octave keys, German H notation, and 9:16 recital score card PNG export.",
        cta: "Start 1-Min Ear Check",
      },
    },
    portfolioH2: "All 16 Apps",
    portfolioSub: "Utilities, study timers, music ear training, fitness logs, camera tools, and offline games for iOS and Android.",
    statusLive: "LIVE · iOS & Android",
    statusReview: "Store Review",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · Interactive Web Tool",
    statusTfDemo: "TestFlight · Web Demo",
    statusTfSched: "TestFlight · Web Schedule Tool",
    statusTfEditor: "TestFlight · 1-Tap Web Editor",
    statusTfBlind: "TestFlight · 2-Mode Web Tool",
    statusTfGlaze: "TestFlight · 30s Web Demo",
    statusTfFoil: "Coming Soon · 3-Pack Web Demo",
    statusTfAke: "Coming Soon · 1-Round Web Demo",
    statusTfNum: "Coming Soon · 2-Min Web Check",
    statusTfNote: "Coming Soon · 1-Min Web Audio Check",
    openPage: "Official Page",
    tryTool: "Open Web Tool",
    playDemo: "Play Web Demo",
    openSched: "Schedule Generator",
    openEditor: "1-Tap Web Editor",
    openBlind: "Play Blind 5 & Bracket",
    openGlaze: "Play 30s Web Demo",
    openFoil: "Open 3 Foil Packs",
    openAke: "Play 1-Round Koi-Koi",
    openNum: "Take 2-Min Speed Check",
    openNote: "Open 1-Min Ear Check",
    apps: {
      swipeclean: {
        appName: "SwipeClean: Photo Cleaner",
        chip: "Photo Cleaner",
        cat: "Utilities · Swipe Photo Cleaner",
        desc: "Reclaim gigabytes of iPhone and Android storage with month-by-month swipes, on-device 64-bit dHash similar-photo grouping, large video scrubbing, and crash-safe SQLite auto-save.",
      },
      crowngrid: {
        appName: "CrownGrid: Daily Logic Puzzle",
        chip: "LIVE · Logic Puzzle",
        cat: "Games · Daily Region Logic Puzzle",
        desc: "Daily 1-minute Queens logic puzzle with verified unique solutions, 6-step deduction hints, spoiler-safe share cards, and zero-account friend time duels. Live now on App Store and Google Play.",
      },
      zeroslip: {
        appName: "ZeroSlip — No-Buy Receipt",
        chip: "No-Buy Receipt",
        cat: "Finance · No-Buy Receipt Challenge",
        desc: "Print a tactile thermal receipt of everything you didn’t buy. Features 10-second 1-tap presets, a 24-Hour Impulse Pause Vault, 7-row Anti-Streak heatmap with 4 monthly Grace Passes, and zero bank linking.",
      },
      studyblock: {
        appName: "StudyBlock: Study Timer",
        chip: "10-Min Timetable",
        cat: "Education · 3-Second Study Timer & Timetable",
        desc: "Zero-account 3-second study timer with auto-filled 24h × 10-minute highlighter subject timetables, Study Shelf hardcover progression, 9:16 share cards, screen-off safe timing, and JSON/CSV backup.",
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
        desc: "One-hand portrait TriPeaks Solitaire with mathematically verified 100% solvable fair deals, 6 sculpted 7-column layouts, 5-chain Wild Cards, and today’s playable daily fair seed right in your browser.",
      },
      neatloop: {
        appName: "NeatLoop: Cleaning Schedule",
        chip: "Web Cleaning Schedule",
        cat: "Lifestyle · Guilt-Room Cleaning Tracker",
        desc: "Offline home cleaning tracker with unlimited rooms, 3-second Studio/Couple/Family presets, 5/15/30-minute auto sprints, Vacation Pause, 6 native languages, and a web NL1 schedule generator.",
      },
      retrohue: {
        appName: "RetroHue: Film & Filter Camera",
        chip: "1-Tap Retro Editor",
        cat: "Photo & Video · Live 60fps Retro Filter Camera",
        desc: "Zero-watermark 60fps live retro filter camera, 30fps retro video recorder, and 1-tap album editor powered by a native 64³ 3D LUT GPU engine—featuring 10 original analog moods, grain, warm/prism light leaks, and glowing ’98 quartz date stamps.",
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
        desc: "Swipe to rip metallic foil booster packs on a midnight velvet mat, collect 96 prismatic enamel crests with transparent 60/27/10/3% odds & 5-pack Epic+ pity, build 2×3 faction synergy squads, and battle 50 waves, running offline on device.",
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
      notegrand: {
        appName: "NoteGrand: Sight Read & Ear",
        chip: "1-Min Piano Ear",
        cat: "Education · Sight-Reading, Intervals & Chords",
        desc: "Offline concert rosewood sight-reading, 12-semitone interval & triad/7th chord ear studio with a portrait 1-octave 3D piano keyboard, crisp SVG staves, 0ms polyphonic audio (A4 440/442 Hz), 6-language notation including German H, and zero mic access.",
      },
    },
    footerTagline: "16 iOS and Android apps, 10 browser tools, privacy policies, and direct support.",
    footerColApps: "All 16 Apps",
    footerColPrivacy: "Privacy & Contact",
  },
  ko: {
    title: "DevLuce App Studio — 모바일 앱 16종 & 웹 도구 10종",
    desc: "DevLuce의 iOS·Android 모바일 앱 16종과 브라우저에서 바로 쓰는 웹 도구 10종.",
    ogDesc: "iOS·Android 모바일 앱 16종과 브라우저에서 바로 실행하는 웹 도구 10종.",
    twDesc: "iOS·Android 모바일 앱 16종과 브라우저 웹 도구 10종.",
    navAria: "주요 탐색",
    navTools: "웹 도구",
    navApps: "전체 앱",
    navSupport: "고객지원",
    heroH1: "DevLuce 앱과 웹 도구",
    heroLead: "iOS·Android 모바일 앱 16종과 브라우저에서 바로 쓰는 웹 도구 10종.",
    dossier: [
      ["16개 앱", "iOS · Android"],
      ["웹 도구 10종", "브라우저 실행"],
      ["6개 언어", "EN · KO · JA · ES · DE · 繁中"],
      ["오프라인", "기기 내 로컬 저장"],
    ],
    catalogHead: "전체 앱 · 16종",
    toolsH2: "웹 도구",
    toolsSub: "브라우저에서 바로 실행할 수 있는 인터랙티브 도구와 데모 10종입니다.",
    spotlights: {
      loadrack: {
        badge: "인터랙티브 웹 계산기",
        title: "LoadRack — IWF 원판·워밍업 램프·1RM",
        desc: "kg/lb 바벨(20/15/10kg · 45/35/25lb)에 꽂을 IWF 7색 컬러 원판 조합, 3~4단계 워밍업 램프, 한 손 스텝 키, Epley 1RM을 즉시 계산하세요.",
        cta: "원판 계산기 열기",
      },
      peakdeck: {
        badge: "오늘의 공정 덱 플레이",
        title: "PeakDeck — 세로 1핸드 데일리 트라이픽스",
        desc: "수학적으로 100% 해답이 검증된 오늘의 공정 트라이픽스 시드를 브라우저에서 바로 플레이하세요. 5연쇄 와일드카드·Undo 3회·4색 무늬를 지원합니다.",
        cta: "데일리 데모 플레이",
      },
      neatloop: {
        badge: "인터랙티브 청소표 생성기",
        title: "NeatLoop — 방별 청소 주기 & NL1 코드",
        desc: "원룸·신혼·패밀리 맞춤 방별 청소 주기표를 몇 초 만에 만들고, 앱과 비트 단위로 동일한 오프라인 NL1: 코드를 바로 복사해 가져오세요.",
        cta: "청소 주기 생성기 열기",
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
        desc: "앱과 100% 동일한 mulberry32 시드로 오늘의 아침 온열 5색 보드를 30초 체험해 보세요. Okabe-Ito 양각 문양, 막힘 시 안전 분기 복귀, 9:16 도자기 인장 PNG 저장을 지원합니다.",
        cta: "30초 도자기 정렬 체험하기",
      },
      foilclash: {
        badge: "3팩 호일 개봉 · 2×3 스쿼드 · 4v4 오토배틀",
        title: "FoilClash — 호일 팩 개봉 & 오토배틀 데모",
        desc: "스와이프로 호일 부스터 팩 3장을 찢고(60/27/10/3% 투명 확률 · 데모 Epic+ 1장 확정), 2×3 벨벳 매트 진영 시너지 배치와 4v4 미니 오토배틀, 9:16 프리즈매틱 인장 PNG 저장까지 바로 체험하세요.",
        cta: "3팩 호일 데모 체험",
      },
      akefuda: {
        badge: "1국 코이코이 · SHA-256 48패 검증",
        title: "AkeFuda — 에도 다다미 화투 코이코이 웹 데모",
        desc: "앱과 동일한 mulberry32 · WebCrypto SHA-256 공정 시드로 정통 일본 화투 코이코이 1국을 체험해 보세요. 금박 매칭 발광, 실시간 10대 족보 레이더, 9:16 우키요에 두루마리 PNG 저장까지 지원합니다.",
        cta: "1국 화투 코이코이 체험",
      },
      numdraft: {
        badge: "2분 5문항 수리 진단 · 35% 고스트 연습장",
        title: "NumDraft — 수리·추리 인적성 2분 진단",
        desc: "앱과 동일한 mulberry32 수학 엔진으로 5대 핵심 수리·4×3 자료해석 문항을 2분간 진단해 보세요. 문제 위 반투명 손가락 계산 연습장(35% 고스트 잉크), 60초 눈금자, 9:16 성적표 PNG 저장을 지원합니다.",
        cta: "2분 5문항 진단 시작",
      },
      notegrand: {
        badge: "1분 Web Audio 피아노 청음 · 6개국 음계",
        title: "NoteGrand — 오선지 초견·음정·화음 1분 진단",
        desc: "마이크 권한 없이 브라우저 온디바이스 Web Audio 그랜드 피아노 합성음, 순백 SVG 오선지, 1옥타브 3D 건반, 독일 H 포함 6개국 음계 전환과 9:16 콘서트 성적표 PNG 저장을 바로 체험하세요.",
        cta: "1분 청음·초견 진단 시작",
      },
    },
    portfolioH2: "전체 앱 16종",
    portfolioSub: "사진 정리, 학습, 음악 청음, 운동, 카메라, 청소 루틴부터 오프라인 게임까지 iOS·Android 앱 16종입니다.",
    statusLive: "LIVE · iOS & Android",
    statusReview: "스토어 심사 중",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · 웹 계산기",
    statusTfDemo: "TestFlight · 웹 데모",
    statusTfSched: "TestFlight · 웹 생성기",
    statusTfEditor: "TestFlight · 1탭 웹 보정기",
    statusTfBlind: "TestFlight · 2모드 웹 도구",
    statusTfGlaze: "TestFlight · 30초 웹 데모",
    statusTfFoil: "출시 예정 · 3팩 웹 데모",
    statusTfAke: "출시 예정 · 1국 웹 데모",
    statusTfNum: "출시 예정 · 2분 웹 진단",
    statusTfNote: "출시 예정 · 1분 Web Audio 진단",
    openPage: "공식 페이지",
    tryTool: "원판 계산기",
    playDemo: "웹 데모",
    openSched: "청소표 생성기",
    openEditor: "1탭 웹 보정기",
    openBlind: "블라인드 5 & 월드컵",
    openGlaze: "30초 웹 데모",
    openFoil: "3팩 호일 데모",
    openAke: "1국 화투 체험",
    openNum: "2분 5문항 진단",
    openNote: "1분 청음·초견 진단",
    apps: {
      swipeclean: {
        appName: "SwipeClean - 스와이프 사진 정리",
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
        appName: "StudyBlock - 순공표 공부 타이머",
        chip: "10분 순공표",
        cat: "교육 · 무계정 3초 공부 타이머 & 순공표",
        desc: "회원가입 없이 3초 만에 시작하는 공부 타이머. 24시간×10분 형광펜 과목 순공표 자동 색칠, 스터디 책장, 9:16 공유 카드, 화면 잠금 무손실 유지, JSON/CSV 백업.",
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
        desc: "수학적으로 100% 해답이 검증된 공정 덱, 6종 7열 세로 조각 피크, 5연쇄 와일드카드, 브라우저에서 바로 플레이하는 오늘의 공정 데일리 시드.",
      },
      neatloop: {
        appName: "NeatLoop — 청소 루틴 & 집안일 관리",
        chip: "웹 청소표 생성기",
        cat: "라이프스타일 · 죄책감 없는 방별 청소 트래커",
        desc: "방 개수 무제한 오프라인 청소 트래커. 3초 원룸/신혼/패밀리 프리셋, 5·15·30분 자동 스프린트, 휴가 일시정지, 6개 언어, 웹 NL1 청소표 생성기.",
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
        desc: "미드나잇 벨벳 매트 위 스와이프 호일 팩 개봉, 60/27/10/3% 투명 확률과 5팩 확정 Epic+ 천장의 96종 프리즘 도감, 4진영 2×3 스쿼드 4v4 오토배틀 50웨이브·오프라인 플레이.",
      },
      akefuda: {
        appName: "AkeFuda — 일본 화투 코이코이",
        chip: "1국 화투 데모",
        cat: "게임 · SHA-256 공정 시드 에도 화투 코이코이",
        desc: "SHA-256 공정 시드로 48장 배패 조작 0%를 수학 증명하는 정통 에도 다다미 일본 화투 코이코이. Zero-Peeking 3단계 AI, 실시간 10대 족보 레이더, 1~12월 배지, 데일리 12월전, 대국 중 광고 0회.",
      },
      numdraft: {
        appName: "NumDraft — 수리·추리 인적성 무한 드릴",
        chip: "2분 수리 진단",
        cat: "교육 · 무계정 수리·자료해석 적성 드릴",
        desc: "오프라인 수리·추리·4×3 자료해석 무한 드릴. 1탭 반투명 손가락 계산 연습장(35% 고스트 잉크), 10유형×32변형 오타 0% 수학 엔진, 60초 눈금자, 약점 히트맵, 풀이 중 광고 0회.",
      },
      notegrand: {
        appName: "NoteGrand — 오선지 초견·음정 화음 청음",
        chip: "1분 피아노 청음",
        cat: "교육 · 오선지 초견 · 12음정 · 3·7화음 청음",
        desc: "세로 한 손 1옥타브 3D 그랜드 피아노 건반과 순백 SVG 오선지, 0ms 폴리포닉 사운드(A4 440/442Hz), 도레미·C-D-E·독일 H 6개국 음계 전환, 약점 히트맵을 오프라인·마이크 권한 0건으로 제공합니다.",
      },
    },
    footerTagline: "iOS·Android 앱 16종, 브라우저 웹 도구 10종, 개인정보처리방침 및 고객지원.",
    footerColApps: "전체 앱 16종",
    footerColPrivacy: "개인정보 & 문의",
  },
  ja: {
    title: "DevLuce App Studio — モバイルアプリ16種 & Webツール10種",
    desc: "DevLuceのiOS・Androidアプリ16種とブラウザで使えるWebツール10種。",
    ogDesc: "DevLuceのiOS・Androidアプリ16種とブラウザWebツール10種。日常ツールから学習、音感・譜読み、筋トレ、オフラインゲームまで。",
    twDesc: "DevLuceのiOS・Androidアプリ16種とブラウザWebツール10種。",
    navAria: "メインナビゲーション",
    navTools: "Webツール",
    navApps: "全アプリ",
    navSupport: "サポート",
    heroH1: "モバイルアプリとWebツール。",
    heroLead: "DevLuceのiOS・Androidアプリ16種とブラウザで使えるWebツール10種。",
    dossier: [
      ["16アプリ", "iOS / Android"],
      ["Webツール10種", "ブラウザ実行"],
      ["6言語対応", "EN · KO · JA · ES · DE · 繁中"],
      ["オフライン", "端末内データ保存"],
    ],
    catalogHead: "全16アプリ",
    toolsH2: "Webツール",
    toolsSub: "アプリと同じエンジンをブラウザですぐ試せる10種のツールとデモです。",
    spotlights: {
      loadrack: {
        badge: "インタラクティブWeb計算機",
        title: "LoadRack — IWFプレート・ウォームアップ・1RM",
        desc: "kg/lbバーベル（20/15/10kg・45/35/25lb）の片側IWF 7色プレート構成、3〜4段階ウォームアップ自動算出、片手ステップキー、Epley 1RMを瞬時に計算します。",
        cta: "プレート計算機を開く",
      },
      peakdeck: {
        badge: "今日の公正デッキ体験",
        title: "PeakDeck — 縦画面デイリー・トライピークス",
        desc: "数学的に100%解法保証された今日の公正トライピークス・シードをブラウザで今すぐプレイ。5連鎖ワイルド・Undo 3回・4色スート対応。",
        cta: "デイリーデモを遊ぶ",
      },
      neatloop: {
        badge: "掃除スケジュール自動作成",
        title: "NeatLoop — 部屋別掃除周期＆NL1コード",
        desc: "一人暮らし・二人暮らし・ファミリー向けの掃除スケジュールを数秒で作成し、アプリと完全互換のオフラインNL1:コードをそのまま取り込めます。",
        cta: "掃除表ツールを開く",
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
        cta: "ブラインド順位ツールを開く",
      },
      glazesort: {
        badge: "30秒デイリー5色 · 9:16陶器スタンプPNG",
        title: "GlazeSort — 陶器ビーズ色分けWebデモ",
        desc: "アプリと完全同一のmulberry32シードで今日の朝ウォームアップ5色盤面を30秒体験。色覚配慮Okabe-Ito浮き彫り模様、安全分岐戻し、9:16陶器スタンプPNG保存に対応。",
        cta: "30秒デモを遊ぶ",
      },
      foilclash: {
        badge: "3パック開封 · 2×3部隊＆4v4バトル",
        title: "FoilClash — ホイルパック＆自動バトルデモ",
        desc: "スワイプでホイルパック3連開封（60/27/10/3%透明確率・デモEpic+確定）、2×3ベルベットマットの陣営シナジー編成、4v4ミニ自動バトル＆9:16プリズムPNG保存を今すぐ体験。",
        cta: "3パックデモを遊ぶ",
      },
      akefuda: {
        badge: "1局こいこい · SHA-256全48枚検証",
        title: "AkeFuda — 江戸畳・花札こいこいWebデモ",
        desc: "アプリと同一のmulberry32＋WebCrypto SHA-256公正シードで本格「花札こいこい」を今すぐ1局体験。金箔発光ガイド、リアルタイム10大役レーダー、9:16浮世絵役絵巻PNG保存に対応。",
        cta: "1局花札デモを遊ぶ",
      },
      numdraft: {
        badge: "2分5問非言語診断 · 35%ゴースト計算メモ",
        title: "NumDraft — 非言語・数的推理 2分診断",
        desc: "アプリ同一のmulberry32数学エンジンで5分野（4×3資料解釈・割合・損益・速さ・数列）を2分体験。画面に書ける半透明計算メモ（35%ゴースト残存）、60秒ルーラー＆9:16成績カードPNG保存に対応。",
        cta: "2分5問診断を始める",
      },
      notegrand: {
        badge: "1分 Web Audio ピアノ聴音 · 6言語音名",
        title: "NoteGrand — 五線譜譜読み・音程・和音1分診断",
        desc: "マイク権限不要のWeb Audioグランドピアノ音源、精密SVG五線譜、1オクターブ立体鍵盤、ドイツ式Hを含む6言語音名切替＆9:16成績カードPNG保存をブラウザで即体験。",
        cta: "1分譜読み・聴音診断",
      },
    },
    portfolioH2: "全16アプリ一覧",
    portfolioSub: "写真整理・学習・音感譜読み・筋トレ・カメラ・家事ツールからオフラインゲームまで揃っています。",
    statusLive: "公開中 · iOS & Android",
    statusReview: "ストア審査中",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · Web計算機",
    statusTfDemo: "TestFlight · Webデモ",
    statusTfSched: "TestFlight · Web作成ツール",
    statusTfEditor: "TestFlight · 1タップWeb加工",
    statusTfBlind: "TestFlight · 2モードWebツール",
    statusTfGlaze: "TestFlight · 30秒Webデモ",
    statusTfFoil: "まもなく配信 · 3パックデモ",
    statusTfAke: "まもなく配信 · 1局花札デモ",
    statusTfNum: "まもなく配信 · 2分Web診断",
    statusTfNote: "まもなく配信 · 1分Web Audio診断",
    openPage: "公式ページ",
    tryTool: "Web計算機",
    playDemo: "Webデモ",
    openSched: "掃除表作成",
    openEditor: "1タップWeb加工",
    openBlind: "ブラインド5＆大会",
    openGlaze: "30秒デモ",
    openFoil: "3パックデモ",
    openAke: "1局デモを遊ぶ",
    openNum: "2分5問診断",
    openNote: "1分聴音・譜読み診断",
    apps: {
      swipeclean: {
        appName: "SwipeClean — スワイプ写真整理",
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
        appName: "StudyBlock — 学習タイマー＆10分表",
        chip: "10分学習表",
        cat: "教育 · 3秒開始タイマー＆10分タイムテーブル",
        desc: "登録不要で3秒開始できる学習タイマー。24時間×10分マーカー自動色塗り表、Study Shelf本棚成長、9:16共有カード、画面ロック対応、JSON/CSVバックアップ。",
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
        desc: "100%解法保証の公正デッキ、6種の縦画面7列ピークレイアウト、5連鎖ワイルドカード、ブラウザで今すぐ遊べる今日のデイリーシード。",
      },
      neatloop: {
        appName: "NeatLoop — 掃除ルーティン＆家事管理",
        chip: "Web掃除表作成",
        cat: "ライフスタイル · 罪悪感ゼロ掃除トラッカー",
        desc: "部屋数無制限・オフライン掃除トラッカー。3秒プリセット、5・15・30分自動スプリント、休暇一時停止、6言語ネイティブ、Web NL1掃除表作成ツール。",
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
        chip: "3パックデモ",
        cat: "ゲーム · ホイルパック開封×2×3自動バトルRPG",
        desc: "ベルベットマット上でホイルパックをスワイプ開封し96種プリズム図鑑（60/27/10/3%透明確率・5パック天井）を収集。4陣営2×3シナジー4v4自動バトル50ウェーブ、戦闘中広告ゼロでオフライン。",
      },
      akefuda: {
        appName: "AkeFuda — 花札こいこい・オフライン",
        chip: "1局花札デモ",
        cat: "ゲーム · SHA-256公正配札・江戸畳花札こいこい",
        desc: "SHA-256公正シードで全48枚のイカサマなしを数学証明する江戸畳48枚ネオ浮世絵花札こいこい。梅竹松3段階Zero-Peeking AI、リアルタイム10大役レーダー、毎日12月戦、対局中広告ゼロでオフライン。",
      },
      numdraft: {
        appName: "NumDraft — 非言語・適性検査対策ドリル",
        chip: "2分5問診断",
        cat: "教育 · 登録不要・手書き計算メモ付適性検査",
        desc: "会員登録なし・電話番号不要・営業電話ゼロのオフライン非言語・資料解釈ドリル。1タップ半透明手書き計算メモ（35%ゴースト残存）、10分野×32パターン誤植ゼロ数学エンジン、60秒ルーラー、解答中広告ゼロ。",
      },
      notegrand: {
        appName: "NoteGrand — 譜読み・相対音感・聴音練習",
        chip: "1分ピアノ聴音",
        cat: "教育 · 五線譜譜読み・12音程・和音聴音",
        desc: "縦持ち片手1オクターブ立体グランドピアノ鍵盤と純白SVG五線譜、0msポリフォニック音源（A4 440/442Hz）、ドレミ・C-D-E・ドイツ式Hの6言語音名切替、弱点ヒートマップをマイク権限ゼロ・オフラインで提供。",
      },
    },
    footerTagline: "iOS・Androidアプリ16種、ブラウザWebツール10種、プライバシーポリシーとサポート。",
    footerColApps: "全16アプリ",
    footerColPrivacy: "プライバシー・お問い合わせ",
  },
  es: {
    title: "DevLuce App Studio — 16 Apps Móviles y 10 Herramientas Web",
    desc: "16 apps para iOS y Android y 10 herramientas web de DevLuce para tareas diarias, estudio, oído musical, gimnasio y juegos offline.",
    ogDesc: "16 apps para iOS y Android y 10 herramientas web de DevLuce.",
    twDesc: "16 apps para iOS y Android y 10 herramientas web de DevLuce.",
    navAria: "Navegación principal",
    navTools: "Herramientas web",
    navApps: "Apps",
    navSupport: "Soporte",
    heroH1: "Apps móviles y herramientas web.",
    heroLead: "16 apps para iOS y Android y 10 herramientas web de DevLuce.",
    dossier: [
      ["16 Apps", "iOS y Android"],
      ["10 Herramientas", "En tu navegador"],
      ["6 Idiomas", "EN · KO · JA · ES · DE · 繁中"],
      ["Offline", "Datos en tu móvil"],
    ],
    catalogHead: "Las 16 Apps",
    toolsH2: "Herramientas web",
    toolsSub: "10 herramientas y demos interactivas con los mismos motores que las apps.",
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
        desc: "Juega ahora mismo la semilla diaria 100 % resoluble de Solitario TriPeaks verificada matemáticamente, con comodines cada 5 en racha, 3 deshacer y 4 colores.",
        cta: "Jugar Demo Diaria",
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
        desc: "Abre 3 sobres foil (tasas 60/27/10/3 % + 1 Épica+ garantizada en demo), forma tu escuadrón 2×3 con sinergias, mira la batalla 4v4 y guarda tu tarjeta 9:16 PNG.",
        cta: "Abrir 3 Sobres",
      },
      akefuda: {
        badge: "1 Ronda Koi-Koi · Prueba SHA-256 Fair Seed",
        title: "AkeFuda — Demo Web Hanafuda Koi-Koi 48 Cartas",
        desc: "Juega 1 ronda de Hanafuda Koi-Koi sobre tatami Edo con semilla mulberry32 y verificación WebCrypto SHA-256 de las 48 cartas, radar de 10 yaku y pergamino 9:16 PNG.",
        cta: "Jugar 1 Ronda de Hanafuda",
      },
      numdraft: {
        badge: "Test 2 Min (5 Preg.) · Borrador Tinta Fantasma 35 %",
        title: "NumDraft — Test Psicotécnico y Borrador Táctil",
        desc: "Haz 5 preguntas de cálculo y tablas 4×3 con el motor determinista mulberry32, escribe directo sobre cada tabla con el borrador translúcido (35 % tinta fantasma), regla de 60 s y tarjeta 9:16 PNG.",
        cta: "Hacer Test en 2 Min",
      },
      notegrand: {
        badge: "Test Web Audio 1 Min · 6 Notaciones",
        title: "NoteGrand — Partituras, Intervalos y Acordes",
        desc: "Haz un diagnóstico de 5 preguntas en 1 minuto con sintetizador Web Audio de piano local (sin micrófono), pentagramas SVG, teclado de 1 octava, notación Do-Re-Mi o H alemana y tarjeta 9:16 PNG.",
        cta: "Abrir Test Musical 1 Min",
      },
    },
    portfolioH2: "Las 16 Apps",
    portfolioSub: "Utilidades, estudio, oído musical, gimnasio, fotografía y juegos offline para iOS y Android.",
    statusLive: "DISPONIBLE · iOS y Android",
    statusReview: "En Revisión",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · Herramienta Web",
    statusTfDemo: "TestFlight · Demo Web",
    statusTfSched: "TestFlight · Generador Web",
    statusTfEditor: "TestFlight · Editor Web 1 Toque",
    statusTfBlind: "TestFlight · Herramienta 2 Modos",
    statusTfGlaze: "TestFlight · Demo Web 30 s",
    statusTfFoil: "Próximamente · Demo 3 Sobres",
    statusTfAke: "Próximamente · Demo 1 Ronda",
    statusTfNum: "Próximamente · Test Web 2 Min",
    statusTfNote: "Próximamente · Test Web Audio 1 Min",
    openPage: "Página Oficial",
    tryTool: "Abrir Herramienta",
    playDemo: "Jugar Demo",
    openSched: "Generador de Rutina",
    openEditor: "Editor Web 1 Toque",
    openBlind: "Jugar Blind 5 y Torneo",
    openGlaze: "Jugar Demo 30 s",
    openFoil: "Abrir 3 Sobres",
    openAke: "Jugar 1 Ronda Koi-Koi",
    openNum: "Hacer Test en 2 Min",
    openNote: "Hacer Test Musical 1 Min",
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
        desc: "Temporizador sin registro en 3 segundos con cuadrícula automática de 24h × 10 min por materia, Estantería de Estudio, tarjetas 9:16 y respaldo JSON/CSV.",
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
        desc: "Organizador de limpieza offline con cuartos ilimitados, plantillas de 3 segundos, sprints automáticos de 5/15/30 min, Pausa de Vacaciones, 6 idiomas y generador web NL1.",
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
        desc: "Rasga sobres foil táctiles, reúne 96 emblemas con tasas 60/27/10/3 % y garantía Épica+ cada 5 sobres, arma escuadrones 2×3 con sinergias y supera 50 oleadas offline.",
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
      notegrand: {
        appName: "NoteGrand: Partituras y Oído",
        chip: "Test Piano 1 Min",
        cat: "Educación · Lectura Musical, Intervalos y Acordes",
        desc: "Estudio offline de lectura a primera vista, 12 intervalos y acordes con teclado 3D vertical de 1 octava, pentagramas SVG, audio polifónico de 0 ms (A4 440/442 Hz), 6 notaciones incluida H alemana y sin micrófono.",
      },
    },
    footerTagline: "16 apps para iOS y Android, 10 herramientas web y soporte directo.",
    footerColApps: "Las 16 Apps",
    footerColPrivacy: "Privacidad y Contacto",
  },
  de: {
    title: "DevLuce App Studio — 16 Mobile-Apps & 10 Web-Tools",
    desc: "16 iOS- & Android-Apps und 10 Browser-Tools von DevLuce für Alltag, Lernen, Gehörbildung, Training und Offline-Spiele.",
    ogDesc: "16 iOS- & Android-Apps und 10 Browser-Tools von DevLuce.",
    twDesc: "16 iOS- & Android-Apps und 10 Browser-Tools von DevLuce.",
    navAria: "Hauptnavigation",
    navTools: "Web-Tools",
    navApps: "Apps",
    navSupport: "Support",
    heroH1: "Mobile-Apps & Web-Tools.",
    heroLead: "16 iOS- & Android-Apps und 10 Browser-Tools von DevLuce.",
    dossier: [
      ["16 Apps", "iOS & Android"],
      ["10 Web-Tools", "Direkt im Browser"],
      ["6 Sprachen", "EN · KO · JA · ES · DE · 繁中"],
      ["Offline", "Lokale Daten"],
    ],
    catalogHead: "Alle 16 Apps",
    toolsH2: "Web-Tools",
    toolsSub: "10 interaktive Browser-Tools und Demos mit denselben Engines wie in den Apps.",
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
        desc: "Spiele den heutigen mathematisch geprüften, 100 % lösbaren TriPeaks-Solitär-Seed sofort im Browser – mit 5er-Kombo-Jokern, 3×-Undo und 4-Farben-Blatt.",
        cta: "Tages-Demo spielen",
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
        desc: "Reiße 3-Foil-Packs auf (60/27/10/3 %-Raten + Episch+-Garantie in der Demo), stelle dein 2×3-Synergie-Squad auf, starte den 4v4-Kampf und lade deine 9:16 Prism-Karte als PNG.",
        cta: "3-Foil-Packs öffnen",
      },
      akefuda: {
        badge: "1 Runde Koi-Koi · SHA-256 Fair-Seed-Nachweis",
        title: "AkeFuda — 48-Karten Hanafuda Koi-Koi Demo",
        desc: "Spiele 1 Runde Hanafuda Koi-Koi auf hellem Edo-Tatami mit App-identischem mulberry32- & WebCrypto-SHA-256-Nachweis, Live-Yaku-Radar und 9:16-Schriftrollen-PNG.",
        cta: "1 Runde Hanafuda spielen",
      },
      numdraft: {
        badge: "2-Min 5-Fragen-Check · 35 % Geister-Tinte",
        title: "NumDraft — Einstellungstest Mathe & Schmierzettel",
        desc: "Teste 5 deterministische mulberry32-Mathe- & 4×3-Tabellenaufgaben im Browser mit halbtransparentem Finger-Schmierzettel (35 % Geister-Tinte), 60s-Tempolineal, Perzentil und 9:16-Ergebniskarte PNG.",
        cta: "2-Min-Check starten",
      },
      notegrand: {
        badge: "1-Min Web-Audio Klavier-Check · Deutsche H-Notation",
        title: "NoteGrand — Notenlesen, Intervalle & Akkorde",
        desc: "Teste 5 Aufgaben in 1 Minute mit lokalem Web-Audio-Flügelklang (ohne Mikrofon), präzisen SVG-Notensystemen, spielbarer 1-Oktav-Tastatur, deutscher H-Notation (C-D-E-F-G-A-H) und 9:16-Konzertkarte PNG.",
        cta: "1-Min Gehör-Check starten",
      },
    },
    portfolioH2: "Alle 16 Apps",
    portfolioSub: "Tools für Alltag, Lernen, Gehörbildung, Training, Kamera und Offline-Spiele auf iOS und Android.",
    statusLive: "LIVE · iOS & Android",
    statusReview: "Store-Prüfung",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · Interaktives Web-Tool",
    statusTfDemo: "TestFlight · Web-Demo",
    statusTfSched: "TestFlight · Web-Putzplan-Tool",
    statusTfEditor: "TestFlight · 1-Tap Web-Editor",
    statusTfBlind: "TestFlight · 2-Modi Web-Tool",
    statusTfGlaze: "TestFlight · 30-Sek.-Demo",
    statusTfFoil: "Bald verfügbar · 3-Pack-Demo",
    statusTfAke: "Bald verfügbar · 1-Runde-Demo",
    statusTfNum: "Bald verfügbar · 2-Min Web-Check",
    statusTfNote: "Bald verfügbar · 1-Min Web-Audio-Check",
    openPage: "Offizielle Seite",
    tryTool: "Web-Tool öffnen",
    playDemo: "Web-Demo spielen",
    openSched: "Putzplan-Generator",
    openEditor: "1-Tap Web-Editor",
    openBlind: "Blind 5 & 16er-Turnier",
    openGlaze: "30-Sek.-Demo spielen",
    openFoil: "3 Foil-Packs öffnen",
    openAke: "1 Runde Koi-Koi spielen",
    openNum: "2-Min Mathe-Check starten",
    openNote: "1-Min Gehör-Check starten",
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
        appName: "StudyBlock: Lerntimer",
        chip: "10-Min-Plan",
        cat: "Bildung · 3-Sek-Lerntimer & 10-Min-Plan",
        desc: "Kontofreier 3-Sekunden-Lerntimer mit automatisch gefülltem 24h×10-Min-Fachraster, Bücherregal-Fortschritt, 9:16-Karten, Hintergrund-Timer und JSON/CSV-Backup.",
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
        desc: "Offline-Putzplan mit unbegrenzten Räumen, 3-Sek-Vorlagen, automatischen 5/15/30-Min-Sprints, Urlaubspause, 6 Sprachen und Web-NL1-Generator.",
      },
      retrohue: {
        appName: "RetroHue: Retro Filter Kamera",
        chip: "1-Tap Retro-Editor",
        cat: "Foto & Video · 60fps Live-Retro-Filter-Kamera",
        desc: "60fps-Live-Retro-Fotokamera, 30fps-Retro-Videokamera und 1-Tap-Fotoeditor mit nativer 64³-3D-LUT-GPU-Engine: 10 originale Looks, Korn, Lichtlecks und ’98-Datum ohne Wasserzeichen.",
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
        desc: "Öffne Foil-Booster-Packs auf einer Samtmatte, sammle 96 Prism-Wappen mit 60/27/10/3 %-Raten & 5-Pack-Garantie, stelle 2×3-Synergie-Squads auf und meistere 50 Wellen – offline.",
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
      notegrand: {
        appName: "NoteGrand: Noten Lesen & Gehör",
        chip: "1-Min Klavier-Check",
        cat: "Bildung · Notenlesen, Intervalle & Akkorde",
        desc: "Offline-Studio für Vom-Blatt-Notenlesen, 12 Intervalle & Dreiklänge/Septakkorde mit Hochformat-1-Oktav-3D-Klaviertastatur, SVG-Notensystem, 0-ms-Polyphonie (A4 440/442 Hz), echter deutscher H-Notation und ohne Mikrofon.",
      },
    },
    footerTagline: "16 iOS- & Android-Apps, 10 Browser-Tools und direkter Support.",
    footerColApps: "Alle 16 Apps",
    footerColPrivacy: "Datenschutz & Kontakt",
  },
  "zh-hant": {
    title: "DevLuce App Studio — 16 款行動 App 與 10 款網頁工具",
    desc: "DevLuce 推出的 16 款 iOS／Android App 與 10 款瀏覽器工具，涵蓋日常整理、學習、視奏聽音、重訓與離線遊戲。",
    ogDesc: "DevLuce 推出的 16 款 iOS／Android App 與 10 款瀏覽器工具。",
    twDesc: "DevLuce 推出的 16 款 iOS／Android App 與 10 款瀏覽器工具。",
    navAria: "主要導覽",
    navTools: "網頁工具",
    navApps: "全部 App",
    navSupport: "支援",
    heroH1: "行動 App 與網頁工具。",
    heroLead: "DevLuce 推出的 16 款 iOS／Android App 與 10 款瀏覽器工具。",
    dossier: [
      ["16 款 App", "iOS 與 Android"],
      ["10 款工具", "瀏覽器即開"],
      ["6 種語言", "EN · KO · JA · ES · DE · 繁中"],
      ["離線運作", "裝置本機儲存"],
    ],
    catalogHead: "全部 16 款 App",
    toolsH2: "網頁工具",
    toolsSub: "與手機 App 採用相同核心引擎的 10 款瀏覽器工具與試玩。",
    spotlights: {
      loadrack: {
        badge: "互動網頁計算機",
        title: "LoadRack — IWF 槓片、暖身組與 1RM",
        desc: "即時視覺化單邊 IWF 7 色槓片（支援 kg/lb 與 20/15/10 kg、45/35/25 lb 槓鈴），自動算出 3–4 階段暖身斜坡與 Epley 1RM。",
        cta: "開啟槓片計算機",
      },
      peakdeck: {
        badge: "今日必有解牌局試玩",
        title: "PeakDeck — 直式每日三峰接龍",
        desc: "立即在瀏覽器暢玩經數學驗證 100% 必有解的今日公平三峰接龍種子——內建 5 連擊萬用牌、3 次復原與四色花色輔助。",
        cta: "試玩每日牌局",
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
        title: "GlazeSort — 陶瓷珠顏色分類試玩",
        desc: "與手機 App 採用相同 mulberry32 種子，免登入 30 秒試玩今日晨間暖身 5 色盤面——內建 Okabe-Ito 浮雕紋樣、安全分歧回溯與 9:16 青瓷印章 PNG 下載。",
        cta: "開啟 30 秒試玩",
      },
      foilclash: {
        badge: "3 包箔卡拆包・2×3 小隊與 4v4 戰鬥",
        title: "FoilClash — 3 包箔卡與自動戰鬥試玩",
        desc: "滑動撕開 3 包箔卡（60/27/10/3% 透明機率與試玩 Epic+ 保底），在絲絨墊配置 2×3 陣營羈絆展開 4v4 自動戰鬥並下載 9:16 稜鏡收藏卡 PNG。",
        cta: "立即撕開 3 包箔卡",
      },
      akefuda: {
        badge: "1 局花札來來・SHA-256 48 牌驗證",
        title: "AkeFuda — 江戶榻榻米花札來來試玩",
        desc: "與手機 App 同步 mulberry32 與 WebCrypto SHA-256 公正種子，免登入試玩 1 局 48 張新浮世繪花札來來，含金箔配對發光、即時 10 大役種雷達與 9:16 浮世繪卷軸 PNG。",
        cta: "試玩 1 局花札來來",
      },
      numdraft: {
        badge: "2 分鐘 5 題數理診斷・35% 柔和筆跡草稿紙",
        title: "NumDraft — 數理邏輯適性測驗與手寫草稿紙",
        desc: "與手機 App 同步 mulberry32 數學引擎，免登入 2 分鐘試做 5 題數理與 4×3 數據表判讀，支援半透明螢幕手寫草稿紙（收合保留 35% 筆跡）、60 秒配速條與 9:16 成績單 PNG。",
        cta: "立即開始 2 分鐘診斷",
      },
      notegrand: {
        badge: "1 分鐘 Web Audio 鋼琴聽音・6 國音名",
        title: "NoteGrand — 五線譜視奏與音程和弦 1 分鐘診斷",
        desc: "免麥克風權限，透過本機 Web Audio 平台鋼琴合成音、高解析 SVG 五線譜與 1 個八度琴鍵完成 1 分鐘 5 題視奏與聽音診斷，支援德式 H 記譜與 9:16 成績卡 PNG。",
        cta: "開始 1 分鐘視奏聽音診斷",
      },
    },
    portfolioH2: "全部 16 款 App",
    portfolioSub: "涵蓋日常整理、學習、視奏聽音、重訓、濾鏡相機與離線遊戲的 iOS 與 Android App。",
    statusLive: "已上架 · iOS & Android",
    statusReview: "商店審核中",
    statusTf: "TestFlight",
    statusTfTool: "TestFlight · 網頁計算機",
    statusTfDemo: "TestFlight · 網頁試玩",
    statusTfSched: "TestFlight · 網頁排程工具",
    statusTfEditor: "TestFlight · 一鍵網頁修圖",
    statusTfBlind: "TestFlight · 雙模式網頁工具",
    statusTfGlaze: "TestFlight · 30 秒試玩",
    statusTfFoil: "即將推出 · 3 包試玩",
    statusTfAke: "即將推出 · 1 局花札試玩",
    statusTfNum: "即將推出 · 2 分鐘診斷",
    statusTfNote: "即將推出 · 1 分鐘 Web Audio 診斷",
    openPage: "官方頁面",
    tryTool: "開啟網頁工具",
    playDemo: "網頁試玩",
    openSched: "排程產生器",
    openEditor: "一鍵網頁修圖",
    openBlind: "盲排 5 與 16 強",
    openGlaze: "30 秒試玩",
    openFoil: "3 包試玩",
    openAke: "試玩 1 局花札",
    openNum: "2 分鐘數理診斷",
    openNote: "1 分鐘視奏聽音診斷",
    apps: {
      swipeclean: {
        appName: "SwipeClean — 滑動照片清理",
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
        desc: "把忍住沒花的錢印成感熱紙收據。內建 10 秒一鍵按鈕、24 小時冷靜金庫、每月 4 次豁免日 7 列熱圖，免綁銀行卡。",
      },
      studyblock: {
        appName: "StudyBlock — 專注讀書計時器",
        chip: "10 分鐘課表",
        cat: "教育 · 3 秒讀書計時器與 10 分鐘課表",
        desc: "免帳號 3 秒開始專注計時，自動填滿 24 小時 × 10 分鐘螢光筆科目時間表、累積讀書書架、9:16 分享卡與JSON/CSV 備份。",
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
        desc: "單手直式三峰接龍，數學驗證 100% 必有解公平牌局、6 種 7 欄山峰牌陣、5 連擊萬用牌，直接在瀏覽器試玩今日公平種子。",
      },
      neatloop: {
        appName: "NeatLoop — 打掃排程與家事清單",
        chip: "網頁打掃產生器",
        cat: "生活風格 · 零罪惡感房間清潔追蹤",
        desc: "無上限房間 離線打掃追蹤器：3 秒套房／雙人／家庭範本、5/15/30 分鐘自動清潔衝刺、休假暫停、6 語言介面與網頁 NL1 排程產生器。",
      },
      retrohue: {
        appName: "RetroHue — 即時復古濾鏡與底片相機",
        chip: "一鍵網頁修圖",
        cat: "照片與影片 · 60fps 即時復古濾鏡相機",
        desc: "原生 64³ 3D LUT GPU 引擎驅動，支援 60fps 拍照、30fps 復古濾鏡錄影與相簿一鍵修圖：10 款原創底片色調、顆粒、暖色／稜鏡漏光與 ’98 日期印記，零浮水印 離線。",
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
        desc: "在午夜絲絨墊上滑動撕開箔卡包，收集 96 種稜鏡徽章（60/27/10/3% 透明機率與每 5 包保底 Epic+），組建 2×3 陣營羈絆小隊突破 50 波次，戰鬥中途零廣告 離線。",
      },
      akefuda: {
        appName: "AkeFuda — 花札來來・離線公正配牌",
        chip: "1 局花札試玩",
        cat: "遊戲 · SHA-256 公正配牌江戶花札來來",
        desc: "以 SHA-256 公正種子驗證 48 張牌序零作弊的正統江戶榻榻米花札來來：48 張新浮世繪向量花札、梅竹松三階零偷看 AI、即時 10 大役種雷達、每日 12 月戰與對局中零廣告。",
      },
      numdraft: {
        appName: "NumDraft — 數理邏輯適性測驗練習題庫",
        chip: "2 分鐘數理診斷",
        cat: "教育 · 免註冊數理邏輯與 4×3 圖表判讀",
        desc: "免註冊免付費牆的離線數理與圖表判讀適性測驗：一鍵半透明螢幕手寫草稿紙（收合保留 35% 筆跡）、10 大題型 × 32 種變體零誤植數學引擎、60 秒尺規配速條與作答中零廣告。",
      },
      notegrand: {
        appName: "NoteGrand — 五線譜視奏・音程和弦聽音",
        chip: "1 分鐘鋼琴聽音",
        cat: "教育 · 五線譜視奏・12 音程・三／七和弦聽音",
        desc: "直式單手 1 個八度立體鋼琴鍵盤搭配高解析 SVG 五線譜、0ms 同步多音音源（A4 440/442 Hz）、含德式 H 的 6 國音名切換與弱點熱力圖，免麥克風權限離線運作。",
      },
    },
    footerTagline: "16 款 iOS / Android App、10 款網頁工具、隱私權政策與支援服務。",
    footerColApps: "全部 16 款 App",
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
  { slug: "notegrand", name: "NoteGrand", schemaCat: "EducationalApplication", catGroup: "utilities", hasTool: true, btnClass: "btn--notegrand", statusType: "tfNote", ctaKey: "openNote", hasStore: false },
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
    if (type === "tfNote") return `<span class="status-pill status-pill--tf">${escHtml(L.statusTfNote)}</span>`;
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
        ? `              <a href="https://apps.apple.com/app/id6841664173" rel="noopener noreferrer">App Store</a>\n <a href="https://play.google.com/store/apps/details?id=com.devluce.crowngrid" rel="noopener noreferrer">Google Play</a>\n`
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
        <a href="${pagePath("notegrand", langKey)}">NoteGrand</a>
        <a href="${pagePath("numdraft", langKey)}">NumDraft</a>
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
          <div class="studio-dossier" aria-label="${escHtml(L.catalogHead)}">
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

          <article class="spotlight-card spotlight-card--notegrand">
            <div class="spotlight-card__body">
              <div class="spotlight-head">
                <img src="/assets/icons/notegrand-192.png" alt="NoteGrand icon" width="192" height="192" />
                <div class="spotlight-head__meta">
                  <span class="spotlight-badge spotlight-badge--ng">${escHtml(L.spotlights.notegrand.badge)}</span>
                  <h3 class="spotlight-card__title">${escHtml(L.spotlights.notegrand.title)}</h3>
                </div>
              </div>
              <p class="spotlight-card__desc">${escHtml(L.spotlights.notegrand.desc)}</p>
            </div>
            <div class="btn-group">
              <a class="btn btn--notegrand" href="${pagePath("notegrand", langKey)}">${escHtml(L.spotlights.notegrand.cta)}</a>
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
          <span class="filter-count tabular" data-portfolio-count data-count-template="${escHtml(F.count)}" aria-live="polite">${escHtml(F.count.replace("{n}", "16"))}</span>
        </div>

        <div class="catalog-grid" data-portfolio-grid>
${cardsHtml}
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
