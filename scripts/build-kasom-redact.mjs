#!/usr/bin/env node
/** Builds the ten /kasom-redact/ pages: six languages of the tool, plus privacy and support in English and Korean.
 *  Usage: node scripts/build-kasom-redact.mjs */
import fs from "node:fs";
import path from "node:path";
import { PAGES } from "./i18n/kasom-redact.mjs";
import { SAMPLES } from "./i18n/kasom-redact-samples.mjs";
import { POLICIES } from "./i18n/kasom-redact-policies.mjs";

const ORIGIN = "https://devluce-studio.web.app";
const OUT = path.join(process.cwd(), "firebase-hosting", "public", "kasom-redact");
const ALL = Object.values(PAGES);
const READERS = [["en", "eng"], ["ko", "kor"], ["ja", "jpn"], ["es", "spa"], ["de", "deu"], ["zh-Hant", "chi_tra"]];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const pathOf = (p, section = "") => `/kasom-redact/${p.seg ? `${p.seg}/` : ""}${section ? `${section}/` : ""}`;
// ?lang= stops /studio-lang.js from sending a visitor who picked English back to the browser language,
// without saving the choice in the browser.
const english = (href) => `${href}?lang=en`;
const linkTo = (p, section) => (p.seg ? pathOf(p, section) : english(pathOf(p, section)));

const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "worker-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

const bytes = (...parts) => fs.statSync(path.join(OUT, "assets", "vendor", ...parts)).size;
const engine = bytes("tesseract.js-core-7.0.0", "tesseract-core-simd-lstm.js") + bytes("tesseract.js-core-7.0.0", "tesseract-core-simd-lstm.wasm");
const readMb = Object.fromEntries(READERS.map(([, code]) => [code, Math.ceil((engine + bytes("tesseract.js-data-1.0.0", `${code}.traineddata.gz`)) / 1e6)]));

const svg = (d, size = 18) => `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const icon = {
  shield: svg('<path d="M8 1.5 13.5 4v4c0 3.2-2.3 5.6-5.5 6.5C4.8 13.6 2.5 11.2 2.5 8V4z"/><path d="m5.6 8 1.7 1.7 3.2-3.4"/>', 14),
  page: '<svg viewBox="0 0 48 60" width="48" height="60" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 3h27l13 13v41H4z"/><path d="M31 3v13h13"/><path d="M12 27h24M12 47h14"/><path d="M12 37h24" stroke-width="7"/></svg>',
  left: svg('<path d="M10 3 5 8l5 5"/>'),
  right: svg('<path d="m6 3 5 5-5 5"/>'),
  undo: svg('<path d="M5.5 3 2.5 6l3 3"/><path d="M2.5 6H10a3.5 3.5 0 0 1 0 7H6"/>'),
  redo: svg('<path d="m10.5 3 3 3-3 3"/><path d="M13.5 6H6a3.5 3.5 0 0 0 0 7h4"/>'),
  plus: svg('<path d="M8 3v10M3 8h10"/>'),
  minus: svg('<path d="M3 8h10"/>'),
};
const tool = (id, name, picture) => `<button class="kr-btn kr-btn--icon" type="button" id="${id}" aria-label="${esc(name)}" title="${esc(name)}">${picture}</button>`;

/** Shared head and frame. `pages` are the versions of this page in other languages. */
function frame({ p, section = "", title, description, pages, ld, body, script = "", nav = "", skip = p.skip }) {
  const url = ORIGIN + pathOf(p, section);
  const og = `${ORIGIN}/assets/og/og-studio-${p.seg === "ko" ? "ko" : "en"}-v3.png`;
  const links = (current, active) =>
    pages.map((q) =>
      q === p
        ? `<span${active} aria-current="page">${q.label}</span>`
        : `<a href="${linkTo(q, section)}" hreflang="${q.lang}" lang="${q.lang}"${current}${current ? `="${q.seg || "en"}"` : ""}>${q.label}</a>`
    );
  const policy = p.seg === "ko" ? p : PAGES.en;
  return `<!DOCTYPE html>
<html lang="${p.lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="Content-Security-Policy" content="${CSP}" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="color-scheme" content="light dark" />
  <meta name="theme-color" content="#f4f5f7" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#161719" media="(prefers-color-scheme: dark)" />
  <link rel="canonical" href="${url}" />
${pages.map((q) => `  <link rel="alternate" hreflang="${q.lang}" href="${ORIGIN}${pathOf(q, section)}" />`).join("\n")}
  <link rel="alternate" hreflang="x-default" href="${ORIGIN}${pathOf(PAGES.en, section)}" />
  <script src="/studio-lang.js"></script>
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/kasom-redact-192.png" />
  <link rel="apple-touch-icon" sizes="512x512" href="/assets/icons/kasom-redact.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:locale" content="${p.locale}" />
${pages.filter((q) => q !== p).map((q) => `  <meta property="og:locale:alternate" content="${q.locale}" />`).join("\n")}
  <meta property="og:image" content="${og}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${og}" />
  <link rel="stylesheet" href="/studio-shared.css" />
  <link rel="stylesheet" href="/kasom-redact/assets/kasom-redact.css" />
  <script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", "@id": `${ORIGIN}/#organization`, name: "DevLuce Studio", url: `${ORIGIN}/`, logo: `${ORIGIN}/icon-512.png` }, ...ld] })}</script>
</head>
<body class="kr">
  <a class="kr-skip" href="#${section ? "main" : "tool"}">${esc(skip)}</a>
  <header class="kr-top">
    <div class="kr-wrap kr-top__row">
      <a class="kr-word" href="${linkTo(p)}">Kasom <b>Redact</b></a>
      ${nav || `<p class="kr-badge">${icon.shield}<span>${esc(p.badge)}</span></p>`}
      <details class="kr-lang">
        <summary aria-label="${esc(`${p.langLabel}: ${p.label}`)}">${p.label}</summary>
        <nav aria-label="${esc(p.langLabel)}">
          ${links("", "").join("\n          ")}
        </nav>
      </details>
    </div>
  </header>

${body}

  <footer class="kr-foot site-footer">
    <div class="kr-wrap">
      <p class="kr-foot__privacy">${esc(p.privacy)}</p>
      <div class="kr-foot__series">
        <h2>${esc(p.series)}</h2>
        <ul>
          <li><a href="${p.seg ? `/kasom-compress/${p.seg}/` : english("/kasom-compress/")}"><b>Kasom Compress</b></a> <span>${esc(p.compress)}</span></li>
          <li><a href="${p.seg ? `/kasom-compare/${p.seg}/` : english("/kasom-compare/")}"><b>Kasom Compare</b></a> <span>${esc(p.compare)}</span></li>
        </ul>
      </div>
      <nav class="lang-switch lang-switch--footer" aria-label="${esc(p.langLabel)}">
        ${links(" data-lang-choice", ' class="is-active"').join("\n        ")}
      </nav>
      <p class="kr-foot__copy">© 2026 DevLuce Studio · <a href="${p.seg ? `/${p.seg}/` : english("/")}">${esc(p.hub)}</a> · <a href="${linkTo(policy, "privacy")}"${policy === p ? "" : ' hreflang="en"'}>${esc(p.privacyLink)}</a> · <a href="${linkTo(policy, "support")}"${policy === p ? "" : ' hreflang="en"'}>${esc(p.supportLink)}</a></p>
    </div>
  </footer>${script}
</body>
</html>
`;
}

function toolPage(p) {
  const u = p.ui;
  const url = ORIGIN + pathOf(p);
  const shots = ["ko", "ja"].includes(p.lang) ? `-${p.lang}` : "";
  const langs = ALL.map((q) => q.lang);
  const publisher = { "@id": `${ORIGIN}/#organization` };
  const ld = [
    {
      "@type": "SoftwareApplication", "@id": `${ORIGIN}/kasom-redact/#app`, name: "Kasom Redact", alternateName: p.altName, operatingSystem: "macOS 14.0+",
      applicationCategory: "BusinessApplication", url, image: `${ORIGIN}/assets/icons/kasom-redact.png`, inLanguage: langs, publisher, description: p.about,
    },
    {
      "@type": "WebApplication", "@id": `${ORIGIN}/kasom-redact/#webtool`, name: p.toolName, url, description: p.description, applicationCategory: "BusinessApplication",
      operatingSystem: "All", browserRequirements: "Requires JavaScript and HTML5 Canvas", inLanguage: langs, publisher, featureList: [p.scopeWeb, u.badgePdf, p.badge],
    },
  ];
  const data = { ui: u, sample: `/kasom-redact/assets/samples/${SAMPLES[p.lang].file}.pdf`, readMb };
  const body = `  <main class="kr-wrap" id="main">
    <div class="kr-intro">
      <h1>${esc(p.h1)}</h1>
      <p>${esc(p.lead)}</p>
    </div>
    <noscript><p class="kr-note">${esc(p.noscript)}</p></noscript>

    <div id="workbench-tool"></div>
    <div class="kr-tool" id="tool" role="region" aria-label="${esc(p.toolName)}" tabindex="-1">
      <input type="file" id="file" accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp" hidden />
      <div class="kr-start" id="start">
        <div class="kr-drop-area">
          ${icon.page}
          <h2>${esc(u.drop)}</h2>
          <div class="kr-row">
            <button class="kr-btn kr-btn--main" type="button" data-choose aria-describedby="formats">${esc(u.choose)}</button>
            <button class="kr-btn" type="button" data-sample aria-describedby="sample-note">${esc(u.sampleButton)}</button>
          </div>
          <p class="kr-small" id="formats">${esc(u.formats)}</p>
          <p class="kr-small" id="sample-note">${esc(`${u.sampleButton}: ${u.sampleNote}`)}</p>
        </div>
      </div>
      <p class="kr-status" id="status" role="status"></p>
      <p class="kr-error" id="error" role="alert"></p>

      <div class="kr-editor" id="editor" role="group" aria-label="${esc(u.editor)}" tabindex="-1" hidden>
        <div class="kr-bar" role="group" aria-label="${esc(u.tools)}">
          <div class="kr-bar__group kr-pager" id="pager">${tool("prev", u.prev, icon.left)}<span id="page-no" role="status"></span>${tool("next", u.next, icon.right)}</div>
          <div class="kr-bar__group">${tool("undo", u.undo, icon.undo)}${tool("redo", u.redo, icon.redo)}</div>
          <div class="kr-bar__group">${tool("zoom-out", u.zoomOut, icon.minus)}${tool("zoom-in", u.zoomIn, icon.plus)}</div>
          <div class="kr-bar__group">
            <button class="kr-btn kr-btn--small" type="button" id="add">${esc(u.add)}</button>
            <button class="kr-btn kr-btn--small" type="button" id="delete">${esc(u.deleteBox)}</button>
          </div>
          <div class="kr-bar__group kr-bar__end"><button class="kr-btn kr-btn--small" type="button" data-choose>${esc(u.another)}</button></div>
        </div>
        <section class="kr-saved" id="saved" tabindex="-1" aria-labelledby="saved-title" hidden>
          <h2 id="saved-title">${esc(u.savedTitle)}</h2>
          <p class="kr-saved__badge" id="badge">${icon.shield}<span id="badge-text"></span></p>
          <p>${esc(u.badgeScope)}</p>
          <p class="kr-small" id="saved-file"></p>
          <a class="kr-btn kr-btn--small" id="again">${esc(u.again)}</a>
        </section>
        <p class="kr-note" id="left-out" hidden>${esc(u.leftOut)}</p>
        <div class="kr-desk">
          <div class="kr-view" id="view">
            <div class="kr-sheet" id="sheet"><div id="page"></div><div class="kr-layer" id="layer"></div></div>
            <p class="kr-hint">${esc(u.drawHint)}</p>
            <p class="kr-sr" id="box-help">${esc(u.boxHelp)}</p>
            <p class="kr-sr" id="announce" role="status"></p>
          </div>
          <div class="kr-side">
            <section aria-labelledby="finds-title">
              <h2 id="finds-title">${esc(u.suggestions)}</h2>
              <p class="kr-small">${esc(u.honest)} ${esc(u.pick)}</p>
              <p class="kr-small" id="none" hidden>${esc(u.none)}</p>
              <ul id="finds"></ul>
            </section>
            <section aria-labelledby="boxes-title">
              <h2 id="boxes-title">${esc(u.boxesTitle)}</h2>
              <p class="kr-small" id="box-count" role="status"></p>
              <p class="kr-small" id="no-boxes">${esc(u.noBoxes)}</p>
              <ul id="boxes"></ul>
              <fieldset class="kr-radios">
                <legend>${esc(u.color)}</legend>
                <label class="kr-radio"><input type="radio" name="color" value="black" checked autocomplete="off" />${esc(u.black)}</label>
                <label class="kr-radio"><input type="radio" name="color" value="white" autocomplete="off" />${esc(u.white)}</label>
              </fieldset>
            </section>
            <section aria-labelledby="read-heading">
              <h2 id="read-heading">${esc(u.readTitle)}</h2>
              <p class="kr-small">${esc(u.readHint)}</p>
              <label class="kr-field">${esc(u.readLang)}
                <select id="read-lang" autocomplete="off">${READERS.map(([lang, code]) => `<option value="${code}" lang="${lang}"${lang === p.lang ? " selected" : ""}>${PAGES[lang].label}</option>`).join("")}</select>
              </label>
              <p class="kr-small" id="read-size"></p>
              <p class="kr-small" id="read-korean" hidden>${esc(u.readKorean)}</p>
              <div class="kr-row">
                <button class="kr-btn kr-btn--small" type="button" id="read">${esc(u.read)}</button>
                <button class="kr-btn kr-btn--small" type="button" id="read-stop" hidden>${esc(u.stop)}</button>
              </div>
              <p class="kr-small" id="read-status" role="status"></p>
              <div class="kr-field" id="read-out" hidden>
                <label for="read-text" id="read-title"></label>
                <textarea class="kr-read-text" id="read-text" readonly spellcheck="false" autocomplete="off" aria-describedby="read-warn"></textarea>
                <p class="kr-small" id="read-warn">${esc(u.readWarn)}</p>
                <div class="kr-row"><button class="kr-btn kr-btn--small" type="button" id="copy">${esc(u.copy)}</button></div>
              </div>
            </section>
            <section class="kr-savebar"><button class="kr-btn kr-btn--main" type="button" id="review-button">${esc(u.reviewButton)}</button></section>
          </div>
        </div>
      </div>
    </div>

    <dialog class="kr-review" id="review" aria-labelledby="review-title">
      <div class="kr-review__box">
        <div class="kr-review__head">
          <h2 id="review-title">${esc(u.reviewTitle)}</h2>
          <p class="kr-small">${esc(u.reviewLead)} ${esc(u.honest)}</p>
          <p class="kr-warn" id="review-empty" hidden>${esc(u.reviewEmpty)}</p>
          <p class="kr-warn" id="review-open" hidden></p>
        </div>
        <div class="kr-review__body" id="review-body" tabindex="0" role="region" aria-labelledby="review-title"><div id="review-pages"></div></div>
        <div class="kr-review__foot">
          <p class="kr-status" id="review-status" role="status"></p>
          <p class="kr-error" id="review-error" role="alert"></p>
          <div class="kr-row">
            <button class="kr-btn" type="button" id="review-back">${esc(u.back)}</button>
            <button class="kr-btn kr-btn--main" type="button" id="save">${esc(u.save)}</button>
          </div>
        </div>
      </div>
    </dialog>

    <section class="kr-part" aria-labelledby="scope">
      <h2 id="scope">${esc(p.scopeTitle)}</h2>
      <div class="kr-scope">
        <div><h3>${esc(p.webTitle)}</h3><p>${esc(p.scopeWeb)}</p></div>
        <div><h3>${esc(p.macTitle)}</h3><p>${esc(p.scopeMac)}</p></div>
      </div>
    </section>

    <section class="kr-part kr-about" aria-labelledby="about">
      <img src="/assets/icons/kasom-redact-192.png" alt="" width="192" height="192" loading="lazy" decoding="async" />
      <div>
        <h2 id="about">${esc(p.aboutTitle)}</h2>
        <p>${esc(p.about)}</p>
        <p><span class="kr-soon">${esc(p.soon)}</span></p>
      </div>
    </section>

    <section class="kr-part" aria-labelledby="gallery">
      <h2 id="gallery">${esc(p.galleryTitle)}</h2>
      <p class="kr-small">${esc(p.galleryNote)}</p>
      <ul class="kr-shots">
${p.shots.map((s, i) => `        <li><img src="/assets/screens/kasom-redact${shots}-s${i + 1}.webp" alt="${esc(`${p.galleryTitle} ${i + 1}`)}" width="1600" height="1000" loading="lazy" decoding="async" /><p>${esc(s)}</p></li>`).join("\n")}
      </ul>
    </section>
  </main>`;
  const script = `
  <script type="application/json" id="kr-data">${json(data)}</script>
  <script type="module" src="/kasom-redact/assets/app.js"></script>`;
  return frame({ p, title: p.title, description: p.description, pages: ALL, ld, body, script });
}

function textPage(lang, section) {
  const p = PAGES[lang];
  const c = POLICIES[lang][section];
  const nav = `<nav class="kr-nav" aria-label="Kasom Redact"><a href="${linkTo(p)}">${esc(POLICIES[lang].toolLink)}</a>${["privacy", "support"].map((s) => `<a href="${linkTo(p, s)}"${s === section ? ' aria-current="page"' : ""}>${esc(POLICIES[lang][s].short)}</a>`).join("")}</nav>`;
  return frame({
    p, skip: POLICIES[lang].skip, section, title: c.title, description: c.description, pages: [PAGES.en, PAGES.ko], ld: [], nav,
    body: `  <main class="kr-wrap" id="main" tabindex="-1">\n    <article class="kr-text">\n${c.html.trim()}\n    </article>\n  </main>`,
  });
}

const write = (rel, html) => {
  const file = path.join(OUT, rel, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, "utf8");
};
for (const p of ALL) write(p.seg, toolPage(p));
for (const lang of ["en", "ko"]) for (const section of ["privacy", "support"]) write(path.join(PAGES[lang].seg, section), textPage(lang, section));
console.log(`Built ${ALL.length + 4} /kasom-redact/ pages.`);
