/**
 * ZeroSlip Friend Savings Challenge Web Fallback (?s=<saved>&d=<days>&c=<USD|KRW>)
 * - Strictly validates s (positive finite number, <= 999999999, max 2 decimals),
 *   d (positive integer 1..99999), and c (strict whitelist: "USD" or "KRW").
 * - Uses DOM node creation and textContent exclusively (safe text rendering, zero XSS).
 * - Supports 6 languages (en, ko, ja, es, de, zh-Hant) via <html lang>.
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
      aria: "Friend Savings Challenge",
      eyebrow: "Friend Savings Challenge",
      title: function (amt, d) {
        return "Friend saved " + amt + " in " + d + (d === 1 ? " day" : " days") + " — Beat their receipt!";
      },
      sub: "Compare your thermal savings receipt with zero accounts or bank links. ZeroSlip is coming soon to TestFlight, App Store & Google Play (com.devluce.zeroslip).",
      openBtn: "Open in ZeroSlip App",
      infoBtn: "Coming Soon (TestFlight · iOS & Android)",
      launchUrl: "/zeroslip/support/#launch",
    },
    ko: {
      aria: "친구 절약 대결",
      eyebrow: "친구 절약 대결 도착",
      title: function (amt, d) {
        return "친구가 " + d + "일간 " + amt + "을 아꼈어요! 내 영수증으로 대결해 보세요";
      },
      sub: "회원가입·은행 연동 없이 안 산 돈 감열지 영수증으로 바로 대결합니다. 앱이 없다면 출시 예정 안내(TestFlight · iOS · Android · com.devluce.zeroslip)를 확인하세요.",
      openBtn: "ZeroSlip 앱에서 대결하기",
      infoBtn: "출시 예정 안내 (TestFlight · iOS · Android)",
      launchUrl: "/zeroslip/ko/support/#launch",
    },
    ja: {
      aria: "友達節約対決",
      eyebrow: "友達からの節約対決",
      title: function (amt, d) {
        return "友達が" + d + "日間で" + amt + "を節約！自分のレシートで対決しよう";
      },
      sub: "会員登録・銀行連携なしで感熱紙レシートを比べられます。ZeroSlip は TestFlight・App Store・Google Play 公開準備中（com.devluce.zeroslip）。",
      openBtn: "ZeroSlip アプリで開く",
      infoBtn: "公開予定案内（TestFlight · iOS & Android）",
      launchUrl: "/zeroslip/support/#launch",
    },
    es: {
      aria: "Reto de ahorro entre amigos",
      eyebrow: "Reto de ahorro",
      title: function (amt, d) {
        return "Tu amigo ahorró " + amt + " en " + d + (d === 1 ? " día" : " días") + " — ¡Supera su recibo!";
      },
      sub: "Compara tu recibo térmico sin cuentas ni conexión bancaria. ZeroSlip llegará pronto a TestFlight, App Store y Google Play (com.devluce.zeroslip).",
      openBtn: "Abrir en ZeroSlip",
      infoBtn: "Próximamente (TestFlight · iOS y Android)",
      launchUrl: "/zeroslip/support/#launch",
    },
    de: {
      aria: "Freunde-Spar-Challenge",
      eyebrow: "Freunde-Spar-Challenge",
      title: function (amt, d) {
        return "Dein Freund hat " + amt + " in " + d + (d === 1 ? " Tag" : " Tagen") + " gespart – schlag den Beleg!";
      },
      sub: "Vergleiche deinen Thermobeleg ohne Konto und ohne Bankverbindung. ZeroSlip erscheint bald für TestFlight, App Store & Google Play (com.devluce.zeroslip).",
      openBtn: "In ZeroSlip öffnen",
      infoBtn: "Bald verfügbar (TestFlight · iOS & Android)",
      launchUrl: "/zeroslip/support/#launch",
    },
    "zh-hant": {
      aria: "好友省錢對決",
      eyebrow: "收到好友省錢對決",
      title: function (amt, d) {
        return "好友在 " + d + " 天內省下 " + amt + "！快用你的收據來挑戰";
      },
      sub: "免登入、免綁銀行就能比拚感熱紙省錢收據。ZeroSlip 即將於 TestFlight、App Store 與 Google Play 推出（com.devluce.zeroslip）。",
      openBtn: "在 ZeroSlip App 中開啟",
      infoBtn: "即將推出（TestFlight · iOS 與 Android）",
      launchUrl: "/zeroslip/support/#launch",
    },
  };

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

  var lang = resolveLang();
  var t = COPY[lang] || COPY.en;
  var deepLink =
    "zeroslip://challenge?s=" +
    canonicalSaved +
    "&d=" +
    String(days) +
    "&c=" +
    currency;

  var section = document.createElement("section");
  section.className = "challenge-wrap";
  section.setAttribute("aria-label", t.aria);

  var container = document.createElement("div");
  container.className = "container";

  var banner = document.createElement("div");
  banner.className = "challenge-banner";

  var copyWrap = document.createElement("div");

  var eyebrow = document.createElement("div");
  eyebrow.className = "challenge-banner__eyebrow";
  eyebrow.appendChild(createReceiptSvg());
  var eyebrowText = document.createElement("span");
  eyebrowText.textContent = t.eyebrow;
  eyebrow.appendChild(eyebrowText);

  var title = document.createElement("p");
  title.className = "challenge-banner__title tabular";
  title.textContent = t.title(formattedAmount, days);

  var sub = document.createElement("p");
  sub.className = "challenge-banner__sub";
  sub.textContent = t.sub;

  copyWrap.appendChild(eyebrow);
  copyWrap.appendChild(title);
  copyWrap.appendChild(sub);

  var actions = document.createElement("div");
  actions.className = "challenge-banner__actions";

  var openBtn = document.createElement("a");
  openBtn.className = "btn btn--sage-bright";
  openBtn.setAttribute("href", deepLink);
  openBtn.textContent = t.openBtn;

  var infoBtn = document.createElement("a");
  infoBtn.className = "btn btn--ink-ghost";
  infoBtn.setAttribute("href", t.launchUrl);
  infoBtn.textContent = t.infoBtn;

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
