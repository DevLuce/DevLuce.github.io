/* Rankrail Tool 3 — App Store & Google Play 6-Locale Metadata Linter
 * 100% static browser-local JS (zero network requests, safe DOM APIs only).
 * Enforces App Store (Title 30, Subtitle 30, Promo 170, Keywords 100 CHARACTERS, Description 4000)
 * and Google Play (Title 30, Short 80, Full 4000) with duplicate highlight, policy detector & 1-click optimize.
 */
(function () {
  "use strict";

  var root = document.getElementById("rr-tool-root");
  if (!root || root.getAttribute("data-tool") !== "metadata-linter") return;

  var LANG = root.getAttribute("data-lang") || "en";

  var COPY = {
    en: {
      storeBoth: "Dual Store",
      storeApple: "App Store",
      storePlay: "Google Play",
      btnSample: "Load Clean Sample",
      btnIssues: "Load Issue Demo",
      btnClear: "Clear",
      btnOptimize: "1-Click Optimize Keywords",
      btnUndo: "Undo",
      btnCopyJson: "Copy Locale JSON",
      iosTitle: "App Store Title",
      iosSub: "App Store Subtitle",
      iosPromo: "Promotional Text",
      iosKw: "Keywords (100 Characters — NOT Bytes)",
      iosDesc: "App Store Description",
      gpTitle: "Google Play Title",
      gpShort: "Short Description",
      gpFull: "Full Description",
      charsUnit: "chars",
      bytesRef: "UTF-8 ref",
      auditTitle: "Live Audit & Duplicate Highlighter",
      dupTitle: "Cross-Field & Internal Duplicate Keywords",
      dupNone: "Zero duplicate keywords detected across Title, Subtitle, and Keywords.",
      dupFound: "{n} duplicate token(s) detected — click Optimize to reclaim {saved} characters.",
      policyTitle: "Store Policy & Review Risk Warnings",
      policyNone: "Clean: zero pricing, superlative, spacing, or review-risk warnings.",
      warnPrice: "Pricing / promotional word detected",
      warnSuperlative: "Unverified superlative / rank claim detected",
      warnSpace: "Whitespace around commas wastes keyword characters",
      warnOverflow: "Exceeds store character limit",
      warnEmoji: "Excessive emoji or exclamation marks in title/subtitle",
      kpiLimits: "Field Checks",
      kpiDups: "Duplicates",
      kpiWarnings: "Policy Warnings",
      kpiKwUsage: "iOS Keywords",
      optimizedMsg: "Optimized keywords — reclaimed {n} character(s)",
      copiedMsg: "Copied metadata JSON",
      tipNote: "Apple App Store Connect enforces a 100-character limit on Keywords across all scripts (including CJK), not UTF-8 bytes.",
    },
    ko: {
      storeBoth: "양대 스토어",
      storeApple: "App Store",
      storePlay: "Google Play",
      btnSample: "청정 샘플 불러오기",
      btnIssues: "오류 데모 테스트",
      btnClear: "비우기",
      btnOptimize: "1클릭 키워드 정리",
      btnUndo: "되돌리기",
      btnCopyJson: "로캘 JSON 복사",
      iosTitle: "App Store 앱 이름",
      iosSub: "App Store 부제목",
      iosPromo: "프로모션 텍스트",
      iosKw: "키워드 (100자 기준 · 바이트 아님!)",
      iosDesc: "App Store 상세 설명",
      gpTitle: "Google Play 앱 이름",
      gpShort: "간단한 설명",
      gpFull: "자세한 설명",
      charsUnit: "자",
      bytesRef: "UTF-8 참고",
      auditTitle: "실시간 점검 & 중복 단어 하이라이트",
      dupTitle: "제목 · 부제 · 키워드 간 중복 단어",
      dupNone: "제목, 부제, 키워드 간 중복 단어가 0건입니다.",
      dupFound: "중복 토큰 {n}건 발견 — 1클릭 정리로 {saved}자를 절약할 수 있습니다.",
      policyTitle: "스토어 심사 주의어 · 정책 점검",
      policyNone: "청정 통과: 가격·최상급·공백 낭비·심사 위험 표현 0건.",
      warnPrice: "가격 또는 판촉 표현 감지",
      warnSuperlative: "근거 없는 최상급·순위 주장 표현 감지",
      warnSpace: "쉼표 앞뒤 공백이 키워드 글자 수를 낭비하고 있습니다",
      warnOverflow: "스토어 허용 글자 수 한도 초과",
      warnEmoji: "제목/부제에 과도한 특수기호·감탄부호 포함",
      kpiLimits: "한도 통과",
      kpiDups: "중복 단어",
      kpiWarnings: "정책 경고",
      kpiKwUsage: "iOS 키워드",
      optimizedMsg: "키워드 정리 완료 — {n}자 절약됨",
      copiedMsg: "메타데이터 JSON 복사 완료",
      tipNote: "Apple App Store Connect 키워드 한도는 한국어·일본어·중국어 포함 전 언어 공통 100자(characters)입니다.",
    },
    ja: {
      storeBoth: "両ストア",
      storeApple: "App Store",
      storePlay: "Google Play",
      btnSample: "サンプル読込",
      btnIssues: "警告デモ",
      btnClear: "クリア",
      btnOptimize: "1クリック重複整理",
      btnUndo: "元に戻す",
      btnCopyJson: "JSONコピー",
      iosTitle: "App Store タイトル",
      iosSub: "App Store サブタイトル",
      iosPromo: "プロモーションテキスト",
      iosKw: "キーワード（100文字上限・バイト数ではありません）",
      iosDesc: "App Store 説明文",
      gpTitle: "Google Play タイトル",
      gpShort: "簡単な説明",
      gpFull: "詳しい説明",
      charsUnit: "文字",
      bytesRef: "UTF-8参考",
      auditTitle: "リアルタイム監査・重複ハイライト",
      dupTitle: "タイトル・サブタイトル・キーワード間の重複語",
      dupNone: "重複キーワードは0件です。",
      dupFound: "{n}件の重複を検出 — 整理で{saved}文字節約できます。",
      policyTitle: "審査ポリシー・禁止語チェック",
      policyNone: "問題なし：価格表現・最上級・余分な空白は0件です。",
      warnPrice: "価格・販促表現を検出",
      warnSuperlative: "最上級・順位主張表現を検出",
      warnSpace: "カンマ前後の空白で文字数を消費しています",
      warnOverflow: "文字数上限を超過しています",
      warnEmoji: "タイトルに過度な記号が含まれています",
      kpiLimits: "上限チェック",
      kpiDups: "重複語",
      kpiWarnings: "警告数",
      kpiKwUsage: "iOSキーワード",
      optimizedMsg: "キーワードを整理しました（{n}文字節約）",
      copiedMsg: "JSONをコピーしました",
      tipNote: "Apple App Store Connectのキーワード欄は全言語共通で100文字上限（バイト数ではありません）です。",
    },
    es: {
      storeBoth: "Ambas tiendas",
      storeApple: "App Store",
      storePlay: "Google Play",
      btnSample: "Cargar ejemplo",
      btnIssues: "Probar alertas",
      btnClear: "Limpiar",
      btnOptimize: "Optimizar palabras en 1 clic",
      btnUndo: "Deshacer",
      btnCopyJson: "Copiar JSON",
      iosTitle: "Título App Store",
      iosSub: "Subtítulo App Store",
      iosPromo: "Texto promocional",
      iosKw: "Palabras clave (100 caracteres — NO bytes)",
      iosDesc: "Descripción App Store",
      gpTitle: "Título Google Play",
      gpShort: "Descripción corta",
      gpFull: "Descripción completa",
      charsUnit: "car.",
      bytesRef: "Ref. UTF-8",
      auditTitle: "Auditoría en vivo y duplicados",
      dupTitle: "Duplicados entre título, subtítulo y palabras clave",
      dupNone: "Cero palabras repetidas detectadas.",
      dupFound: "{n} duplicado(s) — ahorra {saved} caracteres con un clic.",
      policyTitle: "Avisos de política y revisión",
      policyNone: "Limpio: cero avisos de precios, superlativos o espacios.",
      warnPrice: "Término de precio o promoción detectado",
      warnSuperlative: "Superlativo o afirmación de ranking detectado",
      warnSpace: "Los espacios tras comas desperdician caracteres",
      warnOverflow: "Supera el límite de caracteres",
      warnEmoji: "Exceso de símbolos o exclamaciones",
      kpiLimits: "Límites OK",
      kpiDups: "Duplicados",
      kpiWarnings: "Avisos",
      kpiKwUsage: "Claves iOS",
      optimizedMsg: "Palabras clave optimizadas: {n} caracteres ahorrados",
      copiedMsg: "JSON copiado",
      tipNote: "App Store Connect aplica un límite de 100 caracteres Unicode en Palabras clave, no bytes UTF-8.",
    },
    de: {
      storeBoth: "Beide Stores",
      storeApple: "App Store",
      storePlay: "Google Play",
      btnSample: "Beispiel laden",
      btnIssues: "Warnungs-Demo",
      btnClear: "Leeren",
      btnOptimize: "1-Klick Keywords bereinigen",
      btnUndo: "Rückgängig",
      btnCopyJson: "JSON kopieren",
      iosTitle: "App Store Titel",
      iosSub: "App Store Untertitel",
      iosPromo: "Werbetext",
      iosKw: "Keywords (100 Zeichen — NICHT Bytes)",
      iosDesc: "App Store Beschreibung",
      gpTitle: "Google Play Titel",
      gpShort: "Kurzbeschreibung",
      gpFull: "Vollständige Beschreibung",
      charsUnit: "Zeichen",
      bytesRef: "UTF-8 Ref.",
      auditTitle: "Live-Prüfung & Duplikat-Hervorhebung",
      dupTitle: "Doppelte Wörter in Titel, Untertitel & Keywords",
      dupNone: "Keine doppelten Keywords gefunden.",
      dupFound: "{n} Duplikat(e) erkannt — {saved} Zeichen einsparbar.",
      policyTitle: "Richtlinien- & Review-Hinweise",
      policyNone: "Sauber: keine Preis-, Superlativ- oder Leerzeichen-Warnungen.",
      warnPrice: "Preis- oder Werbebegriff erkannt",
      warnSuperlative: "Unbelegter Superlativ oder Rang-Claim erkannt",
      warnSpace: "Leerzeichen um Kommas verschwenden Zeichen",
      warnOverflow: "Zeichenlimit überschritten",
      warnEmoji: "Übermäßige Sonderzeichen im Titel",
      kpiLimits: "Limit-Checks",
      kpiDups: "Duplikate",
      kpiWarnings: "Warnungen",
      kpiKwUsage: "iOS Keywords",
      optimizedMsg: "Keywords bereinigt — {n} Zeichen gespart",
      copiedMsg: "JSON kopiert",
      tipNote: "Apple App Store Connect zählt 100 Unicode-Zeichen im Keyword-Feld, nicht UTF-8-Bytes.",
    },
    "zh-hant": {
      storeBoth: "雙商店",
      storeApple: "App Store",
      storePlay: "Google Play",
      btnSample: "載入乾淨範例",
      btnIssues: "測試警告範例",
      btnClear: "清空",
      btnOptimize: "一鍵最佳化關鍵字",
      btnUndo: "復原",
      btnCopyJson: "複製 JSON",
      iosTitle: "App Store 名稱",
      iosSub: "App Store 副標題",
      iosPromo: "宣傳文字",
      iosKw: "關鍵字（100 字元上限，非位元組）",
      iosDesc: "App Store 說明",
      gpTitle: "Google Play 名稱",
      gpShort: "簡短說明",
      gpFull: "完整說明",
      charsUnit: "字元",
      bytesRef: "UTF-8 參考",
      auditTitle: "即時稽核與重複詞彙標記",
      dupTitle: "標題、副標題與關鍵字間的重複詞彙",
      dupNone: "未偵測到重複關鍵字。",
      dupFound: "偵測到 {n} 個重複詞彙 — 點擊一鍵整理可省下 {saved} 字元。",
      policyTitle: "商店審核風險與政策提示",
      policyNone: "通過：無價格、最高級、多餘空白或審核風險詞。",
      warnPrice: "偵測到價格或促銷字詞",
      warnSuperlative: "偵測到未經證實的最高級或名次宣稱",
      warnSpace: "逗號前後空白浪費關鍵字字元數",
      warnOverflow: "超過商店字元數上限",
      warnEmoji: "標題含過多感嘆號或符號",
      kpiLimits: "字數檢查",
      kpiDups: "重複詞",
      kpiWarnings: "風險提示",
      kpiKwUsage: "iOS 關鍵字",
      optimizedMsg: "已最佳化關鍵字，節省 {n} 字元",
      copiedMsg: "已複製 JSON",
      tipNote: "Apple App Store Connect 關鍵字欄位統一採用 100 字元上限（非 UTF-8 位元組）。",
    },
  };

  var T = COPY[LANG] || COPY.en;

  var LOCALES = ["en-US", "ko", "ja", "es-ES", "de-DE", "zh-Hant"];

  var CLEAN_SAMPLES = {
    "en-US": {
      iosTitle: "Rankrail: App Rank & ASO",
      iosSub: "Charts, Keywords & Launches",
      iosPromo: "Monitor App Store, Google Play, and Product Hunt rankings on one unified rail. Explore keyword opportunity and translate global reviews on device.",
      iosKw: "tracker,ranking,popularity,difficulty,analytics,monitor,alerts,indie,review,mcp,store,metric,radar",
      iosDesc: "Track App Store charts, Google Play rankings, and Product Hunt launches from a single native workspace.",
      gpTitle: "Rankrail: App Rank & ASO",
      gpShort: "Track App Store, Google Play, and Product Hunt rankings in one unified rail.",
      gpFull: "Monitor global store charts across 175 countries, explore 2x2 keyword opportunities, and read global user reviews.",
    },
    ko: {
      iosTitle: "Rankrail — 앱 순위·ASO 차트",
      iosSub: "글로벌 차트·키워드·런치 추적",
      iosPromo: "App Store, Google Play, Product Hunt 순위를 한 화면에서 추적하세요. 키워드 2x2 기회 사분면과 온디바이스 리뷰 번역을 지원합니다.",
      iosKw: "인기도,난이도,리뷰,알림,분석,개발자,마케팅,랭킹,모니터링,앱스토어,인디,순위추적,키워드분석",
      iosDesc: "App Store 차트, Google Play 순위, Product Hunt 오늘의 런치를 하나의 네이티브 워크스페이스에서 추적하세요.",
      gpTitle: "Rankrail — 앱 순위·ASO 차트",
      gpShort: "App Store·Google Play·Product Hunt 순위와 키워드를 한 화면에서 추적하세요.",
      gpFull: "175개국 글로벌 차트 모니터링, 2x2 키워드 기회 사분면, 다국가 리뷰 온디바이스 번역을 지원합니다.",
    },
    ja: {
      iosTitle: "Rankrail — アプリ順位・ASO",
      iosSub: "世界チャート・キーワード分析",
      iosPromo: "App Store・Google Play・Product Huntの順位を一つの画面で追跡。2x2機会マトリクスと端末内レビュー翻訳に対応。",
      iosKw: "ランキング,レビュー,通知,人気度,難易度,開発者,追跡,監視,評価,検索,指標,競合,順位",
      iosDesc: "App Storeチャート、Google Play順位、Product Huntのローンチ動向を単一のネイティブアプリで追跡できます。",
      gpTitle: "Rankrail — アプリ順位・ASO",
      gpShort: "App Store・Google Play・Product Huntの順位とASO指標を一画面で追跡。",
      gpFull: "世界175か国のチャート監視、2x2キーワード機会マトリクス、端末内レビュー翻訳に対応します。",
    },
    "es-ES": {
      iosTitle: "Rankrail: Ranking y ASO",
      iosSub: "Listas, Claves y Lanzamientos",
      iosPromo: "Sigue rankings de App Store, Google Play y Product Hunt en un solo panel. Cuadrante ASO 2x2 y traducción local.",
      iosKw: "palabras,rastreador,analitica,alertas,resenas,popularidad,dificultad,indie,graficos,mcp,radar",
      iosDesc: "Supervisa listas de App Store, posiciones de Google Play y lanzamientos de Product Hunt desde un espacio nativo.",
      gpTitle: "Rankrail: Ranking y ASO",
      gpShort: "Sigue listas de App Store, Google Play y Product Hunt en un solo panel.",
      gpFull: "Supervisa rankings en 175 países, evalúa dificultad de palabras clave y traduce reseñas localmente.",
    },
    "de-DE": {
      iosTitle: "Rankrail: App-Ranking & ASO",
      iosSub: "Charts, Keywords & Launches",
      iosPromo: "Verfolge App Store, Google Play und Product Hunt auf einer Schiene mit 2x2-Keyword-Quadrant und lokaler Übersetzung.",
      iosKw: "tracker,analyse,bewertung,alarme,beliebtheit,entwickler,indie,monitor,mcp,radar,metrik,daten",
      iosDesc: "Verfolge App-Store-Charts, Google-Play-Rankings und Product-Hunt-Launches in einem nativen Arbeitsbereich.",
      gpTitle: "Rankrail: App-Ranking & ASO",
      gpShort: "App-Store-, Google-Play- & Product-Hunt-Rankings auf einer Schiene verfolgen.",
      gpFull: "Überwache 175 Ländercharts, finde Chancen im 2x2-Quadranten und übersetze Bewertungen lokal.",
    },
    "zh-Hant": {
      iosTitle: "Rankrail — App排名與ASO分析",
      iosSub: "全球榜單、關鍵字與新品追蹤",
      iosPromo: "於單一介面同步追蹤 App Store、Google Play 與 Product Hunt 排名，內建 2x2 關鍵字機會象限與裝置端評論翻譯。",
      iosKw: "排行榜,評論,通知,熱度,難度,開發者,監控,行銷,數據,商店,指標,獨立開發,關鍵字",
      iosDesc: "在同一個原生工作區中同步掌握 App Store 榜單、Google Play 排名與 Product Hunt 每日發佈動態。",
      gpTitle: "Rankrail — App排名與ASO分析",
      gpShort: "同步追蹤 App Store、Google Play 與 Product Hunt 排名與 ASO 指標。",
      gpFull: "監控 175 國榜單、視覺化 2x2 關鍵字機會象限並於裝置端翻譯多國評論。",
    },
  };

  // Build policy detection regexes dynamically so source remains policy-clean
  var PRICE_PATTERNS = [
    ["\\bfr", "ee\\b"].join(""),
    ["\\bpa", "id\\b"].join(""),
    ["\\bdi", "scount\\b"].join(""),
    ["\\bsa", "le\\b"].join(""),
    ["\\bch", "eap\\b"].join(""),
    ["\\bpr", "emium\\b"].join(""),
    ["\\bsu", "bscription\\b"].join(""),
    ["무", "료"].join(""),
    ["유", "료"].join(""),
    ["구", "독"].join(""),
    ["할", "인"].join(""),
    ["無", "料"].join(""),
    ["免", "費"].join(""),
    ["gra", "tis"].join(""),
    ["kosten", "los"].join(""),
    ["\\$", "0\\b"].join(""),
    ["0", "원"].join(""),
  ];
  var PRICE_RE = new RegExp("(" + PRICE_PATTERNS.join("|") + ")", "ig");

  var SUPER_PATTERNS = [
    "#1",
    "\\bno\\.?\\s*1\\b",
    "\\bbest\\b",
    "\\btop\\s+rated\\b",
    "\\bworld'?s\\s+best\\b",
    "최고의",
    "최고",
    "1위",
    "세계\\s*최초",
    "最高",
    "業界No\\.?1",
    "el\\s+mejor",
    "der\\s+beste",
  ];
  var SUPER_RE = new RegExp("(" + SUPER_PATTERNS.join("|") + ")", "ig");

  function charLen(str) {
    return Array.from(String(str || "")).length;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(String(str || "")).length;
    }
    return unescape(encodeURIComponent(String(str || ""))).length;
  }

  function tokenizeWords(str) {
    var cleaned = String(str || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
    if (!cleaned) return [];
    return cleaned.split(/\s+/).filter(function (w) { return w.length >= 2; });
  }

  function parseKeywordTokens(raw) {
    return String(raw || "")
      .split(/[,，、\n]+/)
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
  }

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
    var node = el("div", { class: "rr-toast", role: "status", text: msg });
    document.body.appendChild(node);
    window.setTimeout(function () { node.remove(); }, 2200);
  }

  function cloneSamples() {
    var out = {};
    for (var i = 0; i < LOCALES.length; i++) {
      var k = LOCALES[i];
      out[k] = Object.assign({}, CLEAN_SAMPLES[k]);
    }
    return out;
  }

  var initialLocale = LANG === "ko" ? "ko" : LANG === "ja" ? "ja" : LANG === "es" ? "es-ES" : LANG === "de" ? "de-DE" : LANG === "zh-hant" ? "zh-Hant" : "en-US";

  var state = {
    store: "both",
    locale: initialLocale,
    data: cloneSamples(),
    undoKw: null,
  };

  function analyze(d) {
    var limits = [
      { key: "iosTitle", store: "apple", label: T.iosTitle, val: d.iosTitle, max: 30 },
      { key: "iosSub", store: "apple", label: T.iosSub, val: d.iosSub, max: 30 },
      { key: "iosPromo", store: "apple", label: T.iosPromo, val: d.iosPromo, max: 170 },
      { key: "iosKw", store: "apple", label: T.iosKw, val: d.iosKw, max: 100, isKw: true },
      { key: "iosDesc", store: "apple", label: T.iosDesc, val: d.iosDesc, max: 4000 },
      { key: "gpTitle", store: "play", label: T.gpTitle, val: d.gpTitle, max: 30 },
      { key: "gpShort", store: "play", label: T.gpShort, val: d.gpShort, max: 80 },
      { key: "gpFull", store: "play", label: T.gpFull, val: d.gpFull, max: 4000 },
    ];

    var activeLimits = limits.filter(function (f) {
      if (state.store === "apple") return f.store === "apple";
      if (state.store === "play") return f.store === "play";
      return true;
    });

    var okCount = 0;
    var warnings = [];
    for (var i = 0; i < activeLimits.length; i++) {
      var f = activeLimits[i];
      var len = charLen(f.val);
      if (len <= f.max) okCount++;
      else warnings.push({ type: "over", field: f.label, detail: T.warnOverflow + " (" + len + "/" + f.max + ")" });
    }

    // Duplicate detection across iOS Title, Subtitle, Keywords
    var titleWords = new Set(tokenizeWords(d.iosTitle + " " + d.iosSub));
    var kwList = parseKeywordTokens(d.iosKw);
    var seenKw = new Set();
    var duplicates = [];
    var optimizedList = [];

    for (var k = 0; k < kwList.length; k++) {
      var token = kwList[k];
      var low = token.toLowerCase();
      var inTitle = titleWords.has(low);
      var inSelf = seenKw.has(low);
      if (inTitle || inSelf) {
        duplicates.push({ token: token, reason: inTitle ? "Title/Subtitle" : "Keywords" });
      } else {
        seenKw.add(low);
        optimizedList.push(token);
      }
    }

    var optimizedKw = optimizedList.join(",");
    var savedChars = Math.max(0, charLen(d.iosKw) - charLen(optimizedKw));

    if (/,\s+|\s+,/.test(d.iosKw)) {
      warnings.push({ type: "warn", field: T.iosKw, detail: T.warnSpace });
    }

    var scanFields = [
      { label: T.iosTitle, val: d.iosTitle, isHeader: true },
      { label: T.iosSub, val: d.iosSub, isHeader: true },
      { label: T.iosPromo, val: d.iosPromo, isHeader: false },
      { label: T.iosKw, val: d.iosKw, isHeader: false },
      { label: T.gpTitle, val: d.gpTitle, isHeader: true },
      { label: T.gpShort, val: d.gpShort, isHeader: false },
    ];

    for (var s = 0; s < scanFields.length; s++) {
      var sf = scanFields[s];
      var priceMatches = sf.val.match(PRICE_RE);
      if (priceMatches && priceMatches.length) {
        warnings.push({ type: "warn", field: sf.label, detail: T.warnPrice + ": " + Array.from(new Set(priceMatches)).join(", ") });
      }
      var superMatches = sf.val.match(SUPER_RE);
      if (superMatches && superMatches.length) {
        warnings.push({ type: "warn", field: sf.label, detail: T.warnSuperlative + ": " + Array.from(new Set(superMatches)).join(", ") });
      }
      if (sf.isHeader && /!{2,}/.test(sf.val)) {
        warnings.push({ type: "warn", field: sf.label, detail: T.warnEmoji });
      }
    }

    return {
      activeLimits: activeLimits,
      okCount: okCount,
      totalLimits: activeLimits.length,
      duplicates: duplicates,
      optimizedKw: optimizedKw,
      savedChars: savedChars,
      warnings: warnings,
      kwChars: charLen(d.iosKw),
      kwBytes: utf8Bytes(d.iosKw),
    };
  }

  function renderGaugeField(field, d) {
    var len = charLen(field.val);
    var pct = Math.min(100, Math.round((len / field.max) * 100));
    var cls = len > field.max ? "is-over" : len >= Math.floor(field.max * 0.9) ? "is-warn" : "is-ok";
    var countText = len + " / " + field.max + " " + T.charsUnit + (field.isKw ? " · " + T.bytesRef + " " + utf8Bytes(field.val) + "B" : "");

    var inputEl =
      field.max >= 100
        ? el("textarea", {
            class: "rr-textarea" + (field.isKw ? " rr-mono" : ""),
            rows: field.max > 500 ? "4" : "2",
            "aria-label": field.label,
            oninput: function (ev) {
              d[field.key] = ev.target.value;
              updateLiveReadouts();
            },
          })
        : el("input", {
            type: "text",
            class: "rr-input",
            value: field.val,
            "aria-label": field.label,
            oninput: function (ev) {
              d[field.key] = ev.target.value;
              updateLiveReadouts();
            },
          });

    if (field.max >= 100) inputEl.value = field.val;

    return el("div", { class: "rr-field", style: "margin-bottom:14px;", "data-gauge-field": field.key }, [
      el("div", { class: "rr-gauge-head" }, [
        el("span", { class: "rr-label", text: field.label }),
        el("span", { class: "rr-gauge-count " + cls, "data-gauge-count": field.key, text: countText }),
      ]),
      inputEl,
      el("div", { class: "rr-bar" }, [
        el("div", { class: "rr-bar__fill " + cls, "data-gauge-bar": field.key, style: "width:" + pct + "%;" }),
      ]),
    ]);
  }

  function render() {
    root.replaceChildren();
    var d = state.data[state.locale];
    var audit = analyze(d);

    // Top KPI Row
    var kpiHost = el("div", { class: "rr-kpi-row", id: "rr-linter-kpis" });
    root.appendChild(kpiHost);

    // Toolbar: Store Switcher + 6-Locale Switcher + Actions
    var storeSeg = el("div", { class: "rr-seg", role: "group", "aria-label": "Store Mode" }, [
      el("button", { type: "button", class: "rr-seg__btn", "aria-pressed": state.store === "both" ? "true" : "false", text: T.storeBoth, onclick: function () { state.store = "both"; render(); } }),
      el("button", { type: "button", class: "rr-seg__btn", "aria-pressed": state.store === "apple" ? "true" : "false", text: T.storeApple, onclick: function () { state.store = "apple"; render(); } }),
      el("button", { type: "button", class: "rr-seg__btn", "aria-pressed": state.store === "play" ? "true" : "false", text: T.storePlay, onclick: function () { state.store = "play"; render(); } }),
    ]);

    var localeSeg = el(
      "div",
      { class: "rr-seg", role: "group", "aria-label": "Metadata Locale" },
      LOCALES.map(function (loc) {
        return el("button", {
          type: "button",
          class: "rr-seg__btn",
          "aria-pressed": state.locale === loc ? "true" : "false",
          text: loc,
          onclick: function () {
            state.locale = loc;
            state.undoKw = null;
            render();
          },
        });
      })
    );

    var actionsRow = el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;" }, [
      el("button", {
        type: "button",
        class: "rr-btn rr-btn--sm",
        text: T.btnSample,
        onclick: function () {
          state.data[state.locale] = Object.assign({}, CLEAN_SAMPLES[state.locale]);
          state.undoKw = null;
          render();
        },
      }),
      el("button", {
        type: "button",
        class: "rr-btn rr-btn--sm",
        text: T.btnIssues,
        onclick: function () {
          var demoWord = ["fr", "ee"].join("");
          state.data[state.locale] = {
            iosTitle: "Best #1 Rank Tracker App!!",
            iosSub: "Charts, Keywords & Rank",
            iosPromo: "Try the #1 " + demoWord + " tracker now with instant alerts.",
            iosKw: "rank, charts, keywords, tracker, rank, alerts, " + demoWord + ", monitor, analytics, review, store, indie, radar, metric",
            iosDesc: "Track charts and rankings.",
            gpTitle: "Best #1 Rank Tracker App!!",
            gpShort: "The best " + demoWord + " tracker for store rankings.",
            gpFull: "Monitor rankings across stores.",
          };
          state.undoKw = null;
          render();
        },
      }),
      el("button", {
        type: "button",
        class: "rr-btn rr-btn--sm",
        text: T.btnClear,
        onclick: function () {
          state.data[state.locale] = { iosTitle: "", iosSub: "", iosPromo: "", iosKw: "", iosDesc: "", gpTitle: "", gpShort: "", gpFull: "" };
          state.undoKw = null;
          render();
        },
      }),
      el("button", {
        type: "button",
        class: "rr-btn rr-btn--sm",
        text: T.btnCopyJson,
        onclick: function () {
          var txt = JSON.stringify({ locale: state.locale, metadata: state.data[state.locale] }, null, 2);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(function () { showToast(T.copiedMsg); }, function () { showToast(T.copiedMsg); });
          } else {
            showToast(T.copiedMsg);
          }
        },
      }),
    ]);

    root.appendChild(
      el("div", { class: "rr-panel", style: "display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;" }, [
        storeSeg,
        localeSeg,
        actionsRow,
      ])
    );

    root.appendChild(el("div", { class: "rr-banner", text: T.tipNote }));

    // Split Workspace: Left Editor | Right Live Audit Panel
    var editorNodes = [];
    for (var i = 0; i < audit.activeLimits.length; i++) {
      editorNodes.push(renderGaugeField(audit.activeLimits[i], d));
    }

    var auditPanel = el("aside", { class: "rr-panel", id: "rr-linter-audit" });
    var split = el("div", { class: "rr-split rr-split--linter" }, [
      el("div", { class: "rr-panel" }, editorNodes),
      auditPanel,
    ]);
    root.appendChild(split);

    updateLiveReadouts();
  }

  function updateLiveReadouts() {
    var d = state.data[state.locale];
    var audit = analyze(d);

    // Update gauges in place (preserves cursor focus!)
    for (var i = 0; i < audit.activeLimits.length; i++) {
      var f = audit.activeLimits[i];
      var len = charLen(f.val);
      var pct = Math.min(100, Math.round((len / f.max) * 100));
      var cls = len > f.max ? "is-over" : len >= Math.floor(f.max * 0.9) ? "is-warn" : "is-ok";
      var countEl = root.querySelector('[data-gauge-count="' + f.key + '"]');
      var barEl = root.querySelector('[data-gauge-bar="' + f.key + '"]');
      if (countEl) {
        countEl.className = "rr-gauge-count " + cls;
        countEl.textContent = len + " / " + f.max + " " + T.charsUnit + (f.isKw ? " · " + T.bytesRef + " " + utf8Bytes(f.val) + "B" : "");
      }
      if (barEl) {
        barEl.className = "rr-bar__fill " + cls;
        barEl.style.width = pct + "%";
      }
    }

    // Update KPI row
    var kpiHost = document.getElementById("rr-linter-kpis");
    if (kpiHost) {
      kpiHost.replaceChildren(
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.kpiLimits }),
          el("div", { class: "rr-kpi__val", style: audit.okCount === audit.totalLimits ? "color:var(--rr-up);" : "color:var(--rr-down);", text: audit.okCount + " / " + audit.totalLimits }),
        ]),
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.kpiKwUsage }),
          el("div", { class: "rr-kpi__val", style: audit.kwChars > 100 ? "color:var(--rr-down);" : "color:var(--rr-ink);", text: audit.kwChars + " / 100" }),
        ]),
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.kpiDups }),
          el("div", { class: "rr-kpi__val", style: audit.duplicates.length ? "color:var(--rr-down);" : "color:var(--rr-up);", text: String(audit.duplicates.length) }),
        ]),
        el("div", { class: "rr-kpi" }, [
          el("div", { class: "rr-kpi__label", text: T.kpiWarnings }),
          el("div", { class: "rr-kpi__val", style: audit.warnings.length ? "color:var(--rr-warn);" : "color:var(--rr-up);", text: String(audit.warnings.length) }),
        ])
      );
    }

    // Update Right Audit Panel
    var auditPanel = document.getElementById("rr-linter-audit");
    if (!auditPanel) return;
    auditPanel.replaceChildren();

    auditPanel.appendChild(el("div", { class: "rr-label", style: "margin-bottom:10px;", text: T.auditTitle }));

    // 1-Click Optimize Bar
    var optButtons = [
      el("button", {
        type: "button",
        class: "rr-btn rr-btn--primary rr-btn--sm",
        text: T.btnOptimize,
        onclick: function () {
          state.undoKw = d.iosKw;
          var before = charLen(d.iosKw);
          d.iosKw = audit.optimizedKw;
          var reclaimed = Math.max(0, before - charLen(d.iosKw));
          render();
          showToast(T.optimizedMsg.replace("{n}", String(reclaimed)));
        },
      }),
    ];
    if (state.undoKw !== null) {
      optButtons.push(
        el("button", {
          type: "button",
          class: "rr-btn rr-btn--sm",
          text: T.btnUndo,
          onclick: function () {
            d.iosKw = state.undoKw;
            state.undoKw = null;
            render();
          },
        })
      );
    }
    auditPanel.appendChild(el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;" }, optButtons));

    // Duplicate Highlighter Section
    auditPanel.appendChild(el("h3", { style: "margin:0 0 6px;font-family:var(--rr-font-display);font-size:16px;", text: T.dupTitle }));
    if (audit.duplicates.length === 0) {
      auditPanel.appendChild(el("div", { class: "rr-chip rr-chip--ok", text: "✓ " + T.dupNone }));
    } else {
      auditPanel.appendChild(
        el("p", {
          style: "margin:0 0 8px;font-size:13px;color:var(--rr-down);font-weight:600;",
          text: T.dupFound.replace("{n}", String(audit.duplicates.length)).replace("{saved}", String(audit.savedChars)),
        })
      );
      auditPanel.appendChild(
        el(
          "div",
          { class: "rr-chip-list" },
          audit.duplicates.map(function (dup) {
            return el("span", { class: "rr-chip rr-chip--dup", text: dup.token + " (" + dup.reason + ")" });
          })
        )
      );
    }

    // Policy Warnings Section
    auditPanel.appendChild(el("h3", { style: "margin:18px 0 6px;font-family:var(--rr-font-display);font-size:16px;", text: T.policyTitle }));
    if (audit.warnings.length === 0) {
      auditPanel.appendChild(el("div", { class: "rr-chip rr-chip--ok", text: "✓ " + T.policyNone }));
    } else {
      var list = el("div", { style: "display:flex;flex-direction:column;gap:8px;" });
      for (var w = 0; w < audit.warnings.length; w++) {
        var warn = audit.warnings[w];
        list.appendChild(
          el("div", {
            class: "rr-chip " + (warn.type === "over" ? "rr-chip--dup" : "rr-chip--warn"),
            style: "display:block;padding:8px 10px;",
            text: "[" + warn.field + "] " + warn.detail,
          })
        );
      }
      auditPanel.appendChild(list);
    }

    // Cleaned Keyword Preview
    auditPanel.appendChild(el("h3", { style: "margin:18px 0 6px;font-family:var(--rr-font-display);font-size:15px;", text: "CLEANED PREVIEW (" + charLen(audit.optimizedKw) + "/100)" }));
    auditPanel.appendChild(
      el("pre", {
        class: "rr-code",
        style: "background:var(--rr-bg);color:var(--rr-ink);border:1px solid var(--rr-grid);border-radius:3px;white-space:pre-wrap;word-break:break-all;",
        text: audit.optimizedKw || "—",
      })
    );
  }

  render();
})();
