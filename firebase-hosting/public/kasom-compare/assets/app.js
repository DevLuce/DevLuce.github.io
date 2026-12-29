/* Kasom Compare — page logic. Document text only ever reaches the DOM through textContent. */
import { count, countPageView } from "./analytics-cookieless.js";
import { kindOf, MAX_BYTES } from "./extract.js";

const data = JSON.parse(document.getElementById("kc-data").textContent);
const ui = data.ui;
const $ = (id) => document.getElementById(id);
const all = (sel) => [...document.querySelectorAll(sel)];
const fill = (s, v = {}) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
const TIMEOUT_MS = 90_000;
const KINDS = ["eq", "mod", "ins", "del"];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- State (memory only, gone when the page closes) ---------- */

const files = { a: null, b: null }; // { file, kind, key }
let nextKey = 1;
let mode = null; // "file" | "paste" | "sample" of the comparison on screen
let inputs = null; // last inputs sent to the worker
let names = { a: "", b: "" };
let result = null;
let current = -1;
let realDone = false;
const donePairs = new Set();
const filePairs = new Set();
const interacted = new Set();

/* ---------- Anonymous counters: field names only ---------- */

const ERROR_FIELD = {
  scanned_pdf: "err_scanned_pdf",
  encrypted_pdf: "err_encrypted_pdf",
  unsupported: "err_unsupported",
  protected_docx: "err_unsupported",
  too_large: "err_too_large",
  too_long: "err_too_large",
  timeout: "err_too_large",
  parse: "err_parse",
  empty: "err_parse",
  encoding: "err_parse",
};

function countOnce(field) {
  if (interacted.has(field)) return;
  interacted.add(field);
  count(field);
}

// Replacing both files compares "new A with old B" for a moment. A result therefore counts once it has
// stayed for a few seconds (or the visitor leaves), and not if another file is picked before that.
let pendingCount = null;
function flushCount() {
  if (!pendingCount) return;
  clearTimeout(pendingCount.timer);
  const { args } = pendingCount;
  pendingCount = null;
  countComplete(...args);
}
function dropPendingCount() {
  if (pendingCount) clearTimeout(pendingCount.timer);
  pendingCount = null;
}
function completeLater(...args) {
  const [, , usedMode] = args;
  if (usedMode !== "sample") realDone = true;
  dropPendingCount();
  pendingCount = { args, timer: setTimeout(flushCount, 3000) };
}
window.addEventListener("pagehide", flushCount);

function countComplete(pair, total, usedMode) {
  const id = `${usedMode}|${pair}`;
  if (donePairs.has(id)) return; // same pair again (options changed): not a new comparison
  donePairs.add(id);
  if (usedMode === "sample") {
    count("complete_sample");
    return;
  }
  count(total === 0 ? "complete_real_0" : total <= 10 ? "complete_real_1_10" : "complete_real_11p");
  if (usedMode === "file") {
    filePairs.add(pair);
    if (filePairs.size === 2) count("multi_compare_session", { oncePerPage: "multi_compare_session" });
  }
}

/* ---------- Worker ---------- */

let worker = null;
let timer = 0;
let progressTimer = 0;

function stopWorker() {
  clearTimeout(timer);
  clearTimeout(progressTimer);
  if (worker) worker.terminate();
  worker = null;
}

function setBusy(text) {
  $("status").textContent = text;
  $("cancel").hidden = !text;
  $("tool").setAttribute("aria-busy", String(Boolean(text)));
}

function clearErrors() {
  for (const node of all(".kc-error")) node.textContent = "";
}

function showError(code, side) {
  const where = side && mode !== "sample" ? document.querySelector(`[data-error="${mode === "paste" ? "paste-" : ""}${side}"]`) : $("general-error");
  where.textContent = ui.errors[code] || ui.errors.parse;
  if (mode !== "sample") count(ERROR_FIELD[code] || "err_parse");
}

function run() {
  clearErrors();
  clearTimeout(timer);
  // A worker that is still busy is stopped, so an old result can never replace a newer one.
  if (!$("cancel").hidden) stopWorker();
  if (!worker) {
    worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
    worker.onmessage = onWorkerMessage;
    worker.onerror = (event) => {
      event.preventDefault();
      finishWithError("parse", null);
    };
  }
  setBusy(ui.comparing);
  timer = setTimeout(() => finishWithError("timeout", null), TIMEOUT_MS);
  const options = Object.fromEntries(all("[data-option]").map((box) => [box.dataset.option, box.checked]));
  worker.postMessage({ ...inputs, options });
}

function finishWithError(code, side) {
  stopWorker();
  setBusy("");
  hideResult();
  showError(code, side);
}

function onWorkerMessage({ data: msg }) {
  if (msg.type === "progress") {
    // At most five updates a second keeps screen readers and long PDFs calm.
    clearTimeout(progressTimer);
    const text = !msg.side ? ui.comparing : fill(ui.readingPages, { side: msg.side.toUpperCase(), page: msg.page, pages: msg.pages });
    progressTimer = setTimeout(() => setBusy(text), 200);
    return;
  }
  // pdf.js announces itself from the same worker; only our own messages count.
  if (msg.type !== "error" && msg.type !== "result") return;
  clearTimeout(timer);
  clearTimeout(progressTimer);
  if (msg.type === "error") {
    finishWithError(msg.code, msg.side);
    return;
  }
  setBusy("");
  const first = $("result").hidden;
  result = msg.result;
  showResult(first);
  completeLater(msg.pair, result.counts.total, mode);
}

$("cancel").addEventListener("click", () => {
  stopWorker();
  setBusy("");
  $("status").textContent = ui.canceled;
});

/* ---------- Input: files ---------- */

const size = (bytes) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024)).toLocaleString(data.lang)} KB`
    : `${(bytes / 1024 / 1024).toLocaleString(data.lang, { maximumFractionDigits: 1 })} MB`;

function paintWell(side) {
  const well = document.querySelector(`.kc-well[data-side="${side}"]`);
  const item = files[side];
  well.querySelector(".kc-well__empty").hidden = Boolean(item);
  well.querySelector(".kc-well__file").hidden = !item;
  if (!item) return;
  well.querySelector("[data-name]").textContent = item.file.name;
  well.querySelector("[data-meta]").textContent = size(item.file.size);
  well.querySelector("[data-remove]").setAttribute("aria-label", fill(ui.remove, { name: item.file.name }));
}

function addFiles(list, side) {
  const picked = [...list].slice(0, 2);
  if (!picked.length) return;
  dropPendingCount();
  mode = "file";
  clearErrors();
  const other = side === "a" ? "b" : "a";
  const targets = picked.length === 2 ? ["a", "b"] : [side];
  picked.forEach((file, i) => {
    const target = targets[i] || other;
    const kind = kindOf(file.name);
    const problem = !kind ? "unsupported" : file.size > MAX_BYTES ? "too_large" : file.size === 0 ? "empty" : null;
    files[target] = problem ? null : { file, kind, key: nextKey++ };
    if (kind) countOnce(`interact_real_${kind}`);
    paintWell(target);
    if (problem) {
      hideResult();
      showError(problem, target);
    }
  });
  if (files.a && files.b) compareFiles();
  else if (inputs) hideResult();
}

function compareFiles() {
  mode = "file";
  inputs = { a: { ...files.a }, b: { ...files.b } };
  names = { a: files.a.file.name, b: files.b.file.name };
  run();
}

for (const button of all("[data-choose]")) {
  button.addEventListener("click", () => {
    dropPendingCount();
    document.querySelector(`[data-input="${button.dataset.choose}"]`).click();
  });
}
for (const input of all("[data-input]")) {
  input.addEventListener("change", () => {
    addFiles(input.files, input.dataset.input);
    input.value = ""; // choosing the same file again must fire "change"
  });
}
for (const button of all("[data-remove]")) {
  button.addEventListener("click", () => {
    const side = button.dataset.remove;
    stopWorker();
    setBusy("");
    files[side] = null;
    paintWell(side);
    clearErrors();
    hideResult();
    document.querySelector(`.kc-well[data-side="${side}"] .kc-well__empty [data-choose]`).focus();
  });
}
for (const well of all(".kc-well")) {
  let depth = 0;
  const mark = (on) => well.classList.toggle("is-over", on);
  well.addEventListener("dragenter", () => mark(++depth > 0));
  well.addEventListener("dragleave", () => mark(--depth > 0));
  well.addEventListener("drop", (event) => {
    depth = 0;
    mark(false);
    addFiles(event.dataTransfer.files, well.dataset.side);
  });
}
// A file dropped beside a well must not make the browser open it and leave the page.
for (const type of ["dragover", "drop"]) window.addEventListener(type, (event) => event.preventDefault());

/* ---------- Input: pasted text and sample ---------- */

$("compare-text").addEventListener("click", () => {
  flushCount();
  mode = "paste";
  countOnce("interact_real_paste");
  inputs = { a: { text: $("text-a").value, key: nextKey++ }, b: { text: $("text-b").value, key: nextKey++ } };
  names = { a: "", b: "" };
  run();
});

$("sample").addEventListener("click", () => {
  flushCount();
  mode = "sample";
  countOnce("interact_sample");
  inputs = { a: { text: data.sample.a, key: "sample-a" }, b: { text: data.sample.b, key: "sample-b" } };
  names = { a: ui.sampleA, b: ui.sampleB };
  run();
});

const tabs = [$("tab-file"), $("tab-paste")];
function selectTab(tab) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    $(t.getAttribute("aria-controls")).hidden = !on;
  }
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const other = tabs[1 - i];
    selectTab(other);
    other.focus();
  });
});

for (const box of all("[data-option]")) {
  box.addEventListener("change", () => {
    if (inputs) run();
  });
}

/* ---------- Result ---------- */

const view = () => document.querySelector('[name="view"]:checked').value;
const number = (n) => n.toLocaleString(data.lang);

function hideResult() {
  $("result").hidden = true;
  $("doc").replaceChildren();
  result = null;
  paintRun++;
}

function showResult(scroll) {
  const { counts } = result;
  $("total").textContent = fill(ui.total, { n: number(counts.total) });
  for (const kind of ["mod", "ins", "del"]) $(`n-${kind}`).textContent = number(counts[kind]);
  $("zero").hidden = counts.total !== 0;
  $("nav").hidden = counts.total === 0;
  $("copy").hidden = counts.total === 0;
  $("head-a").textContent = `A · ${names.a || ui.wellA}`;
  $("head-b").textContent = `B · ${names.b || ui.wellB}`;

  const notes = [];
  if (result.removed[0] + result.removed[1]) notes.push(fill(ui.nHeaders, { a: number(result.removed[0]), b: number(result.removed[1]) }));
  result.lowText.forEach((pages, i) => {
    const shown = pages.slice(0, 20).join(", ") + (pages.length > 20 ? "…" : "");
    if (pages.length) notes.push(fill(ui.nLow, { side: "AB"[i], pages: shown }));
  });
  if (result.approximate) notes.push(ui.nApprox);
  if (result.truncated) notes.push(fill(ui.nTruncated, { n: number(result.changes.length) }));
  $("notes").replaceChildren(...notes.map((n) => el("li", "", n)));

  $("result").hidden = false;
  current = -1;
  $("position").textContent = fill(ui.position, { i: "–", n: number(result.changes.length) });
  $("announce").textContent = counts.total ? $("total").textContent : ui.zero;
  paint();
  if (scroll) {
    $("result").focus({ preventScroll: true });
    $("result").scrollIntoView({ block: "start", behavior: motion() });
  }
}

const motion = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

/** One edit. Kind is given by element (del/ins), sign, number and hidden label, never by color alone. */
function mark(seg, side) {
  const kind = KINDS[seg.k];
  const node = el(side === "a" ? "del" : "ins", `kc-c is-${kind}`);
  node.dataset.h = seg.h;
  const label = `${ui[kind]} ${seg.h + 1}${kind === "mod" ? `, ${side === "a" ? ui.before : ui.after}` : ""}: `;
  node.append(el("span", "kc-sr", label));
  const badge = el("span", "kc-c__n", `${{ mod: "~", ins: "+", del: "−" }[kind]}${seg.h + 1}`);
  badge.setAttribute("aria-hidden", "true");
  const [, lead, body] = /^(\s*)([\s\S]*)$/.exec(seg[side]);
  node.append(badge, el("span", "kc-c__t", body));
  return lead ? [document.createTextNode(lead), node] : [node];
}

function trimEqual(text, isFirst, isLast) {
  const CONTEXT = 60;
  if (text.length <= CONTEXT * 2) return text;
  const head = isFirst ? "" : text.slice(0, CONTEXT);
  const tail = isLast ? "" : text.slice(-CONTEXT);
  return `${head}…${tail}`;
}

function rowNodes(row, how) {
  const cell = (side, segs, cls) => {
    const node = el("div", cls);
    node.lang = "";
    segs.forEach((seg, i) => {
      if (seg.k === 0) {
        const text = seg[side];
        node.append(how === "only" ? trimEqual(text, i === 0, i === segs.length - 1) : text);
      } else if (seg[side]) node.append(...mark(seg, side));
    });
    return node;
  };
  const wrap = el("div", "kc-row");
  if (how === "side" || (how === "only" && !narrow.matches)) {
    wrap.append(cell("a", row.s, "kc-cell"), cell("b", row.s, "kc-cell"));
    return wrap;
  }
  const node = el("div", "kc-cell");
  node.lang = "";
  row.s.forEach((seg, i) => {
    if (seg.k === 0) node.append(how === "only" ? trimEqual(seg.b, i === 0, i === row.s.length - 1) : seg.b);
    else {
      if (seg.a) node.append(...mark(seg, "a"));
      if (seg.a && seg.b) node.append(" ");
      if (seg.b) node.append(...mark(seg, "b"));
    }
  });
  wrap.append(node);
  return wrap;
}

const narrow = matchMedia("(max-width: 719px)");
let paintRun = 0;
let paintAll = () => {};

/** Paints rows in slices so a 150-page result does not freeze the page. */
function paint() {
  const id = ++paintRun;
  const how = view();
  const rows = how === "only" ? result.rows.filter((r) => r.s.some((s) => s.k)) : result.rows;
  const doc = $("doc");
  doc.dataset.view = how === "only" && narrow.matches ? "unified" : how;
  $("head-b").hidden = false;
  doc.replaceChildren();
  doc.scrollTop = 0;
  doc.parentElement.hidden = rows.length === 0;
  let at = 0;
  const slice = (n) => {
    const part = document.createDocumentFragment();
    for (const end = Math.min(rows.length, at + n); at < end; at++) part.append(rowNodes(rows[at], how));
    doc.append(part);
  };
  paintAll = () => slice(rows.length);
  slice(150);
  const more = () => {
    if (id !== paintRun || at >= rows.length) return;
    slice(300);
    setTimeout(more, 0);
  };
  setTimeout(more, 0);
}

for (const radio of all('[name="view"]')) radio.addEventListener("change", () => result && (paint(), current >= 0 && go(0)));
narrow.addEventListener("change", () => result && paint());

function go(step) {
  const n = result ? result.changes.length : 0;
  if (!n) return;
  current = current < 0 ? (step < 0 ? n - 1 : 0) : (current + step + n) % n;
  const find = () => $("doc").querySelectorAll(`[data-h="${current}"]`);
  let nodes = find();
  if (!nodes.length) {
    paintAll();
    nodes = find();
  }
  for (const old of all(".kc-c.is-current")) old.classList.remove("is-current");
  for (const node of nodes) node.classList.add("is-current");
  const doc = $("doc");
  if (nodes.length) {
    const box = nodes[0].getBoundingClientRect();
    const frame = doc.getBoundingClientRect();
    doc.scrollBy({ top: box.top - frame.top - frame.height / 3, behavior: motion() });
    // The marked place ends up a third of the way down the document; bring that part of the page into view.
    const spot = frame.top + frame.height / 3;
    if (spot < 0 || spot > innerHeight - 80) $("result").scrollIntoView({ block: "start", behavior: motion() });
  }
  const change = result.changes[current];
  $("position").textContent = fill(ui.position, { i: number(current + 1), n: number(n) });
  $("announce").textContent = fill(ui.showing, { i: current + 1, n, what: describe(change) });
}

$("prev").addEventListener("click", () => go(-1));
$("next").addEventListener("click", () => go(1));
$("nav").addEventListener("keydown", (event) => {
  const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
  if (!step) return;
  event.preventDefault();
  go(step);
});

function describe({ kind, a, b }) {
  return `${ui[kind]}: ${[a, b].filter(Boolean).map((s) => `“${s}”`).join(" → ")}`;
}

let copyTimer = 0;
$("copy").addEventListener("click", async () => {
  const { counts, changes } = result;
  const text = [
    `Kasom Compare — ${fill(ui.total, { n: number(counts.total) })} (${["mod", "ins", "del"].map((k) => `${ui[k]} ${number(counts[k])}`).join(" · ")})`,
    `A: ${names.a || ui.wellA}`,
    `B: ${names.b || ui.wellB}`,
    "",
    ...changes.map((c, i) => `${i + 1}. ${describe(c)}`),
    ...(result.truncated ? ["", fill(ui.nTruncated, { n: number(changes.length) })] : []),
  ].join("\n");
  let message = ui.copied;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    message = ui.copyFailed;
  }
  $("announce").textContent = message;
  $("copy").textContent = message === ui.copied ? `✓ ${message}` : message;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => ($("copy").textContent = ui.copy), 2500);
});

/* ---------- Mac interest ---------- */

$("interest").addEventListener("click", async () => {
  const button = $("interest");
  button.disabled = true;
  flushCount();
  const ok = await count(realDone ? `mac_click_real_${data.count}` : "mac_click_sample", { oncePerPage: "mac_interest_click" });
  // Says "recorded" only when it was. No second try: a lost reply could otherwise count twice.
  $("interest-status").textContent = ok ? `✓ ${ui.ctaDone}` : ui.ctaFail;
  button.hidden = ok;
});

/* ---------- Start ---------- */

if (narrow.matches) document.querySelector('[name="view"][value="unified"]').checked = true;

document.addEventListener("click", (event) => {
  for (const menu of all(".kc-lang[open]")) if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  for (const menu of all(".kc-lang[open]")) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

if (new URLSearchParams(location.search).get("dev") === "1") {
  // Keeps our own visits out of the counters when switching languages.
  for (const link of all('a[href^="/kasom-compare/"]')) link.search = `${link.search ? `${link.search}&` : "?"}dev=1`;
}

countPageView(data.count);
