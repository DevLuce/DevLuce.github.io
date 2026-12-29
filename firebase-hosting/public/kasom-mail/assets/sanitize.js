/* Kasom Mail — makes the HTML of a mail harmless. Everything happens in documents made by DOMParser, which never load or run
 * anything. The result goes into <iframe sandbox="">, behind a policy of its own. */
import DOMPurify from "./vendor/dompurify-3.5.2/purify.es.mjs";
import { cleanCss } from "./css.js";
import { LIMITS } from "./parse/limits.js";

export const FRAME_POLICY = "default-src 'none'; img-src data:; style-src 'unsafe-inline';";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const BASE = "html{color-scheme:light;background:#fff}body{margin:14px;color:#000;font:15px/1.5 -apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;overflow-wrap:break-word}a[title]{color:#0a58b0;text-decoration:underline}img[data-blocked]{background:#e6e8ec}";
const TAGS = "html head body style a abbr address article aside b bdi bdo big blockquote br caption center cite code col colgroup dd del details dfn dir div dl dt em figcaption figure font footer h1 h2 h3 h4 h5 h6 header hr i img ins kbd li main mark nav ol p pre q rp rt ruby s samp section small span strike strong sub summary sup table tbody td tfoot th thead time tr tt u ul var wbr".split(" ");
const ATTRIBUTES = "align valign bgcolor border cellpadding cellspacing width height style class id dir lang title alt src colspan rowspan nowrap color face size start type value reversed hspace vspace data-blocked".split(" ");
const NOWHERE = "https://mail.invalid/";

const parse = (html) => new DOMParser().parseFromString(html, "text/html");
const resolve = (address, base = NOWHERE) => {
  try {
    return new URL(address, base);
  } catch {
    return null;
  }
};
const leaves = (u) => !!u && /^(?:https?|ftp|wss?):$/.test(u.protocol) && u.host !== "mail.invalid";
const embedded = (address) => /^\s*data:image\/(?:png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=\s]+$/i.test(address);

function toBase64(bytes) {
  const parts = [];
  for (let i = 0; i < bytes.length; i += 32_766) parts.push(btoa(String.fromCharCode(...bytes.subarray(i, i + 32_766))));
  return parts.join("");
}

/** Pictures of the mail itself, found by Content-ID, Content-Location or file name. Everything placed counts against one limit. */
function pictureShelf(attachments) {
  const shelf = new Map();
  const add = (key, a) => key && !shelf.has(key.toLowerCase()) && shelf.set(key.toLowerCase(), a);
  const usable = attachments.filter((a) => a.picture);
  for (const a of usable) add(a.cid, a);
  for (const a of usable) add(a.place, a);
  for (const a of usable) add(a.source, a);
  const ready = new Map();
  const used = new Set();
  let room = LIMITS.inline;
  let skipped = 0;
  const find = (address) => {
    const m = /^\s*cid:(.*)$/is.exec(address);
    let key = m ? m[1].trim() : address.trim();
    try {
      key = decodeURIComponent(key);
    } catch {
      /* keep as written */
    }
    return shelf.get(key.toLowerCase()) || (m && shelf.get(m[1].trim().toLowerCase())) || (m && shelf.get(key.split("@")[0].toLowerCase())) || null;
  };
  return {
    used,
    get skipped() {
      return skipped;
    },
    /** Returns a data: address, "" when the picture exists but does not fit, or null. */
    get(address) {
      const a = embedded(address) ? null : find(address);
      if (!a && !embedded(address)) return null;
      const size = a ? Math.ceil(a.bytes.length / 3) * 4 : address.length;
      if (size > room) {
        skipped++;
        return "";
      }
      room -= size;
      if (!a) return address.replace(/\s+/g, "");
      used.add(a);
      if (!ready.has(a)) ready.set(a, `data:${a.picture};base64,${toBase64(a.bytes)}`);
      return ready.get(a);
    },
  };
}

const candidates = (set) => String(set || "").split(",").map((s) => s.trim().split(/\s+/)[0]).filter(Boolean);
const BLOCK = new Set("address article aside blockquote center dd details dir div dl dt figcaption figure footer h1 h2 h3 h4 h5 h6 header hr li main nav ol p pre section summary table tr ul".split(" "));

/** Text of a page, with line breaks where a browser would show them. */
export function textOf(root) {
  const out = [];
  const visit = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let last = null;
  const br = () => out.length && !/\n$/.test(out.at(-1)) && out.push("\n");
  for (let n = visit.nextNode(); n; n = visit.nextNode()) {
    if (n.nodeType === 3) {
      if (n.parentNode.localName === "style" || n.parentNode.localName === "title") continue;
      const block = n.parentElement.closest("p,div,td,th,li,pre,h1,h2,h3,h4,h5,h6,blockquote,dt,dd,body");
      if (last && block !== last) br();
      last = block;
      const s = n.parentElement.closest("pre") ? n.data : n.data.replace(/[ \t\r\n\f]+/g, " ");
      if (s.trim() || (s && !/\s$/.test(out.at(-1) || "\n"))) out.push(s);
    } else if (n.localName === "br") out.push("\n");
    else if (n.localName === "p" && out.length) br(), out.push("\n");
    else if (n.localName === "td" || n.localName === "th") {
      if (n.previousElementSibling) out.push("\t");
      last = n;
    } else if (BLOCK.has(n.localName)) br();
  }
  return out.join("").split("\n").map((line) => line.trimEnd()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

const getter = (type, name) => Object.getOwnPropertyDescriptor(type.prototype, name).get;
const firstChild = getter(Node, "firstChild");
/** A form field or picture named "attributes" or "querySelectorAll" would hide the browser's own function of that name.
 *  Such names go first, through functions taken from the prototypes, which a mail cannot reach. */
function unhide(doc) {
  const all = (selector) => Document.prototype.querySelectorAll.call(doc, selector);
  for (const e of all("[name]")) Element.prototype.removeAttribute.call(e, "name");
  for (const e of all("form, object, embed, iframe, applet")) Element.prototype.removeAttribute.call(e, "id");
  for (const form of all("form")) {
    const box = Document.prototype.createElement.call(doc, "div");
    for (let n = firstChild.call(form); n; n = firstChild.call(form)) box.append(n);
    Element.prototype.replaceWith.call(form, box);
  }
}

/** Returns null when the mail has more elements than can be shown.
 *  { page, frame, text, links, images, other, missing, used }: page is clean HTML, frame is what the iframe shows. */
export function cleanMail(html, attachments) {
  const doc = parse(html);
  unhide(doc);
  if (doc.getElementsByTagName("*").length > LIMITS.tags * 1.5) return null;
  const shelf = pictureShelf(attachments);
  const base = resolve(doc.querySelector("base[href]")?.getAttribute("href") || "") || undefined;
  /** The browser's own rules decide: //host, https:host, back slashes and control characters all count. */
  const isExternal = (address) => leaves(resolve(address, base));
  let images = 0; // outside pictures taken out
  let other = 0; // outside fonts, style sheets and so on taken out
  const links = [];
  const css = {
    isExternal,
    picture: (address) => shelf.get(address) || null,
  };
  const clean = (text) => {
    const r = cleanCss(text, css);
    images += r.images;
    other += r.other;
    return r.css;
  };

  // Drawings and formulas have their own ways to load and run things; no mail needs them to be read.
  for (const e of doc.querySelectorAll("svg, math")) {
    if (e.parentElement?.closest("svg, math")) continue;
    for (const x of [e, ...e.querySelectorAll("*")]) {
      if (x.localName === "style") clean(x.textContent);
      if (x.hasAttribute("style")) clean(x.getAttribute("style"));
      if (/^(?:image|use|feimage)$/i.test(x.localName)) for (const a of ["href", "xlink:href"]) if (isExternal(x.getAttribute(a) || "#")) images++;
    }
    e.remove();
  }

  const styles = [];
  for (const e of doc.querySelectorAll("*")) {
    const attr = (name) => e.getAttribute(name) || "";
    const drop = () => e.remove();
    const tag = e.localName;
    for (const { name } of [...e.attributes]) if (name.startsWith("data-") || name.startsWith("on")) e.removeAttribute(name);
    const background = attr("background");
    if (e.hasAttribute("style")) e.setAttribute("style", clean(attr("style")));
    if (background) {
      const data = shelf.get(background);
      if (data) e.setAttribute("style", `background-image:url("${data}");${attr("style")}`);
      else if (isExternal(background)) images++;
      e.removeAttribute("background");
    }
    if (tag === "style") {
      styles.push(clean(e.textContent));
      drop();
    } else if (tag === "img") {
      const picture = e.closest("picture");
      const wanted = [attr("src"), ...candidates(attr("srcset")), ...(picture ? [...picture.querySelectorAll("source")].flatMap((s) => [s.getAttribute("src") || "", ...candidates(s.getAttribute("srcset"))]) : [])].filter(Boolean);
      const own = attr("src") ? shelf.get(attr("src")) : null;
      for (const a of ["srcset", "sizes", "src", "lowsrc", "dynsrc", "longdesc", "usemap"]) e.removeAttribute(a);
      if (own) e.setAttribute("src", own);
      else {
        e.setAttribute("src", BLANK);
        e.setAttribute("data-blocked", wanted.some(isExternal) ? "outside" : "missing");
        if (attr("alt") && !attr("title")) e.setAttribute("title", attr("alt"));
      }
      if (wanted.some(isExternal)) images++;
    } else if (tag === "input" || tag === "video" || tag === "audio" || tag === "frame" || tag === "iframe" || tag === "embed" || tag === "object" || tag === "applet" || tag === "track" || tag === "bgsound") {
      const wanted = ["src", "poster", "data", "code", "archive"].map(attr).filter((a) => a && isExternal(a));
      const inner = tag === "video" || tag === "audio" ? [...e.querySelectorAll("source, track")].filter((s) => isExternal(s.getAttribute("src") || "#")).length : 0;
      const still = tag === "input" || (tag === "video" && isExternal(attr("poster") || "#"));
      if (still && wanted.length) images++;
      other += wanted.length + inner - (still && wanted.length ? 1 : 0);
      if (tag === "video" || tag === "audio") for (const s of e.querySelectorAll("source, track")) s.remove();
    } else if (tag === "script" || tag === "link") {
      if (isExternal(attr("src") || attr("href") || "#")) other++;
      drop();
    } else if (tag === "meta") {
      if (/refresh/i.test(attr("http-equiv")) && isExternal(/url\s*=\s*["']?\s*([^"']*)/i.exec(attr("content"))?.[1] || "#")) other++;
      drop();
    } else if (tag === "base" || tag === "title" || tag === "template") drop();
    else if (tag === "a" || tag === "area") {
      const href = attr("href");
      for (const a of ["href", "target", "ping", "title", "download", "rel"]) e.removeAttribute(a);
      const u = href && !href.trim().startsWith("#") ? safeLink(href) : null;
      // Inside the frame a link is only text: some browsers would still open it in a new tab with a modifier key.
      if (u) {
        e.setAttribute("title", u.href);
        if (tag === "a") links.push({ text: e.textContent.replace(/\s+/g, " ").trim().slice(0, 200), url: u.href, host: u.host || u.pathname });
      }
    }
  }
  for (const text of styles) {
    const style = doc.createElement("style");
    style.textContent = text;
    doc.head.append(style);
  }
  for (const { name, value } of [...doc.documentElement.attributes]) if (!/^(?:lang|dir)$/.test(name) || !/^[\w-]{1,35}$/.test(value)) doc.documentElement.removeAttribute(name);

  const page = DOMPurify.sanitize(doc.documentElement, { WHOLE_DOCUMENT: true, ALLOWED_TAGS: TAGS, ALLOWED_ATTR: ATTRIBUTES, ALLOW_ARIA_ATTR: false, ALLOW_DATA_ATTR: false, ALLOW_UNKNOWN_PROTOCOLS: false });
  return { page, frame: frameFor(page), text: textOf(parse(page).body), links, images, other, skipped: shelf.skipped, used: shelf.used };
}

/** Only addresses that people recognise as links, written the way the browser would open them. */
function safeLink(href) {
  let u;
  try {
    u = new URL(href);
  } catch {
    return null;
  }
  return /^(?:https?|mailto):$/.test(u.protocol) && u.href.length <= 8000 ? u : null;
}

/** The policy comes first, before anything from the mail. */
export function frameFor(page) {
  const head = `<meta http-equiv="Content-Security-Policy" content="${FRAME_POLICY}"><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta http-equiv="x-dns-prefetch-control" content="off"><style>${BASE}</style>`;
  const m = /^<html[^<>]*><head>/.exec(page);
  if (!m) throw new Error("unexpected page");
  return `<!DOCTYPE html>${m[0]}${head}${page.slice(m[0].length)}`;
}
