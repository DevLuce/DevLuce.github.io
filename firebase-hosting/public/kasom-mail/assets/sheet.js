/* Kasom Mail — the copy of a mail that is printed. It is part of our own page, so nothing is taken over as HTML:
 * known elements are built again one by one, with a few checked attributes. No styles, classes, ids, names or links. */
const KEEP = new Set("p div br hr h1 h2 h3 h4 h5 h6 ul ol li dl dt dd table caption thead tbody tfoot tr td th b strong i em u s strike del ins sub sup small big code pre blockquote span".split(" "));
const AS = { center: "div", font: "span", a: "span", article: "div", section: "div", header: "div", footer: "div", main: "div", nav: "div", aside: "div", address: "div", figure: "div", figcaption: "div", tt: "code", samp: "code", kbd: "code" };
const SKIP = new Set("script style title head template svg math noscript iframe frame object embed applet link meta base form input button select textarea option video audio canvas map area dialog slot".split(" "));
const PICTURE = /^data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/;
const HTML = "http://www.w3.org/1999/xhtml";

const number = (value, most) => (/^\d{1,5}$/.test(value || "") ? Math.min(+value, most) : 0);

/** Copies `root` (from a document that is not shown) into new elements of this page. */
export function rebuild(root) {
  const top = document.createElement("div");
  const pairs = [[root, top]];
  while (pairs.length) {
    const [from, to] = pairs.pop();
    for (const n of from.childNodes) {
      if (n.nodeType === 3) to.append(n.data);
      if (n.nodeType !== 1) continue;
      const tag = n.localName;
      if (n.namespaceURI !== HTML || SKIP.has(tag)) continue;
      const attr = (name) => n.getAttributeNode(name)?.value || "";
      if (tag === "img") {
        const src = attr("src");
        const alt = attr("alt").slice(0, 300);
        if (PICTURE.test(src) && !n.hasAttribute("data-blocked")) {
          const img = document.createElement("img");
          img.alt = alt;
          for (const side of ["width", "height"]) if (number(attr(side), 2000)) img[side] = number(attr(side), 2000);
          img.src = src;
          to.append(img);
        } else if (alt) to.append(`[${alt}]`);
        continue;
      }
      const name = KEEP.has(tag) ? tag : AS[tag];
      if (!name) {
        pairs.push([n, to.appendChild(document.createElement("span"))]);
        continue;
      }
      const e = document.createElement(name);
      if (tag === "td" || tag === "th") {
        if (number(attr("colspan"), 100) > 1) e.colSpan = number(attr("colspan"), 100);
        if (number(attr("rowspan"), 1000) > 1) e.rowSpan = number(attr("rowspan"), 1000);
      }
      if (tag === "ol" && number(attr("start"), 99_999)) e.start = number(attr("start"), 99_999);
      if (/^(?:ltr|rtl)$/i.test(attr("dir"))) e.dir = attr("dir").toLowerCase();
      if (/^(?:left|right|center|justify)$/i.test(attr("align")) && tag !== "table") e.align = attr("align").toLowerCase();
      if (tag === "table" && number(attr("border"), 9)) e.border = "1";
      to.append(e);
      pairs.push([n, e]);
    }
  }
  return top;
}

/** page: clean HTML from sanitize.js, or null for a plain text mail. */
export function fillSheet(sheet, { fields, subject, page, text, files, filesTitle }) {
  const make = (tag, content) => Object.assign(document.createElement(tag), content === undefined ? {} : { textContent: content });
  const list = make("dl");
  for (const [name, value] of fields) list.append(make("dt", name), make("dd", value));
  const body = page === null ? make("pre", text) : rebuild(new DOMParser().parseFromString(page, "text/html").body);
  const parts = [make("h1", subject), list, make("hr"), body];
  if (files.length) {
    const names = make("ul");
    for (const f of files) names.append(make("li", f));
    parts.push(make("hr"), make("h2", filesTitle), names);
  }
  sheet.replaceChildren(...parts);
  // Words are broken only inside tables that would not fit on the paper otherwise.
  sheet.classList.add("is-measured");
  const wide = [...body.querySelectorAll("table")].filter((t) => t.offsetWidth > sheet.clientWidth + 1);
  for (const t of wide) t.dataset.wide = "";
  sheet.classList.remove("is-measured");
}
