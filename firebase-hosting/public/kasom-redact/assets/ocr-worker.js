/* Kasom Redact — reads the text in one page picture. Classic worker, because the engine is loaded with importScripts.
 * The engine is used directly: the usual wrapper library would keep language files in browser storage. */
"use strict";
const CORE = "./vendor/tesseract.js-core-7.0.0/";
const DATA = "./vendor/tesseract.js-data-1.0.0/";
const LANGS = ["eng", "kor", "jpn", "spa", "deu", "chi_tra"];
importScripts(`${CORE}tesseract-core-simd-lstm.js`);

const quiet = () => {};
let modulePromise = null;
let api = null;
let ready = "";

async function languageFile(lang, onBytes) {
  const res = await fetch(`${DATA}${lang}.traineddata.gz`);
  if (!res.ok) throw new Error("language");
  const reader = res.body.getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    size += value.length;
    onBytes(size);
  }
  const blob = new Blob(parts);
  const head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
  // A server may already have unpacked the file on the way here.
  const packed = head[0] === 0x1f && head[1] === 0x8b;
  const stream = packed ? blob.stream().pipeThrough(new DecompressionStream("gzip")) : blob.stream();
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

self.onmessage = async ({ data: { lang, width, height, gray } }) => {
  try {
    if (!LANGS.includes(lang)) throw new Error("language");
    modulePromise ||= TesseractCore({
      locateFile: (name) => new URL(`${CORE}${name}`, self.location.href).href,
      print: quiet,
      printErr: quiet,
      TesseractProgress: (percent) => self.postMessage({ type: "progress", percent: Math.max(0, Math.min(100, percent)) }),
    });
    const tess = await modulePromise;
    if (ready !== lang) {
      const file = await languageFile(lang, (bytes) => self.postMessage({ type: "download", bytes }));
      tess.FS.writeFile(`${lang}.traineddata`, file);
      if (api) api.End();
      api ||= new tess.TessBaseAPI();
      if (api.Init(null, lang, 1) === -1) throw new Error("init");
      tess.FS.unlink(`${lang}.traineddata`);
      // 4 = one column of text in mixed sizes. The automatic mode (3) skipped whole lines of Korean in our tests.
      api.SetVariable("tessedit_pageseg_mode", "4");
      api.SetVariable("preserve_interword_spaces", "1");
      api.SetVariable("user_defined_dpi", "200");
      ready = lang;
    }
    const head = new TextEncoder().encode(`P5\n${width} ${height}\n255\n`);
    const pgm = new Uint8Array(head.length + gray.length);
    pgm.set(head);
    pgm.set(gray, head.length);
    tess.FS.writeFile("/input", pgm);
    if (api.SetImageFile(1, 0) === 1) throw new Error("image");
    tess.FS.unlink("/input");
    api.Recognize(null);
    const tree = JSON.parse(api.GetJSONText());
    const lines = [];
    for (const block of tree.blocks || [])
      for (const paragraph of block.paragraphs || [])
        for (const line of paragraph.lines || [])
          lines.push((line.words || []).map((w) => ({ box: w.bbox, chars: (w.symbols || []).map((s) => ({ text: s.text, box: s.bbox })), text: w.text })));
    self.postMessage({ type: "done", lines });
  } catch {
    // The reason is not passed on: engine messages could quote the document.
    self.postMessage({ type: "failed" });
  }
};
