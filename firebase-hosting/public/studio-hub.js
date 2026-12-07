/* DevLuce Studio v3 — Hub Progressive Enhancement (< 3.5 KB, Zero-XSS)
 * 1. Band 1 Living Hardware Stage 5-app switcher + keyboard navigation
 * 2. Band 4 16-app category filter with aria-live count
 * 3. Band 4 Desktop sticky real-screen preview on row hover/focus
 */
(function () {
  "use strict";

  function initHeroStage() {
    var stage = document.querySelector("[data-hero-stage]");
    if (!stage) return;

    var tabs = Array.prototype.slice.call(stage.querySelectorAll("[data-stage-pick]"));
    var mainImg = stage.querySelector("[data-stage-main-img]");
    var prevImg = stage.querySelector("[data-stage-prev-img]");
    var nextImg = stage.querySelector("[data-stage-next-img]");
    var iconImg = stage.querySelector("[data-stage-icon-img]");
    var titleEl = stage.querySelector("[data-stage-title]");
    var subEl = stage.querySelector("[data-stage-sub]");
    var openLink = stage.querySelector("[data-stage-open]");
    if (!tabs.length || !mainImg) return;

    var activeIdx = 0;
    var switchTimer = 0;

    function readItem(btn) {
      return {
        slug: btn.getAttribute("data-stage-pick") || "",
        name: btn.getAttribute("data-stage-name") || "",
        sub: btn.getAttribute("data-stage-sub") || "",
        href: btn.getAttribute("data-stage-href") || "/",
        icon: btn.getAttribute("data-stage-icon") || "",
        src: btn.getAttribute("data-stage-src") || "",
        w: btn.getAttribute("data-stage-w") || "460",
        h: btn.getAttribute("data-stage-h") || "996",
      };
    }

    function selectIndex(idx, focusTab) {
      var len = tabs.length;
      activeIdx = ((idx % len) + len) % len;
      var cur = readItem(tabs[activeIdx]);
      var prev = readItem(tabs[(activeIdx - 1 + len) % len]);
      var next = readItem(tabs[(activeIdx + 1) % len]);

      stage.setAttribute("data-active-app", cur.slug);
      stage.classList.add("is-switching");
      window.clearTimeout(switchTimer);

      mainImg.setAttribute("src", cur.src);
      mainImg.setAttribute("alt", cur.name + " screen");
      mainImg.setAttribute("width", cur.w);
      mainImg.setAttribute("height", cur.h);

      if (prevImg) {
        prevImg.setAttribute("src", prev.src);
        prevImg.setAttribute("width", prev.w);
        prevImg.setAttribute("height", prev.h);
      }
      if (nextImg) {
        nextImg.setAttribute("src", next.src);
        nextImg.setAttribute("width", next.w);
        nextImg.setAttribute("height", next.h);
      }
      if (iconImg) iconImg.setAttribute("src", cur.icon);
      if (titleEl) titleEl.textContent = cur.name;
      if (subEl) subEl.textContent = cur.sub;
      if (openLink) openLink.setAttribute("href", cur.href);

      for (var i = 0; i < tabs.length; i++) {
        var isSel = i === activeIdx;
        tabs[i].setAttribute("aria-selected", isSel ? "true" : "false");
        tabs[i].classList.toggle("is-active", isSel);
      }

      if (focusTab) tabs[activeIdx].focus();

      switchTimer = window.setTimeout(function () {
        stage.classList.remove("is-switching");
      }, 90);
    }

    stage.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var tab = target.closest("[data-stage-pick]");
      if (tab) {
        var idx = tabs.indexOf(tab);
        if (idx !== -1) selectIndex(idx, false);
        return;
      }
      var stepBtn = target.closest("[data-stage-step]");
      if (stepBtn) {
        var delta = parseInt(stepBtn.getAttribute("data-stage-step") || "0", 10);
        if (delta) selectIndex(activeIdx + delta, false);
      }
    });

    stage.addEventListener("keydown", function (event) {
      var target = event.target;
      if (!target || !target.hasAttribute || !target.hasAttribute("data-stage-pick")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        selectIndex(activeIdx + 1, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        selectIndex(activeIdx - 1, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        selectIndex(0, true);
      } else if (event.key === "End") {
        event.preventDefault();
        selectIndex(tabs.length - 1, true);
      }
    });
  }

  function initPortfolioFilterAndPreview() {
    var bar = document.querySelector("[data-portfolio-filter]");
    var grid = document.querySelector("[data-portfolio-grid]");
    if (!grid) return;

    var rows = Array.prototype.slice.call(grid.querySelectorAll("[data-app-cat]"));
    var statusEl = document.querySelector("[data-portfolio-count]");
    var preview = document.querySelector("[data-index-preview]");

    function updatePreview(row) {
      if (!preview || !row) return;
      var slug = row.getAttribute("data-preview-slug") || "";
      var name = row.getAttribute("data-preview-name") || "";
      var sub = row.getAttribute("data-preview-sub") || "";
      var icon = row.getAttribute("data-preview-icon") || "";
      var src = row.getAttribute("data-preview-src") || "";
      var w = row.getAttribute("data-preview-w") || "460";
      var h = row.getAttribute("data-preview-h") || "996";
      var href = row.getAttribute("href") || "/";

      preview.setAttribute("data-app-skin", slug);
      var img = preview.querySelector("[data-preview-out-img]");
      var iconEl = preview.querySelector("[data-preview-out-icon]");
      var nameEl = preview.querySelector("[data-preview-out-name]");
      var subEl = preview.querySelector("[data-preview-out-sub]");
      var linkEl = preview.querySelector("[data-preview-out-link]");

      if (img) {
        img.setAttribute("src", src);
        img.setAttribute("alt", name + " screen preview");
        img.setAttribute("width", w);
        img.setAttribute("height", h);
      }
      if (iconEl) iconEl.setAttribute("src", icon);
      if (nameEl) nameEl.textContent = name;
      if (subEl) subEl.textContent = sub;
      if (linkEl) linkEl.setAttribute("href", href);

      for (var i = 0; i < rows.length; i++) {
        rows[i].classList.toggle("is-previewed", rows[i] === row);
      }
    }

    if (bar && rows.length) {
      var buttons = bar.querySelectorAll("button[data-filter]");
      bar.addEventListener("click", function (event) {
        var btn = event.target && event.target.closest ? event.target.closest("button[data-filter]") : null;
        if (!btn) return;
        var filterKey = btn.getAttribute("data-filter") || "all";
        var visible = 0;
        var firstVisible = null;

        for (var i = 0; i < rows.length; i++) {
          var row = rows[i];
          var cat = row.getAttribute("data-app-cat") || "";
          var hasTool = row.getAttribute("data-has-tool") === "true";
          var show =
            filterKey === "all" ||
            (filterKey === "tools" && hasTool) ||
            cat === filterKey;
          row.hidden = !show;
          if (show) {
            visible++;
            if (!firstVisible) firstVisible = row;
          }
        }

        for (var j = 0; j < buttons.length; j++) {
          var isCurrent = buttons[j].getAttribute("data-filter") === filterKey;
          buttons[j].setAttribute("aria-pressed", isCurrent ? "true" : "false");
          buttons[j].classList.toggle("is-active", isCurrent);
        }

        if (statusEl) {
          var template = statusEl.getAttribute("data-count-template") || "{n}";
          statusEl.textContent = template.replace("{n}", String(visible));
        }

        if (firstVisible) updatePreview(firstVisible);
      });
    }

    if (preview && rows.length) {
      var finePointer =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      grid.addEventListener("focusin", function (event) {
        var row = event.target && event.target.closest ? event.target.closest("[data-preview-slug]") : null;
        if (row) updatePreview(row);
      });

      if (finePointer) {
        grid.addEventListener("mouseover", function (event) {
          var row = event.target && event.target.closest ? event.target.closest("[data-preview-slug]") : null;
          if (row) updatePreview(row);
        });
      }
    }
  }

  function init() {
    initHeroStage();
    initPortfolioFilterAndPreview();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
