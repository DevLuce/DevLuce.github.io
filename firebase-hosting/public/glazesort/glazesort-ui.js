/* GlazeSort 30-Second Daily Web Demo UI & 6-Language 9:16 Porcelain Seal PNG Exporter
 * Strictly safe DOM / SVG / Canvas 2D APIs only.
 * Zero server uploads, zero external CDN runtime dependencies.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(root);
  } else {
    root.GlazeSortUI = factory(root);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const THEME_KEY = "glazesort_web_theme_v1";
  const SYMBOLS_KEY = "glazesort_web_symbols_v1";
  const LARGE_KEY = "glazesort_web_large_v1";

  const LOCALE_COPY = {
    en: {
      courseLabel: "Morning Daily #1 · Warmup (5 Glazes)",
      movesLabel: "Moves",
      doneLabel: "Sorted",
      fairBadge: "100% Solvable ✓",
      symbolsOn: "Symbols ON",
      symbolsOff: "Symbols OFF",
      largeOn: "Large Print ON",
      largeOff: "Large Print",
      undoBtn: "Undo",
      restartBtn: "Restart",
      copyLinkBtn: "Share Today's Seed",
      copiedToast: "Copied today's same-seed link!",
      tapHintIdle: "Tap any frosted cylinder to lift its top ceramic beads.",
      tapHintSelect: "Tap a brass-glowing cylinder to place the lifted beads.",
      deadEndMsg: "Dead end — rewind {n} move(s) to the last safe branch.",
      rewindBtn: "Rewind to Safety",
      clearTitle: "Today's Warmup Cleared!",
      clearSub: "Sorted all 5 kiln-glazed ceramic colors in {moves} moves with zero hints.",
      downloadSealBtn: "Save 9:16 Porcelain Seal PNG",
      playAgainBtn: "Play Again",
      bridgeCta: "Ready for Focus (7 colors), Master (9 colors), 100+ fair stages, Safe Branch Rewind & Deep Mist Dark mode offline? Continue in GlazeSort on iOS & Android.",
      cylinderAria: "Cylinder {idx}: {state}",
      cylinderEmpty: "empty",
      cylinderDone: "completed",
      cylinderCount: "{n} beads",
      glazeNames: ["Celadon Leaf", "Indigo Wave", "Cinnabar Blossom", "Ochre Sun", "Plum Crescent"],
      seal: {
        kicker: "MORNING KILN SEAL",
        dateStamp: "No. {date}",
        title: "Morning Warmup · 5 Glazes",
        movesText: "{count} moves",
        crownText: "No Hint · No Extra Dish",
        courseTag: "Daily Course 1/3 · Same App Seed",
        inviteLine: "Play today's exact 30-second board online",
        verifiedLine: "100% Solvable · Dual-Coded Glaze Beads",
        footerDomain: "devluce-studio.web.app/glazesort",
      },
    },
    ko: {
      courseLabel: "아침 데일리 1코스 · 온열 (5색)",
      movesLabel: "이동",
      doneLabel: "완성",
      fairBadge: "100% 해답 보장 ✓",
      symbolsOn: "양각 문양 ON",
      symbolsOff: "양각 문양 OFF",
      largeOn: "큰 글씨 ON",
      largeOff: "큰 글씨",
      undoBtn: "되돌리기",
      restartBtn: "다시하기",
      copyLinkBtn: "오늘 보드 공유",
      copiedToast: "오늘의 동일 시드 링크를 복사했습니다!",
      tapHintIdle: "도자기 구슬이 담긴 실린더를 탭해 맨 위 구슬을 들어 올리세요.",
      tapHintSelect: "브라스 테두리가 빛나는 실린더를 탭해 구슬을 내려놓으세요.",
      deadEndMsg: "막혔습니다 — {n}수 전 안전한 분기로 즉시 복귀할 수 있습니다.",
      rewindBtn: "안전 분기 복귀",
      clearTitle: "오늘의 온열 1코스 클리어!",
      clearSub: "노힌트·무접시로 {moves}수 만에 도자기 유약 5색을 깔끔하게 정렬했습니다.",
      downloadSealBtn: "9:16 도자기 인장 PNG 저장",
      playAgainBtn: "다시 풀기",
      bridgeCta: "집중(7색)·명품(9색) 데일리 코스, 정규 100스테이지, 막힘 시 안전 분기 복귀와 야간 다크 모드까지 GlazeSort 앱에서 오프라인으로 즐겨보세요.",
      cylinderAria: "{idx}번 실린더: {state}",
      cylinderEmpty: "비어 있음",
      cylinderDone: "완성됨",
      cylinderCount: "구슬 {n}개",
      glazeNames: ["교토 청자 나뭇잎", "인디고 물결", "주홍 매화", "황토 태양", "자수정 초승달"],
      seal: {
        kicker: "아침 가마 도자기 인장",
        dateStamp: "{date} 기록",
        title: "아침 온열 1코스 · 5색",
        movesText: "{count}수 완주",
        crownText: "노힌트 · 무접시 공정 완주",
        courseTag: "데일리 1/3 · 앱 동일 시드",
        inviteLine: "오늘의 같은 보드로 30초 웹 체험하기",
        verifiedLine: "100% 해답 보장 · 양각 문양 도자기 구슬",
        footerDomain: "devluce-studio.web.app/glazesort",
      },
    },
    ja: {
      courseLabel: "朝のデイリー1問目・ウォームアップ（5色）",
      movesLabel: "手数",
      doneLabel: "完成",
      fairBadge: "100% 解ける検証済 ✓",
      symbolsOn: "浮き彫り模様 ON",
      symbolsOff: "浮き彫り模様 OFF",
      largeOn: "大きな文字 ON",
      largeOff: "大きな文字",
      undoBtn: "戻す",
      restartBtn: "やり直す",
      copyLinkBtn: "同じ盤面を共有",
      copiedToast: "今日の同一シードリンクをコピーしました！",
      tapHintIdle: "すりガラス円筒をタップして一番上の陶器ビーズを持ち上げます。",
      tapHintSelect: "真鍮の枠が光る円筒をタップしてビーズを移動します。",
      deadEndMsg: "手詰まりです — {n}手前の安全な分岐点へ戻せます。",
      rewindBtn: "安全分岐へ戻す",
      clearTitle: "今日のウォームアップ達成！",
      clearSub: "ノーヒント・{moves}手で5色の釉薬ビーズを美しく仕分けました。",
      downloadSealBtn: "9:16 陶器スタンプPNG保存",
      playAgainBtn: "もう一度遊ぶ",
      bridgeCta: "集中（7色）・名品（9色）の3問デイリー、厳選100ステージ、安全分岐リワインドとディープミストダークモードをGlazeSortアプリでオフラインで。",
      cylinderAria: "円筒 {idx}: {state}",
      cylinderEmpty: "空",
      cylinderDone: "完成",
      cylinderCount: "ビーズ {n}個",
      glazeNames: ["京都青磁 葉", "藍 波", "朱漆 梅", "黄土金 太陽", "紫水晶 三日月"],
      seal: {
        kicker: "朝窯 陶器スタンプ",
        dateStamp: "{date} 記録",
        title: "朝のウォームアップ・5色",
        movesText: "{count}手クリア",
        crownText: "ノーヒント・小皿なし達成",
        courseTag: "デイリー 1/3・アプリ同一シード",
        inviteLine: "今日の同じ盤面を30秒Web体験",
        verifiedLine: "100%解ける検証済み・浮き彫り模様ビーズ",
        footerDomain: "devluce-studio.web.app/glazesort",
      },
    },
    es: {
      courseLabel: "Reto Matutino #1 · Calentamiento (5 Tonos)",
      movesLabel: "Mov.",
      doneLabel: "Listos",
      fairBadge: "100 % Resoluble ✓",
      symbolsOn: "Símbolos ON",
      symbolsOff: "Símbolos OFF",
      largeOn: "Letra Grande ON",
      largeOff: "Letra Grande",
      undoBtn: "Deshacer",
      restartBtn: "Reiniciar",
      copyLinkBtn: "Compartir Semilla",
      copiedToast: "¡Enlace de la misma semilla de hoy copiado!",
      tapHintIdle: "Toca un cilindro para levantar sus cuentas superiores de cerámica.",
      tapHintSelect: "Toca un cilindro con brillo de latón para colocar las cuentas.",
      deadEndMsg: "Sin salida — retrocede {n} movimiento(s) al último punto seguro.",
      rewindBtn: "Volver a Punto Seguro",
      clearTitle: "¡Calentamiento de Hoy Superado!",
      clearSub: "Ordenaste los 5 esmaltes cerámicos en {moves} movimientos sin pistas.",
      downloadSealBtn: "Guardar Sello 9:16 PNG",
      playAgainBtn: "Jugar Otra Vez",
      bridgeCta: "¿Listo para Enfoque (7 tonos), Maestro (9 tonos), más de 100 niveles justos, Retroceso Seguro y modo oscuro Deep Mist sin conexión? Continúa en GlazeSort para iOS y Android.",
      cylinderAria: "Cilindro {idx}: {state}",
      cylinderEmpty: "vacío",
      cylinderDone: "completado",
      cylinderCount: "{n} cuentas",
      glazeNames: ["Celadón Hoja", "Índigo Ola", "Cinabrio Flor", "Ocre Sol", "Ciruela Luna"],
      seal: {
        kicker: "SELLO CERÁMICO MATUTINO",
        dateStamp: "N.º {date}",
        title: "Calentamiento · 5 Tonos",
        movesText: "{count} mov.",
        crownText: "Sin Pista · Sin Plato Extra",
        courseTag: "Circuito 1/3 · Misma Semilla",
        inviteLine: "Juega hoy el mismo tablero en 30 s",
        verifiedLine: "100 % Resoluble · Cuentas con Símbolos",
        footerDomain: "devluce-studio.web.app/glazesort",
      },
    },
    de: {
      courseLabel: "Morgen-Kurs #1 · Aufwärmen (5 Farben)",
      movesLabel: "Züge",
      doneLabel: "Fertig",
      fairBadge: "100 % Lösbar ✓",
      symbolsOn: "Symbole AN",
      symbolsOff: "Symbole AUS",
      largeOn: "Großschrift AN",
      largeOff: "Großschrift",
      undoBtn: "Rückgängig",
      restartBtn: "Neustart",
      copyLinkBtn: "Tages-Link teilen",
      copiedToast: "Link für das heutige Brett wurde kopiert!",
      tapHintIdle: "Tippe auf einen Glaszylinder, um die obersten Keramik-Perlen anzuheben.",
      tapHintSelect: "Tippe auf einen messingfarben leuchtenden Zylinder zum Ablegen.",
      deadEndMsg: "Sackgasse — springe {n} Züge zurück zum letzten lösbaren Punkt.",
      rewindBtn: "Sicherer Rücksprung",
      clearTitle: "Heutiges Aufwärmen gelöst!",
      clearSub: "Alle 5 Keramikglasuren in {moves} Zügen ganz ohne Tipp sortiert.",
      downloadSealBtn: "9:16-Porzellanstempel PNG",
      playAgainBtn: "Nochmal spielen",
      bridgeCta: "Bereit für Fokus (7 Farben), Meister (9 Farben), 100+ faire Level, Sicheren Rücksprung & Deep-Mist-Dunkelmodus offline? Spiele GlazeSort auf iOS & Android.",
      cylinderAria: "Zylinder {idx}: {state}",
      cylinderEmpty: "leer",
      cylinderDone: "fertig",
      cylinderCount: "{n} Perlen",
      glazeNames: ["Seladon Blatt", "Indigo Welle", "Zinnober Blüte", "Ocker Sonne", "Pflaume Sichel"],
      seal: {
        kicker: "MORGEN-BRENNOFEN STEMPEL",
        dateStamp: "Nr. {date}",
        title: "Morgen-Aufwärmen · 5 Farben",
        movesText: "{count} Züge",
        crownText: "Ohne Tipp · Ohne Extraschale",
        courseTag: "Kurs 1/3 · Identisches Tagesbrett",
        inviteLine: "Spiele heute dasselbe 30-Sek.-Brett online",
        verifiedLine: "100 % Lösbar · Relief-Symbole auf Keramik",
        footerDomain: "devluce-studio.web.app/glazesort",
      },
    },
    "zh-hant": {
      courseLabel: "晨間每日第 1 關・暖身（5 色）",
      movesLabel: "步數",
      doneLabel: "完成",
      fairBadge: "100% 必有解 ✓",
      symbolsOn: "浮雕紋樣 開",
      symbolsOff: "浮雕紋樣 關",
      largeOn: "特大字體 開",
      largeOff: "特大字體",
      undoBtn: "復原",
      restartBtn: "重來",
      copyLinkBtn: "分享今日盤面",
      copiedToast: "已複製今日同種子盤面連結！",
      tapHintIdle: "輕點霧面玻璃瓶，即可提起最上方的陶瓷珠。",
      tapHintSelect: "輕點亮起黃銅微光的玻璃瓶，放入提起的陶瓷珠。",
      deadEndMsg: "目前無解 — 可一鍵回溯 {n} 步至最後安全節點。",
      rewindBtn: "回溯安全節點",
      clearTitle: "今日暖身關完成！",
      clearSub: "全程無提示，以 {moves} 步優雅完成 5 種窯燒釉色分類。",
      downloadSealBtn: "儲存 9:16 青瓷印章 PNG",
      playAgainBtn: "再玩一次",
      bridgeCta: "想離線暢玩專注（7 色）、名品（9 色）每日課程、100+ 公平關卡、安全分歧回溯與深霧暗色模式？在 iOS 與 Android 開啟 GlazeSort。",
      cylinderAria: "第 {idx} 號玻璃瓶：{state}",
      cylinderEmpty: "空的",
      cylinderDone: "已完成",
      cylinderCount: "{n} 顆陶瓷珠",
      glazeNames: ["青瓷樹葉", "靛藍波浪", "朱漆梅花", "黃土太陽", "紫水晶新月"],
      seal: {
        kicker: "晨窯青瓷印章",
        dateStamp: "{date} 紀錄",
        title: "晨間暖身第 1 關・5 色",
        movesText: "{count} 步完走",
        crownText: "無提示 · 無臨時瓷盤完走",
        courseTag: "每日課程 1/3 · 同步每日盤面",
        inviteLine: "線上體驗今日同款 30 秒盤面",
        verifiedLine: "100% 必有解 · 浮雕紋樣陶瓷珠",
        footerDomain: "devluce-studio.web.app/glazesort",
      },
    },
  };

  function getLocaleCopy(langKey) {
    return LOCALE_COPY[langKey] || LOCALE_COPY.en;
  }

  function formatTemplate(tpl, vars) {
    let out = String(tpl);
    for (const k in vars) {
      if (Object.prototype.hasOwnProperty.call(vars, k)) {
        out = out.split("{" + k + "}").join(String(vars[k]));
      }
    }
    return out;
  }

  /**
   * Builds 100% dynamically localized text lines for the 1080x1920 9:16 Porcelain Seal PNG.
   * Exposed for both Canvas rendering and Node i18n verification.
   */
  function getSealCardText(langKey, dateKey, moves) {
    const loc = getLocaleCopy(langKey);
    const s = loc.seal;
    const formattedDate = String(dateKey).replace(/-/g, ".");
    return {
      kicker: s.kicker,
      brand: "GlazeSort",
      dateStamp: formatTemplate(s.dateStamp, { date: formattedDate }),
      title: s.title,
      movesText: formatTemplate(s.movesText, { count: moves }),
      crownText: s.crownText,
      courseTag: s.courseTag,
      inviteLine: s.inviteLine,
      verifiedLine: s.verifiedLine,
      footerDomain: s.footerDomain,
    };
  }

  /* ---- Safe SVG Emblem Builder (mirrors src/components/puzzle/EmblemGlyph.tsx) ---- */

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) {
        el.setAttribute(k, String(attrs[k]));
      }
    }
    return el;
  }

  function createEmblemSvg(emblem, color) {
    const svg = svgEl("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
      class: "bead__emblem",
    });

    if (emblem === "leaf") {
      svg.appendChild(
        svgEl("path", {
          d: "M19 4C11.5 4.2 6.5 8.4 5.5 15.5C5.3 17 5.8 18.2 7 18.8C13.6 19 18.8 14 19 4Z",
          fill: color,
        })
      );
      svg.appendChild(
        svgEl("path", {
          d: "M6.2 18.2L14.5 9.5",
          stroke: "rgba(0,0,0,0.22)",
          "stroke-width": "1.8",
          "stroke-linecap": "round",
        })
      );
    } else if (emblem === "wave") {
      svg.appendChild(
        svgEl("path", {
          d: "M3 9.5C5.2 6.8 7.8 6.8 10 9.5C12.2 12.2 14.8 12.2 17 9.5C18.4 7.8 19.8 7.3 21 7.8",
          stroke: color,
          "stroke-width": "2.7",
          "stroke-linecap": "round",
        })
      );
      svg.appendChild(
        svgEl("path", {
          d: "M3 15.5C5.2 12.8 7.8 12.8 10 15.5C12.2 18.2 14.8 18.2 17 15.5C18.4 13.8 19.8 13.3 21 13.8",
          stroke: color,
          "stroke-width": "2.7",
          "stroke-linecap": "round",
        })
      );
    } else if (emblem === "blossom") {
      const petals = [
        [12, 6.8],
        [17, 10.4],
        [15.1, 16.2],
        [8.9, 16.2],
        [7, 10.4],
      ];
      for (let i = 0; i < petals.length; i += 1) {
        svg.appendChild(svgEl("circle", { cx: petals[i][0], cy: petals[i][1], r: "3.2", fill: color }));
      }
      svg.appendChild(svgEl("circle", { cx: "12", cy: "12", r: "2.1", fill: "rgba(0,0,0,0.25)" }));
    } else if (emblem === "sun") {
      svg.appendChild(svgEl("circle", { cx: "12", cy: "12", r: "4.4", fill: color }));
      const rays = [
        [12, 2.8, 12, 5.6],
        [12, 18.4, 12, 21.2],
        [2.8, 12, 5.6, 12],
        [18.4, 12, 21.2, 12],
        [5.5, 5.5, 7.5, 7.5],
        [16.5, 16.5, 18.5, 18.5],
        [18.5, 5.5, 16.5, 7.5],
        [7.5, 16.5, 5.5, 18.5],
      ];
      for (let i = 0; i < rays.length; i += 1) {
        svg.appendChild(
          svgEl("line", {
            x1: rays[i][0],
            y1: rays[i][1],
            x2: rays[i][2],
            y2: rays[i][3],
            stroke: color,
            "stroke-width": "2.3",
            "stroke-linecap": "round",
          })
        );
      }
    } else if (emblem === "crescent") {
      svg.appendChild(
        svgEl("path", {
          d: "M15.8 4.4A7.8 7.8 0 1 0 19.6 16.4A6.1 6.1 0 1 1 15.8 4.4Z",
          fill: color,
        })
      );
    } else if (emblem === "diamond") {
      svg.appendChild(svgEl("polygon", { points: "12,3.2 20.4,12 12,20.8 3.6,12", fill: color }));
      svg.appendChild(svgEl("polygon", { points: "12,8.4 15.6,12 12,15.6 8.4,12", fill: "rgba(0,0,0,0.22)" }));
    } else if (emblem === "heart") {
      svg.appendChild(
        svgEl("path", {
          d: "M12 20.2L4.9 13.4C2.9 11.4 2.9 8.1 5 6.2C6.9 4.5 9.8 4.8 11.4 6.7L12 7.4L12.6 6.7C14.2 4.8 17.1 4.5 19 6.2C21.1 8.1 21.1 11.4 19.1 13.4L12 20.2Z",
          fill: color,
        })
      );
    } else if (emblem === "triangle") {
      svg.appendChild(svgEl("polygon", { points: "12,3.8 20.5,18.8 3.5,18.8", fill: color }));
    } else if (emblem === "droplet") {
      svg.appendChild(
        svgEl("path", {
          d: "M12 3.2C12 3.2 5.6 10.6 5.6 14.8C5.6 18.3 8.5 21 12 21C15.5 21 18.4 18.3 18.4 14.8C18.4 10.6 12 3.2 12 3.2Z",
          fill: color,
        })
      );
    } else {
      svg.appendChild(
        svgEl("polygon", { points: "12,3.4 19.6,7.7 19.6,16.3 12,20.6 4.4,16.3 4.4,7.7", fill: color })
      );
    }

    return svg;
  }

  /* ---- 1080x1920 9:16 Porcelain Seal PNG Canvas Renderer ---- */

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawCanvasEmblem(ctx, emblem, cx, cy, size, color) {
    ctx.save();
    ctx.translate(cx - size / 2, cy - size / 2);
    const scale = size / 24;
    ctx.scale(scale, scale);

    if (emblem === "leaf") {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(19, 4);
      ctx.bezierCurveTo(11.5, 4.2, 6.5, 8.4, 5.5, 15.5);
      ctx.bezierCurveTo(5.3, 17, 5.8, 18.2, 7, 18.8);
      ctx.bezierCurveTo(13.6, 19, 18.8, 14, 19, 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.22)";
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(6.2, 18.2);
      ctx.lineTo(14.5, 9.5);
      ctx.stroke();
    } else if (emblem === "wave") {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.7;
      ctx.lineCap = "round";
      for (let row = 0; row < 2; row += 1) {
        const y = row === 0 ? 9.5 : 15.5;
        ctx.beginPath();
        ctx.moveTo(3, y);
        ctx.bezierCurveTo(5.2, y - 2.7, 7.8, y - 2.7, 10, y);
        ctx.bezierCurveTo(12.2, y + 2.7, 14.8, y + 2.7, 17, y);
        ctx.bezierCurveTo(18.4, y - 1.7, 19.8, y - 2.2, 21, y - 1.7);
        ctx.stroke();
      }
    } else if (emblem === "blossom") {
      const petals = [
        [12, 6.8],
        [17, 10.4],
        [15.1, 16.2],
        [8.9, 16.2],
        [7, 10.4],
      ];
      ctx.fillStyle = color;
      for (let i = 0; i < petals.length; i += 1) {
        ctx.beginPath();
        ctx.arc(petals[i][0], petals[i][1], 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.beginPath();
      ctx.arc(12, 12, 2.1, 0, Math.PI * 2);
      ctx.fill();
    } else if (emblem === "sun") {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(12, 12, 4.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.3;
      ctx.lineCap = "round";
      const rays = [
        [12, 2.8, 12, 5.6],
        [12, 18.4, 12, 21.2],
        [2.8, 12, 5.6, 12],
        [18.4, 12, 21.2, 12],
        [5.5, 5.5, 7.5, 7.5],
        [16.5, 16.5, 18.5, 18.5],
        [18.5, 5.5, 16.5, 7.5],
        [7.5, 16.5, 5.5, 18.5],
      ];
      for (let i = 0; i < rays.length; i += 1) {
        ctx.beginPath();
        ctx.moveTo(rays[i][0], rays[i][1]);
        ctx.lineTo(rays[i][2], rays[i][3]);
        ctx.stroke();
      }
    } else if (emblem === "crescent") {
      ctx.fillStyle = color;
      if (typeof Path2D !== "undefined") {
        ctx.fill(new Path2D("M15.8 4.4A7.8 7.8 0 1 0 19.6 16.4A6.1 6.1 0 1 1 15.8 4.4Z"));
      } else {
        ctx.beginPath();
        ctx.arc(11.6, 12, 7.6, 0.35 * Math.PI, 1.65 * Math.PI, false);
        ctx.arc(14.8, 10.6, 6.0, 1.48 * Math.PI, 0.52 * Math.PI, true);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function renderSealPngDataUrl(langKey, dateKey, moves, engine) {
    const W = 1080;
    const H = 1920;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const copy = getSealCardText(langKey, dateKey, moves);

    const fontUi =
      langKey === "ko"
        ? '"Atkinson Hyperlegible", "Pretendard Variable", "Apple SD Gothic Neo", sans-serif'
        : langKey === "ja"
        ? '"Atkinson Hyperlegible", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif'
        : langKey === "zh-hant"
        ? '"Atkinson Hyperlegible", "PingFang TC", "Microsoft JhengHei", sans-serif'
        : '"Atkinson Hyperlegible", -apple-system, BlinkMacSystemFont, sans-serif';
    const fontDisplay = '"Fraunces", Georgia, ' + fontUi;

    // 1. 100% Opaque Ceramic Alabaster Canvas (4 square corners opaque)
    ctx.fillStyle = "#F2EFE9";
    ctx.fillRect(0, 0, W, H);

    // Subtle studio top warmth wash
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, "#F6F3EC");
    bgGrad.addColorStop(1, "#ECE6DA");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Inner Card inside exact 162px top/bottom SNS safe margin (8.4% > 8.1%)
    const padX = 72;
    const padY = 162;
    const cardW = W - padX * 2;
    const cardH = H - padY * 2;

    ctx.save();
    ctx.shadowColor = "rgba(30, 36, 40, 0.10)";
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 18;
    drawRoundedRect(ctx, padX, padY, cardW, cardH, 48);
    ctx.fillStyle = "#FAF8F3";
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, padX, padY, cardW, cardH, 48);
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = "#B58428";
    ctx.stroke();

    // Inner delicate brass hairline
    drawRoundedRect(ctx, padX + 20, padY + 20, cardW - 40, cardH - 40, 34);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(181, 132, 40, 0.34)";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // 3. Top Kicker Pill
    ctx.font = "700 32px " + fontUi;
    const kickerWidth = Math.min(cardW - 140, Math.max(360, ctx.measureText(copy.kicker).width + 88));
    drawRoundedRect(ctx, W / 2 - kickerWidth / 2, padY + 86, kickerWidth, 66, 33);
    ctx.fillStyle = "rgba(31, 110, 92, 0.12)";
    ctx.fill();
    ctx.fillStyle = "#1F6E5C";
    ctx.fillText(copy.kicker, W / 2, padY + 120, cardW - 180);

    // Brand wordmark
    ctx.font = "700 84px " + fontDisplay;
    ctx.fillStyle = "#1E2428";
    ctx.fillText(copy.brand, W / 2, padY + 234);

    // Date stamp
    ctx.font = "400 38px " + fontUi;
    ctx.fillStyle = "#4E585E";
    ctx.fillText(copy.dateStamp, W / 2, padY + 312);

    // 4. Center Ceramic Bead Medallion (5 Warmup Glazes + Accent Shelf)
    const medW = cardW - 120;
    const medH = 290;
    const medX = W / 2 - medW / 2;
    const medY = padY + 394;

    drawRoundedRect(ctx, medX, medY, medW, medH, 36);
    ctx.fillStyle = "#E6E0D4";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#B58428";
    ctx.stroke();

    const beadRadius = 58;
    const beadGap = 136;
    const startX = W / 2 - beadGap * 2;
    const beadY = medY + 122;

    for (let i = 0; i < 5; i += 1) {
      const glaze = engine.getGlazeSpec(i);
      const bx = startX + i * beadGap;

      ctx.save();
      ctx.shadowColor = "rgba(30, 36, 40, 0.18)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 8;
      ctx.beginPath();
      ctx.arc(bx, beadY, beadRadius, 0, Math.PI * 2);
      ctx.fillStyle = glaze.shadow;
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(bx, beadY - 4, beadRadius - 2, 0, Math.PI * 2);
      ctx.fillStyle = glaze.fill;
      ctx.fill();

      // Ceramic sheen highlight
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(bx - 18, beadY - 26, 20, 11, -0.5, 0, Math.PI * 2);
      ctx.fillStyle = glaze.sheen;
      ctx.fill();
      ctx.restore();

      // Embossed emblem
      drawCanvasEmblem(ctx, glaze.emblem, bx, beadY - 3, 62, glaze.ink);
    }

    // Accent shelf bar beneath beads
    drawRoundedRect(ctx, W / 2 - 310, medY + 218, 620, 26, 13);
    ctx.fillStyle = "#4A3B31";
    ctx.fill();
    drawRoundedRect(ctx, W / 2 - 296, medY + 221, 592, 6, 3);
    ctx.fillStyle = "#6B5647";
    ctx.fill();

    // 5. Title + Stat Pill + Brass Crown + Course Badge
    ctx.font = "700 58px " + fontDisplay;
    ctx.fillStyle = "#1E2428";
    ctx.fillText(copy.title, W / 2, padY + 778, cardW - 110);

    // Move count pill
    ctx.font = "700 54px " + fontUi;
    const movesW = Math.min(cardW - 160, Math.max(360, ctx.measureText(copy.movesText).width + 110));
    drawRoundedRect(ctx, W / 2 - movesW / 2, padY + 848, movesW, 108, 54);
    ctx.fillStyle = "#F2EFE9";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(31, 110, 92, 0.32)";
    ctx.stroke();
    ctx.fillStyle = "#1F6E5C";
    ctx.fillText(copy.movesText, W / 2, padY + 904, cardW - 200);

    // Brass pure-clear crown banner
    ctx.font = "700 34px " + fontUi;
    const crownLine = "★  " + copy.crownText;
    const crownW = Math.min(cardW - 110, Math.max(460, ctx.measureText(crownLine).width + 96));
    drawRoundedRect(ctx, W / 2 - crownW / 2, padY + 998, crownW, 74, 37);
    ctx.fillStyle = "rgba(181, 132, 40, 0.14)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#B58428";
    ctx.stroke();
    ctx.fillStyle = "#1E2428";
    ctx.fillText(crownLine, W / 2, padY + 1036, cardW - 140);

    // Celadon course pill
    ctx.font = "700 32px " + fontUi;
    const courseW = Math.min(cardW - 110, Math.max(440, ctx.measureText(copy.courseTag).width + 90));
    drawRoundedRect(ctx, W / 2 - courseW / 2, padY + 1102, courseW, 68, 34);
    ctx.fillStyle = "#1F6E5C";
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(copy.courseTag, W / 2, padY + 1137, cardW - 140);

    // 6. Footer Hairline, Invite, Verified Line & Walnut Signature Pill
    ctx.fillStyle = "rgba(30, 36, 40, 0.12)";
    ctx.fillRect(padX + 80, padY + 1236, cardW - 160, 2);

    ctx.font = "700 36px " + fontUi;
    ctx.fillStyle = "#1E2428";
    ctx.fillText(copy.inviteLine, W / 2, padY + 1304, cardW - 120);

    ctx.font = "400 30px " + fontUi;
    ctx.fillStyle = "#4E585E";
    ctx.fillText(copy.verifiedLine, W / 2, padY + 1364, cardW - 120);

    ctx.font = "700 30px " + fontUi;
    const domW = Math.min(cardW - 120, Math.max(520, ctx.measureText(copy.footerDomain).width + 88));
    drawRoundedRect(ctx, W / 2 - domW / 2, padY + 1424, domW, 74, 37);
    ctx.fillStyle = "#4A3B31";
    ctx.fill();
    ctx.fillStyle = "#FAF8F3";
    ctx.fillText(copy.footerDomain, W / 2, padY + 1462, cardW - 150);

    return canvas.toDataURL("image/png");
  }

  /* ---- Theme Persistence (Shared across Landing, Privacy, Support) ---- */

  function initThemeToggle() {
    if (typeof document === "undefined") return;
    let saved = "light";
    try {
      const stored = window.localStorage.getItem(THEME_KEY);
      if (stored === "dark" || stored === "light") {
        saved = stored;
      }
    } catch (_e) {
      saved = "light";
    }
    applyTheme(saved);

    const btns = document.querySelectorAll('[data-role="theme-toggle"]');
    for (let i = 0; i < btns.length; i += 1) {
      btns[i].addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          window.localStorage.setItem(THEME_KEY, next);
        } catch (_e) {
          // ignore storage errors
        }
      });
    }
  }

  function applyTheme(mode) {
    if (typeof document === "undefined") return;
    if (mode === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", mode === "dark" ? "#14191D" : "#F2EFE9");
    }
    const btns = document.querySelectorAll('[data-role="theme-toggle"]');
    for (let i = 0; i < btns.length; i += 1) {
      btns[i].setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    }
  }

  /* ---- Interactive 30-Second Daily Web Demo Controller ---- */

  function initDemo() {
    if (typeof document === "undefined") return;
    initThemeToggle();

    const shell = document.getElementById("glazesort-demo");
    const engine = root.GlazeSortEngine;
    if (!shell || !engine) return;

    const langKey = shell.getAttribute("data-lang") || "en";
    const loc = getLocaleCopy(langKey);

    // Resolve ?daily=YYYY-MM-DD or local device date
    let dateKey = engine.formatLocalDateKey(new Date());
    try {
      const params = new URLSearchParams(window.location.search);
      const qDaily = params.get("daily");
      if (qDaily && engine.isValidDateKey(qDaily)) {
        dateKey = qDaily;
      }
    } catch (_e) {
      // keep local date
    }

    // Generate bit-identical Morning Daily Course 1 (Warmup 5 colors + 2 empty = 7 cylinders)
    const generated = engine.generateDailyBoard(dateKey, 1);

    let symbolsOn = true;
    let largePrint = false;
    try {
      const symStored = window.localStorage.getItem(SYMBOLS_KEY);
      if (symStored === "0") symbolsOn = false;
      const lgStored = window.localStorage.getItem(LARGE_KEY);
      if (lgStored === "1") largePrint = true;
    } catch (_e) {
      // default ON for symbols, OFF for large print
    }

    let board = engine.cloneBoard(generated.board);
    let history = [engine.cloneBoard(generated.board)];
    let selectedIdx = null;
    let moves = 0;
    let solved = false;
    let trackedInteract = false;
    let deadEndInfo = null;
    let lastMovedTo = -1;

    // DOM refs
    const dateBadge = shell.querySelector('[data-role="date-badge"]');
    const movesEl = shell.querySelector('[data-role="moves-count"]');
    const doneEl = shell.querySelector('[data-role="done-count"]');
    const hintEl = shell.querySelector('[data-role="tap-hint"]');
    const rowTop = shell.querySelector('[data-role="tray-row-top"]');
    const rowBottom = shell.querySelector('[data-role="tray-row-bottom"]');
    const deadEndBar = shell.querySelector('[data-role="deadend-bar"]');
    const deadEndText = shell.querySelector('[data-role="deadend-text"]');
    const rewindBtn = shell.querySelector('[data-role="rewind-btn"]');
    const undoBtn = shell.querySelector('[data-role="undo-btn"]');
    const restartBtn = shell.querySelector('[data-role="restart-btn"]');
    const symbolsBtn = shell.querySelector('[data-role="symbols-btn"]');
    const largeBtn = shell.querySelector('[data-role="large-btn"]');
    const shareLinkBtn = shell.querySelector('[data-role="share-link-btn"]');
    const toastEl = shell.querySelector('[data-role="demo-toast"]');
    const clearPanel = shell.querySelector('[data-role="clear-panel"]');
    const clearSub = shell.querySelector('[data-role="clear-sub"]');
    const downloadSealBtn = shell.querySelector('[data-role="download-seal-btn"]');
    const playAgainBtn = shell.querySelector('[data-role="play-again-btn"]');
    const clearShareBtn = shell.querySelector('[data-role="clear-share-btn"]');

    if (dateBadge) {
      dateBadge.textContent = dateKey;
    }

    let toastTimer = null;
    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.hidden = true;
      }, 2600);
    }

    function syncPreferenceClasses() {
      if (largePrint) {
        shell.classList.add("is-large-print");
      } else {
        shell.classList.remove("is-large-print");
      }
      if (symbolsBtn) {
        symbolsBtn.textContent = symbolsOn ? loc.symbolsOn : loc.symbolsOff;
        symbolsBtn.setAttribute("aria-pressed", symbolsOn ? "true" : "false");
        symbolsBtn.classList.toggle("is-active", symbolsOn);
      }
      if (largeBtn) {
        largeBtn.textContent = largePrint ? loc.largeOn : loc.largeOff;
        largeBtn.setAttribute("aria-pressed", largePrint ? "true" : "false");
        largeBtn.classList.toggle("is-active", largePrint);
      }
    }

    function clearElement(node) {
      while (node && node.firstChild) {
        node.removeChild(node.firstChild);
      }
    }

    function buildCylinderButton(idx, validTargets) {
      const tube = board.tubes[idx];
      const complete = engine.isTubeComplete(tube);
      const isSelected = selectedIdx === idx;
      const isValidTarget = validTargets.indexOf(idx) !== -1;
      const runLen = isSelected ? engine.getTopRunLength(tube) : 0;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cylinder";
      if (isSelected) btn.classList.add("is-selected");
      if (isValidTarget) btn.classList.add("is-valid-target");
      if (complete) btn.classList.add("is-complete");
      if (lastMovedTo === idx) btn.classList.add("is-just-landed");
      btn.setAttribute("data-tube", String(idx));

      const stateText =
        tube.length === 0
          ? loc.cylinderEmpty
          : complete
          ? loc.cylinderDone
          : formatTemplate(loc.cylinderCount, { n: tube.length });
      btn.setAttribute(
        "aria-label",
        formatTemplate(loc.cylinderAria, { idx: idx + 1, state: stateText })
      );
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");

      // Completion brass seal badge at top rim
      if (complete) {
        const seal = document.createElement("span");
        seal.className = "cylinder__seal";
        seal.setAttribute("aria-hidden", "true");
        seal.textContent = "✓";
        btn.appendChild(seal);
      }

      // Frosted glass body
      const glass = document.createElement("span");
      glass.className = "cylinder__glass";

      // Render beads bottom-to-top (flex-direction: column-reverse)
      for (let b = 0; b < tube.length; b += 1) {
        const colorId = tube[b];
        const glaze = engine.getGlazeSpec(colorId);
        const isLifted = isSelected && b >= tube.length - runLen;

        const bead = document.createElement("span");
        bead.className = "bead";
        if (isLifted) bead.classList.add("is-lifted");
        bead.style.backgroundColor = glaze.fill;
        bead.style.borderBottomColor = glaze.shadow;

        const sheen = document.createElement("span");
        sheen.className = "bead__sheen";
        sheen.style.backgroundColor = glaze.sheen;
        bead.appendChild(sheen);

        if (symbolsOn) {
          bead.appendChild(createEmblemSvg(glaze.emblem, glaze.ink));
        }

        glass.appendChild(bead);
      }

      btn.appendChild(glass);

      // Cylinder base rest
      const walnut = document.createElement("span");
      walnut.className = "cylinder__walnut";
      walnut.setAttribute("aria-hidden", "true");
      btn.appendChild(walnut);

      btn.addEventListener("click", function () {
        handleCylinderTap(idx);
      });

      return btn;
    }

    function renderBoard() {
      const validTargets =
        selectedIdx !== null && !solved ? engine.getValidTargets(board, selectedIdx) : [];

      clearElement(rowTop);
      clearElement(rowBottom);

      // 7 cylinders split cleanly 4 + 3 matching 03-design.md §4
      for (let i = 0; i < board.tubes.length; i += 1) {
        const el = buildCylinderButton(i, validTargets);
        if (i < 4) {
          if (rowTop) rowTop.appendChild(el);
        } else if (rowBottom) {
          rowBottom.appendChild(el);
        }
      }

      const completed = engine.countCompletedTubes(board);
      if (movesEl) movesEl.textContent = String(moves);
      if (doneEl) doneEl.textContent = completed + " / " + generated.colorCount;

      if (undoBtn) {
        undoBtn.disabled = history.length <= 1 || solved;
      }

      if (hintEl) {
        if (solved) {
          hintEl.textContent = loc.clearTitle;
        } else if (selectedIdx !== null) {
          hintEl.textContent = loc.tapHintSelect;
        } else {
          hintEl.textContent = loc.tapHintIdle;
        }
      }

      if (deadEndBar && deadEndText) {
        if (deadEndInfo && deadEndInfo.isDeadEnd && !solved) {
          deadEndText.textContent = formatTemplate(loc.deadEndMsg, {
            n: Math.max(1, deadEndInfo.rewindMoves),
          });
          deadEndBar.hidden = false;
        } else {
          deadEndBar.hidden = true;
        }
      }

      if (clearPanel) {
        if (solved) {
          if (clearSub) {
            clearSub.textContent = formatTemplate(loc.clearSub, { moves: moves });
          }
          clearPanel.hidden = false;
        } else {
          clearPanel.hidden = true;
        }
      }
    }

    function handleCylinderTap(idx) {
      if (solved) return;
      lastMovedTo = -1;

      if (selectedIdx === null) {
        const tube = board.tubes[idx];
        if (tube.length === 0 || engine.isTubeComplete(tube)) {
          return;
        }
        selectedIdx = idx;
        renderBoard();
        return;
      }

      if (selectedIdx === idx) {
        selectedIdx = null;
        renderBoard();
        return;
      }

      const ev = engine.evaluateMove(board, selectedIdx, idx);
      if (ev.valid) {
        board = engine.applyMove(board, {
          from: selectedIdx,
          to: idx,
          count: ev.count,
          color: ev.color,
        });
        history.push(engine.cloneBoard(board));
        moves += 1;
        lastMovedTo = idx;
        selectedIdx = null;

        if (!trackedInteract) {
          trackedInteract = true;
          if (typeof window.devluceTrack === "function") {
            window.devluceTrack("web_tool_interact", {
              app: "glazesort",
              tool: "daily_bead_demo",
              lang: langKey,
            });
          }
        }

        if (engine.isBoardSolved(board)) {
          solved = true;
          deadEndInfo = null;
          if (typeof window.devluceTrack === "function") {
            window.devluceTrack("web_tool_complete", {
              app: "glazesort",
              tool: "daily_bead_demo",
              moves: moves,
              lang: langKey,
            });
          }
        } else {
          const diag = engine.diagnoseSafeBranch(history, 12000);
          deadEndInfo = diag.isDeadEnd ? diag : null;
        }
        renderBoard();
        return;
      }

      // Ergonomic instant switch when tapping another movable tube
      const targetTube = board.tubes[idx];
      if (targetTube.length > 0 && !engine.isTubeComplete(targetTube)) {
        selectedIdx = idx;
      } else {
        selectedIdx = null;
      }
      renderBoard();
    }

    function handleUndo() {
      if (history.length <= 1 || solved) return;
      history.pop();
      board = engine.cloneBoard(history[history.length - 1]);
      moves = Math.max(0, moves - 1);
      selectedIdx = null;
      lastMovedTo = -1;
      const diag = engine.diagnoseSafeBranch(history, 12000);
      deadEndInfo = diag.isDeadEnd ? diag : null;
      renderBoard();
    }

    function handleRestart() {
      board = engine.cloneBoard(generated.board);
      history = [engine.cloneBoard(generated.board)];
      selectedIdx = null;
      moves = 0;
      solved = false;
      trackedInteract = false;
      deadEndInfo = null;
      lastMovedTo = -1;
      renderBoard();
    }

    function handleSafeRewind() {
      if (!deadEndInfo || deadEndInfo.safeStepIndex === null) {
        handleRestart();
        return;
      }
      const safeIdx = Math.max(0, Math.min(deadEndInfo.safeStepIndex, history.length - 1));
      history = history.slice(0, safeIdx + 1);
      board = engine.cloneBoard(history[safeIdx]);
      moves = safeIdx;
      selectedIdx = null;
      lastMovedTo = -1;
      deadEndInfo = null;
      renderBoard();
    }

    function copySameSeedLink() {
      const base = window.location.origin + window.location.pathname;
      const shareUrl = base + "?daily=" + encodeURIComponent(dateKey);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(
          function () {
            showToast(loc.copiedToast);
          },
          function () {
            showToast(shareUrl);
          }
        );
      } else {
        showToast(shareUrl);
      }
    }

    function downloadSealPng() {
      const dataUrl = renderSealPngDataUrl(langKey, dateKey, moves, engine);
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "glazesort-seal-" + dateKey + "-" + langKey + ".png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    if (undoBtn) undoBtn.addEventListener("click", handleUndo);
    if (restartBtn) restartBtn.addEventListener("click", handleRestart);
    if (rewindBtn) rewindBtn.addEventListener("click", handleSafeRewind);
    if (shareLinkBtn) shareLinkBtn.addEventListener("click", copySameSeedLink);
    if (clearShareBtn) clearShareBtn.addEventListener("click", copySameSeedLink);
    if (playAgainBtn) playAgainBtn.addEventListener("click", handleRestart);
    if (downloadSealBtn) downloadSealBtn.addEventListener("click", downloadSealPng);

    if (symbolsBtn) {
      symbolsBtn.addEventListener("click", function () {
        symbolsOn = !symbolsOn;
        try {
          window.localStorage.setItem(SYMBOLS_KEY, symbolsOn ? "1" : "0");
        } catch (_e) {
          // ignore
        }
        syncPreferenceClasses();
        renderBoard();
      });
    }

    if (largeBtn) {
      largeBtn.addEventListener("click", function () {
        largePrint = !largePrint;
        try {
          window.localStorage.setItem(LARGE_KEY, largePrint ? "1" : "0");
        } catch (_e) {
          // ignore
        }
        syncPreferenceClasses();
      });
    }

    // Keyboard shortcuts (1..7 select cylinder, Z undo, R restart, Escape cancel)
    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key >= "1" && e.key <= "7") {
        const idx = Number.parseInt(e.key, 10) - 1;
        if (idx >= 0 && idx < board.tubes.length) {
          handleCylinderTap(idx);
        }
      } else if (e.key === "z" || e.key === "Z") {
        handleUndo();
      } else if (e.key === "r" || e.key === "R") {
        handleRestart();
      } else if (e.key === "Escape" && selectedIdx !== null) {
        selectedIdx = null;
        renderBoard();
      }
    });

    syncPreferenceClasses();
    renderBoard();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initDemo);
    } else {
      initDemo();
    }
  }

  return {
    LOCALE_COPY: LOCALE_COPY,
    getLocaleCopy: getLocaleCopy,
    getSealCardText: getSealCardText,
    renderSealPngDataUrl: renderSealPngDataUrl,
  };
});
