/* Keeps "direct visit" correct when /studio-lang.js redirects to another language: the redirect would
 * otherwise look like a visit referred by this site. Only the referrer header changes; nothing is stored. */
(function () {
  "use strict";
  if (document.referrer !== "") return;
  var meta = document.createElement("meta");
  meta.name = "referrer";
  meta.content = "no-referrer";
  document.head.appendChild(meta);
  document.addEventListener("DOMContentLoaded", function () {
    meta.content = "strict-origin-when-cross-origin";
  });
})();
