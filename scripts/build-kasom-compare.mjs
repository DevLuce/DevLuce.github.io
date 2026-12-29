#!/usr/bin/env node
/** Builds the six /kasom-compare/ pages from scripts/i18n/kasom-compare*.mjs. Usage: node scripts/build-kasom-compare.mjs */
import fs from "node:fs";
import path from "node:path";
import { PAGES } from "./i18n/kasom-compare.mjs";
import { SAMPLES } from "./i18n/kasom-compare-samples.mjs";

const ORIGIN = "https://devluce-studio.web.app";
const OUT = path.join(process.cwd(), "firebase-hosting", "public", "kasom-compare");
const ALL = Object.values(PAGES);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const pathOf = (p) => `/kasom-compare/${p.seg ? `${p.seg}/` : ""}`;
// ?lang= stops /studio-lang.js from sending a visitor who picked English back to the browser language,
// without saving the choice in localStorage.
const switchHref = (p) => (p.seg ? pathOf(p) : `${pathOf(p)}?lang=en`);

const CSP = [
  "default-src 'none'",
  "script-src 'self' 'wasm-unsafe-eval'",
  "worker-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self' https://firestore.googleapis.com",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

const icon = {
  page: '<svg viewBox="0 0 32 40" width="32" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3 2h17l9 9v27H3z"/><path d="M20 2v9h9"/></svg>',
  shield: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.5 13.5 4v4c0 3.2-2.3 5.6-5.5 6.5C4.8 13.6 2.5 11.2 2.5 8V4z"/><path d="m5.6 8 1.7 1.7 3.2-3.4"/></svg>',
  up: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>',
  down: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v10M3.5 8.5 8 13l4.5-4.5"/></svg>',
};

function well(side, p) {
  const u = p.ui;
  const S = side.toUpperCase();
  return `<section class="kc-well" data-side="${side}" aria-labelledby="well-${side}">
            <h2 class="kc-well__title" id="well-${side}">${esc(u[`well${S}`])}</h2>
            <div class="kc-well__empty">
              <span class="kc-well__icon">${icon.page}</span>
              <p class="kc-well__drop">${esc(u.drop)}</p>
              <button class="kc-btn" type="button" data-choose="${side}" aria-describedby="formats limits" aria-label="${esc(`${u.choose}: ${u[`well${S}`]}`)}">${esc(u.choose)}</button>
            </div>
            <div class="kc-well__file" hidden>
              <span class="kc-well__icon">${icon.page}</span>
              <p class="kc-well__name" data-name="${side}"></p>
              <p class="kc-well__meta" data-meta="${side}"></p>
              <div class="kc-well__actions">
                <button class="kc-btn kc-btn--small" type="button" data-choose="${side}" aria-label="${esc(`${u.replace}: ${u[`well${S}`]}`)}">${esc(u.replace)}</button>
                <button class="kc-btn kc-btn--small" type="button" data-remove="${side}">×</button>
              </div>
            </div>
            <p class="kc-error" data-error="${side}" role="alert"></p>
            <input type="file" data-input="${side}" accept=".pdf,.docx,.txt,.md,.markdown,.text" hidden multiple />
          </section>`;
}

function render(p) {
  const u = p.ui;
  const url = ORIGIN + pathOf(p);
  const og = `${ORIGIN}/assets/og/og-studio-${p.seg === "ko" ? "ko" : "en"}-v3.png`;
  const links = (current, active) =>
    ALL.map((q) =>
      q === p
        ? `<span${active} aria-current="page">${q.label}</span>`
        : `<a href="${switchHref(q)}" hreflang="${q.lang}" lang="${q.lang}"${current}${current ? `="${q.seg || "en"}"` : ""}>${q.label}</a>`
    );
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${ORIGIN}/#organization`, name: "DevLuce Studio", url: `${ORIGIN}/`, logo: `${ORIGIN}/icon-512.png` },
      {
        "@type": "WebApplication",
        "@id": `${ORIGIN}/kasom-compare/#webtool`,
        name: "Kasom Compare",
        url,
        description: p.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and Web Workers",
        inLanguage: ALL.map((q) => q.lang),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@id": `${ORIGIN}/#organization` },
      },
    ],
  };
  const data = { lang: p.lang, count: p.count, ui: u, sample: SAMPLES[p.lang] };
  const toggle = (id, label, on) =>
    `<label class="kc-check"><input type="checkbox" data-option="${id}"${on ? " checked" : ""} /><span>${esc(label)}</span></label>`;

  return `<!DOCTYPE html>
<html lang="${p.lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="Content-Security-Policy" content="${CSP}" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}" />
  <meta name="color-scheme" content="light dark" />
  <meta name="theme-color" content="#f4f5f7" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#161719" media="(prefers-color-scheme: dark)" />
  <link rel="canonical" href="${url}" />
${ALL.map((q) => `  <link rel="alternate" hreflang="${q.lang}" href="${ORIGIN}${pathOf(q)}" />`).join("\n")}
  <link rel="alternate" hreflang="x-default" href="${ORIGIN}/kasom-compare/" />
  <script src="/kasom-compare/assets/referrer.js"></script>
  <script src="/studio-lang.js"></script>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${esc(p.title)}" />
  <meta property="og:description" content="${esc(p.description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:locale" content="${p.locale}" />
${ALL.filter((q) => q !== p).map((q) => `  <meta property="og:locale:alternate" content="${q.locale}" />`).join("\n")}
  <meta property="og:image" content="${og}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(p.title)}" />
  <meta name="twitter:description" content="${esc(p.description)}" />
  <meta name="twitter:image" content="${og}" />
  <link rel="stylesheet" href="/studio-shared.css" />
  <link rel="stylesheet" href="/kasom-compare/assets/kasom-compare.css" />
  <script type="application/ld+json">${json(ld)}</script>
</head>
<body class="kc">
  <a class="kc-skip" href="#tool">${esc(p.skip)}</a>
  <header class="kc-top">
    <div class="kc-wrap kc-top__row">
      <a class="kc-word" href="${pathOf(p)}${p.seg ? "" : "?lang=en"}">Kasom <b>Compare</b></a>
      <p class="kc-badge">${icon.shield}<span>${esc(p.badge)}</span></p>
      <details class="kc-lang">
        <summary aria-label="${esc(`${p.langLabel}: ${p.label}`)}">${p.label}</summary>
        <nav aria-label="${esc(p.langLabel)}">
          ${links("", "").join("\n          ")}
        </nav>
      </details>
    </div>
  </header>

  <main class="kc-wrap" id="main">
    <div class="kc-intro">
      <h1>${esc(p.h1)}</h1>
      <p>${esc(p.lead)}</p>
    </div>
    <noscript><p class="kc-note">${esc(p.noscript)}</p></noscript>

    <div class="kc-tool" id="tool" tabindex="-1">
      <div class="kc-tabs" role="tablist" aria-label="${esc(u.tabs)}">
        <button type="button" role="tab" id="tab-file" aria-controls="panel-file" aria-selected="true">${esc(u.tabFile)}</button>
        <button type="button" role="tab" id="tab-paste" aria-controls="panel-paste" aria-selected="false" tabindex="-1">${esc(u.tabPaste)}</button>
      </div>

      <div role="tabpanel" id="panel-file" aria-labelledby="tab-file">
        <div class="kc-wells">
          ${well("a", p)}
          ${well("b", p)}
        </div>
        <p class="kc-formats" id="formats">${esc(u.formats)}</p>
        <p class="kc-limits" id="limits">${esc(u.limits)}</p>
      </div>

      <div role="tabpanel" id="panel-paste" aria-labelledby="tab-paste" hidden>
        <div class="kc-wells">
${["a", "b"]
  .map(
    (s) => `          <div class="kc-paste">
            <label for="text-${s}">${esc(u[`well${s.toUpperCase()}`])}</label>
            <textarea id="text-${s}" rows="9" placeholder="${esc(u.placeholder)}" spellcheck="false" autocomplete="off"></textarea>
            <p class="kc-error" data-error="paste-${s}" role="alert"></p>
          </div>`
  )
  .join("\n")}
        </div>
        <div class="kc-center"><button class="kc-btn kc-btn--main" type="button" id="compare-text">${esc(u.compare)}</button></div>
      </div>

      <div class="kc-center"><button class="kc-btn kc-btn--sample" type="button" id="sample">${esc(u.sample)}</button></div>
      <div class="kc-status">
        <p id="status" role="status"></p>
        <button class="kc-btn kc-btn--small" type="button" id="cancel" hidden>${esc(u.cancel)}</button>
        <p class="kc-error" id="general-error" role="alert"></p>
      </div>
    </div>

    <section class="kc-result" id="result" aria-label="${esc(u.result)}" tabindex="-1" hidden>
      <div class="kc-bar">
        <div class="kc-sum">
          <p class="kc-sum__total" id="total"></p>
          <ul class="kc-sum__kinds">
            <li class="is-mod"><i aria-hidden="true">~</i>${esc(u.mod)} <b id="n-mod"></b></li>
            <li class="is-ins"><i aria-hidden="true">+</i>${esc(u.ins)} <b id="n-ins"></b></li>
            <li class="is-del"><i aria-hidden="true">−</i>${esc(u.del)} <b id="n-del"></b></li>
          </ul>
          <div class="kc-nav" id="nav">
            <button class="kc-btn kc-btn--icon" type="button" id="prev" aria-label="${esc(u.prev)}" title="${esc(u.prev)} (↑)">${icon.up}</button>
            <span id="position" aria-hidden="true"></span>
            <button class="kc-btn kc-btn--icon" type="button" id="next" aria-label="${esc(u.next)}" title="${esc(u.next)} (↓)">${icon.down}</button>
          </div>
          <button class="kc-btn kc-btn--small" type="button" id="copy">${esc(u.copy)}</button>
        </div>
        <div class="kc-opts">
          <fieldset class="kc-checks">
            <legend class="kc-sr">${esc(u.ignoreGroup)}</legend>
            ${toggle("ignoreHeaders", u.ignoreHeaders, true)}
            ${toggle("ignoreWhitespace", u.ignoreWhitespace, true)}
            ${toggle("ignorePunctuationCase", u.ignorePunct, false)}
          </fieldset>
          <fieldset class="kc-seg">
            <legend class="kc-sr">${esc(u.view)}</legend>
${["side", "unified", "only"]
  .map((v) => `            <label><input type="radio" name="view" value="${v}"${v === "side" ? " checked" : ""} /><span>${esc(u[v])}</span></label>`)
  .join("\n")}
          </fieldset>
        </div>
      </div>
      <p class="kc-sr" id="announce" role="status"></p>
      <div class="kc-zero" id="zero" hidden>
        <p><span aria-hidden="true">✓ </span><strong>${esc(u.zero)}</strong></p>
        <p>${esc(u.zeroNote)}</p>
      </div>
      <ul class="kc-notes" id="notes"></ul>
      <div class="kc-sheet">
        <div class="kc-sheet__head"><p id="head-a"></p><p id="head-b"></p></div>
        <div class="kc-doc" id="doc" role="region" aria-labelledby="head-a head-b" tabindex="0"></div>
      </div>

      <aside class="kc-cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">${esc(p.ctaTitle)}</h2>
          <p>${esc(p.ctaText)}</p>
        </div>
        <div class="kc-cta__act">
          <button class="kc-btn kc-btn--main" type="button" id="interest">${esc(p.ctaButton)}</button>
          <p id="interest-status" role="status"></p>
        </div>
      </aside>
    </section>

    <section class="kc-scope" aria-labelledby="scope">
      <h2 id="scope">${esc(p.scopeTitle)}</h2>
      <div>
        <ul class="is-yes">${p.scopeYes.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <ul class="is-no">${p.scopeNo.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
    </section>
  </main>

  <footer class="kc-foot site-footer">
    <div class="kc-wrap">
      <p class="kc-foot__privacy">${esc(p.privacy)}</p>
      <div class="kc-foot__series">
        <h2>${esc(p.series)}</h2>
        <ul>
          <li><a href="/kasom-redact/${p.seg ? `${p.seg}/` : "?lang=en"}"><b>Kasom Redact</b></a> <span>${esc(p.redact)}</span> <em>${esc(p.unreleased)}</em></li>
          <li><a href="/kasom-compress/${p.seg ? `${p.seg}/` : "?lang=en"}"><b>Kasom Compress</b></a> <span>${esc(p.compress)}</span> <em>${esc(p.unreleased)}</em></li>
        </ul>
      </div>
      <nav class="lang-switch lang-switch--footer" aria-label="${esc(p.langLabel)}">
        ${links(" data-lang-choice", ' class="is-active"').join("\n        ")}
      </nav>
      <p class="kc-foot__copy">© 2026 DevLuce Studio · <a href="/${p.seg ? `${p.seg}/` : "?lang=en"}">${esc(p.hub)}</a></p>
    </div>
  </footer>
  <script type="application/json" id="kc-data">${json(data)}</script>
  <script type="module" src="/kasom-compare/assets/app.js"></script>
</body>
</html>
`;
}

for (const p of ALL) {
  const file = path.join(OUT, p.seg, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(p), "utf8");
}
console.log(`Built ${ALL.length} /kasom-compare/ pages.`);
