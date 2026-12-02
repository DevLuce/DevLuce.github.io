/**
 * CrownGrid Friend Challenge Web Fallback (?d=<day>&t=<sec>)
 * - Strictly validates d (1..99999) and t (1..86399) as positive integers.
 * - Uses DOM node creation and textContent exclusively (safe text rendering, zero XSS).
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

  var formattedTime = formatDuration(sec);
  var isKo = (document.documentElement.lang || "").toLowerCase().indexOf("ko") === 0;
  var deepLink = "crowngrid://challenge?d=" + String(day) + "&t=" + String(sec);
  var appStoreUrl = "https://apps.apple.com/app/id6841664173";
  var playStoreUrl = "https://play.google.com/store/apps/details?id=com.devluce.crowngrid";

  var section = document.createElement("section");
  section.className = "challenge-wrap";
  section.setAttribute("aria-label", isKo ? "친구 기록 도전" : "Friend Time Challenge");

  var container = document.createElement("div");
  container.className = "container";

  var banner = document.createElement("div");
  banner.className = "challenge-banner";

  var copyWrap = document.createElement("div");

  var eyebrow = document.createElement("div");
  eyebrow.className = "challenge-banner__eyebrow";
  eyebrow.textContent = isKo ? "👑 친구 도전장 도착" : "👑 Friend Challenge Link";

  var title = document.createElement("p");
  title.className = "challenge-banner__title tabular";
  title.textContent = isKo
    ? "친구가 데일리 #" + String(day) + "를 " + formattedTime + "에 풀었어요! 기록 깨기에 도전하세요"
    : "Friend cleared Daily #" + String(day) + " in " + formattedTime + " — Can you beat it?";

  var sub = document.createElement("p");
  sub.className = "challenge-banner__sub";
  sub.textContent = isKo
    ? "회원가입 없이 동일한 보드로 바로 대결합니다. 앱이 없다면 App Store 또는 Google Play에서 다운로드하세요 (com.devluce.crowngrid)."
    : "Race the exact same verified board with zero account required. Get CrownGrid on the App Store or Google Play (com.devluce.crowngrid).";

  copyWrap.appendChild(eyebrow);
  copyWrap.appendChild(title);
  copyWrap.appendChild(sub);

  var actions = document.createElement("div");
  actions.className = "challenge-banner__actions";

  var openBtn = document.createElement("a");
  openBtn.className = "btn btn--gold";
  openBtn.setAttribute("href", deepLink);
  openBtn.textContent = isKo ? "CrownGrid 앱에서 도전하기" : "Open in CrownGrid App";

  var storeBtn = document.createElement("a");
  storeBtn.className = "btn btn--slate-ghost";
  storeBtn.setAttribute("href", appStoreUrl);
  storeBtn.setAttribute("rel", "noopener noreferrer");
  storeBtn.textContent = isKo ? "App Store에서 다운로드" : "Download on App Store";

  var playBtn = document.createElement("a");
  playBtn.className = "btn btn--slate-ghost";
  playBtn.setAttribute("href", playStoreUrl);
  playBtn.setAttribute("rel", "noopener noreferrer");
  playBtn.textContent = isKo ? "Google Play에서 받기" : "Get it on Google Play";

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
