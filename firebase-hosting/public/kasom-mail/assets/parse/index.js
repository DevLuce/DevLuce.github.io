/* Kasom Mail — one entry for all three formats. The format comes from the first bytes, never from the file name. */
import { isCfb } from "./cfb.js";
import { Budget, fail, LIMITS, MailError } from "./limits.js";
import { looksLikeMail, parseMime } from "./mime.js";
import { parseMsg } from "./msg.js";
import { safeNames } from "./names.js";
import { isTnef, parseTnef } from "./tnef.js";

export { LIMITS, MailError };

const PICTURES = [["image/png", [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]], ["image/jpeg", [0xff, 0xd8, 0xff]], ["image/gif", [0x47, 0x49, 0x46, 0x38]]];
/** Type of a picture that may be shown, read from its own bytes. SVG is never one of them. */
export function pictureType(b) {
  for (const [type, magic] of PICTURES) if (magic.every((v, i) => b[i] === v)) return type;
  const at = (o, s) => [...s].every((c, i) => b[o + i] === c.charCodeAt(0));
  return b.length > 12 && at(0, "RIFF") && at(8, "WEBP") ? "image/webp" : null;
}

/** Text without tags, for HTML that is too large to show. */
const roughText = (html) =>
  html
    .slice(0, 4 * LIMITS.html)
    .replace(/<(style|script|title)\b[\s\S]*?(?:<\/\1\s*>|$)/gi, "")
    .replace(/<(?:br|\/p|\/div|\/tr|\/li|\/h[1-6])\b[^<>]*>/gi, "\n")
    .replace(/<[^<>]*>/g, "")
    .replace(/&nbsp;/gi, " ").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;/g, "'").replace(/&amp;/gi, "&");

/** Browsers copy unclosed formatting tags into every following block, so little HTML can become millions of elements. */
function tooHeavy(html) {
  if (html.length > LIMITS.html) return true;
  const FORMAT = new Set("a b big code em font i nobr s small strike strong tt u".split(" "));
  let tags = 0;
  let open = 0;
  let made = 0;
  for (const m of html.matchAll(/<(\/?)([a-z][a-z0-9]{0,10})/gi)) {
    if (++tags > LIMITS.tags) return true;
    const name = m[2].toLowerCase();
    if (FORMAT.has(name)) open = Math.max(0, open + (m[1] ? -1 : 1));
    else if ((made += open) > 3_000_000) return true;
  }
  return false;
}

/** name: only used to tell "damaged mail" from "not a mail at all". */
export function parseMail(bytes, name = "", budget = new Budget()) {
  if (bytes.length > LIMITS.file) fail("too_large");
  if (!bytes.length) fail("empty");
  let kind;
  let mail;
  if (isCfb(bytes)) {
    try {
      [kind, mail] = ["msg", parseMsg(bytes, budget)];
    } catch (e) {
      // Another Office file is "not supported"; one that calls itself .msg but holds no message is damaged.
      throw e.code === "unsupported" && /\.msg$/i.test(name) ? new MailError("parse") : e;
    }
  }
  else if (isTnef(bytes)) [kind, mail] = ["tnef", parseTnef(bytes, budget)];
  else if (looksLikeMail(bytes)) [kind, mail] = ["eml", parseMime(bytes, budget)];
  else fail(/\.(?:msg|eml|dat|tnef)$/i.test(name) ? "parse" : "unsupported");

  mail.kind = kind;
  if (mail.text !== null && !mail.text.trim()) mail.text = null;
  if (mail.html !== null && !mail.html.trim()) mail.html = null;
  if (mail.html !== null && tooHeavy(mail.html)) {
    mail.text ??= roughText(mail.html);
    mail.html = null;
    mail.simplified = true;
  }
  if (mail.text !== null) {
    mail.text = mail.text.replace(/[\0-\x08\x0b\x0c\x0e-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g, "");
    if (mail.text.length > LIMITS.text) {
      mail.text = mail.text.slice(0, LIMITS.text);
      mail.cut = true;
    }
  }
  const names = safeNames(mail.attachments.map((a) => a.name));
  mail.attachments = mail.attachments.map((a, i) => ({ name: names[i], bytes: a.bytes, size: a.bytes?.length ?? 0, cid: a.cid || "", place: a.place || "", source: a.name || "", picture: a.bytes ? pictureType(a.bytes) : null }));
  return mail;
}
