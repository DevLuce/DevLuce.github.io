/* Kasom Redact — looks at the finished file before it is handed over. Only a file that passes is offered for download. */
import { loadPdfjs, pdfOptions } from "./open.js";

/** Opens the new PDF again and returns what should not be there: an empty list means it passed. */
export async function checkPdf(bytes, pageCount) {
  const pdfjs = await loadPdfjs();
  const task = pdfjs.getDocument(pdfOptions(bytes.slice()));
  const found = [];
  try {
    const doc = await task.promise;
    if (doc.numPages !== pageCount) found.push("pages");
    const only = new Set([pdfjs.OPS.save, pdfjs.OPS.restore, pdfjs.OPS.transform, pdfjs.OPS.dependency, pdfjs.OPS.paintImageXObject]);
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const { items } = await page.getTextContent({ includeMarkedContent: false });
      if (items.some((i) => i.str.length)) found.push("text");
      if ((await page.getAnnotations()).length) found.push("notes");
      const { fnArray } = await page.getOperatorList();
      if (fnArray.some((op) => !only.has(op)) || fnArray.filter((op) => op === pdfjs.OPS.paintImageXObject).length !== 1) found.push("content");
    }
    const { info, metadata } = await doc.getMetadata();
    if (metadata || ["Title", "Author", "Subject", "Keywords", "Creator", "Producer", "CreationDate", "ModDate", "Custom"].some((k) => info?.[k])) found.push("info");
    if (await doc.getAttachments()) found.push("attachments");
    if (await doc.getFieldObjects()) found.push("fields");
  } catch {
    found.push("unreadable");
  } finally {
    task.destroy().catch(() => {});
  }
  return [...new Set(found)];
}

/** A PNG may carry text, dates or camera details in extra chunks. The new one must hold pixels only. */
export function checkPng(bytes, width, height) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const types = [];
  let at = 8;
  while (at + 12 <= bytes.length) {
    types.push(String.fromCharCode(...bytes.subarray(at + 4, at + 8)));
    at += 12 + view.getUint32(at);
  }
  const ok = at === bytes.length && types.join() === "IHDR,IDAT,IEND" && view.getUint32(16) === width && view.getUint32(20) === height;
  return ok ? [] : ["content"];
}
