/* Kasom Compare — text extraction. Runs inside the Web Worker. Every file is untrusted input. */
import { CompareError, LIMITS } from "./engine.js";

export const MAX_BYTES = 25 * 1024 * 1024;
export const MAX_PAGES = 150;
const MAX_XML_BYTES = 40 * 1024 * 1024; // uncompressed size of one XML part
const MAX_XML_DEPTH = 512;
const SCAN_CHARS_PER_PAGE = 10;
const PDFJS = new URL("./vendor/pdfjs-dist-6.5.438/", import.meta.url).href;

/** Type from the file name only. Contents are checked again when the file is read. */
export function kindOf(name) {
  const ext = (/\.([a-z0-9]+)$/i.exec(name || "") || [])[1];
  return { pdf: "pdf", docx: "docx", txt: "txt", text: "txt", md: "md", markdown: "md" }[(ext || "").toLowerCase()] || null;
}

const startsWith = (bytes, sig) => sig.every((v, i) => bytes[i] === v);

export async function extract(kind, bytes, onProgress = () => {}) {
  if (bytes.length > MAX_BYTES) throw new CompareError("too_large");
  if (bytes.length === 0) throw new CompareError("empty");
  if (kind === "pdf") return extractPdf(bytes, onProgress);
  if (kind === "docx") return extractDocx(bytes);
  if (kind === "txt" || kind === "md") return checkText(decodeText(bytes));
  throw new CompareError("unsupported");
}

export function checkText(text) {
  if (!text.trim()) throw new CompareError("empty");
  if (text.length > LIMITS.chars) throw new CompareError("too_long");
  return { text };
}

export function decodeText(bytes) {
  const label = startsWith(bytes, [0xff, 0xfe]) ? "utf-16le" : startsWith(bytes, [0xfe, 0xff]) ? "utf-16be" : "utf-8";
  let text;
  try {
    text = new TextDecoder(label, { fatal: true }).decode(bytes);
  } catch {
    throw new CompareError("encoding");
  }
  if (text.includes("\u0000")) throw new CompareError("encoding");
  return text;
}

/* ---------- PDF ---------- */

let pdfjsReady = null;
function loadPdfjs() {
  // The parser runs in this same worker (no nested worker), so terminating it always stops everything.
  pdfjsReady ||= Promise.all([import("./vendor/pdfjs-dist-6.5.438/pdf.min.mjs"), import("./vendor/pdfjs-dist-6.5.438/pdf.worker.min.mjs")]).then(
    ([lib, worker]) => {
      globalThis.pdfjsWorker = worker;
      return lib;
    }
  );
  return pdfjsReady;
}

async function extractPdf(bytes, onProgress) {
  const head = new TextDecoder("latin1").decode(bytes.subarray(0, 1024));
  if (!head.includes("%PDF-")) throw new CompareError("parse");
  const pdfjs = await loadPdfjs();
  const task = pdfjs.getDocument({
    data: bytes,
    cMapUrl: `${PDFJS}cmaps/`,
    cMapPacked: true,
    standardFontDataUrl: `${PDFJS}standard_fonts/`,
    wasmUrl: `${PDFJS}wasm/`,
    iccUrl: `${PDFJS}iccs/`,
    useWorkerFetch: true,
    useSystemFonts: false,
    disableFontFace: true,
    disableWorkerRendering: true,
    isOffscreenCanvasSupported: false,
    isImageDecoderSupported: false,
    enableXfa: true, // only to recognise XFA forms, which have no page text to read
    stopAtErrors: false,
    verbosity: 0,
  });
  try {
    const doc = await task.promise;
    if (doc.numPages > MAX_PAGES) throw new CompareError("too_large");
    if (doc.isPureXfa) throw new CompareError("unsupported");
    const pages = [];
    const lowText = [];
    let chars = 0;
    for (let n = 1; n <= doc.numPages; n++) {
      onProgress(n, doc.numPages);
      const page = await doc.getPage(n);
      const content = await page.getTextContent();
      const lines = pageLines(content.items, page.getViewport({ scale: 1 }));
      page.cleanup();
      const size = lines.reduce((sum, l) => sum + l.text.replace(/\s/g, "").length, 0);
      if (size <= SCAN_CHARS_PER_PAGE) lowText.push(n);
      chars += size;
      if (chars > LIMITS.chars) throw new CompareError("too_long");
      pages.push(lines);
    }
    if (chars <= SCAN_CHARS_PER_PAGE * doc.numPages) throw new CompareError("scanned_pdf");
    return { pages, lowText, extra: await formValues(doc) };
  } catch (e) {
    if (e instanceof CompareError) throw e;
    throw new CompareError(e && e.name === "PasswordException" ? "encrypted_pdf" : "parse");
  } finally {
    task.destroy().catch(() => {});
  }
}

/** Joins text items into lines, marks those in the top or bottom two rows of the page and whether
 *  that row (or pair of rows) stands apart from the rest by clearly more than normal spacing. */
export function pageLines(items, viewport) {
  const lines = [];
  let text = "";
  let y = null;
  const end = () => {
    if (text.trim()) lines.push({ text, y: y ?? 0, zone: null });
    text = "";
    y = null;
  };
  for (const item of items) {
    if (typeof item.str !== "string") continue;
    if (y === null && item.str.trim()) y = viewport.convertToViewportPoint(item.transform[4], item.transform[5])[1];
    text += item.str;
    if (item.hasEOL) end();
  }
  end();
  const rows = [];
  for (const v of lines.map((l) => l.y).sort((p, q) => p - q)) {
    if (!rows.length || v - rows[rows.length - 1] > 2) rows.push(v);
  }
  const top = rows[Math.min(1, rows.length - 1)] + 2;
  const bottom = rows[Math.max(0, rows.length - 2)] - 2;
  const middle = (rows[0] + rows[rows.length - 1]) / 2;
  const gaps = rows.slice(1).map((v, i) => v - rows[i]);
  // Paragraph spacing is normal too, so compare with the wide end of the spacing inside the page.
  const inner = (gaps.length > 6 ? gaps.slice(2, -2) : gaps).slice().sort((p, q) => p - q);
  const normal = inner[Math.min(inner.length - 1, Math.floor(inner.length * 0.9))] || 0;
  const wide = (i) => gaps[i] > normal * 1.3;
  const last = gaps.length - 1;
  for (const l of lines) {
    if (l.y <= top && (l.y < bottom || l.y <= middle)) l.zone = "top";
    else if (l.y >= bottom) l.zone = "bottom";
  }
  return lines.map((l) => {
    const outer = Math.abs(l.y - (l.zone === "top" ? rows[0] : rows[rows.length - 1])) <= 2;
    const apart = l.zone === "top" ? wide(1) || (outer && wide(0)) : l.zone === "bottom" ? wide(last - 1) || (outer && wide(last)) : false;
    return { ...l, apart };
  });
}

/** Typed form values are not part of the page text, so they are compared at the end of the document. */
async function formValues(doc) {
  const fields = await doc.getFieldObjects();
  if (!fields) return "";
  const entries = fields instanceof Map ? [...fields] : Object.entries(fields);
  const out = [];
  for (const [name, widgets] of entries.sort((x, y) => (x[0] < y[0] ? -1 : 1))) {
    const hit = widgets.find((w) => w.type && w.value !== undefined && w.value !== null && w.value !== "");
    if (!hit) continue;
    if (hit.type === "checkbox" || hit.type === "radiobutton") {
      if (hit.value !== "Off") out.push(`☑ ${name} ${hit.value}`);
    } else if (hit.type === "text" || hit.type === "combobox" || hit.type === "listbox") {
      out.push([].concat(hit.value).join(", "));
    }
  }
  return out.join("\n");
}

/* ---------- DOCX ---------- */

const DOCX_PARTS = ["word/document.xml", "word/footnotes.xml", "word/endnotes.xml"];

async function extractDocx(bytes) {
  // Password-protected and legacy .doc files are OLE containers, not zip archives.
  if (startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0])) throw new CompareError("protected_docx");
  if (!startsWith(bytes, [0x50, 0x4b])) throw new CompareError("parse");
  const { unzipSync } = await import("./vendor/fflate-0.8.4/fflate.mjs");
  let parts;
  try {
    parts = unzipSync(bytes, {
      filter(file) {
        if (!DOCX_PARTS.includes(file.name)) return false;
        // Output never grows past the declared size, so checking it here stops zip bombs.
        if (file.originalSize > MAX_XML_BYTES) throw new CompareError("too_large");
        return true;
      },
    });
  } catch (e) {
    throw e instanceof CompareError ? e : new CompareError("parse");
  }
  if (!parts[DOCX_PARTS[0]]) throw new CompareError("unsupported");
  let text = "";
  for (const name of DOCX_PARTS) {
    if (!parts[name]) continue;
    let xml;
    try {
      xml = decodeText(parts[name]);
    } catch {
      throw new CompareError("parse");
    }
    text += wordXmlToText(xml);
    parts[name] = null;
  }
  return checkText(text);
}

const ENTITIES = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'" };
function decodeEntities(s) {
  if (!s.includes("&")) return s;
  return s.replace(/&(#x[0-9a-fA-F]{1,6}|#\d{1,7}|\w{1,8});/g, (_, e) => {
    if (e[0] !== "#") {
      if (!(e in ENTITIES)) throw new CompareError("parse");
      return ENTITIES[e];
    }
    const code = e[1] === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    if (!(code > 0 && code <= 0x10ffff)) throw new CompareError("parse");
    return String.fromCodePoint(code);
  });
}

/** Minimal single-pass XML reader for WordprocessingML (DOMParser does not exist in workers).
 *  No DTDs and no custom entities, so entity-expansion attacks cannot happen. */
export function wordXmlToText(xml) {
  const SKIP = new Set(["del", "moveFrom", "Fallback"]); // tracked deletions and duplicate drawings
  const stack = [];
  const out = [];
  let skipAt = 0;
  let i = 0;
  const seek = (needle, from) => {
    const at = xml.indexOf(needle, from);
    if (at < 0) throw new CompareError("parse");
    return at;
  };
  while (i < xml.length) {
    const lt = xml.indexOf("<", i);
    const inText = !skipAt && stack[stack.length - 1] === "t";
    if (inText) out.push(decodeEntities(xml.slice(i, lt < 0 ? xml.length : lt)));
    if (lt < 0) break;
    if (xml.startsWith("<!--", lt)) {
      i = seek("-->", lt + 4) + 3;
      continue;
    }
    if (xml.startsWith("<![CDATA[", lt)) {
      const close = seek("]]>", lt + 9);
      if (inText) out.push(xml.slice(lt + 9, close));
      i = close + 3;
      continue;
    }
    if (xml.startsWith("<?", lt)) {
      i = seek("?>", lt + 2) + 2;
      continue;
    }
    if (xml.startsWith("<!", lt)) throw new CompareError("parse"); // DOCTYPE
    let gt = lt + 1;
    for (; ; gt++) {
      const c = xml[gt];
      if (c === undefined) throw new CompareError("parse");
      if (c === ">") break;
      if (c === '"' || c === "'") gt = seek(c, gt + 1);
    }
    const closing = xml[lt + 1] === "/";
    const selfClosing = xml[gt - 1] === "/";
    let nameEnd = lt + (closing ? 2 : 1);
    const nameStart = nameEnd;
    while (nameEnd < gt && !/[\s/]/.test(xml[nameEnd])) nameEnd++;
    const full = xml.slice(nameStart, nameEnd);
    const name = full.slice(full.indexOf(":") + 1);
    if (closing) {
      if (stack.pop() !== name) throw new CompareError("parse");
      if (skipAt > stack.length) skipAt = 0;
      if (!skipAt && name === "p") out.push("\n");
    } else {
      if (!skipAt && stack[stack.length - 1] === "r") {
        if (name === "tab") out.push("\t");
        else if (name === "br" || name === "cr") out.push("\n");
        else if (name === "noBreakHyphen") out.push("-");
        else if (name === "sym") {
          const code = /char="([0-9a-fA-F]{4})"/.exec(xml.slice(nameEnd, gt));
          if (code) out.push(String.fromCharCode(parseInt(code[1], 16)));
        }
      }
      if (!selfClosing) {
        stack.push(name);
        if (stack.length > MAX_XML_DEPTH) throw new CompareError("parse");
        if (!skipAt && SKIP.has(name)) skipAt = stack.length;
      }
    }
    i = gt + 1;
  }
  if (stack.length) throw new CompareError("parse");
  return out.join("");
}
