/* Kasom Compare — module worker: reads both documents and compares them. Talks only to the page. */
import { CompareError, compareDocs, fingerprint } from "./engine.js";
import { checkText, extract } from "./extract.js";

const docs = { a: null, b: null };

async function load(side, input) {
  if (docs[side] && docs[side].key === input.key) return;
  docs[side] = null;
  const onProgress = (page, pages) => postMessage({ type: "progress", side, page, pages });
  const doc = input.file ? await extract(input.kind, new Uint8Array(await input.file.arrayBuffer()), onProgress) : checkText(input.text);
  const raw = doc.pages ? doc.pages.map((p) => p.map((l) => l.text).join("\n")).join("\f") + doc.extra : doc.text;
  docs[side] = { key: input.key, doc, print: fingerprint(raw) };
}

onmessage = async ({ data }) => {
  let side = null;
  try {
    for (side of ["a", "b"]) await load(side, data[side]);
    side = null;
    postMessage({ type: "progress", side: null });
    const result = compareDocs(docs.a.doc, docs.b.doc, data.options);
    postMessage({
      type: "result",
      result: { ...result, lowText: [docs.a.doc.lowText || [], docs.b.doc.lowText || []] },
      pair: `${docs.a.print}|${docs.b.print}`,
    });
  } catch (e) {
    // Only a code from a fixed list leaves the worker, never the parser's message.
    postMessage({ type: "error", side, code: e instanceof CompareError ? e.code : "parse" });
  }
};
