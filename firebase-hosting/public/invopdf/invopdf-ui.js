/* InvoPDF — Zero-XSS Local 30-Second PDF Invoice & Estimate Generator UI Controller
 * Uses only safe DOM APIs (createElement, textContent, replaceChildren). Zero external network calls.
 */
(function () {
  "use strict";

  var E = window.InvoPDFEngine;
  if (!E) return;

  var I18N = {
    en: {
      docTypes: { invoice: "INVOICE", estimate: "ESTIMATE", receipt: "RECEIPT" },
      billTo: "Bill To",
      issueDate: "Issued",
      dueDate: "Due",
      colItem: "Description",
      colQty: "Qty",
      colUnit: "Unit Price",
      colAmount: "Amount",
      subtotal: "Subtotal",
      discount: "Discount",
      taxExempt: "Tax Exempt",
      irpfLabel: "IRPF Withholding",
      totalDue: "Total Due",
      signature: "Authorized Signature",
      sealText: "VERIFIED LEDGER",
      taxModeExcl: "Tax Exclusive",
      taxModeIncl: "Tax Inclusive",
      taxModeExempt: "Tax Exempt",
      salesTaxRate: "Sales Tax (%)",
      kleinToggle: "\u00A719 UStG Small Business (0% MwSt)",
      kleinNotice: "Gem\u00E4\u00DF \u00A7 19 UStG wird keine Umsatzsteuer berechnet.",
      irpfToggle: "IRPF Withholding (-15%)",
      jpTarget: "taxable",
      itemPlaceholder: "Service or item description",
      newItemName: "Additional Line Item",
      removeAria: "Remove line item",
      toastReset: "Sample invoice restored locally.",
      toastJson: "Saved local JSON backup (0B uploaded).",
      toastPrint: "Opening clean no-watermark print / PDF dialog.",
      toastAdded: "Line item added.",
      sheetFoot: "Generated locally in browser \u00B7 InvoPDF (0B uploaded)",
    },
    ko: {
      docTypes: { invoice: "\uCCAD\uAD6C\uC11C", estimate: "\uACAC\uC801\uC11C", receipt: "\uAC70\uB798\uBA85\uC138\uC11C" },
      billTo: "\uACF5\uAE09\uBC1B\uB294 \uC790",
      issueDate: "\uBC1C\uD589\uC77C",
      dueDate: "\uAE30\uD55C",
      colItem: "\uD488\uBAA9 \uBC0F \uB0B4\uC5ED",
      colQty: "\uC218\uB7C9",
      colUnit: "\uB2E8\uAC00",
      colAmount: "\uAE08\uC561",
      subtotal: "\uACF5\uAE09\uAC00\uC561",
      discount: "\uD560\uC778 \uAE08\uC561",
      taxExempt: "\uBA74\uC138 (0%)",
      irpfLabel: "IRPF \uC6D0\uCC9C\uC9D5\uC218",
      totalDue: "\uCD1D \uD569\uACC4 \uAE08\uC561",
      signature: "\uC791\uC131\uC790 \uC11C\uBA85 / \uB0A0\uC778",
      sealText: "\uC815\uC2DD \uC6D0\uC7A5",
      taxModeExcl: "\uBD80\uAC00\uC138 \uBCC4\uB3C4",
      taxModeIncl: "\uBD80\uAC00\uC138 \uD3EC\uD568",
      taxModeExempt: "\uBA74\uC138",
      salesTaxRate: "\uC138\uC728 (%)",
      kleinToggle: "\u00A719 UStG \uC18C\uADDC\uBAA8 \uBA74\uC138 (0%)",
      kleinNotice: "Gem\u00E4\u00DF \u00A7 19 UStG wird keine Umsatzsteuer berechnet.",
      irpfToggle: "IRPF \uC6D0\uCC9C\uC9D5\uC218 (-15%)",
      jpTarget: "\uB300\uC0C1",
      itemPlaceholder: "\uD488\uBAA9 \uB610\uB294 \uC6A9\uC5ED \uB0B4\uC5ED",
      newItemName: "\uCD94\uAC00 \uD488\uBAA9",
      removeAria: "\uD488\uBAA9 \uC0AD\uC81C",
      toastReset: "\uAE30\uBCF8 \uC0D8\uD50C \uBB38\uC11C\uB85C \uCD08\uAE30\uD654\uD588\uC2B5\uB2C8\uB2E4.",
      toastJson: "\uB85C\uCEEC JSON \uBC31\uC5C5 \uD30C\uC77C\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4 (\uC11C\uBC84 \uC804\uC1A1 0B).",
      toastPrint: "\uC6CC\uD130\uB9C8\uD06C \uC5C6\uB294 PDF \uC778\uC1C4 \uCC3D\uC744 \uC5FD\uB2C8\uB2E4.",
      toastAdded: "\uC0C8 \uD488\uBAA9 \uD589\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.",
      sheetFoot: "\uBE0C\uB77C\uC6B0\uC800 \uB85C\uCEEC \uC0DD\uC131 \u00B7 InvoPDF (\uC11C\uBC84 \uC804\uC1A1 0B)",
    },
    ja: {
      docTypes: { invoice: "\u8ACB\u6C42\u66F8", estimate: "\u898B\u7A4D\u66F8", receipt: "\u9818\u53CE\u66F8" },
      billTo: "\u8ACB\u6C42\u5148",
      issueDate: "\u767A\u884C\u65E5",
      dueDate: "\u304A\u652F\u6255\u671F\u9650",
      colItem: "\u54C1\u76EE\u30FB\u660E\u7D30",
      colQty: "\u6570\u91CF",
      colUnit: "\u5358\u4FA1",
      colAmount: "\u91D1\u984D",
      subtotal: "\u5C0F\u8A08 (\u7A0E\u629C)",
      discount: "\u5024\u5F15\u304D",
      taxExempt: "\u975E\u8AB2\u7A0E (0%)",
      irpfLabel: "IRPF \u6E90\u6CC9\u5FB4\u53CE",
      totalDue: "\u3054\u8ACB\u6C42\u5408\u8A08",
      signature: "\u62C5\u5F53\u8005\u7F72\u540D\u30FB\u62BC\u5370",
      sealText: "\u9069\u683C\u8ACB\u6C42\u66F8",
      taxModeExcl: "\u5916\u7A0E",
      taxModeIncl: "\u5185\u7A0E",
      taxModeExempt: "\u514D\u7A0E",
      salesTaxRate: "\u7A0E\u7387 (%)",
      kleinToggle: "\u00A719 UStG \u514D\u7A0E\u4E8B\u696D\u8005 (0%)",
      kleinNotice: "Gem\u00E4\u00DF \u00A7 19 UStG wird keine Umsatzsteuer berechnet.",
      irpfToggle: "IRPF \u6E90\u6CC9\u5FB4\u53CE (-15%)",
      jpTarget: "\u5BFE\u8C61",
      itemPlaceholder: "\u54C1\u76EE\u540D\u3092\u5165\u529B",
      newItemName: "\u8FFD\u52A0\u660E\u7D30\u9805\u76EE",
      removeAria: "\u660E\u7D30\u884C\u3092\u524A\u9664",
      toastReset: "\u30B5\u30F3\u30D7\u30EB\u5E33\u7968\u306B\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\u3002",
      toastJson: "\u30ED\u30FC\u30AB\u30EBJSON\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08\u901A\u4FE10B\uFF09\u3002",
      toastPrint: "\u900F\u304B\u3057\u306A\u3057PDF\u5370\u5237\u30C0\u30A4\u30A2\u30ED\u30B0\u3092\u958B\u304D\u307E\u3059\u3002",
      toastAdded: "\u660E\u7D30\u884C\u3092\u8FFD\u52A0\u3057\u307E\u3057\u305F\u3002",
      sheetFoot: "\u30D6\u30E9\u30A6\u30B6\u5185\u30ED\u30FC\u30AB\u30EB\u751F\u6210 \u00B7 InvoPDF (\u9001\u4FE1 0B)",
    },
    de: {
      docTypes: { invoice: "RECHNUNG", estimate: "ANGEBOT", receipt: "QUITTUNG" },
      billTo: "Empf\u00E4nger",
      issueDate: "Datum",
      dueDate: "F\u00E4llig am",
      colItem: "Leistung / Position",
      colQty: "Menge",
      colUnit: "Einzelpreis",
      colAmount: "Betrag",
      subtotal: "Zwischensumme (Netto)",
      discount: "Nachlass",
      taxExempt: "Steuerfrei (0%)",
      irpfLabel: "IRPF Abzug",
      totalDue: "Gesamtbetrag",
      signature: "Unterschrift",
      sealText: "BELEGGEPR\u00DCFT",
      taxModeExcl: "Netto + Steuer",
      taxModeIncl: "Brutto inkl.",
      taxModeExempt: "Steuerfrei",
      salesTaxRate: "Steuersatz (%)",
      kleinToggle: "\u00A719 UStG Kleinunternehmer (0% MwSt)",
      kleinNotice: "Gem\u00E4\u00DF \u00A7 19 UStG wird keine Umsatzsteuer berechnet.",
      irpfToggle: "IRPF Abzug (-15%)",
      jpTarget: "Netto",
      itemPlaceholder: "Leistungsbeschreibung",
      newItemName: "Weitere Position",
      removeAria: "Position entfernen",
      toastReset: "Beispielbeleg lokal wiederhergestellt.",
      toastJson: "Lokales JSON-Backup gespeichert (0B Upload).",
      toastPrint: "Druck- / PDF-Dialog ohne Wasserzeichen wird ge\u00F6ffnet.",
      toastAdded: "Position hinzugef\u00FCgt.",
      sheetFoot: "Lokal im Browser erstellt \u00B7 InvoPDF (0B Upload)",
    },
    es: {
      docTypes: { invoice: "FACTURA", estimate: "PRESUPUESTO", receipt: "RECIBO" },
      billTo: "Facturar a",
      issueDate: "Fecha",
      dueDate: "Vencimiento",
      colItem: "Concepto",
      colQty: "Cant.",
      colUnit: "Precio",
      colAmount: "Importe",
      subtotal: "Base imponible",
      discount: "Descuento",
      taxExempt: "Exento (0%)",
      irpfLabel: "Retenci\u00F3n IRPF",
      totalDue: "Total a pagar",
      signature: "Firma autorizada",
      sealText: "DOCUMENTO LOCAL",
      taxModeExcl: "Impuesto aparte",
      taxModeIncl: "Impuesto incluido",
      taxModeExempt: "Exento",
      salesTaxRate: "Impuesto (%)",
      kleinToggle: "\u00A719 UStG Exenci\u00F3n (0%)",
      kleinNotice: "Gem\u00E4\u00DF \u00A7 19 UStG wird keine Umsatzsteuer berechnet.",
      irpfToggle: "Retenci\u00F3n IRPF (-15%)",
      jpTarget: "base",
      itemPlaceholder: "Descripci\u00F3n del servicio",
      newItemName: "Nuevo concepto",
      removeAria: "Eliminar concepto",
      toastReset: "Factura de ejemplo restaurada localmente.",
      toastJson: "Copia JSON guardada en local (0B enviados).",
      toastPrint: "Abriendo impresi\u00F3n / PDF sin marca de agua.",
      toastAdded: "Concepto a\u00F1adido.",
      sheetFoot: "Generado localmente en el navegador \u00B7 InvoPDF (0B)",
    },
    "zh-hant": {
      docTypes: { invoice: "\u8ACB\u6B3E\u55AE", estimate: "\u5831\u50F9\u55AE", receipt: "\u6536\u64DA" },
      billTo: "\u5BA2\u6236\u8CC7\u6599",
      issueDate: "\u958B\u7ACB\u65E5",
      dueDate: "\u5230\u671F\u65E5",
      colItem: "\u9805\u76EE\u8AAA\u660E",
      colQty: "\u6578\u91CF",
      colUnit: "\u55AE\u50F9",
      colAmount: "\u91D1\u984D",
      subtotal: "\u5C0F\u8A08 (\u672A\u7A05)",
      discount: "\u6298\u8B93",
      taxExempt: "\u514D\u7A05 (0%)",
      irpfLabel: "IRPF \u6263\u7E73",
      totalDue: "\u61C9\u4ED8\u7E3D\u8A08",
      signature: "\u7C3D\u7F72 / \u516C\u53F8\u7AE0",
      sealText: "\u6B63\u5F0F\u5E33\u672C",
      taxModeExcl: "\u5916\u52A0\u7A05",
      taxModeIncl: "\u5167\u542B\u7A05",
      taxModeExempt: "\u514D\u7A05",
      salesTaxRate: "\u7A05\u7387 (%)",
      kleinToggle: "\u00A719 UStG \u5C0F\u898F\u6A21\u514D\u7A05 (0%)",
      kleinNotice: "Gem\u00E4\u00DF \u00A7 19 UStG wird keine Umsatzsteuer berechnet.",
      irpfToggle: "IRPF \u6263\u7E73 (-15%)",
      jpTarget: "\u5C0D\u8C61",
      itemPlaceholder: "\u8F38\u5165\u670D\u52D9\u6216\u54C1\u9805\u8AAA\u660E",
      newItemName: "\u65B0\u589E\u9805\u76EE",
      removeAria: "\u522A\u9664\u9805\u76EE",
      toastReset: "\u5DF2\u9084\u539F\u672C\u6A5F\u7BC4\u4F8B\u55AE\u64DA\u3002",
      toastJson: "\u5DF2\u5132\u5B58\u672C\u6A5F JSON \u5099\u4EFD\uFF08\u96F6\u4E0A\u50B3\uFF09\u3002",
      toastPrint: "\u6B63\u5728\u958B\u555F\u7121\u6D6E\u6C34\u5370 PDF \u5217\u5370\u8996\u7A97\u3002",
      toastAdded: "\u5DF2\u65B0\u589E\u4E00\u7B46\u9805\u76EE\u3002",
      sheetFoot: "\u700F\u89BD\u5668\u672C\u6A5F\u7522\u751F \u00B7 InvoPDF (\u96F6\u4E0A\u50B3 0B)",
    },
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function init() {
    var root = document.getElementById("invopdf-tool");
    if (!root) return;

    var langKey = root.getAttribute("data-lang") || "en";
    var T = I18N[langKey] || I18N.en;
    var defaultCountry = root.getAttribute("data-default-country") || E.LANG_DEFAULT_COUNTRY[langKey] || "US";
    var doc = E.getSampleDoc(defaultCountry);
    var nextRowId = 10;
    var toastTimer = null;

    var q = function (role) {
      return root.querySelector('[data-role="' + role + '"]');
    };

    var els = {
      issuerName: q("issuer-name"),
      issuerTaxId: q("issuer-tax-id"),
      issuerTaxLabel: q("issuer-tax-label"),
      clientName: q("client-name"),
      clientTaxId: q("client-tax-id"),
      clientTaxLabel: q("client-tax-label"),
      docNumber: q("doc-number"),
      issueDate: q("issue-date"),
      dueDate: q("due-date"),
      currency: q("currency"),
      paper: q("paper"),
      discountPct: q("discount-pct"),
      notes: q("notes"),
      taxControls: q("tax-controls"),
      itemsList: q("items-list"),
      addItemBtn: q("add-item-btn"),
      printBtn: q("print-btn"),
      jsonBtn: q("json-btn"),
      jsonBtnAlt: q("json-btn-alt"),
      resetBtn: q("reset-btn"),
      toast: q("toast"),
      // Sheet preview refs
      sheet: document.getElementById("invopdf-print-sheet"),
      sIssuerName: q("sheet-issuer-name"),
      sIssuerTax: q("sheet-issuer-tax"),
      sDocType: q("sheet-doc-type"),
      sDocNum: q("sheet-doc-num"),
      sSeal: q("sheet-seal"),
      sBillToKicker: q("sheet-billto-kicker"),
      sClientName: q("sheet-client-name"),
      sClientTax: q("sheet-client-tax"),
      sIssueLabel: q("sheet-issue-label"),
      sIssueVal: q("sheet-issue-val"),
      sDueLabel: q("sheet-due-label"),
      sDueVal: q("sheet-due-val"),
      sTbody: q("sheet-tbody"),
      sTotals: q("sheet-totals"),
      sLegalNote: q("sheet-legal-note"),
      sNotes: q("sheet-notes"),
      sFootText: q("sheet-foot-text"),
      sSigText: q("sheet-sig-text"),
    };

    // Populate 15 currencies dropdown safely
    if (els.currency) {
      var curKeys = Object.keys(E.CURRENCIES);
      var frag = document.createDocumentFragment();
      for (var c = 0; c < curKeys.length; c++) {
        var cur = E.CURRENCIES[curKeys[c]];
        var opt = document.createElement("option");
        opt.value = cur.code;
        opt.textContent = cur.code + " (" + cur.symbol.trim() + ")";
        frag.appendChild(opt);
      }
      els.currency.replaceChildren(frag);
    }

    function showToast(msg) {
      if (!els.toast) return;
      els.toast.textContent = msg;
      els.toast.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        els.toast.hidden = true;
      }, 2600);
    }

    function updatePrintPageStyle() {
      var styleId = "invopdf-dynamic-page-style";
      var styleEl = document.getElementById(styleId);
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = styleId;
        document.head.appendChild(styleEl);
      }
      var sizeCss = doc.paper === "letter" ? "letter portrait" : "A4 portrait";
      styleEl.textContent = "@page { size: " + sizeCss + "; margin: 14mm; }";
    }

    function syncStaticInputsFromDoc() {
      var preset = E.COUNTRY_PRESETS[doc.country] || E.COUNTRY_PRESETS.US;
      if (els.issuerName) els.issuerName.value = doc.issuerName;
      if (els.issuerTaxId) els.issuerTaxId.value = doc.issuerTaxId;
      if (els.issuerTaxLabel) els.issuerTaxLabel.textContent = preset.issuerTaxLabel;
      if (els.clientName) els.clientName.value = doc.clientName;
      if (els.clientTaxId) els.clientTaxId.value = doc.clientTaxId;
      if (els.clientTaxLabel) els.clientTaxLabel.textContent = preset.clientTaxLabel;
      if (els.docNumber) els.docNumber.value = doc.docNumber;
      if (els.issueDate) els.issueDate.value = doc.issueDate;
      if (els.dueDate) els.dueDate.value = doc.dueDate;
      if (els.currency) els.currency.value = doc.currency;
      if (els.paper) els.paper.value = doc.paper;
      if (els.discountPct) els.discountPct.value = String(doc.discountBps / 100);
      if (els.notes) els.notes.value = doc.notes;

      // Toggle buttons state
      var countryBtns = root.querySelectorAll("[data-country]");
      for (var i = 0; i < countryBtns.length; i++) {
        countryBtns[i].setAttribute("aria-pressed", countryBtns[i].getAttribute("data-country") === doc.country ? "true" : "false");
      }
      var docTypeBtns = root.querySelectorAll("[data-doctype]");
      for (var j = 0; j < docTypeBtns.length; j++) {
        docTypeBtns[j].setAttribute("aria-pressed", docTypeBtns[j].getAttribute("data-doctype") === doc.docType ? "true" : "false");
      }
      var tplBtns = root.querySelectorAll("[data-template]");
      for (var k = 0; k < tplBtns.length; k++) {
        tplBtns[k].setAttribute("aria-pressed", tplBtns[k].getAttribute("data-template") === doc.template ? "true" : "false");
      }
    }

    function renderTaxControls() {
      if (!els.taxControls) return;
      var preset = E.COUNTRY_PRESETS[doc.country] || E.COUNTRY_PRESETS.US;
      var frag = document.createDocumentFragment();

      if (preset.supportsCustomRate) {
        var wrap = el("div", "inv-field");
        wrap.style.maxWidth = "160px";
        var lbl = el("label", "", T.salesTaxRate);
        var inp = el("input", "inv-input tabular");
        inp.type = "number";
        inp.min = "0";
        inp.max = "50";
        inp.step = "0.05";
        inp.value = String(doc.customTaxBps / 100);
        inp.setAttribute("data-role", "custom-tax-rate");
        inp.addEventListener("input", function () {
          var v = parseFloat(inp.value);
          doc.customTaxBps = Number.isFinite(v) ? E.clampInt(v * 100, 0, 5000) : 0;
          renderSheet();
        });
        wrap.appendChild(lbl);
        wrap.appendChild(inp);
        frag.appendChild(wrap);
      }

      if (preset.supportsTaxMode) {
        var group = el("div", "inv-seg-group");
        group.setAttribute("role", "group");
        var modes = [
          ["exclusive", T.taxModeExcl],
          ["inclusive", T.taxModeIncl],
          ["exempt", T.taxModeExempt],
        ];
        for (var m = 0; m < modes.length; m++) {
          (function (modeKey, modeLabel) {
            var btn = el("button", "inv-seg", modeLabel);
            btn.type = "button";
            btn.setAttribute("data-tax-mode", modeKey);
            btn.setAttribute("aria-pressed", doc.taxMode === modeKey ? "true" : "false");
            btn.addEventListener("click", function () {
              doc.taxMode = modeKey;
              renderTaxControls();
              renderSheet();
            });
            group.appendChild(btn);
          })(modes[m][0], modes[m][1]);
        }
        frag.appendChild(group);
      }

      if (preset.supportsKleinunternehmer) {
        var labelK = el("label", "inv-check");
        var cbK = document.createElement("input");
        cbK.type = "checkbox";
        cbK.checked = Boolean(doc.kleinunternehmer);
        cbK.setAttribute("data-role", "kleinunternehmer-toggle");
        cbK.addEventListener("change", function () {
          doc.kleinunternehmer = cbK.checked;
          renderSheet();
        });
        labelK.appendChild(cbK);
        labelK.appendChild(el("span", "", T.kleinToggle));
        frag.appendChild(labelK);
      }

      if (preset.supportsIrpf) {
        var labelI = el("label", "inv-check");
        var cbI = document.createElement("input");
        cbI.type = "checkbox";
        cbI.checked = Boolean(doc.irpfEnabled);
        cbI.setAttribute("data-role", "irpf-toggle");
        cbI.addEventListener("change", function () {
          doc.irpfEnabled = cbI.checked;
          renderSheet();
        });
        labelI.appendChild(cbI);
        labelI.appendChild(el("span", "", T.irpfToggle));
        frag.appendChild(labelI);
      }

      if (preset.supportsSplitTax && doc.country === "JP") {
        var badge = el("span", "inv-pill inv-pill--tax", "10% / 8% \u533A\u5206\u5C0F\u8A08");
        frag.appendChild(badge);
      }

      els.taxControls.replaceChildren(frag);
    }

    function renderItemsEditor() {
      if (!els.itemsList) return;
      var preset = E.COUNTRY_PRESETS[doc.country] || E.COUNTRY_PRESETS.US;
      var frag = document.createDocumentFragment();

      for (var i = 0; i < doc.items.length; i++) {
        (function (idx) {
          var item = doc.items[idx];
          var row = el("div", preset.supportsSplitTax ? "inv-item-row" : "inv-item-row inv-item-row--simple");
          row.setAttribute("data-item-idx", String(idx));

          var descInp = el("input", "inv-input");
          descInp.type = "text";
          descInp.value = item.desc;
          descInp.placeholder = T.itemPlaceholder;
          descInp.setAttribute("data-field", "desc");
          descInp.setAttribute("aria-label", T.colItem);
          descInp.addEventListener("input", function () {
            item.desc = descInp.value;
            renderSheet();
          });
          row.appendChild(descInp);

          var qtyInp = el("input", "inv-input tabular");
          qtyInp.type = "number";
          qtyInp.min = "0";
          qtyInp.step = "0.5";
          qtyInp.value = String(item.qtyHundredths / 100);
          qtyInp.setAttribute("data-field", "qty");
          qtyInp.setAttribute("aria-label", T.colQty);
          qtyInp.addEventListener("input", function () {
            item.qtyHundredths = E.parseQtyHundredths(qtyInp.value);
            renderSheet();
          });
          row.appendChild(qtyInp);

          var unitInp = el("input", "inv-input tabular");
          unitInp.type = "number";
          unitInp.min = "0";
          unitInp.step = E.CURRENCIES[doc.currency] && E.CURRENCIES[doc.currency].decimals === 0 ? "100" : "1";
          unitInp.value = E.minorToInputString(item.unitMinor, doc.currency);
          unitInp.setAttribute("data-field", "unit");
          unitInp.setAttribute("aria-label", T.colUnit);
          unitInp.addEventListener("input", function () {
            item.unitMinor = E.parseAmountToMinor(unitInp.value, doc.currency);
            renderSheet();
          });
          row.appendChild(unitInp);

          if (preset.supportsSplitTax) {
            var rateSel = el("select", "inv-select tabular");
            rateSel.setAttribute("data-field", "rate");
            rateSel.setAttribute("aria-label", preset.taxLabel);
            var stdOpt = document.createElement("option");
            stdOpt.value = String(preset.defaultTaxBps);
            stdOpt.textContent = E.formatBpsPercent(preset.defaultTaxBps, preset.decimalComma);
            var redOpt = document.createElement("option");
            redOpt.value = String(preset.reducedTaxBps);
            redOpt.textContent = E.formatBpsPercent(preset.reducedTaxBps, preset.decimalComma);
            var zeroOpt = document.createElement("option");
            zeroOpt.value = "0";
            zeroOpt.textContent = "0%";
            rateSel.appendChild(stdOpt);
            rateSel.appendChild(redOpt);
            rateSel.appendChild(zeroOpt);
            rateSel.value = String(item.taxBps);
            rateSel.addEventListener("change", function () {
              item.taxBps = E.clampInt(rateSel.value, 0, 10000);
              renderSheet();
            });
            row.appendChild(rateSel);
          }

          var rmBtn = el("button", "inv-item-remove", "\u00D7");
          rmBtn.type = "button";
          rmBtn.setAttribute("aria-label", T.removeAria);
          rmBtn.disabled = doc.items.length <= 1;
          rmBtn.addEventListener("click", function () {
            if (doc.items.length <= 1) return;
            doc.items.splice(idx, 1);
            renderItemsEditor();
            renderSheet();
          });
          row.appendChild(rmBtn);

          frag.appendChild(row);
        })(i);
      }

      els.itemsList.replaceChildren(frag);
    }

    function renderSheet() {
      var preset = E.COUNTRY_PRESETS[doc.country] || E.COUNTRY_PRESETS.US;
      var totals = E.computeTotals(doc);
      var comma = preset.decimalComma;

      if (els.sheet) {
        els.sheet.setAttribute("data-template", doc.template);
        els.sheet.setAttribute("data-paper", doc.paper);
      }

      if (els.sIssuerName) els.sIssuerName.textContent = doc.issuerName || "—";
      if (els.sIssuerTax) {
        els.sIssuerTax.textContent = doc.issuerTaxId ? preset.issuerTaxLabel + ": " + doc.issuerTaxId : "";
      }
      if (els.sDocType) els.sDocType.textContent = T.docTypes[doc.docType] || T.docTypes.invoice;
      if (els.sDocNum) els.sDocNum.textContent = doc.docNumber || "INV-2026-001";
      if (els.sSeal) els.sSeal.textContent = T.sealText;
      if (els.sBillToKicker) els.sBillToKicker.textContent = T.billTo;
      if (els.sClientName) els.sClientName.textContent = doc.clientName || "—";
      if (els.sClientTax) {
        els.sClientTax.textContent = doc.clientTaxId ? preset.clientTaxLabel + ": " + doc.clientTaxId : "";
      }
      if (els.sIssueLabel) els.sIssueLabel.textContent = T.issueDate;
      if (els.sIssueVal) els.sIssueVal.textContent = doc.issueDate || "";
      if (els.sDueLabel) els.sDueLabel.textContent = T.dueDate;
      if (els.sDueVal) els.sDueVal.textContent = doc.dueDate || "";

      // Render line items table rows safely
      if (els.sTbody) {
        var tFrag = document.createDocumentFragment();
        for (var i = 0; i < totals.lines.length; i++) {
          var line = totals.lines[i];
          var tr = document.createElement("tr");

          var tdDesc = document.createElement("td");
          tdDesc.appendChild(document.createTextNode(line.desc || "—"));
          if (preset.supportsSplitTax && !totals.isExempt) {
            var tag = el("span", "inv-table__rate-tag", E.formatBpsPercent(line.taxBps, comma));
            tdDesc.appendChild(tag);
          }
          tr.appendChild(tdDesc);

          var tdQty = el("td", "is-num tabular", E.formatQtyHundredths(line.qtyHundredths, comma));
          tr.appendChild(tdQty);

          var tdUnit = el("td", "is-num tabular", E.formatMoney(line.unitMinor, doc.currency, comma));
          tr.appendChild(tdUnit);

          var tdAmt = el("td", "is-num tabular", E.formatMoney(line.lineMinor, doc.currency, comma));
          tr.appendChild(tdAmt);

          tFrag.appendChild(tr);
        }
        els.sTbody.replaceChildren(tFrag);
      }

      // Render totals breakdown safely
      if (els.sTotals) {
        var sumFrag = document.createDocumentFragment();

        function addSumRow(label, val, extraClass, roleAttr) {
          var r = el("div", extraClass ? "inv-totals__row " + extraClass : "inv-totals__row");
          if (roleAttr) r.setAttribute("data-role", roleAttr);
          r.appendChild(el("span", "", label));
          var valEl = el("span", "tabular", val);
          if (roleAttr) valEl.setAttribute("data-role", roleAttr + "-val");
          r.appendChild(valEl);
          sumFrag.appendChild(r);
        }

        addSumRow(T.subtotal, E.formatMoney(totals.subtotalExclTaxMinor, doc.currency, comma), "", "subtotal-row");

        if (totals.discountMinor > 0) {
          addSumRow(
            T.discount + " (" + E.formatBpsPercent(totals.discountBps, comma) + ")",
            "-" + E.formatMoney(totals.discountMinor, doc.currency, comma),
            "",
            "discount-row"
          );
        }

        if (totals.isExempt) {
          addSumRow(T.taxExempt, E.formatMoney(0, doc.currency, comma), "", "tax-row");
        } else if (totals.taxBuckets.length > 0) {
          for (var b = 0; b < totals.taxBuckets.length; b++) {
            var bk = totals.taxBuckets[b];
            var lblTax;
            if (doc.country === "JP") {
              lblTax =
                preset.taxLabel +
                " " +
                E.formatBpsPercent(bk.rateBps, comma) +
                " (" +
                T.jpTarget +
                " " +
                E.formatMoney(bk.baseMinor, doc.currency, comma) +
                ")";
            } else {
              lblTax = preset.taxLabel + " (" + E.formatBpsPercent(bk.rateBps, comma) + ")";
            }
            addSumRow(lblTax, E.formatMoney(bk.taxMinor, doc.currency, comma), "", "tax-bucket-" + b);
          }
        }

        if (totals.irpfMinor > 0) {
          addSumRow(
            T.irpfLabel + " (-" + E.formatBpsPercent(totals.irpfBps, comma) + ")",
            "-" + E.formatMoney(totals.irpfMinor, doc.currency, comma),
            "",
            "irpf-row"
          );
        }

        addSumRow(
          T.totalDue,
          E.formatMoney(totals.grandTotalMinor, doc.currency, comma),
          "inv-totals__row--grand",
          "grand-total"
        );

        els.sTotals.replaceChildren(sumFrag);
      }

      if (els.sLegalNote) {
        if (totals.kleinunternehmerActive) {
          els.sLegalNote.textContent = T.kleinNotice;
          els.sLegalNote.hidden = false;
        } else {
          els.sLegalNote.textContent = "";
          els.sLegalNote.hidden = true;
        }
      }

      if (els.sNotes) {
        els.sNotes.textContent = doc.notes || "";
        els.sNotes.hidden = !doc.notes;
      }

      if (els.sFootText) els.sFootText.textContent = T.sheetFoot;
      if (els.sSigText) els.sSigText.textContent = T.signature;

      // Sync state attributes for clean E2E inspection
      root.setAttribute("data-country-active", doc.country);
      root.setAttribute("data-template-active", doc.template);
      root.setAttribute("data-total-minor", String(totals.grandTotalMinor));
      root.setAttribute("data-tax-minor", String(totals.taxMinor));
      root.setAttribute("data-item-count", String(doc.items.length));
      root.setAttribute("data-ready", "true");
      updatePrintPageStyle();
    }

    // Bind static input handlers
    function bindInput(inputEl, prop) {
      if (!inputEl) return;
      inputEl.addEventListener("input", function () {
        doc[prop] = inputEl.value;
        renderSheet();
      });
    }

    bindInput(els.issuerName, "issuerName");
    bindInput(els.issuerTaxId, "issuerTaxId");
    bindInput(els.clientName, "clientName");
    bindInput(els.clientTaxId, "clientTaxId");
    bindInput(els.docNumber, "docNumber");
    bindInput(els.issueDate, "issueDate");
    bindInput(els.dueDate, "dueDate");
    bindInput(els.notes, "notes");

    if (els.currency) {
      els.currency.addEventListener("change", function () {
        if (E.CURRENCIES[els.currency.value]) {
          doc.currency = els.currency.value;
          renderItemsEditor();
          renderSheet();
        }
      });
    }

    if (els.paper) {
      els.paper.addEventListener("change", function () {
        doc.paper = els.paper.value === "letter" ? "letter" : "a4";
        renderSheet();
      });
    }

    if (els.discountPct) {
      els.discountPct.addEventListener("input", function () {
        var v = parseFloat(els.discountPct.value);
        doc.discountBps = Number.isFinite(v) ? E.clampInt(v * 100, 0, 10000) : 0;
        renderSheet();
      });
    }

    // Country preset switcher
    var countryBtns = root.querySelectorAll("[data-country]");
    for (var i = 0; i < countryBtns.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var nextCode = btn.getAttribute("data-country");
          if (!E.COUNTRY_PRESETS[nextCode]) return;
          var keepTemplate = doc.template;
          var keepDocType = doc.docType;
          doc = E.getSampleDoc(nextCode);
          doc.template = keepTemplate;
          doc.docType = keepDocType;
          syncStaticInputsFromDoc();
          renderTaxControls();
          renderItemsEditor();
          renderSheet();
        });
      })(countryBtns[i]);
    }

    // Doc type switcher
    var docTypeBtns = root.querySelectorAll("[data-doctype]");
    for (var j = 0; j < docTypeBtns.length; j++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var dt = btn.getAttribute("data-doctype");
          if (dt === "invoice" || dt === "estimate" || dt === "receipt") {
            doc.docType = dt;
            syncStaticInputsFromDoc();
            renderSheet();
          }
        });
      })(docTypeBtns[j]);
    }

    // Template switcher
    var tplBtns = root.querySelectorAll("[data-template]");
    for (var k = 0; k < tplBtns.length; k++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var tpl = btn.getAttribute("data-template");
          if (tpl === "classic" || tpl === "oxblood" || tpl === "carbon") {
            doc.template = tpl;
            syncStaticInputsFromDoc();
            renderSheet();
          }
        });
      })(tplBtns[k]);
    }

    if (els.addItemBtn) {
      els.addItemBtn.addEventListener("click", function () {
        var preset = E.COUNTRY_PRESETS[doc.country] || E.COUNTRY_PRESETS.US;
        var defUnit = E.CURRENCIES[doc.currency] && E.CURRENCIES[doc.currency].decimals === 0 ? 50000 : 10000;
        doc.items.push({
          id: "row-" + nextRowId++,
          desc: T.newItemName,
          qtyHundredths: 100,
          unitMinor: defUnit,
          taxBps: preset.defaultTaxBps,
        });
        renderItemsEditor();
        renderSheet();
        showToast(T.toastAdded);
      });
    }

    if (els.printBtn) {
      els.printBtn.addEventListener("click", function () {
        updatePrintPageStyle();
        showToast(T.toastPrint);
        root.setAttribute("data-print-triggered", "true");
        if (typeof window.print === "function") {
          window.print();
        }
      });
    }

    function downloadLocalJson() {
      var payload = JSON.stringify(doc, null, 2);
      var blob = new Blob([payload], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = (doc.docNumber || "invopdf-sample").replace(/[^a-zA-Z0-9_-]/g, "_") + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast(T.toastJson);
    }

    if (els.jsonBtn) {
      els.jsonBtn.addEventListener("click", downloadLocalJson);
    }
    if (els.jsonBtnAlt) {
      els.jsonBtnAlt.addEventListener("click", downloadLocalJson);
    }

    if (els.resetBtn) {
      els.resetBtn.addEventListener("click", function () {
        doc = E.getSampleDoc(defaultCountry);
        syncStaticInputsFromDoc();
        renderTaxControls();
        renderItemsEditor();
        renderSheet();
        showToast(T.toastReset);
      });
    }

    syncStaticInputsFromDoc();
    renderTaxControls();
    renderItemsEditor();
    renderSheet();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
