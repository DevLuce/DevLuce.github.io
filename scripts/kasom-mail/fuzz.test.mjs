/** Random damage to our own mails and to the public test mails (when they are on this Mac): every answer must be a mail or one of the
 *  known refusals, quickly. KM_FUZZ sets the seconds per format. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { parseMail } from "../../firebase-hosting/public/kasom-mail/assets/parse/index.js";
import { PUBLIC_MAILS } from "./lib.mjs";
import { GIF, makeEml, makeMsg, makeTnef } from "./make.mjs";

const SECONDS = +(process.env.KM_FUZZ || 12);
const KNOWN = new Set(["parse", "big", "encrypted", "unsupported", "empty", "too_large"]);
const mail = { subject: "Betreff 견적", from: ["A", "a@example.com"], to: [["B", "b@example.com"]], cc: [["C", "c@example.com"]], date: Date.UTC(2026, 11, 8), text: "text ".repeat(200), html: `<p>${"html ".repeat(300)}</p>`, attachments: [{ name: "a.gif", bytes: GIF, cid: "x" }, { name: "b.bin", bytes: new Uint8Array(9000).fill(7) }, { name: "c", bytes: new Uint8Array(100) }] };
const nested = { ...mail, attachments: [...mail.attachments, { name: "inner", mail }] };
const own = { msg: [makeMsg(mail), makeMsg(nested)], tnef: [makeTnef(mail)], eml: [makeEml(mail)] };
const publicFiles = ["poi", "tika"].flatMap((d) => (fs.existsSync(path.join(PUBLIC_MAILS, d)) ? fs.readdirSync(path.join(PUBLIC_MAILS, d)).map((f) => path.join(PUBLIC_MAILS, d, f)) : []));
const seeds = {
  msg: [...own.msg, ...publicFiles.filter((f) => /\.msg$/.test(f) && fs.statSync(f).size < 200_000).map((f) => new Uint8Array(fs.readFileSync(f)))],
  tnef: [...own.tnef, ...publicFiles.filter((f) => /\.dat$/.test(f) && fs.statSync(f).size < 200_000).map((f) => new Uint8Array(fs.readFileSync(f)))],
  eml: [...own.eml, ...publicFiles.filter((f) => /\.eml$|RFC822/.test(f)).map((f) => new Uint8Array(fs.readFileSync(f)))],
};

for (const [format, list] of Object.entries(seeds)) {
  test(`${format}: ${SECONDS} s of random damage`, { timeout: (SECONDS + 60) * 1000 }, (t) => {
    let x = 20261229 ^ format.length;
    const rnd = (n) => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0), Math.floor((x / 4294967296) * n));
    const answers = {};
    let runs = 0;
    let slowest = 0;
    for (const end = Date.now() + SECONDS * 1000; Date.now() < end; runs++) {
      let b = list[runs % list.length].slice();
      const other = list[rnd(list.length)];
      for (let k = 1 + rnd(12); k--; ) {
        const at = rnd(b.length);
        const n = 1 + rnd(24);
        const what = rnd(7);
        if (what === 0) b[at] ^= 1 << rnd(8);
        else if (what === 1) b.fill([0, 255, 127, 10][rnd(4)], at, at + n);
        else if (what === 2) b = b.slice(0, Math.max(1, at));
        else if (what === 3) b.set(other.subarray(rnd(other.length)).subarray(0, Math.min(n * 40, b.length - at)), at);
        else if (what === 4) b.copyWithin(at, rnd(b.length), rnd(b.length));
        else if (what === 5) for (let i = 0; i < 4 && at + i < b.length; i++) b[(at & ~3) + i] = [0xff, 0xff, 0xff, 0x7f][i];
        else b[at] = rnd(256);
      }
      const from = performance.now();
      let answer = "opened";
      try {
        const m = parseMail(b, `x.${format}`);
        assert.equal(typeof m.subject, "string");
        assert.ok(m.attachments.every((a) => a.name && !/[\\/\0-\x1f\u202e]/.test(a.name)));
      } catch (e) {
        if (!KNOWN.has(e.code)) {
          fs.writeFileSync(path.join(PUBLIC_MAILS, "..", `work/crash.${format}`), b);
          throw e;
        }
        answer = e.code;
      }
      slowest = Math.max(slowest, performance.now() - from);
      answers[answer] = (answers[answer] || 0) + 1;
    }
    t.diagnostic(`${runs} damaged files from ${list.length} originals: ${JSON.stringify(answers)}; slowest ${Math.round(slowest)} ms; crashes 0`);
    assert.ok(slowest < 3000);
    assert.ok(runs > 1000);
  });
}
