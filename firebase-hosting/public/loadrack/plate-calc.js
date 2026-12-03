/* LoadRack Interactive IWF 7-Color Barbell Plate Rack & Epley 1RM Calculator
 * Pure vanilla JS · Strict DOM/SVG element creation · EN / KO bilingual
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

  const COPY = {
    en: {
      barOnly: "Empty bar only — tap any plate below or enter a target weight",
      perSide: "Per side:",
      totalLoad: "Loaded:",
      snapMsg: (req, near, u) => `Cannot match ${req} ${u} exactly with smallest plate — nearest load is ${near} ${u}.`,
      snapBtn: (near, u) => `Snap to ${near} ${u}`,
      loadBtn: "Load",
      barLabel: (b, u) => `${b}${u} BAR`,
    },
    ko: {
      barOnly: "빈 바벨 상태 — 아래 원판을 탭하거나 목표 중량을 입력하세요",
      perSide: "편측 원판:",
      totalLoad: "적재 합계:",
      snapMsg: (req, near, u) => `최소 원판으로 ${req}${u}을(를) 정확히 맞출 수 없습니다 — 가장 가까운 중량은 ${near}${u}입니다.`,
      snapBtn: (near, u) => `${near}${u} 보정`,
      loadBtn: "적용",
      barLabel: (b, u) => `${b}${u} 바벨`,
    },
  };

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
      return { sidePlates: [], loaded: barWeight, diff: targetWeight - barWeight };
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
    const lang = root.getAttribute("data-lang") === "ko" ? "ko" : "en";
    const t = COPY[lang];

    let state = {
      unit: "kg",
      barWeight: 20,
      targetWeight: 100,
      reps: 5,
    };

    const unitBtns = root.querySelectorAll("[data-unit]");
    const barRow = root.querySelector("#lr-bar-row");
    const presetRow = root.querySelector("#lr-presets");
    const weightInput = root.querySelector("#lr-weight-input");
    const unitLabel = root.querySelector("#lr-unit-label");
    const minusBtn = root.querySelector("#lr-step-minus");
    const plusBtn = root.querySelector("#lr-step-plus");
    const barbellSvg = root.querySelector("#lr-barbell-svg");
    const breakdownEl = root.querySelector("#lr-breakdown");
    const loadedEl = root.querySelector("#lr-loaded");
    const snapWrap = root.querySelector("#lr-snap");
    const snapText = root.querySelector("#lr-snap-text");
    const snapBtn = root.querySelector("#lr-snap-btn");
    const plateChips = root.querySelector("#lr-plate-chips");
    const stripBtn = root.querySelector("#lr-strip-last");
    const clearBtn = root.querySelector("#lr-clear-bar");
    const rmHeroVal = root.querySelector("#lr-1rm-val");
    const repsRow = root.querySelector("#lr-reps-row");
    const rmBody = root.querySelector("#lr-rm-tbody");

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
          state.targetWeight = val;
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
          state.targetWeight = Math.round((solved.loaded + p.w * 2) * 100) / 100;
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
        btn.textContent = lang === "ko" ? `${r}회` : `${r}R`;
        btn.addEventListener("click", () => {
          state.reps = r;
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

      // Bar shaft
      barbellSvg.appendChild(svgEl("rect", { x: 26, y: cy - 6, width: W - 52, height: 12, rx: 6, fill: "#A1A1AA" }));
      // Center knurling bands
      barbellSvg.appendChild(svgEl("rect", { x: 222, y: cy - 6, width: 64, height: 12, fill: "#71717A" }));
      barbellSvg.appendChild(svgEl("rect", { x: 354, y: cy - 6, width: 64, height: 12, fill: "#71717A" }));
      // Sleeves & inner collars
      barbellSvg.appendChild(svgEl("rect", { x: 26, y: cy - 10, width: 158, height: 20, rx: 4, fill: "#D4D4DC" }));
      barbellSvg.appendChild(svgEl("rect", { x: W - 184, y: cy - 10, width: 158, height: 20, rx: 4, fill: "#D4D4DC" }));
      barbellSvg.appendChild(svgEl("rect", { x: 184, y: cy - 18, width: 12, height: 36, rx: 3, fill: "#E4E4EA" }));
      barbellSvg.appendChild(svgEl("rect", { x: W - 196, y: cy - 18, width: 12, height: 36, rx: 3, fill: "#E4E4EA" }));

      // Bar weight label in center
      const barTxt = svgEl("text", {
        x: W / 2,
        y: cy + 28,
        "text-anchor": "middle",
        fill: "#9393A3",
        "font-size": 12,
        "font-weight": 700,
        "font-family": "Figtree, sans-serif",
      });
      barTxt.textContent = t.barLabel(state.barWeight, state.unit);
      barbellSvg.appendChild(barTxt);

      // Symmetrical plates stacked outward from inner collars
      let leftCursor = 180;
      let rightCursor = W - 180;
      sidePlates.forEach((p) => {
        const w = p.thick;
        const h = p.h;
        const y = cy - h / 2;

        // Left plate
        const lx = leftCursor - w;
        barbellSvg.appendChild(svgEl("rect", { x: lx, y: y, width: w, height: h, rx: 3, fill: p.fill, stroke: p.bevel, "stroke-width": 1.5 }));
        if (w >= 11) {
          const lt = svgEl("text", {
            x: lx + w / 2,
            y: cy + 4,
            "text-anchor": "middle",
            fill: p.text,
            "font-size": w >= 15 ? 9.5 : 8,
            "font-weight": 800,
            "font-family": "Figtree, sans-serif",
          });
          lt.textContent = fmt(p.w);
          barbellSvg.appendChild(lt);
        }
        leftCursor -= w + 2.5;

        // Right plate
        const rx = rightCursor;
        barbellSvg.appendChild(svgEl("rect", { x: rx, y: y, width: w, height: h, rx: 3, fill: p.fill, stroke: p.bevel, "stroke-width": 1.5 }));
        if (w >= 11) {
          const rt = svgEl("text", {
            x: rx + w / 2,
            y: cy + 4,
            "text-anchor": "middle",
            fill: p.text,
            "font-size": w >= 15 ? 9.5 : 8,
            "font-weight": 800,
            "font-family": "Figtree, sans-serif",
          });
          rt.textContent = fmt(p.w);
          barbellSvg.appendChild(rt);
        }
        rightCursor += w + 2.5;
      });
    }

    function render() {
      unitBtns.forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-unit") === state.unit);
      });
      renderBarBtns();
      renderPresetBtns();
      renderPlatePalette();
      renderRepsButtons();

      const step = state.unit === "kg" ? 2.5 : 5;
      minusBtn.textContent = `-${step}`;
      plusBtn.textContent = `+${step}`;
      unitLabel.textContent = state.unit;
      if (document.activeElement !== weightInput) {
        weightInput.value = fmt(state.targetWeight);
      }

      const solved = solveGreedy(state.targetWeight, state.barWeight, PLATES[state.unit]);
      renderBarbellSvg(solved.sidePlates);

      if (solved.sidePlates.length === 0) {
        breakdownEl.textContent = t.barOnly;
      } else {
        const counts = new Map();
        solved.sidePlates.forEach((p) => counts.set(p.w, (counts.get(p.w) || 0) + 1));
        const parts = [];
        counts.forEach((cnt, w) => parts.push(`${fmt(w)}${state.unit} × ${cnt}`));
        breakdownEl.textContent = `${t.perSide} ${parts.join(" + ")}`;
      }
      loadedEl.textContent = `${t.totalLoad} ${fmt(solved.loaded)} ${state.unit}`;

      if (!solved.exact && state.targetWeight > state.barWeight) {
        snapWrap.classList.add("is-visible");
        snapText.textContent = t.snapMsg(fmt(state.targetWeight), fmt(solved.nearest), state.unit);
        snapBtn.textContent = t.snapBtn(fmt(solved.nearest), state.unit);
        snapBtn.onclick = () => {
          state.targetWeight = solved.nearest;
          render();
        };
      } else {
        snapWrap.classList.remove("is-visible");
      }

      // Epley 1RM & 1/3/5/8/10RM table
      const est1RM = epley1RM(solved.loaded, state.reps);
      rmHeroVal.textContent = `${fmt(Math.round(est1RM * 10) / 10)} ${state.unit}`;

      rmBody.textContent = "";
      [1, 3, 5, 8, 10].forEach((r) => {
        const rawW = weightForReps(est1RM, r);
        const minInc = state.unit === "kg" ? 2.5 : 5;
        const snapped = Math.max(state.barWeight, Math.round(rawW / minInc) * minInc);
        const pct = Math.round((rawW / est1RM) * 100);

        const tr = document.createElement("tr");
        const tdRm = document.createElement("td");
        tdRm.className = "tabular";
        tdRm.style.fontWeight = "800";
        tdRm.textContent = `${r}RM`;

        const tdPct = document.createElement("td");
        tdPct.className = "tabular";
        tdPct.style.color = "#B8B8C4";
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
          state.targetWeight = snapped;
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

    unitBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextUnit = btn.getAttribute("data-unit");
        if (nextUnit === state.unit) return;
        const factor = nextUnit === "lb" ? 2.20462 : 1 / 2.20462;
        const inc = nextUnit === "kg" ? 2.5 : 5;
        state.unit = nextUnit;
        state.barWeight = BARS[nextUnit][0];
        state.targetWeight = Math.max(state.barWeight, Math.round((state.targetWeight * factor) / inc) * inc);
        render();
      });
    });

    minusBtn.addEventListener("click", () => {
      const step = state.unit === "kg" ? 2.5 : 5;
      state.targetWeight = Math.max(state.barWeight, Math.round((state.targetWeight - step) * 100) / 100);
      render();
    });

    plusBtn.addEventListener("click", () => {
      const step = state.unit === "kg" ? 2.5 : 5;
      state.targetWeight = Math.min(state.unit === "kg" ? 500 : 1100, Math.round((state.targetWeight + step) * 100) / 100);
      render();
    });

    weightInput.addEventListener("input", () => {
      const parsed = parseFloat(weightInput.value);
      if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1200) {
        state.targetWeight = parsed;
        render();
      }
    });

    stripBtn.addEventListener("click", () => {
      const solved = solveGreedy(state.targetWeight, state.barWeight, PLATES[state.unit]);
      if (solved.sidePlates.length === 0) return;
      const last = solved.sidePlates[solved.sidePlates.length - 1];
      state.targetWeight = Math.max(state.barWeight, Math.round((solved.loaded - last.w * 2) * 100) / 100);
      render();
    });

    clearBtn.addEventListener("click", () => {
      state.targetWeight = state.barWeight;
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
