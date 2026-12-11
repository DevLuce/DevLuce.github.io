/* Kogvel — 6-Language Interactive Foundry UI Controller
 * Zero-XSS (textContent/createElement only), 0 server requests, mouse + touch drag-and-drop.
 */
(function () {
  "use strict";

  var COPY = {
    en: {
      hintStart: "Click or drag any gear onto a glowing socket beside the brass drive axle to spin up the chain.",
      hintMeshed: "Chain active! Place an Overdrive gear for ×1.5 downstream RPM, or stack identical gears to merge Lv.2–3.",
      hintOverdrive: "Overdrive engaged — watch electric-cyan arcs accelerate your wall turrets.",
      hintMerged: "Merged up! Higher-level turrets fire stronger volleys at incoming clockwork bots.",
      hintRemove: "Salvage mode active: click any placed gear to clear its socket.",
      hintAxle: "The central brass drive axle is fixed at 60 RPM (120 RPM in 2× mode).",
      hintFinished: "30-second blueprint complete! Review your peak RPM and launch another test run.",
      speed1x: "1× RPM",
      speed2x: "2× RPM",
      soundOn: "Sound On",
      soundOff: "Sound Off",
      removeOn: "Salvage: ON",
      removeOff: "Salvage",
      summaryTitle: "30s Blueprint Summary",
      summarySeed: "SEED #2026-1211",
      summaryPeak: "Peak Chain RPM",
      summaryBots: "Bots Cleared",
      summaryGears: "Meshed Gears",
      summaryReplay: "Run Again (30s)",
      gears: {
        bolt: { name: "Bolt", sub: "Fast brass bolts" },
        cannon: { name: "Cannon", sub: "Splash blast shell" },
        frost: { name: "Frost", sub: "Slows bots 45%" },
        coil: { name: "Coil", sub: "3× chain lightning" },
        overdrive: { name: "Overdrive", sub: "×1.5 downstream RPM" },
      },
    },
    ko: {
      hintStart: "황동 구동축 옆 빛나는 소켓에 기어를 클릭하거나 드래그해 톱니 체인을 가동하세요.",
      hintMeshed: "동력 연결! 증속 기어를 끼우면 하류 RPM이 ×1.5 가속되며, 같은 기어를 겹치면 Lv.2~3로 머지됩니다.",
      hintOverdrive: "오버드라이브 가동 — 시안 전격 아크가 성벽 포탑 연사 속도를 끌어올립니다.",
      hintMerged: "기어 머지 완료! 강화된 포탑이 시계태엽 봇 웨이브를 더 빠르게 요격합니다.",
      hintRemove: "분해 모드 활성: 배치한 기어를 클릭하면 소켓에서 회수합니다.",
      hintAxle: "중앙 황동 구동축은 고정 동력원입니다(기본 60 RPM · 2× 배속 시 120 RPM).",
      hintFinished: "30초 설계도 테스트 완료! 최대 RPM과 격파 기록을 확인하고 새 체인을 시험해 보세요.",
      speed1x: "1× RPM",
      speed2x: "2× RPM",
      soundOn: "사운드 켜짐",
      soundOff: "사운드 꺼짐",
      removeOn: "분해 중",
      removeOff: "분해",
      summaryTitle: "30초 설계도 요약",
      summarySeed: "시드 #2026-1211",
      summaryPeak: "최대 체인 RPM",
      summaryBots: "봇 격파",
      summaryGears: "맞물린 기어",
      summaryReplay: "다시 30초 체험",
      gears: {
        bolt: { name: "볼트", sub: "고속 석궁 연사" },
        cannon: { name: "캐논", sub: "광역 포탄 폭발" },
        frost: { name: "프로스트", sub: "이동속도 45% 둔화" },
        coil: { name: "코일", sub: "3연쇄 시안 번개" },
        overdrive: { name: "증속", sub: "하류 RPM ×1.5" },
      },
    },
    ja: {
      hintStart: "真鍮の駆動軸の隣にある光るソケットへギアをクリックまたはドラッグして連動させましょう。",
      hintMeshed: "動力接続！増速ギアで下流RPMが×1.5に加速し、同じギアを重ねるとLv.2〜3へ合体します。",
      hintOverdrive: "オーバードライブ発動 — シアン電撃アークで城壁砲塔が超加速します。",
      hintMerged: "ギア合体完了！強化された砲塔がぜんまいボットを素早く迎撃します。",
      hintRemove: "分解モード中：配置済みギアをクリックするとソケットから外せます。",
      hintAxle: "中央の真鍮駆動軸は固定動力源です（通常60 RPM・2×時は120 RPM）。",
      hintFinished: "30秒設計図テスト完了！最大RPMと撃破数を確認してもう一度挑戦しましょう。",
      speed1x: "1× RPM",
      speed2x: "2× RPM",
      soundOn: "音あり",
      soundOff: "消音",
      removeOn: "分解中",
      removeOff: "分解",
      summaryTitle: "30秒 設計図サマリー",
      summarySeed: "SEED #2026-1211",
      summaryPeak: "最大チェーンRPM",
      summaryBots: "ボット撃破",
      summaryGears: "連動ギア数",
      summaryReplay: "もう一度30秒体験",
      gears: {
        bolt: { name: "ボルト", sub: "高速クロスボウ" },
        cannon: { name: "キャノン", sub: "範囲爆発砲弾" },
        frost: { name: "フロスト", sub: "移動45%減速" },
        coil: { name: "コイル", sub: "3連鎖電撃アーク" },
        overdrive: { name: "増速", sub: "下流RPM ×1.5" },
      },
    },
    es: {
      hintStart: "Haz clic o arrastra un engranaje a una casilla iluminada junto al eje motriz de latón.",
      hintMeshed: "¡Cadena activa! Añade Overdrive para ×1,5 RPM en cadena o apila piezas iguales para fusionar Nv.2–3.",
      hintOverdrive: "Sobrecarga activa: los arcos cian aceleran tus torretas de muralla.",
      hintMerged: "¡Fusión completada! Las torretas mejoradas disparan descargas más potentes.",
      hintRemove: "Modo desarmar activo: pulsa cualquier engranaje colocado para retirarlo.",
      hintAxle: "El eje motriz central de latón gira a 60 RPM (120 RPM en modo 2×).",
      hintFinished: "¡Plano de 30 s completado! Revisa tu pico de RPM y prueba otra cadena.",
      speed1x: "1× RPM",
      speed2x: "2× RPM",
      soundOn: "Sonido: Sí",
      soundOff: "Sonido: No",
      removeOn: "Desarmar: SÍ",
      removeOff: "Desarmar",
      summaryTitle: "Resumen del plano (30 s)",
      summarySeed: "SEMILLA #2026-1211",
      summaryPeak: "RPM máx. en cadena",
      summaryBots: "Autómatas vencidos",
      summaryGears: "Engranajes activos",
      summaryReplay: "Repetir 30 s",
      gears: {
        bolt: { name: "Ballesta", sub: "Disparo rápido" },
        cannon: { name: "Cañón", sub: "Explosión en área" },
        frost: { name: "Escarcha", sub: "Ralentiza un 45%" },
        coil: { name: "Bobina", sub: "Rayo en 3 objetivos" },
        overdrive: { name: "Turbo", sub: "×1,5 RPM en cadena" },
      },
    },
    de: {
      hintStart: "Klicke oder ziehe ein Zahnrad auf eine leuchtende Fassung neben der Messing-Antriebswelle.",
      hintMeshed: "Kette gekoppelt! Ein Turbo-Rad steigert die Drehzahl um ×1,5; gleiche Räder fusionieren zu Lv.2–3.",
      hintOverdrive: "Overdrive aktiv — Cyan-Lichtbögen beschleunigen deine Walltürme.",
      hintMerged: "Fusioniert! Höhere Stufen feuern stärkere Salven auf Aufzieh-Bots.",
      hintRemove: "Zerlegen aktiv: Klicke auf ein platziertes Zahnrad, um es zu entfernen.",
      hintAxle: "Die zentrale Messing-Antriebswelle läuft fest mit 60 RPM (120 RPM bei 2×).",
      hintFinished: "30-Sek.-Bauplan abgeschlossen! Prüfe dein Spitzen-RPM und starte eine neue Runde.",
      speed1x: "1× RPM",
      speed2x: "2× RPM",
      soundOn: "Ton: An",
      soundOff: "Ton: Aus",
      removeOn: "Zerlegen: AN",
      removeOff: "Zerlegen",
      summaryTitle: "30-Sek.-Bauplan",
      summarySeed: "SEED #2026-1211",
      summaryPeak: "Max. Ketten-RPM",
      summaryBots: "Bots gestoppt",
      summaryGears: "Gekoppelte Räder",
      summaryReplay: "Nochmal 30 s",
      gears: {
        bolt: { name: "Bolzen", sub: "Schnelle Bolzen" },
        cannon: { name: "Kanone", sub: "Flächenschaden" },
        frost: { name: "Frost", sub: "Verlangsamt 45%" },
        coil: { name: "Spule", sub: "3× Blitzkette" },
        overdrive: { name: "Turbo", sub: "×1,5 Folge-RPM" },
      },
    },
    "zh-hant": {
      hintStart: "點擊或拖曳齒輪至中央黃銅驅動軸旁發光的軸承格位，即可咬合發射。",
      hintMeshed: "動力已接通！放入增速齒輪可使下游 RPM ×1.5，重疊相同齒輪可合成 Lv.2–3。",
      hintOverdrive: "超頻啟動 — 青色電弧正在加速城牆砲塔齊射。",
      hintMerged: "齒輪合成升級！高階砲塔將以更強火力迎擊發條機械軍團。",
      hintRemove: "拆解模式開啟：點擊已放置的齒輪即可移除。",
      hintAxle: "中央黃銅驅動軸為固定動力源（60 RPM，2× 模式下為 120 RPM）。",
      hintFinished: "30 秒藍圖體驗完成！檢視最高轉速與擊破紀錄，或重新設計齒輪鏈。",
      speed1x: "1× RPM",
      speed2x: "2× RPM",
      soundOn: "音效：開",
      soundOff: "音效：關",
      removeOn: "拆解中",
      removeOff: "拆解",
      summaryTitle: "30 秒藍圖摘要",
      summarySeed: "種子 #2026-1211",
      summaryPeak: "最高齒輪鏈 RPM",
      summaryBots: "擊破機械人",
      summaryGears: "咬合齒輪數",
      summaryReplay: "再試玩 30 秒",
      gears: {
        bolt: { name: "弩箭", sub: "高速連發箭矢" },
        cannon: { name: "重砲", sub: "範圍爆破砲彈" },
        frost: { name: "寒霜", sub: "減緩 45% 移速" },
        coil: { name: "線圈", sub: "三連青色電弧" },
        overdrive: { name: "增速", sub: "下游 RPM ×1.5" },
      },
    },
  };

  function init() {
    var root = document.getElementById("kogvel-demo");
    if (!root || !window.KogvelEngine) return;

    var lang = root.getAttribute("data-lang") || "en";
    var T = COPY[lang] || COPY.en;

    var canvas = root.querySelector('[data-role="canvas"]');
    var timerEl = root.querySelector('[data-role="stat-timer"]');
    var rpmEl = root.querySelector('[data-role="stat-rpm"]');
    var botsEl = root.querySelector('[data-role="stat-bots"]');
    var hpEl = root.querySelector('[data-role="stat-hp"]');
    var hpBarEl = root.querySelector('[data-role="hp-bar"]');
    var hintEl = root.querySelector('[data-role="hint-bar"]');
    var speedBtn = root.querySelector('[data-role="speed-btn"]');
    var removeBtn = root.querySelector('[data-role="remove-btn"]');
    var sampleBtn = root.querySelector('[data-role="sample-btn"]');
    var resetBtn = root.querySelector('[data-role="reset-btn"]');
    var soundBtn = root.querySelector('[data-role="sound-btn"]');
    var summaryCard = root.querySelector('[data-role="summary-card"]');
    var summaryPeakEl = root.querySelector('[data-role="summary-peak"]');
    var summaryBotsEl = root.querySelector('[data-role="summary-bots"]');
    var summaryGearsEl = root.querySelector('[data-role="summary-gears"]');
    var replayBtn = root.querySelector('[data-role="replay-btn"]');
    var trayBtns = Array.prototype.slice.call(root.querySelectorAll("[data-gear-type]"));

    if (!canvas) return;

    function setHint(text) {
      if (hintEl) hintEl.textContent = text;
    }

    function syncUi(snap) {
      root.setAttribute("data-rpm", String(snap.totalRpm));
      root.setAttribute("data-peak-rpm", String(snap.peakRpm));
      root.setAttribute("data-bots", String(snap.botsDefeated));
      root.setAttribute("data-powered", String(snap.poweredCount));
      root.setAttribute("data-speed", String(snap.speedMult));
      root.setAttribute("data-started", snap.started ? "true" : "false");
      root.setAttribute("data-finished", snap.finished ? "true" : "false");

      if (timerEl) timerEl.textContent = snap.timeLeft.toFixed(1) + "s";
      if (rpmEl) rpmEl.textContent = String(snap.totalRpm);
      if (botsEl) botsEl.textContent = String(snap.botsDefeated);

      var hpPct = Math.round((snap.wallHp / snap.wallMaxHp) * 100);
      if (hpEl) hpEl.textContent = hpPct + "%";
      if (hpBarEl) {
        hpBarEl.style.width = hpPct + "%";
        hpBarEl.setAttribute("data-level", hpPct > 55 ? "ok" : hpPct > 28 ? "warn" : "low");
      }

      if (speedBtn) {
        var is2x = snap.speedMult === 2;
        speedBtn.textContent = is2x ? T.speed2x : T.speed1x;
        speedBtn.classList.toggle("is-active", is2x);
        speedBtn.setAttribute("aria-pressed", is2x ? "true" : "false");
      }

      if (removeBtn) {
        removeBtn.textContent = snap.removeMode ? T.removeOn : T.removeOff;
        removeBtn.classList.toggle("is-danger-active", snap.removeMode);
        removeBtn.setAttribute("aria-pressed", snap.removeMode ? "true" : "false");
      }

      if (soundBtn) {
        soundBtn.textContent = snap.soundEnabled ? T.soundOn : T.soundOff;
        soundBtn.setAttribute("aria-pressed", snap.soundEnabled ? "true" : "false");
      }

      for (var i = 0; i < trayBtns.length; i++) {
        var btn = trayBtns[i];
        var gType = btn.getAttribute("data-gear-type");
        var selected = !snap.removeMode && snap.selectedTool === gType;
        btn.classList.toggle("is-selected", selected);
        btn.setAttribute("aria-pressed", selected ? "true" : "false");
      }

      if (summaryCard) {
        summaryCard.hidden = !snap.finished;
        if (snap.finished) {
          if (summaryPeakEl) summaryPeakEl.textContent = snap.peakRpm + " RPM";
          if (summaryBotsEl) summaryBotsEl.textContent = String(snap.botsDefeated);
          if (summaryGearsEl) summaryGearsEl.textContent = String(snap.poweredCount);
        }
      }
    }

    var engine = window.KogvelEngine.create(canvas, {
      onStateChange: syncUi,
      onAction: function (action, info) {
        if (action === "merged") {
          setHint(T.hintMerged);
        } else if (info && info.type === "overdrive") {
          setHint(T.hintOverdrive);
        } else if (action === "placed" || action === "replaced") {
          setHint(T.hintMeshed);
        }
      },
      onFinish: function () {
        setHint(T.hintFinished);
      },
    });

    // Localize tray subtitles cleanly
    for (var i = 0; i < trayBtns.length; i++) {
      var btn = trayBtns[i];
      var gType = btn.getAttribute("data-gear-type");
      var gCopy = T.gears[gType];
      if (!gCopy) continue;
      var nEl = btn.querySelector(".kg-gear-btn__name");
      var sEl = btn.querySelector(".kg-gear-btn__sub");
      if (nEl) nEl.textContent = gCopy.name;
      if (sEl) sEl.textContent = gCopy.sub;
    }

    // Drag & Drop state (supports dragging from tray OR dragging gears on board)
    var activeDrag = null; // { source: 'tray'|'board', type, fromCell, startX, startY, moved }

    function updateHoverFromClient(clientX, clientY) {
      var pt = engine.clientToLogical(clientX, clientY);
      var cell = engine.logicalToCell(pt.x, pt.y);
      engine.setHoverCell(cell);
      return { pt: pt, cell: cell };
    }

    // Tray buttons: click to select OR press-and-drag onto canvas
    trayBtns.forEach(function (btn) {
      btn.addEventListener("pointerdown", function (ev) {
        if (ev.button && ev.button !== 0) return;
        var gType = btn.getAttribute("data-gear-type");
        engine.setSelectedTool(gType);
        activeDrag = {
          source: "tray",
          type: gType,
          fromCell: null,
          startX: ev.clientX,
          startY: ev.clientY,
          moved: false,
        };
      });
    });

    // Canvas pointer interactions (click to place/merge/remove OR drag placed gear)
    canvas.addEventListener("pointerdown", function (ev) {
      if (ev.button === 2) return;
      var hit = updateHoverFromClient(ev.clientX, ev.clientY);
      if (!hit.cell) return;

      var snap = engine.getSnapshot();
      var existing = engine.getCellGear(hit.cell.c, hit.cell.r);

      if (hit.cell.c === engine.AXLE_COL && hit.cell.r === engine.AXLE_ROW) {
        setHint(T.hintAxle);
        return;
      }

      if (snap.removeMode) {
        engine.removeGear(hit.cell.c, hit.cell.r);
        return;
      }

      if (existing && existing.type !== snap.selectedTool) {
        // Begin potential drag of existing gear (if user just clicks, replace/keep)
        activeDrag = {
          source: "board",
          type: existing.type,
          fromCell: hit.cell,
          startX: ev.clientX,
          startY: ev.clientY,
          moved: false,
        };
      } else {
        engine.placeGear(hit.cell.c, hit.cell.r, snap.selectedTool);
      }
    });

    canvas.addEventListener("contextmenu", function (ev) {
      ev.preventDefault();
      var hit = updateHoverFromClient(ev.clientX, ev.clientY);
      if (hit.cell) {
        engine.removeGear(hit.cell.c, hit.cell.r);
      }
    });

    window.addEventListener("pointermove", function (ev) {
      var hit = updateHoverFromClient(ev.clientX, ev.clientY);
      if (!activeDrag) return;
      var dist = Math.hypot(ev.clientX - activeDrag.startX, ev.clientY - activeDrag.startY);
      if (dist > 7) {
        activeDrag.moved = true;
      }
      if (activeDrag.moved) {
        engine.setDragState({
          type: activeDrag.type,
          fromCell: activeDrag.fromCell,
          x: hit.pt.x,
          y: hit.pt.y,
        });
      }
    });

    window.addEventListener("pointerup", function (ev) {
      if (!activeDrag) return;
      var hit = updateHoverFromClient(ev.clientX, ev.clientY);
      var drag = activeDrag;
      activeDrag = null;
      engine.setDragState(null);

      if (drag.source === "tray") {
        if (drag.moved && hit.cell) {
          engine.placeGear(hit.cell.c, hit.cell.r, drag.type);
        }
      } else if (drag.source === "board") {
        if (drag.moved && hit.cell) {
          engine.moveOrMergeGear(
            drag.fromCell.c,
            drag.fromCell.r,
            hit.cell.c,
            hit.cell.r
          );
        } else if (!drag.moved && hit.cell) {
          // Simple click on an occupied gear with a different selected tool replaces it
          var snap = engine.getSnapshot();
          engine.placeGear(hit.cell.c, hit.cell.r, snap.selectedTool);
        }
      }
    });

    canvas.addEventListener("pointerleave", function () {
      if (!activeDrag) {
        engine.setHoverCell(null);
      }
    });

    // Controls
    if (speedBtn) {
      speedBtn.addEventListener("click", function () {
        engine.toggleSpeed();
      });
    }
    if (removeBtn) {
      removeBtn.addEventListener("click", function () {
        var on = engine.toggleRemoveMode();
        setHint(on ? T.hintRemove : T.hintStart);
      });
    }
    if (sampleBtn) {
      sampleBtn.addEventListener("click", function () {
        engine.loadSampleChain();
        setHint(T.hintOverdrive);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        engine.resetRun(false);
        setHint(T.hintStart);
      });
    }
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        engine.resetRun(false);
        setHint(T.hintStart);
      });
    }
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        engine.toggleSound();
      });
    }

    window.addEventListener("resize", function () {
      engine.resize();
    });

    setHint(T.hintStart);
    engine.start();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
