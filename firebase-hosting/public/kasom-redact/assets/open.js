/* Kasom Redact — opens one PDF or picture and turns every page into pixels. Every file is untrusted input.
 * The pixels made here are what the visitor sees, draws on and saves, so positions cannot drift between the
 * three: rotation, crop box and scale are settled once, before anything is drawn. */
const VENDOR = new URL("../../kasom-compare/assets/vendor/pdfjs-dist-6.5.438/", import.meta.url).href;

export const LIMITS = { bytes: 25 * 1024 * 1024, pages: 5, sourcePixels: 60e6, pagePixels: 12e6, side: 8000, ms: 60_000 };
const DPI = 200;

export class OpenError extends Error {
  constructor(code, info = {}) {
    super(code);
    this.code = code;
    this.info = info;
  }
}

let library = null;
export function loadPdfjs() {
  library ||= import("../../kasom-compare/assets/vendor/pdfjs-dist-6.5.438/pdf.min.mjs").then(
    (lib) => {
      lib.GlobalWorkerOptions.workerSrc = `${VENDOR}pdf.worker.min.mjs`;
      return lib;
    },
    (e) => {
      library = null;
      throw e;
    }
  );
  return library;
}

/** pdf.js settings shared by opening and by the check after saving. Nothing comes from another site. */
export const pdfOptions = (data) => ({
  data,
  cMapUrl: `${VENDOR}cmaps/`,
  cMapPacked: true,
  standardFontDataUrl: `${VENDOR}standard_fonts/`,
  wasmUrl: `${VENDOR}wasm/`,
  iccUrl: `${VENDOR}iccs/`,
  useWorkerFetch: true,
  isOffscreenCanvasSupported: false,
  isImageDecoderSupported: false,
  enableXfa: false,
  verbosity: 0,
});

const ascii = (bytes, from, to) => String.fromCharCode(...bytes.subarray(from, to));

/** Decided by contents, never by the file name. */
export function sniff(bytes) {
  if (ascii(bytes, 0, 1024).includes("%PDF-")) return "pdf";
  if (bytes[0] === 0x89 && ascii(bytes, 1, 4) === "PNG") return "png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpeg";
  if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return "webp";
  return null;
}

/** Reads width and height from the header, so a huge picture is refused before it is unpacked. */
export function pictureSize(kind, b) {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  try {
    if (kind === "png") return [v.getUint32(16), v.getUint32(20)];
    if (kind === "webp") {
      const form = ascii(b, 12, 16);
      const u24 = (i) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
      if (form === "VP8X") return [u24(24) + 1, u24(27) + 1];
      if (form === "VP8L") return [(v.getUint32(21, true) & 0x3fff) + 1, ((v.getUint32(21, true) >> 14) & 0x3fff) + 1];
      return [v.getUint16(26, true) & 0x3fff, v.getUint16(28, true) & 0x3fff];
    }
    for (let i = 2; i < b.length; ) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      if (marker === 0xff) i++;
      else if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return [v.getUint16(i + 7), v.getUint16(i + 5)];
      else i += 2 + v.getUint16(i + 2);
    }
  } catch {
    // Header cut short: treated as damaged.
  }
  return null;
}

function newCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new OpenError("tooLarge");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);
  return [canvas, ctx];
}

/** Largest scale up to `wanted` that keeps the page inside the pixel limits. */
export const fitScale = (w, h, wanted) => Math.min(wanted, Math.sqrt(LIMITS.pagePixels / (w * h)), LIMITS.side / Math.max(w, h));

export async function openFile(file, onProgress = () => {}) {
  if (file.size > LIMITS.bytes) throw new OpenError("tooLarge");
  let bytes;
  try {
    bytes = new Uint8Array(await file.arrayBuffer());
  } catch {
    throw new OpenError("damaged");
  }
  if (!bytes.length) throw new OpenError("damaged");
  const kind = sniff(bytes);
  if (!kind) throw new OpenError("fileType");
  return kind === "pdf" ? openPdf(bytes, onProgress) : openPicture(kind, bytes);
}

async function openPicture(kind, bytes) {
  const size = pictureSize(kind, bytes);
  if (!size || !size[0] || !size[1]) throw new OpenError("damaged");
  if (size[0] * size[1] > LIMITS.sourcePixels) throw new OpenError("tooLarge");
  let bitmap;
  try {
    bitmap = await createImageBitmap(new Blob([bytes], { type: `image/${kind}` }), { imageOrientation: "from-image" });
  } catch {
    throw new OpenError("damaged");
  }
  const scale = fitScale(bitmap.width, bitmap.height, 1);
  const [canvas, ctx] = newCanvas(Math.max(1, Math.round(bitmap.width * scale)), Math.max(1, Math.round(bitmap.height * scale)));
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return { kind: "image", left: false, pages: [{ canvas, width: canvas.width, height: canvas.height, chars: [] }] };
}

async function openPdf(bytes, onProgress) {
  const pdfjs = await loadPdfjs().catch(() => {
    throw new OpenError("load");
  });
  const task = pdfjs.getDocument(pdfOptions(bytes));
  let timer;
  const late = new Promise((_, no) => (timer = setTimeout(() => no(new OpenError("slow")), LIMITS.ms)));
  late.catch(() => {});
  try {
    return await Promise.race([readPdf(pdfjs, task, onProgress), late]);
  } catch (e) {
    if (e instanceof OpenError) throw e;
    throw new OpenError(e?.name === "PasswordException" ? "locked" : "damaged");
  } finally {
    clearTimeout(timer);
    task.destroy().catch(() => {});
  }
}

async function readPdf(pdfjs, task, onProgress) {
  const doc = await task.promise;
  if (doc.numPages > LIMITS.pages) throw new OpenError("tooManyPages", { n: doc.numPages });
  const pages = [];
  let left = false; // notes, links or form fields that will not be in the new file
  for (let n = 1; n <= doc.numPages; n++) {
    onProgress(n, doc.numPages);
    const page = await doc.getPage(n);
    const base = page.getViewport({ scale: 1 });
    if (!(base.width > 0 && base.height > 0)) throw new OpenError("damaged");
    const viewport = page.getViewport({ scale: fitScale(base.width, base.height, DPI / 72) });
    const [canvas] = newCanvas(Math.max(1, Math.round(viewport.width)), Math.max(1, Math.round(viewport.height)));
    const annotationMode = pdfjs.AnnotationMode.DISABLE;
    await page.render({ canvas, viewport, annotationMode, background: "#fff" }).promise;
    left ||= (await page.getAnnotations()).some((a) => a.subtype !== "Link" && a.subtype !== "Popup");
    const list = await page.getOperatorList({ annotationMode });
    pages.push({
      canvas,
      width: canvas.width,
      height: canvas.height,
      points: [base.width, base.height],
      chars: placeChars(pdfjs, list, (name) => (page.commonObjs.has(name) ? page.commonObjs.get(name) : null), viewport),
    });
    page.cleanup();
  }
  return { kind: "pdf", left, pages };
}

/** Follows the text operators to find where each character stands. Text items alone only give the start and width of a
 *  whole run, which is not precise enough to cover part of it. */
export function placeChars({ OPS, Util }, list, fontOf, viewport) {
  const out = [];
  const fresh = { ctm: viewport.transform, tm: [1, 0, 0, 1, 0, 0], x: 0, y: 0, lx: 0, ly: 0, font: null, size: 0, dir: 1, cs: 0, ws: 0, hs: 1, rise: 0, lead: 0 };
  let s = { ...fresh };
  const stack = [];
  const push = () => stack.push({ ...s });
  const pop = () => (s = stack.pop() || s);
  const move = (x, y) => ((s.x = s.lx += x), (s.y = s.ly += y));
  const setFont = (name, size) => ((s.font = fontOf(name)), (s.size = Math.abs(size)), (s.dir = size < 0 ? -1 : 1));
  const show = (glyphs) => {
    const { font, size, dir } = s;
    if (!font || !size) return;
    const hs = s.hs * dir;
    const unit = size * (font.fontMatrix || [0.001])[0];
    const m = Util.transform(Util.transform(s.ctm, s.tm), [hs, 0, 0, dir, s.x, s.y + s.rise]);
    const at = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
    let x = 0;
    for (const g of glyphs) {
      if (typeof g === "number") {
        x += ((font.vertical ? 1 : -1) * g * size) / 1000;
        continue;
      }
      if (!g) continue;
      const spacing = ((g.isSpace ? s.ws : 0) + s.cs) * dir;
      let corners;
      let step;
      if (font.vertical) {
        const v = g.vmetric || [-1000, 500, 880];
        step = -v[0] * unit - spacing;
        corners = [at(-v[1] * unit, x), at(-v[1] * unit + size, x), at(-v[1] * unit, x + step), at(-v[1] * unit + size, x + step)];
      } else {
        const w = g.width * unit;
        step = w + spacing;
        corners = [at(x, -0.28 * size), at(x + w, -0.28 * size), at(x, 0.95 * size), at(x + w, 0.95 * size)];
      }
      const from = at(...(font.vertical ? [0, x] : [x, 0]));
      const to = at(...(font.vertical ? [0, x + step] : [x + step, 0]));
      const xs = corners.map((c) => c[0]);
      const ys = corners.map((c) => c[1]);
      const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      const inside = box[2] > 0 && box[3] > 0 && box[0] < viewport.width && box[1] < viewport.height;
      if (g.unicode && inside && box.every(Number.isFinite)) out.push({ text: g.unicode, box, from, to, em: Math.hypot(m[2], m[3]) * size });
      x += step;
    }
    if (font.vertical) s.y -= x;
    else s.x += x * hs;
  };
  const { fnArray, argsArray } = list;
  for (let i = 0; i < fnArray.length; i++) {
    const a = argsArray[i];
    switch (fnArray[i]) {
      case OPS.save: push(); break;
      case OPS.restore: pop(); break;
      case OPS.transform: s.ctm = Util.transform(s.ctm, a); break;
      case OPS.paintFormXObjectBegin:
        push();
        if (a[0]) s.ctm = Util.transform(s.ctm, a[0]);
        break;
      case OPS.paintFormXObjectEnd: pop(); break;
      case OPS.beginGroup:
        push();
        if (a[0]?.matrix) s.ctm = Util.transform(s.ctm, a[0].matrix);
        break;
      case OPS.endGroup: pop(); break;
      case OPS.beginText: s.tm = fresh.tm; s.x = s.y = s.lx = s.ly = 0; break;
      case OPS.setTextMatrix: s.tm = Array.from(a[0]?.length ? a[0] : a); s.x = s.y = s.lx = s.ly = 0; break;
      case OPS.moveText: move(a[0], a[1]); break;
      case OPS.setLeadingMoveText: s.lead = a[1]; move(a[0], a[1]); break;
      case OPS.setLeading: s.lead = -a[0]; break;
      case OPS.nextLine: move(0, s.lead); break;
      case OPS.setFont: setFont(a[0], a[1]); break;
      case OPS.setGState:
        for (const [key, value] of a[0] || []) if (key === "Font" && value) setFont(value[0], value[1]);
        break;
      case OPS.setCharSpacing: s.cs = a[0]; break;
      case OPS.setWordSpacing: s.ws = a[0]; break;
      case OPS.setHScale: s.hs = a[0] / 100; break;
      case OPS.setTextRise: s.rise = a[0]; break;
      case OPS.showText:
      case OPS.showSpacedText: show(a[0]); break;
      case OPS.nextLineShowText: move(0, s.lead); show(a[0]); break;
      case OPS.nextLineSetSpacingShowText: s.ws = a[0]; s.cs = a[1]; move(0, s.lead); show(a[2]); break;
    }
  }
  return out;
}
