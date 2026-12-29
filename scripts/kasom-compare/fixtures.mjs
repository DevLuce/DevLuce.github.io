/** Creates the test documents (fictional text) in $KC_WORK/fixtures. Usage: node scripts/kasom-compare/fixtures.mjs */
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { deflateSync } from "node:zlib";
import { zipSync, strToU8 } from "../../firebase-hosting/public/kasom-compare/assets/vendor/fflate-0.8.4/fflate.mjs";
import { SAMPLES } from "../i18n/kasom-compare-samples.mjs";
import { chromium, FIX } from "./lib.mjs";

fs.rmSync(FIX, { recursive: true, force: true });
fs.mkdirSync(FIX, { recursive: true });
const at = (n) => path.join(FIX, n);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const LANGS = ["en", "ko", "ja", "es", "de", "zh-Hant"];

/* ---------- Long bodies: distinct sentences, so every change can be traced ---------- */
const SENTENCE = {
  en: (i) => `Clause ${i}: the supplier shall keep batch ${i * 7} in a dry, well-ventilated store-room and shall report any long-term irregularities to the responsible administrator within ${i + 3} working days.`,
  de: (i) => `Absatz ${i}: Der Lieferant bewahrt Charge ${i * 7} trocken auf und meldet Unregelmäßigkeiten der verantwortlichen Qualitätssicherungsabteilung innerhalb von ${i + 3} Werktagen schriftlich.`,
  es: (i) => `Cláusula ${i}: el proveedor conservará el lote ${i * 7} en un almacén seco y comunicará cualquier irregularidad a la administración responsable en un plazo de ${i + 3} días hábiles.`,
  ko: (i) => `제${i}항 공급자는 ${i * 7}번 묶음을 건조하고 통풍이 잘되는 창고에 보관하며, 이상이 발견되면 ${i + 3}영업일 이내에 담당 관리자에게 서면으로 알려야 한다.`,
  ja: (i) => `第${i}項 供給者は第${i * 7}号の製品を乾燥した風通しのよい倉庫に保管し、異常を発見した場合は${i + 3}営業日以内に担当マネージャーへ書面で報告しなければならない。`,
  "zh-Hant": (i) => `第${i}項 供應商應將第${i * 7}號產品存放於乾燥且通風良好之倉庫，如發現異常，應於${i + 3}個工作日內以書面通知負責之管理人員。`,
};
const body = (lang, n) => Array.from({ length: n }, (_, i) => SENTENCE[lang](i + 1));
const html = (paras, css = "") => `<!doctype html><meta charset="utf-8"><style>body{font:12pt/1.6 "Times New Roman","Apple SD Gothic Neo","Hiragino Sans",serif;margin:0}p{margin:0 0 10pt}${css}</style>${paras.map((p) => `<p>${esc(p)}</p>`).join("")}`;

const browser = await chromium.launch();
const context = await browser.newContext();
async function pdf(name, content, opts = {}) {
  const page = await context.newPage();
  await page.setContent(content);
  const margin = opts.margin || "20mm";
  await page.pdf({ path: at(name), format: opts.format || "A4", margin: { top: margin, bottom: margin, left: margin, right: margin }, displayHeaderFooter: Boolean(opts.header), headerTemplate: opts.header || "<span></span>", footerTemplate: opts.footer || "<span></span>", tagged: false });
  await page.close();
}
const HF = 'style="font-size:9px;width:100%;text-align:center"';

for (const lang of LANGS) {
  const paras = body(lang, 34);
  await pdf(`${lang}-base.pdf`, html(paras));
  await pdf(`${lang}-margin.pdf`, html(paras), { margin: "27mm" });
  await pdf(`${lang}-font.pdf`, html(paras, 'body{font:14pt/1.5 Arial,"AppleGothic","Hiragino Sans GB",sans-serif}'));
  await pdf(`${lang}-letter.pdf`, html(paras), { format: "Letter", margin: "12mm" });
  // Real edits: a number, a negation or word, one character, one added paragraph that shifts every later page.
  const edited = [...paras];
  edited[2] = edited[2].replace(/21/, "22");
  edited[9] = edited[9].replace({ en: "shall report", de: "meldet", es: "comunicará", ko: "알려야 한다", ja: "報告しなければならない", "zh-Hant": "應於" }[lang], { en: "shall not report", de: "meldet nicht", es: "no comunicará", ko: "알리지 않아도 된다", ja: "報告しなくてもよい", "zh-Hant": "無須於" }[lang]);
  edited[20] = edited[20].replace({ en: "store-room", de: "Lieferant", es: "lote", ko: "창고", ja: "倉庫", "zh-Hant": "倉庫" }[lang], { en: "stare-room", de: "Lieferent", es: "bote", ko: "창구", ja: "倉車", "zh-Hant": "倉車" }[lang]);
  edited.splice(5, 0, { en: "New paragraph inserted here.", de: "Hier steht ein neuer Absatz.", es: "Aquí hay un párrafo nuevo.", ko: "여기에 새 문단을 넣었다.", ja: "ここに新しい段落を追加した。", "zh-Hant": "此處新增一個段落。" }[lang]);
  const head = (v) => `<div ${HF}>Supply Agreement ${v} — Confidential</div>`;
  const foot = `<div ${HF}><span class="pageNumber"></span> / <span class="totalPages"></span></div>`;
  await pdf(`${lang}-head-v1.pdf`, html(paras), { header: head("v1"), footer: foot });
  await pdf(`${lang}-head-v2.pdf`, html(edited), { header: head("v2"), footer: foot, margin: "24mm" });
  await pdf(`${lang}-sample-a.pdf`, html(SAMPLES[lang].a.split("\n\n")));
  await pdf(`${lang}-sample-b.pdf`, html(SAMPLES[lang].b.split("\n\n")), { margin: "30mm" });
}

/* Two columns, table with a changed bottom-of-page number, form fields */
await pdf("en-columns.pdf", html(body("en", 34), "body{columns:2;column-gap:12mm}"));
const table = (v) => `${html([], "td{border:1px solid;padding:20pt 30pt}.pg{height:200mm;page-break-after:always;display:flex;flex-direction:column;justify-content:space-between}")}${[1, 2, 3, 4].map((p) => `<div class="pg"><p>Price list part ${p}</p><div>${["480", "1200", "75", v][p - 1]}</div></div>`).join("")}`;
await pdf("table-v1.pdf", table("310"));
await pdf("table-v2.pdf", table("319"));

/* Scan: a picture of a page. Mixed: one scanned page among text pages. */
const shot = await context.newPage();
await shot.setContent(html(body("en", 6)));
const png = `data:image/png;base64,${(await shot.screenshot()).toString("base64")}`;
await shot.close();
const img = `<img src="${png}" style="width:100%">`;
await pdf("scan.pdf", `${img}<div style="page-break-after:always"></div>${img}`);
const mixed = body("en", 24);
await pdf("mixed.pdf", `${html(mixed)}<div style="page-break-before:always">${img}</div>`);

/* Page limits */
const pagesOf = (n) => `<style>div{page-break-after:always}</style>${Array.from({ length: n }, (_, i) => `<div>Page body number ${i + 1} with enough text to count as text.</div>`).join("")}`;
const big = (n) => `<style>div:not(:last-child){page-break-after:always}</style>${pagesOf(n).replace(/<style>.*?<\/style>/, "")}`;
await pdf("p150.pdf", big(150));
await pdf("p151.pdf", big(151));
const heavy = (seed) => `<style>div:not(:last-child){page-break-after:always}</style>${Array.from({ length: 150 }, (_, p) => `<div>${Array.from({ length: 14 }, (_, i) => `<p>${esc(SENTENCE.ko(p * 14 + i + 1).replace("담당", (p * 14 + i) % seed === 0 ? "총괄" : "담당"))}</p>`).join("")}</div>`).join("")}`;
await pdf("ko-150-a.pdf", heavy(1e9));
await pdf("ko-150-b.pdf", heavy(97), { margin: "18mm" });
await browser.close();

/* ---------- Saved again by a different producer (macOS Quartz), and password-protected ---------- */
const swift = at("resave.swift");
fs.writeFileSync(swift, `import PDFKit
for l in ["en","ko","ja","es","de","zh-Hant"] {
  let d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1] + "/" + l + "-base.pdf"))!
  d.write(toFile: CommandLine.arguments[1] + "/" + l + "-resaved.pdf")
}
let d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1] + "/en-base.pdf"))!
d.write(toFile: CommandLine.arguments[1] + "/locked.pdf", withOptions: [.userPasswordOption: "secret", .ownerPasswordOption: "owner"])
d.write(toFile: CommandLine.arguments[1] + "/owner-only.pdf", withOptions: [.ownerPasswordOption: "owner"])
`);
execFileSync("swift", [swift, FIX], { stdio: ["ignore", "ignore", "inherit"] });
fs.rmSync(swift);

/* ---------- Hand-written PDFs ---------- */
function rawPdf(objects) {
  let out = "%PDF-1.7\n%\u00e2\u00e3\n";
  const offsets = [];
  objects.forEach((o, i) => {
    offsets.push(Buffer.byteLength(out, "latin1"));
    out += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const start = Buffer.byteLength(out, "latin1");
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`;
  return Buffer.from(out, "latin1");
}
const stream = (s, dict = "") => `<<${dict}/Length ${s.length}>>\nstream\n${s}\nendstream`;
const hex16 = (s) => [...s].map((c) => c.charCodeAt(0).toString(16).padStart(4, "0")).join("");
// CJK fonts that are not embedded: readable only with the CMap files that pdf.js loads on demand.
const cid = (font, cmap, ordering, lines) =>
  rawPdf([
    "<</Type/Catalog/Pages 2 0 R>>",
    "<</Type/Pages/Kids[3 0 R]/Count 1>>",
    "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>",
    stream(`BT /F1 14 Tf 60 760 Td 20 TL ${lines.map((l) => `<${hex16(l)}> Tj T*`).join(" ")} ET`),
    `<</Type/Font/Subtype/Type0/BaseFont/${font}/Encoding/${cmap}/DescendantFonts[6 0 R]>>`,
    `<</Type/Font/Subtype/CIDFontType0/BaseFont/${font}/CIDSystemInfo<</Registry(Adobe)/Ordering(${ordering})/Supplement 1>>/FontDescriptor 7 0 R/DW 1000>>`,
    `<</Type/FontDescriptor/FontName/${font}/Flags 6/FontBBox[0 -200 1000 900]/ItalicAngle 0/Ascent 880/Descent -120/CapHeight 880/StemV 80>>`,
  ]);
const CID = [
  ["ko", "HYSMyeongJo-Medium", "UniKS-UCS2-H", "Korea1", ["계약 금액은 삼백만 원으로 한다.", "납품 기한은 오월 말일이다."], ["계약 금액은 사백만 원으로 한다.", "납품 기한은 오월 말일이다."]],
  ["ja", "HeiseiMin-W3", "UniJIS-UCS2-H", "Japan1", ["契約金額は三百万円とする。", "納品期限は五月末日である。"], ["契約金額は四百万円とする。", "納品期限は五月末日である。"]],
  ["zh-Hant", "MSung-Light", "UniCNS-UCS2-H", "CNS1", ["合約金額為三百萬元整。", "交貨期限為五月底以前。"], ["合約金額為四百萬元整。", "交貨期限為五月底以前。"]],
];
for (const [lang, font, cmap, ordering, a, b] of CID) {
  fs.writeFileSync(at(`${lang}-cid-a.pdf`), cid(font, cmap, ordering, a));
  fs.writeFileSync(at(`${lang}-cid-b.pdf`), cid(font, cmap, ordering, b));
}
const form = (amount, checked) =>
  rawPdf([
    "<</Type/Catalog/Pages 2 0 R/AcroForm<</Fields[5 0 R 6 0 R]>>>>",
    "<</Type/Pages/Kids[3 0 R]/Count 1>>",
    "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 7 0 R>>>>/Annots[5 0 R 6 0 R]>>",
    stream("BT /F1 14 Tf 60 760 Td (Order form. Amount and express delivery option:) Tj ET"),
    `<</Type/Annot/Subtype/Widget/FT/Tx/T(amount)/V(${amount})/Rect[60 700 260 724]/P 3 0 R>>`,
    `<</Type/Annot/Subtype/Widget/FT/Btn/T(express)/V/${checked ? "Yes" : "Off"}/AS/${checked ? "Yes" : "Off"}/AP<</N<</Yes 8 0 R/Off 8 0 R>>>>/Rect[60 660 80 680]/P 3 0 R>>`,
    "<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>",
    stream("", "/Type/XObject/Subtype/Form/BBox[0 0 20 20]"),
  ]);
fs.writeFileSync(at("form-a.pdf"), form("1200", false));
fs.writeFileSync(at("form-b.pdf"), form("1700", true));
// Decompression bomb: 1.5 GB of spaces in one page's content stream.
const bomb = deflateSync(Buffer.alloc(1_500_000_000, 0x20), { level: 9 }).toString("latin1");
fs.writeFileSync(at("bomb.pdf"), rawPdf(["<</Type/Catalog/Pages 2 0 R>>", "<</Type/Pages/Kids[3 0 R]/Count 1>>", "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<<>>>>", stream(bomb, "/Filter/FlateDecode")]));
fs.writeFileSync(at("xfa.pdf"), rawPdf([
  "<</Type/Catalog/Pages 2 0 R/NeedsRendering true/AcroForm<</Fields[]/XFA 5 0 R>>>>",
  "<</Type/Pages/Kids[3 0 R]/Count 1>>",
  "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>>>>>>>",
  stream("BT /F1 14 Tf 60 760 Td (Please wait. If this message is not replaced, your viewer may not support this form.) Tj ET"),
  stream('<xdp:xdp xmlns:xdp="http://ns.adobe.com/xdp/"><template xmlns="http://www.xfa.org/schema/xfa-template/3.3/"><subform name="form1" layout="tb"><pageSet><pageArea name="Page1"><contentArea h="10in" w="8in"/><medium long="11in" short="8.5in" stock="letter"/></pageArea></pageSet><subform><draw name="t" h="1in" w="4in"><value><text>Hidden form text</text></value></draw></subform></subform></template></xdp:xdp>'),
]));

/* ---------- DOCX ---------- */
const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"';
const docXml = (inner) => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:document ${W}><w:body>${inner}<w:sectPr/></w:body></w:document>`;
const para = (...runs) => `<w:p><w:pPr><w:tabs><w:tab w:val="left" w:pos="720"/></w:tabs></w:pPr>${runs.map((r) => (r[0] === "<" ? r : `<w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(r)}</w:t></w:r>`)).join("")}</w:p>`;
const docx = (name, parts, opts) => fs.writeFileSync(at(name), zipSync(Object.fromEntries(Object.entries({ "[Content_Types].xml": "<Types/>", ...parts }).map(([k, v]) => [k, typeof v === "string" ? strToU8(v) : v])), opts));
const note = (t) => `<?xml version="1.0"?><w:footnotes ${W}><w:footnote w:id="1">${para(t)}</w:footnote></w:footnotes>`;
const common = (amount) => para("The fee is ", amount, " dollars & taxes.") + `<w:tbl><w:tr><w:tc>${para("Item")}</w:tc><w:tc>${para("Pens")}</w:tc></w:tr></w:tbl>`;
docx("word-a.docx", { "word/document.xml": docXml(common("500") + para("Payment is due in 30 days.")), "word/footnotes.xml": note("Rates are fixed until May.") });
// Same text, differently split runs, a tracked deletion, moved-away text and a duplicate fallback drawing: no real change.
docx("word-same.docx", {
  "word/document.xml": docXml(
    common("500") +
      para("Pay", "ment is due", '<w:del w:id="1"><w:r><w:delText> immediately</w:delText></w:r></w:del>', '<w:moveFrom><w:r><w:t> gone</w:t></w:r></w:moveFrom>', " in 30 days.", "<mc:AlternateContent><mc:Fallback><w:r><w:t>dup</w:t></w:r></mc:Fallback></mc:AlternateContent>", "<!-- <w:t>no</w:t> -->")
  ),
  "word/footnotes.xml": note("Rates are fixed until May."),
});
docx("word-b.docx", { "word/document.xml": docXml(common("700") + para("Payment is not due in 30 days.")), "word/footnotes.xml": note("Rates are fixed until June.") });
const bombXml = new Uint8Array(400_000_000).fill(0x20);
bombXml.set(strToU8(docXml(para("x")).replace("</w:p>", "")));
docx("bomb.docx", { "word/document.xml": bombXml }, { level: 6 });
{
  // The same bomb with a false "uncompressed size" of 1,000 bytes in the zip headers.
  const lie = Buffer.from(fs.readFileSync(at("bomb.docx")));
  const real = Buffer.alloc(4);
  real.writeUInt32LE(400_000_000);
  for (let i = lie.indexOf(real); i >= 0; i = lie.indexOf(real, i + 1)) lie.writeUInt32LE(1000, i);
  fs.writeFileSync(at("bomb-lie.docx"), lie);
}
docx("entities.docx", { "word/document.xml": `<!DOCTYPE x [<!ENTITY a "aaaaaaaaaa"><!ENTITY b "&a;&a;&a;&a;&a;&a;&a;&a;">]>${docXml(para("x"))}` });
docx("deep.docx", { "word/document.xml": docXml("<w:p>".repeat(200_000)) });
docx("html.docx", { "word/document.xml": docXml(para('<w:r><w:t>&lt;img src=x onerror="window.__xss=1"&gt;&lt;script&gt;window.__xss=1&lt;/script&gt; safe</w:t></w:r>')) });
docx("cut.docx", { "word/document.xml": docXml(common("500")).slice(0, 400) });
docx("sheet-inside.docx", { "xl/workbook.xml": "<workbook/>" });
fs.writeFileSync(at("table.xlsx"), fs.readFileSync(at("sheet-inside.docx")));
const ole = Buffer.concat([Buffer.from("d0cf11e0a1b11ae1", "hex"), Buffer.alloc(2048)]);
fs.writeFileSync(at("report.hwp"), ole);
fs.writeFileSync(at("locked.docx"), ole);
fs.writeFileSync(at("rtf.rtf"), `{\\rtf1\\ansi The fee is 500 dollars.\\par Second line.}`);
execFileSync("textutil", ["-convert", "docx", "-output", at("mac-a.docx"), at("rtf.rtf")]);
fs.writeFileSync(at("rtf.rtf"), `{\\rtf1\\ansi\\b The fee is 500 dollars.\\b0\\par Third line.}`);
execFileSync("textutil", ["-convert", "docx", "-output", at("mac-b.docx"), at("rtf.rtf")]);
fs.rmSync(at("rtf.rtf"));

/* ---------- Text and broken files ---------- */
const text = "Größe: 10 m²\n한글 문서 비교\n日本語の文書\n繁體中文文件\n";
fs.writeFileSync(at("utf8.txt"), text);
fs.writeFileSync(at("utf8bom.txt"), `\ufeff${text}`);
fs.writeFileSync(at("utf16le.txt"), Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(text, "utf16le")]));
fs.writeFileSync(at("utf16be.txt"), Buffer.concat([Buffer.from([0xfe, 0xff]), Buffer.from(text, "utf16le").swap16()]));
fs.writeFileSync(at("note.md"), `# ${text}`);
fs.writeFileSync(at("cp949.txt"), Buffer.from("b0e8bee0bcad20bcf6c1a4", "hex"));
fs.writeFileSync(at("empty.txt"), "");
fs.writeFileSync(at("empty.pdf"), "");
fs.writeFileSync(at("blank.txt"), " \n\t\n");
const base = fs.readFileSync(at("en-base.pdf"));
fs.writeFileSync(at("cut.pdf"), base.subarray(0, 900));
fs.writeFileSync(at("noise.pdf"), crypto.randomBytes(50_000));
fs.writeFileSync(at("fake.pdf"), "This is not a PDF.");
fs.writeFileSync(at("over25.pdf"), Buffer.concat([base, Buffer.alloc(25 * 1024 * 1024 + 1 - base.length, 0x20)]));
fs.writeFileSync(at("over25.txt"), Buffer.alloc(25 * 1024 * 1024 + 1, 0x61));
fs.writeFileSync(at("long.txt"), "word ".repeat(1_300_000)); // 6.5 M characters, under 25 MB
const words = (seed, n) => {
  let x = seed;
  return Array.from({ length: n }, () => `w${(x = (Math.imul(x, 1103515245) + 12345) >>> 1) % 20000}`).join(" ");
};
fs.writeFileSync(at("chaos-a.txt"), words(1, 280_000));
fs.writeFileSync(at("chaos-b.txt"), words(2, 280_000));
console.log(`${fs.readdirSync(FIX).length} fixtures in ${FIX}`);
