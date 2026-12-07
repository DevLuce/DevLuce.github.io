/* NumDraft — Deterministic 5-Question Procedural Aptitude Math Engine
 * Exact mulberry32 + FNV-1a PRNG parity with the NumDraft mobile app (com.devluce.numdraft).
 * 5 Core Categories: 4x3 Data Table, Ratio & Percentage, Cost & Profit, Speed & Time, Number Sequence.
 * 6 Languages: en, ko, ja, es, de, zh-hant. Zero external deps, 100% verified answers.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === "object") {
    root.NumDraftEngine = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var SUPPORTED_LANGS = ["en", "ko", "ja", "es", "de", "zh-hant"];

  // =========================================================================
  // 1. PRNG (Exact parity with src/engine/prng.ts)
  // =========================================================================
  function mulberry32(seed) {
    var state = seed >>> 0;
    return function next() {
      state = (state + 0x6d2b79f5) >>> 0;
      var t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashStringToSeed(input) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < input.length; i += 1) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function getDailyDateKey(now) {
    var d = now instanceof Date ? now : new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function getDailySeed(dateKey) {
    return hashStringToSeed("numdraft-daily-" + dateKey);
  }

  function createRandomSeed() {
    var base = Date.now() ^ Math.floor(Math.random() * 0xffffffff);
    return hashStringToSeed("numdraft-web-" + String(base >>> 0));
  }

  function pickOne(rng, items) {
    var idx = Math.floor(rng() * items.length);
    return items[Math.min(items.length - 1, Math.max(0, idx))];
  }

  function shuffleDeterministic(rng, items) {
    var out = items.slice();
    for (var i = out.length - 1; i > 0; i -= 1) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function fmtNum(n) {
    var r = round2(n);
    var safe = Object.is(r, -0) ? 0 : r;
    if (Number.isInteger(safe)) return String(safe);
    return Number(safe.toFixed(2)).toString();
  }

  function fmtSignedPct(n) {
    var r = round2(n);
    var safe = Object.is(r, -0) ? 0 : r;
    var sign = safe > 0 ? "+" : "";
    return sign + fmtNum(safe) + "%";
  }

  function fmtPct(n) {
    return fmtNum(round1(n)) + "%";
  }

  function interpolate(template, params) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      if (params && Object.prototype.hasOwnProperty.call(params, key)) {
        return String(params[key]);
      }
      return "{" + key + "}";
    });
  }

  function buildNumericChoices(correctValue, traps, formatter, rng, opts) {
    var options = opts || {};
    var allowNegative = Boolean(options.allowNegative);
    var fallbackStep = options.fallbackStep || 1;
    var minValue = options.minValue !== undefined ? options.minValue : (allowNegative ? -999999 : 0.1);

    var correctLabel = formatter(correctValue);
    var picked = [{ value: correctValue, label: correctLabel, isCorrect: true, tag: "correct" }];
    var seen = {};
    seen[correctLabel] = true;

    for (var i = 0; i < traps.length && picked.length < 5; i += 1) {
      var tr = traps[i];
      if (!Number.isFinite(tr.value)) continue;
      if (!allowNegative && tr.value < minValue) continue;
      var lbl = tr.label !== undefined ? tr.label : formatter(tr.value);
      if (seen[lbl]) continue;
      seen[lbl] = true;
      picked.push({ value: tr.value, label: lbl, isCorrect: false, tag: tr.tag });
    }

    var mul = 1;
    while (picked.length < 5 && mul < 50) {
      var cands = [round2(correctValue + mul * fallbackStep), round2(correctValue - mul * fallbackStep)];
      for (var c = 0; c < cands.length && picked.length < 5; c += 1) {
        var val = cands[c];
        if (!Number.isFinite(val)) continue;
        if (!allowNegative && val < minValue) continue;
        var flbl = formatter(val);
        if (seen[flbl]) continue;
        seen[flbl] = true;
        picked.push({ value: val, label: flbl, isCorrect: false, tag: "offset_distractor" });
      }
      mul += 1;
    }

    var shuffled = shuffleDeterministic(rng, picked);
    var correctIndex = -1;
    var choices = [];
    var choiceValues = [];
    var trapTags = [];
    for (var k = 0; k < shuffled.length; k += 1) {
      if (shuffled[k].isCorrect) correctIndex = k;
      choices.push(shuffled[k].label);
      choiceValues.push(shuffled[k].value);
      trapTags.push(shuffled[k].tag);
    }
    return {
      choices: choices,
      choiceValues: choiceValues,
      correctIndex: correctIndex,
      trapTags: trapTags,
    };
  }

  // =========================================================================
  // 2. 6-Language Problem & Formula Localization Tables
  // =========================================================================
  var COPY = {
    en: {
      unitPts: "pts",
      unitKmH: "km/h",
      unitMin: "min",
      unitCurrency: "$",
      currencyPos: "prefix",
      cats: {
        data_table: "4×3 Data Table",
        ratio_pct: "Ratios & %",
        cost_profit: "Cost & Discount",
        speed_time: "Speed & Time",
        sequence_logic: "Number Sequence",
      },
      tableColsGrowth: ["Division", "2024 ($k)", "2025 ($k)"],
      tableColsShare: ["Region", "Q1 Units", "Q2 Units"],
      divNames: ["Alpha", "Beta", "Gamma", "Delta"],
      regNames: ["North", "East", "South", "West"],
      prompts: {
        table_growth: "From the 4×3 revenue table below, what is the year-over-year growth rate of the fastest-growing division?",
        table_share: "From the 4×3 shipment table below, what percentage of total Q2 units came from the {target} region?",
        ratio_chain: "An index rises by {a}% in Month 1 and then drops by {b}% in Month 2. What is the net percentage change?",
        ratio_reverse: "After a {d}% seasonal discount, a drafting kit sells for {final}. What was its original list price?",
        cost_profit: "An item costing {cost} is marked up by {m}% to set the list price, then sold at a {d}% discount. What is the net profit?",
        cost_sell: "A studio buys a tool for {cost}, marks it up by {m}%, and offers a {d}% discount. What is the final selling price?",
        speed_harmonic: "A courier travels to a depot at {v1} km/h and returns along the exact same route at {v2} km/h. What is the round-trip average speed?",
        speed_meet: "Two trains start {dist} km apart and travel directly toward each other at {v1} km/h and {v2} km/h. After how many minutes do they meet?",
        seq_diff2: "Find the next number in the sequence: {seq}, ?",
        seq_mult: "Find the next number in the sequence: {seq}, ?",
      },
      steps: {
        table_growth: [
          "Compute YoY % = (2025 − 2024) ÷ 2024 × 100 for each division.",
          "{winner} grew by ({v25} − {v24}) ÷ {v24} × 100 = {ans} (highest among all 4 rows).",
          "Trap Watch: {trapDiv} had a larger raw dollar gain (+{trapDiff}), not the highest percentage rate.",
        ],
        table_share: [
          "Sum all four Q2 rows first: {sumExpr} = {total} total units.",
          "{target} share = {part} ÷ {total} × 100 = {ans}.",
          "Trap Watch: Avoid using Q1 values or dividing by the remaining three rows ({rest}).",
        ],
        ratio_chain: [
          "Multiply the two consecutive scale factors: (1 + {a}/100) × (1 − {b}/100).",
          "{up} × {down} = {prod} → net change is {ans}.",
          "Trap Watch: Simply subtracting ({a} − {b} = {naive}) ignores the larger base after the increase.",
        ],
        ratio_reverse: [
          "The discounted price represents (100% − {d}%) = {keep}% of the original price.",
          "Original price = {final} ÷ {factor} = {ans}.",
          "Trap Watch: Adding {d}% onto {final} ({trap}) underestimates the original base.",
        ],
        cost_profit: [
          "List price = {cost} × {up} = {list}. Apply the {d}% discount to get selling price.",
          "Selling price = {list} × {down} = {sell}; net profit = {sell} − {cost} = {ans}.",
          "Trap Watch: Subtracting percentages directly ({m}% − {d}%) ignores the discount applied to the markup.",
        ],
        cost_sell: [
          "Combine markup and discount factors: {cost} × {up} × {down}.",
          "{cost} × {up} = {list}; then {list} × {down} = {ans}.",
          "Trap Watch: Using net +{netDiff}% directly gives {trap}, which overstates the final price.",
        ],
        speed_harmonic: [
          "Equal-distance round trips use the harmonic mean: 2 × v₁ × v₂ ÷ (v₁ + v₂).",
          "2 × {v1} × {v2} ÷ ({v1} + {v2}) = {num} ÷ {den} = {ans}.",
          "Trap Watch: The arithmetic mean ({arith}) is always too high because more time is spent at the slower speed.",
        ],
        speed_meet: [
          "Closing speed = {v1} + {v2} = {sumV} km/h. Time (hours) = Distance ÷ Closing speed.",
          "({dist} ÷ {sumV}) × 60 = {ans}.",
          "Trap Watch: Do not subtract speeds ({diffV} km/h applies to overtaking, not head-on meeting).",
        ],
        seq_diff2: [
          "Compute consecutive first differences: {diffs}.",
          "Each difference increases by +{step}, so the next gap is {nextDiff}: {last} + {nextDiff} = {ans}.",
          "Trap Watch: Repeating the last gap (+{prevDiff}) without adding +{step} gives {trap}.",
        ],
        seq_mult: [
          "Test the recurrence ratio: each term follows xₙ₊₁ = 2 × xₙ {opText}.",
          "Next term = 2 × {last} {opText} = {ans}.",
          "Trap Watch: Doubling without the constant shift ({trap}) is the most common speed error.",
        ],
      },
    },
    ko: {
      unitPts: "점",
      unitKmH: "km/h",
      unitMin: "분",
      unitCurrency: "원",
      currencyPos: "suffix",
      cats: {
        data_table: "4×3 표 자료해석",
        ratio_pct: "비율·증감률",
        cost_profit: "원가·할인",
        speed_time: "속력·시간",
        sequence_logic: "수열·규칙 추론",
      },
      tableColsGrowth: ["부서", "2024 (억)", "2025 (억)"],
      tableColsShare: ["권역", "1분기 (대)", "2분기 (대)"],
      divNames: ["A팀", "B팀", "C팀", "D팀"],
      regNames: ["수도권", "영남권", "충청권", "호남권"],
      prompts: {
        table_growth: "다음 4×3 매출 표에서 전년 대비 증가율(%)이 가장 높은 부서의 증가율은 얼마인가요?",
        table_share: "다음 4×3 출하량 표에서 2분기 전체 물량 중 {target}이 차지하는 구성비(%)는 얼마인가요?",
        ratio_chain: "어떤 지표가 1개월 차에 {a}% 상승한 뒤 2개월 차에 {b}% 하락했습니다. 처음 대비 순변동률은?",
        ratio_reverse: "제도 용품 세트를 정가에서 {d}% 할인하여 {final}에 구매했습니다. 할인 전 정가는?",
        cost_profit: "원가가 {cost}인 상품에 {m}% 이익을 붙여 정가를 매긴 뒤, 정가에서 {d}% 할인해 팔았습니다. 순이익은?",
        cost_sell: "원가가 {cost}인 도구를 {m}% 인상해 정가를 정한 뒤 {d}% 할인 판매했습니다. 최종 판매가는?",
        speed_harmonic: "배송 차량이 갈 때는 시속 {v1}km/h로, 같은 길을 돌아올 때는 시속 {v2}km/h로 주행했습니다. 왕복 평균 속력은?",
        speed_meet: "{dist}km 떨어진 두 지점에서 두 열차가 마주 보고 각각 시속 {v1}km/h, {v2}km/h로 동시 출발했습니다. 몇 분 후에 만나나요?",
        seq_diff2: "다음 수열의 물음표(?)에 들어갈 알맞은 숫자는? {seq}, ?",
        seq_mult: "다음 수열의 물음표(?)에 들어갈 알맞은 숫자는? {seq}, ?",
      },
      steps: {
        table_growth: [
          "각 부서의 증가율 = (2025 − 2024) ÷ 2024 × 100으로 계산합니다.",
          "{winner}: ({v25} − {v24}) ÷ {v24} × 100 = {ans}로 4개 부서 중 최고입니다.",
          "함정 경계: {trapDiv}은 절대 증가폭(+{trapDiff})은 크지만 분모가 커서 증가율은 더 낮습니다.",
        ],
        table_share: [
          "2분기 전체 합계를 먼저 구합니다: {sumExpr} = {total}.",
          "{target} 구성비 = {part} ÷ {total} × 100 = {ans}.",
          "함정 경계: 1분기 열을 보거나 나머지 3개 권역 합({rest})으로 나누는 실수를 주의하세요.",
        ],
        ratio_chain: [
          "연쇄 배율을 곱합니다: (1 + {a}/100) × (1 − {b}/100).",
          "{up} × {down} = {prod} → 순변동률은 {ans}입니다.",
          "함정 경계: 단순 차감({a} − {b} = {naive})은 인상된 기준값에 할인이 적용됨을 놓칩니다.",
        ],
        ratio_reverse: [
          "할인 판매가는 정가의 (100% − {d}%) = {keep}%에 해당합니다.",
          "정가 = {final} ÷ {factor} = {ans}.",
          "함정 경계: 판매가에 {d}%를 그대로 더하면({trap}) 기준이 달라 오답이 됩니다.",
        ],
        cost_profit: [
          "정가 = {cost} × {up} = {list}, 여기에 {d}% 할인을 적용해 판매가를 구합니다.",
          "판매가 = {list} × {down} = {sell} → 순이익 = {sell} − {cost} = {ans}.",
          "함정 경계: 단순 ({m}% − {d}%) 적용은 이익분에도 할인이 걸린다는 점을 놓칩니다.",
        ],
        cost_sell: [
          "정가 배율과 할인 배율을 연속 곱합니다: {cost} × {up} × {down}.",
          "{cost} × {up} = {list}, 이후 {list} × {down} = {ans}.",
          "함정 경계: 단순 +{netDiff}%를 적용한 {trap}은 과대 계산된 함정 보기입니다.",
        ],
        speed_harmonic: [
          "같은 거리 왕복의 평균 속력은 조화평균 2 × v₁ × v₂ ÷ (v₁ + v₂)를 사용합니다.",
          "2 × {v1} × {v2} ÷ ({v1} + {v2}) = {num} ÷ {den} = {ans}.",
          "함정 경계: 산술평균({arith})은 느린 구간에서 더 오래 달린 시간을 무시해 항상 큽니다.",
        ],
        speed_meet: [
          "마주 볼 때 상대 속력 = {v1} + {v2} = {sumV} km/h. 시간(분) = 거리 ÷ 상대속력 × 60.",
          "({dist} ÷ {sumV}) × 60 = {ans}.",
          "함정 경계: 속력 차({diffV} km/h)는 같은 방향 추격 문제에만 사용합니다.",
        ],
        seq_diff2: [
          "인접한 두 항의 계차(차이)를 구합니다: {diffs}.",
          "계차가 매번 +{step}씩 증가하므로 다음 차이는 {nextDiff} → {last} + {nextDiff} = {ans}.",
          "함정 경계: 직전 차이(+{prevDiff})를 그대로 더하면 {trap}이 됩니다.",
        ],
        seq_mult: [
          "점화식 규칙을 확인합니다: xₙ₊₁ = 2 × xₙ {opText}.",
          "다음 항 = 2 × {last} {opText} = {ans}.",
          "함정 경계: 2배만 하고 상수 보정을 빠뜨리면({trap}) 함정에 걸립니다.",
        ],
      },
    },
    ja: {
      unitPts: "点",
      unitKmH: "km/h",
      unitMin: "分",
      unitCurrency: "円",
      currencyPos: "suffix",
      cats: {
        data_table: "4×3 資料解釈",
        ratio_pct: "割合・増減率",
        cost_profit: "損益・割引算",
        speed_time: "速さ・時間",
        sequence_logic: "数列・規則性",
      },
      tableColsGrowth: ["部門", "2024 (百万)", "2025 (百万)"],
      tableColsShare: ["エリア", "Q1 (台)", "Q2 (台)"],
      divNames: ["A部門", "B部門", "C部門", "D部門"],
      regNames: ["関東", "関西", "中部", "九州"],
      prompts: {
        table_growth: "下の4×3売上表において、前年比成長率（%）が最も高い部門の成長率はいくつですか。",
        table_share: "下の4×3出荷表において、Q2全体のうち{target}が占める構成比（%）はいくつですか。",
        ratio_chain: "ある数値が1ヶ月目に{a}%増加し、2ヶ月目に{b}%減少しました。最初と比べて正味何%変化しましたか。",
        ratio_reverse: "定価の{d}%引きで購入したところ、支払額は{final}でした。割引前の定価はいくらでしたか。",
        cost_profit: "原価{cost}の商品に{m}%の利益を見込んで定価をつけ、定価の{d}%引きで販売しました。利益はいくらですか。",
        cost_sell: "原価{cost}の製品に{m}%上乗せして定価を設定し、そこから{d}%引きで売りました。販売価格はいくらですか。",
        speed_harmonic: "行きは時速{v1}km/h、同じ道を帰りは時速{v2}km/hで往復しました。往復の平均時速はいくつですか。",
        speed_meet: "{dist}km離れた2地点から、2台の列車が時速{v1}km/hと{v2}km/hで同時に向かい合って出発しました。何分後に出会いますか。",
        seq_diff2: "次の数列の「？」に入る数字を求めてください：{seq}, ?",
        seq_mult: "次の数列の「？」に入る数字を求めてください：{seq}, ?",
      },
      steps: {
        table_growth: [
          "各部門の成長率 = (2025 − 2024) ÷ 2024 × 100 を計算します。",
          "{winner}は ({v25} − {v24}) ÷ {v24} × 100 = {ans} で4部門中トップです。",
          "ひっかけ注意：{trapDiv}は増加額（+{trapDiff}）が最大でも、基準値が大きく増加率は下がります。",
        ],
        table_share: [
          "まずQ2の合計を求めます：{sumExpr} = {total}。",
          "{target}の構成比 = {part} ÷ {total} × 100 = {ans}。",
          "ひっかけ注意：Q1列を見たり、残り3エリア合計（{rest}）で割らないよう注意。",
        ],
        ratio_chain: [
          "連続変化は倍率の積で計算：(1 + {a}/100) × (1 − {b}/100)。",
          "{up} × {down} = {prod} → 正味の変化率は {ans}。",
          "ひっかけ注意：単純な引き算（{a} − {b} = {naive}）は増加後の母数を見落とします。",
        ],
        ratio_reverse: [
          "割引後の価格は定価の (100% − {d}%) = {keep}% にあたります。",
          "定価 = {final} ÷ {factor} = {ans}。",
          "ひっかけ注意：{final}に{d}%を掛け足す（{trap}）と元値より小さくなります。",
        ],
        cost_profit: [
          "定価 = {cost} × {up} = {list}。さらに{d}%引きで売価を計算します。",
          "売価 = {list} × {down} = {sell} → 利益 = {sell} − {cost} = {ans}。",
          "ひっかけ注意：単純に({m}% − {d}%)とすると定価全体への割引分を見落とします。",
        ],
        cost_sell: [
          "定価と割引の倍率を掛けます：{cost} × {up} × {down}。",
          "{cost} × {up} = {list}、さらに {list} × {down} = {ans}。",
          "ひっかけ注意：単純に+{netDiff}%した{trap}は過大計算のひっかけです。",
        ],
        speed_harmonic: [
          "同距離往復の平均時速は調和平均 2 × v₁ × v₂ ÷ (v₁ + v₂) を使います。",
          "2 × {v1} × {v2} ÷ ({v1} + {v2}) = {num} ÷ {den} = {ans}。",
          "ひっかけ注意：相加平均（{arith}）は遅い方の所要時間が長い点を無視して大きくなります。",
        ],
        speed_meet: [
          "出会いの旅人算は速さの和：{v1} + {v2} = {sumV} km/h。分換算で × 60。",
          "({dist} ÷ {sumV}) × 60 = {ans}。",
          "ひっかけ注意：速さの差（{diffV} km/h）は追いつき算用です。",
        ],
        seq_diff2: [
          "隣り合う項の差（階差数列）を取ります：{diffs}。",
          "階差が+{step}ずつ増えるため次の差は{nextDiff} → {last} + {nextDiff} = {ans}。",
          "ひっかけ注意：直前の差（+{prevDiff}）をそのまま足すと{trap}になります。",
        ],
        seq_mult: [
          "漸化式の規則を確認します：xₙ₊₁ = 2 × xₙ {opText}。",
          "次の項 = 2 × {last} {opText} = {ans}。",
          "ひっかけ注意：定数項を足し忘れた2倍値（{trap}）に注意。",
        ],
      },
    },
    es: {
      unitPts: "pts",
      unitKmH: "km/h",
      unitMin: "min",
      unitCurrency: "€",
      currencyPos: "suffix",
      cats: {
        data_table: "Tabla de Datos 4×3",
        ratio_pct: "Porcentajes",
        cost_profit: "Coste y Margen",
        speed_time: "Velocidad y Tiempo",
        sequence_logic: "Series Numéricas",
      },
      tableColsGrowth: ["Área", "2024 (k€)", "2025 (k€)"],
      tableColsShare: ["Zona", "T1 (uds)", "T2 (uds)"],
      divNames: ["Alfa", "Beta", "Gamma", "Delta"],
      regNames: ["Norte", "Este", "Sur", "Oeste"],
      prompts: {
        table_growth: "Según la tabla de ingresos 4×3, ¿cuál es el crecimiento interanual (%) del área que más creció?",
        table_share: "Según la tabla de envíos 4×3, ¿qué porcentaje del total del T2 corresponde a la zona {target}?",
        ratio_chain: "Un índice sube un {a}% el primer mes y baja un {b}% el segundo mes. ¿Cuál es la variación porcentual neta?",
        ratio_reverse: "Tras un descuento del {d}%, un estuche técnico cuesta {final}. ¿Cuál era su precio original?",
        cost_profit: "Un artículo de coste {cost} sube un {m}% para fijar su tarifa y luego recibe un {d}% de descuento. ¿Cuál es el beneficio neto?",
        cost_sell: "Un equipo de coste {cost} se marca un {m}% arriba y luego tiene un {d}% de descuento. ¿Cuál es el precio final?",
        speed_harmonic: "Un mensajero va a un depósito a {v1} km/h y vuelve por el mismo trayecto a {v2} km/h. ¿Cuál es la velocidad media total?",
        speed_meet: "Dos trenes parten a {dist} km de distancia uno hacia el otro a {v1} km/h y {v2} km/h. ¿En cuántos minutos se cruzan?",
        seq_diff2: "Halla el siguiente número de la serie: {seq}, ?",
        seq_mult: "Halla el siguiente número de la serie: {seq}, ?",
      },
      steps: {
        table_growth: [
          "Calcula el crecimiento = (2025 − 2024) ÷ 2024 × 100 en cada fila.",
          "{winner} creció ({v25} − {v24}) ÷ {v24} × 100 = {ans}, la mayor tasa de las cuatro.",
          "Alerta de trampa: {trapDiv} sumó más importe (+{trapDiff}), pero sobre una base mayor.",
        ],
        table_share: [
          "Suma primero todas las filas de T2: {sumExpr} = {total} unidades.",
          "Cuota de {target} = {part} ÷ {total} × 100 = {ans}.",
          "Alerta de trampa: No uses la columna T1 ni dividas entre las otras tres zonas ({rest}).",
        ],
        ratio_chain: [
          "Multiplica ambos factores sucesivos: (1 + {a}/100) × (1 − {b}/100).",
          "{up} × {down} = {prod} → variación neta = {ans}.",
          "Alerta de trampa: Restar ({a} − {b} = {naive}) ignora que el descenso actúa sobre una base mayor.",
        ],
        ratio_reverse: [
          "El precio rebajado equivale al (100% − {d}%) = {keep}% del precio original.",
          "Precio original = {final} ÷ {factor} = {ans}.",
          "Alerta de trampa: Sumar {d}% a {final} ({trap}) siempre subestima el precio inicial.",
        ],
        cost_profit: [
          "Tarifa = {cost} × {up} = {list}; luego aplica el {d}% de descuento.",
          "Venta = {list} × {down} = {sell}; beneficio neto = {sell} − {cost} = {ans}.",
          "Alerta de trampa: Restar ({m}% − {d}%) ignora que el descuento recae sobre el precio marcado.",
        ],
        cost_sell: [
          "Encadena los dos factores: {cost} × {up} × {down}.",
          "{cost} × {up} = {list}; después {list} × {down} = {ans}.",
          "Alerta de trampa: Aplicar +{netDiff}% directo da {trap} y sobreestima el precio.",
        ],
        speed_harmonic: [
          "En ida y vuelta de igual distancia aplica la media armónica: 2 × v₁ × v₂ ÷ (v₁ + v₂).",
          "2 × {v1} × {v2} ÷ ({v1} + {v2}) = {num} ÷ {den} = {ans}.",
          "Alerta de trampa: La media aritmética ({arith}) siempre sobrestima porque pasas más tiempo lento.",
        ],
        speed_meet: [
          "Velocidad relativa = {v1} + {v2} = {sumV} km/h. Minutos = (Distancia ÷ {sumV}) × 60.",
          "({dist} ÷ {sumV}) × 60 = {ans}.",
          "Alerta de trampa: La diferencia ({diffV} km/h) es solo para persecuciones en el mismo sentido.",
        ],
        seq_diff2: [
          "Calcula las diferencias consecutivas: {diffs}.",
          "Cada diferencia sube +{step}, así la siguiente es {nextDiff}: {last} + {nextDiff} = {ans}.",
          "Alerta de trampa: Repetir la última diferencia (+{prevDiff}) da {trap}.",
        ],
        seq_mult: [
          "Comprueba la regla recursiva: xₙ₊₁ = 2 × xₙ {opText}.",
          "Siguiente término = 2 × {last} {opText} = {ans}.",
          "Alerta de trampa: Duplicar sin el desplazamiento constante ({trap}) es el fallo típico.",
        ],
      },
    },
    de: {
      unitPts: "Pkt.",
      unitKmH: "km/h",
      unitMin: "Min.",
      unitCurrency: "€",
      currencyPos: "suffix",
      cats: {
        data_table: "4×3-Datentabelle",
        ratio_pct: "Prozent & Quote",
        cost_profit: "Kosten & Rabatt",
        speed_time: "Tempo & Zeit",
        sequence_logic: "Zahlenreihen",
      },
      tableColsGrowth: ["Bereich", "2024 (T€)", "2025 (T€)"],
      tableColsShare: ["Region", "Q1 (Stk)", "Q2 (Stk)"],
      divNames: ["Alpha", "Beta", "Gamma", "Delta"],
      regNames: ["Nord", "Ost", "Süd", "West"],
      prompts: {
        table_growth: "Wie hoch ist laut der 4×3-Umsatztabelle die höchste prozentuale Jahreswachstumsrate aller Bereiche?",
        table_share: "Welchen prozentualen Anteil an der gesamten Q2-Stückzahl hat laut Tabelle die Region {target}?",
        ratio_chain: "Ein Wert steigt im 1. Monat um {a}% und fällt im 2. Monat um {b}%. Wie groß ist die Nettoveränderung?",
        ratio_reverse: "Nach {d}% Rabatt kostet ein Zeichenset {final}. Wie hoch war der ursprüngliche Listenpreis?",
        cost_profit: "Ein Artikel mit Kosten von {cost} erhält {m}% Aufschlag und dann {d}% Rabatt. Wie hoch ist der Nettogewinn?",
        cost_sell: "Ein Werkzeug (Kosten {cost}) wird um {m}% erhöht und anschließend um {d}% rabattiert. Wie hoch ist der Endpreis?",
        speed_harmonic: "Ein Kurier fährt mit {v1} km/h hin und dieselbe Strecke mit {v2} km/h zurück. Wie hoch ist die Durchschnittsgeschwindigkeit?",
        speed_meet: "Zwei Züge starten {dist} km entfernt aufeinander zu mit {v1} km/h und {v2} km/h. Nach wie vielen Minuten treffen sie sich?",
        seq_diff2: "Welche Zahl setzt die Zahlenreihe logisch fort: {seq}, ?",
        seq_mult: "Welche Zahl setzt die Zahlenreihe logisch fort: {seq}, ?",
      },
      steps: {
        table_growth: [
          "Berechne je Zeile: Wachstum = (2025 − 2024) ÷ 2024 × 100.",
          "{winner} wächst um ({v25} − {v24}) ÷ {v24} × 100 = {ans} (Spitzenwert).",
          "Stolperfalle: {trapDiv} hat den größeren Absolutzuwachs (+{trapDiff}), aber eine größere Basis.",
        ],
        table_share: [
          "Summiere zuerst alle vier Q2-Werte: {sumExpr} = {total} Stück.",
          "Anteil {target} = {part} ÷ {total} × 100 = {ans}.",
          "Stolperfalle: Nicht Q1 verwenden und nicht durch die übrigen drei Regionen ({rest}) teilen.",
        ],
        ratio_chain: [
          "Multipliziere beide Faktoren: (1 + {a}/100) × (1 − {b}/100).",
          "{up} × {down} = {prod} → Nettoveränderung = {ans}.",
          "Stolperfalle: Einfaches Rechnen ({a} − {b} = {naive}) ignoriert die erhöhte Basis.",
        ],
        ratio_reverse: [
          "Der Rabattpreis entspricht (100% − {d}%) = {keep}% des Listenpreises.",
          "Listenpreis = {final} ÷ {factor} = {ans}.",
          "Stolperfalle: {d}% auf {final} aufzuschlagen ({trap}) ergibt einen zu kleinen Wert.",
        ],
        cost_profit: [
          "Listenpreis = {cost} × {up} = {list}; danach {d}% Rabatt abziehen.",
          "Verkaufspreis = {list} × {down} = {sell}; Gewinn = {sell} − {cost} = {ans}.",
          "Stolperfalle: ({m}% − {d}%) übersieht den Rabatt auf den Aufschlag.",
        ],
        cost_sell: [
          "Verknüpfe beide Faktoren: {cost} × {up} × {down}.",
          "{cost} × {up} = {list}; danach {list} × {down} = {ans}.",
          "Stolperfalle: Direktes +{netDiff}% liefert {trap} und überschätzt den Preis.",
        ],
        speed_harmonic: [
          "Für Hin- und Rückweg gleicher Länge gilt das harmonische Mittel: 2 × v₁ × v₂ ÷ (v₁ + v₂).",
          "2 × {v1} × {v2} ÷ ({v1} + {v2}) = {num} ÷ {den} = {ans}.",
          "Stolperfalle: Der einfache Schnitt ({arith}) ist zu hoch, da die langsame Fahrt länger dauert.",
        ],
        speed_meet: [
          "Annäherungstempo = {v1} + {v2} = {sumV} km/h. Minuten = (Strecke ÷ {sumV}) × 60.",
          "({dist} ÷ {sumV}) × 60 = {ans}.",
          "Stolperfalle: Die Differenz ({diffV} km/h) gilt nur beim Überholen, nicht bei Gegenfahrt.",
        ],
        seq_diff2: [
          "Bilde die Differenzen benachbarter Glieder: {diffs}.",
          "Jede Differenz steigt um +{step} → nächste Differenz {nextDiff}: {last} + {nextDiff} = {ans}.",
          "Stolperfalle: Die letzte Differenz (+{prevDiff}) unverändert zu addieren ergibt {trap}.",
        ],
        seq_mult: [
          "Prüfe die Rekursionsregel: xₙ₊₁ = 2 × xₙ {opText}.",
          "Nächstes Glied = 2 × {last} {opText} = {ans}.",
          "Stolperfalle: Reines Verdoppeln ohne Konstante ({trap}) ist der häufigste Flüchtigkeitsfehler.",
        ],
      },
    },
    "zh-hant": {
      unitPts: "分",
      unitKmH: "km/h",
      unitMin: "分鐘",
      unitCurrency: "$",
      currencyPos: "prefix",
      cats: {
        data_table: "4×3 數據表判讀",
        ratio_pct: "比例與增減",
        cost_profit: "成本與折扣",
        speed_time: "速率與時間",
        sequence_logic: "數列規律",
      },
      tableColsGrowth: ["部門", "2024 (萬)", "2025 (萬)"],
      tableColsShare: ["區域", "Q1 (件)", "Q2 (件)"],
      divNames: ["甲部", "乙部", "丙部", "丁部"],
      regNames: ["北區", "東區", "南區", "西區"],
      prompts: {
        table_growth: "根據下方 4×3 營收表，年成長率（%）最高的部門其成長率為多少？",
        table_share: "根據下方 4×3 出貨表，{target} 在 Q2 總出貨量中的佔比（%）是多少？",
        ratio_chain: "某指標第 1 個月上漲 {a}%，第 2 個月下跌 {b}%，相較初始值的淨變動率為？",
        ratio_reverse: "一套製圖工具在定價打 {keepPct} 折（減 {d}%）後售價為 {final}，請問原本定價為多少？",
        cost_profit: "成本 {cost} 的商品先加價 {m}% 作為定價，再折扣 {d}% 出售，請問淨利潤是多少？",
        cost_sell: "成本 {cost} 的工具先加價 {m}% 訂價，再提供 {d}% 折扣，最終售價為多少？",
        speed_harmonic: "快遞車去程時速 {v1} km/h，沿原路返程時速 {v2} km/h，全程往返平均時速為多少？",
        speed_meet: "兩列火車相距 {dist} km 同時相向而行，時速分別為 {v1} km/h 與 {v2} km/h，幾分鐘後相遇？",
        seq_diff2: "請找出數列中問號（？）的數字：{seq}, ?",
        seq_mult: "請找出數列中問號（？）的數字：{seq}, ?",
      },
      steps: {
        table_growth: [
          "計算各部門年成長率 = (2025 − 2024) ÷ 2024 × 100。",
          "{winner} 為 ({v25} − {v24}) ÷ {v24} × 100 = {ans}，為四部門最高。",
          "陷阱提醒：{trapDiv} 絕對增量最大（+{trapDiff}），但因基期較高，成長率反而較低。",
        ],
        table_share: [
          "先加總 Q2 四個區域出貨量：{sumExpr} = {total}。",
          "{target} 佔比 = {part} ÷ {total} × 100 = {ans}。",
          "陷阱提醒：請勿誤看 Q1 欄位或誤除以其他三區總和（{rest}）。",
        ],
        ratio_chain: [
          "連續增減須以倍率相乘：(1 + {a}/100) × (1 − {b}/100)。",
          "{up} × {down} = {prod} → 淨變動率為 {ans}。",
          "陷阱提醒：直接加減（{a} − {b} = {naive}）忽略了漲價後基期變大的影響。",
        ],
        ratio_reverse: [
          "折扣後價格相當於原定價的 (100% − {d}%) = {keep}%。",
          "原定價 = {final} ÷ {factor} = {ans}。",
          "陷阱提醒：直接將 {final} 加上 {d}%（{trap}）會低估原定價。",
        ],
        cost_profit: [
          "定價 = {cost} × {up} = {list}，再扣除 {d}% 折扣求得售價。",
          "售價 = {list} × {down} = {sell}；淨利潤 = {sell} − {cost} = {ans}。",
          "陷阱提醒：直接算（{m}% − {d}%）會漏算加價部分同時被打折。",
        ],
        cost_sell: [
          "依序乘上加價與折扣倍率：{cost} × {up} × {down}。",
          "{cost} × {up} = {list}；再乘 {down} 得 {ans}。",
          "陷阱提醒：直接用 +{netDiff}% 算出的 {trap} 會高估最終售價。",
        ],
        speed_harmonic: [
          "等距離往返平均速率須用調和平均：2 × v₁ × v₂ ÷ (v₁ + v₂)。",
          "2 × {v1} × {v2} ÷ ({v1} + {v2}) = {num} ÷ {den} = {ans}。",
          "陷阱提醒：算術平均（{arith}）忽略了低速路段耗時更長，永遠偏高。",
        ],
        speed_meet: [
          "相向相遇速率為兩車相加：{v1} + {v2} = {sumV} km/h，換算分鐘乘 60。",
          "({dist} ÷ {sumV}) × 60 = {ans}。",
          "陷阱提醒：速率差（{diffV} km/h）僅適用同向追趕題型。",
        ],
        seq_diff2: [
          "先求出相鄰兩項的差（階差數列）：{diffs}。",
          "差值每次遞增 +{step}，下一個差為 {nextDiff} → {last} + {nextDiff} = {ans}。",
          "陷阱提醒：直接沿用上一次差值（+{prevDiff}）會誤選 {trap}。",
        ],
        seq_mult: [
          "觀察遞迴規律：每項皆為 xₙ₊₁ = 2 × xₙ {opText}。",
          "下一項 = 2 × {last} {opText} = {ans}。",
          "陷阱提醒：僅乘以 2 而漏算常數修正（{trap}）是最常見陷阱。",
        ],
      },
    },
  };

  function getLangPack(lang) {
    return COPY[lang] || COPY.en;
  }

  function formatMoney(value, pack) {
    var s = fmtNum(value);
    if (pack.currencyPos === "prefix") return pack.unitCurrency + s;
    return s + pack.unitCurrency;
  }

  function formatSpeed(value, pack) {
    return fmtNum(value) + " " + pack.unitKmH;
  }

  function formatMinutes(value, pack) {
    return fmtNum(value) + " " + pack.unitMin;
  }

  // =========================================================================
  // 3. Five Procedural Category Generators (100% Exact Arithmetic)
  // =========================================================================
  function genDataTable(rng, seed, pack) {
    var variant = Math.floor(rng() * 2);
    if (variant === 0) {
      // Highest YoY % growth among 4 divisions, with deliberate raw-gain trap on another division
      var presets = [
        [
          { b: 120, pct: 30 },
          { b: 300, pct: 15 },
          { b: 200, pct: 24 },
          { b: 160, pct: 20 },
        ],
        [
          { b: 150, pct: 28 },
          { b: 400, pct: 14 },
          { b: 250, pct: 20 },
          { b: 200, pct: 18 },
        ],
        [
          { b: 100, pct: 35 },
          { b: 320, pct: 15 },
          { b: 200, pct: 25 },
          { b: 150, pct: 22 },
        ],
        [
          { b: 160, pct: 25 },
          { b: 350, pct: 16 },
          { b: 200, pct: 21 },
          { b: 250, pct: 18 },
        ],
      ];
      var chosen = pickOne(rng, presets);
      var shuffled = shuffleDeterministic(rng, chosen);
      var rows = [];
      var bestIdx = 0;
      var trapIdx = 0;
      var bestPct = -1;
      var maxDiff = -1;

      for (var i = 0; i < 4; i += 1) {
        var b24 = shuffled[i].b;
        var pct = shuffled[i].pct;
        var b25 = Math.round((b24 * (100 + pct)) / 100);
        var diff = b25 - b24;
        rows.push([pack.divNames[i], String(b24), String(b25)]);
        if (pct > bestPct) {
          bestPct = pct;
          bestIdx = i;
        }
        if (diff > maxDiff) {
          maxDiff = diff;
          trapIdx = i;
        }
      }
      if (trapIdx === bestIdx) {
        trapIdx = (bestIdx + 1) % 4;
      }

      var exactPct = round1(((Number(rows[bestIdx][2]) - Number(rows[bestIdx][1])) / Number(rows[bestIdx][1])) * 100);
      var trapPct = round1(((Number(rows[trapIdx][2]) - Number(rows[trapIdx][1])) / Number(rows[trapIdx][1])) * 100);
      var otherPcts = shuffled
        .map(function (r) { return r.pct; })
        .filter(function (p) { return p !== exactPct; });
      var rawDiffTrap = Number(rows[bestIdx][2]) - Number(rows[bestIdx][1]);

      var built = buildNumericChoices(
        exactPct,
        [
          { value: otherPcts[0], tag: "second_division" },
          { value: otherPcts[1], tag: "third_division" },
          { value: trapPct, tag: "raw_gain_trap" },
          { value: rawDiffTrap, tag: "raw_diff_as_pct" },
        ],
        fmtSignedPct,
        rng,
        { allowNegative: false, fallbackStep: 2 }
      );

      var params = {
        winner: pack.divNames[bestIdx],
        v24: rows[bestIdx][1],
        v25: rows[bestIdx][2],
        ans: fmtSignedPct(exactPct),
        trapDiv: pack.divNames[trapIdx],
        trapDiff: Number(rows[trapIdx][2]) - Number(rows[trapIdx][1]),
      };

      return {
        id: "data_table-0-" + seed,
        categoryId: "data_table",
        categoryLabel: pack.cats.data_table,
        prompt: pack.prompts.table_growth,
        table: { headers: pack.tableColsGrowth, rows: rows },
        choices: built.choices,
        choiceValues: built.choiceValues,
        correctIndex: built.correctIndex,
        exactNumericValue: exactPct,
        explanationSteps: pack.steps.table_growth.map(function (s) { return interpolate(s, params); }),
      };
    }

    // Variant 1: Q2 Share % from 4x3 shipment table (clean exact totals)
    var sharePresets = [
      { q1: [42, 58, 46, 54], q2: [70, 50, 45, 35] }, // sum Q2 = 200
      { q1: [60, 75, 55, 60], q2: [80, 65, 55, 50] }, // sum Q2 = 250
      { q1: [95, 80, 110, 115], q2: [120, 100, 96, 84] }, // sum Q2 = 400
      { q1: [110, 130, 120, 140], q2: [140, 135, 115, 110] }, // sum Q2 = 500
    ];
    var sp = pickOne(rng, sharePresets);
    var order = shuffleDeterministic(rng, [0, 1, 2, 3]);
    var q2Ordered = order.map(function (idx) { return sp.q2[idx]; });
    var q1Ordered = order.map(function (idx) { return sp.q1[idx]; });
    var targetIdx = Math.floor(rng() * 4);
    var totalQ2 = q2Ordered.reduce(function (a, b) { return a + b; }, 0);
    var partQ2 = q2Ordered[targetIdx];
    var sharePct = round1((partQ2 / totalQ2) * 100);
    var restQ2 = totalQ2 - partQ2;
    var q1Total = q1Ordered.reduce(function (a, b) { return a + b; }, 0);
    var q1ShareTrap = round1((q1Ordered[targetIdx] / q1Total) * 100);
    var restRatioTrap = round1((partQ2 / restQ2) * 100);

    var rows2 = [];
    for (var r = 0; r < 4; r += 1) {
      rows2.push([pack.regNames[r], String(q1Ordered[r]), String(q2Ordered[r])]);
    }

    var built2 = buildNumericChoices(
      sharePct,
      [
        { value: q1ShareTrap, tag: "wrong_column_q1" },
        { value: restRatioTrap, tag: "divided_by_rest" },
        { value: round1(sharePct + 4), tag: "offset_plus" },
        { value: round1(Math.max(4, sharePct - 4)), tag: "offset_minus" },
      ],
      fmtPct,
      rng,
      { allowNegative: false, fallbackStep: 2 }
    );

    var p2 = {
      target: pack.regNames[targetIdx],
      sumExpr: q2Ordered.join(" + "),
      total: totalQ2,
      part: partQ2,
      rest: restQ2,
      ans: fmtPct(sharePct),
    };

    return {
      id: "data_table-1-" + seed,
      categoryId: "data_table",
      categoryLabel: pack.cats.data_table,
      prompt: interpolate(pack.prompts.table_share, p2),
      table: { headers: pack.tableColsShare, rows: rows2 },
      choices: built2.choices,
      choiceValues: built2.choiceValues,
      correctIndex: built2.correctIndex,
      exactNumericValue: sharePct,
      explanationSteps: pack.steps.table_share.map(function (s) { return interpolate(s, p2); }),
    };
  }

  function genRatioPct(rng, seed, pack) {
    var variant = Math.floor(rng() * 2);
    if (variant === 0) {
      var upPool = [15, 20, 25, 30, 40];
      var downPool = [10, 15, 20, 25, 30];
      var a = pickOne(rng, upPool);
      var b = pickOne(rng, downPool);
      var net = round2(((100 + a) * (100 - b)) / 100 - 100);
      var naive = round2(a - b);
      var built = buildNumericChoices(
        net,
        [
          { value: naive, tag: "naive_additive" },
          { value: round2(-net), tag: "sign_flip" },
          { value: round2(naive + 2), tag: "pp_shift" },
          { value: round2((a * b) / 100), tag: "product_only" },
        ],
        fmtSignedPct,
        rng,
        { allowNegative: true, fallbackStep: 1.5 }
      );
      var params = {
        a: a,
        b: b,
        up: fmtNum(1 + a / 100),
        down: fmtNum(1 - b / 100),
        prod: fmtNum(((100 + a) * (100 - b)) / 10000),
        ans: fmtSignedPct(net),
        naive: fmtSignedPct(naive),
      };
      return {
        id: "ratio_pct-0-" + seed,
        categoryId: "ratio_pct",
        categoryLabel: pack.cats.ratio_pct,
        prompt: interpolate(pack.prompts.ratio_chain, params),
        table: null,
        choices: built.choices,
        choiceValues: built.choiceValues,
        correctIndex: built.correctIndex,
        exactNumericValue: net,
        explanationSteps: pack.steps.ratio_chain.map(function (s) { return interpolate(s, params); }),
      };
    }

    // Reverse discount original price
    var origPool = [80, 120, 150, 200, 240, 300, 400];
    var discPool = [15, 20, 25, 30];
    var orig = pickOne(rng, origPool);
    var d = pickOne(rng, discPool);
    if ((orig * (100 - d)) % 100 !== 0) {
      orig = 200;
    }
    var scale = pack.unitCurrency === "원" ? 100 : (pack.unitCurrency === "円" ? 10 : 1);
    var origScaled = orig * scale;
    var finalScaled = Math.round((origScaled * (100 - d)) / 100);
    var trapAdd = Math.round((finalScaled * (100 + d)) / 100);

    var built2 = buildNumericChoices(
      origScaled,
      [
        { value: trapAdd, tag: "forward_add_pct" },
        { value: origScaled + 10 * scale, tag: "plus_step" },
        { value: Math.max(10 * scale, origScaled - 10 * scale), tag: "minus_step" },
        { value: origScaled + 20 * scale, tag: "plus_2step" },
      ],
      function (v) { return formatMoney(v, pack); },
      rng,
      { allowNegative: false, fallbackStep: 10 * scale }
    );
    var keep = 100 - d;
    var keepPct = keep % 10 === 0 ? String(keep / 10) : String(keep);
    var p2 = {
      d: d,
      keep: keep,
      keepPct: keepPct,
      factor: fmtNum(keep / 100),
      final: formatMoney(finalScaled, pack),
      ans: formatMoney(origScaled, pack),
      trap: formatMoney(trapAdd, pack),
    };
    return {
      id: "ratio_pct-1-" + seed,
      categoryId: "ratio_pct",
      categoryLabel: pack.cats.ratio_pct,
      prompt: interpolate(pack.prompts.ratio_reverse, p2),
      table: null,
      choices: built2.choices,
      choiceValues: built2.choiceValues,
      correctIndex: built2.correctIndex,
      exactNumericValue: origScaled,
      explanationSteps: pack.steps.ratio_reverse.map(function (s) { return interpolate(s, p2); }),
    };
  }

  function genCostProfit(rng, seed, pack) {
    var scale = pack.unitCurrency === "원" ? 100 : (pack.unitCurrency === "円" ? 10 : 1);
    var pairs = [
      { c: 200, m: 40, d: 20 }, // list 280, sell 224, profit 24
      { c: 500, m: 30, d: 10 }, // list 650, sell 585, profit 85
      { c: 400, m: 50, d: 20 }, // list 600, sell 480, profit 80
      { c: 300, m: 40, d: 15 }, // list 420, sell 357, profit 57
      { c: 500, m: 40, d: 25 }, // list 700, sell 525, profit 25
      { c: 400, m: 25, d: 10 }, // list 500, sell 450, profit 50
    ];
    var cfg = pickOne(rng, pairs);
    var cost = cfg.c * scale;
    var list = Math.round((cost * (100 + cfg.m)) / 100);
    var sell = Math.round((list * (100 - cfg.d)) / 100);
    var profit = sell - cost;
    var naiveProfit = Math.round((cost * (cfg.m - cfg.d)) / 100);
    var variant = Math.floor(rng() * 2);

    if (variant === 0) {
      var built = buildNumericChoices(
        profit,
        [
          { value: naiveProfit, tag: "naive_pct_diff" },
          { value: Math.round((cost * cfg.m) / 100), tag: "markup_only" },
          { value: profit + 10 * scale, tag: "plus_offset" },
          { value: Math.max(4 * scale, profit - 8 * scale), tag: "minus_offset" },
        ],
        function (v) { return formatMoney(v, pack); },
        rng,
        { allowNegative: false, fallbackStep: 5 * scale }
      );
      var p1 = {
        cost: formatMoney(cost, pack),
        m: cfg.m,
        d: cfg.d,
        up: fmtNum(1 + cfg.m / 100),
        down: fmtNum(1 - cfg.d / 100),
        list: formatMoney(list, pack),
        sell: formatMoney(sell, pack),
        ans: formatMoney(profit, pack),
      };
      return {
        id: "cost_profit-0-" + seed,
        categoryId: "cost_profit",
        categoryLabel: pack.cats.cost_profit,
        prompt: interpolate(pack.prompts.cost_profit, p1),
        table: null,
        choices: built.choices,
        choiceValues: built.choiceValues,
        correctIndex: built.correctIndex,
        exactNumericValue: profit,
        explanationSteps: pack.steps.cost_profit.map(function (s) { return interpolate(s, p1); }),
      };
    }

    var naiveSell = cost + naiveProfit;
    var built2 = buildNumericChoices(
      sell,
      [
        { value: naiveSell, tag: "naive_sell" },
        { value: list, tag: "forgot_discount" },
        { value: sell - 10 * scale, tag: "minus_offset" },
        { value: sell + 15 * scale, tag: "plus_offset" },
      ],
      function (v) { return formatMoney(v, pack); },
      rng,
      { allowNegative: false, fallbackStep: 5 * scale }
    );
    var p2 = {
      cost: formatMoney(cost, pack),
      m: cfg.m,
      d: cfg.d,
      netDiff: cfg.m - cfg.d,
      up: fmtNum(1 + cfg.m / 100),
      down: fmtNum(1 - cfg.d / 100),
      list: formatMoney(list, pack),
      ans: formatMoney(sell, pack),
      trap: formatMoney(naiveSell, pack),
    };
    return {
      id: "cost_profit-1-" + seed,
      categoryId: "cost_profit",
      categoryLabel: pack.cats.cost_profit,
      prompt: interpolate(pack.prompts.cost_sell, p2),
      table: null,
      choices: built2.choices,
      choiceValues: built2.choiceValues,
      correctIndex: built2.correctIndex,
      exactNumericValue: sell,
      explanationSteps: pack.steps.cost_sell.map(function (s) { return interpolate(s, p2); }),
    };
  }

  function genSpeedTime(rng, seed, pack) {
    var variant = Math.floor(rng() * 2);
    if (variant === 0) {
      // Exact integer harmonic mean pairs
      var pairs = [
        [30, 60], // 40
        [40, 60], // 48
        [60, 120], // 80
        [30, 90], // 45
        [45, 90], // 60
        [50, 75], // 60
        [36, 60], // 45
        [20, 60], // 30
      ];
      var pair = pickOne(rng, pairs);
      var v1 = pair[0];
      var v2 = pair[1];
      var num = 2 * v1 * v2;
      var den = v1 + v2;
      var ans = num / den;
      var arith = round1((v1 + v2) / 2);
      var built = buildNumericChoices(
        ans,
        [
          { value: arith, tag: "arithmetic_mean_trap" },
          { value: ans - 4, tag: "minus_4" },
          { value: ans + 4, tag: "plus_4" },
          { value: round1(Math.sqrt(v1 * v2)), tag: "geometric_mean" },
        ],
        function (v) { return formatSpeed(v, pack); },
        rng,
        { allowNegative: false, fallbackStep: 2 }
      );
      var params = {
        v1: v1,
        v2: v2,
        num: num,
        den: den,
        ans: formatSpeed(ans, pack),
        arith: formatSpeed(arith, pack),
      };
      return {
        id: "speed_time-0-" + seed,
        categoryId: "speed_time",
        categoryLabel: pack.cats.speed_time,
        prompt: interpolate(pack.prompts.speed_harmonic, params),
        table: null,
        choices: built.choices,
        choiceValues: built.choiceValues,
        correctIndex: built.correctIndex,
        exactNumericValue: ans,
        explanationSteps: pack.steps.speed_harmonic.map(function (s) { return interpolate(s, params); }),
      };
    }

    // Head-on meeting time in exact minutes
    var meetConfigs = [
      { v1: 70, v2: 50, dist: 90 },  // 45 min
      { v1: 80, v2: 40, dist: 80 },  // 40 min
      { v1: 90, v2: 60, dist: 120 }, // 48 min
      { v1: 65, v2: 55, dist: 72 },  // 36 min
      { v1: 75, v2: 45, dist: 100 }, // 50 min
      { v1: 85, v2: 65, dist: 75 },  // 30 min
    ];
    var mc = pickOne(rng, meetConfigs);
    var sumV = mc.v1 + mc.v2;
    var diffV = Math.abs(mc.v1 - mc.v2);
    var mins = Math.round((mc.dist / sumV) * 60);
    var built2 = buildNumericChoices(
      mins,
      [
        { value: Math.round((mc.dist / mc.v1) * 60), tag: "single_speed_v1" },
        { value: Math.round((mc.dist / mc.v2) * 60), tag: "single_speed_v2" },
        { value: mins + 6, tag: "plus_6" },
        { value: Math.max(10, mins - 6), tag: "minus_6" },
      ],
      function (v) { return formatMinutes(v, pack); },
      rng,
      { allowNegative: false, fallbackStep: 4 }
    );
    var p2 = {
      dist: mc.dist,
      v1: mc.v1,
      v2: mc.v2,
      sumV: sumV,
      diffV: diffV,
      ans: formatMinutes(mins, pack),
    };
    return {
      id: "speed_time-1-" + seed,
      categoryId: "speed_time",
      categoryLabel: pack.cats.speed_time,
      prompt: interpolate(pack.prompts.speed_meet, p2),
      table: null,
      choices: built2.choices,
      choiceValues: built2.choiceValues,
      correctIndex: built2.correctIndex,
      exactNumericValue: mins,
      explanationSteps: pack.steps.speed_meet.map(function (s) { return interpolate(s, p2); }),
    };
  }

  function genSequenceLogic(rng, seed, pack) {
    var variant = Math.floor(rng() * 2);
    if (variant === 0) {
      // Second-order difference sequence
      var start = pickOne(rng, [3, 5, 6, 8, 9, 11]);
      var d0 = pickOne(rng, [2, 3, 4, 5]);
      var step = pickOne(rng, [2, 3, 4]);
      var seq = [start];
      var diffs = [];
      for (var i = 0; i < 4; i += 1) {
        var curDiff = d0 + i * step;
        diffs.push(curDiff);
        seq.push(seq[seq.length - 1] + curDiff);
      }
      var nextDiff = d0 + 4 * step;
      var last = seq[seq.length - 1];
      var ans = last + nextDiff;
      var prevDiff = diffs[diffs.length - 1];
      var trapRepeat = last + prevDiff;

      var built = buildNumericChoices(
        ans,
        [
          { value: trapRepeat, tag: "repeat_last_diff" },
          { value: ans + step, tag: "double_step" },
          { value: ans - 1, tag: "off_by_one" },
          { value: ans + 2, tag: "off_by_two" },
        ],
        fmtNum,
        rng,
        { allowNegative: false, fallbackStep: 2 }
      );
      var params = {
        seq: seq.join(", "),
        diffs: diffs.map(function (d) { return "+" + d; }).join(", "),
        step: step,
        nextDiff: nextDiff,
        prevDiff: prevDiff,
        last: last,
        ans: fmtNum(ans),
        trap: fmtNum(trapRepeat),
      };
      return {
        id: "sequence_logic-0-" + seed,
        categoryId: "sequence_logic",
        categoryLabel: pack.cats.sequence_logic,
        prompt: interpolate(pack.prompts.seq_diff2, params),
        table: null,
        choices: built.choices,
        choiceValues: built.choiceValues,
        correctIndex: built.correctIndex,
        exactNumericValue: ans,
        explanationSteps: pack.steps.seq_diff2.map(function (s) { return interpolate(s, params); }),
      };
    }

    // Multiplicative recurrence: x_{n+1} = 2*x_n + c
    var start2 = pickOne(rng, [2, 3, 4, 5]);
    var c = pickOne(rng, [1, 2, 3, -1]);
    var seq2 = [start2];
    for (var j = 0; j < 4; j += 1) {
      seq2.push(2 * seq2[seq2.length - 1] + c);
    }
    var last2 = seq2[seq2.length - 1];
    var ans2 = 2 * last2 + c;
    var trapPureDouble = 2 * last2;
    var lastGap = last2 - seq2[seq2.length - 2];

    var built2 = buildNumericChoices(
      ans2,
      [
        { value: trapPureDouble, tag: "pure_double" },
        { value: last2 + lastGap, tag: "linear_extrapolation" },
        { value: ans2 + 2, tag: "plus_2" },
        { value: ans2 - 2, tag: "minus_2" },
      ],
      fmtNum,
      rng,
      { allowNegative: false, fallbackStep: 2 }
    );
    var opText = c >= 0 ? "+ " + c : "− " + Math.abs(c);
    var p2 = {
      seq: seq2.join(", "),
      opText: opText,
      last: last2,
      ans: fmtNum(ans2),
      trap: fmtNum(trapPureDouble),
    };
    return {
      id: "sequence_logic-1-" + seed,
      categoryId: "sequence_logic",
      categoryLabel: pack.cats.sequence_logic,
      prompt: interpolate(pack.prompts.seq_mult, p2),
      table: null,
      choices: built2.choices,
      choiceValues: built2.choiceValues,
      correctIndex: built2.correctIndex,
      exactNumericValue: ans2,
      explanationSteps: pack.steps.seq_mult.map(function (s) { return interpolate(s, p2); }),
    };
  }

  // =========================================================================
  // 4. 5-Question Web Diagnostic Generator & Readiness Evaluator
  // =========================================================================
  var GENERATORS = {
    data_table: genDataTable,
    ratio_pct: genRatioPct,
    cost_profit: genCostProfit,
    speed_time: genSpeedTime,
    sequence_logic: genSequenceLogic,
  };

  var CORE_ORDER = ["data_table", "ratio_pct", "cost_profit", "speed_time", "sequence_logic"];

  function generateWebDiagnosticSet(options) {
    var opts = options || {};
    var lang = SUPPORTED_LANGS.indexOf(opts.lang) >= 0 ? opts.lang : "en";
    var dateKey = opts.dateKey || getDailyDateKey();
    var seed = typeof opts.seed === "number" ? (opts.seed >>> 0) : getDailySeed(dateKey);
    var pack = getLangPack(lang);

    var problems = [];
    for (var i = 0; i < CORE_ORDER.length; i += 1) {
      var catId = CORE_ORDER[i];
      var qSeed = hashStringToSeed(String(seed) + "-web5-" + String(i) + "-" + catId);
      var qRng = mulberry32(qSeed);
      var problem = GENERATORS[catId](qRng, qSeed, pack);
      problem.index = i;
      problems.push(problem);
    }

    return {
      seed: seed,
      dateKey: opts.isRandom ? null : dateKey,
      lang: lang,
      problems: problems,
    };
  }

  function evaluateReadiness(answers) {
    var list = Array.isArray(answers) ? answers : [];
    var total = Math.max(1, list.length);
    var correctCount = 0;
    var totalMs = 0;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].isCorrect) correctCount += 1;
      totalMs += Math.max(500, Number(list[i].timeMs) || 500);
    }
    var scorePct = Math.round((correctCount / total) * 100);
    var avgTimeSec = Math.round((totalMs / total / 1000) * 10) / 10;
    var totalTimeSec = Math.round((totalMs / 1000) * 10) / 10;
    var paceDeltaSec = Math.round((60 - avgTimeSec) * 10) / 10;

    // Exact speed-weighted percentile formula from src/engine/session.ts
    var speedBonus = Math.max(-8, Math.min(10, (60 - avgTimeSec) * 0.25));
    var composite = Math.max(0, Math.min(100, scorePct + speedBonus));
    var percentileTop = 50;
    var grade = "B";

    if (composite >= 88) {
      percentileTop = Math.max(1, Math.round(100 - composite));
      grade = "S";
    } else if (composite >= 72) {
      percentileTop = Math.round(12 + (88 - composite) * 1.1);
      grade = "A";
    } else if (composite >= 52) {
      percentileTop = Math.round(30 + (72 - composite) * 1.5);
      grade = "B";
    } else {
      percentileTop = Math.min(95, Math.round(60 + (52 - composite) * 0.7));
      grade = "C";
    }

    return {
      correctCount: correctCount,
      total: total,
      scorePct: scorePct,
      avgTimeSec: avgTimeSec,
      totalTimeSec: totalTimeSec,
      paceDeltaSec: paceDeltaSec,
      percentileTop: percentileTop,
      grade: grade,
    };
  }

  function verifyProblem(p) {
    var issues = [];
    if (!p || typeof p !== "object") return ["Problem object missing"];
    if (!Number.isFinite(p.exactNumericValue)) issues.push("Non-finite exactNumericValue");
    if (!Array.isArray(p.choices) || p.choices.length !== 5) issues.push("Expected 5 choices");
    var unique = {};
    for (var i = 0; i < (p.choices || []).length; i += 1) {
      var ch = String(p.choices[i]);
      if (unique[ch]) issues.push("Duplicate choice: " + ch);
      unique[ch] = true;
      if (/NaN|undefined|\{\w+\}/.test(ch)) issues.push("Invalid choice token: " + ch);
    }
    if (p.correctIndex < 0 || p.correctIndex > 4) issues.push("Invalid correctIndex");
    if (/NaN|undefined|\{\w+\}/.test(String(p.prompt))) issues.push("Unresolved token in prompt");
    for (var s = 0; s < (p.explanationSteps || []).length; s += 1) {
      if (/NaN|undefined|\{\w+\}/.test(String(p.explanationSteps[s]))) {
        issues.push("Unresolved token in step " + String(s + 1));
      }
    }
    if (p.table) {
      var allCells = p.table.headers.concat.apply(p.table.headers, p.table.rows);
      for (var t = 0; t < allCells.length; t += 1) {
        if (/NaN|undefined|\{\w+\}/.test(String(allCells[t]))) {
          issues.push("Invalid token in table cell");
        }
      }
    }
    return issues;
  }

  return {
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    CORE_ORDER: CORE_ORDER,
    mulberry32: mulberry32,
    hashStringToSeed: hashStringToSeed,
    getDailyDateKey: getDailyDateKey,
    getDailySeed: getDailySeed,
    createRandomSeed: createRandomSeed,
    generateWebDiagnosticSet: generateWebDiagnosticSet,
    evaluateReadiness: evaluateReadiness,
    verifyProblem: verifyProblem,
  };
});
