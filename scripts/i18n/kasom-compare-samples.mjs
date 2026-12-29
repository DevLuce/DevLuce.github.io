/** Fictional sample contracts. v2 has exactly five changes from v1:
 *  fee, delivery period and penalty rate edited, one clause added, one sentence deleted. */
const make = (paragraphs) => ({
  a: paragraphs.map((p) => (typeof p === "string" ? p : p[0])).filter(Boolean).join("\n\n"),
  b: paragraphs.map((p) => (typeof p === "string" ? p : p[1])).filter(Boolean).join("\n\n"),
});

export const SAMPLE_COUNTS = { total: 5, mod: 3, ins: 1, del: 1 };

export const SAMPLES = {
  en: make([
    "Service Agreement",
    "This agreement is made between Maple Harbor Studio (the \"Client\") and Northwind Print Works (the \"Contractor\").",
    ["1. Fee. The Client shall pay the Contractor a total of $12,000 within ten business days of the invoice date.", "1. Fee. The Client shall pay the Contractor a total of $15,000 within ten business days of the invoice date."],
    ["2. Delivery. The Contractor shall deliver the finished materials within 30 days of signing.", "2. Delivery. The Contractor shall deliver the finished materials within 45 days of signing."],
    ["3. Late delivery. For each day of delay, the Contractor shall pay a penalty of 0.1% of the total fee.", "3. Late delivery. For each day of delay, the Contractor shall pay a penalty of 0.3% of the total fee."],
    ["4. Revisions. The fee covers two rounds of revisions. Further rounds are billed separately at the hourly rate.", "4. Revisions. The fee covers two rounds of revisions."],
    "5. Confidentiality. Both parties shall keep all project information confidential for three years after the agreement ends.",
    [null, "6. Special terms. The Contractor may not use the finished materials in its portfolio without written consent."],
    "Signed by both parties on the date below.",
  ]),
  ko: make([
    "용역 계약서",
    "단풍항 스튜디오(이하 \"갑\")와 북녘바람 인쇄소(이하 \"을\")는 다음과 같이 계약을 체결한다.",
    ["제1조 (대금) 갑은 을에게 총 12,000,000원을 청구일로부터 영업일 기준 10일 이내에 지급한다.", "제1조 (대금) 갑은 을에게 총 15,000,000원을 청구일로부터 영업일 기준 10일 이내에 지급한다."],
    ["제2조 (납기) 을은 계약 체결일로부터 30일 이내에 완성된 인쇄물을 납품한다.", "제2조 (납기) 을은 계약 체결일로부터 45일 이내에 완성된 인쇄물을 납품한다."],
    ["제3조 (위약금) 납품이 늦어지면 을은 지연 1일마다 총 대금의 0.1%를 위약금으로 지급한다.", "제3조 (위약금) 납품이 늦어지면 을은 지연 1일마다 총 대금의 0.3%를 위약금으로 지급한다."],
    ["제4조 (수정) 대금에는 두 차례의 수정 작업이 포함된다. 추가 수정은 시간당 요율로 별도 청구한다.", "제4조 (수정) 대금에는 두 차례의 수정 작업이 포함된다."],
    "제5조 (비밀유지) 양 당사자는 계약이 끝난 뒤에도 3년간 업무상 알게 된 정보를 외부에 공개하지 않는다.",
    [null, "제6조 (특약) 을은 갑의 서면 동의 없이 결과물을 홍보 자료로 사용할 수 없다."],
    "위 내용을 확인하고 양 당사자가 서명한다.",
  ]),
  ja: make([
    "業務委託契約書",
    "かえで港スタジオ(以下「甲」)と北風印刷所(以下「乙」)は、次のとおり契約を締結する。",
    ["第1条(報酬)甲は乙に対し、総額1,200,000円を請求日から10営業日以内に支払う。", "第1条(報酬)甲は乙に対し、総額1,500,000円を請求日から10営業日以内に支払う。"],
    ["第2条(納期)乙は契約締結日から30日以内に完成した印刷物を納品する。", "第2条(納期)乙は契約締結日から45日以内に完成した印刷物を納品する。"],
    ["第3条(遅延損害金)納品が遅れた場合、乙は遅延1日につき報酬総額の0.1%を支払う。", "第3条(遅延損害金)納品が遅れた場合、乙は遅延1日につき報酬総額の0.3%を支払う。"],
    ["第4条(修正)報酬には2回までの修正作業を含む。追加の修正は時間単価で別途請求する。", "第4条(修正)報酬には2回までの修正作業を含む。"],
    "第5条(秘密保持)両当事者は、契約終了後3年間、業務上知り得た情報を第三者に開示しない。",
    [null, "第6条(特約)乙は甲の書面による同意なく、成果物を宣伝資料に使用してはならない。"],
    "上記の内容を確認し、両当事者が署名する。",
  ]),
  es: make([
    "Contrato de servicios",
    "Este contrato se celebra entre Estudio Puerto Arce (el «Cliente») e Imprenta Viento Norte (el «Proveedor»).",
    ["1. Precio. El Cliente pagará al Proveedor un total de 12.000 € en un plazo de diez días hábiles desde la fecha de la factura.", "1. Precio. El Cliente pagará al Proveedor un total de 15.000 € en un plazo de diez días hábiles desde la fecha de la factura."],
    ["2. Entrega. El Proveedor entregará los materiales terminados en un plazo de 30 días desde la firma.", "2. Entrega. El Proveedor entregará los materiales terminados en un plazo de 45 días desde la firma."],
    ["3. Penalización. Por cada día de retraso, el Proveedor pagará una penalización del 0,1 % del precio total.", "3. Penalización. Por cada día de retraso, el Proveedor pagará una penalización del 0,3 % del precio total."],
    ["4. Revisiones. El precio incluye dos rondas de revisión. Las rondas adicionales se facturan aparte según la tarifa por hora.", "4. Revisiones. El precio incluye dos rondas de revisión."],
    "5. Confidencialidad. Ambas partes mantendrán la confidencialidad de la información del proyecto durante tres años tras el fin del contrato.",
    [null, "6. Condiciones especiales. El Proveedor no podrá usar los materiales en su portafolio sin consentimiento por escrito."],
    "Firmado por ambas partes en la fecha indicada abajo.",
  ]),
  de: make([
    "Dienstleistungsvertrag",
    "Dieser Vertrag wird zwischen dem Studio Ahornhafen (der „Auftraggeber“) und der Druckerei Nordwind (der „Auftragnehmer“) geschlossen.",
    ["1. Vergütung. Der Auftraggeber zahlt dem Auftragnehmer insgesamt 12.000 € innerhalb von zehn Werktagen nach Rechnungsdatum.", "1. Vergütung. Der Auftraggeber zahlt dem Auftragnehmer insgesamt 15.000 € innerhalb von zehn Werktagen nach Rechnungsdatum."],
    ["2. Lieferung. Der Auftragnehmer liefert die fertigen Drucksachen innerhalb von 30 Tagen nach Unterzeichnung.", "2. Lieferung. Der Auftragnehmer liefert die fertigen Drucksachen innerhalb von 45 Tagen nach Unterzeichnung."],
    ["3. Vertragsstrafe. Für jeden Tag der Verspätung zahlt der Auftragnehmer 0,1 % der Gesamtvergütung.", "3. Vertragsstrafe. Für jeden Tag der Verspätung zahlt der Auftragnehmer 0,3 % der Gesamtvergütung."],
    ["4. Korrekturen. Die Vergütung umfasst zwei Korrekturrunden. Weitere Runden werden gesondert nach Stundensatz berechnet.", "4. Korrekturen. Die Vergütung umfasst zwei Korrekturrunden."],
    "5. Vertraulichkeit. Beide Parteien behandeln alle Projektinformationen bis drei Jahre nach Vertragsende vertraulich.",
    [null, "6. Sondervereinbarung. Der Auftragnehmer darf die Drucksachen nur mit schriftlicher Zustimmung als Referenz verwenden."],
    "Von beiden Parteien am unten genannten Datum unterzeichnet.",
  ]),
  "zh-Hant": make([
    "服務合約",
    "楓港工作室（以下稱「甲方」）與北風印刷廠（以下稱「乙方」）訂立本合約如下。",
    ["第一條（費用）甲方應於請款日起10個工作日內，向乙方支付總額新臺幣120,000元。", "第一條（費用）甲方應於請款日起10個工作日內，向乙方支付總額新臺幣150,000元。"],
    ["第二條（交期）乙方應於簽約日起30日內交付完成之印刷品。", "第二條（交期）乙方應於簽約日起45日內交付完成之印刷品。"],
    ["第三條（違約金）如有遲延，乙方每日應支付總費用0.1%之違約金。", "第三條（違約金）如有遲延，乙方每日應支付總費用0.3%之違約金。"],
    ["第四條（修改）費用包含兩次修改。額外修改依時薪另行計費。", "第四條（修改）費用包含兩次修改。"],
    "第五條（保密）雙方於合約終止後三年內，不得對外揭露因業務知悉之資訊。",
    [null, "第六條（特別約定）未經甲方書面同意，乙方不得將成品用於宣傳。"],
    "雙方確認上述內容後簽署。",
  ]),
};
