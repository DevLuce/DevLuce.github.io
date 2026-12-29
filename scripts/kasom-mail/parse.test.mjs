/** The readers on their own, without a browser: three formats, encodings, names, limits and signed or encrypted mail. All mails are made here. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { LIMITS, parseMail } from "../../firebase-hosting/public/kasom-mail/assets/parse/index.js";
import { isRisky, safeName, safeNames } from "../../firebase-hosting/public/kasom-mail/assets/parse/names.js";
import { chooseLabel } from "../../firebase-hosting/public/kasom-mail/assets/parse/text.js";
import { GIF, makeCfb, makeEml, makeMsg, MAKERS, makeTnef, TNEF_START, tnefAttribute } from "./make.mjs";

const enc = (s) => new TextEncoder().encode(s);
const cat = (...p) => new Uint8Array(Buffer.concat(p.map((x) => Buffer.from(x))));
const refused = (bytes, code, name = "a.msg") => assert.throws(() => parseMail(bytes, name), (e) => e.code === code || assert.fail(`${e.code || e.stack} instead of ${code}`));
const within = (ms, run) => {
  const t = performance.now();
  run();
  const took = performance.now() - t;
  assert.ok(took < ms, `took ${Math.round(took)} ms`);
  return took;
};

/** Encoders for old code pages, made by turning the browser's decoder around. */
const encoders = new Map();
function encode(text, label) {
  if (!encoders.has(label)) {
    const map = new Map();
    const d = new TextDecoder(label, { fatal: true });
    const add = (b) => {
      try {
        const s = d.decode(Uint8Array.from(b));
        if ([...s].length === 1 && !map.has(s)) map.set(s, b);
      } catch {}
    };
    for (let a = 0; a < 256; a++) add([a]);
    if (!label.startsWith("windows")) for (let a = 0x81; a < 0xff; a++) for (let b = 0x40; b < 0xff; b++) add([a, b]);
    encoders.set(label, map);
  }
  return Uint8Array.from([...text].flatMap((c) => encoders.get(label).get(c) || assert.fail(`${c} is not in ${label}`)));
}

const MAIL = {
  subject: "견적 Angebot 見積もり", from: ["문가온", "gaon@example.com"], to: [["Rowan Field", "rowan@example.com"], ["野原", "aoba@example.com"]], cc: [["Desk", "desk@example.com"]],
  date: Date.UTC(2026, 11, 8, 1, 20), text: "첫 줄\nzweite Zeile\n三行目", html: "<p>본문 <b>굵게</b></p>",
  attachments: [{ name: "도면 1.bin", bytes: Uint8Array.from({ length: 70_000 }, (_, i) => (i * 7) & 255), type: "application/octet-stream" }, { name: "small.txt", bytes: enc("hello"), type: "text/plain" }, { name: "pic.gif", bytes: GIF, cid: "pic@example.com", type: "image/gif" }, { name: "empty.dat", bytes: new Uint8Array(0) }],
};

for (const [format, [fileName, make]] of Object.entries(MAKERS)) {
  test(`${format}: fields, body and attachments come back unchanged`, () => {
    const m = parseMail(make(MAIL), fileName);
    assert.equal(m.kind, format);
    assert.equal(m.subject, MAIL.subject);
    assert.equal(m.from, "문가온 <gaon@example.com>");
    assert.match(m.to, /Rowan Field <rowan@example\.com>[,;] 野原 <aoba@example\.com>/);
    assert.equal(m.cc, "Desk <desk@example.com>");
    assert.equal(m.date, MAIL.date);
    assert.equal(m.text.trim(), MAIL.text);
    assert.equal(m.html.trim(), MAIL.html);
    assert.deepEqual(m.attachments.map((a) => [a.name, a.size]), MAIL.attachments.map((a) => [a.name, a.bytes.length]));
    m.attachments.forEach((a, i) => a.bytes && assert.deepEqual(Buffer.from(a.bytes), Buffer.from(MAIL.attachments[i].bytes)));
    assert.equal(m.attachments[2].cid, "pic@example.com");
    assert.equal(m.attachments[2].picture, "image/gif");
    assert.deepEqual([m.damaged || false, m.guessed || false, m.signed], [false, false, false]);
  });
}

/* ---------- Encodings ---------- */

const TEXTS = {
  big5: ["格式測試報告與會議紀錄", "張毓倫", "附件是本週的測試結果，請查收並回覆意見。"],
  "euc-kr": ["회의 자료를 보내드립니다", "문가온", "첨부 파일을 확인하시고 내일까지 답장 부탁드립니다."],
  shift_jis: ["会議資料をお送りします", "木ノ下", "添付ファイルをご確認のうえ、明日までにお返事をお願いします。"],
  gbk: ["会议资料已经发送给您", "林禾木", "请查看附件中的测试结果，并在明天之前回复意见。"],
  "windows-1251": ["Материалы для совещания", "Анна Полевая", "Пожалуйста, посмотрите вложение и ответьте до завтра."],
};
const PAGE = { big5: 950, "euc-kr": 949, shift_jis: 932, gbk: 936, "windows-1251": 1251, "windows-1252": 1252, "windows-1250": 1250 };
const old = (label, declared, more = {}) => {
  const [subject, name, text] = TEXTS[label].map((s) => encode(s, label));
  return { subject, from: undefined, text, codepage: declared, props: [[0x0c1a, 0x1e, name]], ...more };
};
for (const label of Object.keys(TEXTS)) {
  test(`${label}: read as named; and when the file names the wrong page but its HTML or language gives the right one`, () => {
    for (const make of [makeMsg, makeTnef]) {
      const right = parseMail(make(old(label, PAGE[label])));
      assert.deepEqual([right.subject, right.from, right.text, !!right.guessed], [...TEXTS[label], false]);
    }
    if (label === "windows-1251") return; // one-byte Cyrillic under a Western label stays as named, see below
    const html = cat(enc(`<html><head><meta charset="${label}"></head><body>`), encode(TEXTS[label][2], label), enc("</body></html>"));
    const wrong = parseMail(makeMsg(old(label, 1252, { props: [[0x0c1a, 0x1e, encode(TEXTS[label][1], label)], [0x1013, 0x102, html]] })));
    assert.deepEqual([wrong.subject, wrong.from, wrong.guessed], [TEXTS[label][0], TEXTS[label][1], true]);
    assert.match(wrong.html, new RegExp(TEXTS[label][2].slice(0, 8)));
  });
}
test("a wrong Western label without any other hint is corrected only when the text is clear", (t) => {
  for (const label of ["big5", "euc-kr", "shift_jis", "gbk"]) {
    const m = parseMail(makeMsg(old(label, 1252)));
    t.diagnostic(`${label} named 1252, no hint: ${m.subject === TEXTS[label][0] ? "corrected" : `left as named (${m.subject})`}`);
    if (m.guessed) assert.equal(m.subject, TEXTS[label][0], "never changed to something wrong");
  }
});
const WESTERN = [
  "Größenänderung für Übergabe übermäßig höflich – Grüße aus Köln", "Déjà reçu : pièce jointe à vérifier très tôt, élève où ça", "¿Cómo está? Mañana habrá reunión en la oficina, señorita Peñalosa", "Não há informações, atenção à reunião de amanhã, você é bem-vindo",
  "Språkbåten är över på ön, både åtta och ärtor följer här", "Blåbærsyltetøy på brød er kjempegodt, særlig når været er dårlig", "ÄÖÜ ÄÖÜ ÄÖÜ ßßß ÀÁÂÃ ÈÉÊË ÌÍÎÏ", "Café — “naïve” façade… 25 € £10 ½ © ®", "ÀÉÈ ÊÎÔ ÛÇÀ ÉÈÊ ÎÔÛ", "Þetta er íslenska, það æðislega ýmislegt",
];
test("Western, Cyrillic, Greek and Central European text is never turned into Asian text", () => {
  for (const s of WESTERN) {
    const bytes = encode(s, "windows-1252");
    for (const page of [1252, undefined]) {
      const m = parseMail(makeMsg({ subject: bytes, text: bytes, codepage: page }));
      assert.equal(m.subject, s);
      assert.equal(!!m.guessed, false);
    }
  }
  const others = [["windows-1251", TEXTS["windows-1251"].join(" ")], ["windows-1253", "Παρακαλώ δείτε το συνημμένο αρχείο και απαντήστε αύριο"], ["windows-1250", "Žluťoučký kůň úpěl ďábelské ódy, zażółć gęślą jaźń"], ["windows-1254", "Şu dağın çiğdemleri güneşte ışıldıyor, öğlen görüşürüz"]];
  for (const [label, s] of others) {
    const bytes = encode(s, label);
    assert.equal(chooseLabel(bytes, label), label);
    // Named Western by mistake: may be shown wrong, as before, but not "corrected" into Chinese, Japanese or Korean.
    assert.ok(!["gbk", "big5", "euc-kr", "euc-jp", "shift_jis"].includes(chooseLabel(bytes, "windows-1252")), label);
  }
});
test("cutting and joining the Western texts at random never looks Asian either", () => {
  const all = encode(WESTERN.join(" "), "windows-1252");
  let x = 7;
  for (let i = 0; i < 20_000; i++) {
    x = (x * 1103515245 + 12345) & 0x7fffffff;
    const from = x % all.length;
    const label = chooseLabel(all.subarray(from, from + 10 + (x % 120)), "windows-1252");
    assert.ok(label === "windows-1252" || label === "utf-8", label);
  }
});

/* ---------- Names ---------- */

test("attachment names cannot leave the folder, hide their ending or collide", () => {
  for (const [raw, safe] of [
    ["../../etc/passwd", "passwd"], ["..\\..\\Windows\\evil.exe", "evil.exe"], ["C:\\temp\\a.txt", "a.txt"], ["/abs/b.txt", "b.txt"], ["..", "attachment"], ["...", "attachment"], ["", "attachment"], ["  ", "attachment"],
    ["invoice\u202efdp.exe", "invoicefdp.exe"], ["a\0b\n.txt", "ab.txt"], ["CON", "_CON"], ["nul.txt", "_nul.txt"], ["COM1.log", "_COM1.log"], ["a<b>:c|d?.txt", "a_b__c_d_.txt"], [".bashrc", "_bashrc"], ["end. . .", "end"], ["보고서.pdf", "보고서.pdf"], ["\ud800x.txt", "x.txt"],
  ]) assert.equal(safeName(raw), safe, JSON.stringify(raw));
  const long = safeName("가".repeat(5000) + ".docx");
  assert.ok(new TextEncoder().encode(long).length <= 180 && long.endsWith(".docx"));
  const names = safeNames(["a.txt", "A.TXT", "a (2).txt", "a.txt", "ａ.txt", "../a.txt"]);
  assert.equal(new Set(names.map((n) => n.normalize("NFKC").toLowerCase())).size, 6);
  for (const n of ["x.exe", "x.DMG", "x.pkg", "x.js", "x.vbs", "x.bat", "x.scr", "x.command"]) assert.ok(isRisky(n), n);
  for (const n of ["x.pdf", "x.txt", "exe", "x.exe.txt"]) assert.ok(!isRisky(n), n);
});

/* ---------- Signed, encrypted, other kinds ---------- */

const tlv = (tag, ...parts) => {
  const body = cat(...parts);
  return cat([tag], body.length < 128 ? [body.length] : body.length < 256 ? [0x81, body.length] : [0x82, body.length >> 8, body.length & 255], body);
};
const OID_SIGNED = [0x06, 9, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 1, 7, 2];
const OID_SEALED = [0x06, 9, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 1, 7, 3];
const OID_DATA = [0x06, 9, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 1, 7, 1];
const signedCms = (content) => tlv(0x30, OID_SIGNED, tlv(0xa0, tlv(0x30, [2, 1, 1], tlv(0x31), tlv(0x30, OID_DATA, tlv(0xa0, tlv(4, content))), tlv(0x31))));
const sealedCms = tlv(0x30, OID_SEALED, tlv(0xa0, tlv(0x30, [2, 1, 0], tlv(0x31), tlv(0x30, OID_DATA, [0x80, 4, 1, 2, 3, 4]))));
const smimeEml = (type, name, bytes) => enc(`Subject: s\r\nMIME-Version: 1.0\r\nContent-Type: ${type}; name="${name}"\r\nContent-Transfer-Encoding: base64\r\n\r\n${Buffer.from(bytes).toString("base64")}\r\n`);
test("encrypted mail is refused as encrypted, in every form", () => {
  refused(smimeEml("application/pkcs7-mime; smime-type=enveloped-data", "smime.p7m", sealedCms), "encrypted", "a.eml");
  refused(smimeEml("application/x-pkcs7-mime", "smime.p7m", sealedCms), "encrypted", "a.eml");
  refused(enc('Subject: s\r\nContent-Type: multipart/encrypted; protocol="application/pgp-encrypted"; boundary=x\r\n\r\n--x\r\nContent-Type: application/pgp-encrypted\r\n\r\nVersion: 1\r\n--x\r\nContent-Type: application/octet-stream\r\n\r\n-----BEGIN PGP MESSAGE-----\r\n--x--\r\n'), "encrypted", "a.eml");
  refused(makeMsg({ cls: "IPM.Note.SMIME", subject: "s", attachments: [{ name: "smime.p7m", bytes: sealedCms, type: "application/pkcs7-mime" }] }), "encrypted");
  refused(makeMsg({ subject: "s", text: "protected", attachments: [{ name: "message.rpmsg", bytes: enc("x") }] }), "encrypted");
  refused(makeEml({ subject: "s", text: "protected", attachments: [{ name: "message.rpmsg", bytes: enc("x"), type: "application/x-microsoft-rpmsg-message" }] }), "encrypted", "a.eml");
});
test("signed mail is shown and marked as signed, not as checked", () => {
  const inner = makeEml({ subject: "inner", text: "signed text", attachments: [{ name: "a.txt", bytes: enc("abc") }] });
  const opaque = parseMail(smimeEml("application/pkcs7-mime; smime-type=signed-data", "smime.p7m", signedCms(inner)), "a.eml");
  assert.deepEqual([opaque.signed, opaque.text, opaque.attachments.map((a) => a.name)], [true, "signed text", ["a.txt"]]);
  const clear = parseMail(enc(`Subject: s\r\nMIME-Version: 1.0\r\nContent-Type: multipart/signed; protocol="application/pkcs7-signature"; boundary=x\r\n\r\n--x\r\nContent-Type: text/plain\r\n\r\nclear text\r\n--x\r\nContent-Type: application/pkcs7-signature; name=smime.p7s\r\nContent-Transfer-Encoding: base64\r\n\r\nMAA=\r\n--x--\r\n`), "a.eml");
  assert.deepEqual([clear.signed, clear.text.trim()], [true, "clear text"]);
  const wrapped = parseMail(makeMsg({ cls: "IPM.Note.SMIME.MultipartSigned", subject: "s", attachments: [{ name: "smime.p7m", bytes: enc(`Content-Type: multipart/signed; boundary=x\r\n\r\n--x\r\n${new TextDecoder().decode(inner)}\r\n--x\r\nContent-Type: application/pkcs7-signature\r\n\r\nAA\r\n--x--\r\n`), type: "multipart/signed" }] }));
  assert.deepEqual([wrapped.signed, wrapped.text.trim()], [true, "signed text"]);
});
test("a mail inside a mail can be saved and opened again; calendar and contact items say what they are", () => {
  const inside = { subject: "inside", from: ["A", "a@example.com"], text: "nested", attachments: [{ name: "deep.bin", bytes: Uint8Array.from({ length: 9000 }, (_, i) => i & 255) }] };
  const msg = parseMail(makeMsg({ subject: "out", text: "x", attachments: [{ name: "inside", mail: inside }] }));
  assert.equal(msg.attachments[0].name, "inside.msg");
  const again = parseMail(msg.attachments[0].bytes);
  assert.deepEqual([again.subject, again.from, again.text, again.attachments[0].name, again.attachments[0].size], ["inside", "A <a@example.com>", "nested", "deep.bin", 9000]);
  assert.deepEqual(Buffer.from(again.attachments[0].bytes), Buffer.from(inside.attachments[0].bytes));
  const eml = parseMail(enc(`Subject: out\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=q\r\n\r\n--q\r\nContent-Type: text/plain\r\n\r\nx\r\n--q\r\nContent-Type: message/rfc822\r\n\r\n${new TextDecoder().decode(makeEml(inside))}\r\n--q--\r\n`), "a.eml");
  assert.match(eml.attachments[0].name, /\.eml$/);
  assert.equal(parseMail(eml.attachments[0].bytes).subject, "inside");
  for (const [cls, special] of [["IPM.Appointment", "calendar"], ["IPM.Schedule.Meeting.Request", "calendar"], ["IPM.Contact", "contact"], ["IPM.Task", "item"], ["IPM.StickyNote", "item"], ["IPM.Note", null]]) assert.equal(parseMail(makeMsg({ cls, subject: "s", text: "t" })).special, special);
});

/* ---------- Damage and bombs ---------- */

test("empty, foreign and damaged files get the right answer", () => {
  refused(new Uint8Array(0), "empty");
  refused(enc("%PDF-1.7 something"), "unsupported", "a.pdf");
  refused(enc("%PDF-1.7 something"), "parse", "a.msg");
  refused(makeCfb([{ name: "WordDocument", data: enc("x") }]), "unsupported", "a.doc");
  refused(makeCfb([{ name: "EncryptedPackage", data: enc("x") }]), "encrypted", "a.docx");
  const whole = makeMsg(MAIL);
  refused(whole.subarray(0, 600), "parse");
  refused(makeTnef(MAIL).subarray(0, 60), "parse", "winmail.dat");
  const changed = makeTnef(MAIL);
  changed[changed.length - 1] ^= 1;
  assert.equal(parseMail(changed).damaged, true);
});

test("a nested mail whose property block is cut short does not break the outer one", () => {
  const P = "__properties_version1.0";
  const m = parseMail(makeCfb([{ name: P, data: new Uint8Array(32) }, { name: "__attach_version1.0_#00000000", children: [{ name: P, data: new Uint8Array(8) }, { name: "__substg1.0_3701000D", children: [{ name: P, data: new Uint8Array(4) }] }] }]));
  assert.equal(m.attachments[0].name, "message.msg");
});

const u32 = (n) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
const lzfu = (size, packed) => cat(u32(packed.length + 12), u32(size), u32(0x75465a4c), u32(0), packed);
test("bombs stop early and use little memory", (t) => {
  const before = process.memoryUsage().arrayBuffers;
  const note = (what, ms) => t.diagnostic(`${what}: ${Math.round(ms)} ms, buffers +${Math.round((process.memoryUsage().arrayBuffers - before) / 1e6)} MB`);
  // Compressed RTF: every two bytes become seventeen. It claims to be tiny.
  const rtf = new Uint8Array(17 * 700_000);
  let pos = 207;
  for (let i = 0; i < rtf.length; i += 17) {
    rtf[i] = 0xff;
    for (let k = 1; k < 17; k += 2, pos += 17) (rtf[i + k] = ((pos + 2048) & 4095) >> 4), (rtf[i + k + 1] = (((pos + 2048) & 15) << 4) | 15);
  }
  for (const size of [10, 0xffffffff]) note("RTF", within(3000, () => refused(makeMsg({ subject: "s", rtf: lzfu(size, rtf) }), "big")));
  // Many attachments that all point at the same stored data.
  const shared = makeMsg({ subject: "s", text: "t", attachments: Array.from({ length: 40 }, (_, i) => ({ name: `${i}.bin`, bytes: i ? enc("tiny") : new Uint8Array(6_000_000) })) });
  const dv = new DataView(shared.buffer, shared.byteOffset);
  const dir = (dv.getUint32(48, true) + 1) * 512;
  let big = null;
  const small = [];
  for (let o = dir; o + 128 <= shared.length && dv.getUint16(o + 64, true) <= 64 && dv.getUint16(o + 64, true) > 0; o += 128) {
    if (Buffer.from(shared.buffer, shared.byteOffset + o, 64).toString("utf16le").startsWith("__substg1.0_37010102")) dv.getUint32(o + 120, true) > 1000 ? (big = dv.getUint32(o + 116, true)) : small.push(o);
  }
  assert.ok(big !== null && small.length === 39);
  for (const o of small) dv.setUint32(o + 116, big, true), dv.setUint32(o + 120, 6_000_000, true);
  note("40 attachments sharing 6 MB", within(3000, () => refused(shared, "big")));
  // Sector chains that run in a circle.
  const loop = makeMsg({ subject: "s", text: "t", attachments: [{ name: "a.bin", bytes: new Uint8Array(200_000) }] });
  const l = new DataView(loop.buffer, loop.byteOffset);
  const fat = (l.getUint32(76, true) + 1) * 512;
  for (let i = 0; i < 128; i++) if (l.getUint32(fat + i * 4, true) < 0xfffffff0) l.setUint32(fat + i * 4, i > 3 ? i - 1 : i, true);
  note("circular sectors", within(3000, () => refused(loop, "parse")));
  // A size nobody can have.
  refused(cat(TNEF_START, [1, 3, 0x90, 6, 0], u32(0xffffffff), [0]), "parse", "winmail.dat");
  refused(cat(TNEF_START, tnefAttribute(1, 0x9003, 6, cat(u32(0xffffffff)))), "parse", "winmail.dat");
  refused(cat(TNEF_START, tnefAttribute(1, 0x9003, 6, cat(u32(1), [2, 1, 1, 0x37], u32(1), u32(0x7fffffff)))), "parse", "winmail.dat");
  note("lying lengths", 0);
});
test("deep nesting, many headers and many parts do not hang", (t) => {
  const deep = [];
  for (let i = 0; i < 20_000; i++) deep.push(`Content-Type: multipart/mixed; boundary=b${i}\r\n\r\n--b${i}\r\n`);
  const cases = {
    "20,000 levels of MIME": `Subject: deep\r\n${deep.join("")}Content-Type: text/plain\r\n\r\nbottom`,
    "20,000 mails in mails": `Subject: deep\r\n${"Content-Type: message/rfc822\r\n\r\n".repeat(20_000)}end`,
    "200,000 headers": `Subject: many\r\n${Array.from({ length: 200_000 }, (_, i) => `X-${i}: v\r\n`).join("")}\r\nbody`,
    "one header of 20 MB": `Subject: ${"a".repeat(20_000_000)}\r\n\r\nbody`,
    "one header folded 1,000,000 times": `Subject: a\r\n${" b\r\n".repeat(1_000_000)}\r\nbody`,
    "100,000 encoded words": `Subject: ${"=?utf-8?B?4pyT?= ".repeat(100_000)}\r\n\r\nbody`,
    "4,900 empty parts": `Subject: p\r\nContent-Type: multipart/mixed; boundary=b\r\n\r\n${"--b\r\n\r\n\r\n".repeat(4900)}--b--`,
    "200,000 parts": `Subject: p\r\nContent-Type: multipart/mixed; boundary=b\r\n\r\n${"--b\r\n\r\n\r\n".repeat(200_000)}--b--`,
    "flowed text, 1,000,000 lines": `Subject: f\r\nContent-Type: text/plain; format=flowed\r\n\r\n${"a \r\n".repeat(1_000_000)}`,
    "24 MB of base64": `Subject: b\r\nContent-Type: application/x; name=a\r\nContent-Transfer-Encoding: base64\r\n\r\n${"QUJD".repeat(6_000_000)}`,
    "half-open tags": `Subject: h\r\nContent-Type: text/html\r\n\r\n${"<br".repeat(8_000_000)}`,
    "3,000,000 parameters": `Subject: x\r\nContent-Type: text/plain${"; a=b".repeat(3_000_000)}\r\n\r\nbody`,
  };
  for (const [what, text] of Object.entries(cases)) {
    let answer;
    const ms = within(8000, () => {
      try {
        const m = parseMail(enc(text), "a.eml");
        answer = `opened (${m.attachments.length} attachments)`;
      } catch (e) {
        assert.ok(["big", "parse"].includes(e.code), `${what}: ${e.stack}`);
        answer = `refused: ${e.code}`;
      }
    });
    t.diagnostic(`${what}: ${answer}, ${Math.round(ms)} ms`);
  }
  const der = Uint8Array.from({ length: 200_000 }, (_, i) => (i & 1 ? 0x80 : 0x30));
  within(2000, () => refused(smimeEml("application/pkcs7-mime", "smime.p7m", der), "parse", "a.eml"));
});
test("the 50 MB limit counts what is really unpacked", () => {
  // 20 MB of attachments in a 21 MB file: opens. The same mail nested so that copies add up past 50 MB: refused.
  const bytes = new Uint8Array(5_000_000);
  const four = { subject: "s", text: "t", attachments: [1, 2, 3, 4].map((i) => ({ name: `${i}`, bytes })) };
  assert.equal(parseMail(makeMsg(four)).attachments.length, 4);
  assert.ok(makeMsg(four).length < LIMITS.file);
  const props = [];
  for (let i = 0; i < 12; i++) props.push({ name: `${i}`, bytes });
  refused(makeMsg({ subject: "s", attachments: props }), "too_large");
});
