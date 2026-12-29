/* Kasom Mail — reads one mail and answers once. Talks only to the page; its own policy gives it no network at all. */
import { LIMITS, MailError, parseMail } from "./parse/index.js";

onmessage = async ({ data: { file } }) => {
  try {
    if (file.size > LIMITS.file) throw new MailError("too_large");
    const mail = parseMail(new Uint8Array(await file.arrayBuffer()), file.name);
    // Views into the original file are copied, so that only the attachment's own bytes are handed over.
    for (const a of mail.attachments) if (a.bytes && a.bytes.byteLength !== a.bytes.buffer.byteLength) a.bytes = a.bytes.slice();
    postMessage({ mail }, [...new Set(mail.attachments.filter((a) => a.bytes).map((a) => a.bytes.buffer))]);
  } catch (e) {
    // Only a code from a fixed list leaves the worker, never text from the file.
    postMessage({ error: e instanceof MailError ? e.code : "parse" });
  }
};
