/* Kasom Redact — makes the new file. It holds nothing but freshly written pixels: boxes are painted into the pixel data
 * itself before it is packed, and no object, text, note, link or file info of the original is ever passed in here. */

const INK = { black: 0, white: 255 };

/** Whole pixels touched by a box, so that no sliver at the edge stays readable. */
export const pixelRect = (b, width, height) => {
  const x0 = Math.max(0, Math.floor(b.x));
  const y0 = Math.max(0, Math.floor(b.y));
  return [x0, y0, Math.min(width, Math.ceil(b.x + b.w)), Math.min(height, Math.ceil(b.y + b.h))];
};

/** Returns 1 or 3 bytes per pixel. No transparency, no colour profile. */
export function bakePixels(rgba, width, height, boxes, color) {
  const ink = INK[color];
  for (const b of boxes) {
    const [x0, y0, x1, y1] = pixelRect(b, width, height);
    for (let y = y0; y < y1; y++) rgba.fill(ink, (y * width + x0) * 4, (y * width + Math.max(x0, x1)) * 4);
  }
  let gray = true;
  for (let i = 0; gray && i < rgba.length; i += 4) gray = rgba[i] === rgba[i + 1] && rgba[i] === rgba[i + 2];
  const channels = gray ? 1 : 3;
  const data = new Uint8Array(width * height * channels);
  if (gray) for (let i = 0, o = 0; i < rgba.length; i += 4) data[o++] = rgba[i];
  else
    for (let i = 0, o = 0; i < rgba.length; i += 4) {
      data[o++] = rgba[i];
      data[o++] = rgba[i + 1];
      data[o++] = rgba[i + 2];
    }
  return { data, width, height, channels };
}

/** Lossless packing shared by PNG and PDF: one filter per row, then deflate. Lossy packing would smear box edges. */
async function pack({ data, width, height, channels: n }) {
  const row = width * n;
  const out = new Uint8Array((row + 1) * height);
  const tries = [1, 2, 4].map(() => new Uint8Array(row));
  for (let y = 0; y < height; y++) {
    const at = y * row;
    const sums = [0, 0, 0];
    for (let i = 0; i < row; i++) {
      const v = data[at + i];
      const a = i >= n ? data[at + i - n] : 0;
      const b = y ? data[at + i - row] : 0;
      const c = i >= n && y ? data[at + i - row - n] : 0;
      const pa = Math.abs(b - c);
      const pb = Math.abs(a - c);
      const pc = Math.abs(a + b - 2 * c);
      const s = (tries[0][i] = v - a);
      const u = (tries[1][i] = v - b);
      const p = (tries[2][i] = v - (pa <= pb && pa <= pc ? a : pb <= pc ? b : c));
      sums[0] += Math.abs((s << 24) >> 24);
      sums[1] += Math.abs((u << 24) >> 24);
      sums[2] += Math.abs((p << 24) >> 24);
    }
    const best = sums.indexOf(Math.min(...sums));
    out[y * (row + 1)] = [1, 2, 4][best];
    out.set(tries[best], y * (row + 1) + 1);
  }
  const stream = new Blob([out]).stream().pipeThrough(new CompressionStream("deflate"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

const text = new TextEncoder();
const join = (parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
};

const CRC = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n;
});
function chunk(type, body) {
  const out = new Uint8Array(12 + body.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, body.length);
  out.set(text.encode(type), 4);
  out.set(body, 8);
  let crc = 0xffffffff;
  for (let i = 4; i < 8 + body.length; i++) crc = CRC[(crc ^ out[i]) & 255] ^ (crc >>> 8);
  view.setUint32(8 + body.length, ~crc >>> 0);
  return out;
}

export async function writePng(picture) {
  const head = new Uint8Array(13);
  const view = new DataView(head.buffer);
  view.setUint32(0, picture.width);
  view.setUint32(4, picture.height);
  head[8] = 8;
  head[9] = picture.channels === 1 ? 0 : 2;
  return join([Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10), chunk("IHDR", head), chunk("IDAT", await pack(picture)), chunk("IEND", new Uint8Array())]);
}

/** Takes one page at a time so only one uncompressed picture is in memory. */
export class PdfWriter {
  #objects = [];
  #kids = [];

  async addPage(picture, [width, height]) {
    const data = await pack(picture);
    const { channels, width: w, height: h } = picture;
    const first = 3 + this.#objects.length;
    const [pw, ph] = [width, height].map((v) => +Math.min(v, 14400).toFixed(3));
    const draw = `q ${pw} 0 0 ${ph} 0 0 cm /I Do Q`;
    this.#kids.push(`${first} 0 R`);
    this.#objects.push(
      [text.encode(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pw} ${ph}]/Resources<</XObject<</I ${first + 2} 0 R>>>>/Contents ${first + 1} 0 R>>`)],
      [text.encode(`<</Length ${draw.length}>>\nstream\n${draw}\nendstream`)],
      [
        text.encode(
          `<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/BitsPerComponent 8/ColorSpace/${channels === 1 ? "DeviceGray" : "DeviceRGB"}` +
            `/Filter/FlateDecode/DecodeParms<</Predictor 15/Colors ${channels}/Columns ${w}>>/Length ${data.length}>>\nstream\n`
        ),
        data,
        text.encode("\nendstream"),
      ]
    );
  }

  finish() {
    const bodies = [
      [text.encode("<</Type/Catalog/Pages 2 0 R>>")],
      [text.encode(`<</Type/Pages/Kids[${this.#kids.join(" ")}]/Count ${this.#kids.length}>>`)],
      ...this.#objects,
    ];
    const parts = [text.encode("%PDF-1.7\n%\u00e2\u00e3\n")];
    let at = parts[0].length;
    const offsets = [];
    const add = (p) => {
      parts.push(p);
      at += p.length;
    };
    bodies.forEach((body, i) => {
      offsets.push(at);
      add(text.encode(`${i + 1} 0 obj\n`));
      body.forEach(add);
      add(text.encode("\nendobj\n"));
    });
    const xref = at;
    add(
      text.encode(
        `xref\n0 ${bodies.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}` +
          `trailer\n<</Size ${bodies.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF\n`
      )
    );
    return join(parts);
  }
}
