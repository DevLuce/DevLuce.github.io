/** Creates the test files (made-up text) in $KR_WORK/fixtures. Usage: node scripts/kasom-redact/fixtures.mjs */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium, FIX, WORK } from "./lib.mjs";
import { HIDDEN } from "./secrets.mjs";

fs.rmSync(FIX, { recursive: true, force: true });
fs.mkdirSync(FIX, { recursive: true });
const put = (name, data) => fs.writeFileSync(path.join(FIX, name), data);

/** Objects are strings (latin1). Object 1 is the catalog. Streams stay unpacked, so any copied part would be easy to find. */
function pdf(objects, trailer = "") {
  let out = "%PDF-1.7\n%\u00e2\u00e3\n";
  const offsets = [];
  objects.forEach((o, i) => {
    offsets.push(out.length);
    out += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const start = out.length;
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<</Size ${objects.length + 1}/Root 1 0 R${trailer}>>\nstartxref\n${start}\n%%EOF`;
  return Buffer.from(out, "latin1");
}
const stream = (s, dict = "") => `<<${dict}/Length ${s.length}>>\nstream\n${s}\nendstream`;
const FONT = "<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>";
const S = HIDDEN;

/* Everything a PDF can carry besides what is on the page */
put("full.pdf", pdf([
  "<</Type/Catalog/Pages 2 0 R/AcroForm<</Fields[8 0 R]>>/Names<</EmbeddedFiles<</Names[(a.txt) 10 0 R]>>/JavaScript<</Names[(j) 12 0 R]>>>>/Outlines 13 0 R/Metadata 15 0 R/OCProperties<</OCGs[16 0 R]/D<</OFF[16 0 R]>>>>>>",
  "<</Type/Pages/Kids[3 0 R]/Count 1>>",
  "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>/Properties<</L1 16 0 R>>>>/Annots[6 0 R 7 0 R 8 0 R 17 0 R]>>",
  stream(`BT /F1 14 Tf 60 760 Td (Write to ${S.email} today.) Tj 0 -30 Td (Phone ${S.phone}) Tj 0 -30 Td (${S.line}) Tj 3 Tr 0 -30 Td (${S.invisible}) Tj ET /OC /L1 BDC BT /F1 14 Tf 60 400 Td (${S.layer}) Tj ET EMC`),
  FONT,
  `<</Type/Annot/Subtype/FreeText/Rect[60 500 300 540]/DA(/Helv 12 Tf 0 g)/Contents(${S.note})>>`,
  `<</Type/Annot/Subtype/Link/Rect[60 450 300 470]/A<</S/URI/URI(${S.link})>>>>`,
  `<</Type/Annot/Subtype/Widget/FT/Tx/T(name)/V(${S.field})/DA(/Helv 12 Tf 0 g)/Rect[60 550 300 574]/P 3 0 R>>`,
  `<</Title(${S.title})/Author(${S.author})/Creator(${S.author})/CreationDate(D:20260102030405Z)>>`,
  "<</Type/Filespec/F(a.txt)/UF(a.txt)/EF<</F 11 0 R>>>>",
  stream(S.attachment, "/Type/EmbeddedFile"),
  `<</S/JavaScript/JS(app.alert\\("${S.script}"\\))>>`,
  "<</Type/Outlines/First 14 0 R/Last 14 0 R/Count 1>>",
  `<</Title(${S.outline})/Parent 13 0 R/Dest[3 0 R/Fit]>>`,
  stream(`<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${S.xmp}</dc:title></rdf:Description></rdf:RDF></x:xmpmeta>`, "/Type/Metadata/Subtype/XML"),
  "<</Type/OCG/Name(Layer)>>",
  `<</Type/Annot/Subtype/Text/Rect[400 500 420 520]/Contents(${S.sticky})>>`,
], "/Info 9 0 R"));

/* Red text is what must disappear: after saving, any red pixel left is a miss. */
const redPage = (dict, body) => pdf([
  "<</Type/Catalog/Pages 2 0 R>>",
  "<</Type/Pages/Kids[3 0 R]/Count 1>>",
  `<</Type/Page/Parent 2 0 R/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>/XObject<</X 6 0 R>>>>${dict}>>`,
  stream(body),
  FONT,
  stream(`BT /F1 12 Tf 1 0 0 rg 0 0 Td (form@example.com) Tj ET`, "/Type/XObject/Subtype/Form/BBox[-20 -20 300 40]/Matrix[1 0 0 1 200 300]/Resources<</Font<</F1 5 0 R>>>>"),
]);
const words = `BT /F1 13 Tf 100 600 Td (Contact ) Tj 1 0 0 rg [(red.jo) -40 (hn@exam) 30 (ple.com)] TJ 0 g ( or ) Tj 1 0 0 rg (\\(555\\) 555-0123) Tj 0 g (.) Tj ET
BT /F1 1 Tf 9 0 0 11 100 560 Tm 120 Tz 0.05 Tc (Wide: ) Tj 1 0 0 rg (wide@example.com) Tj 0 g ( end) Tj ET
q 0.966 0.259 -0.259 0.966 120 400 cm BT /F1 12 Tf 0 0 Td (Tilted ) Tj 1 0 0 rg (tilted@example.com) Tj 0 g ( end) Tj ET Q
q /X Do Q`;
for (const turn of [0, 90, 180, 270]) put(`turn-${turn}.pdf`, redPage(`/MediaBox[0 0 600 800]/CropBox[60 200 480 700]/Rotate ${turn}`, words));
put("offset.pdf", redPage("/MediaBox[-100 -50 500 750]/UserUnit 1.5", `q 1 0 0 1 -100 -50 cm ${words} Q`));

/* Letters that would be markup if anything treated document text as HTML */
put("markup.pdf", redPage("/MediaBox[0 0 600 800]", `BT /F1 13 Tf 40 700 Td (<img src=x onerror=alert\\(1\\)> <b>bold@example.com</b> &amp;) Tj ET`));

const simple = (n) => pdf([
  "<</Type/Catalog/Pages 2 0 R>>",
  `<</Type/Pages/Kids[${Array.from({ length: n }, (_, i) => `${4 + i * 2} 0 R`).join(" ")}]/Count ${n}>>`,
  FONT,
  ...Array.from({ length: n }, (_, i) => [
    `<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents ${5 + i * 2} 0 R/Resources<</Font<</F1 3 0 R>>>>>>`,
    stream(`BT /F1 20 Tf 60 760 Td (Page ${i + 1}: page${i + 1}@example.com) Tj ET`),
  ]).flat(),
]);
put("p1.pdf", simple(1));
put("p5.pdf", simple(5));
put("p6.pdf", simple(6));
put("cut.pdf", Buffer.concat([Buffer.from("%PDF-1.7\n"), Buffer.alloc(400, 0x41)]));
put("empty.pdf", Buffer.alloc(0));
put("note.pdf", Buffer.from("This is a text file with the wrong ending."));
put("huge.pdf", Buffer.concat([simple(1), Buffer.alloc(26 * 1024 * 1024, 0x20)]));
// A PNG header that claims 40,000 x 40,000 pixels.
const claim = Buffer.from("89504e470d0a1a0a0000000d4948445200009c4000009c400800000000", "hex");
put("claim.png", Buffer.concat([claim, Buffer.alloc(64)]));

/* Pictures: a photo of a page, as JPEG with camera details and as PNG with a text note; and the same photo as a scanned PDF */
const browser = await chromium.launch();
const page = await browser.newPage();
const [jpegUrl, pngUrl] = await page.evaluate((line) => {
  const c = Object.assign(document.createElement("canvas"), { width: 1200, height: 800 });
  const x = c.getContext("2d");
  x.fillStyle = "#f4f0e6";
  x.fillRect(0, 0, 1200, 800);
  x.fillStyle = "#111";
  x.font = "44px Helvetica";
  x.fillText(line, 100, 200);
  x.fillStyle = "#c00";
  x.fillRect(100, 400, 400, 120); // stands for a stamp
  return [c.toDataURL("image/jpeg", 0.92), c.toDataURL("image/png")];
}, S.line);
await browser.close();
const [jpeg, png] = [jpegUrl, pngUrl].map((u) => Buffer.from(u.split(",")[1], "base64"));

const camera = `${S.camera}\0`;
const tiff = Buffer.alloc(150 + camera.length);
tiff.write("II*\0", 0, "latin1");
tiff.writeUInt32LE(8, 4);
const entry = (at, tag, type, count, value) => (tiff.writeUInt16LE(tag, at), tiff.writeUInt16LE(type, at + 2), tiff.writeUInt32LE(count, at + 4), typeof value === "string" ? tiff.write(value, at + 8, "latin1") : tiff.writeUInt32LE(value, at + 8));
tiff.writeUInt16LE(3, 8);
entry(10, 0x010f, 2, camera.length, 150);
entry(22, 0x0112, 3, 1, 6); // turned: shown 90 degrees clockwise
entry(34, 0x8825, 4, 1, 50);
tiff.writeUInt16LE(2, 50);
entry(52, 1, 2, 2, "N\0");
entry(64, 2, 5, 3, 80);
[37, 1, 33, 1, 5912, 100].forEach((v, i) => tiff.writeUInt32LE(v, 80 + i * 4));
tiff.write(camera, 150, "latin1");
const segment = (marker, body) => Buffer.concat([Buffer.from([0xff, marker, (body.length + 2) >> 8, (body.length + 2) & 255]), body]);
put("photo.jpg", Buffer.concat([jpeg.subarray(0, 2), segment(0xe1, Buffer.concat([Buffer.from("Exif\0\0"), tiff])), segment(0xfe, Buffer.from(S.comment)), jpeg.subarray(2)]));
const chunk = Buffer.concat([Buffer.alloc(4), Buffer.from(`tEXtAuthor\0${S.comment}`, "latin1"), Buffer.alloc(4)]);
chunk.writeUInt32BE(chunk.length - 12, 0);
const { crc32 } = await import("node:zlib");
chunk.writeUInt32BE(crc32(chunk.subarray(4, -4)), chunk.length - 4);
put("photo.png", Buffer.concat([png.subarray(0, 33), chunk, png.subarray(33)]));
put("scan.pdf", pdf([
  "<</Type/Catalog/Pages 2 0 R>>",
  "<</Type/Pages/Kids[3 0 R]/Count 1>>",
  "<</Type/Page/Parent 2 0 R/MediaBox[0 0 600 400]/Contents 4 0 R/Resources<</XObject<</X 5 0 R>>>>>>",
  stream("q 600 0 0 400 0 0 cm /X Do Q"),
  stream(jpeg.toString("latin1"), "/Type/XObject/Subtype/Image/Width 1200/Height 800/BitsPerComponent 8/ColorSpace/DeviceRGB/Filter/DCTDecode"),
]));

/* Password-protected, made by macOS itself */
const swift = path.join(WORK, "lock.swift");
fs.writeFileSync(swift, `import PDFKit
let d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1] + "/p1.pdf"))!
d.write(toFile: CommandLine.arguments[1] + "/locked.pdf", withOptions: [.userPasswordOption: "secret", .ownerPasswordOption: "owner"])
`);
execFileSync("swift", ["-module-cache-path", path.join(WORK, "swift-cache"), swift, FIX], { stdio: ["ignore", "ignore", "inherit"], env: { ...process.env, CLANG_MODULE_CACHE_PATH: path.join(WORK, "swift-cache") } });
fs.rmSync(swift);
console.log(`${fs.readdirSync(FIX).length} fixtures in ${FIX}`);
