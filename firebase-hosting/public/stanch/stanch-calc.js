/* Stanch — 30-Second Browser-Local Betting Cost Calculator
 * Strict 0-byte privacy guarantee:
 *  - Zero network calls, zero cookies, zero browser storage, zero URL parameter writes
 *  - Pure DOM node construction via createElement and textContent only
 *  - Works offline in airplane mode once loaded.
 */
(function () {
  "use strict";

  var CURRENCIES = {
    USD: { symbol: "$", locale: "en-US", presets: [25, 50, 100, 150, 300, 500], def: 100, units: [500, 1000, 2000] },
    CAD: { symbol: "CA$", locale: "en-CA", presets: [25, 50, 100, 150, 300, 500], def: 100, units: [650, 1400, 2800] },
    GBP: { symbol: "£", locale: "en-GB", presets: [25, 50, 100, 150, 300, 500], def: 100, units: [400, 900, 1600] },
    AUD: { symbol: "A$", locale: "en-AU", presets: [25, 50, 100, 150, 300, 500], def: 100, units: [750, 1600, 3000] },
    EUR: { symbol: "€", locale: "de-DE", presets: [25, 50, 100, 150, 300, 500], def: 100, units: [450, 1000, 1800] },
    KRW: { symbol: "₩", locale: "ko-KR", presets: [30000, 50000, 100000, 200000, 400000, 700000], def: 100000, units: [600000, 1400000, 2500000] },
    JPY: { symbol: "¥", locale: "ja-JP", presets: [3000, 5000, 10000, 20000, 40000, 70000], def: 10000, units: [60000, 150000, 280000] },
    TWD: { symbol: "NT$", locale: "zh-TW", presets: [500, 1500, 3000, 5000, 10000, 15000], def: 3000, units: [15000, 32000, 60000] },
    NZD: { symbol: "NZ$", locale: "en-NZ", presets: [25, 50, 100, 150, 300, 500], def: 100, units: [800, 1700, 3200] },
    CHF: { symbol: "CHF", locale: "de-CH", presets: [25, 50, 100, 150, 300, 500], def: 100, units: [500, 950, 1800] },
    SEK: { symbol: "kr", locale: "sv-SE", presets: [250, 500, 1000, 1500, 3000, 5000], def: 1000, units: [5000, 11000, 20000] },
    NOK: { symbol: "kr", locale: "nb-NO", presets: [250, 500, 1000, 1500, 3000, 5000], def: 1000, units: [5000, 11000, 20000] },
    MXN: { symbol: "MX$", locale: "es-MX", presets: [500, 1000, 2000, 3000, 6000, 10000], def: 2000, units: [8000, 20000, 35000] },
    BRL: { symbol: "R$", locale: "pt-BR", presets: [100, 250, 500, 800, 1500, 2500], def: 500, units: [2000, 6000, 10000] },
    SGD: { symbol: "S$", locale: "en-SG", presets: [25, 50, 100, 150, 300, 500], def: 100, units: [650, 1400, 2500] },
  };

  var CURRENCY_ORDER = [
    "USD", "KRW", "JPY", "EUR", "TWD",
    "CAD", "GBP", "AUD", "NZD", "CHF",
    "SEK", "NOK", "MXN", "BRL", "SGD",
  ];

  var ZERO_DECIMAL = { KRW: true, JPY: true, TWD: true };

  function parsePositiveNumber(raw) {
    if (raw == null) return NaN;
    var cleaned = String(raw).trim().replace(/\s+/g, "").replace(/,/g, ".");
    if (!cleaned) return NaN;
    var parts = cleaned.split(".");
    if (parts.length > 2) {
      cleaned = parts.slice(0, -1).join("") + "." + parts[parts.length - 1];
    }
    var n = Number(cleaned);
    return Number.isFinite(n) ? n : NaN;
  }

  function formatMoney(amount, code, displayLocale) {
    var digits = ZERO_DECIMAL[code] ? 0 : 0;
    try {
      return new Intl.NumberFormat(displayLocale || "en-US", {
        style: "currency",
        currency: code,
        maximumFractionDigits: digits,
        minimumFractionDigits: digits,
      }).format(Math.round(amount));
    } catch (_) {
      var info = CURRENCIES[code] || CURRENCIES.USD;
      return info.symbol + Math.round(amount).toLocaleString();
    }
  }

  function formatDecimal(val, displayLocale) {
    var rounded = val >= 10 ? Math.round(val) : Math.round(val * 10) / 10;
    try {
      return new Intl.NumberFormat(displayLocale || "en-US", {
        maximumFractionDigits: rounded >= 10 ? 0 : 1,
      }).format(rounded);
    } catch (_) {
      return String(rounded);
    }
  }

  function fillTemplate(tpl, value) {
    return String(tpl || "{n}").replace("{n}", String(value));
  }

  function initCalculator(root) {
    var i18nEl = document.getElementById("stanch-calc-i18n");
    if (!i18nEl) return;

    var cfg;
    try {
      cfg = JSON.parse(i18nEl.textContent || "{}");
    } catch (_) {
      return;
    }

    var displayLocale = cfg.locale || "en-US";
    var currencySelect = root.querySelector('[data-calc="currency"]');
    var weeklyInput = root.querySelector('[data-calc="weekly"]');
    var monthsInput = root.querySelector('[data-calc="months"]');
    var goalInput = root.querySelector('[data-calc="goal"]');
    var presetsWrap = root.querySelector('[data-calc="presets"]');
    var errEl = root.querySelector('[data-calc="error"]');
    var outYear = root.querySelector('[data-calc="out-year"]');
    var outPast = root.querySelector('[data-calc="out-past"]');
    var outPastCard = root.querySelector('[data-calc="card-past"]');
    var outGoal = root.querySelector('[data-calc="out-goal"]');
    var outGoalCard = root.querySelector('[data-calc="card-goal"]');
    var altWrap = root.querySelector('[data-calc="alt-grid"]');

    if (!currencySelect || !weeklyInput || !outYear || !presetsWrap || !altWrap) return;

    var currentCurrency = CURRENCIES[cfg.defaultCurrency] ? cfg.defaultCurrency : "USD";

    // Populate currency select safely via createElement
    while (currencySelect.firstChild) currencySelect.removeChild(currencySelect.firstChild);
    for (var i = 0; i < CURRENCY_ORDER.length; i++) {
      var code = CURRENCY_ORDER[i];
      var opt = document.createElement("option");
      opt.value = code;
      opt.textContent = code + " (" + CURRENCIES[code].symbol + ")";
      if (code === currentCurrency) opt.selected = true;
      currencySelect.appendChild(opt);
    }

    function renderPresets() {
      var info = CURRENCIES[currentCurrency];
      while (presetsWrap.firstChild) presetsWrap.removeChild(presetsWrap.firstChild);
      var currentVal = parsePositiveNumber(weeklyInput.value);
      for (var p = 0; p < info.presets.length; p++) {
        var amt = info.presets[p];
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "st-preset-btn";
        btn.setAttribute("data-preset", String(amt));
        btn.setAttribute("aria-pressed", currentVal === amt ? "true" : "false");
        btn.textContent = formatMoney(amt, currentCurrency, displayLocale);
        presetsWrap.appendChild(btn);
      }
    }

    function syncPresetHighlight(val) {
      var buttons = presetsWrap.querySelectorAll("button[data-preset]");
      for (var j = 0; j < buttons.length; j++) {
        var pVal = Number(buttons[j].getAttribute("data-preset"));
        buttons[j].setAttribute("aria-pressed", val === pVal ? "true" : "false");
      }
    }

    function renderAltCards(yearly, info) {
      var grocUnit = info.units[0];
      var phoneUnit = info.units[1];
      var tripUnit = info.units[2];

      var grocVal = yearly / grocUnit;
      var phoneVal = yearly / phoneUnit;
      var tripVal = yearly / tripUnit;

      var items = [
        {
          name: cfg.altGroceries || "Groceries",
          val: fillTemplate(cfg.unitMonths || "{n} mo", formatDecimal(grocVal, displayLocale)),
          pct: Math.min(100, Math.max(8, Math.round((grocVal / 18) * 100))),
        },
        {
          name: cfg.altPhone || "New phone",
          val: fillTemplate(cfg.unitCount || "{n}×", formatDecimal(phoneVal, displayLocale)),
          pct: Math.min(100, Math.max(8, Math.round((phoneVal / 8) * 100))),
        },
        {
          name: cfg.altTrip || "Trips",
          val: fillTemplate(cfg.unitCount || "{n}×", formatDecimal(tripVal, displayLocale)),
          pct: Math.min(100, Math.max(8, Math.round((tripVal / 5) * 100))),
        },
        {
          name: cfg.altEmergency || "Emergency fund",
          val: formatMoney(yearly, currentCurrency, displayLocale),
          pct: 100,
        },
      ];

      while (altWrap.firstChild) altWrap.removeChild(altWrap.firstChild);
      for (var k = 0; k < items.length; k++) {
        var card = document.createElement("div");
        card.className = "st-alt-card";

        var top = document.createElement("div");
        top.className = "st-alt-card__top";

        var nameSpan = document.createElement("span");
        nameSpan.className = "st-alt-card__name";
        nameSpan.textContent = items[k].name;

        var valSpan = document.createElement("span");
        valSpan.className = "st-alt-card__val";
        valSpan.textContent = items[k].val;

        top.appendChild(nameSpan);
        top.appendChild(valSpan);

        var bar = document.createElement("div");
        bar.className = "st-alt-bar";
        bar.setAttribute("aria-hidden", "true");
        var fill = document.createElement("span");
        fill.style.width = items[k].pct + "%";
        bar.appendChild(fill);

        card.appendChild(top);
        card.appendChild(bar);
        altWrap.appendChild(card);
      }
    }

    function update() {
      var info = CURRENCIES[currentCurrency];
      var weekly = parsePositiveNumber(weeklyInput.value);
      syncPresetHighlight(weekly);

      if (!Number.isFinite(weekly) || weekly <= 0) {
        if (errEl) {
          errEl.textContent = cfg.err || "Enter a number above 0.";
          errEl.hidden = false;
        }
        outYear.textContent = "—";
        if (outPast) outPast.textContent = "—";
        if (outGoalCard) outGoalCard.hidden = true;
        while (altWrap.firstChild) altWrap.removeChild(altWrap.firstChild);
        return;
      }

      if (errEl) errEl.hidden = true;

      var yearly = weekly * 52;
      outYear.textContent = formatMoney(yearly, currentCurrency, displayLocale);

      var months = monthsInput ? parsePositiveNumber(monthsInput.value) : NaN;
      if (outPast && outPastCard) {
        if (Number.isFinite(months) && months > 0) {
          var past = (weekly * 52) / 12 * months;
          outPast.textContent = formatMoney(past, currentCurrency, displayLocale);
          outPastCard.hidden = false;
        } else {
          outPast.textContent = "—";
          outPastCard.hidden = false;
        }
      }

      var goalPrice = goalInput ? parsePositiveNumber(goalInput.value) : NaN;
      if (outGoal && outGoalCard) {
        if (Number.isFinite(goalPrice) && goalPrice > 0) {
          var weeks = Math.ceil(goalPrice / weekly);
          outGoal.textContent = fillTemplate(cfg.unitWeeks || "{n}", formatDecimal(weeks, displayLocale));
          outGoalCard.hidden = false;
        } else {
          outGoalCard.hidden = true;
        }
      }

      renderAltCards(yearly, info);
    }

    presetsWrap.addEventListener("click", function (ev) {
      var target = ev.target;
      if (!target || typeof target.closest !== "function") return;
      var btn = target.closest("button[data-preset]");
      if (!btn) return;
      var val = btn.getAttribute("data-preset");
      if (val) {
        weeklyInput.value = val;
        update();
      }
    });

    currencySelect.addEventListener("change", function () {
      var nextCode = currencySelect.value;
      if (!CURRENCIES[nextCode]) return;
      currentCurrency = nextCode;
      weeklyInput.value = String(CURRENCIES[currentCurrency].def);
      renderPresets();
      update();
    });

    weeklyInput.addEventListener("input", update);
    if (monthsInput) monthsInput.addEventListener("input", update);
    if (goalInput) goalInput.addEventListener("input", update);

    // Initial state
    weeklyInput.value = String(CURRENCIES[currentCurrency].def);
    if (monthsInput && !monthsInput.value) monthsInput.value = "12";
    renderPresets();
    update();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("stanch-calc");
    if (root) initCalculator(root);
  });
})();
