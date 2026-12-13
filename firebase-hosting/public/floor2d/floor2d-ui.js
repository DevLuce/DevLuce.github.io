/* Floor2D — Interactive UI Controller for 30s Browser 2D Floor Plan CAD Simulator
 * Zero-XSS DOM construction, pointer drag/snap, 90-degree rotation, 4-unit switcher,
 * Drafting Vellum <-> Cyanotype Blueprint toggle, and 0B-upload local PNG blueprint save.
 */
(function () {
  "use strict";

  function init() {
    var root = document.getElementById("floor2d-tool");
    var E = window.Floor2DEngine;
    if (!root || !E) return;

    var lang = root.getAttribute("data-lang") || "en";
    var pack = E.getLangPack(lang);

    var canvas = root.querySelector('[data-role="canvas"]');
    if (!canvas) return;
    var ctx = canvas.getContext("2d");

    var widthSlider = root.querySelector('[data-role="room-w"]');
    var depthSlider = root.querySelector('[data-role="room-h"]');
    var widthVal = root.querySelector('[data-role="room-w-val"]');
    var depthVal = root.querySelector('[data-role="room-h-val"]');
    var areaBadge = root.querySelector('[data-role="area-badge"]');
    var alertBadge = root.querySelector('[data-role="alert-badge"]');
    var themeBtn = root.querySelector('[data-role="theme-btn"]');
    var resetBtn = root.querySelector('[data-role="reset-btn"]');
    var exportBtn = root.querySelector('[data-role="export-btn"]');
    var selNameEl = root.querySelector('[data-role="sel-name"]');
    var selDimEl = root.querySelector('[data-role="sel-dim"]');
    var rotateBtn = root.querySelector('[data-role="rotate-btn"]');
    var deleteBtn = root.querySelector('[data-role="delete-btn"]');
    var bomList = root.querySelector('[data-role="bom-list"]');
    var toastEl = root.querySelector('[data-role="toast"]');

    var presetBtns = Array.prototype.slice.call(root.querySelectorAll("[data-preset]"));
    var unitBtns = Array.prototype.slice.call(root.querySelectorAll("[data-unit]"));
    var addBtns = Array.prototype.slice.call(root.querySelectorAll("[data-add-item]"));
    var doorBtns = Array.prototype.slice.call(root.querySelectorAll("[data-door-edge]"));
    var nudgeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-nudge]"));

    var defaultPreset = root.getAttribute("data-default-preset") || "master";
    var defaultUnit = root.getAttribute("data-default-unit") || "m2";

    var nextId = 1;
    var exportCount = 0;
    var toastTimer = 0;
    var lastRenderInfo = null;
    var dragState = null;

    var state = {
      lang: lang,
      theme: "vellum",
      unit: defaultUnit,
      preset: defaultPreset,
      roomW: 380,
      roomH: 450,
      doorEdge: "bottom",
      doorOffsetRatio: 0.72,
      items: [],
      selectedId: null,
    };

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () {
        toastEl.hidden = true;
      }, 2400);
    }

    function loadPreset(presetKey) {
      var p = E.PRESETS[presetKey] || E.PRESETS.master;
      state.preset = presetKey;
      state.roomW = p.roomW;
      state.roomH = p.roomH;
      state.doorEdge = p.doorEdge;
      state.doorOffsetRatio = p.doorOffsetRatio;
      state.items = [];
      for (var i = 0; i < p.items.length; i++) {
        var src = p.items[i];
        var item = {
          id: "item-" + nextId++,
          type: src.type,
          x: src.x,
          y: src.y,
          rot: src.rot || 0,
        };
        E.clampItem(item, state.roomW, state.roomH);
        state.items.push(item);
      }
      state.selectedId = state.items.length ? state.items[0].id : null;
      syncAndRender();
    }

    function getSelectedItem() {
      for (var i = 0; i < state.items.length; i++) {
        if (state.items[i].id === state.selectedId) return state.items[i];
      }
      return null;
    }

    function renderBom(analysis) {
      if (!bomList) return;
      while (bomList.firstChild) {
        bomList.removeChild(bomList.firstChild);
      }
      for (var i = 0; i < state.items.length; i++) {
        (function (it) {
          var d = E.getItemDims(it);
          var li = document.createElement("li");
          li.className = "f2d-bom-item";
          if (it.id === state.selectedId) li.classList.add("is-selected");
          if (analysis.clashingIds[it.id]) li.classList.add("is-clashing");
          li.setAttribute("data-bom-id", it.id);
          li.setAttribute("tabindex", "0");
          li.setAttribute("role", "button");

          var nm = document.createElement("span");
          nm.textContent = pack.items[it.type] || it.type;

          var dm = document.createElement("span");
          dm.className = "f2d-bom-dim";
          dm.textContent =
            E.formatLength(d.w, state.unit, state.lang) +
            " × " +
            E.formatLength(d.h, state.unit, state.lang);

          li.appendChild(nm);
          li.appendChild(dm);
          li.addEventListener("click", function () {
            state.selectedId = it.id;
            syncAndRender();
          });
          li.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              state.selectedId = it.id;
              syncAndRender();
            }
          });
          bomList.appendChild(li);
        })(state.items[i]);
      }
    }

    function syncAndRender() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cssW = 720;
      var cssH = 540;
      if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
        canvas.width = cssW * dpr;
        canvas.height = cssH * dpr;
      }
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastRenderInfo = E.renderPlanToCtx(ctx, state, cssW, cssH, 74);
      ctx.restore();

      var analysis = lastRenderInfo.analysis;

      // Sync dataset attributes for accessibility & E2E verification
      root.setAttribute("data-theme", state.theme);
      root.setAttribute("data-unit", state.unit);
      root.setAttribute("data-preset", state.preset);
      root.setAttribute("data-door-edge", state.doorEdge);
      root.setAttribute("data-item-count", String(state.items.length));
      root.setAttribute("data-selected-id", state.selectedId || "");
      root.setAttribute("data-door-clashes", String(analysis.doorClashes.length));
      root.setAttribute("data-walkway-clashes", String(analysis.walkwayWarnings.length));
      root.setAttribute("data-collision-count", String(analysis.totalClashes));
      root.setAttribute("data-export-count", String(exportCount));

      // Sliders & area badge
      if (widthSlider) widthSlider.value = String(state.roomW);
      if (depthSlider) depthSlider.value = String(state.roomH);
      if (widthVal) widthVal.textContent = E.formatLength(state.roomW, state.unit, state.lang);
      if (depthVal) depthVal.textContent = E.formatLength(state.roomH, state.unit, state.lang);
      if (areaBadge) areaBadge.textContent = E.formatArea(state.roomW, state.roomH, state.unit, state.lang);

      // Collision alert badge
      if (alertBadge) {
        if (analysis.doorClashes.length > 0 && analysis.walkwayWarnings.length > 0) {
          var maxPenBoth = 0;
          for (var i = 0; i < analysis.doorClashes.length; i++) {
            if (analysis.doorClashes[i].depthCm > maxPenBoth) maxPenBoth = analysis.doorClashes[i].depthCm;
          }
          alertBadge.textContent = pack.bothWarn
            .replace("{door}", E.formatLength(maxPenBoth, state.unit, state.lang))
            .replace("{count}", String(analysis.walkwayWarnings.length));
          alertBadge.classList.add("is-warning");
        } else if (analysis.doorClashes.length > 0) {
          var maxPen = 0;
          for (var j = 0; j < analysis.doorClashes.length; j++) {
            if (analysis.doorClashes[j].depthCm > maxPen) maxPen = analysis.doorClashes[j].depthCm;
          }
          alertBadge.textContent = pack.doorClash.replace("{val}", E.formatLength(maxPen, state.unit, state.lang));
          alertBadge.classList.add("is-warning");
        } else if (analysis.walkwayWarnings.length > 0) {
          var minGap = analysis.walkwayWarnings[0].gapCm;
          for (var k = 1; k < analysis.walkwayWarnings.length; k++) {
            if (analysis.walkwayWarnings[k].gapCm < minGap) minGap = analysis.walkwayWarnings[k].gapCm;
          }
          alertBadge.textContent = pack.walkwayWarn.replace("{val}", E.formatLength(minGap, state.unit, state.lang));
          alertBadge.classList.add("is-warning");
        } else {
          alertBadge.textContent = pack.clearOk;
          alertBadge.classList.remove("is-warning");
        }
      }

      // Theme toggle button label
      if (themeBtn) {
        themeBtn.textContent = state.theme === "vellum" ? pack.themeToBlueprint : pack.themeToVellum;
        themeBtn.setAttribute("aria-pressed", state.theme === "blueprint" ? "true" : "false");
      }

      // Active segmented controls
      for (var p = 0; p < presetBtns.length; p++) {
        var isP = presetBtns[p].getAttribute("data-preset") === state.preset;
        presetBtns[p].classList.toggle("is-active", isP);
        presetBtns[p].setAttribute("aria-pressed", isP ? "true" : "false");
      }
      for (var u = 0; u < unitBtns.length; u++) {
        var isU = unitBtns[u].getAttribute("data-unit") === state.unit;
        unitBtns[u].classList.toggle("is-active", isU);
        unitBtns[u].setAttribute("aria-pressed", isU ? "true" : "false");
      }
      for (var d = 0; d < doorBtns.length; d++) {
        var isD = doorBtns[d].getAttribute("data-door-edge") === state.doorEdge;
        doorBtns[d].classList.toggle("is-active", isD);
        doorBtns[d].setAttribute("aria-pressed", isD ? "true" : "false");
      }

      // Selected furniture precision bar
      var sel = getSelectedItem();
      if (sel) {
        var sd = E.getItemDims(sel);
        if (selNameEl) selNameEl.textContent = pack.items[sel.type] || sel.type;
        if (selDimEl) {
          selDimEl.textContent =
            E.formatLength(sd.w, state.unit, state.lang) +
            " × " +
            E.formatLength(sd.h, state.unit, state.lang) +
            " · " +
            sel.rot +
            "°";
        }
      } else {
        if (selNameEl) selNameEl.textContent = pack.noneSelected;
        if (selDimEl) selDimEl.textContent = "—";
      }
      if (rotateBtn) rotateBtn.disabled = !sel;
      if (deleteBtn) deleteBtn.disabled = !sel;
      for (var n = 0; n < nudgeBtns.length; n++) {
        nudgeBtns[n].disabled = !sel;
      }

      renderBom(analysis);
    }

    function canvasPointFromEvent(ev) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: ((ev.clientX - rect.left) / rect.width) * 720,
        y: ((ev.clientY - rect.top) / rect.height) * 540,
      };
    }

    canvas.addEventListener("pointerdown", function (ev) {
      if (!lastRenderInfo) return;
      var pt = canvasPointFromEvent(ev);
      var hit = E.hitTestItem(state, pt.x, pt.y, lastRenderInfo.tr);
      if (hit) {
        state.selectedId = hit.item.id;
        dragState = {
          item: hit.item,
          offsetX: hit.offsetX,
          offsetY: hit.offsetY,
          pointerId: ev.pointerId,
        };
        canvas.classList.add("is-dragging");
        if (typeof canvas.setPointerCapture === "function") {
          try {
            canvas.setPointerCapture(ev.pointerId);
          } catch (_) {
            // Ignore synthetic pointer event capture errors
          }
        }
        syncAndRender();
      }
    });

    canvas.addEventListener("pointermove", function (ev) {
      if (!dragState || !lastRenderInfo) return;
      var pt = canvasPointFromEvent(ev);
      var tr = lastRenderInfo.tr;
      var rx = (pt.x - tr.ox) / tr.scale - dragState.offsetX;
      var ry = (pt.y - tr.oy) / tr.scale - dragState.offsetY;
      dragState.item.x = rx;
      dragState.item.y = ry;
      E.clampItem(dragState.item, state.roomW, state.roomH);
      syncAndRender();
    });

    function endDrag(ev) {
      if (!dragState) return;
      if (ev && typeof canvas.releasePointerCapture === "function") {
        try {
          canvas.releasePointerCapture(ev.pointerId);
        } catch (_) {
          // Ignore
        }
      }
      dragState = null;
      canvas.classList.remove("is-dragging");
    }

    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Preset & unit & door switchers
    for (var pi = 0; pi < presetBtns.length; pi++) {
      presetBtns[pi].addEventListener("click", function () {
        loadPreset(this.getAttribute("data-preset"));
      });
    }

    for (var ui = 0; ui < unitBtns.length; ui++) {
      unitBtns[ui].addEventListener("click", function () {
        state.unit = this.getAttribute("data-unit") || "m2";
        syncAndRender();
      });
    }

    for (var di = 0; di < doorBtns.length; di++) {
      doorBtns[di].addEventListener("click", function () {
        state.doorEdge = this.getAttribute("data-door-edge") || "bottom";
        syncAndRender();
      });
    }

    // Room sliders
    function onRoomResize() {
      if (widthSlider) state.roomW = Math.max(220, Math.min(650, Number(widthSlider.value) || 380));
      if (depthSlider) state.roomH = Math.max(240, Math.min(700, Number(depthSlider.value) || 450));
      for (var i = 0; i < state.items.length; i++) {
        E.clampItem(state.items[i], state.roomW, state.roomH);
      }
      syncAndRender();
    }
    if (widthSlider) widthSlider.addEventListener("input", onRoomResize);
    if (depthSlider) depthSlider.addEventListener("input", onRoomResize);

    // Add furniture buttons
    for (var ai = 0; ai < addBtns.length; ai++) {
      addBtns[ai].addEventListener("click", function () {
        if (state.items.length >= 12) {
          showToast(pack.toastLimit);
          return;
        }
        var type = this.getAttribute("data-add-item");
        if (!E.CATALOG[type]) return;
        var spec = E.CATALOG[type];
        var item = {
          id: "item-" + nextId++,
          type: type,
          x: Math.round((state.roomW - spec.w) / 2),
          y: Math.round((state.roomH - spec.h) / 2),
          rot: 0,
        };
        E.clampItem(item, state.roomW, state.roomH);
        state.items.push(item);
        state.selectedId = item.id;
        syncAndRender();
        showToast(pack.toastAdded.replace("{name}", pack.items[type] || type));
      });
    }

    // Rotate 90 degrees
    if (rotateBtn) {
      rotateBtn.addEventListener("click", function () {
        var sel = getSelectedItem();
        if (!sel) return;
        sel.rot = (sel.rot + 90) % 360;
        E.clampItem(sel, state.roomW, state.roomH);
        syncAndRender();
        showToast(pack.toastRotated.replace("{name}", pack.items[sel.type] || sel.type));
      });
    }

    // Delete item
    if (deleteBtn) {
      deleteBtn.addEventListener("click", function () {
        var sel = getSelectedItem();
        if (!sel) return;
        var nm = pack.items[sel.type] || sel.type;
        state.items = state.items.filter(function (it) {
          return it.id !== sel.id;
        });
        state.selectedId = state.items.length ? state.items[state.items.length - 1].id : null;
        syncAndRender();
        showToast(pack.toastRemoved.replace("{name}", nm));
      });
    }

    // Precision nudge buttons (+/- 10cm)
    for (var ni = 0; ni < nudgeBtns.length; ni++) {
      nudgeBtns[ni].addEventListener("click", function () {
        var sel = getSelectedItem();
        if (!sel) return;
        var dir = this.getAttribute("data-nudge");
        if (dir === "left") sel.x -= 15;
        else if (dir === "right") sel.x += 15;
        else if (dir === "up") sel.y -= 15;
        else if (dir === "down") sel.y += 15;
        E.clampItem(sel, state.roomW, state.roomH);
        syncAndRender();
      });
    }

    // Theme toggle (Drafting Vellum <-> Cyanotype Blueprint)
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        state.theme = state.theme === "vellum" ? "blueprint" : "vellum";
        syncAndRender();
      });
    }

    // Reset room
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        loadPreset(state.preset);
        showToast(pack.toastReset);
      });
    }

    // Local PNG Blueprint Export (canvas.toBlob, 0B uploaded)
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        var sheet = E.renderExportSheetCanvas(state);
        if (typeof sheet.toBlob === "function") {
          sheet.toBlob(function (blob) {
            if (!blob) return;
            var url = URL.createObjectURL(blob);
            var a = document.createElement("a");
            a.href = url;
            a.download = "floor2d-" + state.preset + "-" + state.theme + ".png";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.setTimeout(function () {
              URL.revokeObjectURL(url);
            }, 1500);
            exportCount += 1;
            root.setAttribute("data-export-count", String(exportCount));
            showToast(pack.toastExported);
          }, "image/png");
        }
      });
    }

    // Boot default preset
    loadPreset(defaultPreset);
    root.setAttribute("data-ready", "true");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
