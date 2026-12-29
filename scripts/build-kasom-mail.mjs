#!/usr/bin/env node
/** Builds the six /kasom-mail/ pages and their sample mails.
 *  Usage: node scripts/build-kasom-mail.mjs */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { PAGES } from "./i18n/kasom-mail.mjs";
import { sampleMail } from "./i18n/kasom-mail-samples.mjs";

const ORIGIN = "https://devluce-studio.web.app";
const OUT = path.join(process.cwd(), "firebase-hosting", "public", "kasom-mail");
const ALL = Object.values(PAGES);

// 'unsafe-inline' is for styles only: the locked mail frame inherits this policy, and mail formatting is inline CSS.
// Scripts, images, fonts and connections stay limited to this site, plus the one address of the anonymous counter.
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "worker-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self' https://firestore.googleapis.com",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const pathOf = (p) => `/kasom-mail/${p.seg ? `${p.seg}/` : ""}`;
// ?lang= stops /studio-lang.js from sending a visitor who picked English back to the browser language,
// without saving the choice in the browser.
const other = (tool, p) => `/${tool}${p.seg ? `${p.seg}/` : "?lang=en"}`;

const svg = (size, body) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const icon = {
  shield: svg(16, '<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z"/><path d="M9 12l2.2 2.2L15.3 10"/>'),
  mail: svg(44, '<rect x="3" y="5" width="18" height="14" rx="2.2"/><path d="M3.6 7l8.4 6 8.4-6"/>'),
  warn: svg(16, '<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.2v.1"/>'),
  blocked: svg(18, '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>'),
};

function render(p) {
  const u = p.ui;
  const url = ORIGIN + pathOf(p);
  const og = `${ORIGIN}/assets/og/og-studio-${p.seg === "ko" ? "ko" : "en"}-v3.png`;
  const links = (current, active) =>
    ALL.map((q) =>
      q === p
        ? `<span${active} aria-current="page">${q.label}</span>`
        : `<a href="${other("kasom-mail/", q)}" hreflang="${q.lang}" lang="${q.lang}"${current ? `${current}="${q.seg || "en"}"` : ""}>${q.label}</a>`
    );
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${ORIGIN}/#organization`, name: "DevLuce Studio", url: `${ORIGIN}/`, logo: `${ORIGIN}/icon-512.png` },
      {
        "@type": "WebApplication",
        "@id": `${ORIGIN}/kasom-mail/#webtool`,
        name: "Kasom Mail",
        url,
        description: p.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript and Web Workers",
        inLanguage: ALL.map((q) => q.lang),
        publisher: { "@id": `${ORIGIN}/#organization` },
      },
    ],
  };
  const keep = ["drop", "choose", "another", "sampleButton", "formats", "cancel", "sampleTag", "print", "view", "html", "text", "zip", "linksNote"];
  const strings = Object.fromEntries(Object.entries(u).filter(([k]) => !keep.includes(k) || k === "text"));
  const data = { lang: p.lang, count: p.count, ui: strings, sample: `/kasom-mail/assets/samples/${p.seg || "en"}.eml` };
  const tools = [["redact", "Kasom Redact", p.redact], ["compress", "Kasom Compress", p.compress], ["compare", "Kasom Compare", p.compare]];

  return `<!DOCTYPE html>
<html lang="${p.lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="Content-Security-Policy" content="${CSP}" />
  <meta http-equiv="x-dns-prefetch-control" content="off" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}" />
  <meta name="color-scheme" content="light dark" />
  <meta name="theme-color" content="#f4f5f7" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#161719" media="(prefers-color-scheme: dark)" />
  <link rel="canonical" href="${url}" />
${ALL.map((q) => `  <link rel="alternate" hreflang="${q.lang}" href="${ORIGIN}${pathOf(q)}" />`).join("\n")}
  <link rel="alternate" hreflang="x-default" href="${ORIGIN}/kasom-mail/" />
  <script src="/kasom-mail/assets/referrer.js"></script>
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
  <link rel="stylesheet" href="/kasom-mail/assets/kasom-mail.css" />
  <script type="application/ld+json">${json(ld)}</script>
</head>
<body class="km">
  <a class="km-skip" href="#tool">${esc(p.skip)}</a>
  <header class="km-top">
    <div class="km-wrap km-top__row">
      <a class="km-word" href="${other("kasom-mail/", p)}">Kasom <b>Mail</b></a>
      <p class="km-badge">${icon.shield}<span>${esc(p.badge)}</span></p>
      <details class="km-lang">
        <summary aria-label="${esc(`${p.langLabel}: ${p.label}`)}">${p.label}</summary>
        <nav aria-label="${esc(p.langLabel)}">
          ${links("", "").join("\n          ")}
        </nav>
      </details>
    </div>
  </header>

  <main class="km-wrap" id="main">
    <div class="km-intro">
      <h1>${esc(p.h1)}</h1>
      <p>${esc(p.lead)}</p>
    </div>
    <noscript><p class="km-note">${esc(p.noscript)}</p></noscript>

    <div id="workbench-tool"></div>
    <div class="km-tool" id="tool" tabindex="-1">
      <div class="km-drop">
        ${icon.mail}
        <h2>${esc(u.drop)}</h2>
        <div class="km-row">
          <button class="km-btn km-btn--main" type="button" id="choose" data-choose aria-describedby="formats">${esc(u.choose)}</button>
          <button class="km-btn km-btn--plain" type="button" data-sample>${esc(u.sampleButton)}</button>
        </div>
        <p class="km-small" id="formats">${esc(u.formats)}</p>
      </div>
      <input type="file" id="file" accept=".msg,.eml,.dat,.tnef,message/rfc822,application/vnd.ms-outlook,application/ms-tnef" hidden multiple />
      <div class="km-queue" id="queue-box" hidden>
        <h2 id="queue-title" tabindex="-1"></h2>
        <p class="km-small" id="queue-note"></p>
        <ul id="queue"></ul>
      </div>
      <div class="km-status">
        <p id="status" role="status"></p>
        <button class="km-btn km-btn--small" type="button" id="cancel" hidden>${esc(u.cancel)}</button>
      </div>
      <p class="km-error" id="error" role="alert"></p>
    </div>

    <article class="km-mail" id="mail" aria-labelledby="subject" tabindex="-1" hidden>
      <header class="km-head">
        <div class="km-head__title">
          <p class="km-tag" id="sample-tag" hidden>${esc(u.sampleTag)}</p>
          <h2 id="subject" dir="auto"></h2>
        </div>
        <div class="km-actions">
          <fieldset class="km-seg" id="view">
            <legend class="km-sr">${esc(u.view)}</legend>
            <label><input type="radio" name="view" value="html" checked /><span>${esc(u.html)}</span></label>
            <label><input type="radio" name="view" value="text" /><span>${esc(u.text)}</span></label>
          </fieldset>
          <button class="km-btn km-btn--small" type="button" id="print">${esc(u.print)}</button>
          <button class="km-btn km-btn--small" type="button" data-choose>${esc(u.another)}</button>
        </div>
        <dl id="fields"></dl>
      </header>
      <div class="km-blocked" id="blocked" hidden>${icon.blocked}<div><p id="blocked-images"></p><p id="blocked-other"></p></div></div>
      <ul class="km-notes" id="notes"></ul>
      <section class="km-files" id="files-box" aria-labelledby="files-title" hidden>
        <div class="km-files__bar">
          <h3 id="files-title"></h3>
          <button class="km-btn km-btn--small" type="button" id="zip">${esc(u.zip)}</button>
        </div>
        <ul id="files"></ul>
        <p class="km-small" id="files-status" role="status"></p>
      </section>
      <details class="km-links" id="links-box" hidden>
        <summary id="links-title"></summary>
        <p class="km-small">${esc(u.linksNote)}</p>
        <ul id="links"></ul>
        <p class="km-small" id="links-status" role="status"></p>
      </details>
      <div class="km-body">
        <div id="frame-box"></div>
        <pre id="text" dir="auto" tabindex="0" role="region" aria-label="${esc(u.frameTitle)}" hidden></pre>
      </div>
    </article>

    <section class="km-more" id="more" aria-labelledby="next" hidden>
      <h2 id="next">${esc(p.nextTitle)}</h2>
      <ul class="km-next">
${tools.map(([id, name, text]) => `        <li><a${id === "redact" ? ' id="redact"' : ""} href="${other(`kasom-${id}/`, p)}"><b>${name}</b><span>${esc(text)}</span></a></li>`).join("\n")}
      </ul>
      <aside class="km-cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">${esc(p.ctaTitle)}</h2>
          <p>${esc(p.ctaText)}</p>
        </div>
        <div class="km-cta__act">
          <button class="km-btn km-btn--main" type="button" id="interest">${esc(p.ctaButton)}</button>
          <p id="interest-status" role="status"></p>
        </div>
      </aside>
    </section>

    <div class="km-about">
      <section aria-labelledby="kinds">
        <h2 id="kinds">${esc(p.kindsTitle)}</h2>
        <dl>
${p.kinds.map(([name, text]) => `          <div><dt>${esc(name)}</dt><dd>${esc(text)}</dd></div>`).join("\n")}
        </dl>
      </section>
      <section aria-labelledby="safe">
        <h2 id="safe">${esc(p.safeTitle)}</h2>
        <ul>
${p.safe.map((s) => `          <li>${esc(s)}</li>`).join("\n")}
        </ul>
      </section>
    </div>
  </main>

  <footer class="km-foot site-footer">
    <div class="km-wrap">
      <p class="km-foot__privacy">${esc(p.privacy)}</p>
      <div class="km-foot__series">
        <h2>${esc(p.seriesTitle)}</h2>
        <ul>
${tools.map(([id, name]) => `          <li><a href="${other(`kasom-${id}/`, p)}">${name}</a></li>`).join("\n")}
        </ul>
      </div>
      <nav class="lang-switch lang-switch--footer" aria-label="${esc(p.langLabel)}">
        ${links(" data-lang-choice", ' class="is-active"').join("\n        ")}
      </nav>
      <p class="km-foot__copy">© 2026 DevLuce Studio · <a href="${other("", p)}">${esc(p.hub)}</a></p>
    </div>
  </footer>
  <div id="print-sheet"></div>
  <template id="warn-icon">${icon.warn}</template>
  <script type="application/json" id="km-data">${json(data)}</script>
  <script type="module" src="/kasom-mail/assets/app.js"></script>
</body>
</html>
`;
}

/* A 96-pixel mark for the invented company in the sample mails: two boards on a brown square. */
function logo() {
  const size = 96;
  const rows = Buffer.alloc(size * (size + 1));
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const board = (y >= 26 && y < 40 && x >= 18 && x < 78) || (y >= 54 && y < 68 && x >= 30 && x < 78) || (x >= 44 && x < 52 && y >= 18 && y < 78);
      rows[y * (size + 1) + 1 + x] = board ? 1 : 0;
    }
  const chunk = (type, body) => {
    const out = Buffer.concat([Buffer.alloc(4), Buffer.from(type), body, Buffer.alloc(4)]);
    out.writeUInt32BE(body.length, 0);
    out.writeUInt32BE(zlib.crc32(out.subarray(4, -4)), out.length - 4);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0);
  head.writeUInt32BE(size, 4);
  head.set([8, 3], 8);
  return Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), chunk("IHDR", head), chunk("PLTE", Buffer.from("6d4323f3d9a4", "hex")), chunk("IDAT", zlib.deflateSync(rows, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

const picture = logo();
fs.mkdirSync(path.join(OUT, "assets", "samples"), { recursive: true });
for (const p of ALL) {
  const file = path.join(OUT, p.seg, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(p), "utf8");
  fs.writeFileSync(path.join(OUT, "assets", "samples", `${p.seg || "en"}.eml`), sampleMail(p.lang, picture));
}
console.log(`Built ${ALL.length} /kasom-mail/ pages and sample mails.`);
