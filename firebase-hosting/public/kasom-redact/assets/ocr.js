/* Kasom Redact — page side of text reading. The engine and one language file load only after the visitor asks. */

let worker = null;
let busy = null; // { resolve, reject, onProgress }

export const canRead = () =>
  typeof DecompressionStream === "function" &&
  // A tiny module that uses one SIMD instruction: the engine needs SIMD.
  WebAssembly.validate(Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11));

export function stopReading() {
  worker?.terminate();
  worker = null;
  busy?.reject(new Error("stopped"));
  busy = null;
}

/** Returns lines of words: { text, box, chars: [{ text, box }] } in the pixels of `canvas`. */
export function readPage(canvas, lang, onProgress) {
  if (busy) stopReading();
  const { width, height } = canvas;
  const rgba = canvas.getContext("2d").getImageData(0, 0, width, height).data;
  const gray = new Uint8Array(width * height);
  for (let i = 0, o = 0; i < rgba.length; i += 4) gray[o++] = rgba[i] * 0.299 + rgba[i + 1] * 0.587 + rgba[i + 2] * 0.114;
  return new Promise((resolve, reject) => {
    const job = (busy = { resolve, reject });
    const end = () => busy === job && (busy = null);
    const fail = () => {
      if (busy !== job) return;
      end();
      worker?.terminate();
      worker = null;
      reject(new Error("failed"));
    };
    worker ||= new Worker(new URL("./ocr-worker.js", import.meta.url));
    worker.onerror = (e) => {
      e.preventDefault();
      fail();
    };
    worker.onmessage = ({ data }) => {
      if (data.type === "failed") fail();
      else if (data.type === "done") {
        end();
        resolve(data.lines.map((line) => line.map(shape)));
      } else onProgress(data);
    };
    worker.postMessage({ lang, width, height, gray }, [gray.buffer]);
  });
}

const list = (b) => [b.x0, b.y0, b.x1, b.y1];
const shape = (w) => {
  const box = list(w.box);
  // Height of the word for every letter, so dots and dashes are covered like the letters around them.
  const chars = w.chars.map((c) => ({ text: c.text, box: [c.box.x0, box[1], c.box.x1, box[3]] }));
  return { text: w.text, box, chars: chars.length ? chars : [{ text: w.text, box }] };
};
