/* DevLuce — Selected Apps & Craft
 * Extensible Portfolio Data & Interactive Controller (XSS-safe DOM updates)
 */
(function () {
  "use strict";

  const STORAGE_KEY = "devluce_portfolio_lang";

  /**
   * Extensible showcase registry.
   * Each entry renders into the matching <article data-work="id"> case study.
   */
  const PORTFOLIO_WORKS = [
    {
      id: "today-mound",
      index: "01",
      bundleId: "com.devluce.todaymound",
      version: "1.2.5",
      appStoreUrl: "https://apps.apple.com/kr/app/id6799967025",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.devluce.todaymound",
      playStoreLive: true,
      iconWebp: "assets/portfolio/today-mound/icon-512.webp",
      iconPng: "assets/portfolio/today-mound/icon-512.png",
      ratingKr: "4.2",
      screenshots: {
        ko: [
          {
            src: "assets/portfolio/today-mound/ko-01.webp",
            alt: "오늘의 마운드 잠금화면 선발 투수 배경화면 미리보기",
            caption: "잠금화면 매치업 프리뷰",
          },
          {
            src: "assets/portfolio/today-mound/ko-02.webp",
            alt: "오늘 선발 투수로 바뀌는 KBO 유니폼 스타일 잠금화면",
            caption: "구단별 유니폼 · 상대 선발 와펜",
          },
          {
            src: "assets/portfolio/today-mound/ko-03.webp",
            alt: "오늘의 선발 매치업 확인 및 원탭 배경화면 적용 화면",
            caption: "실시간 선발 확인 · 원탭 적용",
          },
          {
            src: "assets/portfolio/today-mound/ko-04.webp",
            alt: "홈과 원정 커스텀 배경화면 이미지 등록 화면",
            caption: "홈 · 원정 커스텀 배경화면",
          },
          {
            src: "assets/portfolio/today-mound/ko-05.webp",
            alt: "야구 없는 날 최애 선수 배경화면 순환 설정 화면",
            caption: "경기 없는 날 최애 선수 순환",
          },
          {
            src: "assets/portfolio/today-mound/ko-06.webp",
            alt: "잠금화면과 홈화면을 하나의 세트로 구성한 예시",
            caption: "잠금화면 · 홈화면 세트 구성",
          },
        ],
        en: [
          {
            src: "assets/portfolio/today-mound/en-01.webp",
            alt: "Today Mound Lock Screen starting pitcher wallpaper preview",
            caption: "Lock Screen Matchup Preview",
          },
          {
            src: "assets/portfolio/today-mound/en-02.webp",
            alt: "KBO uniform Lock Screen updated with today's starting pitcher",
            caption: "Team Uniforms & Opponent Badge",
          },
          {
            src: "assets/portfolio/today-mound/en-03.webp",
            alt: "Daily starting pitcher matchup screen with one-tap apply",
            caption: "Daily Matchup & One-Tap Apply",
          },
          {
            src: "assets/portfolio/today-mound/en-04.webp",
            alt: "Home and Away custom wallpaper configuration screen",
            caption: "Home & Away Custom Wallpapers",
          },
          {
            src: "assets/portfolio/today-mound/en-05.webp",
            alt: "Favorite player rotation screen for off-days",
            caption: "Off-Day Favorite Player Rotation",
          },
          {
            src: "assets/portfolio/today-mound/en-06.webp",
            alt: "Paired Lock Screen and Home Screen wallpaper set",
            caption: "Paired Lock & Home Screen Set",
          },
        ],
      },
      copy: {
        ko: {
          tagline: "네이티브의 정밀함으로 빚은 일상의 도구.",
          iconAlt: "오늘의 마운드 앱 아이콘",
          title: "오늘의 마운드",
          liveStatus: "App Store · Google Play 출시",
          platformsInline: "iOS 17+ · Android",
          summary:
            "매일 달라지는 KBO 정규시즌 선발 투수 매치업을 잠금화면과 홈화면 배경화면으로 자동 생성·적용하는 네이티브 앱입니다. 로그인 없이 즉시 미리보고, Apple 단축어 자동화로 매일 아침 새로운 마운드를 맞이하세요.",
          ctaAppStore: "App Store에서 보기",
          ctaPlayStore: "Google Play에서 보기",
          ledgerVersionLabel: "최신 버전",
          ledgerVersionValue: "v1.2.5",
          ledgerRatingLabel: "KR APP STORE",
          ledgerRatingValue: "★ 4.2",
          ledgerLangLabel: "지원 언어",
          ledgerLangValue: "한 · EN · 日 · 繁",
          ledgerAccessLabel: "시작 방식",
          ledgerAccessValue: "로그인 없이 사용",
          pillars: [
            {
              title: "매일 자동 선발 매치업 잠금화면",
              body: "KBO 정규시즌 경기 일정과 양 팀 선발 투수 매치업을 매일 자동 반영합니다. 구단별 홈·원정 유니폼 스타일, 상대 선발 와펜, 선발 미정·우천 취소·휴식일 최애 선수 순환까지 빠짐없이 설계했습니다.",
            },
            {
              title: "Apple 단축어 · App Intents 원탭 자동화",
              body: "회원가입이나 로그인 없이 기본 배경화면 생성과 미리보기를 즉시 사용할 수 있습니다. App Intents와 Apple 단축어를 연결해 매일 아침 원하는 시각에 잠금화면이 자동으로 갱신됩니다.",
            },
            {
              title: "네이티브 크래프트와 실시간 백엔드",
              body: "iOS SwiftUI와 Android Kotlin · Jetpack Compose 네이티브로 구현하고, Firebase Cloud Functions와 Firestore로 실시간 선발 데이터와 오늘의 응원 운세·선수 배경 해금을 안정적으로 뒷받침합니다.",
            },
          ],
          specs: {
            appName: "오늘의 마운드 (Today Mound)",
            platforms: "iOS 17.0+ (SwiftUI, App Intents) · Android (Kotlin, Jetpack Compose)",
            backend: "Firebase Cloud Functions · Cloud Firestore",
            languages: "한국어 · English · 日本語 · 繁體中文",
            privacy: "로그인 없이 기본 배경화면 생성·미리보기·단축어 사용 가능 · 선택한 사진은 기기 내 저장",
            availability: "App Store (v1.2.5) · Google Play · 무료",
          },
        },
        en: {
          tagline: "Everyday utility built with native precision.",
          iconAlt: "Today Mound app icon",
          title: "Today Mound",
          liveStatus: "Live on App Store & Google Play",
          platformsInline: "iOS 17+ · Android",
          summary:
            "A native app that automatically renders and applies each day's KBO regular-season starting pitcher matchup to your Lock Screen and Home Screen. Preview instantly without signing in, and automate every morning through Apple Shortcuts.",
          ctaAppStore: "View on App Store",
          ctaPlayStore: "View on Google Play",
          ledgerVersionLabel: "VERSION",
          ledgerVersionValue: "v1.2.5",
          ledgerRatingLabel: "KR APP STORE",
          ledgerRatingValue: "★ 4.2",
          ledgerLangLabel: "LANGUAGES",
          ledgerLangValue: "KR · EN · JA · 繁",
          ledgerAccessLabel: "ONBOARDING",
          ledgerAccessValue: "No Sign-In",
          pillars: [
            {
              title: "Daily Automated Matchup Wallpapers",
              body: "Automatically reflects daily KBO regular-season schedules and starting pitcher matchups. Covers home and away club uniform styles, opponent starter badges, TBD starters, rainouts, and off-day favorite player rotation.",
            },
            {
              title: "One-Tap Apple Shortcuts & App Intents",
              body: "Generate and preview wallpapers immediately with no account required. App Intents hands the rendered Lock Screen image directly to Apple Shortcuts for hands-free daily morning updates.",
            },
            {
              title: "Native Craft & Realtime Architecture",
              body: "Engineered natively with SwiftUI on iOS and Kotlin / Jetpack Compose on Android, backed by Firebase Cloud Functions and Cloud Firestore for live starter feeds, daily cheer fortunes, and unlockable player backgrounds.",
            },
          ],
          specs: {
            appName: "Today Mound (오늘의 마운드)",
            platforms: "iOS 17.0+ (SwiftUI, App Intents) · Android (Kotlin, Jetpack Compose)",
            backend: "Firebase Cloud Functions · Cloud Firestore",
            languages: "Korean · English · Japanese · Traditional Chinese",
            privacy: "No sign-in required for wallpaper generation, preview, or Shortcuts · Selected photos stay on device",
            availability: "App Store (v1.2.5) · Google Play · Free",
          },
        },
      },
    },
    {
      id: "typik",
      index: "02",
      bundleId: "com.roome.typik",
      version: "0.1.4",
      appStoreUrl: "https://apps.apple.com/kr/app/id6812770547",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.roome.typik",
      playStoreLive: true,
      iconWebp: "assets/portfolio/typik/icon-512.webp",
      iconPng: "assets/portfolio/typik/icon-512.png",
      screenshots: {
        ko: [
          {
            src: "assets/portfolio/typik/ko-01.webp",
            alt: "ㄷ 키에 글 다듬기를 연결해 꾹 눌러 실행하는 typik 소개 화면",
            caption: "꾹 눌러 부르는 나만의 AI 키보드",
          },
          {
            src: "assets/portfolio/typik/ko-02.webp",
            alt: "키마다 글 다듬기 · 3줄 요약 · 장소 찾기를 연결하는 기능 연결 화면",
            caption: "원하는 키에 자주 쓰는 도구 연결",
          },
          {
            src: "assets/portfolio/typik/ko-03.webp",
            alt: "키를 꾹 눌러 문장을 정중한 톤으로 다듬는 typik 키보드 화면",
            caption: "꾹 눌러 원하는 톤으로 글 다듬기",
          },
          {
            src: "assets/portfolio/typik/ko-04.webp",
            alt: "긴 공지를 키보드에서 3줄로 요약하는 화면",
            caption: "쓰던 화면에서 바로 3줄 요약",
          },
          {
            src: "assets/portfolio/typik/ko-05.webp",
            alt: "키보드 안에서 카카오맵 장소를 검색해 메시지에 넣는 화면",
            caption: "키보드 안에서 장소 찾기",
          },
        ],
        en: [
          {
            src: "assets/portfolio/typik/en-01.webp",
            alt: "typik intro screen: the P key linked to Polish, run with a long-press",
            caption: "Just Press and Hold",
          },
          {
            src: "assets/portfolio/typik/en-02.webp",
            alt: "Key mappings screen linking Polish, 3-Line Summary and Find Places to keys",
            caption: "Your Go-To Tools, on Any Key",
          },
          {
            src: "assets/portfolio/typik/en-03.webp",
            alt: "Holding a key to polish a rough draft into a clear, polite message",
            caption: "Hold a Key. Nail the Tone.",
          },
          {
            src: "assets/portfolio/typik/en-04.webp",
            alt: "A long announcement summarized into three lines inside the keyboard",
            caption: "Long Read? Get the Gist.",
          },
          {
            src: "assets/portfolio/typik/en-05.webp",
            alt: "Searching Kakao Map places in the keyboard and inserting one into a message",
            caption: "Find a Place. Drop It in Chat.",
          },
        ],
      },
      copy: {
        ko: {
          tagline: "꾹 눌러 부르는, 나만의 AI 키보드.",
          iconAlt: "typik 앱 아이콘",
          title: "typik",
          liveStatus: "App Store · Google Play 출시",
          platformsInline: "iOS 17+ · Android 8.0+",
          summary:
            "매일 쓰는 키에 자주 쓰는 기능을 연결하는 AI 키보드입니다. 톡 누르면 글자를 입력하고, 꾹 누르면 내가 지정한 글 다듬기 · 페르소나 변환 · 3줄 요약 · 장소 찾기가 쓰던 입력창에서 바로 실행됩니다.",
          ctaAppStore: "App Store에서 보기",
          ctaPlayStore: "Google Play에서 보기",
          ledgerVersionLabel: "최신 버전",
          ledgerVersionValue: "v0.1.4",
          ledgerRatingLabel: "카테고리",
          ledgerRatingValue: "생산성",
          ledgerLangLabel: "지원 언어",
          ledgerLangValue: "20개 언어",
          ledgerAccessLabel: "시작 방식",
          ledgerAccessValue: "계정 없이 사용",
          craftAside: "새 앱을 여는 대신, 이미 쓰고 있는 키보드에서 끝나도록 설계했습니다.",
          pillars: [
            {
              title: "톡 누르면 입력, 꾹 누르면 실행",
              body: "키마다 원하는 기능을 연결해 길게 누르는 순간 실행합니다. 글 다듬기는 톤과 강도를 고르고, 페르소나 변환은 상대에 맞는 말투로 바꾸며, 3줄 요약과 카카오맵 장소 찾기 결과를 쓰던 입력창에 바로 넣습니다.",
            },
            {
              title: "입력은 기기에, 전송은 실행할 때만",
              body: "평소 키 입력은 서버로 보내지 않습니다. AI 기능을 직접 실행할 때만 대상 글과 선택한 옵션을 전송하고, 빠른 입력 · 계산기 · 텍스트 변환 · 클립보드 기록은 기기 안에서 처리합니다. 마지막으로 전송한 내용은 앱 설정에서 확인할 수 있습니다.",
            },
            {
              title: "네이티브 키보드와 엣지 백엔드",
              body: "iOS는 SwiftUI 호스트 앱과 키보드 익스텐션, Android는 Kotlin · Jetpack Compose와 InputMethodService로 구현했습니다. Cloudflare Workers · Hono 백엔드가 프롬프트와 모델을 서버에서 관리하고, Durable Objects로 기기별 사용량을 집계합니다.",
            },
          ],
          specs: {
            appName: "typik",
            platforms: "iOS 17.0+ (SwiftUI, 키보드 익스텐션) · Android 8.0+ (Kotlin, Jetpack Compose, InputMethodService)",
            backend: "Cloudflare Workers · Hono · D1 · Durable Objects",
            languages: "한국어 · English 포함 20개 언어",
            privacy: "계정 없이 사용 · 평소 키 입력 미전송 · AI 기능 실행 시에만 대상 글 전송",
            availability: "App Store (v0.1.4) · Google Play (v0.1.4) · 무료",
          },
        },
        en: {
          tagline: "Your own AI keyboard, one long-press away.",
          iconAlt: "typik app icon",
          title: "typik",
          liveStatus: "Live on App Store & Google Play",
          platformsInline: "iOS 17+ · Android 8.0+",
          summary:
            "An AI keyboard that links the tools you use most to the keys you already type on. Tap to type as usual; long-press to Polish, rewrite with a Persona, get a 3-Line Summary or Find Places — right inside the text field you're working in.",
          ctaAppStore: "View on App Store",
          ctaPlayStore: "View on Google Play",
          ledgerVersionLabel: "VERSION",
          ledgerVersionValue: "v0.1.4",
          ledgerRatingLabel: "CATEGORY",
          ledgerRatingValue: "Productivity",
          ledgerLangLabel: "LANGUAGES",
          ledgerLangValue: "20 Languages",
          ledgerAccessLabel: "ONBOARDING",
          ledgerAccessValue: "No Account",
          craftAside: "Built so the job finishes in the keyboard you already use, not in another app.",
          pillars: [
            {
              title: "Tap to Type, Hold to Run",
              body: "Assign an action to any key and run it the moment you long-press. Polish lets you pick tone and strength, Persona Rewrite matches the voice to who you're writing to, and 3-Line Summary and Kakao Map place results drop straight into the field you're typing in.",
            },
            {
              title: "Keystrokes Stay on Device",
              body: "Everyday keystrokes are never sent to the server. Only the target text and chosen options leave the device, and only when you run an AI action. Quick Text, the calculator, text converters and clipboard history are handled on-device, and the last transmitted text is viewable in Settings.",
            },
            {
              title: "Native Keyboards, Edge Backend",
              body: "Built with a SwiftUI host app and keyboard extension on iOS, and Kotlin / Jetpack Compose with InputMethodService on Android. A Cloudflare Workers + Hono backend keeps prompts and models on the server, with Durable Objects metering per-device usage.",
            },
          ],
          specs: {
            appName: "typik",
            platforms: "iOS 17.0+ (SwiftUI, Keyboard Extension) · Android 8.0+ (Kotlin, Jetpack Compose, InputMethodService)",
            backend: "Cloudflare Workers · Hono · D1 · Durable Objects",
            languages: "20 languages, including Korean and English",
            privacy: "No account required · Everyday keystrokes never sent · Text leaves the device only when you run an AI action",
            availability: "App Store (v0.1.4) · Google Play (v0.1.4) · Free",
          },
        },
      },
    },
  ];

  const UI_COPY = {
    ko: {
      pageTitle: "DevLuce — 오늘의 마운드 · typik · Selected Apps & Craft",
      metaDescription:
        "DevLuce 엄선 앱 포트폴리오. 1호 오늘의 마운드 — KBO 선발 매치업을 잠금화면 배경화면으로 자동 적용하는 앱. 2호 typik — 키를 꾹 눌러 글 다듬기·요약·장소 찾기를 실행하는 AI 키보드.",
      skipToMain: "본문으로 바로가기",
      brandSubtitle: "Selected Apps & Craft",
      index: [
        { name: "오늘의 마운드", desc: "KBO 선발 매치업 잠금화면" },
        { name: "typik", desc: "꾹 눌러 부르는 AI 키보드" },
      ],
      contactLabel: "문의하기",
      galleryTitle: "실기기 화면",
      galleryHint: "클릭하여 크게 보기",
      galleryPrevLabel: "이전 스크린샷으로 스크롤",
      galleryNextLabel: "다음 스크린샷으로 스크롤",
      craftTitle: "만듦새와 아키텍처",
      craftAside: "기능을 나열하기보다 매일 손이 가는 완성도에 집중했습니다.",
      specTitle: "제품 명세",
      specNote: "앱 스토어 실출시 빌드와 운영 백엔드 기준으로 검증된 사양입니다.",
      specTerms: {
        appName: "앱 이름",
        bundleId: "번들 ID",
        platforms: "플랫폼",
        backend: "백엔드",
        languages: "지원 언어",
        privacy: "프라이버시",
        availability: "스토어",
      },
      footerCopy: "© 2026 Wonhyuk Choi · Selected Apps & Craft",
      langSwitcherLabel: "언어 선택",
      lightboxClose: "닫기",
      lightboxPrev: "이전 화면",
      lightboxNext: "다음 화면",
    },
    en: {
      pageTitle: "DevLuce — Today Mound · typik · Selected Apps & Craft",
      metaDescription:
        "DevLuce selected apps portfolio. #01 Today Mound turns daily KBO starting pitcher matchups into Lock Screen wallpapers. #02 typik is an AI keyboard you run with a long-press.",
      skipToMain: "Skip to main content",
      brandSubtitle: "Selected Apps & Craft",
      index: [
        { name: "Today Mound", desc: "KBO matchup Lock Screens" },
        { name: "typik", desc: "The press-and-hold AI keyboard" },
      ],
      contactLabel: "Contact",
      galleryTitle: "On-Device Screens",
      galleryHint: "Click any screen to inspect",
      galleryPrevLabel: "Scroll to previous screenshots",
      galleryNextLabel: "Scroll to next screenshots",
      craftTitle: "Craft & Architecture",
      craftAside: "Focused on daily utility and native finish rather than feature bloat.",
      specTitle: "Specifications",
      specNote: "Verified against the live store releases and production backend.",
      specTerms: {
        appName: "App Name",
        bundleId: "Bundle ID",
        platforms: "Platforms",
        backend: "Backend",
        languages: "Languages",
        privacy: "Privacy",
        availability: "Availability",
      },
      footerCopy: "© 2026 Wonhyuk Choi · Selected Apps & Craft",
      langSwitcherLabel: "Choose language",
      lightboxClose: "Close",
      lightboxPrev: "Previous screen",
      lightboxNext: "Next screen",
    },
  };

  window.PORTFOLIO_WORKS = PORTFOLIO_WORKS;

  const WORKS_BY_ID = {};
  PORTFOLIO_WORKS.forEach((work) => {
    WORKS_BY_ID[work.id] = work;
  });

  let currentLang = "ko";
  let langSource = "auto";
  let lightboxWork = PORTFOLIO_WORKS[0];
  let lightboxIndex = 0;
  let lastFocusedTrigger = null;

  function matchSupportedLang(tag) {
    if (!tag || typeof tag !== "string") return null;
    const lower = tag.trim().toLowerCase();
    if (lower === "ko" || lower.startsWith("ko-")) return "ko";
    if (lower === "en" || lower.startsWith("en-")) return "en";
    return null;
  }

  function detectBrowserLang() {
    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : [];
    for (let i = 0; i < candidates.length; i += 1) {
      const hit = matchSupportedLang(candidates[i]);
      if (hit) return hit;
    }
    return "en";
  }

  function resolveInitialLang() {
    if (window.__DEVLUCE_LANG__ && matchSupportedLang(window.__DEVLUCE_LANG__.lang)) {
      return {
        lang: matchSupportedLang(window.__DEVLUCE_LANG__.lang),
        source: window.__DEVLUCE_LANG__.source || "auto",
      };
    }
    try {
      const qp = new URLSearchParams(window.location.search).get("lang");
      const fromQuery = matchSupportedLang(qp);
      if (fromQuery) return { lang: fromQuery, source: "query" };
    } catch (_) {
      // Ignore invalid URL contexts
    }
    try {
      const saved = matchSupportedLang(window.localStorage.getItem(STORAGE_KEY));
      if (saved) return { lang: saved, source: "manual" };
    } catch (_) {
      // Ignore storage access errors in private browsing contexts
    }
    return { lang: detectBrowserLang(), source: "auto" };
  }

  function saveManualLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function clearLangQueryParam() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {
      // Ignore history API errors (e.g. file:// protocol)
    }
  }

  // Sets text on every match inside `scope` (document by default).
  function setText(selector, value, scope) {
    if (typeof value !== "string") return;
    (scope || document).querySelectorAll(selector).forEach((el) => {
      el.textContent = value;
    });
  }

  function workRoot(workId) {
    return document.querySelector('[data-work="' + workId + '"]');
  }

  function workOf(el) {
    const root = el && el.closest ? el.closest("[data-work]") : null;
    const id = root ? root.getAttribute("data-work") : null;
    return (id && WORKS_BY_ID[id]) || PORTFOLIO_WORKS[0];
  }

  function applyWorkLanguage(work, ui) {
    const root = workRoot(work.id);
    if (!root) return;
    const workCopy = work.copy[currentLang];
    const shots = work.screenshots[currentLang];

    setText('[data-i18n="work.tagline"]', workCopy.tagline, root);
    setText('[data-i18n="work.title"]', workCopy.title, root);
    setText('[data-i18n="work.liveStatus"]', workCopy.liveStatus, root);
    setText('[data-i18n="work.platformsInline"]', workCopy.platformsInline, root);
    setText('[data-i18n="work.summary"]', workCopy.summary, root);
    setText('[data-i18n="work.ctaAppStore"]', workCopy.ctaAppStore, root);
    setText('[data-i18n="work.ctaPlayStore"]', workCopy.ctaPlayStore, root);
    setText('[data-i18n="work.craftAside"]', workCopy.craftAside, root);

    if (workCopy.iconAlt) {
      root.querySelectorAll('[data-i18n-alt="work.iconAlt"]').forEach((img) => {
        img.setAttribute("alt", workCopy.iconAlt);
      });
    }

    setText('[data-i18n="ledger.versionLabel"]', workCopy.ledgerVersionLabel, root);
    setText('[data-i18n="ledger.versionValue"]', workCopy.ledgerVersionValue, root);
    setText('[data-i18n="ledger.ratingLabel"]', workCopy.ledgerRatingLabel, root);
    setText('[data-i18n="ledger.ratingValue"]', workCopy.ledgerRatingValue, root);
    setText('[data-i18n="ledger.langLabel"]', workCopy.ledgerLangLabel, root);
    setText('[data-i18n="ledger.langValue"]', workCopy.ledgerLangValue, root);
    setText('[data-i18n="ledger.accessLabel"]', workCopy.ledgerAccessLabel, root);
    setText('[data-i18n="ledger.accessValue"]', workCopy.ledgerAccessValue, root);

    // Hero triptych + gallery triggers share data-shot-index
    root.querySelectorAll("[data-shot-index]").forEach((el) => {
      const idx = Number(el.getAttribute("data-shot-index"));
      const shot = shots[idx];
      if (!shot) return;
      const img = el.querySelector("img");
      if (img) {
        img.setAttribute("src", shot.src);
        img.setAttribute("alt", shot.alt);
      }
      el.setAttribute("aria-label", shot.caption);
    });

    root.querySelectorAll("[data-gallery-caption]").forEach((el) => {
      const idx = Number(el.getAttribute("data-gallery-caption"));
      const shot = shots[idx];
      if (shot) el.textContent = shot.caption;
    });

    root.querySelectorAll("[data-gallery-prev]").forEach((btn) => {
      btn.setAttribute("aria-label", ui.galleryPrevLabel);
    });
    root.querySelectorAll("[data-gallery-next]").forEach((btn) => {
      btn.setAttribute("aria-label", ui.galleryNextLabel);
    });

    workCopy.pillars.forEach((pillar, idx) => {
      setText('[data-i18n="pillar.' + idx + '.title"]', pillar.title, root);
      setText('[data-i18n="pillar.' + idx + '.body"]', pillar.body, root);
    });

    Object.keys(workCopy.specs).forEach((key) => {
      setText('[data-i18n="specVal.' + key + '"]', workCopy.specs[key], root);
    });
  }

  function applyLanguage(lang, source) {
    currentLang = lang === "en" ? "en" : "ko";
    if (source) langSource = source;
    const ui = UI_COPY[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dataset.lang = currentLang;
    document.documentElement.dataset.langSource = langSource;
    document.title = ui.pageTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", ui.metaDescription);

    document.querySelectorAll(".lang-option").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === currentLang;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    const switcher = document.querySelector('[data-i18n-aria="langSwitcherLabel"]');
    if (switcher) switcher.setAttribute("aria-label", ui.langSwitcherLabel);

    setText('[data-i18n="skipToMain"]', ui.skipToMain);
    setText('[data-i18n="brandSubtitle"]', ui.brandSubtitle);
    setText('[data-i18n="contactLabel"]', ui.contactLabel);

    ui.index.forEach((entry, idx) => {
      setText('[data-i18n="index.' + idx + '.name"]', entry.name);
      setText('[data-i18n="index.' + idx + '.desc"]', entry.desc);
    });

    // Section chrome shared by every case study
    setText('[data-i18n="galleryTitle"]', ui.galleryTitle);
    setText('[data-i18n="galleryHint"]', ui.galleryHint);
    setText('[data-i18n="craftTitle"]', ui.craftTitle);
    setText('[data-i18n="craftAside"]', ui.craftAside);
    setText('[data-i18n="specTitle"]', ui.specTitle);
    setText('[data-i18n="specNote"]', ui.specNote);
    Object.keys(ui.specTerms).forEach((key) => {
      setText('[data-i18n="specTerm.' + key + '"]', ui.specTerms[key]);
    });

    PORTFOLIO_WORKS.forEach((work) => applyWorkLanguage(work, ui));

    setText('[data-i18n="footerCopy"]', ui.footerCopy);

    // Update lightbox controls & active view if open
    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    if (lbClose) lbClose.setAttribute("aria-label", ui.lightboxClose);
    if (lbPrev) lbPrev.setAttribute("aria-label", ui.lightboxPrev);
    if (lbNext) lbNext.setAttribute("aria-label", ui.lightboxNext);

    const lightbox = document.getElementById("lightbox");
    if (lightbox && !lightbox.hidden) {
      renderLightbox();
    }
  }

  function renderLightbox() {
    const shots = lightboxWork.screenshots[currentLang];
    const shot = shots[lightboxIndex];
    if (!shot) return;

    const lightbox = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const counter = document.getElementById("lightbox-counter");

    if (lightbox) lightbox.setAttribute("data-lightbox-work", lightboxWork.id);
    if (img) {
      img.setAttribute("src", shot.src);
      img.setAttribute("alt", shot.alt);
    }
    if (caption) caption.textContent = shot.caption;
    if (counter) {
      counter.textContent =
        String(lightboxIndex + 1).padStart(2, "0") +
        " / " +
        String(shots.length).padStart(2, "0");
    }
  }

  function openLightbox(work, index, triggerEl) {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    lightboxWork = work;
    const total = work.screenshots[currentLang].length;
    lightboxIndex = ((index % total) + total) % total;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    const total = lightboxWork.screenshots[currentLang].length;
    lightboxIndex = (lightboxIndex + delta + total) % total;
    renderLightbox();
  }

  // Masthead counter + index highlight follow the case study in view
  function initWorkTracking() {
    const counter = document.querySelector("[data-work-current]");
    const links = document.querySelectorAll("[data-work-link]");
    const roots = document.querySelectorAll("[data-work]");
    if (!roots.length || !("IntersectionObserver" in window)) return;

    const setActive = (workId) => {
      const work = WORKS_BY_ID[workId];
      if (!work) return;
      if (counter) counter.textContent = work.index;
      links.forEach((link) => {
        if (link.getAttribute("data-work-link") === workId) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.getAttribute("data-work"));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    roots.forEach((root) => observer.observe(root));
  }

  function init() {
    // Manual language switcher (footer utility area)
    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = matchSupportedLang(btn.getAttribute("data-lang"));
        if (!nextLang) return;
        saveManualLang(nextLang);
        clearLangQueryParam();
        applyLanguage(nextLang, "manual");
      });
    });

    // Follow OS/browser language changes automatically when no manual override is saved
    window.addEventListener("languagechange", () => {
      if (langSource !== "auto") return;
      const nextLang = detectBrowserLang();
      if (nextLang !== currentLang) {
        applyLanguage(nextLang, "auto");
      }
    });

    // Gallery horizontal scroll buttons + boundary disabled states + edge masks
    document.querySelectorAll("[data-work]").forEach((root) => {
      const track = root.querySelector("[data-gallery-track]");
      const prevBtn = root.querySelector("[data-gallery-prev]");
      const nextBtn = root.querySelector("[data-gallery-next]");
      if (!track || !prevBtn || !nextBtn) return;

      const syncGalleryControls = () => {
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        const atStart = track.scrollLeft <= 2;
        const atEnd = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
        prevBtn.disabled = atStart;
        nextBtn.disabled = atEnd;
        track.classList.toggle("is-scrollable-start", !atStart);
        track.classList.toggle("is-scrollable-end", !atEnd);
      };

      const scrollStep = () => Math.max(240, Math.round(track.clientWidth * 0.72));
      prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -scrollStep(), behavior: "smooth" });
      });
      nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: scrollStep(), behavior: "smooth" });
      });

      track.addEventListener("scroll", syncGalleryControls, { passive: true });
      window.addEventListener("resize", syncGalleryControls, { passive: true });
      syncGalleryControls();
    });

    // Lightbox triggers (hero triptych + gallery)
    document.querySelectorAll("[data-shot-index]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const idx = Number(trigger.getAttribute("data-shot-index")) || 0;
        openLightbox(workOf(trigger), idx, trigger);
      });
    });

    const lightbox = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbFocusables = [lbClose, lbPrev, lbNext].filter(Boolean);

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));

    if (lightbox) {
      lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (!lightbox || lightbox.hidden) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      } else if (event.key === "Tab" && lbFocusables.length) {
        const first = lbFocusables[0];
        const last = lbFocusables[lbFocusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    initWorkTracking();

    const resolved = resolveInitialLang();
    langSource = resolved.source;
    if (resolved.lang !== "ko") {
      applyLanguage(resolved.lang, resolved.source);
    } else {
      document.documentElement.lang = "ko";
      document.documentElement.dataset.lang = "ko";
      document.documentElement.dataset.langSource = resolved.source;
    }
    delete document.documentElement.dataset.i18nPending;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
