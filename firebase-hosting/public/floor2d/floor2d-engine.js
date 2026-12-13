/* Floor2D — Local 2D Architectural Room Planner & Collision CAD Engine (Zero-XSS, 0B Uploaded)
 * Supports true-scale furniture layout, 5cm magnetic snap, 90-degree hinged door interference,
 * 60cm (24in) minimum walkway alerts, 4-unit conversion (m2 / pyeong / tatami / sq ft),
 * Drafting Vellum & Cyanotype Blueprint themes, and local architectural PNG export.
 */
(function (global) {
  "use strict";

  var WALL_CM = 12;
  var DOOR_CM = 90;
  var SNAP_CM = 5;
  var MIN_WALKWAY_CM = 60;

  var CATALOG = {
    "queen-bed": { w: 150, h: 200, kind: "bed-queen" },
    "single-bed": { w: 100, h: 200, kind: "bed-single" },
    "sofa-3": { w: 210, h: 90, kind: "sofa" },
    "desk-120": { w: 120, h: 60, kind: "desk" },
    wardrobe: { w: 90, h: 60, kind: "wardrobe" },
    "dining-4": { w: 140, h: 80, kind: "dining" },
  };

  var PRESETS = {
    studio6p: {
      roomW: 340,
      roomH: 460,
      doorEdge: "bottom",
      doorOffsetRatio: 0.72,
      items: [
        { type: "queen-bed", x: 15, y: 15, rot: 0 },
        { type: "desk-120", x: 205, y: 15, rot: 0 },
        { type: "wardrobe", x: 245, y: 245, rot: 90 },
      ],
    },
    tatami6: {
      roomW: 270,
      roomH: 360,
      doorEdge: "bottom",
      doorOffsetRatio: 0.7,
      items: [
        { type: "single-bed", x: 10, y: 10, rot: 0 },
        { type: "desk-120", x: 145, y: 10, rot: 0 },
        { type: "wardrobe", x: 175, y: 175, rot: 90 },
      ],
    },
    master: {
      roomW: 380,
      roomH: 450,
      doorEdge: "bottom",
      doorOffsetRatio: 0.72,
      items: [
        { type: "queen-bed", x: 115, y: 10, rot: 0 },
        { type: "desk-120", x: 10, y: 310, rot: 0 },
        { type: "wardrobe", x: 315, y: 235, rot: 90 },
      ],
    },
    studio: {
      roomW: 440,
      roomH: 520,
      doorEdge: "bottom",
      doorOffsetRatio: 0.76,
      items: [
        { type: "queen-bed", x: 20, y: 20, rot: 0 },
        { type: "sofa-3", x: 215, y: 20, rot: 0 },
        { type: "dining-4", x: 20, y: 335, rot: 0 },
        { type: "wardrobe", x: 375, y: 265, rot: 90 },
      ],
    },
  };

  var I18N = {
    en: {
      items: {
        "queen-bed": "Queen Bed",
        "single-bed": "Single Bed",
        "sofa-3": "3-Seat Sofa",
        "desk-120": "Desk 120",
        wardrobe: "Wardrobe",
        "dining-4": "Dining 4P",
      },
      clearOk: "Clear layout · 0 clashes",
      doorClash: "Door clash -{val}",
      walkwayWarn: "Tight walkway {val}",
      bothWarn: "Door clash -{door} · {count} tight",
      themeToBlueprint: "Blueprint Mode",
      themeToVellum: "Vellum Mode",
      noneSelected: "Tap furniture to inspect",
      exportTitle: "FLOOR2D · 2D ARCHITECTURAL PLAN",
      bomTitle: "BILL OF FURNITURE (BOM)",
      exportFoot: "LOCAL BROWSER CAD · 0 BYTES UPLOADED · DEVLUCE-STUDIO.WEB.APP/FLOOR2D",
      toastAdded: "Added {name}",
      toastRotated: "Rotated {name} 90°",
      toastRemoved: "Removed {name}",
      toastExported: "Saved local PNG blueprint (0B uploaded)",
      toastReset: "Reset room layout",
      toastLimit: "Max 12 furniture pieces in browser preview",
    },
    ko: {
      items: {
        "queen-bed": "퀸 침대",
        "single-bed": "싱글 침대",
        "sofa-3": "3인 소파",
        "desk-120": "책상 120",
        wardrobe: "2문 옷장",
        "dining-4": "4인 식탁",
      },
      clearOk: "충돌 없음 · 여유 동선 확보",
      doorClash: "문 간섭! -{val}",
      walkwayWarn: "좁은 통로 {val} (<60cm)",
      bothWarn: "문 간섭 -{door} · 좁은 통로 {count}곳",
      themeToBlueprint: "청사진 모드",
      themeToVellum: "제도지 모드",
      noneSelected: "가구를 선택해 조절하세요",
      exportTitle: "FLOOR2D · 2D 건축 평면도",
      bomTitle: "가구 규격 목록표 (BOM)",
      exportFoot: "로컬 브라우저 제도 · 서버 전송 0B · DEVLUCE-STUDIO.WEB.APP/FLOOR2D",
      toastAdded: "{name} 배치 완료",
      toastRotated: "{name} 90° 회전",
      toastRemoved: "{name} 삭제 완료",
      toastExported: "로컬 청사진 PNG 저장 완료 (서버 전송 0B)",
      toastReset: "방 도면을 초기화했습니다",
      toastLimit: "브라우저 도구에서는 최대 12개까지 배치할 수 있습니다",
    },
    ja: {
      items: {
        "queen-bed": "クイーンベッド",
        "single-bed": "シングルベッド",
        "sofa-3": "3人掛けソファ",
        "desk-120": "デスク120",
        wardrobe: "クローゼット",
        "dining-4": "4人ダイニング",
      },
      clearOk: "干渉なし・60cm動線確保",
      doorClash: "ドア干渉 -{val}",
      walkwayWarn: "狭い通路 {val} (<60cm)",
      bothWarn: "ドア干渉 -{door}・狭い通路 {count}件",
      themeToBlueprint: "青写真モード",
      themeToVellum: "製図紙モード",
      noneSelected: "家具をタップして調整",
      exportTitle: "FLOOR2D・2D建築間取り図",
      bomTitle: "家具寸法一覧表（BOM）",
      exportFoot: "ブラウザ内ローカル生成・送信0B・DEVLUCE-STUDIO.WEB.APP/FLOOR2D",
      toastAdded: "{name}を配置しました",
      toastRotated: "{name}を90°回転",
      toastRemoved: "{name}を削除しました",
      toastExported: "青写真PNGを端末に保存しました（送信0B）",
      toastReset: "間取りを初期状態に戻しました",
      toastLimit: "ブラウザ版は最大12点まで配置できます",
    },
    es: {
      items: {
        "queen-bed": "Cama Queen",
        "single-bed": "Cama Indiv.",
        "sofa-3": "Sofá 3P",
        "desk-120": "Escritorio",
        wardrobe: "Armario",
        "dining-4": "Mesa 4P",
      },
      clearOk: "Sin choques · pasos libres",
      doorClash: "Choque puerta -{val}",
      walkwayWarn: "Paso estrecho {val}",
      bothWarn: "Puerta -{door} · {count} pasos",
      themeToBlueprint: "Modo Cianotipo",
      themeToVellum: "Modo Vegetal",
      noneSelected: "Toca un mueble para ajustar",
      exportTitle: "FLOOR2D · PLANO ARQUITECTÓNICO 2D",
      bomTitle: "LISTA DE MUEBLES (BOM)",
      exportFoot: "CAD LOCAL EN NAVEGADOR · 0 BYTES SUBIDOS · DEVLUCE-STUDIO.WEB.APP/FLOOR2D",
      toastAdded: "Añadido: {name}",
      toastRotated: "Girado 90°: {name}",
      toastRemoved: "Eliminado: {name}",
      toastExported: "Plano PNG guardado en local (0B subidos)",
      toastReset: "Plano restablecido",
      toastLimit: "Máximo 12 muebles en la vista previa web",
    },
    de: {
      items: {
        "queen-bed": "Queen-Bett",
        "single-bed": "Einzelbett",
        "sofa-3": "3er-Sofa",
        "desk-120": "Schreibtisch",
        wardrobe: "Schrank",
        "dining-4": "Esstisch 4P",
      },
      clearOk: "Freie Wege · 0 Kollisionen",
      doorClash: "Tür-Kollision -{val}",
      walkwayWarn: "Enger Gang {val}",
      bothWarn: "Tür -{door} · {count} eng",
      themeToBlueprint: "Blaupause-Modus",
      themeToVellum: "Vellum-Modus",
      noneSelected: "Möbel zum Anpassen wählen",
      exportTitle: "FLOOR2D · 2D-ARCHITEKTUR-GRUNDRISS",
      bomTitle: "MÖBELLISTE (BOM)",
      exportFoot: "LOKALES BROWSER-CAD · 0 BYTES UPLOAD · DEVLUCE-STUDIO.WEB.APP/FLOOR2D",
      toastAdded: "Hinzugefügt: {name}",
      toastRotated: "{name} um 90° gedreht",
      toastRemoved: "Entfernt: {name}",
      toastExported: "Blaupause-PNG lokal gesichert (0B Upload)",
      toastReset: "Grundriss zurückgesetzt",
      toastLimit: "Maximal 12 Möbel in der Browser-Vorschau",
    },
    "zh-hant": {
      items: {
        "queen-bed": "雙人床",
        "single-bed": "單人床",
        "sofa-3": "三人沙發",
        "desk-120": "書桌 120",
        wardrobe: "雙門衣櫃",
        "dining-4": "四人餐桌",
      },
      clearOk: "無碰撞・走道寬度充足",
      doorClash: "開門干涉 -{val}",
      walkwayWarn: "走道偏窄 {val} (<60cm)",
      bothWarn: "開門干涉 -{door}・偏窄走道 {count} 處",
      themeToBlueprint: "藍圖模式",
      themeToVellum: "描圖紙模式",
      noneSelected: "點擊家具調整位置",
      exportTitle: "FLOOR2D・2D 建築平面圖",
      bomTitle: "家具規格清單（BOM）",
      exportFoot: "瀏覽器本機繪製・上傳 0B・DEVLUCE-STUDIO.WEB.APP/FLOOR2D",
      toastAdded: "已放置 {name}",
      toastRotated: "已旋轉 90°：{name}",
      toastRemoved: "已刪除 {name}",
      toastExported: "已於本機儲存藍圖 PNG（上傳 0B）",
      toastReset: "已重設房間平面圖",
      toastLimit: "瀏覽器工具最多可放置 12 件家具",
    },
  };

  function getLangPack(lang) {
    return I18N[lang] || I18N.en;
  }

  function formatDec(num, digits, lang) {
    var s = Number(num).toFixed(digits);
    return lang === "de" ? s.replace(".", ",") : s;
  }

  function formatLength(cm, unit, lang) {
    var rounded = Math.max(0, Math.round(cm));
    if (unit === "sqft") {
      var totalIn = Math.round(rounded / 2.54);
      var ft = Math.floor(totalIn / 12);
      var inch = totalIn % 12;
      if (ft === 0) return inch + '"';
      return ft + "' " + inch + '"';
    }
    return rounded + " cm";
  }

  function formatArea(roomW, roomH, unit, lang) {
    var m2 = (roomW * roomH) / 10000;
    if (unit === "pyeong") {
      return formatDec(m2 / 3.305785, 1, lang) + "평 (" + formatDec(m2, 1, lang) + " m²)";
    }
    if (unit === "tatami") {
      return formatDec(m2 / 1.62, 1, lang) + "畳 (" + formatDec(m2, 1, lang) + " m²)";
    }
    if (unit === "sqft") {
      return Math.round(m2 * 10.76391) + " sq ft";
    }
    return formatDec(m2, 1, lang) + " m²";
  }

  function getItemDims(item) {
    var spec = CATALOG[item.type] || CATALOG["desk-120"];
    var rotated = (item.rot % 180) !== 0;
    return {
      w: rotated ? spec.h : spec.w,
      h: rotated ? spec.w : spec.h,
      kind: spec.kind,
    };
  }

  function clampItem(item, roomW, roomH) {
    var d = getItemDims(item);
    var maxX = Math.max(0, roomW - d.w);
    var maxY = Math.max(0, roomH - d.h);
    item.x = Math.max(0, Math.min(maxX, Math.round(item.x / SNAP_CM) * SNAP_CM));
    item.y = Math.max(0, Math.min(maxY, Math.round(item.y / SNAP_CM) * SNAP_CM));
    // Magnetic wall snap within 10cm
    if (item.x <= 10) item.x = 0;
    else if (maxX - item.x <= 10) item.x = maxX;
    if (item.y <= 10) item.y = 0;
    else if (maxY - item.y <= 10) item.y = maxY;
  }

  function getDoorGeom(state) {
    var rW = state.roomW;
    var rH = state.roomH;
    var w = Math.min(DOOR_CM, Math.min(rW, rH) - 40);
    var ratio = typeof state.doorOffsetRatio === "number" ? state.doorOffsetRatio : 0.72;

    if (state.doorEdge === "top") {
      var hxT = Math.max(20, Math.min(rW - w - 20, Math.round((rW - w) * ratio / SNAP_CM) * SNAP_CM));
      return {
        edge: "top",
        hingeX: hxT,
        hingeY: 0,
        radius: w,
        startAngle: 0,
        endAngle: Math.PI / 2,
        leafX: hxT,
        leafY: w,
        gapStart: { x: hxT, y: 0 },
        gapEnd: { x: hxT + w, y: 0 },
      };
    }
    if (state.doorEdge === "left") {
      var hyL = Math.max(20, Math.min(rH - w - 20, Math.round((rH - w) * ratio / SNAP_CM) * SNAP_CM));
      return {
        edge: "left",
        hingeX: 0,
        hingeY: hyL,
        radius: w,
        startAngle: 0,
        endAngle: Math.PI / 2,
        leafX: w,
        leafY: hyL,
        gapStart: { x: 0, y: hyL },
        gapEnd: { x: 0, y: hyL + w },
      };
    }
    if (state.doorEdge === "right") {
      var hyR = Math.max(20, Math.min(rH - w - 20, Math.round((rH - w) * ratio / SNAP_CM) * SNAP_CM));
      return {
        edge: "right",
        hingeX: rW,
        hingeY: hyR,
        radius: w,
        startAngle: Math.PI / 2,
        endAngle: Math.PI,
        leafX: rW - w,
        leafY: hyR,
        gapStart: { x: rW, y: hyR },
        gapEnd: { x: rW, y: hyR + w },
      };
    }
    // bottom (default: opens inward upward & right, matching iOS screenshots)
    var hxB = Math.max(20, Math.min(rW - w - 20, Math.round((rW - w) * ratio / SNAP_CM) * SNAP_CM));
    return {
      edge: "bottom",
      hingeX: hxB,
      hingeY: rH,
      radius: w,
      startAngle: -Math.PI / 2,
      endAngle: 0,
      leafX: hxB,
      leafY: rH - w,
      gapStart: { x: hxB, y: rH },
      gapEnd: { x: hxB + w, y: rH },
    };
  }

  function getDoorArcBox(door) {
    if (door.edge === "top") {
      return { x: door.hingeX, y: 0, w: door.radius, h: door.radius };
    }
    if (door.edge === "left") {
      return { x: 0, y: door.hingeY, w: door.radius, h: door.radius };
    }
    if (door.edge === "right") {
      return { x: door.hingeX - door.radius, y: door.hingeY, w: door.radius, h: door.radius };
    }
    return { x: door.hingeX, y: door.hingeY - door.radius, w: door.radius, h: door.radius };
  }

  function doorPenetrationCm(item, door) {
    var d = getItemDims(item);
    var box = getDoorArcBox(door);
    // Clamp rectangle to the quarter-circle's bounding quadrant first
    var ix1 = Math.max(item.x, box.x);
    var iy1 = Math.max(item.y, box.y);
    var ix2 = Math.min(item.x + d.w, box.x + box.w);
    var iy2 = Math.min(item.y + d.h, box.y + box.h);
    if (ix2 <= ix1 || iy2 <= iy1) return 0;

    // Closest point in clamped intersection rect to the hinge
    var cx = Math.max(ix1, Math.min(door.hingeX, ix2));
    var cy = Math.max(iy1, Math.min(door.hingeY, iy2));
    var dist = Math.hypot(cx - door.hingeX, cy - door.hingeY);
    if (dist >= door.radius - 1) return 0;
    return Math.max(1, Math.round(door.radius - dist));
  }

  function analyzeLayout(state) {
    var door = getDoorGeom(state);
    var doorClashes = [];
    var walkwayWarnings = [];
    var clashingIds = Object.create(null);

    for (var i = 0; i < state.items.length; i++) {
      var it = state.items[i];
      var pen = doorPenetrationCm(it, door);
      if (pen > 0) {
        doorClashes.push({ id: it.id, depthCm: pen });
        clashingIds[it.id] = true;
      }
    }

    // Check pairwise furniture-to-furniture narrow walkways (< 60cm) & overlaps
    for (var a = 0; a < state.items.length; a++) {
      var ia = state.items[a];
      var da = getItemDims(ia);
      for (var b = a + 1; b < state.items.length; b++) {
        var ib = state.items[b];
        var db = getItemDims(ib);

        var xGap = Math.max(ib.x - (ia.x + da.w), ia.x - (ib.x + db.w));
        var yGap = Math.max(ib.y - (ia.y + da.h), ia.y - (ib.y + db.h));

        if (xGap < 0 && yGap < 0) {
          // Direct overlap
          walkwayWarnings.push({
            kind: "overlap",
            aId: ia.id,
            bId: ib.id,
            gapCm: 0,
            x1: Math.max(ia.x, ib.x) + Math.min(ia.x + da.w, ib.x + db.w) / 2 - Math.max(ia.x, ib.x) / 2,
            y1: Math.max(ia.y, ib.y),
            x2: Math.max(ia.x, ib.x),
            y2: Math.min(ia.y + da.h, ib.y + db.h),
          });
          clashingIds[ia.id] = true;
          clashingIds[ib.id] = true;
        } else if (xGap > 0 && xGap < MIN_WALKWAY_CM && yGap < -20) {
          var midY = (Math.max(ia.y, ib.y) + Math.min(ia.y + da.h, ib.y + db.h)) / 2;
          var leftA = ia.x + da.w <= ib.x;
          walkwayWarnings.push({
            kind: "narrow",
            aId: ia.id,
            bId: ib.id,
            gapCm: Math.round(xGap),
            x1: leftA ? ia.x + da.w : ib.x + db.w,
            y1: midY,
            x2: leftA ? ib.x : ia.x,
            y2: midY,
          });
          clashingIds[ia.id] = true;
          clashingIds[ib.id] = true;
        } else if (yGap > 0 && yGap < MIN_WALKWAY_CM && xGap < -20) {
          var midX = (Math.max(ia.x, ib.x) + Math.min(ia.x + da.w, ib.x + db.w)) / 2;
          var topA = ia.y + da.h <= ib.y;
          walkwayWarnings.push({
            kind: "narrow",
            aId: ia.id,
            bId: ib.id,
            gapCm: Math.round(yGap),
            x1: midX,
            y1: topA ? ia.y + da.h : ib.y + db.h,
            x2: midX,
            y2: topA ? ib.y : ia.y,
          });
          clashingIds[ia.id] = true;
          clashingIds[ib.id] = true;
        }
      }
    }

    // Selected item 4-direction wall clearances (flagging non-flush gaps between 10 and 59cm)
    var clearances = [];
    var sel = null;
    for (var s = 0; s < state.items.length; s++) {
      if (state.items[s].id === state.selectedId) {
        sel = state.items[s];
        break;
      }
    }
    if (sel) {
      var sd = getItemDims(sel);
      var leftGap = sel.x;
      var rightGap = state.roomW - (sel.x + sd.w);
      var topGap = sel.y;
      var bottomGap = state.roomH - (sel.y + sd.h);

      if (leftGap >= 8) {
        clearances.push({
          dir: "left",
          cm: leftGap,
          tight: leftGap < MIN_WALKWAY_CM && leftGap >= 15,
          x1: 0,
          y1: sel.y + sd.h / 2,
          x2: sel.x,
          y2: sel.y + sd.h / 2,
        });
      }
      if (rightGap >= 8) {
        clearances.push({
          dir: "right",
          cm: rightGap,
          tight: rightGap < MIN_WALKWAY_CM && rightGap >= 15,
          x1: sel.x + sd.w,
          y1: sel.y + sd.h / 2,
          x2: state.roomW,
          y2: sel.y + sd.h / 2,
        });
      }
      if (topGap >= 8) {
        clearances.push({
          dir: "top",
          cm: topGap,
          tight: topGap < MIN_WALKWAY_CM && topGap >= 15,
          x1: sel.x + sd.w / 2,
          y1: 0,
          x2: sel.x + sd.w / 2,
          y2: sel.y,
        });
      }
      if (bottomGap >= 8) {
        clearances.push({
          dir: "bottom",
          cm: bottomGap,
          tight: bottomGap < MIN_WALKWAY_CM && bottomGap >= 15,
          x1: sel.x + sd.w / 2,
          y1: sel.y + sd.h,
          x2: sel.x + sd.w / 2,
          y2: state.roomH,
        });
      }
    }

    return {
      door: door,
      doorClashes: doorClashes,
      walkwayWarnings: walkwayWarnings,
      clashingIds: clashingIds,
      clearances: clearances,
      totalClashes: doorClashes.length + walkwayWarnings.length,
    };
  }

  function computeTransform(state, canvasW, canvasH, pad) {
    var p = pad || 76;
    var availW = canvasW - p * 2;
    var availH = canvasH - p * 2;
    var scale = Math.min(availW / state.roomW, availH / state.roomH);
    var drawW = state.roomW * scale;
    var drawH = state.roomH * scale;
    var ox = (canvasW - drawW) / 2;
    var oy = (canvasH - drawH) / 2;
    return { scale: scale, ox: ox, oy: oy, drawW: drawW, drawH: drawH };
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawPill(ctx, cx, cy, text, bg, fg, fontSize) {
    ctx.save();
    ctx.font = "600 " + (fontSize || 12) + "px 'JetBrains Mono', monospace";
    var tw = ctx.measureText(text).width;
    var pw = tw + 14;
    var ph = (fontSize || 12) + 10;
    drawRoundedRect(ctx, cx - pw / 2, cy - ph / 2, pw, ph, 6);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  function drawFurnitureSymbol(ctx, item, tr, palette, isSelected, isClashing, label) {
    var d = getItemDims(item);
    var x = tr.ox + item.x * tr.scale;
    var y = tr.oy + item.y * tr.scale;
    var w = d.w * tr.scale;
    var h = d.h * tr.scale;

    ctx.save();
    // Base fill
    drawRoundedRect(ctx, x, y, w, h, 3);
    if (isClashing) {
      ctx.fillStyle = palette.clashFill;
    } else if (isSelected) {
      ctx.fillStyle = palette.itemSelFill;
    } else {
      ctx.fillStyle = palette.itemFill;
    }
    ctx.fill();

    // Architectural internal vector details (drawn in local unrotated space)
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((item.rot * Math.PI) / 180);
    var spec = CATALOG[item.type] || CATALOG["desk-120"];
    var lw = spec.w * tr.scale;
    var lh = spec.h * tr.scale;
    var lx = -lw / 2;
    var ly = -lh / 2;

    ctx.strokeStyle = isClashing ? palette.clashStroke : palette.itemDetail;
    ctx.lineWidth = 1.25;

    if (spec.kind === "bed-queen" || spec.kind === "bed-single") {
      // Blanket fold line
      ctx.beginPath();
      ctx.moveTo(lx + 4, ly + lh * 0.32);
      ctx.lineTo(lx + lw - 4, ly + lh * 0.32);
      ctx.stroke();
      // Pillows
      var pCount = spec.kind === "bed-queen" ? 2 : 1;
      var pad = 8;
      var pW = (lw - pad * (pCount + 1)) / pCount;
      var pH = Math.max(10, lh * 0.16);
      for (var p = 0; p < pCount; p++) {
        drawRoundedRect(ctx, lx + pad + p * (pW + pad), ly + 8, pW, pH, 3);
        ctx.stroke();
      }
    } else if (spec.kind === "sofa") {
      // Backrest & armrests
      var arm = Math.max(8, lw * 0.08);
      var back = Math.max(10, lh * 0.24);
      ctx.strokeRect(lx + 3, ly + 3, lw - 6, back);
      ctx.strokeRect(lx + 3, ly + back + 3, arm, lh - back - 6);
      ctx.strokeRect(lx + lw - arm - 3, ly + back + 3, arm, lh - back - 6);
      // 3 cushion dividers
      var seatW = lw - arm * 2 - 6;
      for (var c = 1; c < 3; c++) {
        var cx = lx + arm + 3 + (seatW * c) / 3;
        ctx.beginPath();
        ctx.moveTo(cx, ly + back + 3);
        ctx.lineTo(cx, ly + lh - 3);
        ctx.stroke();
      }
    } else if (spec.kind === "desk") {
      // Inner worktop frame + monitor bar
      ctx.strokeRect(lx + 5, ly + 5, lw - 10, lh - 10);
      ctx.beginPath();
      ctx.moveTo(lx + lw * 0.28, ly + 11);
      ctx.lineTo(lx + lw * 0.72, ly + 11);
      ctx.stroke();
    } else if (spec.kind === "wardrobe") {
      // Diagonal architectural wardrobe cross + hanger bar
      ctx.beginPath();
      ctx.moveTo(lx + 4, ly + 4);
      ctx.lineTo(lx + lw - 4, ly + lh - 4);
      ctx.moveTo(lx + lw - 4, ly + 4);
      ctx.lineTo(lx + 4, ly + lh - 4);
      ctx.stroke();
    } else if (spec.kind === "dining") {
      // Table top inset + 4 chairs
      ctx.strokeRect(lx + 6, ly + 6, lw - 12, lh - 12);
      var chW = lw * 0.22;
      var chH = 6;
      ctx.strokeRect(lx + lw * 0.18, ly - chH + 2, chW, chH);
      ctx.strokeRect(lx + lw * 0.6, ly - chH + 2, chW, chH);
      ctx.strokeRect(lx + lw * 0.18, ly + lh - 2, chW, chH);
      ctx.strokeRect(lx + lw * 0.6, ly + lh - 2, chW, chH);
    }
    ctx.restore();

    // Outer border
    drawRoundedRect(ctx, x, y, w, h, 3);
    ctx.strokeStyle = isClashing
      ? palette.clashStroke
      : isSelected
      ? palette.selStroke
      : palette.itemStroke;
    ctx.lineWidth = isSelected || isClashing ? 2.4 : 1.6;
    ctx.stroke();

    // Selection corner handles
    if (isSelected) {
      var hs = 6;
      var corners = [
        [x, y],
        [x + w, y],
        [x, y + h],
        [x + w, y + h],
      ];
      for (var k = 0; k < corners.length; k++) {
        ctx.fillStyle = palette.handleFill;
        ctx.strokeStyle = isClashing ? palette.clashStroke : palette.selStroke;
        ctx.lineWidth = 1.6;
        ctx.fillRect(corners[k][0] - hs / 2, corners[k][1] - hs / 2, hs, hs);
        ctx.strokeRect(corners[k][0] - hs / 2, corners[k][1] - hs / 2, hs, hs);
      }
    }

    // Center label tag
    ctx.font = "600 11px 'Instrument Sans', sans-serif";
    var labelText = label;
    var maxW = Math.max(24, w - 10);
    if (ctx.measureText(labelText).width > maxW && labelText.length > 6) {
      labelText = labelText.slice(0, 6) + "…";
    }
    var tw = ctx.measureText(labelText).width + 10;
    drawRoundedRect(ctx, x + w / 2 - tw / 2, y + h / 2 - 9, tw, 18, 4);
    ctx.fillStyle = palette.labelBg;
    ctx.fill();
    ctx.fillStyle = isClashing ? palette.clashText : palette.labelFg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(labelText, x + w / 2, y + h / 2 + 0.5);

    ctx.restore();
  }

  function getPalette(theme) {
    if (theme === "blueprint") {
      return {
        bg: "#0B1F36",
        roomBg: "#0E2744",
        gridMinor: "rgba(92, 225, 230, 0.07)",
        gridMajor: "rgba(92, 225, 230, 0.16)",
        wall: "#F2F7FC",
        dimLine: "rgba(242, 247, 252, 0.55)",
        dimText: "#C7DFF5",
        itemFill: "rgba(25, 65, 110, 0.72)",
        itemSelFill: "rgba(44, 118, 178, 0.62)",
        itemStroke: "#D9ECFF",
        itemDetail: "rgba(217, 236, 255, 0.58)",
        selStroke: "#5CE1E6",
        handleFill: "#0B1F36",
        labelBg: "rgba(11, 31, 54, 0.84)",
        labelFg: "#F2F7FC",
        clearLine: "#5CE1E6",
        clearPillBg: "#5CE1E6",
        clearPillFg: "#07192C",
        doorFill: "rgba(92, 225, 230, 0.12)",
        doorStroke: "#5CE1E6",
        clashFill: "rgba(227, 74, 60, 0.28)",
        clashStroke: "#FF685A",
        clashText: "#FFD2CD",
        clashPillBg: "#D93E30",
        clashPillFg: "#FFFFFF",
      };
    }
    return {
      bg: "#F4F2EC",
      roomBg: "#FCFBF7",
      gridMinor: "rgba(22, 52, 84, 0.06)",
      gridMajor: "rgba(22, 52, 84, 0.13)",
      wall: "#163454",
      dimLine: "rgba(22, 52, 84, 0.45)",
      dimText: "#3C5570",
      itemFill: "#E8EFF7",
      itemSelFill: "#D4E5F9",
      itemStroke: "#163454",
      itemDetail: "rgba(22, 52, 84, 0.48)",
      selStroke: "#1E5A99",
      handleFill: "#FFFFFF",
      labelBg: "rgba(252, 251, 247, 0.88)",
      labelFg: "#163454",
      clearLine: "#1E5A99",
      clearPillBg: "#1E5A99",
      clearPillFg: "#FFFFFF",
      doorFill: "rgba(22, 52, 84, 0.07)",
      doorStroke: "#1E5A99",
      clashFill: "rgba(201, 55, 40, 0.16)",
      clashStroke: "#C93728",
      clashText: "#A32216",
      clashPillBg: "#C93728",
      clashPillFg: "#FFFFFF",
    };
  }

  function renderPlanToCtx(ctx, state, canvasW, canvasH, pad) {
    var palette = getPalette(state.theme);
    var tr = computeTransform(state, canvasW, canvasH, pad);
    var analysis = analyzeLayout(state);
    var pack = getLangPack(state.lang);

    // 1. Drafting paper background & minor/major grid
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, canvasW, canvasH);

    var gridStepPx = 20 * tr.scale;
    if (gridStepPx >= 6) {
      ctx.beginPath();
      var startX = tr.ox % gridStepPx;
      for (var gx = startX; gx < canvasW; gx += gridStepPx) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, canvasH);
      }
      var startY = tr.oy % gridStepPx;
      for (var gy = startY; gy < canvasH; gy += gridStepPx) {
        ctx.moveTo(0, gy);
        ctx.lineTo(canvasW, gy);
      }
      ctx.strokeStyle = palette.gridMinor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    var majorPx = 100 * tr.scale;
    if (majorPx >= 20) {
      ctx.beginPath();
      var mx0 = tr.ox % majorPx;
      for (var mx = mx0; mx < canvasW; mx += majorPx) {
        ctx.moveTo(mx, 0);
        ctx.lineTo(mx, canvasH);
      }
      var my0 = tr.oy % majorPx;
      for (var my = my0; my < canvasH; my += majorPx) {
        ctx.moveTo(0, my);
        ctx.lineTo(canvasW, my);
      }
      ctx.strokeStyle = palette.gridMajor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 2. Room interior floor
    ctx.fillStyle = palette.roomBg;
    ctx.fillRect(tr.ox, tr.oy, tr.drawW, tr.drawH);

    // Subtle interior 50cm grid
    var roomGridPx = 50 * tr.scale;
    ctx.save();
    ctx.beginPath();
    ctx.rect(tr.ox, tr.oy, tr.drawW, tr.drawH);
    ctx.clip();
    ctx.beginPath();
    for (var rgx = tr.ox + roomGridPx; rgx < tr.ox + tr.drawW; rgx += roomGridPx) {
      ctx.moveTo(rgx, tr.oy);
      ctx.lineTo(rgx, tr.oy + tr.drawH);
    }
    for (var rgy = tr.oy + roomGridPx; rgy < tr.oy + tr.drawH; rgy += roomGridPx) {
      ctx.moveTo(tr.ox, rgy);
      ctx.lineTo(tr.ox + tr.drawW, rgy);
    }
    ctx.strokeStyle = palette.gridMinor;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // 3. Door 90-degree swing arc (with vermilion hatching when clashing!)
    var door = analysis.door;
    var hasDoorClash = analysis.doorClashes.length > 0;
    var hx = tr.ox + door.hingeX * tr.scale;
    var hy = tr.oy + door.hingeY * tr.scale;
    var dr = door.radius * tr.scale;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.arc(hx, hy, dr, door.startAngle, door.endAngle, false);
    ctx.closePath();
    ctx.fillStyle = hasDoorClash ? palette.clashFill : palette.doorFill;
    ctx.fill();

    if (hasDoorClash) {
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = palette.clashStroke;
      ctx.lineWidth = 1.4;
      for (var hd = -dr * 2; hd < dr * 2; hd += 9) {
        ctx.beginPath();
        ctx.moveTo(hx - dr + hd, hy - dr);
        ctx.lineTo(hx + dr + hd, hy + dr);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Dashed swing arc
    ctx.beginPath();
    ctx.setLineDash([5, 4]);
    ctx.arc(hx, hy, dr, door.startAngle, door.endAngle, false);
    ctx.strokeStyle = hasDoorClash ? palette.clashStroke : palette.doorStroke;
    ctx.lineWidth = hasDoorClash ? 2.2 : 1.7;
    ctx.stroke();
    ctx.setLineDash([]);

    // Solid door leaf
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(tr.ox + door.leafX * tr.scale, tr.oy + door.leafY * tr.scale);
    ctx.strokeStyle = hasDoorClash ? palette.clashStroke : palette.wall;
    ctx.lineWidth = 3.2;
    ctx.stroke();
    ctx.restore();

    // 4. Furniture pieces
    for (var i = 0; i < state.items.length; i++) {
      var item = state.items[i];
      var isSel = item.id === state.selectedId;
      var isClash = !!analysis.clashingIds[item.id];
      var lbl = pack.items[item.type] || item.type;
      drawFurnitureSymbol(ctx, item, tr, palette, isSel, isClash, lbl);
    }

    // 5. 12cm architectural double-line walls with door cutout
    var wallPx = Math.max(4, Math.min(8, WALL_CM * tr.scale * 0.55));
    ctx.save();
    ctx.strokeStyle = palette.wall;
    ctx.lineWidth = wallPx;
    ctx.strokeRect(tr.ox, tr.oy, tr.drawW, tr.drawH);

    // Clear wall opening at door
    ctx.strokeStyle = palette.roomBg;
    ctx.lineWidth = wallPx + 2.5;
    ctx.beginPath();
    ctx.moveTo(tr.ox + door.gapStart.x * tr.scale, tr.oy + door.gapStart.y * tr.scale);
    ctx.lineTo(tr.ox + door.gapEnd.x * tr.scale, tr.oy + door.gapEnd.y * tr.scale);
    ctx.stroke();
    ctx.restore();

    // 6. Live wall clearance lines for selected item
    for (var c = 0; c < analysis.clearances.length; c++) {
      var cl = analysis.clearances[c];
      var cx1 = tr.ox + cl.x1 * tr.scale;
      var cy1 = tr.oy + cl.y1 * tr.scale;
      var cx2 = tr.ox + cl.x2 * tr.scale;
      var cy2 = tr.oy + cl.y2 * tr.scale;
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(cx1, cy1);
      ctx.lineTo(cx2, cy2);
      ctx.strokeStyle = cl.tight ? palette.clashStroke : palette.clearLine;
      ctx.lineWidth = cl.tight ? 2 : 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
      var txt = formatLength(cl.cm, state.unit, state.lang);
      drawPill(
        ctx,
        (cx1 + cx2) / 2,
        (cy1 + cy2) / 2,
        txt,
        cl.tight ? palette.clashPillBg : palette.clearPillBg,
        cl.tight ? palette.clashPillFg : palette.clearPillFg,
        11
      );
      ctx.restore();
    }

    // 7. Pairwise narrow walkway warnings (< 60cm)
    for (var w = 0; w < analysis.walkwayWarnings.length; w++) {
      var ww = analysis.walkwayWarnings[w];
      var wx1 = tr.ox + ww.x1 * tr.scale;
      var wy1 = tr.oy + ww.y1 * tr.scale;
      var wx2 = tr.ox + ww.x2 * tr.scale;
      var wy2 = tr.oy + ww.y2 * tr.scale;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(wx1, wy1);
      ctx.lineTo(wx2, wy2);
      ctx.strokeStyle = palette.clashStroke;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      var wLabel = ww.gapCm === 0 ? "0 cm" : formatLength(ww.gapCm, state.unit, state.lang);
      drawPill(ctx, (wx1 + wx2) / 2, (wy1 + wy2) / 2, wLabel, palette.clashPillBg, palette.clashPillFg, 11);
      ctx.restore();
    }

    // 8. Outer architectural room dimension lines (top & right)
    var topY = tr.oy - 26;
    ctx.save();
    ctx.strokeStyle = palette.dimLine;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(tr.ox, topY);
    ctx.lineTo(tr.ox + tr.drawW, topY);
    ctx.moveTo(tr.ox, topY - 5);
    ctx.lineTo(tr.ox, topY + 5);
    ctx.moveTo(tr.ox + tr.drawW, topY - 5);
    ctx.lineTo(tr.ox + tr.drawW, topY + 5);
    ctx.stroke();
    drawPill(
      ctx,
      tr.ox + tr.drawW / 2,
      topY,
      formatLength(state.roomW, state.unit, state.lang),
      palette.bg,
      palette.dimText,
      12
    );

    var rightX = tr.ox + tr.drawW + 30;
    ctx.beginPath();
    ctx.moveTo(rightX, tr.oy);
    ctx.lineTo(rightX, tr.oy + tr.drawH);
    ctx.moveTo(rightX - 5, tr.oy);
    ctx.lineTo(rightX + 5, tr.oy);
    ctx.moveTo(rightX - 5, tr.oy + tr.drawH);
    ctx.lineTo(rightX + 5, tr.oy + tr.drawH);
    ctx.stroke();

    ctx.save();
    ctx.translate(rightX, tr.oy + tr.drawH / 2);
    ctx.rotate(-Math.PI / 2);
    drawPill(ctx, 0, 0, formatLength(state.roomH, state.unit, state.lang), palette.bg, palette.dimText, 12);
    ctx.restore();

    // 9. Top live collision banner on canvas when door clash exists
    if (hasDoorClash) {
      var maxPen = 0;
      for (var dc = 0; dc < analysis.doorClashes.length; dc++) {
        if (analysis.doorClashes[dc].depthCm > maxPen) maxPen = analysis.doorClashes[dc].depthCm;
      }
      var bannerText = pack.doorClash.replace("{val}", formatLength(maxPen, state.unit, state.lang));
      drawPill(ctx, canvasW / 2, 22, "! " + bannerText, palette.clashPillBg, palette.clashPillFg, 12);
    }

    ctx.restore();
    return { tr: tr, analysis: analysis };
  }

  function renderExportSheetCanvas(state) {
    var out = document.createElement("canvas");
    out.width = 1600;
    out.height = 1120;
    var ctx = out.getContext("2d");
    var palette = getPalette(state.theme);
    var pack = getLangPack(state.lang);

    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, out.width, out.height);

    // Outer architectural frame
    ctx.strokeStyle = palette.wall;
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, out.width - 72, out.height - 72);

    // Header band
    ctx.fillStyle = palette.wall;
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText(pack.exportTitle, 64, 84);

    ctx.fillStyle = palette.dimText;
    ctx.font = "600 18px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(
      formatLength(state.roomW, state.unit, state.lang) +
        " × " +
        formatLength(state.roomH, state.unit, state.lang) +
        "  |  " +
        formatArea(state.roomW, state.roomH, state.unit, state.lang),
      out.width - 64,
      84
    );
    ctx.textAlign = "left";

    ctx.strokeStyle = palette.gridMajor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(56, 108);
    ctx.lineTo(out.width - 56, 108);
    ctx.stroke();

    // Left 2D drawing viewport
    var planCanvas = document.createElement("canvas");
    planCanvas.width = 1040;
    planCanvas.height = 880;
    renderPlanToCtx(planCanvas.getContext("2d"), state, planCanvas.width, planCanvas.height, 84);
    ctx.drawImage(planCanvas, 56, 126);

    // Right BOM sidebar
    var sideX = 1124;
    ctx.strokeStyle = palette.gridMajor;
    ctx.beginPath();
    ctx.moveTo(sideX - 18, 126);
    ctx.lineTo(sideX - 18, out.height - 96);
    ctx.stroke();

    ctx.fillStyle = palette.wall;
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.fillText(pack.bomTitle, sideX, 160);

    ctx.font = "500 15px 'Instrument Sans', sans-serif";
    var rowY = 198;
    for (var i = 0; i < state.items.length; i++) {
      var it = state.items[i];
      var d = getItemDims(it);
      var nm = pack.items[it.type] || it.type;
      ctx.fillStyle = palette.wall;
      ctx.fillText(i + 1 + ". " + nm, sideX, rowY);
      ctx.fillStyle = palette.dimText;
      ctx.font = "500 13px 'JetBrains Mono', monospace";
      ctx.fillText(
        formatLength(d.w, state.unit, state.lang) + " × " + formatLength(d.h, state.unit, state.lang),
        sideX + 18,
        rowY + 20
      );
      ctx.font = "500 15px 'Instrument Sans', sans-serif";
      rowY += 54;
      if (rowY > out.height - 150) break;
    }

    // Scale bar & footer
    ctx.strokeStyle = palette.gridMajor;
    ctx.beginPath();
    ctx.moveTo(56, out.height - 84);
    ctx.lineTo(out.width - 56, out.height - 84);
    ctx.stroke();

    ctx.fillStyle = palette.dimText;
    ctx.font = "600 13px 'JetBrains Mono', monospace";
    ctx.fillText(pack.exportFoot, 64, out.height - 54);
    ctx.textAlign = "right";
    ctx.fillText("1:50 CAD · " + (state.theme === "blueprint" ? "BLUEPRINT" : "VELLUM"), out.width - 64, out.height - 54);

    return out;
  }

  function hitTestItem(state, canvasX, canvasY, tr) {
    var rx = (canvasX - tr.ox) / tr.scale;
    var ry = (canvasY - tr.oy) / tr.scale;
    for (var i = state.items.length - 1; i >= 0; i--) {
      var it = state.items[i];
      var d = getItemDims(it);
      if (rx >= it.x && rx <= it.x + d.w && ry >= it.y && ry <= it.y + d.h) {
        return { item: it, offsetX: rx - it.x, offsetY: ry - it.y };
      }
    }
    return null;
  }

  global.Floor2DEngine = {
    CATALOG: CATALOG,
    PRESETS: PRESETS,
    SNAP_CM: SNAP_CM,
    MIN_WALKWAY_CM: MIN_WALKWAY_CM,
    getLangPack: getLangPack,
    formatLength: formatLength,
    formatArea: formatArea,
    getItemDims: getItemDims,
    clampItem: clampItem,
    analyzeLayout: analyzeLayout,
    renderPlanToCtx: renderPlanToCtx,
    renderExportSheetCanvas: renderExportSheetCanvas,
    hitTestItem: hitTestItem,
  };
})(window);
