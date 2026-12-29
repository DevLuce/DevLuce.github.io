/** Text of the sample contracts. Everyone and everything in them is made up. Emails use example.com and phone numbers
 *  use ranges kept for fiction (555-01xx, 030 23125) or number blocks that do not exist (0000). */
export const SAMPLES = {
  en: {
    file: "en", font: "Noto Sans", pkg: "noto-sans", mark: "SAMPLE · all details are made up",
    title: "Service Agreement", intro: "This agreement is made between Example Trading Ltd. (the client) and Jordan Sample (the contractor).",
    rows: [["Contractor", "Jordan Sample"], ["Email", "jordan.sample@example.com"], ["Phone", "(555) 555-0142"], ["Address", "12 Nowhere Street, Sampletown"]],
    clauses: [["1. Work", "The contractor redesigns the order page and delivers it by 30 April 2027."], ["2. Payment", "The client pays 4,800 dollars within 14 days after delivery."], ["3. Ending", "Either party may end this agreement with 30 days of written notice."]],
    contact: "Send questions about this agreement to contracts@example.com.",
    annex: "Annex A: Contact Sheet (scan)", annexRows: [["Project lead", "Alex Placeholder"], ["Email", "alex@example.com"], ["Phone", "(555) 555-0187"]], annexNote: "This page is a scanned picture. Use Read Text to find what is on it.",
  },
  ko: {
    file: "ko", font: "Noto Sans KR", pkg: "noto-sans-kr", mark: "샘플 · 모든 내용은 가짜입니다",
    title: "용역 계약서", intro: "주식회사 가상상사(이하 ‘의뢰인’)와 홍길동(이하 ‘수급인’)은 다음과 같이 계약을 맺는다.",
    rows: [["수급인", "홍길동"], ["이메일", "gildong@example.com"], ["전화", "010-0000-1234"], ["주소", "가상시 견본구 없는길 12"]],
    clauses: [["제1조 (업무)", "수급인은 주문 화면을 새로 만들어 2027년 4월 30일까지 납품한다."], ["제2조 (대금)", "의뢰인은 납품 후 14일 안에 480만 원을 지급한다."], ["제3조 (해지)", "어느 한쪽이든 30일 전에 서면으로 알리면 계약을 끝낼 수 있다."]],
    contact: "계약 문의는 contract@example.com으로 보낸다.",
    annex: "별첨: 연락처 (스캔)", annexRows: [["담당자", "김견본"], ["전화", "02-0000-5678"], ["휴대폰", "010-0000-5678"]], annexNote: "이 쪽은 스캔한 그림입니다. 글자 읽기로 내용을 찾아보세요.",
  },
  ja: {
    file: "ja", font: "Noto Sans JP", pkg: "noto-sans-jp", mark: "サンプル · 内容はすべて架空です",
    title: "業務委託契約書", intro: "株式会社見本商事（以下「委託者」）と見本太郎（以下「受託者」）は、次のとおり契約を結ぶ。",
    rows: [["受託者", "見本太郎"], ["メール", "taro@example.com"], ["電話", "090-0000-1234"], ["住所", "架空県見本市なし町1-2"]],
    clauses: [["第1条（業務）", "受託者は注文画面を新しく作成し、2027年4月30日までに納品する。"], ["第2条（代金）", "委託者は納品後14日以内に48万円を支払う。"], ["第3条（解約）", "いずれの当事者も、30日前に書面で通知すれば契約を終了できる。"]],
    contact: "契約に関する連絡先は keiyaku@example.com とする。",
    annex: "別紙：連絡先（スキャン）", annexRows: [["担当者", "例示花子"], ["メール", "hanako@example.com"], ["電話", "03-0000-5678"]], annexNote: "このページはスキャンした画像です。文字の読み取りで内容を探せます。",
  },
  es: {
    file: "es", font: "Noto Sans", pkg: "noto-sans", mark: "EJEMPLO · todos los datos son inventados",
    title: "Contrato de servicios", intro: "Este contrato se celebra entre Ejemplo Comercial S. L. (la clienta) y Lucía Muestra (la contratista).",
    rows: [["Contratista", "Lucía Muestra"], ["Correo", "lucia.muestra@example.com"], ["Teléfono", "+34 000 000 012"], ["Dirección", "Calle Inventada 12, Villaejemplo"]],
    clauses: [["1. Trabajo", "La contratista rediseña la página de pedidos y la entrega antes del 30 de abril de 2027."], ["2. Pago", "La clienta paga 4.800 euros en los 14 días posteriores a la entrega."], ["3. Fin", "Cualquiera de las partes puede terminar el contrato con 30 días de aviso por escrito."]],
    contact: "Para consultas sobre este contrato, escribe a contratos@example.com.",
    annex: "Anexo: contacto (escaneo)", annexRows: [["Responsable", "Mario Ficticio"], ["Correo", "mario@example.com"], ["Teléfono", "+34 000 000 045"]], annexNote: "Esta página es una imagen escaneada. Usa Leer texto para buscar en ella.",
  },
  de: {
    file: "de", font: "Noto Sans", pkg: "noto-sans", mark: "BEISPIEL · alle Angaben sind erfunden",
    title: "Dienstleistungsvertrag", intro: "Dieser Vertrag wird zwischen der Muster Handel GmbH (Auftraggeberin) und Erika Beispiel (Auftragnehmerin) geschlossen.",
    rows: [["Auftragnehmerin", "Erika Beispiel"], ["E-Mail", "erika.beispiel@example.com"], ["Telefon", "+49 30 23125 012"], ["Adresse", "Nirgendweg 12, 00000 Musterstadt"]],
    clauses: [["1. Leistung", "Die Auftragnehmerin gestaltet die Bestellseite neu und liefert sie bis zum 30. April 2027."], ["2. Vergütung", "Die Auftraggeberin zahlt 4.800 Euro innerhalb von 14 Tagen nach Lieferung."], ["3. Kündigung", "Jede Partei kann den Vertrag mit einer Frist von 30 Tagen schriftlich kündigen."]],
    contact: "Fragen zum Vertrag bitte an vertrag@example.com senden.",
    annex: "Anlage: Kontakt (Scan)", annexRows: [["Ansprechperson", "Max Platzhalter"], ["E-Mail", "max@example.com"], ["Telefon", "030 23125 045"]], annexNote: "Diese Seite ist ein gescanntes Bild. Mit Text lesen findest du, was darauf steht.",
  },
  "zh-Hant": {
    file: "zh-hant", font: "Noto Sans TC", pkg: "noto-sans-tc", mark: "範例 · 所有內容皆為虛構",
    title: "服務合約", intro: "範例貿易股份有限公司（以下稱委託人）與王小明（以下稱受託人）訂立以下合約。",
    rows: [["受託人", "王小明"], ["電子郵件", "xiaoming@example.com"], ["電話", "02-0000-0123"], ["地址", "虛構市範例區無名路 12 號"]],
    clauses: [["第一條（工作）", "受託人重新設計訂購頁面，並於 2027 年 4 月 30 日前交付。"], ["第二條（費用）", "委託人於交付後 14 日內支付新臺幣 48,000 元。"], ["第三條（終止）", "任何一方均可於 30 日前以書面通知終止合約。"]],
    contact: "合約相關問題請寄至 contract@example.com。",
    annex: "附件：聯絡資料（掃描）", annexRows: [["負責人", "陳範例"], ["電子郵件", "chen@example.com"], ["電話", "02-0000-0456"]], annexNote: "這一頁是掃描圖片。請用辨識文字尋找其中的內容。",
  },
};
