/* Kasom Mail — rewrites the CSS of a mail so that it cannot load anything. The text is split into tokens the way browsers
 * do it (escapes and comments resolved) and written out again from those tokens, so u\72l( is the same as url( here too. */
const KEEP_AT = new Set(["media", "supports"]);
const FETCH = new Set(["url", "src", "image", "image-set", "-webkit-image-set", "cross-fade", "-webkit-cross-fade", "element", "-moz-element", "paint", "expression"]);
const SPACE = /[ \t\n\r\f]/;
const NAME = /[-\w\u0080-\uffff]/;
const HEX = /[0-9a-f]/i;

function* tokens(css) {
  let i = 0;
  const n = css.length;
  const escaped = (p) => css[p] === "\\" && p + 1 < n && !/[\n\r\f]/.test(css[p + 1]);
  const starts = (p) => (css[p] === "-" ? css[p + 1] === "-" || /[a-z_\u0080-\uffff]/i.test(css[p + 1] || "") || escaped(p + 1) : /[a-z_\u0080-\uffff]/i.test(css[p] || "") || escaped(p));
  const unescape = () => {
    i++;
    let hex = "";
    while (hex.length < 6 && HEX.test(css[i] || "")) hex += css[i++];
    if (!hex) return css[i++] ?? "\ufffd";
    if (css[i] === "\r" && css[i + 1] === "\n") i += 2;
    else if (SPACE.test(css[i] || "")) i++;
    const v = parseInt(hex, 16);
    return v === 0 || v > 0x10ffff || (v >= 0xd800 && v < 0xe000) ? "\ufffd" : String.fromCodePoint(v);
  };
  const name = () => {
    let s = "";
    while (i < n) {
      if (escaped(i)) s += unescape();
      else if (NAME.test(css[i])) s += css[i++];
      else break;
    }
    return s;
  };
  while (i < n) {
    const c = css[i];
    if (c === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end < 0 ? n : end + 2;
      yield { t: "space" };
    } else if (SPACE.test(c)) {
      while (SPACE.test(css[i] || "")) i++;
      yield { t: "space" };
    } else if (c === '"' || c === "'") {
      let v = "";
      i++;
      while (i < n && css[i] !== c && !/[\n\r\f]/.test(css[i])) {
        if (css[i] !== "\\") v += css[i++];
        else if (i + 1 >= n) i++;
        else if (/[\n\r\f]/.test(css[i + 1])) i += css[i + 1] === "\r" && css[i + 2] === "\n" ? 3 : 2;
        else v += unescape();
      }
      const bad = i < n && css[i] !== c;
      if (!bad) i++;
      yield { t: bad ? "bad" : "string", v };
    } else if (/[0-9]/.test(c) || (/[.+-]/.test(c) && /^[+-]?\.?[0-9]/.test(css.slice(i, i + 3)))) {
      const num = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/i.exec(css.slice(i, i + 80))[0];
      i += num.length;
      yield { t: "number", v: num, unit: css[i] === "%" ? (i++, "%") : starts(i) ? name() : "" };
    } else if (c === "#" && (NAME.test(css[i + 1] || "") || escaped(i + 1))) {
      i++;
      yield { t: "hash", v: name() };
    } else if (c === "@" && starts(i + 1)) {
      i++;
      yield { t: "at", v: name().toLowerCase() };
    } else if (starts(i)) {
      const v = name();
      if (css[i] !== "(") {
        yield { t: "ident", v };
        continue;
      }
      i++;
      if (v.toLowerCase() === "url") {
        let p = i;
        while (SPACE.test(css[p] || "")) p++;
        if (css[p] !== '"' && css[p] !== "'") {
          i = p;
          let u = "";
          while (i < n && css[i] !== ")") u += escaped(i) ? unescape() : css[i++];
          i++;
          yield { t: "url", v: u.trim() };
          continue;
        }
      }
      yield { t: "function", v: v.toLowerCase() };
    } else {
      i++;
      if (css.startsWith("!--", i) && c === "<") i += 3;
      else if (css.startsWith("->", i) && c === "-") i += 2;
      else yield { t: /[(){}[\]]/.test(c) ? "bracket" : "mark", v: c };
    }
  }
}

const hex = (c) => `\\${c.codePointAt(0).toString(16)} `;
const writeName = (s) => s.replace(/[^-\w\u0080-\uffff]/g, hex).replace(/^(-?)(\d)/, (_, dash, d) => dash + hex(d));
const writeString = (s) => `"${s.replace(/["\\<>&\0-\x1f\x7f]/g, hex)}"`;
function write(k) {
  switch (k.t) {
    case "space": return " ";
    case "string": return writeString(k.v);
    case "number": return k.v + (k.unit === "%" ? "%" : writeName(k.unit));
    case "hash": return `#${k.v.replace(/[^-\w\u0080-\uffff]/g, hex)}`;
    case "at": return `@${writeName(k.v)}`;
    case "ident": return writeName(k.v);
    case "function": return `${writeName(k.v)}(`;
    case "bracket": return k.v;
    case "mark": return k.v === "<" ? "< " : k.v === "\\" || k.v === "&" || k.v === "/" ? (k.v === "/" ? "/ " : "") : k.v;
    default: return "";
  }
}

/** picture(address): a data: address to use instead, or null. isExternal(address): would it leave this device?
 *  Returns { css, images, other }: how many outside pictures and other outside files were taken out. */
export function cleanCss(text, { picture, isExternal }) {
  const list = [...tokens(text)];
  const out = [];
  let images = 0;
  let other = 0;
  /** Index after the bracket that closes the one before `from`. */
  const close = (from) => {
    let depth = 1;
    let i = from;
    for (; i < list.length && depth; i++) {
      const k = list[i];
      if (k.t === "function" || (k.t === "bracket" && /[({[]/.test(k.v))) depth++;
      else if (k.t === "bracket") depth--;
    }
    return i;
  };
  const addresses = (from, to) => list.slice(from, to).filter((k) => k.t === "url" || k.t === "string").map((k) => k.v);
  for (let i = 0; i < list.length; i++) {
    const k = list[i];
    if (k.t === "at" && !KEEP_AT.has(k.v)) {
      let end = i + 1;
      while (end < list.length && !(list[end].t === "mark" && list[end].v === ";") && !(list[end].t === "bracket" && /[{}]/.test(list[end].v))) end++;
      if (list[end]?.v === "{") end = close(end + 1);
      else if (list[end]?.v === "}") end--;
      else end++;
      const found = addresses(i, end).filter(isExternal).length;
      if (k.v === "import") other += found ? 1 : 0;
      else if (k.v === "font-face") other += found;
      else if (k.v !== "charset" && k.v !== "namespace") images += found;
      i = Math.max(i, end - 1);
    } else if (k.t === "url") {
      const data = picture(k.v);
      if (!data && isExternal(k.v)) images++;
      out.push(data ? `url(${writeString(data)})` : "none");
    } else if (k.t === "function" && FETCH.has(k.v)) {
      const end = close(i + 1);
      const inside = addresses(i + 1, end);
      const data = k.v === "url" && inside.length === 1 ? picture(inside[0]) : null;
      if (!data && inside.some(isExternal)) images++;
      out.push(data ? `url(${writeString(data)})` : "none");
      i = end - 1;
    } else out.push(write(k));
  }
  return { css: out.join(""), images, other };
}
