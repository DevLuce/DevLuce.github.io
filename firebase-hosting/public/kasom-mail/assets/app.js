/* Kasom Mail — the page: files in, one mail on screen, attachments and print out. Every value from a mail is set as text. */
import { count, countPageView } from "./analytics-cookieless.js";
import { LIMITS } from "./parse/limits.js";
import { isRisky } from "./parse/names.js";
import { cleanMail } from "./sanitize.js";
import { fillSheet } from "./sheet.js";

const $ = (id) => document.getElementById(id);
const data = JSON.parse($("km-data").textContent);
const { ui } = data;
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, k) => values[k]);
const number = new Intl.NumberFormat(data.lang);
const make = (tag, className, content) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (content !== undefined) e.textContent = content;
  return e;
};
const weight = (n) => {
  const [value, unit] = n >= 1024 * 1024 ? [n / 1024 / 1024, "MB"] : n >= 1024 ? [n / 1024, "KB"] : [n, "B"];
  return `${new Intl.NumberFormat(data.lang, { maximumFractionDigits: unit === "MB" ? 1 : 0 }).format(value)} ${unit}`;
};

let queue = [];
let job = null; // { worker, timer }
let turn = 0; // goes up with every file, so late answers are ignored
let mail = null; // the open mail, with .page from the sanitizer
let realOpened = false;
const addresses = new Set();
const keyOf = (file) => `${file.name}|${file.size}|${file.lastModified}`; // stays in this page's memory

/* ---------- Opening ---------- */

function stopJob() {
  if (!job) return;
  job.worker.terminate();
  clearTimeout(job.timer);
  job = null;
}

function closeMail() {
  stopJob();
  turn++;
  mail = null;
  for (const a of addresses) URL.revokeObjectURL(a);
  addresses.clear();
  emptySheet();
  $("mail").hidden = true;
  $("more").hidden = true;
  $("frame-box").replaceChildren();
  $("text").textContent = "";
  $("files").replaceChildren();
  $("links").replaceChildren();
  $("status").textContent = "";
  $("cancel").hidden = true;
  $("error").textContent = "";
}

function refuse(code, file, sample) {
  closeMail();
  $("error").textContent = ui.errors[code] || ui.errors.parse;
  if (sample || !file) return;
  const field = { encrypted: "err_encrypted", unsupported: "err_unsupported", too_large: "err_too_large", load: null }[code];
  if (field !== null) count(field || "err_parse", { oncePerPage: `error|${keyOf(file)}` });
}

function open(file, sample = false) {
  closeMail();
  markQueue(file);
  if (file.size > LIMITS.file) return refuse("too_large", file, sample);
  if (!file.size) return refuse("empty", file, sample);
  const mine = turn;
  $("status").textContent = ui.opening;
  $("cancel").hidden = false;
  const worker = new Worker("/kasom-mail/assets/worker.js", { type: "module" });
  job = { worker, timer: setTimeout(() => mine === turn && refuse("timeout", file, sample), LIMITS.timeout) };
  worker.onerror = (event) => {
    event.preventDefault();
    if (mine === turn) refuse(event.message ? "parse" : "load", file, sample);
  };
  worker.onmessage = ({ data: answer }) => {
    if (mine !== turn) return;
    stopJob();
    if (answer.error) return refuse(answer.error, file, sample);
    $("status").textContent = "";
    $("cancel").hidden = true;
    try {
      show(answer.mail, sample);
    } catch {
      return refuse("parse", file, sample);
    }
    if (sample) count("open_sample", { oncePerPage: "sample" });
    else {
      realOpened = true;
      count(`open_real_${mail.kind}`, { oncePerPage: `open|${keyOf(file)}` });
    }
  };
  worker.postMessage({ file });
}

$("cancel").addEventListener("click", () => {
  closeMail();
  markQueue(null);
  $("status").textContent = ui.canceled;
  (queue.length > 1 ? $("queue").querySelector("button") : $("choose")).focus();
});

async function openSample() {
  closeMail();
  queue = [];
  drawQueue();
  const mine = turn;
  $("status").textContent = ui.opening;
  try {
    const response = await fetch(data.sample);
    if (!response.ok) throw new Error();
    const file = new File([await response.arrayBuffer()], "sample.eml");
    if (mine === turn) open(file, true);
  } catch {
    if (mine === turn) refuse("load", null, true);
  }
}

/* ---------- Several files ---------- */

function take(files) {
  const list = [...files];
  if (!list.length) return;
  closeMail();
  queue = list.slice(0, LIMITS.files);
  drawQueue(list.length > LIMITS.files);
  if (queue.length === 1) open(queue[0]);
  else $("queue-title").focus();
}

function drawQueue(tooMany = false) {
  $("queue-box").hidden = queue.length < 2;
  $("queue-title").textContent = fill(ui.queueTitle, { n: number.format(queue.length) });
  $("queue-note").textContent = tooMany ? ui.tooMany : "";
  $("queue").replaceChildren(
    ...queue.map((file) => {
      const button = make("button", "km-file");
      button.type = "button";
      button.append(make("bdi", "", file.name), make("span", "", weight(file.size)));
      button.addEventListener("click", () => open(file));
      const li = make("li");
      li.append(button);
      return li;
    })
  );
}
function markQueue(file) {
  [...$("queue").querySelectorAll("button")].forEach((b, i) => (queue[i] === file ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
}

/* ---------- Showing ---------- */

const when = (m) => (m.date === null ? m.dateText : new Intl.DateTimeFormat(data.lang, { dateStyle: "full", timeStyle: "short" }).format(m.date) + ` (${new Intl.DateTimeFormat(data.lang, { timeZoneName: "short" }).formatToParts(m.date).find((p) => p.type === "timeZoneName").value})`);

function show(m, sample) {
  const page = m.html === null ? null : cleanMail(m.html, m.attachments);
  mail = { ...m, page, sample };
  if (m.html !== null && !page) mail.simplified = true;
  mail.text ??= page ? page.text : m.html === null ? "" : new DOMParser().parseFromString(m.html, "text/html").documentElement.textContent.slice(0, LIMITS.text);
  mail.fields = [[ui.from, m.from], [ui.to, m.to], [ui.cc, m.cc], [ui.date, when(m)]].filter(([, v]) => v);

  $("sample-tag").hidden = !sample;
  $("subject").textContent = m.subject || ui.noSubject;
  $("fields").replaceChildren(
    ...mail.fields.map(([name, value]) => {
      const row = make("div");
      const dd = make("dd", "", value);
      dd.dir = "auto";
      if (value.length > 100) dd.tabIndex = 0; // long lists scroll
      row.append(make("dt", "", name), dd);
      return row;
    })
  );

  const outside = page ? page.images + page.other : 0;
  $("blocked").hidden = !outside;
  $("blocked-images").textContent = page?.images ? fill(ui.blocked, { n: number.format(page.images) }) : "";
  $("blocked-other").textContent = page?.other ? fill(ui.blockedOther, { n: number.format(page.other) }) : "";

  const dated = mail.fields.some(([name]) => name === ui.date); // the calendar note points at the date line only when there is one
  const notes = [
    m.signed && ui.signed,
    m.special && ui.special[m.special === "calendar" && !dated ? "calendarNoDate" : m.special],
    m.damaged && ui.damaged,
    m.guessed && ui.guessed,
    mail.simplified && ui.simplified,
    m.cut && ui.cut,
    page?.skipped && ui.picturesSkipped,
  ].filter(Boolean);
  $("notes").replaceChildren(...notes.map((n) => make("li", "", n)));

  drawFiles();
  drawLinks(page?.links || []);
  $("view").hidden = !page;
  document.querySelector(`[name="view"][value="${page ? "html" : "text"}"]`).checked = true;
  $("text").textContent = mail.text || ui.noBody;
  drawFrame();
  setView();
  $("mail").hidden = false;
  $("more").hidden = false;
  $("mail").focus({ preventScroll: true });
  $("mail").scrollIntoView({ block: "start" });
}

function drawFrame() {
  if (!mail.page) return;
  const frame = make("iframe", "km-frame");
  // Empty on purpose: no scripts, no forms, no pop-ups, no same origin.
  frame.setAttribute("sandbox", "");
  frame.setAttribute("referrerpolicy", "no-referrer");
  frame.title = ui.frameTitle;
  frame.srcdoc = mail.page.frame;
  $("frame-box").replaceChildren(frame);
}
function setView() {
  const asText = !mail?.page || document.querySelector('[name="view"]:checked').value === "text";
  $("text").hidden = !asText;
  $("frame-box").hidden = asText;
}
$("view").addEventListener("change", setView);

/* ---------- Attachments ---------- */

const countDownload = () => mail.sample || count("attach_download", { oncePerPage: `attach|${turn}` });
function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  addresses.add(a.href);
  a.download = name;
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    addresses.delete(a.href);
  }, 60_000);
}

function drawFiles() {
  const list = mail.attachments;
  $("files-box").hidden = !list.length;
  $("files-title").textContent = fill(ui.files, { n: number.format(list.length) });
  const ready = list.filter((a) => a.bytes);
  $("zip").hidden = ready.length < 2;
  $("zip").disabled = false;
  $("files-status").textContent = "";
  $("files").replaceChildren(
    ...list.map((a) => {
      const li = make("li");
      const button = make("button", "km-chip");
      button.type = "button";
      const details = [a.bytes ? weight(a.size) : ui.missing, mail.page?.used.has(a) && ui.inBody].filter(Boolean).join(" · ");
      const label = make("span", "km-chip__text");
      label.append(make("bdi", "", a.name), make("small", "", details));
      button.append(label);
      if (isRisky(a.name)) {
        const warn = make("span", "km-chip__warn");
        warn.append($("warn-icon").content.cloneNode(true), make("span", "", ui.risky));
        label.append(warn);
      }
      if (!a.bytes) button.disabled = true;
      button.title = fill(ui.download, { name: a.name });
      button.addEventListener("click", () => {
        save(new Blob([a.bytes], { type: "application/octet-stream" }), a.name);
        countDownload();
      });
      li.append(button);
      return li;
    })
  );
}

$("zip").addEventListener("click", async () => {
  const mine = turn;
  $("zip").disabled = true;
  $("files-status").textContent = ui.zipping;
  try {
    const { Zip, ZipPassThrough } = await import("./vendor/fflate-0.8.4/fflate.mjs");
    if (mine !== turn) return;
    const parts = [];
    const zip = new Zip((error, chunk) => {
      if (error) throw error;
      parts.push(chunk);
    });
    for (const a of mail.attachments) {
      if (!a.bytes) continue;
      const entry = new ZipPassThrough(a.name);
      entry.mtime = mail.date !== null && mail.date > Date.UTC(1981, 0) && mail.date < Date.UTC(2099, 0) ? mail.date : Date.UTC(2000, 0);
      zip.add(entry);
      entry.push(a.bytes, true);
      await new Promise((ok) => setTimeout(ok)); // keeps the page responsive between files
      if (mine !== turn) return;
    }
    zip.end();
    save(new Blob(parts, { type: "application/octet-stream" }), "kasom-mail-attachments.zip");
    $("files-status").textContent = "";
    countDownload();
  } catch {
    if (mine === turn) $("files-status").textContent = ui.zipFailed;
  }
  if (mine === turn) $("zip").disabled = false;
});

/* ---------- Links, as text only ---------- */

function drawLinks(links) {
  const seen = new Map();
  for (const l of links) if (!seen.has(l.url)) seen.set(l.url, l);
  const list = [...seen.values()];
  $("links-box").hidden = !list.length;
  $("links-box").open = false;
  $("links-title").textContent = fill(ui.links, { n: number.format(list.length) });
  $("links").replaceChildren(
    ...list.slice(0, 200).map((l) => {
      const li = make("li");
      const text = make("div");
      text.append(make("b", "", l.host), make("code", "", l.url));
      if (l.text) text.prepend(make("bdi", "", l.text));
      const button = make("button", "km-btn km-btn--small", ui.copy);
      button.type = "button";
      button.setAttribute("aria-label", `${ui.copy}: ${l.host}`);
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(l.url);
          $("links-status").textContent = ui.copied;
        } catch {
          getSelection().selectAllChildren(text.querySelector("code"));
          $("links-status").textContent = ui.copyFailed;
        }
      });
      li.append(text, button);
      return li;
    })
  );
  $("links-status").textContent = "";
}

/* ---------- Print ---------- */

function emptySheet() {
  $("print-sheet").replaceChildren();
  document.body.classList.remove("is-printing");
}
function readySheet() {
  if (!mail) return;
  fillSheet($("print-sheet"), {
    subject: mail.subject || ui.noSubject, fields: mail.fields, page: mail.page?.page ?? null, text: mail.text || ui.noBody,
    files: mail.attachments.map((a) => `${a.name} (${a.bytes ? weight(a.size) : ui.missing})`), filesTitle: fill(ui.files, { n: number.format(mail.attachments.length) }),
  });
  document.body.classList.add("is-printing");
}
$("print").addEventListener("click", async () => {
  const mine = turn;
  readySheet();
  await Promise.all([...$("print-sheet").querySelectorAll("img")].map((img) => img.decode().catch(() => {})));
  if (mine !== turn) return;
  if (!mail.sample) count("print_pdf", { oncePerPage: `print|${turn}` });
  window.print();
});
addEventListener("beforeprint", () => $("print-sheet").firstChild || readySheet()); // also covers the browser's own print command
addEventListener("afterprint", emptySheet);

/* ---------- Choosing and dropping ---------- */

const input = $("file");
for (const b of document.querySelectorAll("[data-choose]")) b.addEventListener("click", () => input.click());
input.addEventListener("change", () => {
  take(input.files);
  input.value = "";
});
for (const b of document.querySelectorAll("[data-sample]")) b.addEventListener("click", openSample);

let over = 0;
const carriesFiles = (event) => [...(event.dataTransfer?.types || [])].includes("Files");
const lift = (on) => $("tool").classList.toggle("is-over", on);
addEventListener("dragenter", (event) => carriesFiles(event) && (event.preventDefault(), over++, lift(true)));
addEventListener("dragover", (event) => carriesFiles(event) && event.preventDefault());
addEventListener("dragleave", (event) => carriesFiles(event) && --over <= 0 && ((over = 0), lift(false)));
addEventListener("drop", (event) => {
  if (!carriesFiles(event)) return;
  event.preventDefault(); // anywhere on the page, or the browser would leave it to open the file
  over = 0;
  lift(false);
  take(event.dataTransfer.files);
});

/* ---------- Links to the other tools ---------- */

$("redact").addEventListener("click", () => realOpened && count("redact_cta_click", { oncePerPage: "redact" }));
$("interest").addEventListener("click", async () => {
  const button = $("interest");
  button.disabled = true;
  const ok = await count(realOpened ? `mac_click_real_${data.count}` : "mac_click_sample", { oncePerPage: "mac_interest_click" });
  // Says "recorded" only when it was. No second try: a lost reply could otherwise count twice.
  $("interest-status").textContent = ok ? `✓ ${ui.ctaDone}` : ui.ctaFail;
  button.hidden = ok;
});

/* ---------- Start ---------- */

document.addEventListener("click", (event) => {
  for (const menu of document.querySelectorAll(".km-lang[open]")) if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  for (const menu of document.querySelectorAll(".km-lang[open]")) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
addEventListener("pagehide", (event) => event.persisted || closeMail());
countPageView(data.count);
document.documentElement.dataset.ready = "";
