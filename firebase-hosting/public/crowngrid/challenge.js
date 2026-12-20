/**
 * CrownGrid Friend Challenge Web Fallback (?d=<day>&t=<sec>)
 * - Strictly validates d (1..99999) and t (1..86399) as positive integers.
 * - Uses DOM node creation and textContent exclusively (safe text rendering, zero XSS).
 * - Supports 6 languages (en, ko, ja, es, de, zh-Hant) via <html lang>.
 * - Never mutates <link rel="canonical">.
 */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var rawDay = params.get("d");
  var rawTime = params.get("t");

  if (!rawDay || !rawTime) return;
  if (!/^[1-9]\d{0,4}$/.test(rawDay) || !/^[1-9]\d{0,4}$/.test(rawTime)) return;

  var day = parseInt(rawDay, 10);
  var sec = parseInt(rawTime, 10);
  if (day < 1 || day > 99999 || sec < 1 || sec > 86399) return;

  var root = document.getElementById("challenge-root");
  if (!root) return;

  function pad2(n) {
    return n < 10 ? "0" + String(n) : String(n);
  }

  function formatDuration(totalSeconds) {
    var mins = Math.floor(totalSeconds / 60);
    var remSec = totalSeconds % 60;
    return pad2(mins) + ":" + pad2(remSec);
  }

  function resolveLang() {
    var raw = (document.documentElement.lang || "en").toLowerCase();
    if (raw.indexOf("ko") === 0) return "ko";
    if (raw.indexOf("ja") === 0) return "ja";
    if (raw.indexOf("es") === 0) return "es";
    if (raw.indexOf("de") === 0) return "de";
    if (raw.indexOf("zh") === 0) return "zh-hant";
    return "en";
  }

  var COPY = {
    en: {
      aria: "Friend Time Challenge",
      eyebrow: "Friend Time Duel",
      dailyPrefix: "DAILY #",
      title: function (d, t) {
        return "Friend cleared Daily #" + d + " in " + t + " — Can you beat it?";
      },
      sub: "Race the exact same verified board with zero account required. Get CrownGrid on the App Store or Google Play.",
      openBtn: "Open in CrownGrid App",
      iosBtn: "Download on App Store",
      playBtn: "Get it on Google Play",
    },
    ko: {
      aria: "친구 기록 도전",
      eyebrow: "친구 도전장 도착",
      dailyPrefix: "데일리 #",
      title: function (d, t) {
        return "친구가 데일리 #" + d + "를 " + t + "에 풀었어요! 기록 깨기에 도전하세요";
      },
      sub: "회원가입 없이 동일한 보드로 바로 대결합니다. 앱이 없다면 App Store 또는 Google Play에서 다운로드하세요.",
      openBtn: "CrownGrid 앱에서 도전하기",
      iosBtn: "App Store에서 다운로드",
      playBtn: "Google Play에서 받기",
    },
    ja: {
      aria: "友達タイム挑戦",
      eyebrow: "友達からの挑戦状",
      dailyPrefix: "デイリー #",
      title: function (d, t) {
        return "友達がデイリー #" + d + " を " + t + " でクリア！記録超えに挑戦しよう";
      },
      sub: "アカウント登録なしで同じ盤面に挑戦できます。App Store または Google Play から入手してください。",
      openBtn: "CrownGrid アプリで挑戦",
      iosBtn: "App Store で入手",
      playBtn: "Google Play で入手",
    },
    es: {
      aria: "Reto de tiempo con amigos",
      eyebrow: "Duelo de tiempo",
      dailyPrefix: "DIARIO #",
      title: function (d, t) {
        return "Tu amigo completó el Diario #" + d + " en " + t + " — ¿Puedes superarlo?";
      },
      sub: "Compite en el mismo tablero verificado sin crear cuenta. Descarga CrownGrid en App Store o Google Play.",
      openBtn: "Abrir en CrownGrid",
      iosBtn: "Descargar en App Store",
      playBtn: "Obtener en Google Play",
    },
    de: {
      aria: "Freunde-Zeitduell",
      eyebrow: "Freunde-Zeitduell",
      dailyPrefix: "TAGES-NR. #",
      title: function (d, t) {
        return "Dein Freund löste Tagesrätsel #" + d + " in " + t + " – schaffst du es schneller?";
      },
      sub: "Tritt ohne Konto auf exakt demselben geprüften Brett an. Hol dir CrownGrid im App Store oder bei Google Play.",
      openBtn: "In CrownGrid öffnen",
      iosBtn: "Im App Store laden",
      playBtn: "Bei Google Play holen",
    },
    "zh-hant": {
      aria: "好友計時挑戰",
      eyebrow: "收到好友戰帖",
      dailyPrefix: "每日 #",
      title: function (d, t) {
        return "好友以 " + t + " 通關每日 #" + d + "！快來挑戰刷新紀錄";
      },
      sub: "無須帳號即可在同一盤面展開計時對戰。可前往 App Store 或 Google Play 下載 CrownGrid。",
      openBtn: "在 CrownGrid App 中挑戰",
      iosBtn: "前往 App Store 下載",
      playBtn: "前往 Google Play 下載",
    },
  };

  function createCrownSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M3 18h18v2H3v-2zm0-2 2-9 5 4 2-6 2 6 5-4 2 9H3z");
    svg.appendChild(path);
    return svg;
  }

  var formattedTime = formatDuration(sec);
  var lang = resolveLang();
  var t = COPY[lang] || COPY.en;
  var deepLink = "crowngrid://challenge?d=" + String(day) + "&t=" + String(sec);
  var appStoreUrl = "https://apps.apple.com/app/id6841664173?ct=web_crowngrid_challenge_banner&mt=8";
  var playStoreUrl = "https://play.google.com/store/apps/details?id=com.devluce.crowngrid&referrer=utm_source%3Ddevluce_web%26utm_medium%3Dchallenge_banner%26utm_campaign%3Dcrowngrid";

  var section = document.createElement("section");
  section.className = "challenge-wrap";
  section.setAttribute("aria-label", t.aria);

  var container = document.createElement("div");
  container.className = "container";

  var banner = document.createElement("div");
  banner.className = "challenge-banner";

  var copyWrap = document.createElement("div");

  var metaRow = document.createElement("div");
  metaRow.className = "challenge-banner__meta";

  var eyebrow = document.createElement("span");
  eyebrow.className = "challenge-banner__eyebrow";
  eyebrow.appendChild(createCrownSvg());
  var eyebrowText = document.createElement("span");
  eyebrowText.textContent = t.eyebrow;
  eyebrow.appendChild(eyebrowText);

  var timePill = document.createElement("span");
  timePill.className = "challenge-banner__time tabular";
  timePill.textContent = t.dailyPrefix + String(day) + " · " + formattedTime;

  metaRow.appendChild(eyebrow);
  metaRow.appendChild(timePill);

  var title = document.createElement("p");
  title.className = "challenge-banner__title tabular";
  title.textContent = t.title(String(day), formattedTime);

  var sub = document.createElement("p");
  sub.className = "challenge-banner__sub";
  sub.textContent = t.sub;

  copyWrap.appendChild(metaRow);
  copyWrap.appendChild(title);
  copyWrap.appendChild(sub);

  var actions = document.createElement("div");
  actions.className = "challenge-banner__actions";

  var openBtn = document.createElement("a");
  openBtn.className = "btn btn--gold";
  openBtn.setAttribute("href", deepLink);
  openBtn.textContent = t.openBtn;

  var storeBtn = document.createElement("a");
  storeBtn.className = "btn btn--slate-ghost";
  storeBtn.setAttribute("href", appStoreUrl);
  storeBtn.setAttribute("rel", "noopener noreferrer");
  storeBtn.setAttribute("data-analytics-event", "store_cta_click");
  storeBtn.setAttribute("data-app", "crowngrid");
  storeBtn.setAttribute("data-store", "app_store");
  storeBtn.setAttribute("data-slot", "challenge_banner");
  storeBtn.textContent = t.iosBtn;

  var playBtn = document.createElement("a");
  playBtn.className = "btn btn--slate-ghost";
  playBtn.setAttribute("href", playStoreUrl);
  playBtn.setAttribute("rel", "noopener noreferrer");
  playBtn.setAttribute("data-analytics-event", "store_cta_click");
  playBtn.setAttribute("data-app", "crowngrid");
  playBtn.setAttribute("data-store", "google_play");
  playBtn.setAttribute("data-slot", "challenge_banner");
  playBtn.textContent = t.playBtn;

  actions.appendChild(openBtn);
  actions.appendChild(storeBtn);
  actions.appendChild(playBtn);

  banner.appendChild(copyWrap);
  banner.appendChild(actions);
  container.appendChild(banner);
  section.appendChild(container);

  while (root.firstChild) {
    root.removeChild(root.firstChild);
  }
  root.appendChild(section);
})();
