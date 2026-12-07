/* DevLuce App Studio — Hub Progressive Enhancement (Portfolio Category Filter)
 * Pure DOM attribute/textContent updates, accessible aria-pressed state, works with JS disabled.
 */
(function () {
  "use strict";

  function initPortfolioFilter() {
    var bar = document.querySelector("[data-portfolio-filter]");
    var grid = document.querySelector("[data-portfolio-grid]");
    if (!bar || !grid) return;

    var buttons = bar.querySelectorAll("button[data-filter]");
    var cards = grid.querySelectorAll("[data-app-cat]");
    var statusEl = document.querySelector("[data-portfolio-count]");
    if (!buttons.length || !cards.length) return;

    function applyFilter(filterKey) {
      var visible = 0;
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var cat = card.getAttribute("data-app-cat") || "";
        var hasTool = card.getAttribute("data-has-tool") === "true";
        var show =
          filterKey === "all" ||
          (filterKey === "tools" && hasTool) ||
          cat === filterKey;
        card.hidden = !show;
        if (show) visible++;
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
    }

    bar.addEventListener("click", function (event) {
      var btn = event.target && event.target.closest ? event.target.closest("button[data-filter]") : null;
      if (!btn) return;
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolioFilter);
  } else {
    initPortfolioFilter();
  }
})();
