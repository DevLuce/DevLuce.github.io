/* DevLuce — Selected Apps & Craft
 * Extensible Portfolio Data & Interactive Controller (XSS-safe DOM updates)
 */
(function () {
  "use strict";

  const STORAGE_KEY = "devluce_portfolio_lang";

  /**
   * Extensible showcase registry.
   * Append future selected works here when ready to feature Work #02, #03, etc.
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
  ];

  const UI_COPY = {
    ko: {
      pageTitle: "DevLuce — 오늘의 마운드 · Selected Apps & Craft",
      metaDescription:
        "DevLuce 엄선 앱 포트폴리오. 1호 대표작 오늘의 마운드(Today Mound) — 매일 KBO 선발 투수 매치업을 잠금화면 배경화면으로 자동 생성·적용하는 네이티브 앱.",
      skipToMain: "본문으로 바로가기",
      brandSubtitle: "Selected Apps & Craft",
      workIndex: "Selected Work · 01",
      contactLabel: "문의하기",
      philosophy: "Selected Apps & Craft — 네이티브의 정밀함으로 빚은 일상의 도구.",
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
      lightboxClose: "닫기",
      lightboxPrev: "이전 화면",
      lightboxNext: "다음 화면",
    },
    en: {
      pageTitle: "DevLuce — Today Mound · Selected Apps & Craft",
      metaDescription:
        "DevLuce selected apps portfolio. Featured Work #01: Today Mound — a native app that turns daily KBO starting pitcher matchups into Lock Screen wallpapers.",
      skipToMain: "Skip to main content",
      brandSubtitle: "Selected Apps & Craft",
      workIndex: "Selected Work · 01",
      contactLabel: "Contact",
      philosophy: "Selected Apps & Craft — Everyday utility built with native precision.",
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
      lightboxClose: "Close",
      lightboxPrev: "Previous screen",
      lightboxNext: "Next screen",
    },
  };

  window.PORTFOLIO_WORKS = PORTFOLIO_WORKS;

  const activeWork = PORTFOLIO_WORKS[0];
  let currentLang = "ko";
  let lightboxIndex = 0;
  let lastFocusedTrigger = null;

  function readSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ko" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage access errors in private browsing contexts
    }
    return "ko";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ko";
    const ui = UI_COPY[currentLang];
    const workCopy = activeWork.copy[currentLang];
    const shots = activeWork.screenshots[currentLang];

    document.documentElement.lang = currentLang;
    document.title = ui.pageTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", ui.metaDescription);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === currentLang;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    setText('[data-i18n="skipToMain"]', ui.skipToMain);
    setText('[data-i18n="brandSubtitle"]', ui.brandSubtitle);
    setText('[data-i18n="workIndex"]', ui.workIndex);
    setText('[data-i18n="contactLabel"]', ui.contactLabel);
    setText('[data-i18n="philosophy"]', ui.philosophy);

    setText('[data-i18n="work.title"]', workCopy.title);
    setText('[data-i18n="work.liveStatus"]', workCopy.liveStatus);
    setText('[data-i18n="work.platformsInline"]', workCopy.platformsInline);
    setText('[data-i18n="work.summary"]', workCopy.summary);
    setText('[data-i18n="work.ctaAppStore"]', workCopy.ctaAppStore);
    setText('[data-i18n="work.ctaPlayStore"]', workCopy.ctaPlayStore);

    setText('[data-i18n="ledger.versionLabel"]', workCopy.ledgerVersionLabel);
    setText('[data-i18n="ledger.versionValue"]', workCopy.ledgerVersionValue);
    setText('[data-i18n="ledger.ratingLabel"]', workCopy.ledgerRatingLabel);
    setText('[data-i18n="ledger.ratingValue"]', workCopy.ledgerRatingValue);
    setText('[data-i18n="ledger.langLabel"]', workCopy.ledgerLangLabel);
    setText('[data-i18n="ledger.langValue"]', workCopy.ledgerLangValue);
    setText('[data-i18n="ledger.accessLabel"]', workCopy.ledgerAccessLabel);
    setText('[data-i18n="ledger.accessValue"]', workCopy.ledgerAccessValue);

    setText('[data-i18n="galleryTitle"]', ui.galleryTitle);
    setText('[data-i18n="galleryHint"]', ui.galleryHint);

    const prevScrollBtn = document.getElementById("gallery-prev");
    const nextScrollBtn = document.getElementById("gallery-next");
    if (prevScrollBtn) prevScrollBtn.setAttribute("aria-label", ui.galleryPrevLabel);
    if (nextScrollBtn) nextScrollBtn.setAttribute("aria-label", ui.galleryNextLabel);

    // Update hero triptych images (indices 2, 0, 5)
    document.querySelectorAll("[data-shot-index]").forEach((el) => {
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

    // Update gallery captions
    document.querySelectorAll("[data-gallery-caption]").forEach((el) => {
      const idx = Number(el.getAttribute("data-gallery-caption"));
      const shot = shots[idx];
      if (shot) el.textContent = shot.caption;
    });

    // Update 3 craft pillars
    setText('[data-i18n="craftTitle"]', ui.craftTitle);
    setText('[data-i18n="craftAside"]', ui.craftAside);
    workCopy.pillars.forEach((pillar, idx) => {
      setText(`[data-i18n="pillar.${idx}.title"]`, pillar.title);
      setText(`[data-i18n="pillar.${idx}.body"]`, pillar.body);
    });

    // Update specification colophon
    setText('[data-i18n="specTitle"]', ui.specTitle);
    setText('[data-i18n="specNote"]', ui.specNote);
    Object.keys(ui.specTerms).forEach((key) => {
      setText(`[data-i18n="specTerm.${key}"]`, ui.specTerms[key]);
    });
    Object.keys(workCopy.specs).forEach((key) => {
      setText(`[data-i18n="specVal.${key}"]`, workCopy.specs[key]);
    });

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
    const shots = activeWork.screenshots[currentLang];
    const shot = shots[lightboxIndex];
    if (!shot) return;

    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const counter = document.getElementById("lightbox-counter");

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

  function openLightbox(index, triggerEl) {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    const total = activeWork.screenshots[currentLang].length;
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
    const total = activeWork.screenshots[currentLang].length;
    lightboxIndex = (lightboxIndex + delta + total) % total;
    renderLightbox();
  }

  function init() {
    // Language switchers
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang === "ko" || nextLang === "en") {
          saveLang(nextLang);
          applyLanguage(nextLang);
        }
      });
    });

    // Gallery horizontal scroll buttons
    const track = document.getElementById("gallery-track");
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    if (track && prevBtn && nextBtn) {
      const scrollStep = () => Math.max(260, Math.round(track.clientWidth * 0.72));
      prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -scrollStep(), behavior: "smooth" });
      });
      nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: scrollStep(), behavior: "smooth" });
      });
    }

    // Lightbox triggers (hero triptych + gallery)
    document.querySelectorAll("[data-shot-index]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const idx = Number(trigger.getAttribute("data-shot-index")) || 0;
        openLightbox(idx, trigger);
      });
    });

    const lightbox = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");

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
      }
    });

    const initialLang = readSavedLang();
    if (initialLang !== "ko") {
      applyLanguage(initialLang);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
