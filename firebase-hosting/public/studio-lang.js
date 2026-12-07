/* DevLuce App Studio — Browser Primary Language Auto-Detection & Manual Footer Switcher
 * Zero-FOUC synchronous <head> guard + SEO/crawler protection + zero redirect loops.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "devluce-studio-lang";
  var VALID_LANGS = { en: true, ko: true, ja: true, es: true, de: true, "zh-hant": true };
  var BOT_UA_RE =
    /bot|crawl|spider|slurp|mediapartners|lighthouse|googleother|bingpreview|duckduckbot|yandex|baiduspider|facebookexternalhit|twitterbot|slackbot|applebot|whatsapp|telegrambot|discordbot|pinterest|embedly|quora|outbrain|vkshare|w3c_validator/i;

  function normalizeLangKey(raw) {
    if (!raw) return null;
    var s = String(raw).trim().toLowerCase().replace(/_/g, "-");
    if (s === "ko" || s.indexOf("ko-") === 0) return "ko";
    if (s === "ja" || s.indexOf("ja-") === 0) return "ja";
    if (s === "es" || s.indexOf("es-") === 0) return "es";
    if (s === "de" || s.indexOf("de-") === 0) return "de";
    if (
      s === "zh-hant" ||
      s.indexOf("zh-hant-") === 0 ||
      s === "zh-tw" ||
      s.indexOf("zh-tw-") === 0 ||
      s === "zh-hk" ||
      s.indexOf("zh-hk-") === 0 ||
      s === "zh-mo" ||
      s.indexOf("zh-mo-") === 0
    ) {
      return "zh-hant";
    }
    if (s === "en" || s.indexOf("en-") === 0) return "en";
    return null;
  }

  function readManualLang() {
    try {
      var val = window.localStorage.getItem(STORAGE_KEY);
      if (val && VALID_LANGS[val]) return val;
    } catch (_) {
      // Ignore storage restrictions (e.g. private browsing / disabled storage)
    }
    return null;
  }

  function saveManualLang(langKey) {
    if (!langKey || !VALID_LANGS[langKey]) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, langKey);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function detectBrowserLang() {
    var list = [];
    if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
      list = navigator.languages;
    } else if (navigator.language) {
      list = [navigator.language];
    }
    for (var i = 0; i < list.length; i++) {
      var mapped = normalizeLangKey(list[i]);
      if (mapped) return mapped;
    }
    return "en";
  }

  function isCrawlerOrBot() {
    try {
      if (navigator.webdriver === true) return true;
      var ua = navigator.userAgent || "";
      if (BOT_UA_RE.test(ua)) return true;
    } catch (_) {
      return true;
    }
    return false;
  }

  function normalizePathname(p) {
    return String(p || "/").replace(/\/index\.html$/i, "/");
  }

  function getAlternatePaths() {
    var map = Object.create(null);
    var links = document.querySelectorAll('link[rel="alternate"][hreflang][href]');
    for (var i = 0; i < links.length; i++) {
      var hl = links[i].getAttribute("hreflang");
      var href = links[i].getAttribute("href");
      if (!hl || !href || hl.toLowerCase() === "x-default") continue;
      var key = hl.toLowerCase() === "zh-hant" ? "zh-hant" : normalizeLangKey(hl);
      if (!key) continue;
      try {
        var parsed = new URL(href, window.location.origin);
        map[key] = parsed.pathname;
      } catch (_) {
        // Ignore malformed URL
      }
    }
    return map;
  }

  function maybeAutoRedirect() {
    if (isCrawlerOrBot()) return;

    // Respect explicit ?lang=... query parameter
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.has("lang")) return;
    } catch (_) {
      // Ignore
    }

    // Only auto-redirect from default English base routes; never override explicit localized URLs
    var currentLang = normalizeLangKey(document.documentElement.getAttribute("lang")) || "en";
    if (currentLang !== "en") return;

    var alts = getAlternatePaths();
    var manualLang = readManualLang();
    var desiredLang = manualLang || detectBrowserLang();

    if (!desiredLang || desiredLang === "en") return;

    var targetPathname = alts[desiredLang];
    if (!targetPathname) return;

    if (normalizePathname(targetPathname) === normalizePathname(window.location.pathname)) {
      return;
    }

    var targetUrl = targetPathname + (window.location.search || "") + (window.location.hash || "");
    window.location.replace(targetUrl);
  }

  // Run synchronously in <head> right after <link rel="alternate" hreflang="..."> tags
  maybeAutoRedirect();

  // Persist manual language choice ONLY when user explicitly selects from the language switcher
  document.addEventListener("click", function (event) {
    if (!event || event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    var target = event.target;
    if (!target || typeof target.closest !== "function") return;
    var link = target.closest("[data-lang-switcher] a[data-lang-choice]");
    if (!link) return;
    var chosen = link.getAttribute("data-lang-choice");
    if (chosen && VALID_LANGS[chosen]) {
      saveManualLang(chosen);
    }
  });
})();
