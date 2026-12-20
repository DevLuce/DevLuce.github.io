/* LoadRack Interactive IWF 7-Color Barbell Plate Rack, Warm-Up Ramp & Epley 1RM Calculator
 * Pure vanilla JS · Strict DOM/SVG element creation (zero HTML string injection) · EN / KO bilingual
 */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const PLATES = {
    kg: [
      { w: 25, name: "Red", fill: "#D92638", bevel: "#991522", text: "#FFFFFF", h: 120, thick: 18 },
      { w: 20, name: "Blue", fill: "#1D63DC", bevel: "#124196", text: "#FFFFFF", h: 120, thick: 16 },
      { w: 15, name: "Yellow", fill: "#EAB308", bevel: "#A16207", text: "#181404", h: 112, thick: 15 },
      { w: 10, name: "Green", fill: "#15803D", bevel: "#0F5328", text: "#FFFFFF", h: 102, thick: 14 },
      { w: 5, name: "Chalk", fill: "#ECEEF2", bevel: "#B8BEC9", text: "#121214", h: 86, thick: 12 },
      { w: 2.5, name: "Black", fill: "#2E2E36", bevel: "#18181D", text: "#F5F5F7", h: 72, thick: 11 },
      { w: 1.25, name: "Silver", fill: "#9CA3AF", bevel: "#6B7280", text: "#121214", h: 60, thick: 10 },
    ],
    lb: [
      { w: 55, name: "Red", fill: "#D92638", bevel: "#991522", text: "#FFFFFF", h: 120, thick: 18 },
      { w: 45, name: "Blue", fill: "#1D63DC", bevel: "#124196", text: "#FFFFFF", h: 120, thick: 16 },
      { w: 35, name: "Yellow", fill: "#EAB308", bevel: "#A16207", text: "#181404", h: 112, thick: 15 },
      { w: 25, name: "Green", fill: "#15803D", bevel: "#0F5328", text: "#FFFFFF", h: 102, thick: 14 },
      { w: 10, name: "Chalk", fill: "#ECEEF2", bevel: "#B8BEC9", text: "#121214", h: 86, thick: 12 },
      { w: 5, name: "Black", fill: "#2E2E36", bevel: "#18181D", text: "#F5F5F7", h: 72, thick: 11 },
      { w: 2.5, name: "Silver", fill: "#9CA3AF", bevel: "#6B7280", text: "#121214", h: 60, thick: 10 },
    ],
  };

  const BARS = {
    kg: [20, 15, 10],
    lb: [45, 35, 25],
  };

  const PRESETS = {
    kg: [60, 100, 140, 180],
    lb: [135, 225, 315, 405],
  };

  const STEPS = {
    kg: { minor: 2.5, major: 5 },
    lb: { minor: 5, major: 10 },
  };

  const COPY = {
    en: {
      barOnly: "Empty bar only — tap any plate below or enter a target weight",
      barOnlyShort: "Empty bar",
      perSide: "Per side:",
      totalLoad: "Loaded:",
      snapMsg: (req, near, u) => `Cannot match ${req} ${u} exactly with smallest plate — nearest load is ${near} ${u}.`,
      snapBtn: (near, u) => `Snap to ${near} ${u}`,
      loadBtn: "Load",
      loadedBtn: "On Bar",
      barLabel: (b, u) => `${b}${u} BAR`,
      stageBar: "BAR",
      stageWork: "WORK",
      repsUnit: (r) => `${r} reps`,
      repBtn: (r) => `${r}R`,
      workingLabel: "Working Set Target",
      dbLabel: (on) => (on ? "Dumbbell ×2 ON" : "Dumbbell ×2 OFF"),
      rampEmpty: "Set a target load above the empty bar to generate a 3–4 step warm-up ramp.",
    },
    ko: {
      barOnly: "빈 바벨 상태 — 아래 원판을 탭하거나 목표 중량을 입력하세요",
      barOnlyShort: "빈 봉",
      perSide: "편측 원판:",
      totalLoad: "적재 합계:",
      snapMsg: (req, near, u) => `최소 원판으로 ${req}${u}을(를) 정확히 맞출 수 없습니다 — 가장 가까운 중량은 ${near}${u}입니다.`,
      snapBtn: (near, u) => `${near}${u} 보정`,
      loadBtn: "적용",
      loadedBtn: "적재됨",
      barLabel: (b, u) => `${b}${u} 바벨`,
      stageBar: "빈 봉",
      stageWork: "본세트",
      repsUnit: (r) => `${r}회`,
      repBtn: (r) => `${r}회`,
      workingLabel: "목표 본세트 중량",
      dbLabel: (on) => (on ? "덤벨 ×2 켜짐" : "덤벨 ×2 꺼짐"),
      rampEmpty: "빈 바벨보다 높은 목표 중량을 입력하면 3~4단계 워밍업 램프가 자동 산출됩니다.",
    },
    ja: {
      barOnly: "バーのみ — 下のプレートをタップするか目標重量を入力してください",
      barOnlyShort: "バーのみ",
      perSide: "片側プレート:",
      totalLoad: "合計重量:",
      snapMsg: (req, near, u) => `最小プレートでは ${req}${u} を正確に組めません — 最も近い重量は ${near}${u} です。`,
      snapBtn: (near, u) => `${near}${u} に合わせる`,
      loadBtn: "適用",
      loadedBtn: "積載中",
      barLabel: (b, u) => `${b}${u} バー`,
      stageBar: "バー",
      stageWork: "本番",
      repsUnit: (r) => `${r}回`,
      repBtn: (r) => `${r}回`,
      workingLabel: "本番セット目標",
      dbLabel: (on) => (on ? "ダンベル ×2 ON" : "ダンベル ×2 OFF"),
      rampEmpty: "バー単体より重い目標重量を設定すると3〜4段階のウォームアップが自動算出されます。",
    },
    es: {
      barOnly: "Solo barra vacía — toca un disco abajo o escribe un peso objetivo",
      barOnlyShort: "Barra sola",
      perSide: "Por lado:",
      totalLoad: "Cargado:",
      snapMsg: (req, near, u) => `No es posible cuadrar exactamente ${req} ${u} con el disco mínimo — lo más cercano es ${near} ${u}.`,
      snapBtn: (near, u) => `Ajustar a ${near} ${u}`,
      loadBtn: "Cargar",
      loadedBtn: "En barra",
      barLabel: (b, u) => `BARRA ${b}${u}`,
      stageBar: "BARRA",
      stageWork: "SERIE",
      repsUnit: (r) => `${r} reps`,
      repBtn: (r) => `${r}R`,
      workingLabel: "Objetivo serie efectiva",
      dbLabel: (on) => (on ? "Mancuernas ×2 SÍ" : "Mancuernas ×2 NO"),
      rampEmpty: "Define un peso mayor que la barra vacía para generar una rampa de calentamiento de 3–4 pasos.",
    },
    de: {
      barOnly: "Leere Stange — tippe unten eine Scheibe an oder gib dein Zielgewicht ein",
      barOnlyShort: "Nur Stange",
      perSide: "Je Seite:",
      totalLoad: "Geladen:",
      snapMsg: (req, near, u) => `${req} ${u} lässt sich mit der kleinsten Scheibe nicht exakt laden — nächster Wert ist ${near} ${u}.`,
      snapBtn: (near, u) => `Auf ${near} ${u} runden`,
      loadBtn: "Laden",
      loadedBtn: "Auf Stange",
      barLabel: (b, u) => `${b}${u} STANGE`,
      stageBar: "STANGE",
      stageWork: "ARBEIT",
      repsUnit: (r) => `${r} Wdh.`,
      repBtn: (r) => `${r}W`,
      workingLabel: "Arbeitssatz-Ziel",
      dbLabel: (on) => (on ? "Kurzhantel ×2 AN" : "Kurzhantel ×2 AUS"),
      rampEmpty: "Wähle ein Zielgewicht über der leeren Stange für eine 3–4-stufige Aufwärmrampe.",
    },
    "zh-hant": {
      barOnly: "空槓狀態 — 點擊下方槓片或輸入目標重量",
      barOnlyShort: "空槓",
      perSide: "單邊槓片：",
      totalLoad: "已裝總重：",
      snapMsg: (req, near, u) => `最小槓片無法精準湊出 ${req} ${u} — 最接近的可裝重量為 ${near} ${u}。`,
      snapBtn: (near, u) => `對齊至 ${near} ${u}`,
      loadBtn: "套用",
      loadedBtn: "已裝上",
      barLabel: (b, u) => `${b}${u} 槓鈴`,
      stageBar: "空槓",
      stageWork: "正式組",
      repsUnit: (r) => `${r} 下`,
      repBtn: (r) => `${r}下`,
      workingLabel: "正式組目標重量",
      dbLabel: (on) => (on ? "啞鈴 ×2 開啟" : "啞鈴 ×2 關閉"),
      rampEmpty: "請設定高於空槓的目標重量，以自動計算 3–4 階段暖身組斜坡。",
    },
  };

  function resolveLang(raw) {
    const l = String(raw || "en").toLowerCase();
    if (l.indexOf("ko") === 0) return "ko";
    if (l.indexOf("ja") === 0) return "ja";
    if (l.indexOf("es") === 0) return "es";
    if (l.indexOf("de") === 0) return "de";
    if (l.indexOf("zh") === 0) return "zh-hant";
    return "en";
  }

  function fmt(num) {
    return Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, "");
  }

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function solveGreedy(targetWeight, barWeight, plates) {
    if (targetWeight <= barWeight) {
      return { sidePlates: [], loaded: barWeight, exact: Math.abs(targetWeight - barWeight) < 0.001, nearest: barWeight };
    }
    let rem = Math.round(((targetWeight - barWeight) / 2) * 100);
    const sidePlates = [];
    for (const p of plates) {
      const pw = Math.round(p.w * 100);
      while (rem >= pw && sidePlates.length < 10) {
        sidePlates.push(p);
        rem -= pw;
      }
    }
    const sideSum = sidePlates.reduce((acc, p) => acc + p.w, 0);
    const loaded = Math.round((barWeight + sideSum * 2) * 100) / 100;
    const step = plates[plates.length - 1].w * 2;
    const nearest = Math.max(barWeight, Math.round((targetWeight - barWeight) / step) * step + barWeight);
    return {
      sidePlates,
      loaded,
      exact: Math.abs(loaded - targetWeight) < 0.001,
      nearest: Math.round(nearest * 100) / 100,
    };
  }

  function formatSideSummary(sidePlates, unit, emptyText) {
    if (sidePlates.length === 0) return emptyText;
    const counts = new Map();
    sidePlates.forEach((p) => counts.set(p.w, (counts.get(p.w) || 0) + 1));
    const parts = [];
    counts.forEach((cnt, w) => parts.push(`${fmt(w)}${unit} × ${cnt}`));
    return parts.join(" + ");
  }

  function buildWarmupRamp(workingWeight, barWeight, unit, stageBarLabel) {
    const minInc = unit === "kg" ? 2.5 : 5;
    const snap = (w) => Math.max(barWeight, Math.round((w - barWeight) / minInc) * minInc + barWeight);
    const snappedWork = snap(workingWeight);
    if (snappedWork <= barWeight) return [];

    const raw = [
      { stage: stageBarLabel, weight: barWeight, reps: 10 },
      { stage: "50%", weight: snap(snappedWork * 0.5), reps: 8 },
      { stage: "75%", weight: snap(snappedWork * 0.75), reps: 5 },
      { stage: "90%", weight: snap(snappedWork * 0.9), reps: 2 },
    ];

    const steps = [];
    let lastW = -1;
    for (const item of raw) {
      if (item.weight >= snappedWork) continue;
      if (item.weight <= lastW) continue;
      steps.push(item);
      lastW = item.weight;
    }
    return steps;
  }

  function epley1RM(weight, reps) {
    if (reps <= 1) return weight;
    return weight * (1 + reps / 30);
  }

  function weightForReps(oneRm, targetReps) {
    if (targetReps <= 1) return oneRm;
    return oneRm / (1 + targetReps / 30);
  }

  function init() {
    const root = document.getElementById("loadrack-calc");
    if (!root) return;
    const lang = resolveLang(root.getAttribute("data-lang") || document.documentElement.lang);
    const t = COPY[lang] || COPY.en;

    const state = {
      unit: "kg",
      barWeight: 20,
      targetWeight: 100,
      workingWeight: 100,
      reps: 5,
      dumbbellX2: false,
      activeTab: "ramp",
    };

    let trackedInteract = false;
    const trackedModes = new Set();

    function trackToolAction(action, mode) {
      if (typeof window.devluceTrack !== "function") return;
      if (!trackedInteract) {
        trackedInteract = true;
        window.devluceTrack("web_tool_interact", {
          app: "loadrack",
          tool: "plate_warmup_1rm",
          action: action,
          unit: state.unit,
          lang: lang,
        });
      }
      if (mode && !trackedModes.has(mode)) {
        trackedModes.add(mode);
        window.devluceTrack("web_tool_complete", {
          app: "loadrack",
          tool: "plate_warmup_1rm",
          mode: mode,
          unit: state.unit,
          lang: lang,
        });
      }
    }

    const unitBtns = root.querySelectorAll("[data-unit]");
    const barRow = root.querySelector("#lr-bar-row");
    const presetRow = root.querySelector("#lr-presets");
    const weightInput = root.querySelector("#lr-weight-input");
    const unitLabel = root.querySelector("#lr-unit-label");
    const minusMajorBtn = root.querySelector("#lr-step-minus-major");
    const minusBtn = root.querySelector("#lr-step-minus");
    const plusBtn = root.querySelector("#lr-step-plus");
    const plusMajorBtn = root.querySelector("#lr-step-plus-major");
    const barbellSvg = root.querySelector("#lr-barbell-svg");
    const breakdownEl = root.querySelector("#lr-breakdown");
    const loadedEl = root.querySelector("#lr-loaded");
    const snapWrap = root.querySelector("#lr-snap");
    const snapText = root.querySelector("#lr-snap-text");
    const snapBtn = root.querySelector("#lr-snap-btn");
    const plateChips = root.querySelector("#lr-plate-chips");
    const stripBtn = root.querySelector("#lr-strip-last");
    const clearBtn = root.querySelector("#lr-clear-bar");

    const tabBtns = root.querySelectorAll("[data-panel-tab]");
    const rampPane = root.querySelector("#lr-pane-ramp");
    const rmPane = root.querySelector("#lr-pane-rm");
    const rampWorkingVal = root.querySelector("#lr-ramp-working");
    const rampWorkingBtn = root.querySelector("#lr-ramp-reset-work");
    const rampList = root.querySelector("#lr-ramp-list");

    const rmHeroVal = root.querySelector("#lr-1rm-val");
    const dbToggleBtn = root.querySelector("#lr-db-x2");
    const repsRow = root.querySelector("#lr-reps-row");
    const rmBody = root.querySelector("#lr-rm-tbody");

    function setWorkingAndTarget(weight, actionName) {
      state.targetWeight = weight;
      state.workingWeight = weight;
      if (actionName) {
        trackToolAction(actionName, state.activeTab === "rm" ? "1rm" : "ramp");
      }
    }

    function renderBarBtns() {
      barRow.textContent = "";
      BARS[state.unit].forEach((b) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "seg-btn seg-btn--bar" + (state.barWeight === b ? " is-active" : "");
        btn.textContent = `${b} ${state.unit}`;
        btn.addEventListener("click", () => {
          state.barWeight = b;
          if (state.targetWeight < b) state.targetWeight = b;
          if (state.workingWeight < b) state.workingWeight = b;
          render();
        });
        barRow.appendChild(btn);
      });
    }

    function renderPresetBtns() {
      presetRow.textContent = "";
      PRESETS[state.unit].forEach((val) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "preset-btn";
        btn.textContent = `${val}${state.unit}`;
        btn.addEventListener("click", () => {
          setWorkingAndTarget(val, "preset");
          render();
        });
        presetRow.appendChild(btn);
      });
    }

    function renderPlatePalette() {
      plateChips.textContent = "";
      PLATES[state.unit].forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "plate-chip";
        btn.style.backgroundColor = p.fill;
        btn.style.color = p.text;
        btn.style.boxShadow = `inset 0 -4px 0 ${p.bevel}`;
        const num = document.createElement("span");
        num.textContent = fmt(p.w);
        const sub = document.createElement("small");
        sub.textContent = `+${fmt(p.w * 2)}${state.unit}`;
        btn.appendChild(num);
        btn.appendChild(sub);
        btn.addEventListener("click", () => {
          const solved = solveGreedy(state.targetWeight, state.barWeight, PLATES[state.unit]);
          setWorkingAndTarget(Math.round((solved.loaded + p.w * 2) * 100) / 100, "plate_tap");
          render();
        });
        plateChips.appendChild(btn);
      });
    }

    function renderRepsButtons() {
      repsRow.textContent = "";
      [1, 3, 5, 6, 8, 10, 12].forEach((r) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rep-btn" + (state.reps === r ? " is-active" : "");
        btn.textContent = t.repBtn(r);
        btn.addEventListener("click", () => {
          state.reps = r;
          trackToolAction("reps", "1rm");
          render();
        });
        repsRow.appendChild(btn);
      });
    }

    function renderBarbellSvg(sidePlates) {
      barbellSvg.textContent = "";
      const W = 640;
      const H = 156;
      const cy = H / 2;

      barbellSvg.appendChild(svgEl("rect", { x: 26, y: cy - 6, width: W - 52, height: 12, rx: 2, fill: "#A1A1AA" }));
      barbellSvg.appendChild(svgEl("rect", { x: 222, y: cy - 6, width: 64, height: 12, fill: "#71717A" }));
      barbellSvg.appendChild(svgEl("rect", { x: 354, y: cy - 6, width: 64, height: 12, fill: "#71717A" }));
      barbellSvg.appendChild(svgEl("rect", { x: 26, y: cy - 10, width: 158, height: 20, rx: 2, fill: "#D4D4DC" }));
      barbellSvg.appendChild(svgEl("rect", { x: W - 184, y: cy - 10, width: 158, height: 20, rx: 2, fill: "#D4D4DC" }));
      barbellSvg.appendChild(svgEl("rect", { x: 184, y: cy - 18, width: 12, height: 36, rx: 2, fill: "#E4E4EA" }));
      barbellSvg.appendChild(svgEl("rect", { x: W - 196, y: cy - 18, width: 12, height: 36, rx: 2, fill: "#E4E4EA" }));

      const barTxt = svgEl("text", {
        x: W / 2,
        y: cy + 28,
        "text-anchor": "middle",
        fill: "#949BA8",
        "font-size": 12,
        "font-weight": 700,
        "font-family": "JetBrains Mono, monospace",
      });
      barTxt.textContent = t.barLabel(state.barWeight, state.unit);
      barbellSvg.appendChild(barTxt);

      let leftCursor = 180;
      let rightCursor = W - 180;
      sidePlates.forEach((p) => {
        const w = p.thick;
        const h = p.h;
        const y = cy - h / 2;

        const lx = leftCursor - w;
        barbellSvg.appendChild(svgEl("rect", { x: lx, y: y, width: w, height: h, rx: 2, fill: p.fill, stroke: p.bevel, "stroke-width": 1.5 }));
        if (w >= 11) {
          const lt = svgEl("text", {
            x: lx + w / 2,
            y: cy + 4,
            "text-anchor": "middle",
            fill: p.text,
            "font-size": w >= 15 ? 9.5 : 8,
            "font-weight": 800,
            "font-family": "JetBrains Mono, monospace",
          });
          lt.textContent = fmt(p.w);
          barbellSvg.appendChild(lt);
        }
        leftCursor -= w + 2.5;

        const rx = rightCursor;
        barbellSvg.appendChild(svgEl("rect", { x: rx, y: y, width: w, height: h, rx: 2, fill: p.fill, stroke: p.bevel, "stroke-width": 1.5 }));
        if (w >= 11) {
          const rt = svgEl("text", {
            x: rx + w / 2,
            y: cy + 4,
            "text-anchor": "middle",
            fill: p.text,
            "font-size": w >= 15 ? 9.5 : 8,
            "font-weight": 800,
            "font-family": "JetBrains Mono, monospace",
          });
          rt.textContent = fmt(p.w);
          barbellSvg.appendChild(rt);
        }
        rightCursor += w + 2.5;
      });
    }

    function renderWarmupRamp(currentLoaded) {
      if (!rampList || !rampWorkingVal) return;
      const workSolved = solveGreedy(state.workingWeight, state.barWeight, PLATES[state.unit]);
      rampWorkingVal.textContent = `${fmt(workSolved.loaded)} ${state.unit}`;
      if (rampWorkingBtn) {
        const isOnWork = Math.abs(currentLoaded - workSolved.loaded) < 0.01;
        rampWorkingBtn.textContent = isOnWork ? t.loadedBtn : `${t.stageWork} ${fmt(workSolved.loaded)}`;
      }

      const steps = buildWarmupRamp(workSolved.loaded, state.barWeight, state.unit, t.stageBar);
      rampList.textContent = "";
      if (steps.length === 0) {
        const msg = document.createElement("div");
        msg.className = "ramp-note";
        msg.textContent = t.rampEmpty;
        rampList.appendChild(msg);
        return;
      }

      steps.forEach((step) => {
        const stepSolved = solveGreedy(step.weight, state.barWeight, PLATES[state.unit]);
        const isLoaded = Math.abs(currentLoaded - stepSolved.loaded) < 0.01;

        const row = document.createElement("div");
        row.className = "ramp-row" + (isLoaded ? " is-loaded" : "");

        const badge = document.createElement("span");
        badge.className = "ramp-stage tabular";
        badge.textContent = step.stage;

        const detail = document.createElement("div");
        detail.className = "ramp-detail";

        const wLine = document.createElement("div");
        wLine.className = "ramp-weight tabular";
        wLine.textContent = `${fmt(stepSolved.loaded)} ${state.unit} × ${t.repsUnit(step.reps)}`;

        const pLine = document.createElement("div");
        pLine.className = "ramp-plates tabular";
        pLine.textContent = formatSideSummary(stepSolved.sidePlates, state.unit, t.barOnlyShort);

        detail.appendChild(wLine);
        detail.appendChild(pLine);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rm-load-btn";
        btn.textContent = isLoaded ? t.loadedBtn : t.loadBtn;
        btn.addEventListener("click", () => {
          state.targetWeight = stepSolved.loaded;
          render();
        });

        row.appendChild(badge);
        row.appendChild(detail);
        row.appendChild(btn);
        rampList.appendChild(row);
      });
    }

    function renderTabs() {
      tabBtns.forEach((btn) => {
        const target = btn.getAttribute("data-panel-tab");
        const active = target === state.activeTab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (rampPane) rampPane.hidden = state.activeTab !== "ramp";
      if (rmPane) rmPane.hidden = state.activeTab !== "rm";
    }

    function render() {
      unitBtns.forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-unit") === state.unit);
      });
      renderBarBtns();
      renderPresetBtns();
      renderPlatePalette();
      renderRepsButtons();
      renderTabs();

      const steps = STEPS[state.unit];
      if (minusMajorBtn) minusMajorBtn.textContent = `-${steps.major}`;
      if (minusBtn) minusBtn.textContent = `-${steps.minor}`;
      if (plusBtn) plusBtn.textContent = `+${steps.minor}`;
      if (plusMajorBtn) plusMajorBtn.textContent = `+${steps.major}`;
      unitLabel.textContent = state.unit;
      if (document.activeElement !== weightInput) {
        weightInput.value = fmt(state.targetWeight);
      }

      const solved = solveGreedy(state.targetWeight, state.barWeight, PLATES[state.unit]);
      renderBarbellSvg(solved.sidePlates);

      if (solved.sidePlates.length === 0) {
        breakdownEl.textContent = t.barOnly;
      } else {
        breakdownEl.textContent = `${t.perSide} ${formatSideSummary(solved.sidePlates, state.unit, t.barOnlyShort)}`;
      }
      loadedEl.textContent = `${t.totalLoad} ${fmt(solved.loaded)} ${state.unit}`;

      if (!solved.exact && state.targetWeight > state.barWeight) {
        snapWrap.classList.add("is-visible");
        snapText.textContent = t.snapMsg(fmt(state.targetWeight), fmt(solved.nearest), state.unit);
        snapBtn.textContent = t.snapBtn(fmt(solved.nearest), state.unit);
        snapBtn.onclick = () => {
          setWorkingAndTarget(solved.nearest);
          render();
        };
      } else {
        snapWrap.classList.remove("is-visible");
      }

      renderWarmupRamp(solved.loaded);

      if (dbToggleBtn) {
        dbToggleBtn.classList.toggle("is-active", state.dumbbellX2);
        dbToggleBtn.setAttribute("aria-pressed", state.dumbbellX2 ? "true" : "false");
        dbToggleBtn.textContent = t.dbLabel(state.dumbbellX2);
      }

      const effectiveLoad = state.dumbbellX2 ? solved.loaded * 2 : solved.loaded;
      const est1RM = epley1RM(effectiveLoad, state.reps);
      rmHeroVal.textContent = `${fmt(Math.round(est1RM * 10) / 10)} ${state.unit}`;

      rmBody.textContent = "";
      [1, 3, 5, 8, 10].forEach((r) => {
        const rawW = weightForReps(est1RM, r);
        const minInc = state.unit === "kg" ? 2.5 : 5;
        const loadTarget = state.dumbbellX2 ? rawW / 2 : rawW;
        const snapped = Math.max(state.barWeight, Math.round(loadTarget / minInc) * minInc);
        const pct = Math.round((rawW / est1RM) * 100);

        const tr = document.createElement("tr");
        const tdRm = document.createElement("td");
        tdRm.className = "tabular";
        tdRm.style.fontWeight = "800";
        tdRm.textContent = `${r}RM`;

        const tdPct = document.createElement("td");
        tdPct.className = "tabular";
        tdPct.style.color = "#C0C5D0";
        tdPct.textContent = `${pct}%`;

        const tdW = document.createElement("td");
        tdW.className = "tabular";
        tdW.style.fontWeight = "700";
        tdW.textContent = `${fmt(Math.round(rawW * 10) / 10)} ${state.unit}`;

        const tdAct = document.createElement("td");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rm-load-btn";
        btn.textContent = `${t.loadBtn} ${fmt(snapped)}`;
        btn.addEventListener("click", () => {
          setWorkingAndTarget(snapped);
          render();
        });
        tdAct.appendChild(btn);

        tr.appendChild(tdRm);
        tr.appendChild(tdPct);
        tr.appendChild(tdW);
        tr.appendChild(tdAct);
        rmBody.appendChild(tr);
      });
    }

    function nudgeWeight(delta) {
      const maxW = state.unit === "kg" ? 500 : 1100;
      const next = Math.min(maxW, Math.max(state.barWeight, Math.round((state.targetWeight + delta) * 100) / 100));
      setWorkingAndTarget(next, "step_key");
      render();
    }

    unitBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextUnit = btn.getAttribute("data-unit");
        if (nextUnit === state.unit) return;
        const factor = nextUnit === "lb" ? 2.20462 : 1 / 2.20462;
        const inc = nextUnit === "kg" ? 2.5 : 5;
        state.unit = nextUnit;
        state.barWeight = BARS[nextUnit][0];
        const nextTarget = Math.max(state.barWeight, Math.round((state.targetWeight * factor) / inc) * inc);
        setWorkingAndTarget(nextTarget);
        render();
      });
    });

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTab = btn.getAttribute("data-panel-tab");
        if (nextTab === "ramp" || nextTab === "rm") {
          state.activeTab = nextTab;
          trackToolAction("tab_switch", nextTab === "rm" ? "1rm" : "ramp");
          renderTabs();
        }
      });
    });

    if (rampWorkingBtn) {
      rampWorkingBtn.addEventListener("click", () => {
        state.targetWeight = state.workingWeight;
        render();
      });
    }

    if (dbToggleBtn) {
      dbToggleBtn.addEventListener("click", () => {
        state.dumbbellX2 = !state.dumbbellX2;
        render();
      });
    }

    if (minusMajorBtn) minusMajorBtn.addEventListener("click", () => nudgeWeight(-STEPS[state.unit].major));
    if (minusBtn) minusBtn.addEventListener("click", () => nudgeWeight(-STEPS[state.unit].minor));
    if (plusBtn) plusBtn.addEventListener("click", () => nudgeWeight(STEPS[state.unit].minor));
    if (plusMajorBtn) plusMajorBtn.addEventListener("click", () => nudgeWeight(STEPS[state.unit].major));

    weightInput.addEventListener("input", () => {
      const parsed = parseFloat(weightInput.value);
      if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1200) {
        setWorkingAndTarget(parsed, "weight_input");
        render();
      }
    });

    stripBtn.addEventListener("click", () => {
      const solved = solveGreedy(state.targetWeight, state.barWeight, PLATES[state.unit]);
      if (solved.sidePlates.length === 0) return;
      const last = solved.sidePlates[solved.sidePlates.length - 1];
      setWorkingAndTarget(Math.max(state.barWeight, Math.round((solved.loaded - last.w * 2) * 100) / 100));
      render();
    });

    clearBtn.addEventListener("click", () => {
      setWorkingAndTarget(state.barWeight);
      render();
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
