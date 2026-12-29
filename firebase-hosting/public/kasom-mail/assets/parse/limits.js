/* Kasom Mail — size limits, enforced before memory is reserved. Sizes written in a mail file are never trusted. */
const MB = 1024 * 1024;
export const LIMITS = Object.freeze({
  file: 25 * MB, // one mail file
  output: 50 * MB, // everything unpacked from it, attachments included
  files: 20, // files in the list at once
  attachments: 1000,
  parts: 5000, // MIME parts
  depth: 40, // MIME parts inside parts
  entries: 100_000, // directory entries in a .msg
  steps: 40_000_000, // sector hops in a .msg, stops loops
  html: 4_000_000, // characters shown as HTML
  tags: 150_000,
  text: 2_000_000, // characters shown as text
  inline: 20 * MB, // pictures placed in the body
  timeout: 20_000,
});

/** code: "parse" damaged, "big" more than the limits allow, "encrypted", "unsupported", "empty". */
export class MailError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}
export const fail = (code = "parse") => {
  throw new MailError(code);
};

export class Budget {
  constructor(bytes = LIMITS.output, steps = LIMITS.steps) {
    this.bytes = bytes;
    this.steps = steps;
  }
  /** Call before reserving n bytes. */
  charge(n) {
    if (!(n >= 0)) fail();
    if (n > this.bytes) fail("big");
    this.bytes -= n;
  }
  step(n = 1) {
    if ((this.steps -= n) < 0) fail();
  }
  copy(bytes, start = 0, end = bytes.length) {
    this.charge(end - start);
    return bytes.slice(start, end);
  }
}

export const u16 = (b, o) => (o < 0 || o + 2 > b.length ? fail() : b[o] | (b[o + 1] << 8));
export const u32 = (b, o) => (o < 0 || o + 4 > b.length ? fail() : (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0);
/** A view, not a copy. Throws when the range is not inside the data. */
export const view = (b, o, n) => (o < 0 || n < 0 || o + n > b.length ? fail() : b.subarray(o, o + n));
