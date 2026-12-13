import {
  SITE_ORIGIN,
  ALL_IN_LANGUAGE,
  LANG_MAP,
  UI_COMMON,
  escHtml,
  pagePath,
  fullUrl,
  hubPath,
  privacyPath,
  supportPath,
  termsPath,
  renderHreflangTags,
  renderOgLocales,
  renderStudioLangScript,
  renderStudioSharedCss,
} from "./common.mjs";

/* ============================================================
 * 26. INVOPDF (App #29 — iOS & Android Offline PDF Invoice, Estimate & Time Billing Studio)
 * SOP v4.0 Paid/IAP Flagship: Zero AdMob, Apple Data Not Collected, Google Play No Data Collected,
 * Zero external CDN fonts, 30s browser-local 6-country integer minor/bps PDF invoice generator.
 * ============================================================ */
const INV_DATA = {
  en: {
    appName: "InvoPDF: Invoice & Estimate",
    altName: "InvoPDF — 견적서·거래명세서·청구서",
    webToolName: "InvoPDF 30-Second Browser Local 6-Country PDF Invoice & Estimate Generator",
    title: "InvoPDF — Offline PDF Invoice & Estimate Generator",
    desc: "Build print-ready A4 & Letter PDF invoices offline in your browser with zero sign-up. Available on iOS & Android with e-signatures and time billing.",
    ogDesc: "0 bytes uploaded — create print-ready A4/Letter PDF invoices & estimates locally in your browser with 6-country tax presets (US, KR, JP, DE, ES, TW).",
    navTool: "PDF Generator",
    toolTitle: "30-Second Browser Local PDF Invoice & Estimate Generator",
    pillLocal: "0 BYTES UPLOADED",
    pillTax: "6-COUNTRY TAX · INTEGER BPS",
    toolSub: "Switch US, KR, JP, DE, ES, or TW tax presets, edit line items with exact integer arithmetic, choose an editorial template, and save a clean no-watermark A4 or US Letter PDF directly from your browser.",
    defaultCountry: "US",
    btnPrint: "Print / Save PDF",
    btnJson: "Save JSON",
    btnReset: "Reset Sample",
    docInvoice: "Invoice",
    docEstimate: "Estimate",
    docReceipt: "Receipt",
    tplClassic: "Classic Ledger",
    tplOxblood: "Oxblood Seal",
    tplCarbon: "Executive Carbon",
    cardDoc: "Document & Format",
    labelDocNum: "Document #",
    labelIssue: "Issue Date",
    labelDue: "Due Date",
    labelCurrency: "Currency (15)",
    labelPaper: "Paper Size",
    labelDiscount: "Discount (%)",
    cardParties: "Issuer & Client",
    labelIssuer: "Your Business / Name",
    labelClient: "Client Name",
    cardTax: "Tax Rules & Preset",
    cardItems: "Line Items (Integer Minor/bps)",
    btnAddItem: "+ Add Item",
    cardNotes: "Payment Terms & Notes",
    colItem: "Description",
    colQty: "Qty",
    colUnit: "Unit Price",
    colAmount: "Amount",
    disclaimer: "InvoPDF is an offline commercial document preparation utility. It does not provide tax or accounting advice and does not file official government e-invoices.",
    bridgeCopy: "Need saved clients & items, smooth vector e-signatures, background project time tracking to 1-tap billing, 8 editorial templates, and annual CSV/PDF ledger reports? Open InvoPDF on iOS & Android.",
    bridgeCta: "iOS & Android Guide",
    geoBody: "InvoPDF (com.devluce.invopdf) is an offline PDF invoice, estimate, receipt, and time-billing studio for iOS and Android. It requires no account, contains zero advertising or tracking SDKs (Apple App Privacy: Data Not Collected; Google Play: No Data Collected), and performs exact integer minor-unit calculations across 6 country tax presets (US Sales Tax, KR 10% VAT, JP T+13 Qualified Invoice 10%/8% split, DE MwSt and §19 UStG small-business notes, ES IVA and IRPF withholding, TW 5% Business Tax) and 15 currencies, with vector e-signatures, background project stopwatch billing, and permanent local JSON backups.",
  },
  ko: {
    appName: "InvoPDF - 견적서·거래명세서·청구서",
    altName: "InvoPDF: Invoice & Estimate",
    webToolName: "InvoPDF 브라우저 30초 6개국 세율 로컬 PDF 견적서·청구서 생성기",
    title: "InvoPDF — 오프라인 PDF 견적서·거래명세서·청구서 생성기",
    desc: "로그인 없이 브라우저에서 부가세 10% A4 견적서·거래명세서·청구서 PDF를 즉시 만드세요. iOS·Android 앱에서 벡터 전자서명과 근무시간 청구까지 지원합니다.",
    ogDesc: "서버 전송 0바이트 — 부가세 10%(별도·포함·면세) 및 6개국 세율 프리셋으로 브라우저에서 30초 만에 워터마크 없는 A4·Letter PDF 견적서·청구서를 생성하세요.",
    navTool: "PDF 생성기",
    toolTitle: "브라우저 30초 6개국 세율 PDF 견적서 · 청구서 · 거래명세서 생성기",
    pillLocal: "서버 전송 0B",
    pillTax: "6개국 세율 · 정수 Minor/bps 연산",
    toolSub: "한국 부가세 10%(별도·포함·면세)와 6개국 세제 프리셋을 즉시 전환하고, 품목·수량·단가 정수 계산과 에디토리얼 템플릿을 적용해 워터마크 없는 A4/Letter PDF로 바로 저장하세요.",
    defaultCountry: "KR",
    btnPrint: "PDF 인쇄 / 저장",
    btnJson: "로컬 JSON 저장",
    btnReset: "샘플 초기화",
    docInvoice: "청구서",
    docEstimate: "견적서",
    docReceipt: "거래명세서",
    tplClassic: "클래식 원장",
    tplOxblood: "옥스블러드 씰",
    tplCarbon: "카본 이그제큐티브",
    cardDoc: "문서 번호 및 규격",
    labelDocNum: "문서 번호",
    labelIssue: "발행일",
    labelDue: "지급 기한",
    labelCurrency: "통화 (15종)",
    labelPaper: "용지 규격",
    labelDiscount: "할인율 (%)",
    cardParties: "공급자 및 공급받는 자",
    labelIssuer: "공급자 상호 / 성명",
    labelClient: "공급받는 자 상호 / 성명",
    cardTax: "세율 프리셋 및 과세 방식",
    cardItems: "품목 및 단가 (정수 연산)",
    btnAddItem: "+ 품목 추가",
    cardNotes: "입금 계좌 및 비고",
    colItem: "품목 및 내역",
    colQty: "수량",
    colUnit: "단가",
    colAmount: "금액",
    disclaimer: "InvoPDF는 오프라인 비즈니스 문서 작성 보조 도구입니다. 세무·회계 자문을 제공하지 않으며, 정부 포털을 통한 공식 전자세금계산서 발행 기능은 포함되지 않습니다.",
    bridgeCopy: "모바일 앱 InvoPDF에서는 거래처·품목 자동 저장, 손가락 벡터 전자서명, 백그라운드 근무시간 타이머 1탭 청구 변환, 8종 에디토리얼 템플릿과 연간 매출·세액 리포트까지 오프라인으로 이어집니다.",
    bridgeCta: "iOS·Android 가이드",
    geoBody: "InvoPDF(com.devluce.invopdf)는 iOS와 Android를 지원하는 오프라인 PDF 견적서·거래명세서·청구서 및 근무시간 빌링 스튜디오입니다. 계정 가입과 광고·추적 SDK가 전혀 없으며(Apple Data Not Collected · Google Play 수집 데이터 없음), 한국 부가세 10%(별도·포함·면세)·사업자등록번호, 일본 적격청구서(T+13자리·10%/8% 구분), 독일 MwSt·§19 UStG, 스페인 IVA·IRPF, 대만 5% 영업세·통일번호, 미국 Sales Tax 등 6개국 세제와 15종 통화를 정수 연산으로 처리하고 벡터 전자서명·근무시간 스톱워치·로컬 JSON 백업을 제공합니다.",
  },
  ja: {
    appName: "InvoPDF・請求書・見積書・領収書作成",
    altName: "InvoPDF: Invoice & Estimate",
    webToolName: "InvoPDF ブラウザ30秒・6カ国税制対応ローカルPDF請求書・見積書作成ツール",
    title: "InvoPDF — 登録不要のオフライン請求書・見積書PDF作成",
    desc: "ログイン不要でブラウザから適格請求書（T+13桁・10%・8%区分）対応のA4請求書・見積書PDFを即時作成・iOS・Android版では電子署名と稼働時間計上にも対応。",
    ogDesc: "サーバー送信0バイト・登録不要で適格請求書（T+13桁・10%/8%区分小計）や6カ国税制対応の透かしなしA4/Letter請求書PDFをブラウザで即時出力できます。",
    navTool: "PDF作成",
    toolTitle: "ブラウザ30秒・6カ国税制対応 ローカルPDF請求書・見積書作成ツール",
    pillLocal: "サーバー送信 0B",
    pillTax: "6カ国税制・整数bps計算",
    toolSub: "適格請求書登録番号（T+13桁）・標準10%・軽減8%区分小計や海外6カ国プリセットを切り替え、透かしなしの印刷品質A4・Letter PDFをブラウザ内だけで即時出力できます。",
    defaultCountry: "JP",
    btnPrint: "PDF印刷・保存",
    btnJson: "JSON保存",
    btnReset: "サンプル復元",
    docInvoice: "請求書",
    docEstimate: "見積書",
    docReceipt: "領収書",
    tplClassic: "クラシック台帳",
    tplOxblood: "オックスブラッド",
    tplCarbon: "カーボンブラック",
    cardDoc: "帳票番号・用紙設定",
    labelDocNum: "帳票番号",
    labelIssue: "発行日",
    labelDue: "お支払期限",
    labelCurrency: "通貨（15種）",
    labelPaper: "用紙サイズ",
    labelDiscount: "値引き (%)",
    cardParties: "発行元・請求先",
    labelIssuer: "発行元 事業者名",
    labelClient: "請求先 取引先名",
    cardTax: "税制プリセット・税率区分",
    cardItems: "明細行（整数演算）",
    btnAddItem: "+ 明細を追加",
    cardNotes: "振込先・備考",
    colItem: "品目・明細",
    colQty: "数量",
    colUnit: "単価",
    colAmount: "金額",
    disclaimer: "InvoPDFはオフラインでの帳票作成支援ツールです。税務・会計の専門助言を行うものではなく、公的機関への電子申告代行機能は備えていません。",
    bridgeCopy: "iOS・Android版InvoPDFでは取引先・品目の保存、手書きベクター電子署名、バックグラウンド稼働時間タイマーのワンタップ請求明細変換、全8テンプレートと年次CSV/PDFレポートをオフラインで利用できます。",
    bridgeCta: "iOS・Androidガイド",
    geoBody: "InvoPDF（com.devluce.invopdf）はiOS・Android両対応の完全オフラインPDF請求書・見積書・領収書＆稼働時間ビリングスタジオです。アカウント不要・広告SDKゼロ（Apple Data Not Collected・Playデータ収集なし）で、日本の適格請求書登録番号（T+13桁）・10%/8%税率区分小計を含む6カ国税制プリセットと15通貨、ベクター電子署名、稼働タイマー1タップ明細化、ローカルJSONバックアップに対応します。",
  },
  de: {
    appName: "InvoPDF: Rechnung & Angebot",
    altName: "InvoPDF: Invoice & Estimate",
    webToolName: "InvoPDF 30-Sekunden Browser PDF Rechnung & Angebot Generator",
    title: "InvoPDF — Offline PDF Rechnung & Angebot Generator",
    desc: "Erstellen Sie druckreife A4-Rechnungen und Angebote mit MwSt und §19 UStG direkt im Browser ohne Konto. Für iOS und Android mit Signatur & Zeit.",
    ogDesc: "0 Bytes Upload: Druckreife A4-Rechnungen und Angebote mit MwSt 19%/7%, §19 UStG Kleinunternehmer-Option und 6 Länderprofilen lokal im Browser erstellen.",
    navTool: "PDF-Generator",
    toolTitle: "30-Sekunden Browser PDF-Rechnung & Angebot Generator",
    pillLocal: "0 BYTES UPLOAD",
    pillTax: "6 LÄNDER · MWST & §19 USTG",
    toolSub: "Wechseln Sie zwischen DE (19%/7% MwSt & §19 UStG), US, KR, JP, ES und TW, berechnen Sie Positionen exakt in Ganzzahl-Cents und drucken Sie Ihr A4-PDF ohne Wasserzeichen direkt lokal.",
    defaultCountry: "DE",
    btnPrint: "PDF drucken / sichern",
    btnJson: "JSON sichern",
    btnReset: "Beispiel laden",
    docInvoice: "Rechnung",
    docEstimate: "Angebot",
    docReceipt: "Quittung",
    tplClassic: "Klassisches Ledger",
    tplOxblood: "Oxblood Siegel",
    tplCarbon: "Carbon Executive",
    cardDoc: "Belegdaten & Format",
    labelDocNum: "Belegnummer",
    labelIssue: "Datum",
    labelDue: "Fällig am",
    labelCurrency: "Währung (15)",
    labelPaper: "Papierformat",
    labelDiscount: "Nachlass (%)",
    cardParties: "Absender & Empfänger",
    labelIssuer: "Ihr Unternehmen / Name",
    labelClient: "Kundenname",
    cardTax: "Steuerprofil & §19 UStG",
    cardItems: "Positionen (Cent-genau)",
    btnAddItem: "+ Position",
    cardNotes: "Zahlungsbedingungen & Hinweis",
    colItem: "Leistung / Position",
    colQty: "Menge",
    colUnit: "Einzelpreis",
    colAmount: "Betrag",
    disclaimer: "InvoPDF ist ein Offline-Werkzeug zur Dokumentenerstellung. Es ersetzt keine Steuer- oder Rechtsberatung und übermittelt keine amtlichen elektronischen Steuererklärungen.",
    bridgeCopy: "Für gespeicherte Kunden und Artikel, Vektor-Signatur, Projekt-Stoppuhr mit 1-Tap-Abrechnung, alle 8 Design-Vorlagen und jährliche CSV/PDF-Berichte nutzen Sie InvoPDF auf iOS & Android.",
    bridgeCta: "iOS & Android Hilfe",
    geoBody: "InvoPDF (com.devluce.invopdf) ist ein vollständiges Offline-Studio für PDF-Rechnungen, Angebote, Quittungen und Zeiterfassung auf iOS und Android. Ohne Konto und ohne Werbe-SDKs (Apple Data Not Collected, Google Play keine Datenerhebung) unterstützt es MwSt 19%/7%, den Kleinunternehmer-Hinweis gemäß §19 UStG, 6 Länderprofile, 15 Währungen, Vektor-Signaturen, Projekt-Stoppuhr und lokales JSON-Backup.",
  },
  es: {
    appName: "InvoPDF: Facturas y Recibos",
    altName: "InvoPDF: Invoice & Estimate",
    webToolName: "InvoPDF Generador Web Local de Facturas y Presupuestos PDF en 30 s",
    title: "InvoPDF — Generador de Facturas y Presupuestos PDF",
    desc: "Crea facturas y presupuestos en PDF con IVA e IRPF directamente en tu navegador sin registro. Disponible en iOS y Android con firma y control de horas.",
    ogDesc: "0 bytes enviados: crea facturas y presupuestos PDF en A4 o Letter con IVA 21%/10%, retención IRPF y 6 perfiles fiscales localmente en tu navegador.",
    navTool: "Generador PDF",
    toolTitle: "Generador Local de Facturas y Presupuestos PDF en 30 s",
    pillLocal: "0 BYTES ENVIADOS",
    pillTax: "6 PAÍSES · IVA E IRPF",
    toolSub: "Configura IVA 21%/10% y retención IRPF (-15%) o cambia entre 6 países, calcula cada línea con precisión entera exacta e imprime tu PDF A4 sin marca de agua desde el navegador.",
    defaultCountry: "ES",
    btnPrint: "Imprimir / Guardar PDF",
    btnJson: "Guardar JSON",
    btnReset: "Restaurar ejemplo",
    docInvoice: "Factura",
    docEstimate: "Presupuesto",
    docReceipt: "Recibo",
    tplClassic: "Libro Clásico",
    tplOxblood: "Sello Burdeos",
    tplCarbon: "Carbón Ejecutivo",
    cardDoc: "Documento y Formato",
    labelDocNum: "Número",
    labelIssue: "Fecha emisión",
    labelDue: "Vencimiento",
    labelCurrency: "Moneda (15)",
    labelPaper: "Tamaño papel",
    labelDiscount: "Descuento (%)",
    cardParties: "Emisor y Cliente",
    labelIssuer: "Tu empresa / Nombre",
    labelClient: "Nombre del cliente",
    cardTax: "Impuestos y Retención",
    cardItems: "Conceptos (cálculo entero)",
    btnAddItem: "+ Añadir línea",
    cardNotes: "Condiciones de pago y notas",
    colItem: "Concepto",
    colQty: "Cant.",
    colUnit: "Precio",
    colAmount: "Importe",
    disclaimer: "InvoPDF es una herramienta local para preparar documentos comerciales. No ofrece asesoramiento fiscal ni contable y no presenta facturas electrónicas ante organismos oficiales.",
    bridgeCopy: "En la app InvoPDF para iOS y Android dispones de directorio de clientes, firma electrónica vectorial, cronómetro de horas facturable en un toque, 8 plantillas e informes anuales CSV/PDF.",
    bridgeCta: "Guía iOS y Android",
    geoBody: "InvoPDF (com.devluce.invopdf) es un estudio local para crear facturas, presupuestos y recibos PDF con control de horas en iOS y Android. Sin cuentas ni SDKs de anuncios (Apple Data Not Collected, Google Play sin recopilación de datos), ofrece IVA 21%/10%, retención IRPF, 6 perfiles fiscales, 15 monedas, firma vectorial, cronómetro y copia JSON local.",
  },
  "zh-hant": {
    appName: "InvoPDF：報價單・請款單・估價單",
    altName: "InvoPDF: Invoice & Estimate",
    webToolName: "InvoPDF 瀏覽器 30 秒 6 國稅率本機 PDF 報價單與請款單產生器",
    title: "InvoPDF — 免登入離線報價單・請款單 PDF 產生器",
    desc: "免註冊直接在瀏覽器建立含8碼統編與5%營業稅的A4報價單、請款單與收據PDF。支援 iOS 與 Android 離線向量簽名與工時計費。",
    ogDesc: "零位元組上傳 — 內建台灣 8 碼統一編號、營業稅 5%（外加／內含／免稅）與 6 國稅率預設，在瀏覽器 30 秒產生無浮水印 A4／Letter PDF。",
    navTool: "PDF 產生器",
    toolTitle: "瀏覽器 30 秒 6 國稅率本機 PDF 報價單・請款單產生器",
    pillLocal: "零位元組上傳",
    pillTax: "6 國稅率・整數精準運算",
    toolSub: "內建台灣 8 碼統一編號與 5% 營業稅（外加／內含／免稅）及美、韓、日、德、西稅制預設，即時整數試算並從瀏覽器直接列印無浮水印 A4／Letter PDF。",
    defaultCountry: "TW",
    btnPrint: "列印 / 儲存 PDF",
    btnJson: "儲存本機 JSON",
    btnReset: "還原範例",
    docInvoice: "請款單",
    docEstimate: "報價單",
    docReceipt: "收據",
    tplClassic: "經典帳本",
    tplOxblood: "絳紅印記",
    tplCarbon: "曜黑商務",
    cardDoc: "單據編號與版面",
    labelDocNum: "單據編號",
    labelIssue: "開立日期",
    labelDue: "到期日",
    labelCurrency: "幣別（15 種）",
    labelPaper: "紙張規格",
    labelDiscount: "折讓 (%)",
    cardParties: "開立商號與客戶",
    labelIssuer: "商號名稱 / 姓名",
    labelClient: "客戶名稱",
    cardTax: "稅率預設與計稅方式",
    cardItems: "明細項目（整數運算）",
    btnAddItem: "+ 新增項目",
    cardNotes: "匯款帳號與備註",
    colItem: "項目說明",
    colQty: "數量",
    colUnit: "單價",
    colAmount: "金額",
    disclaimer: "InvoPDF 為離線商務文件製作輔助工具，不提供稅務或會計專業諮詢，亦不代為向稅務機關申報官方電子發票。",
    bridgeCopy: "下載 iOS 與 Android 版 InvoPDF，即可離線儲存客戶與常用項目、手寫向量簽名、專案工時碼表一鍵轉請款明細，並享 8 款專業範本與年度 CSV／PDF 帳本報表。",
    bridgeCta: "iOS 與 Android 指南",
    geoBody: "InvoPDF（com.devluce.invopdf）是支援 iOS 與 Android 的全離線 PDF 報價單、請款單、收據與工時計費工具。免帳號、零廣告與零追蹤（Apple Data Not Collected、Google Play 不收集資料），內建台灣 8 碼統一編號與 5% 營業稅等 6 國稅制與 15 種貨幣整數計算、向量簽名、背景工時計時器與本機 JSON 完整備份。",
  },
};

export function renderInvoPDF(langKey) {
  const D = INV_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("invopdf", langKey);
  const appPath = pagePath("invopdf", langKey);
  const privHref = privacyPath("invopdf", langKey);
  const termsHref = termsPath("invopdf", langKey);
  const suppHref = supportPath("invopdf", langKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/icon-512.png`,
          width: 512,
          height: 512,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "whchoi000@gmail.com",
          availableLanguage: ALL_IN_LANGUAGE,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/invopdf/#app`,
        name: D.appName,
        alternateName: D.altName,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Invoicing & Billing",
        operatingSystem: "iOS 17.0+, Android 10+",
        softwareVersion: "1.0.0",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/invopdf.png`,
        inLanguage: ALL_IN_LANGUAGE,
        offers: [
          {
            "@type": "Offer",
            name: "Starter Access",
            price: "0",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "InvoPDF Pro Monthly",
            price: "5.99",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "InvoPDF Pro Annual",
            price: "24.99",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "InvoPDF Pro Lifetime",
            price: "39.99",
            priceCurrency: "USD",
          },
        ],
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        description: D.geoBody,
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_ORIGIN}/invopdf/#webtool`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        inLanguage: ALL_IN_LANGUAGE,
        featureList: [
          "100% browser-local PDF invoice, estimate, and receipt builder with 0 bytes uploaded",
          "Exact integer minor-unit and basis-points arithmetic across 6 country tax presets (US, KR, JP, DE, ES, TW) and 15 currencies",
          "Supports KR 10% VAT modes, JP T+13 Qualified Invoice 10%/8% split subtotals, DE §19 UStG small-business toggle, ES IVA/IRPF, and TW 5% Business Tax",
          "3 editorial templates (Classic Ledger, Oxblood Seal, Executive Carbon) with clean A4/Letter @media print PDF output and local JSON export",
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "DevLuce Studio",
            item: `${SITE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "InvoPDF",
            item: canonUrl,
          },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(D.title)}</title>
  <meta name="description" content="${escHtml(D.desc)}" />
  <meta name="theme-color" content="#F7F7F5" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("invopdf")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/invopdf-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/invopdf-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/invopdf.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/invopdf.png" />
  <link rel="stylesheet" href="/invopdf/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${appPath}">
        <img class="brand__icon" src="/assets/icons/invopdf-192.png" alt="InvoPDF icon" width="192" height="192" fetchpriority="high" />
        <span>InvoPDF</span>
        <span class="brand__tag">iOS &amp; ANDROID</span>
      </a>
      <nav class="nav-links" aria-label="InvoPDF navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${appPath}" aria-current="page">${escHtml(D.navTool)}</a>
        <a href="${privHref}">${escHtml(U.privacy)}</a>
        <a href="${termsHref}">${escHtml(U.terms)}</a>
        <a href="${suppHref}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="invopdf-tool" class="inv-shell" data-lang="${langKey}" data-default-country="${D.defaultCountry}" data-ready="false">
          <div class="inv-head">
            <div class="inv-head__info">
              <div class="inv-head__top">
                <h3 class="inv-head__title">${escHtml(D.toolTitle)}</h3>
                <span class="inv-pill inv-pill--local">${escHtml(D.pillLocal)}</span>
                <span class="inv-pill inv-pill--tax">${escHtml(D.pillTax)}</span>
              </div>
              <p class="inv-head__sub">${escHtml(D.toolSub)}</p>
            </div>
            <div class="inv-head__actions">
              <button type="button" class="inv-btn inv-btn--sm" data-role="json-btn">${escHtml(D.btnJson)}</button>
              <button type="button" class="inv-btn inv-btn--sm" data-role="reset-btn">${escHtml(D.btnReset)}</button>
            </div>
          </div>

          <div class="inv-toolbar">
            <div class="inv-seg-group" role="group" aria-label="Document type">
              <button type="button" class="inv-seg inv-seg--seal" data-doctype="invoice" aria-pressed="true">${escHtml(D.docInvoice)}</button>
              <button type="button" class="inv-seg inv-seg--seal" data-doctype="estimate" aria-pressed="false">${escHtml(D.docEstimate)}</button>
              <button type="button" class="inv-seg inv-seg--seal" data-doctype="receipt" aria-pressed="false">${escHtml(D.docReceipt)}</button>
            </div>

            <div class="inv-seg-group" role="group" aria-label="6-Country tax preset">
              <button type="button" class="inv-seg" data-country="US" aria-pressed="false">US · 8.25%</button>
              <button type="button" class="inv-seg" data-country="KR" aria-pressed="false">KR · 10%</button>
              <button type="button" class="inv-seg" data-country="JP" aria-pressed="false">JP · 10%/8%</button>
              <button type="button" class="inv-seg" data-country="DE" aria-pressed="false">DE · §19</button>
              <button type="button" class="inv-seg" data-country="ES" aria-pressed="false">ES · IVA</button>
              <button type="button" class="inv-seg" data-country="TW" aria-pressed="false">TW · 5%</button>
            </div>

            <div class="inv-seg-group" role="group" aria-label="Editorial template">
              <button type="button" class="inv-seg" data-template="classic" aria-pressed="true">${escHtml(D.tplClassic)}</button>
              <button type="button" class="inv-seg" data-template="oxblood" aria-pressed="false">${escHtml(D.tplOxblood)}</button>
              <button type="button" class="inv-seg" data-template="carbon" aria-pressed="false">${escHtml(D.tplCarbon)}</button>
            </div>
          </div>

          <div class="inv-split">
            <div class="inv-editor">
              <div class="inv-card">
                <div class="inv-card__title"><span>${escHtml(D.cardDoc)}</span></div>
                <div class="inv-grid-3">
                  <div class="inv-field">
                    <label for="inv-doc-number">${escHtml(D.labelDocNum)}</label>
                    <input id="inv-doc-number" class="inv-input tabular" type="text" data-role="doc-number" />
                  </div>
                  <div class="inv-field">
                    <label for="inv-issue-date">${escHtml(D.labelIssue)}</label>
                    <input id="inv-issue-date" class="inv-input tabular" type="date" data-role="issue-date" />
                  </div>
                  <div class="inv-field">
                    <label for="inv-due-date">${escHtml(D.labelDue)}</label>
                    <input id="inv-due-date" class="inv-input tabular" type="date" data-role="due-date" />
                  </div>
                </div>
                <div class="inv-grid-3" style="margin-top:10px;">
                  <div class="inv-field">
                    <label for="inv-currency">${escHtml(D.labelCurrency)}</label>
                    <select id="inv-currency" class="inv-select tabular" data-role="currency"></select>
                  </div>
                  <div class="inv-field">
                    <label for="inv-paper">${escHtml(D.labelPaper)}</label>
                    <select id="inv-paper" class="inv-select tabular" data-role="paper">
                      <option value="a4">A4 (210 × 297 mm)</option>
                      <option value="letter">US Letter (8.5 × 11 in)</option>
                    </select>
                  </div>
                  <div class="inv-field">
                    <label for="inv-discount">${escHtml(D.labelDiscount)}</label>
                    <input id="inv-discount" class="inv-input tabular" type="number" min="0" max="100" step="0.5" value="0" data-role="discount-pct" />
                  </div>
                </div>
              </div>

              <div class="inv-card">
                <div class="inv-card__title"><span>${escHtml(D.cardParties)}</span></div>
                <div class="inv-grid-2">
                  <div class="inv-field">
                    <label for="inv-issuer-name">${escHtml(D.labelIssuer)}</label>
                    <input id="inv-issuer-name" class="inv-input" type="text" data-role="issuer-name" />
                  </div>
                  <div class="inv-field">
                    <label for="inv-issuer-tax" data-role="issuer-tax-label">Tax ID</label>
                    <input id="inv-issuer-tax" class="inv-input tabular" type="text" data-role="issuer-tax-id" />
                  </div>
                  <div class="inv-field">
                    <label for="inv-client-name">${escHtml(D.labelClient)}</label>
                    <input id="inv-client-name" class="inv-input" type="text" data-role="client-name" />
                  </div>
                  <div class="inv-field">
                    <label for="inv-client-tax" data-role="client-tax-label">Client Tax ID</label>
                    <input id="inv-client-tax" class="inv-input tabular" type="text" data-role="client-tax-id" />
                  </div>
                </div>
              </div>

              <div class="inv-card">
                <div class="inv-card__title"><span>${escHtml(D.cardTax)}</span></div>
                <div class="inv-tax-row" data-role="tax-controls"></div>
              </div>

              <div class="inv-card">
                <div class="inv-card__title">
                  <span>${escHtml(D.cardItems)}</span>
                  <button type="button" class="inv-btn inv-btn--sm inv-btn--carbon" data-role="add-item-btn">${escHtml(D.btnAddItem)}</button>
                </div>
                <div class="inv-items-list" data-role="items-list"></div>
              </div>

              <div class="inv-card">
                <div class="inv-card__title"><span>${escHtml(D.cardNotes)}</span></div>
                <textarea class="inv-textarea" rows="2" data-role="notes" aria-label="${escHtml(D.cardNotes)}"></textarea>
              </div>
            </div>

            <div class="inv-preview-col">
              <div class="inv-sheet-wrap">
                <div id="invopdf-print-sheet" class="inv-sheet" data-template="classic" data-paper="a4">
                  <div class="inv-sheet__spine" aria-hidden="true"></div>
                  <div class="inv-sheet__header">
                    <div>
                      <div class="inv-sheet__issuer-name" data-role="sheet-issuer-name">Northpress Design Studio</div>
                      <div class="inv-sheet__issuer-meta" data-role="sheet-issuer-tax"></div>
                    </div>
                    <div class="inv-sheet__doc-meta">
                      <div class="inv-sheet__doc-type" data-role="sheet-doc-type">${escHtml(D.docInvoice)}</div>
                      <div class="inv-sheet__doc-num" data-role="sheet-doc-num">INV-2026-001</div>
                      <span class="inv-sheet__seal" data-role="sheet-seal">VERIFIED LEDGER</span>
                    </div>
                  </div>
                  <div class="inv-sheet__body">
                    <div class="inv-sheet__parties">
                      <div>
                        <div class="inv-sheet__kicker" data-role="sheet-billto-kicker">Bill To</div>
                        <div class="inv-sheet__client-name" data-role="sheet-client-name">Harbor &amp; Co. Architecture</div>
                        <div class="inv-sheet__client-id" data-role="sheet-client-tax"></div>
                      </div>
                      <div class="inv-sheet__dates">
                        <div><span data-role="sheet-issue-label">Issued</span><strong data-role="sheet-issue-val">2026-12-13</strong></div>
                        <div><span data-role="sheet-due-label">Due</span><strong data-role="sheet-due-val">2026-12-27</strong></div>
                      </div>
                    </div>

                    <table class="inv-table">
                      <thead>
                        <tr>
                          <th>${escHtml(D.colItem)}</th>
                          <th class="is-num">${escHtml(D.colQty)}</th>
                          <th class="is-num">${escHtml(D.colUnit)}</th>
                          <th class="is-num">${escHtml(D.colAmount)}</th>
                        </tr>
                      </thead>
                      <tbody data-role="sheet-tbody"></tbody>
                    </table>

                    <div class="inv-totals" data-role="sheet-totals"></div>
                    <div class="inv-sheet__legal-note" data-role="sheet-legal-note" hidden></div>
                    <div class="inv-sheet__notes" data-role="sheet-notes"></div>

                    <div class="inv-sheet__foot">
                      <span data-role="sheet-foot-text"></span>
                      <span class="inv-sheet__sig" data-role="sheet-sig-text"></span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="inv-preview-actions">
                <button type="button" class="inv-btn inv-btn--primary" data-role="print-btn">${escHtml(D.btnPrint)}</button>
                <button type="button" class="inv-btn" data-role="json-btn-alt">${escHtml(D.btnJson)}</button>
              </div>
              <p class="inv-disclaimer">${escHtml(D.disclaimer)}</p>
            </div>
          </div>

          <div class="inv-bridge">
            <p class="inv-bridge__copy">${escHtml(D.bridgeCopy)}</p>
            <div class="inv-bridge__actions">
              <a class="inv-btn inv-btn--primary inv-btn--sm" href="${suppHref}">${escHtml(D.bridgeCta)}</a>
              <a class="inv-btn inv-btn--sm" href="invopdf://open">invopdf://</a>
            </div>
          </div>

          <div class="inv-toast" data-role="toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>
  </main>

  <script src="/invopdf/invopdf-engine.js"></script>
  <script src="/invopdf/invopdf-ui.js"></script>
</body>
</html>
`;
}
