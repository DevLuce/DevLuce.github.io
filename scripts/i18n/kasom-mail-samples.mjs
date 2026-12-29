/** The six sample mails for /kasom-mail/. People, companies, addresses and amounts are all invented; every address is at example.com. */
const S = {
  en: {
    from: ["Harper Quill", "harper@example.com"], to: ["Rowan Field", "rowan@example.com"], cc: ["Studio Desk", "desk@example.com"],
    zone: "-0500", subject: "Quote for the reception shelves", brand: "Quill & Larch Joinery",
    hello: "Hello Rowan,", intro: "Thank you for showing us the space. Here is the quote for the three pieces we talked about.",
    head: ["Item", "Qty", "Amount"], rows: [["Oak wall shelf, 180 cm", "4", "$1,240"], ["Reception counter top", "1", "$890"], ["Fitting on site", "1", "$350"]], total: ["Total", "$2,480"],
    after: "Fitting takes one day. If the measurements in the attached note look right, reply with a date that suits you.",
    link: "See the oak samples", bye: "Best regards,", file: "measurements.txt",
    note: ["Measurements for the reception area", "Wall width: 372 cm", "Shelf depth: 28 cm", "Counter height: 104 cm", "Power outlet: 60 cm from the left corner"],
  },
  ko: {
    from: ["문가온", "gaon@example.com"], to: ["서다온", "daon@example.com"], cc: ["운영팀", "desk@example.com"],
    zone: "+0900", subject: "접수대 선반 견적을 보내드립니다", brand: "가온목공소",
    hello: "다온 님, 안녕하세요.", intro: "지난번에 공간을 보여 주셔서 고맙습니다. 말씀 나눈 세 가지 항목의 견적입니다.",
    head: ["항목", "수량", "금액"], rows: [["참나무 벽 선반 180cm", "4", "1,240,000원"], ["접수대 상판", "1", "890,000원"], ["현장 설치", "1", "350,000원"]], total: ["합계", "2,480,000원"],
    after: "설치는 하루면 끝납니다. 첨부한 치수가 맞으면 편하신 날짜를 답장으로 알려 주세요.",
    link: "참나무 견본 보기", bye: "문가온 드림", file: "현장 치수.txt",
    note: ["접수 공간 치수", "벽 너비: 372cm", "선반 깊이: 28cm", "접수대 높이: 104cm", "콘센트: 왼쪽 모서리에서 60cm"],
  },
  ja: {
    from: ["木ノ下 ひより", "hiyori@example.com"], to: ["野原 あおば", "aoba@example.com"], cc: ["運営チーム", "desk@example.com"],
    zone: "+0900", subject: "受付の棚のお見積もり", brand: "ひより木工所",
    hello: "野原様", intro: "先日はお時間をいただき、ありがとうございました。ご相談いただいた3点のお見積もりをお送りします。",
    head: ["項目", "数量", "金額"], rows: [["オーク材の壁棚 180cm", "4", "124,000円"], ["受付カウンターの天板", "1", "89,000円"], ["現地での取り付け", "1", "35,000円"]], total: ["合計", "248,000円"],
    after: "取り付けは1日で終わります。添付の寸法に問題がなければ、ご都合のよい日をご返信ください。",
    link: "オーク材の見本を見る", bye: "木ノ下 ひより", file: "現場の寸法.txt",
    note: ["受付スペースの寸法", "壁の幅: 372cm", "棚の奥行き: 28cm", "カウンターの高さ: 104cm", "コンセント: 左の角から60cm"],
  },
  es: {
    from: ["Alba Nogal", "alba@example.com"], to: ["Cruz Prado", "cruz@example.com"], cc: ["Equipo de estudio", "desk@example.com"],
    zone: "+0100", subject: "Presupuesto de los estantes para recepción", brand: "Carpintería Nogal",
    hello: "Hola, Cruz:", intro: "Gracias por enseñarnos el espacio. Este es el presupuesto de las tres piezas que comentamos.",
    head: ["Concepto", "Cant.", "Importe"], rows: [["Estante de roble, 180 cm", "4", "1.240 €"], ["Encimera del mostrador", "1", "890 €"], ["Instalación", "1", "350 €"]], total: ["Total", "2.480 €"],
    after: "La instalación se hace en un día. Si las medidas de la nota adjunta son correctas, respóndenos con la fecha que prefieras.",
    link: "Ver las muestras de roble", bye: "Un saludo,", file: "medidas de recepción.txt",
    note: ["Medidas de la recepción", "Ancho de la pared: 372 cm", "Fondo del estante: 28 cm", "Altura del mostrador: 104 cm", "Enchufe: a 60 cm de la esquina izquierda"],
  },
  de: {
    from: ["Mika Lärchner", "mika@example.com"], to: ["Robin Feldweg", "robin@example.com"], cc: ["Büroteam", "desk@example.com"],
    zone: "+0100", subject: "Angebot für die Regale am Empfang", brand: "Tischlerei Lärchner",
    hello: "Guten Tag Robin Feldweg,", intro: "vielen Dank, dass wir uns die Räume ansehen durften. Hier ist das Angebot für die drei besprochenen Teile.",
    head: ["Position", "Menge", "Betrag"], rows: [["Wandregal aus Eiche, 180 cm", "4", "1.240 €"], ["Platte für die Empfangstheke", "1", "890 €"], ["Montage vor Ort", "1", "350 €"]], total: ["Summe", "2.480 €"],
    after: "Die Montage dauert einen Tag. Wenn die Maße im Anhang stimmen, antworten Sie bitte mit einem passenden Termin.",
    link: "Eichenmuster ansehen", bye: "Freundliche Grüße", file: "Maße Empfang.txt",
    note: ["Maße im Empfangsbereich", "Wandbreite: 372 cm", "Regaltiefe: 28 cm", "Thekenhöhe: 104 cm", "Steckdose: 60 cm von der linken Ecke"],
  },
  "zh-Hant": {
    from: ["林禾木", "hemu@example.com"], to: ["方晴田", "qingtian@example.com"], cc: ["營運小組", "desk@example.com"],
    zone: "+0800", subject: "接待區層架報價", brand: "禾木工坊",
    hello: "晴田您好：", intro: "感謝您帶我們看過場地。以下是先前討論的三個項目報價。",
    head: ["項目", "數量", "金額"], rows: [["橡木壁掛層架 180 公分", "4", "NT$24,800"], ["接待櫃檯面", "1", "NT$17,800"], ["現場安裝", "1", "NT$7,000"]], total: ["合計", "NT$49,600"],
    after: "安裝一天即可完成。如果附件中的尺寸無誤，請回覆您方便的日期。",
    link: "查看橡木樣品", bye: "林禾木 敬上", file: "現場尺寸.txt",
    note: ["接待區尺寸", "牆面寬度：372 公分", "層架深度：28 公分", "櫃檯高度：104 公分", "插座：距左側牆角 60 公分"],
  },
};

const b64 = (v) => Buffer.from(v).toString("base64").replace(/.{76}(?=.)/g, "$&\r\n");
// RFC 2047 words of at most 75 characters, cut between letters.
const word = (s) => {
  if (/^[ -~]*$/.test(s)) return s;
  const parts = [""];
  for (const c of s) Buffer.byteLength(parts.at(-1) + c) > 42 ? parts.push(c) : (parts[parts.length - 1] += c);
  return parts.map((p) => `=?UTF-8?B?${Buffer.from(p).toString("base64")}?=`).join("\r\n ");
};
const who = ([name, address]) => `${word(name)} <${address}>`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function html(p, lang) {
  const cell = "padding:9px 12px;border-bottom:1px solid #d8d2c6";
  const row = (cells, tag, style) => `<tr>${cells.map((c, i) => `<${tag} style="${style}${i ? ";text-align:right;white-space:nowrap" : ";text-align:left"}">${esc(c)}</${tag}>`).join("")}</tr>`;
  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><style>
body{margin:0;background:#f3efe7;color:#2b2723;font:16px/1.6 Georgia,serif}
.card{max-width:560px;margin:0 auto;background:#fff;padding:28px}
.brand{font-size:20px;color:#6d4323}
table{border-collapse:collapse;width:100%}
</style></head><body><div class="card">
<p class="brand"><img src="cid:logo@example.com" width="48" height="48" alt="" style="vertical-align:middle;margin-right:12px">${esc(p.brand)}</p>
<p>${esc(p.hello)}</p>
<p>${esc(p.intro)}</p>
<table>${row(p.head, "th", `${cell};background:#f3efe7`)}${p.rows.map((r) => row(r, "td", cell)).join("")}<tr><td colspan="2" style="padding:9px 12px"><b>${esc(p.total[0])}</b></td><td style="padding:9px 12px;text-align:right;white-space:nowrap"><b>${esc(p.total[1])}</b></td></tr></table>
<p>${esc(p.after)}</p>
<p><a href="https://www.example.com/oak" style="color:#6d4323">${esc(p.link)}</a></p>
<p>${esc(p.bye)}<br>${esc(p.from[0])}</p>
</div><img src="https://track.example.com/open.gif?id=sample" width="1" height="1" alt=""></body></html>
`;
}

export function sampleMail(lang, logo) {
  const p = S[lang];
  const text = [p.hello, "", p.intro, "", ...p.rows.map((r) => `- ${r[0]} × ${r[1]}: ${r[2]}`), `${p.total[0]}: ${p.total[1]}`, "", p.after, "", `${p.link}: https://www.example.com/oak`, "", p.bye, p.from[0], ""].join("\r\n");
  const part = (type, body, ...more) => [`Content-Type: ${type}`, "Content-Transfer-Encoding: base64", ...more, "", b64(body)].join("\r\n");
  const multi = (type, id, parts) => [`Content-Type: multipart/${type}; boundary="${id}"`, "", ...parts.map((x) => `--${id}\r\n${x}`), `--${id}--`, ""].join("\r\n");
  return [
    `From: ${who(p.from)}`, `To: ${who(p.to)}`, `Cc: ${who(p.cc)}`, `Subject: ${word(p.subject)}`, `Date: Tue, 08 Dec 2026 10:20:00 ${p.zone}`,
    `Message-ID: <sample-${lang.toLowerCase()}@example.com>`, "MIME-Version: 1.0",
    multi("mixed", "km-mixed", [
      multi("related", "km-related", [
        multi("alternative", "km-alternative", [part("text/plain; charset=utf-8", text), part("text/html; charset=utf-8", html(p, lang))]),
        part('image/png; name="logo.png"', logo, "Content-ID: <logo@example.com>", 'Content-Disposition: inline; filename="logo.png"'),
      ]),
      part("text/plain; charset=utf-8", `\uFEFF${p.note.join("\r\n")}\r\n`, `Content-Disposition: attachment; filename*=UTF-8''${encodeURIComponent(p.file)}`),
    ]),
  ].join("\r\n");
}
