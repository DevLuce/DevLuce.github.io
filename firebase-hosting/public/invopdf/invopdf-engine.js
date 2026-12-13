/* InvoPDF — Pure Integer Minor-Unit / Basis-Points (bps) 6-Country Tax Invoice Engine
 * 100% browser-local, zero external network calls, zero floating-point currency drift, zero HTML injection.
 */
(function (global) {
  "use strict";

  var CURRENCIES = {
    USD: { code: "USD", symbol: "$", decimals: 2, suffix: false },
    KRW: { code: "KRW", symbol: "\u20A9", decimals: 0, suffix: false },
    JPY: { code: "JPY", symbol: "\u00A5", decimals: 0, suffix: false },
    EUR: { code: "EUR", symbol: "\u20AC", decimals: 2, suffix: true },
    TWD: { code: "TWD", symbol: "NT$", decimals: 0, suffix: false },
    GBP: { code: "GBP", symbol: "\u00A3", decimals: 2, suffix: false },
    CAD: { code: "CAD", symbol: "CA$", decimals: 2, suffix: false },
    AUD: { code: "AUD", symbol: "A$", decimals: 2, suffix: false },
    CHF: { code: "CHF", symbol: "CHF ", decimals: 2, suffix: false },
    SGD: { code: "SGD", symbol: "S$", decimals: 2, suffix: false },
    HKD: { code: "HKD", symbol: "HK$", decimals: 2, suffix: false },
    MXN: { code: "MXN", symbol: "MX$", decimals: 2, suffix: false },
    BRL: { code: "BRL", symbol: "R$", decimals: 2, suffix: false },
    INR: { code: "INR", symbol: "\u20B9", decimals: 2, suffix: false },
    SEK: { code: "SEK", symbol: " kr", decimals: 2, suffix: true },
  };

  var COUNTRY_PRESETS = {
    US: {
      code: "US",
      badge: "US · 8.25%",
      currency: "USD",
      paper: "letter",
      taxMode: "exclusive",
      defaultTaxBps: 825,
      reducedTaxBps: 0,
      supportsSplitTax: false,
      supportsTaxMode: false,
      supportsCustomRate: true,
      supportsKleinunternehmer: false,
      supportsIrpf: false,
      decimalComma: false,
      issuerTaxLabel: "EIN / Tax ID",
      clientTaxLabel: "Client Tax ID",
      taxLabel: "Sales Tax",
    },
    KR: {
      code: "KR",
      badge: "KR · \uBD80\uAC00\uC138 10%",
      currency: "KRW",
      paper: "a4",
      taxMode: "exclusive",
      defaultTaxBps: 1000,
      reducedTaxBps: 0,
      supportsSplitTax: false,
      supportsTaxMode: true,
      supportsCustomRate: false,
      supportsKleinunternehmer: false,
      supportsIrpf: false,
      decimalComma: false,
      issuerTaxLabel: "\uACF5\uAE09\uC790 \uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638",
      clientTaxLabel: "\uACF5\uAE09\uBC1B\uB294\uC790 \uC0AC\uC5C5\uC790\uBC88\uD638",
      taxLabel: "\uBD80\uAC00\uAC00\uCE58\uC138",
    },
    JP: {
      code: "JP",
      badge: "JP · 10%/8%",
      currency: "JPY",
      paper: "a4",
      taxMode: "exclusive",
      defaultTaxBps: 1000,
      reducedTaxBps: 800,
      supportsSplitTax: true,
      supportsTaxMode: false,
      supportsCustomRate: false,
      supportsKleinunternehmer: false,
      supportsIrpf: false,
      decimalComma: false,
      issuerTaxLabel: "\u767B\u9332\u756A\u53F7 (T+13\u6841)",
      clientTaxLabel: "\u53D6\u5F15\u5148\u767B\u9332\u756A\u53F7",
      taxLabel: "\u6D88\u8CBB\u7A0E",
    },
    DE: {
      code: "DE",
      badge: "DE · MwSt / \u00A719",
      currency: "EUR",
      paper: "a4",
      taxMode: "exclusive",
      defaultTaxBps: 1900,
      reducedTaxBps: 700,
      supportsSplitTax: true,
      supportsTaxMode: false,
      supportsCustomRate: false,
      supportsKleinunternehmer: true,
      supportsIrpf: false,
      decimalComma: true,
      issuerTaxLabel: "USt-IdNr. / Steuernr.",
      clientTaxLabel: "Kunden-USt-IdNr.",
      taxLabel: "MwSt.",
    },
    ES: {
      code: "ES",
      badge: "ES · IVA / IRPF",
      currency: "EUR",
      paper: "a4",
      taxMode: "exclusive",
      defaultTaxBps: 2100,
      reducedTaxBps: 1000,
      supportsSplitTax: true,
      supportsTaxMode: false,
      supportsCustomRate: false,
      supportsKleinunternehmer: false,
      supportsIrpf: true,
      irpfBps: 1500,
      decimalComma: true,
      issuerTaxLabel: "NIF / CIF Emisor",
      clientTaxLabel: "NIF / CIF Cliente",
      taxLabel: "IVA",
    },
    TW: {
      code: "TW",
      badge: "TW · 5% \u7D71\u7DE8",
      currency: "TWD",
      paper: "a4",
      taxMode: "exclusive",
      defaultTaxBps: 500,
      reducedTaxBps: 0,
      supportsSplitTax: false,
      supportsTaxMode: true,
      supportsCustomRate: false,
      supportsKleinunternehmer: false,
      supportsIrpf: false,
      decimalComma: false,
      issuerTaxLabel: "\u7D71\u4E00\u7DE8\u865F (8\u78BC)",
      clientTaxLabel: "\u8CB7\u53D7\u4EBA\u7D71\u4E00\u7DE8\u865F",
      taxLabel: "\u71DF\u696D\u7A05",
    },
  };

  var LANG_DEFAULT_COUNTRY = {
    en: "US",
    ko: "KR",
    ja: "JP",
    de: "DE",
    es: "ES",
    "zh-hant": "TW",
  };

  function clampInt(val, min, max) {
    var n = Math.round(Number(val));
    if (!Number.isFinite(n)) return min;
    if (n < min) return min;
    if (n > max) return max;
    return n;
  }

  function parseQtyHundredths(raw) {
    var s = String(raw == null ? "" : raw).replace(",", ".").trim();
    var num = parseFloat(s);
    if (!Number.isFinite(num) || num < 0) return 0;
    return clampInt(num * 100, 0, 10000000);
  }

  function formatQtyHundredths(qtyH, decimalComma) {
    var whole = Math.floor(qtyH / 100);
    var frac = qtyH % 100;
    if (frac === 0) return String(whole);
    var fracStr = frac < 10 ? "0" + frac : String(frac);
    if (fracStr.charAt(1) === "0") fracStr = fracStr.charAt(0);
    return whole + (decimalComma ? "," : ".") + fracStr;
  }

  function parseAmountToMinor(raw, currencyCode) {
    var cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
    var s = String(raw == null ? "" : raw).trim();
    if (!s) return 0;
    // Handle European decimal comma when there is a single comma and no dot, or comma after dot
    if (s.indexOf(",") !== -1 && s.indexOf(".") === -1) {
      var parts = s.split(",");
      if (parts.length === 2 && parts[1].length <= 2 && cur.decimals > 0) {
        s = parts[0] + "." + parts[1];
      } else {
        s = s.replace(/,/g, "");
      }
    } else if (s.indexOf(",") !== -1 && s.indexOf(".") !== -1) {
      if (s.lastIndexOf(",") > s.lastIndexOf(".")) {
        s = s.replace(/\./g, "").replace(",", ".");
      } else {
        s = s.replace(/,/g, "");
      }
    }
    var num = parseFloat(s);
    if (!Number.isFinite(num) || num < 0) return 0;
    var factor = cur.decimals === 2 ? 100 : 1;
    return clampInt(num * factor, 0, 99999999999);
  }

  function minorToInputString(minor, currencyCode) {
    var cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
    var abs = Math.abs(clampInt(minor, -99999999999, 99999999999));
    if (cur.decimals === 0) return String(abs);
    var whole = Math.floor(abs / 100);
    var cents = abs % 100;
    return whole + "." + (cents < 10 ? "0" + cents : String(cents));
  }

  function addGroupSep(intStr, sep) {
    return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }

  function formatMoney(minor, currencyCode, decimalComma) {
    var cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
    var val = Math.round(Number(minor) || 0);
    var neg = val < 0;
    var abs = Math.abs(val);
    var thousandsSep = decimalComma ? "." : ",";
    var decSep = decimalComma ? "," : ".";
    var numStr;
    if (cur.decimals === 0) {
      numStr = addGroupSep(String(abs), thousandsSep);
    } else {
      var whole = Math.floor(abs / 100);
      var cents = abs % 100;
      numStr = addGroupSep(String(whole), thousandsSep) + decSep + (cents < 10 ? "0" + cents : String(cents));
    }
    var formatted = cur.suffix ? numStr + " " + cur.symbol.trim() : cur.symbol + numStr;
    return neg ? "-" + formatted : formatted;
  }

  function formatBpsPercent(bps, decimalComma) {
    var val = clampInt(bps, 0, 10000);
    var whole = Math.floor(val / 100);
    var frac = val % 100;
    if (frac === 0) return whole + "%";
    var fracStr = frac < 10 ? "0" + frac : String(frac);
    if (fracStr.charAt(1) === "0") fracStr = fracStr.charAt(0);
    return whole + (decimalComma ? "," : ".") + fracStr + "%";
  }

  function computeTotals(doc) {
    var preset = COUNTRY_PRESETS[doc.country] || COUNTRY_PRESETS.US;
    var items = Array.isArray(doc.items) ? doc.items : [];
    var discountBps = clampInt(doc.discountBps || 0, 0, 10000);
    var lineResults = [];
    var rawSubtotalMinor = 0;

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var qtyH = clampInt(item.qtyHundredths || 0, 0, 10000000);
      var unitMinor = clampInt(item.unitMinor || 0, 0, 99999999999);
      var lineMinor = Math.round((qtyH * unitMinor) / 100);
      var rateBps = preset.supportsSplitTax
        ? clampInt(item.taxBps != null ? item.taxBps : preset.defaultTaxBps, 0, 10000)
        : clampInt(doc.customTaxBps != null ? doc.customTaxBps : preset.defaultTaxBps, 0, 10000);
      rawSubtotalMinor += lineMinor;
      lineResults.push({
        id: item.id || "row-" + i,
        desc: String(item.desc || ""),
        qtyHundredths: qtyH,
        unitMinor: unitMinor,
        lineMinor: lineMinor,
        taxBps: rateBps,
      });
    }

    var discountMinor = Math.round((rawSubtotalMinor * discountBps) / 10000);
    var netAfterDiscount = rawSubtotalMinor - discountMinor;
    var isExempt =
      doc.taxMode === "exempt" ||
      (preset.supportsKleinunternehmer && Boolean(doc.kleinunternehmer));

    var subtotalExclTaxMinor = netAfterDiscount;
    var taxMinor = 0;
    var taxBuckets = [];

    if (!isExempt && netAfterDiscount > 0) {
      if (preset.supportsTaxMode && doc.taxMode === "inclusive") {
        var incRate = clampInt(doc.customTaxBps != null ? doc.customTaxBps : preset.defaultTaxBps, 0, 10000);
        subtotalExclTaxMinor = Math.round((netAfterDiscount * 10000) / (10000 + incRate));
        taxMinor = netAfterDiscount - subtotalExclTaxMinor;
        taxBuckets.push({
          rateBps: incRate,
          baseMinor: subtotalExclTaxMinor,
          taxMinor: taxMinor,
        });
      } else if (preset.supportsSplitTax) {
        var map = {};
        var rates = [];
        for (var j = 0; j < lineResults.length; j++) {
          var r = lineResults[j].taxBps;
          if (!Object.prototype.hasOwnProperty.call(map, r)) {
            map[r] = 0;
            rates.push(r);
          }
          map[r] += lineResults[j].lineMinor;
        }
        rates.sort(function (a, b) { return b - a; });
        var assignedBase = 0;
        for (var k = 0; k < rates.length; k++) {
          var rk = rates[k];
          var grossBucket = map[rk];
          var bucketBase;
          if (k === rates.length - 1) {
            bucketBase = netAfterDiscount - assignedBase;
          } else {
            bucketBase = rawSubtotalMinor > 0
              ? Math.round((grossBucket * netAfterDiscount) / rawSubtotalMinor)
              : 0;
            assignedBase += bucketBase;
          }
          var bucketTax = Math.round((bucketBase * rk) / 10000);
          taxMinor += bucketTax;
          taxBuckets.push({
            rateBps: rk,
            baseMinor: bucketBase,
            taxMinor: bucketTax,
          });
        }
        subtotalExclTaxMinor = netAfterDiscount;
      } else {
        var singleRate = clampInt(doc.customTaxBps != null ? doc.customTaxBps : preset.defaultTaxBps, 0, 10000);
        taxMinor = Math.round((netAfterDiscount * singleRate) / 10000);
        subtotalExclTaxMinor = netAfterDiscount;
        if (singleRate > 0) {
          taxBuckets.push({
            rateBps: singleRate,
            baseMinor: netAfterDiscount,
            taxMinor: taxMinor,
          });
        }
      }
    }

    var irpfMinor = 0;
    var irpfBps = preset.supportsIrpf && doc.irpfEnabled ? clampInt(doc.irpfBps || preset.irpfBps || 1500, 0, 5000) : 0;
    if (irpfBps > 0 && subtotalExclTaxMinor > 0) {
      irpfMinor = Math.round((subtotalExclTaxMinor * irpfBps) / 10000);
    }

    var grandTotalMinor = subtotalExclTaxMinor + taxMinor - irpfMinor;

    return {
      lines: lineResults,
      rawSubtotalMinor: rawSubtotalMinor,
      discountBps: discountBps,
      discountMinor: discountMinor,
      subtotalExclTaxMinor: subtotalExclTaxMinor,
      taxMinor: taxMinor,
      taxBuckets: taxBuckets,
      irpfBps: irpfBps,
      irpfMinor: irpfMinor,
      grandTotalMinor: grandTotalMinor,
      isExempt: isExempt,
      kleinunternehmerActive: preset.supportsKleinunternehmer && Boolean(doc.kleinunternehmer),
    };
  }

  function getSampleDoc(countryCode) {
    var code = COUNTRY_PRESETS[countryCode] ? countryCode : "US";
    var preset = COUNTRY_PRESETS[code];
    var samples = {
      US: {
        docType: "invoice",
        docNumber: "INV-2026-001",
        issueDate: "2026-12-13",
        dueDate: "2026-12-27",
        issuerName: "Northpress Design Studio",
        issuerTaxId: "84-2910482",
        clientName: "Harbor & Co. Architecture",
        clientTaxId: "47-8821041",
        notes: "Payment due within 14 days via ACH or wire transfer.",
        discountBps: 0,
        items: [
          { id: "i1", desc: "Brand Identity & Print System", qtyHundredths: 100, unitMinor: 240000, taxBps: 825 },
          { id: "i2", desc: "Senior Design Consultation (hrs)", qtyHundredths: 650, unitMinor: 12000, taxBps: 825 },
        ],
      },
      KR: {
        docType: "invoice",
        docNumber: "INV-2026-014",
        issueDate: "2026-12-13",
        dueDate: "2026-12-27",
        issuerName: "\uB178\uC2A4\uD504\uB808\uC2A4 \uC2A4\uD29C\uB514\uC624",
        issuerTaxId: "214-86-01928",
        clientName: "\uD558\uBC84\uAC74\uCD95\uC0AC\uBB34\uC18C",
        clientTaxId: "105-81-44219",
        notes: "\uACC4\uC88C\uC774\uCCB4 \uAE30\uD55C \uB0B4 \uC785\uAE08 \uBD80\uD0C1\uB4DC\uB9BD\uB2C8\uB2E4. \uBCF8 \uBB38\uC11C\uB294 \uAC70\uB798 \uCC38\uACE0\uC6A9 \uCCAD\uAD6C\uC11C\uC785\uB2C8\uB2E4.",
        discountBps: 0,
        items: [
          { id: "i1", desc: "\uBE0C\uB79C\uB4DC UI \uC2DC\uC2A4\uD15C \uC124\uACC4 \uBC0F \uAC00\uC774\uB4DC", qtyHundredths: 100, unitMinor: 1800000, taxBps: 1000 },
          { id: "i2", desc: "\uD604\uC7A5 \uC790\uBB38 \uBC0F \uC218\uC815 \uC9C0\uC6D0 (\uC2DC\uAC04)", qtyHundredths: 500, unitMinor: 120000, taxBps: 1000 },
        ],
      },
      JP: {
        docType: "invoice",
        docNumber: "INV-2026-021",
        issueDate: "2026-12-13",
        dueDate: "2026-12-31",
        issuerName: "\u30CE\u30FC\u30B9\u30D7\u30EC\u30B9\u8A2D\u8A08\u4E8B\u52D9\u6240",
        issuerTaxId: "T1234567890123",
        clientName: "\u6E2F\u5EFA\u7BC9\u30C7\u30B6\u30A4\u30F3\u682A\u5F0F\u4F1A\u793E",
        clientTaxId: "T9876543210987",
        notes: "\u304A\u632F\u8FBC\u624B\u6570\u6599\u306F\u8CB4\u793E\u3054\u8CA0\u62C5\u306B\u3066\u304A\u9858\u3044\u3044\u305F\u3057\u307E\u3059\u3002",
        discountBps: 0,
        items: [
          { id: "i1", desc: "\u30C7\u30B6\u30A4\u30F3\u5236\u4F5C\u30FB\u30EC\u30A4\u30A2\u30A6\u30C8\u4E00\u5F0F", qtyHundredths: 100, unitMinor: 180000, taxBps: 1000 },
          { id: "i2", desc: "\u4F1A\u8B70\u7528\u98F2\u6599\u30FB\u98DF\u6599\u54C1 (\u8EFD\u6E1B\u7A0E\u7387\u5BFE\u8C61)", qtyHundredths: 200, unitMinor: 4500, taxBps: 800 },
        ],
      },
      DE: {
        docType: "invoice",
        docNumber: "RE-2026-042",
        issueDate: "2026-12-13",
        dueDate: "2026-12-27",
        issuerName: "Nordpress Grafikstudio",
        issuerTaxId: "DE294810293",
        clientName: "Hafen Architektur GmbH",
        clientTaxId: "DE198234561",
        notes: "Zahlbar innerhalb von 14 Tagen ohne Abzug.",
        discountBps: 0,
        kleinunternehmer: false,
        items: [
          { id: "i1", desc: "Editorial Design & Layoutsystem", qtyHundredths: 100, unitMinor: 145000, taxBps: 1900 },
          { id: "i2", desc: "Fachpublikation / Drucklizenz (7%)", qtyHundredths: 200, unitMinor: 18000, taxBps: 700 },
        ],
      },
      ES: {
        docType: "invoice",
        docNumber: "FAC-2026-018",
        issueDate: "2026-12-13",
        dueDate: "2026-12-27",
        issuerName: "Estudio Norte Editorial",
        issuerTaxId: "B87412093",
        clientName: "Puerto Arquitectura S.L.",
        clientTaxId: "B91204418",
        notes: "Pago mediante transferencia bancaria en un plazo de 14 d\u00EDas.",
        discountBps: 0,
        irpfEnabled: true,
        items: [
          { id: "i1", desc: "Identidad visual y maquetaci\u00F3n editorial", qtyHundredths: 100, unitMinor: 160000, taxBps: 2100 },
          { id: "i2", desc: "Consultor\u00EDa de dise\u00F1o (horas)", qtyHundredths: 400, unitMinor: 9500, taxBps: 2100 },
        ],
      },
      TW: {
        docType: "invoice",
        docNumber: "INV-2026-009",
        issueDate: "2026-12-13",
        dueDate: "2026-12-27",
        issuerName: "\u5317\u5370\u8A2D\u8A08\u5DE5\u4F5C\u5BA4",
        issuerTaxId: "54829103",
        clientName: "\u6D77\u6E2F\u5EFA\u7BC9\u4E8B\u52D9\u6240",
        clientTaxId: "83910427",
        notes: "\u8ACB\u65BC 14 \u65E5\u5167\u532F\u6B3E\u81F3\u6307\u5B9A\u5E33\u6236\uFF0C\u6B64\u55AE\u64DA\u50C5\u4F9B\u5546\u52D9\u8ACB\u6B3E\u53C3\u8003\u3002",
        discountBps: 0,
        items: [
          { id: "i1", desc: "\u54C1\u724C\u8996\u89BA\u898F\u7BC4\u8207\u5370\u5237\u7248\u9762\u8A2D\u8A08", qtyHundredths: 100, unitMinor: 42000, taxBps: 500 },
          { id: "i2", desc: "\u5C08\u6848\u9867\u554F\u8207\u7248\u9762\u8ABF\u6821 (\u5C0F\u6642)", qtyHundredths: 500, unitMinor: 2400, taxBps: 500 },
        ],
      },
    };
    var base = samples[code];
    return {
      country: code,
      currency: preset.currency,
      paper: preset.paper,
      template: "classic",
      docType: base.docType,
      docNumber: base.docNumber,
      issueDate: base.issueDate,
      dueDate: base.dueDate,
      issuerName: base.issuerName,
      issuerTaxId: base.issuerTaxId,
      clientName: base.clientName,
      clientTaxId: base.clientTaxId,
      notes: base.notes,
      taxMode: preset.taxMode,
      customTaxBps: preset.defaultTaxBps,
      kleinunternehmer: Boolean(base.kleinunternehmer),
      irpfEnabled: Boolean(base.irpfEnabled),
      irpfBps: preset.irpfBps || 1500,
      discountBps: base.discountBps || 0,
      items: base.items.map(function (it) {
        return {
          id: it.id,
          desc: it.desc,
          qtyHundredths: it.qtyHundredths,
          unitMinor: it.unitMinor,
          taxBps: it.taxBps,
        };
      }),
    };
  }

  function validateImportedDoc(rawText) {
    var parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object") throw new Error("Invalid JSON");
    var country = COUNTRY_PRESETS[parsed.country] ? parsed.country : "US";
    var preset = COUNTRY_PRESETS[country];
    var currency = CURRENCIES[parsed.currency] ? parsed.currency : preset.currency;
    var items = Array.isArray(parsed.items) ? parsed.items.slice(0, 30) : [];
    var cleanItems = items.map(function (it, idx) {
      return {
        id: "imp-" + idx,
        desc: String(it && it.desc != null ? it.desc : "").slice(0, 140),
        qtyHundredths: clampInt(it && it.qtyHundredths != null ? it.qtyHundredths : 100, 0, 10000000),
        unitMinor: clampInt(it && it.unitMinor != null ? it.unitMinor : 0, 0, 99999999999),
        taxBps: clampInt(it && it.taxBps != null ? it.taxBps : preset.defaultTaxBps, 0, 10000),
      };
    });
    if (cleanItems.length === 0) {
      cleanItems.push({ id: "imp-0", desc: "Item", qtyHundredths: 100, unitMinor: 0, taxBps: preset.defaultTaxBps });
    }
    return {
      country: country,
      currency: currency,
      paper: parsed.paper === "letter" ? "letter" : "a4",
      template: parsed.template === "oxblood" || parsed.template === "carbon" ? parsed.template : "classic",
      docType: parsed.docType === "estimate" || parsed.docType === "receipt" ? parsed.docType : "invoice",
      docNumber: String(parsed.docNumber || "INV-2026-001").slice(0, 40),
      issueDate: String(parsed.issueDate || "2026-12-13").slice(0, 20),
      dueDate: String(parsed.dueDate || "2026-12-27").slice(0, 20),
      issuerName: String(parsed.issuerName || "").slice(0, 100),
      issuerTaxId: String(parsed.issuerTaxId || "").slice(0, 60),
      clientName: String(parsed.clientName || "").slice(0, 100),
      clientTaxId: String(parsed.clientTaxId || "").slice(0, 60),
      notes: String(parsed.notes || "").slice(0, 400),
      taxMode: parsed.taxMode === "inclusive" || parsed.taxMode === "exempt" ? parsed.taxMode : "exclusive",
      customTaxBps: clampInt(parsed.customTaxBps != null ? parsed.customTaxBps : preset.defaultTaxBps, 0, 10000),
      kleinunternehmer: Boolean(parsed.kleinunternehmer),
      irpfEnabled: Boolean(parsed.irpfEnabled),
      irpfBps: clampInt(parsed.irpfBps != null ? parsed.irpfBps : 1500, 0, 5000),
      discountBps: clampInt(parsed.discountBps || 0, 0, 10000),
      items: cleanItems,
    };
  }

  global.InvoPDFEngine = {
    CURRENCIES: CURRENCIES,
    COUNTRY_PRESETS: COUNTRY_PRESETS,
    LANG_DEFAULT_COUNTRY: LANG_DEFAULT_COUNTRY,
    clampInt: clampInt,
    parseQtyHundredths: parseQtyHundredths,
    formatQtyHundredths: formatQtyHundredths,
    parseAmountToMinor: parseAmountToMinor,
    minorToInputString: minorToInputString,
    formatMoney: formatMoney,
    formatBpsPercent: formatBpsPercent,
    computeTotals: computeTotals,
    getSampleDoc: getSampleDoc,
    validateImportedDoc: validateImportedDoc,
  };
})(window);
