/* Kasom Redact — page logic. Everything lives in memory and is gone when the page closes. File names and document text
 * reach the page only through textContent and value, and never the address, the console or an error message. */
import { openFile, OpenError } from "./open.js";
import { toLines, findPrivate } from "./find.js";
import { bakePixels, PdfWriter, writePng } from "./save.js";
import { checkPdf, checkPng } from "./check.js";
import { canRead, readPage, stopReading } from "./ocr.js";

const { ui, sample, readMb } = JSON.parse(document.getElementById("kr-data").textContent);
const $ = (id) => document.getElementById(id);
const all = (sel) => [...document.querySelectorAll(sel)];
const fill = (s, v = {}) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
const pause = () => new Promise((ok) => setTimeout(ok));

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- State ---------- */

let doc = null; // { kind, left, pages: [{ canvas, width, height, points, finds, read }] }
let boxes = []; // { id, page, x, y, w, h, find } in page pixels
let color = "black";
let page = 0;
let zoom = 1;
let selected = null;
let past = [];
let future = [];
let nextId = 1;
let job = 0; // a newer open or save makes older ones stop
let saved = null; // { url, name }
let unsaved = false;
let saving = false;

const boxById = (id) => boxes.find((b) => b.id === id);
const pageBoxes = (n) => boxes.filter((b) => b.page === n);
const isOn = (find) => boxes.some((b) => b.find === find.id);

function change(edit) {
  past.push(boxes);
  if (past.length > 200) past.shift();
  future = [];
  boxes = edit(boxes);
  edited();
}
function step(from, to) {
  if (!from.length) return;
  to.push(boxes);
  boxes = from.pop();
  if (!boxById(selected)) selected = null;
  edited();
}
const undo = () => step(past, future);
const redo = () => step(future, past);

function edited() {
  unsaved = true;
  dropSaved();
  draw();
}

/** The badge describes one finished file. After any edit it would describe the wrong one. */
function dropSaved() {
  if (saved) URL.revokeObjectURL(saved.url);
  saved = null;
  $("saved").hidden = true;
}

/* ---------- Opening ---------- */

function showError(text) {
  $("error").textContent = text;
}

async function open(file) {
  const mine = ++job;
  stopReading();
  showError("");
  $("status").textContent = ui.opening;
  $("tool").setAttribute("aria-busy", "true");
  await pause();
  try {
    const next = await openFile(file, (n, total) => mine === job && ($("status").textContent = fill(ui.finding, { n, total })));
    if (mine !== job) return;
    next.pages.forEach((p, n) => {
      p.read = [];
      p.finds = findPrivate(toLines(p.chars)).map((f, i) => ({ ...f, id: `${n}-${i}`, page: n }));
      p.chars = null;
    });
    dropSaved();
    doc = next;
    boxes = [];
    past = [];
    future = [];
    page = 0;
    zoom = 1;
    selected = null;
    unsaved = false;
    $("start").hidden = true;
    $("editor").hidden = false;
    $("left-out").hidden = !doc.left;
    $("read-status").textContent = "";
    draw();
    $("status").textContent = "";
    $("editor").focus({ preventScroll: true });
    $("tool").scrollIntoView({ block: "start" });
  } catch (e) {
    if (mine !== job) return;
    $("status").textContent = "";
    const code = e instanceof OpenError ? e.code : "damaged";
    showError(fill(ui.errors[code], e.info));
  } finally {
    if (mine === job) $("tool").removeAttribute("aria-busy");
  }
}

function openList(files) {
  if (!files.length) return;
  if (files.length > 1) return showError(ui.errors.oneFile);
  open(files[0]);
}

async function openSample() {
  const mine = ++job;
  showError("");
  $("status").textContent = ui.opening;
  try {
    const res = await fetch(sample);
    if (!res.ok) throw new Error();
    const blob = await res.blob();
    if (mine === job) await open(new File([blob], "sample.pdf"));
  } catch {
    if (mine !== job) return;
    $("status").textContent = "";
    showError(ui.errors.load);
  }
}

/* ---------- Drawing the editor ---------- */

const kindName = (kind) => ui[kind];
const boxName = (b) => {
  const list = pageBoxes(b.page);
  const find = b.find && doc.pages[b.page].finds.find((f) => f.id === b.find);
  const name = fill(ui.boxName, { i: list.indexOf(b) + 1, page: b.page + 1 });
  return find ? `${name}: ${kindName(find.kind)}` : name;
};

function place(node, p, x, y, w, h) {
  node.style.left = `${(x / p.width) * 100}%`;
  node.style.top = `${(y / p.height) * 100}%`;
  node.style.width = `${(w / p.width) * 100}%`;
  node.style.height = `${(h / p.height) * 100}%`;
}

function draw() {
  if (!doc) return;
  const p = doc.pages[page];
  const sheet = $("sheet");
  if ($("page").firstChild !== p.canvas) $("page").replaceChildren(p.canvas);
  p.canvas.setAttribute("role", "img");
  p.canvas.setAttribute("aria-label", fill(ui.pageName, { n: page + 1, total: doc.pages.length }));
  sheet.style.aspectRatio = `${p.width} / ${p.height}`;
  sheet.style.setProperty("--zoom", zoom);
  sheet.style.setProperty("--ratio", p.width / p.height);
  sheet.dataset.color = color;

  const focused = document.activeElement?.dataset?.box;
  $("layer").replaceChildren(
    ...p.finds
      .filter((f) => !isOn(f))
      .map((f) => {
        const node = el("div", "kr-find");
        node.dataset.find = f.id;
        place(node, p, f.box[0], f.box[1], f.box[2] - f.box[0], f.box[3] - f.box[1]);
        return node;
      }),
    ...pageBoxes(page).map((b) => {
      const node = el("div", "kr-box");
      node.dataset.box = b.id;
      node.tabIndex = 0;
      node.setAttribute("role", "group");
      node.setAttribute("aria-label", boxName(b));
      node.setAttribute("aria-describedby", "box-help");
      if (b.id === selected) {
        node.classList.add("is-selected");
        for (const corner of ["nw", "ne", "sw", "se"]) node.append(Object.assign(el("i"), { className: `kr-grip is-${corner}` }));
        node.querySelectorAll(".kr-grip").forEach((g, i) => (g.dataset.grip = ["nw", "ne", "sw", "se"][i]));
      }
      place(node, p, b.x, b.y, b.w, b.h);
      return node;
    })
  );
  if (focused) document.querySelector(`[data-box="${focused}"]`)?.focus({ preventScroll: true });

  const many = doc.pages.length > 1;
  $("pager").hidden = !many;
  $("page-no").textContent = `${page + 1} / ${doc.pages.length}`;
  $("prev").disabled = page === 0;
  $("next").disabled = page === doc.pages.length - 1;
  $("undo").disabled = !past.length;
  $("redo").disabled = !future.length;
  $("delete").disabled = !boxById(selected);
  $("zoom-out").disabled = zoom === 1;
  $("zoom-in").disabled = zoom === 4;
  drawFinds();
  drawBoxList();
  drawRead();
}

/** Rebuilds a list but keeps keyboard focus on the same entry. */
function refill(list, items) {
  const key = list.contains(document.activeElement) ? document.activeElement.dataset.key : null;
  list.replaceChildren(...items);
  if (key) list.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
}

function drawFinds() {
  const finds = doc.pages.flatMap((p) => p.finds);
  $("none").hidden = finds.length > 0;
  refill(
    $("finds"),
    finds.map((f) => {
      const item = el("li");
      const label = el("label", "kr-pick");
      const input = el("input");
      input.type = "checkbox";
      input.checked = isOn(f);
      input.dataset.key = input.dataset.pick = f.id;
      const words = el("span");
      words.append(el("small", "", `${kindName(f.kind)} · ${fill(ui.pageShort, { n: f.page + 1 })}`), el("b", "", f.text));
      label.append(input, words);
      item.append(label);
      return item;
    })
  );
}

function drawBoxList() {
  $("box-count").textContent = fill(ui.boxCount, { n: boxes.length });
  $("no-boxes").hidden = boxes.length > 0;
  refill(
    $("boxes"),
    doc.pages.flatMap((_, n) =>
      pageBoxes(n).map((b) => {
        const item = el("li");
        const go = el("button", "kr-link", boxName(b));
        go.type = "button";
        go.dataset.go = b.id;
        go.dataset.key = `go-${b.id}`;
        const drop = el("button", "kr-drop", "×");
        drop.type = "button";
        drop.dataset.drop = b.id;
        drop.dataset.key = `drop-${b.id}`;
        drop.setAttribute("aria-label", `${ui.deleteBox}: ${boxName(b)}`);
        item.append(go, drop);
        return item;
      })
    )
  );
}

function toggleFind(id) {
  const f = doc.pages.flatMap((p) => p.finds).find((x) => x.id === id);
  if (!f) return;
  if (isOn(f)) return change((list) => list.filter((b) => b.find !== id));
  const p = doc.pages[f.page];
  const x = clamp(f.box[0], 0, p.width);
  const y = clamp(f.box[1], 0, p.height);
  change((list) => [...list, { id: nextId++, page: f.page, find: id, x, y, w: clamp(f.box[2], 0, p.width) - x, h: clamp(f.box[3], 0, p.height) - y }]);
}

function goTo(n) {
  page = clamp(n, 0, doc.pages.length - 1);
  selected = null;
  $("read-status").textContent = "";
  draw();
}

function removeBox(id) {
  const at = boxes.findIndex((b) => b.id === id);
  if (at < 0) return;
  if (selected === id) selected = null;
  change((list) => list.filter((b) => b.id !== id));
  $("announce").textContent = ui.deleted;
}

/* ---------- Pointer: draw, move, resize ---------- */

const least = (p) => Math.max(4, (6 * p.width) / Math.max(1, $("layer").clientWidth));
let drag = null;

$("layer").addEventListener("pointerdown", (e) => {
  if (!doc || drag || (e.pointerType === "mouse" && e.button !== 0) || !e.isPrimary) return;
  const p = doc.pages[page];
  const r = $("layer").getBoundingClientRect();
  const at = (ev) => [clamp(((ev.clientX - r.left) / r.width) * p.width, 0, p.width), clamp(((ev.clientY - r.top) / r.height) * p.height, 0, p.height)];
  const owner = e.target.closest("[data-box]");
  const box = owner && boxById(+owner.dataset.box);
  drag = { id: e.pointerId, p, at, start: at(e), grip: e.target.dataset.grip, box, find: e.target.dataset.find, before: boxes, moved: false, x: e.clientX, y: e.clientY };
  $("layer").setPointerCapture(e.pointerId);
  if (box) {
    e.preventDefault();
    if (selected !== box.id) {
      selected = box.id;
      draw();
    }
    document.querySelector(`[data-box="${box.id}"]`).focus({ preventScroll: true });
  }
});

$("layer").addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4) return;
  drag.moved = true;
  const { p, start, box, grip } = drag;
  const now = drag.at(e);
  let next;
  if (box && !grip) {
    next = { ...box, x: clamp(box.x + now[0] - start[0], 0, p.width - box.w), y: clamp(box.y + now[1] - start[1], 0, p.height - box.h) };
  } else {
    // Resizing is drawing again from the opposite corner.
    const from = box ? [grip.includes("w") ? box.x + box.w : box.x, grip.includes("n") ? box.y + box.h : box.y] : start;
    next = { ...(box || { id: 0, page }), x: Math.min(from[0], now[0]), y: Math.min(from[1], now[1]), w: Math.abs(now[0] - from[0]), h: Math.abs(now[1] - from[1]) };
  }
  drag.next = next;
  boxes = box ? drag.before.map((b) => (b === box ? next : b)) : [...drag.before, next];
  if (!box) selected = 0;
  draw();
});

function endDrag(e, keep) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag;
  drag = null;
  boxes = d.before;
  if (keep && d.moved && d.next) {
    const size = least(d.p);
    if (d.next.w >= size && d.next.h >= size) {
      const done = d.box ? d.next : { ...d.next, id: nextId++ };
      selected = done.id;
      return change((list) => (d.box ? list.map((b) => (b === d.box ? done : b)) : [...list, done]));
    }
  } else if (keep && d.find) return toggleFind(d.find);
  if (!d.box) selected = null;
  draw();
}
$("layer").addEventListener("pointerup", (e) => endDrag(e, true));
$("layer").addEventListener("pointercancel", (e) => endDrag(e, false));

/* ---------- Keyboard ---------- */

$("layer").addEventListener("focusin", (e) => {
  const id = +e.target.dataset.box;
  if (id && id !== selected && !drag) {
    selected = id;
    draw();
  }
});

$("layer").addEventListener("keydown", (e) => {
  const box = boxById(+e.target.dataset?.box);
  if (!box) return;
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault();
    removeBox(box.id);
    ($("layer").querySelector("[data-box]") || $("add")).focus({ preventScroll: true });
    return;
  }
  if (e.key === "Escape") {
    selected = null;
    $("add").focus({ preventScroll: true });
    return draw();
  }
  const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (!dir || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  const p = doc.pages[box.page];
  const by = (e.altKey ? 0.001 : 0.01) * p.width;
  const [dx, dy] = dir.map((v) => v * by);
  const min = least(p);
  const next = e.shiftKey
    ? { ...box, w: clamp(box.w + dx, min, p.width - box.x), h: clamp(box.h + dy, min, p.height - box.y) }
    : { ...box, x: clamp(box.x + dx, 0, p.width - box.w), y: clamp(box.y + dy, 0, p.height - box.h) };
  change((list) => list.map((b) => (b === box ? next : b)));
});

document.addEventListener("keydown", (e) => {
  if (!doc || $("review").open || !(e.metaKey || e.ctrlKey) || e.target.closest?.("textarea, select")) return;
  const key = e.key.toLowerCase();
  if (key === "z" || key === "y") {
    e.preventDefault();
    if (key === "y" || e.shiftKey) redo();
    else undo();
  }
});

/* ---------- Reading text ---------- */

const touches = (a, b) => Math.min(a[2], b.x + b.w) > Math.max(a[0], b.x) && Math.min(a[3], b.y + b.h) > Math.max(a[1], b.y);
const CJK = "\\u3000-\\u30ff\\u3400-\\u9fff\\uff00-\\uffef■";
const TIGHT = new RegExp(`(?<=[${CJK}]) (?=[${CJK}])`, "g");

/** Text as it will look in the new file: anything under a box is left out, also after the reading. */
function readText(p, n) {
  const last = p.read.at(-1);
  if (!last) return "";
  const covers = pageBoxes(n);
  const lines = last.lines.map((line) => line.map((w) => (covers.some((b) => touches(w.box, b)) ? "■".repeat(Math.max(1, w.chars.length)) : w.text)).join(" "));
  const joined = lines.join("\n");
  return last.lang === "jpn" || last.lang === "chi_tra" ? joined.replace(TIGHT, "") : joined;
}

function drawRead() {
  const p = doc.pages[page];
  const text = readText(p, page);
  $("read-out").hidden = !p.read.length;
  if ($("read-text").value !== text) $("read-text").value = text;
  $("read-title").textContent = fill(ui.readResult, { n: page + 1 });
}

function readHint() {
  const lang = $("read-lang").value;
  $("read-size").textContent = fill(ui.readSize, { mb: readMb[lang] });
  $("read-korean").hidden = lang !== "kor";
}

async function read() {
  const mine = doc;
  const n = page;
  const target = doc.pages[n];
  const lang = $("read-lang").value;
  if (!canRead()) return ($("read-status").textContent = ui.readUnsupported);
  const button = $("read");
  button.disabled = true;
  $("read-stop").hidden = false;
  $("read-status").textContent = ui.readLoading;
  try {
    const lines = await readPage(target.canvas, lang, (m) => {
      if (mine !== doc) return;
      $("read-status").textContent = m.type === "download" ? fill(ui.readDownload, { mb: (m.bytes / 1e6).toFixed(1) }) : fill(ui.reading, { n: n + 1, percent: m.percent });
    });
    if (mine !== doc) return;
    target.read = [...target.read.filter((r) => r.lang !== lang), { lang, lines }];
    const chars = lines.map((line) => line.flatMap((w, i) => (i ? [{ text: " ", box: null }, ...w.chars] : w.chars)));
    const known = target.finds;
    const fresh = findPrivate(chars, true).filter((f) => !known.some((k) => touches(f.box, { x: k.box[0], y: k.box[1], w: k.box[2] - k.box[0], h: k.box[3] - k.box[1] })));
    target.finds = [...known, ...fresh.map((f, i) => ({ ...f, id: `${n}-${lang}-${i}`, page: n }))];
    $("read-status").textContent = lines.length ? fill(ui.readDone, { n: fresh.length }) : ui.readNone;
    draw();
  } catch (e) {
    if (mine === doc) $("read-status").textContent = e.message === "stopped" ? ui.readStopped : ui.readFailed;
  } finally {
    button.disabled = false;
    $("read-stop").hidden = true;
  }
}

/* ---------- Review and save ---------- */

const colorValue = () => (color === "black" ? "#000" : "#fff");

function review() {
  const list = $("review-pages");
  list.replaceChildren(
    ...doc.pages.map((p, n) => {
      const figure = el("figure");
      const canvas = el("canvas");
      const scale = Math.min(1, 1400 / p.width);
      canvas.width = Math.round(p.width * scale);
      canvas.height = Math.round(p.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(p.canvas, 0, 0, canvas.width, canvas.height);
      ctx.scale(canvas.width / p.width, canvas.height / p.height);
      ctx.fillStyle = colorValue();
      for (const b of pageBoxes(n)) ctx.fillRect(b.x, b.y, b.w, b.h);
      const label = `${fill(ui.pageName, { n: n + 1, total: doc.pages.length })} · ${fill(ui.boxCount, { n: pageBoxes(n).length })}`;
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", label);
      figure.append(el("figcaption", "", label), canvas);
      return figure;
    })
  );
  const open = doc.pages.flatMap((p) => p.finds).filter((f) => !isOn(f)).length;
  $("review-empty").hidden = boxes.length > 0;
  $("review-open").hidden = !open;
  $("review-open").textContent = fill(ui.reviewOpen, { n: open });
  $("review-status").textContent = "";
  $("review-error").textContent = "";
  $("review").showModal();
  $("review-body").scrollTop = 0;
}

async function save() {
  const mine = ++job;
  const button = $("save");
  saving = true;
  button.disabled = true;
  $("review-error").textContent = "";
  const say = (text) => ($("review-status").textContent = text);
  const total = doc.pages.length;
  try {
    const writer = new PdfWriter();
    let bytes;
    let problems;
    for (const [n, p] of doc.pages.entries()) {
      say(fill(ui.making, { n: n + 1, total }));
      await pause();
      const rgba = p.canvas.getContext("2d").getImageData(0, 0, p.width, p.height).data;
      const picture = bakePixels(rgba, p.width, p.height, pageBoxes(n), color);
      if (doc.kind === "pdf") await writer.addPage(picture, p.points);
      else bytes = await writePng(picture);
      if (mine !== job) return;
    }
    say(ui.checking);
    await pause();
    if (doc.kind === "pdf") {
      bytes = writer.finish();
      problems = await checkPdf(bytes, total);
    } else problems = checkPng(bytes, doc.pages[0].width, doc.pages[0].height);
    if (mine !== job) return;
    if (problems.length) {
      say("");
      $("review-error").textContent = problems.includes("text") ? ui.checkText : ui.checkOther;
      return;
    }
    dropSaved();
    const pdf = doc.kind === "pdf";
    // A fixed name: the original one may hold a person's name.
    saved = { url: URL.createObjectURL(new Blob([bytes], { type: pdf ? "application/pdf" : "image/png" })), name: pdf ? "redacted.pdf" : "redacted.png" };
    unsaved = false;
    saving = false;
    $("badge-text").textContent = pdf ? ui.badgePdf : ui.badgePng;
    $("saved-file").textContent = fill(ui.savedFile, { name: saved.name, mb: (bytes.length / 1e6).toFixed(bytes.length < 1e5 ? 2 : 1) });
    $("again").href = saved.url;
    $("again").download = saved.name;
    $("saved").hidden = false;
    $("review").close();
    $("again").click();
    $("saved").focus({ preventScroll: true });
    $("saved").scrollIntoView({ block: "nearest" });
  } catch {
    say("");
    $("review-error").textContent = ui.saveFailed;
  } finally {
    if (mine === job) {
      saving = false;
      button.disabled = false;
    }
  }
}

/* ---------- Wiring ---------- */

const on = (id, run) => $(id).addEventListener("click", run);
for (const b of all("[data-choose]")) b.addEventListener("click", () => $("file").click());
$("file").addEventListener("change", () => {
  openList([...$("file").files]);
  $("file").value = "";
});
for (const b of all("[data-sample]")) b.addEventListener("click", openSample);
on("prev", () => goTo(page - 1));
on("next", () => goTo(page + 1));
on("undo", undo);
on("redo", redo);
on("zoom-in", () => ((zoom = Math.min(4, zoom * 2)), draw()));
on("zoom-out", () => ((zoom = Math.max(1, zoom / 2)), draw()));
on("delete", () => removeBox(selected));
on("add", () => {
  const p = doc.pages[page];
  const w = p.width * 0.3;
  const h = Math.min(p.height * 0.5, p.width * 0.04);
  const id = nextId++;
  // Each new box starts a little lower, so two in a row do not hide one another.
  const y = (p.height * 0.2 + pageBoxes(page).length * h * 1.5) % (p.height - h);
  selected = id;
  change((list) => [...list, { id, page, x: (p.width - w) / 2, y, w, h }]);
  document.querySelector(`[data-box="${id}"]`).focus({ preventScroll: true });
});
for (const r of all('[name="color"]'))
  r.addEventListener("change", () => {
    color = r.value;
    dropSaved();
    draw();
  });
$("finds").addEventListener("change", (e) => {
  const id = e.target.dataset.pick;
  const f = doc.pages.flatMap((p) => p.finds).find((x) => x.id === id);
  if (!f) return;
  if (f.page !== page) goTo(f.page);
  toggleFind(id);
});
$("boxes").addEventListener("click", (e) => {
  const { go, drop } = e.target.dataset;
  if (drop) {
    removeBox(+drop);
    ($("boxes").querySelector("button") || $("add")).focus({ preventScroll: true });
  }
  if (go) {
    page = boxById(+go).page;
    selected = +go;
    draw();
    document.querySelector(`[data-box="${go}"]`).focus();
  }
});
on("review-button", review);
on("review-back", () => $("review").close());
$("review").addEventListener("close", () => {
  if (saving) job++; // leaving while a file is being made stops it
  saving = false;
  $("review-pages").replaceChildren();
  $("save").disabled = false;
});
on("save", save);
on("read", read);
on("read-stop", stopReading);
$("read-lang").addEventListener("change", readHint);
on("copy", async () => {
  try {
    await navigator.clipboard.writeText($("read-text").value);
    $("read-status").textContent = ui.copied;
  } catch {
    $("read-text").select();
    $("read-status").textContent = ui.copyFailed;
  }
});

let depth = 0;
const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes("Files");
addEventListener("dragenter", (e) => {
  if (!hasFiles(e)) return;
  depth++;
  $("tool").classList.add("is-over");
});
addEventListener("dragleave", (e) => {
  if (hasFiles(e) && --depth <= 0) $("tool").classList.remove("is-over");
});
addEventListener("dragover", (e) => hasFiles(e) && e.preventDefault());
addEventListener("drop", (e) => {
  if (!hasFiles(e)) return;
  e.preventDefault();
  depth = 0;
  $("tool").classList.remove("is-over");
  if (!$("review").open) openList([...e.dataTransfer.files]);
});
addEventListener("beforeunload", (e) => {
  if (unsaved && boxes.length) e.preventDefault();
});

readHint();
document.documentElement.dataset.ready = "true";
