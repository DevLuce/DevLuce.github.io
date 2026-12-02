/**
 * ZeroSlip Friend Savings Challenge Web Fallback (?s=<saved>&d=<days>&c=<USD|KRW>)
 * - Strictly validates s (positive finite number, <= 999999999, max 2 decimals),
 *   d (positive integer 1..99999), and c (strict whitelist: "USD" or "KRW").
 * - Uses DOM node creation and textContent exclusively (safe text rendering, zero XSS).
 * - Never mutates <link rel="canonical">.
 */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var rawSaved = params.get("s");
  var rawDays = params.get("d");
  var rawCurrency = params.get("c");

  if (!rawSaved || !rawDays || !rawCurrency) return;
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(rawSaved)) return;
  if (!/^[1-9]\d{0,4}$/.test(rawDays)) return;
  if (rawCurrency !== "USD" && rawCurrency !== "KRW") return;

  var saved = Number(rawSaved);
  var days = parseInt(rawDays, 10);
  if (!Number.isFinite(saved) || saved <= 0 || saved > 999999999) return;
  if (!Number.isInteger(days) || days < 1 || days > 99999) return;

  var root = document.getElementById("challenge-root");
  if (!root) return;

  function createReceiptSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z");
    var line1 = document.createElementNS(ns, "path");
    line1.setAttribute("d", "M8 8h8");
    var line2 = document.createElementNS(ns, "path");
    line2.setAttribute("d", "M8 12h6");
    svg.appendChild(path);
    svg.appendChild(line1);
    svg.appendChild(line2);
    return svg;
  }

  var currency = rawCurrency;
  var canonicalSaved =
    currency === "KRW"
      ? String(Math.round(saved))
      : Number.isInteger(saved)
        ? String(saved)
        : saved.toFixed(2);

  var formattedAmount =
    currency === "KRW"
      ? "₩" + Math.round(saved).toLocaleString("ko-KR")
      : "$" +
        saved.toLocaleString("en-US", {
          minimumFractionDigits: Number.isInteger(saved) ? 0 : 2,
          maximumFractionDigits: 2,
        });

  var isKo = (document.documentElement.lang || "").toLowerCase().indexOf("ko") === 0;
  var deepLink =
    "zeroslip://challenge?s=" +
    canonicalSaved +
    "&d=" +
    String(days) +
    "&c=" +
    currency;
  var launchInfoUrl = isKo ? "/zeroslip/ko/support/#launch" : "/zeroslip/support/#launch";

  var section = document.createElement("section");
  section.className = "challenge-wrap";
  section.setAttribute("aria-label", isKo ? "친구 절약 대결" : "Friend Savings Challenge");

  var container = document.createElement("div");
  container.className = "container";

  var banner = document.createElement("div");
  banner.className = "challenge-banner";

  var copyWrap = document.createElement("div");

  var eyebrow = document.createElement("div");
  eyebrow.className = "challenge-banner__eyebrow";
  eyebrow.appendChild(createReceiptSvg());
  var eyebrowText = document.createElement("span");
  eyebrowText.textContent = isKo ? "친구 절약 대결 도착" : "Friend Savings Challenge";
  eyebrow.appendChild(eyebrowText);

  var title = document.createElement("p");
  title.className = "challenge-banner__title tabular";
  title.textContent = isKo
    ? "친구가 " + String(days) + "일간 " + formattedAmount + "을 아꼈어요! 내 영수증으로 대결해 보세요"
    : "Friend saved " +
      formattedAmount +
      " in " +
      String(days) +
      (days === 1 ? " day" : " days") +
      " — Beat their receipt!";

  var sub = document.createElement("p");
  sub.className = "challenge-banner__sub";
  sub.textContent = isKo
    ? "회원가입·은행 연동 없이 안 산 돈 감열지 영수증으로 바로 대결합니다. 앱이 없다면 출시 예정 안내(TestFlight · iOS · Android · com.devluce.zeroslip)를 확인하세요."
    : "Compare your thermal savings receipt with zero accounts or bank links. ZeroSlip is coming soon to TestFlight, App Store & Google Play (com.devluce.zeroslip).";

  copyWrap.appendChild(eyebrow);
  copyWrap.appendChild(title);
  copyWrap.appendChild(sub);

  var actions = document.createElement("div");
  actions.className = "challenge-banner__actions";

  var openBtn = document.createElement("a");
  openBtn.className = "btn btn--sage-bright";
  openBtn.setAttribute("href", deepLink);
  openBtn.textContent = isKo ? "ZeroSlip 앱에서 대결하기" : "Open in ZeroSlip App";

  var infoBtn = document.createElement("a");
  infoBtn.className = "btn btn--ink-ghost";
  infoBtn.setAttribute("href", launchInfoUrl);
  infoBtn.textContent = isKo ? "출시 예정 안내 (TestFlight · iOS · Android)" : "Coming Soon (TestFlight · iOS & Android)";

  actions.appendChild(openBtn);
  actions.appendChild(infoBtn);

  banner.appendChild(copyWrap);
  banner.appendChild(actions);
  container.appendChild(banner);
  section.appendChild(container);

  while (root.firstChild) {
    root.removeChild(root.firstChild);
  }
  root.appendChild(section);
})();
