/* Rankrail Tool 2 — App Store 39-Country Cross-Indexing Matrix
 * 100% static browser-local JS (zero network requests, safe DOM APIs only).
 * Supports By-Country lookup, Reverse By-Locale lookup, and Multi-Locale Slot Planner.
 */
(function () {
  "use strict";

  var root = document.getElementById("rr-tool-root");
  if (!root || root.getAttribute("data-tool") !== "localizations") return;

  var LANG = root.getAttribute("data-lang") || "en";

  var COPY = {
    en: {
      modeCountry: "By Country (39 Storefronts)",
      modeLocale: "Reverse Lookup (By Locale)",
      modePlanner: "Multi-Locale Slot Planner",
      searchCountry: "Filter countries or locale codes...",
      searchLocale: "Select an App Store Connect locale",
      kpiLocales: "Indexed Locales",
      kpiKeywordSlots: "Keyword Char Slots",
      kpiTitleSlots: "Title + Subtitle Slots",
      kpiTotalChars: "Total Search Surface",
      primaryBadge: "PRIMARY",
      secondaryBadge: "CROSS-INDEXED",
      selectedMarket: "Selected Storefront",
      indexedTableTitle: "Indexed Locales & Slot Breakdown",
      colLocale: "App Store Locale",
      colRole: "Index Role",
      colTitle: "Title",
      colSub: "Subtitle",
      colKw: "Keywords",
      colTotal: "Total",
      reverseTitle: "Storefronts Indexing This Locale",
      reverseCount: "{n} of 39 countries index {loc}",
      plannerTitle: "Toggle your localized App Store Connect locales",
      plannerDesc: "Check the locales you plan to localize to calculate total country coverage and US effective keyword slots.",
      plannerCountries: "Countries Covered",
      plannerUsSlots: "US Effective Keyword Chars",
      plannerCopy: "Copy Localization Plan",
      copied: "Plan copied to clipboard",
      noteChars: "Each indexed locale adds +30 Title, +30 Subtitle, and +100 Keyword characters (160 chars per locale) in that storefront.",
    },
    ko: {
      modeCountry: "국가별 조회 (39개국)",
      modeLocale: "로캘 역방향 조회",
      modePlanner: "다국어 슬롯 플래너",
      searchCountry: "국가명 또는 로캘 코드 검색 (예: US, KR, es-MX)...",
      searchLocale: "App Store Connect 로캘 선택",
      kpiLocales: "색인 로캘 수",
      kpiKeywordSlots: "키워드 총 글자 슬롯",
      kpiTitleSlots: "제목 + 부제 슬롯",
      kpiTotalChars: "총 검색 색인 용량",
      primaryBadge: "1차 기본",
      secondaryBadge: "교차 색인",
      selectedMarket: "선택된 국가 스토어",
      indexedTableTitle: "함께 색인되는 로캘 & 글자 슬롯 계산",
      colLocale: "App Store 로캘",
      colRole: "색인 역할",
      colTitle: "제목",
      colSub: "부제",
      colKw: "키워드",
      colTotal: "합계",
      reverseTitle: "이 로캘을 색인하는 국가 목록",
      reverseCount: "39개국 중 {n}개국이 {loc} 로캘을 색인합니다",
      plannerTitle: "로컬라이징할 App Store 로캘을 선택하세요",
      plannerDesc: "로캘을 체크하면 39개국 중 검색 커버리지 국가 수와 미국 스토어 실질 키워드 슬롯을 자동 계산합니다.",
      plannerCountries: "커버 국가 수",
      plannerUsSlots: "미국 실질 키워드 슬롯",
      plannerCopy: "로컬라이제이션 계획 복사",
      copied: "클립보드에 복사되었습니다",
      noteChars: "교차 색인 로캘 1개당 해당 국가에서 제목 30자 + 부제 30자 + 키워드 100자(총 160자) 검색 슬롯이 추가됩니다.",
    },
    ja: {
      modeCountry: "国別マトリクス（39か国）",
      modeLocale: "ロケール逆引き",
      modePlanner: "マルチロケール計画",
      searchCountry: "国名またはロケールを検索（例：JP, US, es-MX）...",
      searchLocale: "App Store Connectロケールを選択",
      kpiLocales: "対象ロケール数",
      kpiKeywordSlots: "キーワード文字枠合計",
      kpiTitleSlots: "タイトル＋サブタイトル枠",
      kpiTotalChars: "合計検索インデックス枠",
      primaryBadge: "主要",
      secondaryBadge: "交差インデックス",
      selectedMarket: "選択中の国・地域",
      indexedTableTitle: "同時インデックスされるロケール一覧",
      colLocale: "App Storeロケール",
      colRole: "区分",
      colTitle: "タイトル",
      colSub: "サブタイトル",
      colKw: "キーワード",
      colTotal: "合計",
      reverseTitle: "このロケールを参照する国・地域",
      reverseCount: "39か国中 {n}か国が {loc} をインデックスします",
      plannerTitle: "対応予定のロケールをチェック",
      plannerDesc: "ロケールを選ぶと対象国カバー数と米国ストア実効キーワード枠を計算します。",
      plannerCountries: "カバー国数",
      plannerUsSlots: "米国実効キーワード枠",
      plannerCopy: "計画をコピー",
      copied: "コピーしました",
      noteChars: "1ロケールにつきタイトル30＋サブタイトル30＋キーワード100（計160文字）の検索枠が加算されます。",
    },
    es: {
      modeCountry: "Por país (39 mercados)",
      modeLocale: "Búsqueda inversa por idioma",
      modePlanner: "Planificador de ranuras",
      searchCountry: "Filtrar país o código (US, ES, MX, es-MX)...",
      searchLocale: "Selecciona un locale de App Store Connect",
      kpiLocales: "Locales indexados",
      kpiKeywordSlots: "Ranuras de palabras clave",
      kpiTitleSlots: "Título + Subtítulo",
      kpiTotalChars: "Superficie total",
      primaryBadge: "PRIMARIO",
      secondaryBadge: "CRUZADO",
      selectedMarket: "Tienda seleccionada",
      indexedTableTitle: "Locales indexados y desglose de caracteres",
      colLocale: "Locale App Store",
      colRole: "Rol",
      colTitle: "Título",
      colSub: "Subtítulo",
      colKw: "Claves",
      colTotal: "Total",
      reverseTitle: "Países que indexan este locale",
      reverseCount: "{n} de 39 países indexan {loc}",
      plannerTitle: "Marca los locales que vas a traducir",
      plannerDesc: "Calcula al instante la cobertura en 39 países y los caracteres efectivos en EE. UU.",
      plannerCountries: "Países cubiertos",
      plannerUsSlots: "Caracteres efectivos en US",
      plannerCopy: "Copiar plan",
      copied: "Plan copiado",
      noteChars: "Cada locale indexado añade +30 de título, +30 de subtítulo y +100 de palabras clave (160 caracteres).",
    },
    de: {
      modeCountry: "Nach Land (39 Märkte)",
      modeLocale: "Rückwärtssuche (Sprache)",
      modePlanner: "Multi-Locale-Planer",
      searchCountry: "Land oder Locale filtern (DE, CH, US, es-MX)...",
      searchLocale: "App Store Connect Locale wählen",
      kpiLocales: "Indexierte Locales",
      kpiKeywordSlots: "Keyword-Zeichenslots",
      kpiTitleSlots: "Titel + Untertitel",
      kpiTotalChars: "Gesamte Suchfläche",
      primaryBadge: "PRIMÄR",
      secondaryBadge: "CROSS-INDEX",
      selectedMarket: "Ausgewählter Store",
      indexedTableTitle: "Indexierte Locales & Slot-Übersicht",
      colLocale: "App Store Locale",
      colRole: "Rolle",
      colTitle: "Titel",
      colSub: "Untertitel",
      colKw: "Keywords",
      colTotal: "Gesamt",
      reverseTitle: "Länder, die dieses Locale indexieren",
      reverseCount: "{n} von 39 Ländern indexieren {loc}",
      plannerTitle: "Wähle deine lokalisierten Sprachen",
      plannerDesc: "Berechnet sofort Länderabdeckung und effektive US-Keyword-Zeichenslots.",
      plannerCountries: "Abgedeckte Länder",
      plannerUsSlots: "Effektive US-Keyword-Zeichen",
      plannerCopy: "Plan kopieren",
      copied: "In Zwischenablage kopiert",
      noteChars: "Jedes indexierte Locale ergänzt +30 Titel, +30 Untertitel und +100 Keyword-Zeichen (160 Zeichen).",
    },
    "zh-hant": {
      modeCountry: "依國家查詢（39 國）",
      modeLocale: "依語系反向查詢",
      modePlanner: "多語系槽位規劃器",
      searchCountry: "搜尋國家或語系代碼（如 US、TW、HK、es-MX）...",
      searchLocale: "選擇 App Store Connect 語系",
      kpiLocales: "索引語系數",
      kpiKeywordSlots: "關鍵字總字元槽位",
      kpiTitleSlots: "標題 + 副標題槽位",
      kpiTotalChars: "總搜尋索引容量",
      primaryBadge: "主要語系",
      secondaryBadge: "跨區索引",
      selectedMarket: "已選商店市場",
      indexedTableTitle: "跨區索引語系與字元槽位計算",
      colLocale: "App Store 語系",
      colRole: "索引角色",
      colTitle: "標題",
      colSub: "副標題",
      colKw: "關鍵字",
      colTotal: "小計",
      reverseTitle: "收錄此語系的國家商店",
      reverseCount: "39 國中共有 {n} 國收錄 {loc}",
      plannerTitle: "勾選預計本地化的語系",
      plannerDesc: "即時試算 39 國覆蓋率與美國商店有效關鍵字槽位。",
      plannerCountries: "涵蓋國家數",
      plannerUsSlots: "美國有效關鍵字字元",
      plannerCopy: "複製本地化清單",
      copied: "已複製到剪貼簿",
      noteChars: "每個跨區索引語系可為該市場新增標題 30 + 副標題 30 + 關鍵字 100（共 160 字元）搜尋權重。",
    },
  };

  var T = COPY[LANG] || COPY.en;

  var LOCALE_NAMES = {
    "en-US": "English (U.S.)",
    "en-GB": "English (U.K.)",
    "en-AU": "English (Australia)",
    "en-CA": "English (Canada)",
    "es-MX": "Spanish (Mexico)",
    "es-ES": "Spanish (Spain)",
    "zh-Hans": "Chinese (Simplified)",
    "zh-Hant": "Chinese (Traditional)",
    "fr-FR": "French (France)",
    "fr-CA": "French (Canada)",
    "de-DE": "German",
    "ja": "Japanese",
    "ko": "Korean",
    "pt-BR": "Portuguese (Brazil)",
    "pt-PT": "Portuguese (Portugal)",
    "ar-SA": "Arabic",
    "vi": "Vietnamese",
    "ru": "Russian",
    "uk": "Ukrainian",
    "it": "Italian",
    "nl-NL": "Dutch",
    "sv": "Swedish",
    "no": "Norwegian",
    "da": "Danish",
    "fi": "Finnish",
    "tr": "Turkish",
    "pl": "Polish",
    "th": "Thai",
    "id": "Indonesian",
    "ms": "Malay",
    "hi": "Hindi",
    "he": "Hebrew",
    "ca": "Catalan",
  };

  // Accurate 39-country App Store Search Cross-Indexing Matrix
  var MATRIX = [
    { code: "US", name: "United States", primary: "en-US", secondary: ["es-MX", "zh-Hans", "zh-Hant", "ko", "vi", "ru", "ar-SA", "fr-FR", "pt-BR"] },
    { code: "CA", name: "Canada", primary: "en-CA", secondary: ["fr-CA", "en-GB", "en-AU", "en-US"] },
    { code: "MX", name: "Mexico", primary: "es-MX", secondary: ["en-US", "en-GB", "en-AU"] },
    { code: "GB", name: "United Kingdom", primary: "en-GB", secondary: ["en-AU", "en-US"] },
    { code: "AU", name: "Australia", primary: "en-AU", secondary: ["en-GB", "en-US"] },
    { code: "NZ", name: "New Zealand", primary: "en-AU", secondary: ["en-GB", "en-US"] },
    { code: "DE", name: "Germany", primary: "de-DE", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "AT", name: "Austria", primary: "de-DE", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "CH", name: "Switzerland", primary: "de-DE", secondary: ["fr-FR", "it", "en-GB", "en-AU"] },
    { code: "FR", name: "France", primary: "fr-FR", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "BE", name: "Belgium", primary: "nl-NL", secondary: ["fr-FR", "en-GB", "en-AU"] },
    { code: "ES", name: "Spain", primary: "es-ES", secondary: ["ca", "en-GB", "en-AU"] },
    { code: "IT", name: "Italy", primary: "it", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "NL", name: "Netherlands", primary: "nl-NL", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "SE", name: "Sweden", primary: "sv", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "NO", name: "Norway", primary: "no", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "DK", name: "Denmark", primary: "da", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "FI", name: "Finland", primary: "fi", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "PT", name: "Portugal", primary: "pt-PT", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "BR", name: "Brazil", primary: "pt-BR", secondary: ["en-US", "en-GB", "en-AU"] },
    { code: "JP", name: "Japan", primary: "ja", secondary: ["en-US", "en-GB", "en-AU"] },
    { code: "KR", name: "South Korea", primary: "ko", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "CN", name: "China Mainland", primary: "zh-Hans", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "TW", name: "Taiwan", primary: "zh-Hant", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "HK", name: "Hong Kong", primary: "zh-Hant", secondary: ["zh-Hans", "en-GB", "en-AU"] },
    { code: "SG", name: "Singapore", primary: "en-GB", secondary: ["zh-Hans", "zh-Hant", "ms", "en-AU"] },
    { code: "MY", name: "Malaysia", primary: "ms", secondary: ["zh-Hans", "en-GB", "en-AU"] },
    { code: "TH", name: "Thailand", primary: "th", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "VN", name: "Vietnam", primary: "vi", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "ID", name: "Indonesia", primary: "id", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "PH", name: "Philippines", primary: "en-GB", secondary: ["en-AU", "en-US"] },
    { code: "IN", name: "India", primary: "en-GB", secondary: ["hi", "en-AU", "en-US"] },
    { code: "SA", name: "Saudi Arabia", primary: "ar-SA", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "AE", name: "United Arab Emirates", primary: "ar-SA", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "TR", name: "Turkey", primary: "tr", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "PL", name: "Poland", primary: "pl", secondary: ["en-GB", "en-AU", "en-US"] },
    { code: "RU", name: "Russia", primary: "ru", secondary: ["uk", "en-GB", "en-AU"] },
    { code: "UA", name: "Ukraine", primary: "uk", secondary: ["ru", "en-GB", "en-AU"] },
    { code: "IL", name: "Israel", primary: "he", secondary: ["en-GB", "en-AU", "en-US"] },
  ];

  var ALL_LOCALES = Object.keys(LOCALE_NAMES);

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.indexOf("on") === 0 && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (var j = 0; j < children.length; j++) {
        var c = children[j];
        if (c === null || c === undefined || c === false) continue;
        if (typeof c === "string" || typeof c === "number") node.appendChild(document.createTextNode(String(c)));
        else node.appendChild(c);
      }
    }
    return node;
  }

  function showToast(msg) {
    var old = document.querySelector(".rr-toast");
    if (old) old.remove();
    var t = el("div", { class: "rr-toast", role: "status", text: msg });
    document.body.appendChild(t);
    window.setTimeout(function () { t.remove(); }, 2000);
  }

  var state = {
    mode: "country",
    country: LANG === "ko" ? "KR" : LANG === "ja" ? "JP" : LANG === "de" ? "DE" : LANG === "es" ? "ES" : LANG === "zh-hant" ? "TW" : "US",
    locale: "es-MX",
    filter: "",
    selectedPlan: { "en-US": true, "es-MX": true, "ko": true, "ja": true, "de-DE": true, "zh-Hant": true },
  };

  function getCountryObj(code) {
    for (var i = 0; i < MATRIX.length; i++) {
      if (MATRIX[i].code === code) return MATRIX[i];
    }
    return MATRIX[0];
  }

  function render() {
    root.replaceChildren();

    // Mode Tabs
    var modeSeg = el("div", { class: "rr-seg", role: "group", "aria-label": "Matrix Mode" }, [
      el("button", {
        type: "button",
        class: "rr-seg__btn",
        "aria-pressed": state.mode === "country" ? "true" : "false",
        text: T.modeCountry,
        onclick: function () { state.mode = "country"; render(); },
      }),
      el("button", {
        type: "button",
        class: "rr-seg__btn",
        "aria-pressed": state.mode === "locale" ? "true" : "false",
        text: T.modeLocale,
        onclick: function () { state.mode = "locale"; render(); },
      }),
      el("button", {
        type: "button",
        class: "rr-seg__btn",
        "aria-pressed": state.mode === "planner" ? "true" : "false",
        text: T.modePlanner,
        onclick: function () { state.mode = "planner"; render(); },
      }),
    ]);

    root.appendChild(el("div", { class: "rr-panel", style: "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;" }, [
      modeSeg,
      el("span", { class: "rr-mono", style: "font-size:11.5px;color:var(--rr-muted);", text: T.noteChars }),
    ]));

    if (state.mode === "country") renderCountryMode();
    else if (state.mode === "locale") renderLocaleMode();
    else renderPlannerMode();
  }

  function renderCountryMode() {
    var c = getCountryObj(state.country);
    var allLocs = [c.primary].concat(c.secondary);
    var count = allLocs.length;

    // KPI Row
    root.appendChild(
      el("div", { class: "rr-kpi-row" }, [
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.selectedMarket }),
          el("div", { class: "rr-kpi__val", text: c.code + " · " + c.name }),
        ]),
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.kpiLocales }),
          el("div", { class: "rr-kpi__val", text: String(count) + "×" }),
        ]),
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.kpiKeywordSlots }),
          el("div", { class: "rr-kpi__val", style: "color:var(--rr-accent);", text: String(count * 100) + " ch" }),
        ]),
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.kpiTotalChars }),
          el("div", { class: "rr-kpi__val", text: String(count * 160) + " ch" }),
        ]),
      ])
    );

    // Indexed Locales Breakdown Table
    var rows = allLocs.map(function (locCode, idx) {
      var isPrimary = idx === 0;
      return el("tr", null, [
        el("td", null, [
          el("button", {
            type: "button",
            class: "rr-chip rr-chip-btn " + (isPrimary ? "rr-chip--primary" : ""),
            text: locCode + " — " + (LOCALE_NAMES[locCode] || locCode),
            onclick: function () {
              state.locale = locCode;
              state.mode = "locale";
              render();
            },
          }),
        ]),
        el("td", null, [
          el("span", {
            class: isPrimary ? "rr-badge rr-badge--accent" : "rr-badge rr-badge--up",
            text: isPrimary ? T.primaryBadge : T.secondaryBadge,
          }),
        ]),
        el("td", { class: "rr-mono", text: "30" }),
        el("td", { class: "rr-mono", text: "30" }),
        el("td", { class: "rr-mono", style: "font-weight:700;", text: "100" }),
        el("td", { class: "rr-mono", style: "font-weight:700;", text: "160" }),
      ]);
    });

    root.appendChild(
      el("div", { class: "rr-panel" }, [
        el("div", { class: "rr-label", style: "margin-bottom:10px;", text: T.indexedTableTitle }),
        el("div", { class: "rr-table-wrap" }, [
          el("table", { class: "rr-table" }, [
            el("thead", null, [
              el("tr", null, [
                el("th", { text: T.colLocale }),
                el("th", { text: T.colRole }),
                el("th", { text: T.colTitle }),
                el("th", { text: T.colSub }),
                el("th", { text: T.colKw }),
                el("th", { text: T.colTotal }),
              ]),
            ]),
            el("tbody", null, rows),
          ]),
        ]),
      ])
    );

    // 39-Country Interactive Grid with Filter
    var filterInput = el("input", {
      type: "search",
      class: "rr-input",
      value: state.filter,
      placeholder: T.searchCountry,
      style: "margin-bottom:12px;",
      oninput: function (ev) {
        state.filter = ev.target.value;
        renderCountryGrid();
      },
    });
    var gridHost = el("div", { id: "rr-country-grid-host" });
    root.appendChild(el("div", { class: "rr-panel" }, [filterInput, gridHost]));
    renderCountryGrid();
  }

  function renderCountryGrid() {
    var host = document.getElementById("rr-country-grid-host");
    if (!host) return;
    host.replaceChildren();
    var q = state.filter.trim().toLowerCase();
    var buttons = [];
    for (var i = 0; i < MATRIX.length; i++) {
      (function (item) {
        var all = [item.primary].concat(item.secondary);
        var hay = (item.code + " " + item.name + " " + all.join(" ")).toLowerCase();
        if (q && hay.indexOf(q) === -1) return;
        buttons.push(
          el("button", {
            type: "button",
            class: "rr-country-btn",
            "aria-pressed": item.code === state.country ? "true" : "false",
            onclick: function () {
              state.country = item.code;
              render();
            },
          }, [
            el("span", { class: "rr-country-btn__code", text: item.code + " · " + item.primary }),
            el("span", { class: "rr-country-btn__name", text: item.name }),
            el("span", { class: "rr-country-btn__slots", text: all.length + "× (" + (all.length * 100) + " ch)" }),
          ])
        );
      })(MATRIX[i]);
    }
    host.appendChild(el("div", { class: "rr-country-grid" }, buttons));
  }

  function renderLocaleMode() {
    var select = el(
      "select",
      {
        class: "rr-select rr-mono",
        "aria-label": T.searchLocale,
        onchange: function (ev) {
          state.locale = ev.target.value;
          render();
        },
      },
      ALL_LOCALES.map(function (loc) {
        return el("option", { value: loc, selected: loc === state.locale, text: loc + " — " + LOCALE_NAMES[loc] });
      })
    );

    var matches = MATRIX.filter(function (c) {
      return c.primary === state.locale || c.secondary.indexOf(state.locale) !== -1;
    });

    var rows = matches.map(function (c) {
      var isPrimary = c.primary === state.locale;
      var allCount = 1 + c.secondary.length;
      return el("tr", { style: "cursor:pointer;", onclick: function () { state.country = c.code; state.mode = "country"; render(); } }, [
        el("td", { class: "rr-mono", style: "font-weight:700;", text: c.code }),
        el("td", { style: "font-weight:700;", text: c.name }),
        el("td", null, [
          el("span", {
            class: isPrimary ? "rr-badge rr-badge--accent" : "rr-badge rr-badge--up",
            text: isPrimary ? T.primaryBadge : T.secondaryBadge,
          }),
        ]),
        el("td", { class: "rr-mono", text: c.primary }),
        el("td", { class: "rr-mono", text: allCount + "× (" + (allCount * 100) + " ch)" }),
      ]);
    });

    root.appendChild(
      el("div", { class: "rr-panel" }, [
        el("div", { class: "rr-field", style: "max-width:420px;margin-bottom:14px;" }, [
          el("span", { class: "rr-label", text: T.searchLocale }),
          select,
        ]),
        el("div", { class: "rr-banner", text: T.reverseCount.replace("{n}", String(matches.length)).replace("{loc}", state.locale) }),
        el("div", { class: "rr-table-wrap" }, [
          el("table", { class: "rr-table" }, [
            el("thead", null, [
              el("tr", null, [
                el("th", { text: "CODE" }),
                el("th", { text: T.reverseTitle }),
                el("th", { text: T.colRole }),
                el("th", { text: T.primaryBadge }),
                el("th", { text: T.kpiKeywordSlots }),
              ]),
            ]),
            el("tbody", null, rows),
          ]),
        ]),
      ])
    );
  }

  function renderPlannerMode() {
    var activeLocs = ALL_LOCALES.filter(function (loc) { return !!state.selectedPlan[loc]; });
    var coveredCountries = MATRIX.filter(function (c) {
      if (state.selectedPlan[c.primary]) return true;
      for (var i = 0; i < c.secondary.length; i++) {
        if (state.selectedPlan[c.secondary[i]]) return true;
      }
      return false;
    });
    var us = getCountryObj("US");
    var usAll = [us.primary].concat(us.secondary);
    var usMatched = usAll.filter(function (loc) { return !!state.selectedPlan[loc]; });

    root.appendChild(
      el("div", { class: "rr-kpi-row" }, [
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.kpiLocales }),
          el("div", { class: "rr-kpi__val", text: String(activeLocs.length) }),
        ]),
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.plannerCountries }),
          el("div", { class: "rr-kpi__val", style: "color:var(--rr-up);", text: coveredCountries.length + " / 39" }),
        ]),
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.plannerUsSlots }),
          el("div", { class: "rr-kpi__val", style: "color:var(--rr-accent);", text: (usMatched.length * 100) + " / 1000 ch" }),
        ]),
      ])
    );

    var chips = ALL_LOCALES.map(function (loc) {
      var on = !!state.selectedPlan[loc];
      return el("button", {
        type: "button",
        class: "rr-chip rr-chip-btn " + (on ? "rr-chip--primary" : ""),
        "aria-pressed": on ? "true" : "false",
        text: (on ? "✓ " : "+ ") + loc + " (" + LOCALE_NAMES[loc] + ")",
        onclick: function () {
          state.selectedPlan[loc] = !on;
          render();
        },
      });
    });

    root.appendChild(
      el("div", { class: "rr-panel" }, [
        el("div", { style: "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;" }, [
          el("div", { class: "rr-label", text: T.plannerTitle }),
          el("button", {
            type: "button",
            class: "rr-btn rr-btn--primary rr-btn--sm",
            text: T.plannerCopy,
            onclick: function () {
              var summary =
                "Rankrail App Store Localization Plan\n" +
                "Locales (" + activeLocs.length + "): " + activeLocs.join(", ") + "\n" +
                "Covered Storefronts: " + coveredCountries.length + "/39 (" + coveredCountries.map(function (c) { return c.code; }).join(", ") + ")\n" +
                "US Effective Keyword Slots: " + (usMatched.length * 100) + "/1000 chars (" + usMatched.join(", ") + ")";
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(summary).then(function () { showToast(T.copied); }, function () { showToast(T.copied); });
              } else {
                showToast(T.copied);
              }
            },
          }),
        ]),
        el("p", { style: "margin:0 0 12px;font-size:13.5px;color:var(--rr-secondary);", text: T.plannerDesc }),
        el("div", { class: "rr-chip-list" }, chips),
      ])
    );
  }

  render();
})();
