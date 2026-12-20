/* DevLuce Studio — Lightweight Non-Blocking Web Funnel Analytics
 * Safely forwards web_tool_interact, web_tool_complete, and store_cta_click
 * to window.gtag when present. Zero external requests, zero blocking, zero PII.
 */
(function () {
  "use strict";

  function track(eventName, params) {
    if (!eventName || typeof eventName !== "string") return;
    var payload = Object.assign(
      {
        page_path: window.location ? window.location.pathname : "",
        lang: (document.documentElement && document.documentElement.lang) || "en",
      },
      params || {}
    );
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, payload);
      }
    } catch (_) {
      // Non-blocking fallback
    }
  }

  window.devluceTrack = track;

  document.addEventListener("click", function (event) {
    if (!event || !event.target || typeof event.target.closest !== "function") return;
    var el = event.target.closest("[data-analytics-event]");
    if (!el) return;
    var eventName = el.getAttribute("data-analytics-event");
    if (!eventName) return;
    var payload = {};
    var app = el.getAttribute("data-app");
    var store = el.getAttribute("data-store");
    var slot = el.getAttribute("data-slot");
    var tool = el.getAttribute("data-tool");
    var href = el.getAttribute("href");
    if (app) payload.app = app;
    if (store) payload.store = store;
    if (slot) payload.slot = slot;
    if (tool) payload.tool = tool;
    if (href) payload.link_url = href;
    track(eventName, payload);
  });
})();
