/** One invented mail for every state that shows its own message, for the layout test and the captures.
 *  Each: [name, file, expected(ui) → texts on the page, selector they are in]. */
import { asFile } from "./lib.mjs";
import { GIF, makeEml, makeMsg, makeShared, makeTnef } from "./make.mjs";

const PNG = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64"));
const people = { from: ["Harper Quill", "harper@example.com"], to: [["Rowan Field", "rowan@example.com"]] };
const date = Date.UTC(2026, 11, 8, 1, 20);
const mail = (subject, more) => ({ subject, ...people, date, text: "Text of the message.", ...more });
const outside = `<link rel="stylesheet" href="https://track.example.com/a.css"><style>@font-face{font-family:x;src:url(https://track.example.com/x.woff2)}</style><p>Text of the message.</p><img src="https://track.example.com/a.gif">`;
const eucKr = (words) => Uint8Array.from(Buffer.from(words, "hex"));
const large = new Uint8Array(16_000_000);
large.set(GIF);
const shared = makeShared();
shared.share(10);

export const STATES = [
  ["blocked", asFile("a.eml", makeEml(mail("Blocked", { html: outside }))), (ui) => [ui.blocked.replace("{n}", "1"), ui.blockedOther.replace("{n}", "2")], "#blocked p"],
  ["encrypted", asFile("a.msg", makeMsg(mail("Encrypted", { attachments: [{ name: "message.rpmsg", bytes: [1] }] }))), (ui) => [ui.errors.encrypted], "#error"],
  // "회의 자료를 보내드립니다" in EUC-KR, in a file that says Western.
  ["guessed", asFile("a.msg", makeMsg({ ...mail(eucKr("c8b8c0c720c0dab7e1b8a620bab8b3bbb5e5b8b3b4cfb4d9")), text: eucKr("c8b8c0c720c0dab7e1b8a620bab8b3bbb5e5b8b3b4cfb4d9"), codepage: 1252 })), (ui) => [ui.guessed], "#notes li"],
  ["big", asFile("a.msg", shared.bytes), (ui) => [ui.errors.big], "#error"],
  ["risky", asFile("a.eml", makeEml(mail("Risky", { attachments: [{ name: "setup.exe", bytes: [1] }] }))), (ui) => [ui.risky], ".km-chip__warn span"],
  ["in-body", asFile("a.eml", makeEml(mail("In the body", { html: '<p>Text of the message.</p><img src="cid:pic" width="40" height="40">', attachments: [{ name: "logo.png", bytes: PNG, cid: "pic", type: "image/png" }] }))), (ui) => [`${PNG.length} B · ${ui.inBody}`], ".km-chip small"],
  ["signed", asFile("a.eml", "Subject: Signed\r\nFrom: Harper Quill <harper@example.com>\r\nDate: Tue, 08 Dec 2026 01:20:00 +0000\r\nContent-Type: multipart/signed; boundary=x\r\n\r\n--x\r\nContent-Type: text/plain\r\n\r\nText of the message.\r\n--x\r\nContent-Type: application/pkcs7-signature; name=smime.p7s\r\n\r\nAA\r\n--x--\r\n"), (ui) => [ui.signed], "#notes li"],
  ["pictures-skipped", asFile("a.msg", makeMsg(mail("Large picture", { html: '<p>Text of the message.</p><img src="cid:large" alt="">', attachments: [{ name: "large.gif", bytes: large, cid: "large", type: "image/gif" }] }))), (ui) => [ui.picturesSkipped], "#notes li"],
  // The note speaks of "the date above" only when there is a date line.
  ...[["msg", "a.msg", makeMsg], ["tnef", "winmail.dat", makeTnef]].flatMap(([format, name, make]) => [
    [`calendar-${format}`, asFile(name, make(mail("Calendar item", { cls: "IPM.Appointment" }))), (ui) => [ui.special.calendar], "#notes li"],
    [`calendar-no-date-${format}`, asFile(name, make(mail("Calendar item", { cls: "IPM.Appointment", date: undefined }))), (ui) => [ui.special.calendarNoDate], "#notes li"],
  ]),
];
