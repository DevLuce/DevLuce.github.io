/* NumDraft — 6-Language Swiss Millimeter Drafting Web Diagnostic UI
 * 2-Min 5-Question Interactive Drill + Translucent Finger Scratchpad (35% Ghost Ink)
 * + 60s Precision Ruler Pace Bar + 1080x1920 9:16 Opaque Score Card PNG Export.
 * Zero XSS APIs (strict DOM/Canvas builders only).
 */
(function () {
  "use strict";

  var THEME_KEY = "numdraft-theme";
  var CHOICE_BADGES = ["①", "②", "③", "④", "⑤"];

  var UI_I18N = {
    en: {
      qCounter: "Q {cur} / {total}",
      paceLabel: "60s PACE RULER",
      totalElapsed: "Total {sec}s",
      scratchOn: "Scratchpad: ON",
      scratchOff: "Scratchpad",
      scratchDone: "Done (Keep 35% Ghost)",
      scratchBannerActive: "SCRATCHPAD ACTIVE · DRAW OVER TABLE",
      scratchBannerGhost: "35% GHOST INK · TAP CHOICE",
      undoBtn: "Undo",
      clearBtn: "Clear",
      newSeedBtn: "New 5Q Set",
      dailyTag: "Daily {date}",
      customTag: "Seed #{seed}",
      stepLabels: ["STEP 1 · SETUP", "STEP 2 · CALC", "STEP 3 · TRAP"],
      correctMark: "✓ Correct",
      wrongMark: "✕ Missed",
      verdictOk: "Correct! {sec}s ({pace})",
      verdictNg: "Missed · Answer: {ans} ({sec}s)",
      underPace: "{delta}s under 60s",
      overPace: "+{delta}s over 60s",
      nextBtn: "Next Question →",
      finishBtn: "View 5-Question Report →",
      hintActive: "Keys 1–5 to answer · S for scratchpad · Enter for next",
      hintDraw: "Drawing active — tap Done to keep 35% ghost ink and pick a choice.",
      reportTitle: "2-Min 5-Question Aptitude Report",
      gradeSub: "GRADE",
      statScore: "Score",
      statPercentile: "Est. Percentile",
      statAvg: "Avg / Question",
      statTotal: "Total Time",
      topPct: "Top {pct}%",
      secPerQ: "{sec}s",
      ledgerOk: "PASS",
      ledgerNg: "MISS",
      pngBtn: "Save 9:16 Score Card PNG",
      copyLinkBtn: "Copy Daily Seed Link",
      replayBtn: "Try Fresh 5-Question Set",
      copiedLink: "Daily 5-question seed link copied!",
      pngSaved: "1080×1920 9:16 Swiss Score Card PNG downloaded!",
      cardHeader: "NUMDRAFT · SWISS QUANT REPORT",
      cardSub: "2-MIN 5-QUESTION NUMERICAL DIAGNOSTIC",
      cardScoreLabel: "ACCURACY SCORE",
      cardPctLabel: "EST. PERCENTILE",
      cardPaceLabel: "AVG PACE / QUESTION",
      cardBreakdown: "5-CATEGORY ACCURACY & PACE",
      cardInvite: "Try today's free 2-min check with finger scratchpad",
      cardFooter: "devluce-studio.web.app/numdraft",
    },
    ko: {
      qCounter: "문항 {cur} / {total}",
      paceLabel: "60초 정밀 눈금자 페이스",
      totalElapsed: "누적 {sec}초",
      scratchOn: "연습장 켜짐",
      scratchOff: "손가락 연습장",
      scratchDone: "완료 (35% 고스트 유지)",
      scratchBannerActive: "연습장 활성 · 문제·표 위에 바로 필기",
      scratchBannerGhost: "35% 고스트 잉크 · 선지 바로 탭",
      undoBtn: "실행 취소",
      clearBtn: "지우기",
      newSeedBtn: "새 5문항",
      dailyTag: "데일리 {date}",
      customTag: "시드 #{seed}",
      stepLabels: ["STEP 1 · 식 세우기", "STEP 2 · 계산", "STEP 3 · 함정 경계"],
      correctMark: "✓ 정답",
      wrongMark: "✕ 오답",
      verdictOk: "정답입니다! {sec}초 ({pace})",
      verdictNg: "오답 · 정답: {ans} ({sec}초)",
      underPace: "60초 기준 {delta}초 여유",
      overPace: "60초 기준 +{delta}초 초과",
      nextBtn: "다음 문항 →",
      finishBtn: "5문항 진단 성적표 보기 →",
      hintActive: "단축키: 1~5 선택 · S 연습장 토글 · Enter 다음 문항",
      hintDraw: "필기 중 — 완료를 누르면 35% 고스트 잉크가 남아 바로 선지를 탭할 수 있습니다.",
      reportTitle: "2분 5문항 수리·자료해석 진단 리포트",
      gradeSub: "등급",
      statScore: "정답 점수",
      statPercentile: "추정 백분위",
      statAvg: "문항당 평균",
      statTotal: "총 소요 시간",
      topPct: "상위 {pct}%",
      secPerQ: "{sec}초",
      ledgerOk: "정답",
      ledgerNg: "오답",
      pngBtn: "9:16 스위스 성적표 PNG 저장",
      copyLinkBtn: "오늘 데일리 시드 링크 복사",
      replayBtn: "새 5문항 다시 풀기",
      copiedLink: "오늘 데일리 5문항 링크가 복사되었습니다!",
      pngSaved: "1080×1920 9:16 스위스 성적표 PNG가 저장되었습니다!",
      cardHeader: "NUMDRAFT · 수리·자료해석 모의 성적표",
      cardSub: "2분 5문항 스피드 적성 진단 · SWISS DRAFTING",
      cardScoreLabel: "정답 점수",
      cardPctLabel: "추정 백분위",
      cardPaceLabel: "문항당 평균 속도",
      cardBreakdown: "5대 핵심 영역 정오표 & 소요 시간",
      cardInvite: "무계정 2분 무료 수리 진단 & 손가락 계산 연습장",
      cardFooter: "devluce-studio.web.app/numdraft",
    },
    ja: {
      qCounter: "第 {cur} / {total} 問",
      paceLabel: "60秒 精密ルーラーペース",
      totalElapsed: "合計 {sec}秒",
      scratchOn: "計算メモ ON",
      scratchOff: "手書き計算メモ",
      scratchDone: "完了（35%ゴースト残す）",
      scratchBannerActive: "計算メモ有効・問題や表の上に直接書けます",
      scratchBannerGhost: "35%ゴーストインク表示中・そのまま選択可",
      undoBtn: "戻す",
      clearBtn: "全消去",
      newSeedBtn: "新しい5問",
      dailyTag: "毎日 {date}",
      customTag: "シード #{seed}",
      stepLabels: ["STEP 1・立式", "STEP 2・計算", "STEP 3・ひっかけ"],
      correctMark: "✓ 正解",
      wrongMark: "✕ 不正解",
      verdictOk: "正解！{sec}秒（{pace}）",
      verdictNg: "不正解・正解: {ans}（{sec}秒）",
      underPace: "60秒基準 -{delta}秒",
      overPace: "60秒基準 +{delta}秒",
      nextBtn: "次の問題 →",
      finishBtn: "5問診断レポートを見る →",
      hintActive: "キー操作: 1–5で解答・Sで計算メモ切替・Enterで次へ",
      hintDraw: "手書き中 — 完了で閉じても筆跡が35%薄く残り、そのまま5択を選べます。",
      reportTitle: "2分5問 非言語・数的推理 診断レポート",
      gradeSub: "判定",
      statScore: "正答スコア",
      statPercentile: "推定上位%",
      statAvg: "1問平均秒数",
      statTotal: "合計時間",
      topPct: "上位 {pct}%",
      secPerQ: "{sec}秒",
      ledgerOk: "正解",
      ledgerNg: "誤答",
      pngBtn: "9:16 模擬成績カード PNG 保存",
      copyLinkBtn: "本日のシードURLコピー",
      replayBtn: "新しい5問に挑戦",
      copiedLink: "本日の5問診断シードURLをコピーしました！",
      pngSaved: "1080×1920 9:16 模擬成績カードPNGを保存しました！",
      cardHeader: "NUMDRAFT · 非言語・数的推理 成績カード",
      cardSub: "2分5問 スピード適性診断 · SWISS DRAFTING",
      cardScoreLabel: "正答スコア",
      cardPctLabel: "推定パーセンタイル",
      cardPaceLabel: "1問あたり平均時間",
      cardBreakdown: "5分野 正誤＆ペース内訳",
      cardInvite: "登録不要・2分無料診断＆画面手書き計算メモ",
      cardFooter: "devluce-studio.web.app/numdraft",
    },
    es: {
      qCounter: "P {cur} / {total}",
      paceLabel: "REGLA DE RITMO 60s",
      totalElapsed: "Total {sec}s",
      scratchOn: "Borrador: ON",
      scratchOff: "Borrador Táctil",
      scratchDone: "Listo (35% Fantasma)",
      scratchBannerActive: "BORRADOR ACTIVO · ESCRIBE SOBRE LA TABLA",
      scratchBannerGhost: "TINTA FANTASMA 35% · ELIGE OPCIÓN",
      undoBtn: "Deshacer",
      clearBtn: "Borrar",
      newSeedBtn: "Nuevo Set 5P",
      dailyTag: "Diario {date}",
      customTag: "Semilla #{seed}",
      stepLabels: ["PASO 1 · PLANTEO", "PASO 2 · CÁLCULO", "PASO 3 · TRAMPA"],
      correctMark: "✓ Correcto",
      wrongMark: "✕ Error",
      verdictOk: "¡Correcto! {sec}s ({pace})",
      verdictNg: "Incorrecto · Respuesta: {ans} ({sec}s)",
      underPace: "{delta}s bajo 60s",
      overPace: "+{delta}s sobre 60s",
      nextBtn: "Siguiente Pregunta →",
      finishBtn: "Ver Informe de 5 Preguntas →",
      hintActive: "Teclas 1–5 para responder · S borrador · Enter siguiente",
      hintDraw: "Borrador activo — pulsa Listo para dejar tinta fantasma al 35% y responder.",
      reportTitle: "Informe Psicotécnico · 5 Preguntas en 2 Min",
      gradeSub: "NIVEL",
      statScore: "Puntuación",
      statPercentile: "Percentil Est.",
      statAvg: "Media / Preg.",
      statTotal: "Tiempo Total",
      topPct: "Top {pct}%",
      secPerQ: "{sec}s",
      ledgerOk: "OK",
      ledgerNg: "FALLO",
      pngBtn: "Guardar Tarjeta 9:16 PNG",
      copyLinkBtn: "Copiar Enlace Diario",
      replayBtn: "Nuevo Set de 5 Preguntas",
      copiedLink: "¡Enlace diario de 5 preguntas copiado!",
      pngSaved: "¡Tarjeta de resultados 9:16 PNG descargada!",
      cardHeader: "NUMDRAFT · INFORME PSICOTÉCNICO",
      cardSub: "TEST NUMÉRICO 2 MIN · 5 PREGUNTAS",
      cardScoreLabel: "PUNTUACIÓN",
      cardPctLabel: "PERCENTIL EST.",
      cardPaceLabel: "RITMO MEDIO / PREG.",
      cardBreakdown: "PRECISIÓN Y RITMO EN 5 ÁREAS",
      cardInvite: "Test gratuito de 2 min con borrador táctil en pantalla",
      cardFooter: "devluce-studio.web.app/numdraft",
    },
    de: {
      qCounter: "F {cur} / {total}",
      paceLabel: "60s PRÄZISIONS-TEMPOLINEAL",
      totalElapsed: "Gesamt {sec}s",
      scratchOn: "Schmierzettel: AN",
      scratchOff: "Schmierzettel",
      scratchDone: "Fertig (35% Geist)",
      scratchBannerActive: "SCHMIERZETTEL AKTIV · DIREKT RECHNEN",
      scratchBannerGhost: "35% GEISTER-TINTE · ANTWORT WÄHLEN",
      undoBtn: "Rückgängig",
      clearBtn: "Leeren",
      newSeedBtn: "Neue 5 Fragen",
      dailyTag: "Tages-Seed {date}",
      customTag: "Seed #{seed}",
      stepLabels: ["SCHRITT 1 · ANSATZ", "SCHRITT 2 · RECHNUNG", "SCHRITT 3 · FALLE"],
      correctMark: "✓ Richtig",
      wrongMark: "✕ Falsch",
      verdictOk: "Richtig! {sec}s ({pace})",
      verdictNg: "Falsch · Lösung: {ans} ({sec}s)",
      underPace: "{delta}s unter 60s",
      overPace: "+{delta}s über 60s",
      nextBtn: "Nächste Frage →",
      finishBtn: "5-Fragen-Auswertung öffnen →",
      hintActive: "Tasten 1–5 für Antwort · S Schmierzettel · Enter weiter",
      hintDraw: "Schreiben aktiv — tippe Fertig für 35 % Geister-Tinte beim Auswählen.",
      reportTitle: "2-Minuten-Einstellungstest · 5-Fragen-Bericht",
      gradeSub: "NOTE",
      statScore: "Ergebnis",
      statPercentile: "Schätz-Perzentil",
      statAvg: "Schnitt / Frage",
      statTotal: "Gesamtzeit",
      topPct: "Top {pct}%",
      secPerQ: "{sec}s",
      ledgerOk: "OK",
      ledgerNg: "FEHLER",
      pngBtn: "9:16 Ergebniskarte PNG speichern",
      copyLinkBtn: "Tages-Seed-Link kopieren",
      replayBtn: "Neue 5 Fragen starten",
      copiedLink: "Tages-Seed-Link wurde kopiert!",
      pngSaved: "1080×1920 9:16 Ergebniskarte PNG gespeichert!",
      cardHeader: "NUMDRAFT · EINSTELLUNGSTEST-BERICHT",
      cardSub: "2-MIN 5-FRAGEN MATHE- & TABELLENCHECK",
      cardScoreLabel: "TREFFERQUOTE",
      cardPctLabel: "SCHÄTZ-PERZENTIL",
      cardPaceLabel: "TEMPO PRO FRAGE",
      cardBreakdown: "5 BEREICHE · GENAUIGKEIT & TEMPO",
      cardInvite: "Gratis 2-Min-Check mit Finger-Schmierzettel im Browser",
      cardFooter: "devluce-studio.web.app/numdraft",
    },
    "zh-hant": {
      qCounter: "第 {cur} / {total} 題",
      paceLabel: "60 秒精密尺規配速條",
      totalElapsed: "累計 {sec}秒",
      scratchOn: "草稿紙：開啟",
      scratchOff: "螢幕手寫草稿紙",
      scratchDone: "完成（保留 35% 筆跡）",
      scratchBannerActive: "草稿紙啟用中・可於題目與表格上直接列式",
      scratchBannerGhost: "35% 柔和筆跡保留中・可直接點擊選項",
      undoBtn: "復原",
      clearBtn: "清除",
      newSeedBtn: "新 5 題",
      dailyTag: "每日 {date}",
      customTag: "種子 #{seed}",
      stepLabels: ["STEP 1・列式", "STEP 2・計算", "STEP 3・陷阱"],
      correctMark: "✓ 答對",
      wrongMark: "✕ 答錯",
      verdictOk: "答對了！{sec} 秒（{pace}）",
      verdictNg: "答錯・正確答案：{ans}（{sec} 秒）",
      underPace: "快於 60 秒 {delta} 秒",
      overPace: "超過 60 秒 +{delta} 秒",
      nextBtn: "下一題 →",
      finishBtn: "查看 5 題診斷成績單 →",
      hintActive: "快捷鍵：1–5 選答・S 切換草稿紙・Enter 下一題",
      hintDraw: "手寫模式中 — 點擊「完成」收合後仍保留 35% 筆跡方便選答。",
      reportTitle: "2 分鐘 5 題數理邏輯診斷成績單",
      gradeSub: "評級",
      statScore: "得分",
      statPercentile: "預估百分位",
      statAvg: "平均每題",
      statTotal: "總耗時",
      topPct: "前 {pct}%",
      secPerQ: "{sec}秒",
      ledgerOk: "正確",
      ledgerNg: "錯誤",
      pngBtn: "下載 9:16 成績單 PNG",
      copyLinkBtn: "複製今日種子連結",
      replayBtn: "再做一組新 5 題",
      copiedLink: "今日 5 題診斷種子連結已複製！",
      pngSaved: "1080×1920 9:16 瑞士成績單 PNG 已下載！",
      cardHeader: "NUMDRAFT · 數理邏輯診斷成績單",
      cardSub: "2 分鐘 5 題極速適性測驗 · SWISS DRAFTING",
      cardScoreLabel: "答題得分",
      cardPctLabel: "預估百分位",
      cardPaceLabel: "單題平均耗時",
      cardBreakdown: "5 大核心題型正確率與配速",
      cardInvite: "免註冊 2 分鐘免費線上診斷與螢幕手寫草稿紙",
      cardFooter: "devluce-studio.web.app/numdraft",
    },
  };

  function fmt(str, params) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return params && Object.prototype.hasOwnProperty.call(params, k) ? String(params[k]) : "";
    });
  }

  function isDarkTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function initThemeToggle() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    var btn = document.querySelector('[data-role="theme-toggle"]');
    if (!btn) return;
    function syncPressed() {
      btn.setAttribute("aria-pressed", isDarkTheme() ? "true" : "false");
    }
    syncPressed();
    btn.addEventListener("click", function () {
      var next = isDarkTheme() ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
      syncPressed();
      window.dispatchEvent(new CustomEvent("numdraft-theme-change"));
    });
  }

  function getInkHex(inkId) {
    if (isDarkTheme()) {
      if (inkId === "prussian") return "#60A5FA";
      if (inkId === "signal") return "#FB923C";
      return "#F8FAFC";
    }
    if (inkId === "prussian") return "#0F4C81";
    if (inkId === "signal") return "#C84B11";
    return "#1E293B";
  }

  function initDiagnosticDesk() {
    var root = document.getElementById("numdraft-demo");
    if (!root || !window.NumDraftEngine) return;

    var E = window.NumDraftEngine;
    var lang = root.getAttribute("data-lang") || "en";
    var T = UI_I18N[lang] || UI_I18N.en;

    // Parse optional ?daily=YYYY-MM-DD query parameter
    var urlParams = new URLSearchParams(window.location.search);
    var dailyParam = urlParams.get("daily");
    var validDaily = dailyParam && /^\d{4}-\d{2}-\d{2}$/.test(dailyParam) ? dailyParam : null;
    var activeDateKey = validDaily || E.getDailyDateKey();

    // DOM handles
    var elSeedBadge = root.querySelector('[data-role="seed-badge"]');
    var elQCounter = root.querySelector('[data-role="q-counter"]');
    var elQDots = root.querySelector('[data-role="q-dots"]');
    var elPaceLabel = root.querySelector('[data-role="pace-label"]');
    var elQTimer = root.querySelector('[data-role="q-timer"]');
    var elTotalTimer = root.querySelector('[data-role="total-timer"]');
    var elRulerFill = root.querySelector('[data-role="ruler-fill"]');
    var elNewSeedBtn = root.querySelector('[data-role="new-seed-btn"]');
    var elScratchToggle = root.querySelector('[data-role="scratch-toggle"]');

    var elDrillPane = root.querySelector('[data-role="drill-pane"]');
    var elStage = root.querySelector('[data-role="problem-stage"]');
    var elCatBadge = root.querySelector('[data-role="cat-badge"]');
    var elPromptText = root.querySelector('[data-role="prompt-text"]');
    var elTableWrap = root.querySelector('[data-role="table-wrap"]');
    var elCanvas = root.querySelector('[data-role="scratch-canvas"]');
    var elScratchBanner = root.querySelector('[data-role="scratch-banner"]');
    var elScratchToolbar = root.querySelector('[data-role="scratch-toolbar"]');
    var elInkBtns = root.querySelectorAll("[data-ink]");
    var elUndoBtn = root.querySelector('[data-role="undo-btn"]');
    var elClearBtn = root.querySelector('[data-role="clear-btn"]');
    var elDoneBtn = root.querySelector('[data-role="done-btn"]');

    var elChoices = root.querySelector('[data-role="choices-list"]');
    var elExplain = root.querySelector('[data-role="explain-card"]');
    var elExplainVerdict = root.querySelector('[data-role="explain-verdict"]');
    var elExplainSteps = root.querySelector('[data-role="explain-steps"]');
    var elHint = root.querySelector('[data-role="desk-hint"]');
    var elNextBtn = root.querySelector('[data-role="next-btn"]');

    var elReportPanel = root.querySelector('[data-role="report-panel"]');
    var elReportTitle = root.querySelector('[data-role="report-title"]');
    var elGradeStamp = root.querySelector('[data-role="grade-stamp"]');
    var elGradeLetter = root.querySelector('[data-role="grade-letter"]');
    var elGradeSub = root.querySelector('[data-role="grade-sub"]');
    var elReportStats = root.querySelector('[data-role="report-stats"]');
    var elReportLedger = root.querySelector('[data-role="report-ledger"]');
    var elPngBtn = root.querySelector('[data-role="png-btn"]');
    var elCopyLinkBtn = root.querySelector('[data-role="copy-link-btn"]');
    var elReplayBtn = root.querySelector('[data-role="replay-btn"]');
    var elToast = root.querySelector('[data-role="demo-toast"]');

    // Session state
    var setObj = null;
    var qIndex = 0;
    var answers = [];
    var currentAnswered = false;
    var currentSelectedIdx = -1;
    var questionStartMs = 0;
    var accumulatedMs = 0;
    var tickHandle = null;
    var toastTimer = null;

    // Scratchpad Canvas state
    var scratchActive = false;
    var activeInk = "prussian";
    var strokes = []; // [{ inkId, points: [{x, y}] }] in normalized [0..1] stage coordinates
    var drawingStroke = null;
    var activePointerId = null;

    function showToast(msg) {
      if (!elToast) return;
      elToast.textContent = msg;
      elToast.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        elToast.hidden = true;
      }, 3200);
    }

    function syncCanvasSize() {
      if (!elCanvas || !elStage) return;
      var rect = elStage.getBoundingClientRect();
      var w = Math.max(1, Math.round(rect.width));
      var h = Math.max(1, Math.round(rect.height));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (elCanvas.width !== Math.round(w * dpr) || elCanvas.height !== Math.round(h * dpr)) {
        elCanvas.width = Math.round(w * dpr);
        elCanvas.height = Math.round(h * dpr);
      }
      redrawCanvas();
    }

    function redrawCanvas() {
      if (!elCanvas) return;
      var ctx = elCanvas.getContext("2d");
      if (!ctx) return;
      var w = elCanvas.width;
      var h = elCanvas.height;
      ctx.clearRect(0, 0, w, h);

      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 2.6 * dpr;

      for (var i = 0; i < strokes.length; i += 1) {
        var st = strokes[i];
        if (!st.points || st.points.length === 0) continue;
        ctx.strokeStyle = getInkHex(st.inkId);
        ctx.beginPath();
        if (st.points.length === 1) {
          var px = st.points[0].x * w;
          var py = st.points[0].y * h;
          ctx.moveTo(px, py);
          ctx.lineTo(px + 0.5, py + 0.5);
        } else {
          ctx.moveTo(st.points[0].x * w, st.points[0].y * h);
          for (var p = 1; p < st.points.length; p += 1) {
            ctx.lineTo(st.points[p].x * w, st.points[p].y * h);
          }
        }
        ctx.stroke();
      }
      updateScratchUiState();
    }

    function updateScratchUiState() {
      if (elStage) {
        elStage.classList.toggle("is-scratch-active", scratchActive);
      }
      if (elScratchToggle) {
        elScratchToggle.textContent = scratchActive ? T.scratchOn : T.scratchOff;
        elScratchToggle.classList.toggle("btn--prussian", scratchActive);
        elScratchToggle.setAttribute("aria-pressed", scratchActive ? "true" : "false");
      }
      if (elScratchToolbar) {
        elScratchToolbar.hidden = !scratchActive;
      }
      if (elScratchBanner) {
        if (scratchActive) {
          elScratchBanner.textContent = T.scratchBannerActive;
          elScratchBanner.classList.remove("is-ghost");
          elScratchBanner.hidden = false;
        } else if (strokes.length > 0) {
          elScratchBanner.textContent = T.scratchBannerGhost;
          elScratchBanner.classList.add("is-ghost");
          elScratchBanner.hidden = false;
        } else {
          elScratchBanner.hidden = true;
        }
      }
      if (elHint && !currentAnswered) {
        elHint.textContent = scratchActive ? T.hintDraw : T.hintActive;
      }
    }

    function setScratchActive(next) {
      scratchActive = Boolean(next);
      syncCanvasSize();
      updateScratchUiState();
    }

    function clearScratchpad() {
      strokes = [];
      drawingStroke = null;
      redrawCanvas();
    }

    function getNormalizedPoint(ev) {
      var rect = elCanvas.getBoundingClientRect();
      var x = (ev.clientX - rect.left) / Math.max(1, rect.width);
      var y = (ev.clientY - rect.top) / Math.max(1, rect.height);
      return {
        x: Math.max(0, Math.min(1, x)),
        y: Math.max(0, Math.min(1, y)),
      };
    }

    if (elCanvas) {
      elCanvas.addEventListener("pointerdown", function (ev) {
        if (!scratchActive) return;
        ev.preventDefault();
        activePointerId = ev.pointerId;
        if (elCanvas.setPointerCapture) {
          try { elCanvas.setPointerCapture(ev.pointerId); } catch (_) {}
        }
        var pt = getNormalizedPoint(ev);
        drawingStroke = { inkId: activeInk, points: [pt] };
        strokes.push(drawingStroke);
        redrawCanvas();
      });

      elCanvas.addEventListener("pointermove", function (ev) {
        if (!scratchActive || !drawingStroke || ev.pointerId !== activePointerId) return;
        ev.preventDefault();
        var pt = getNormalizedPoint(ev);
        var prev = drawingStroke.points[drawingStroke.points.length - 1];
        var dx = (pt.x - prev.x) * elCanvas.width;
        var dy = (pt.y - prev.y) * elCanvas.height;
        if (dx * dx + dy * dy >= 9) {
          drawingStroke.points.push(pt);
          redrawCanvas();
        }
      });

      function endStroke(ev) {
        if (ev.pointerId !== activePointerId) return;
        drawingStroke = null;
        activePointerId = null;
      }
      elCanvas.addEventListener("pointerup", endStroke);
      elCanvas.addEventListener("pointercancel", endStroke);
    }

    window.addEventListener("resize", syncCanvasSize);
    window.addEventListener("numdraft-theme-change", redrawCanvas);

    // Timer loop
    function formatClock(ms) {
      var secs = Math.max(0, Math.floor(ms / 1000));
      var mm = String(Math.floor(secs / 60)).padStart(2, "0");
      var ss = String(secs % 60).padStart(2, "0");
      return mm + ":" + ss;
    }

    function updateTimers() {
      var now = Date.now();
      var qElapsed = currentAnswered
        ? (answers[qIndex] ? answers[qIndex].timeMs : 0)
        : Math.max(0, now - questionStartMs);
      var totalElapsed = currentAnswered ? accumulatedMs : accumulatedMs + qElapsed;

      if (elQTimer) {
        elQTimer.textContent = formatClock(qElapsed);
        elQTimer.classList.toggle("is-over", qElapsed >= 60000);
      }
      if (elTotalTimer) {
        elTotalTimer.textContent = fmt(T.totalElapsed, { sec: Math.floor(totalElapsed / 1000) });
      }
      if (elRulerFill) {
        var pct = Math.min(100, (qElapsed / 60000) * 100);
        elRulerFill.style.width = pct.toFixed(1) + "%";
        elRulerFill.classList.toggle("is-warn", qElapsed >= 45000);
      }
    }

    function stopTimer() {
      if (tickHandle) {
        clearInterval(tickHandle);
        tickHandle = null;
      }
    }

    function startTimer() {
      stopTimer();
      tickHandle = setInterval(updateTimers, 200);
      updateTimers();
    }

    function renderDots() {
      if (!elQDots || !setObj) return;
      elQDots.replaceChildren();
      for (var i = 0; i < setObj.problems.length; i += 1) {
        var dot = document.createElement("span");
        dot.className = "q-dot";
        if (i < answers.length) {
          dot.classList.add(answers[i].isCorrect ? "is-correct" : "is-wrong");
        } else if (i === qIndex && answers.length < setObj.problems.length) {
          dot.classList.add("is-current");
        }
        elQDots.appendChild(dot);
      }
    }

    function renderTable(tableData) {
      if (!elTableWrap) return;
      elTableWrap.replaceChildren();
      if (!tableData) {
        elTableWrap.hidden = true;
        return;
      }
      elTableWrap.hidden = false;
      var tbl = document.createElement("table");
      tbl.className = "data-table";
      var thead = document.createElement("thead");
      var trHead = document.createElement("tr");
      for (var h = 0; h < tableData.headers.length; h += 1) {
        var th = document.createElement("th");
        th.scope = "col";
        th.textContent = tableData.headers[h];
        trHead.appendChild(th);
      }
      thead.appendChild(trHead);
      tbl.appendChild(thead);

      var tbody = document.createElement("tbody");
      for (var r = 0; r < tableData.rows.length; r += 1) {
        var tr = document.createElement("tr");
        for (var c = 0; c < tableData.rows[r].length; c += 1) {
          var td = document.createElement("td");
          td.textContent = tableData.rows[r][c];
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      tbl.appendChild(tbody);
      elTableWrap.appendChild(tbl);
    }

    function renderQuestion() {
      var prob = setObj.problems[qIndex];
      currentAnswered = false;
      currentSelectedIdx = -1;
      questionStartMs = Date.now();
      clearScratchpad();
      setScratchActive(false);

      if (elDrillPane) elDrillPane.hidden = false;
      if (elReportPanel) elReportPanel.hidden = true;
      if (elExplain) elExplain.hidden = true;
      if (elNextBtn) elNextBtn.hidden = true;

      if (elSeedBadge) {
        elSeedBadge.textContent = setObj.dateKey
          ? fmt(T.dailyTag, { date: setObj.dateKey })
          : fmt(T.customTag, { seed: String(setObj.seed).slice(0, 7) });
      }
      if (elQCounter) {
        elQCounter.textContent = fmt(T.qCounter, { cur: qIndex + 1, total: setObj.problems.length });
      }
      if (elPaceLabel) elPaceLabel.textContent = T.paceLabel;
      if (elCatBadge) elCatBadge.textContent = prob.categoryLabel;
      if (elPromptText) elPromptText.textContent = prob.prompt;

      renderTable(prob.table);
      renderDots();

      if (elChoices) {
        elChoices.replaceChildren();
        for (var i = 0; i < prob.choices.length; i += 1) {
          (function (choiceIdx) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "choice-btn";
            btn.setAttribute("data-choice-idx", String(choiceIdx));

            var numSpan = document.createElement("span");
            numSpan.className = "choice-btn__num";
            numSpan.textContent = CHOICE_BADGES[choiceIdx];

            var valSpan = document.createElement("span");
            valSpan.className = "choice-btn__val";
            valSpan.textContent = prob.choices[choiceIdx];

            var tagSpan = document.createElement("span");
            tagSpan.className = "choice-btn__tag";

            btn.appendChild(numSpan);
            btn.appendChild(valSpan);
            btn.appendChild(tagSpan);

            btn.addEventListener("click", function () {
              submitChoice(choiceIdx);
            });
            elChoices.appendChild(btn);
          })(i);
        }
      }

      if (elHint) elHint.textContent = T.hintActive;
      startTimer();
      requestAnimationFrame(syncCanvasSize);
    }

    function submitChoice(choiceIdx) {
      if (currentAnswered) return;
      var prob = setObj.problems[qIndex];
      var elapsedMs = Math.max(500, Date.now() - questionStartMs);
      var isCorrect = choiceIdx === prob.correctIndex;

      currentAnswered = true;
      currentSelectedIdx = choiceIdx;
      setScratchActive(false);
      accumulatedMs += elapsedMs;

      answers.push({
        index: qIndex,
        categoryId: prob.categoryId,
        categoryLabel: prob.categoryLabel,
        selectedIdx: choiceIdx,
        correctIdx: prob.correctIndex,
        isCorrect: isCorrect,
        timeMs: elapsedMs,
      });

      updateTimers();
      stopTimer();
      renderDots();

      // Highlight choice buttons
      var btns = elChoices ? elChoices.querySelectorAll(".choice-btn") : [];
      for (var i = 0; i < btns.length; i += 1) {
        btns[i].disabled = true;
        var tagEl = btns[i].querySelector(".choice-btn__tag");
        if (i === prob.correctIndex) {
          btns[i].classList.add("is-correct");
          if (tagEl) tagEl.textContent = T.correctMark;
        } else if (i === choiceIdx && !isCorrect) {
          btns[i].classList.add("is-wrong");
          if (tagEl) tagEl.textContent = T.wrongMark;
        }
      }

      // Render 3-Step Formula Explanation
      var secStr = (elapsedMs / 1000).toFixed(1);
      var deltaVal = Math.abs(60 - elapsedMs / 1000).toFixed(1);
      var paceStr = elapsedMs <= 60000
        ? fmt(T.underPace, { delta: deltaVal })
        : fmt(T.overPace, { delta: deltaVal });

      if (elExplain) {
        elExplain.hidden = false;
        elExplain.classList.toggle("is-correct", isCorrect);
        elExplain.classList.toggle("is-wrong", !isCorrect);
      }
      if (elExplainVerdict) {
        elExplainVerdict.className = "explain-card__verdict " + (isCorrect ? "is-correct" : "is-wrong");
        elExplainVerdict.textContent = isCorrect
          ? fmt(T.verdictOk, { sec: secStr, pace: paceStr })
          : fmt(T.verdictNg, { ans: prob.choices[prob.correctIndex], sec: secStr });
      }
      if (elExplainSteps) {
        elExplainSteps.replaceChildren();
        for (var s = 0; s < prob.explanationSteps.length; s += 1) {
          var li = document.createElement("li");
          var badge = document.createElement("span");
          badge.className = "step-badge" + (s === 2 ? " step-badge--trap" : "");
          badge.textContent = T.stepLabels[s] || ("STEP " + String(s + 1));
          var txt = document.createElement("span");
          txt.textContent = prob.explanationSteps[s];
          li.appendChild(badge);
          li.appendChild(txt);
          elExplainSteps.appendChild(li);
        }
      }

      if (elNextBtn) {
        elNextBtn.hidden = false;
        var isLast = qIndex >= setObj.problems.length - 1;
        elNextBtn.textContent = isLast ? T.finishBtn : T.nextBtn;
      }
    }

    function renderReport() {
      stopTimer();
      var diag = E.evaluateReadiness(answers);
      if (elDrillPane) elDrillPane.hidden = true;
      if (elReportPanel) elReportPanel.hidden = false;
      if (elReportTitle) elReportTitle.textContent = T.reportTitle;

      if (elGradeStamp) {
        elGradeStamp.className = "grade-stamp grade-stamp--" + diag.grade;
      }
      if (elGradeLetter) elGradeLetter.textContent = diag.grade;
      if (elGradeSub) elGradeSub.textContent = T.gradeSub;

      if (elReportStats) {
        elReportStats.replaceChildren();
        var cards = [
          [String(diag.correctCount) + " / " + String(diag.total) + " (" + String(diag.scorePct) + "%)", T.statScore],
          [fmt(T.topPct, { pct: diag.percentileTop }), T.statPercentile],
          [fmt(T.secPerQ, { sec: diag.avgTimeSec.toFixed(1) }), T.statAvg],
          [fmt(T.secPerQ, { sec: diag.totalTimeSec.toFixed(1) }), T.statTotal],
        ];
        for (var i = 0; i < cards.length; i += 1) {
          var box = document.createElement("div");
          box.className = "stat-box";
          var val = document.createElement("div");
          val.className = "stat-box__val tabular";
          val.textContent = cards[i][0];
          var lbl = document.createElement("div");
          lbl.className = "stat-box__label";
          lbl.textContent = cards[i][1];
          box.appendChild(val);
          box.appendChild(lbl);
          elReportStats.appendChild(box);
        }
      }

      if (elReportLedger) {
        elReportLedger.replaceChildren();
        for (var j = 0; j < answers.length; j += 1) {
          var a = answers[j];
          var row = document.createElement("div");
          row.className = "ledger-row";

          var left = document.createElement("div");
          left.className = "ledger-row__left";
          var mark = document.createElement("span");
          mark.className = "ledger-mark " + (a.isCorrect ? "ledger-mark--ok" : "ledger-mark--ng");
          mark.textContent = a.isCorrect ? T.ledgerOk : T.ledgerNg;
          var name = document.createElement("strong");
          name.textContent = "Q" + String(j + 1) + " · " + a.categoryLabel;
          left.appendChild(mark);
          left.appendChild(name);

          var right = document.createElement("span");
          right.className = "mono tabular";
          right.textContent = fmt(T.secPerQ, { sec: (a.timeMs / 1000).toFixed(1) });

          row.appendChild(left);
          row.appendChild(right);
          elReportLedger.appendChild(row);
        }
      }
    }

    // 1080x1920 9:16 Opaque Swiss Drafting Score Card PNG Export (minAlpha=255)
    function exportScoreCardPng() {
      var diag = E.evaluateReadiness(answers);
      var canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      var ctx = canvas.getContext("2d");
      if (!ctx) return;

      // 1. Strictly opaque Swiss Millimeter Drafting Vellum base (#F3F6F9, alpha = 255)
      ctx.fillStyle = "#F3F6F9";
      ctx.fillRect(0, 0, 1080, 1920);

      // 2. Crisp 1mm (20px) & 5mm (100px) Prussian Blueprint grid
      ctx.strokeStyle = "rgba(15, 76, 129, 0.06)";
      ctx.lineWidth = 1;
      for (var gx = 0; gx <= 1080; gx += 20) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, 1920);
        ctx.stroke();
      }
      for (var gy = 0; gy <= 1920; gy += 20) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(1080, gy);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(15, 76, 129, 0.13)";
      ctx.lineWidth = 1.5;
      for (var mx = 0; mx <= 1080; mx += 100) {
        ctx.beginPath();
        ctx.moveTo(mx, 0);
        ctx.lineTo(mx, 1920);
        ctx.stroke();
      }
      for (var my = 0; my <= 1920; my += 100) {
        ctx.beginPath();
        ctx.moveTo(0, my);
        ctx.lineTo(1080, my);
        ctx.stroke();
      }

      // 3. Outer precision drafting frame (respects 174px top/bottom SNS safe margins)
      ctx.strokeStyle = "#0F4C81";
      ctx.lineWidth = 4;
      ctx.strokeRect(72, 174, 936, 1572);

      // Top Prussian Header Band
      ctx.fillStyle = "#0F4C81";
      ctx.fillRect(72, 174, 936, 148);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "left";
      ctx.font = "700 36px 'Space Grotesk', 'Inter', sans-serif";
      ctx.fillText(T.cardHeader, 114, 240, 850);
      ctx.fillStyle = "#D3DEE8";
      ctx.font = "600 22px 'JetBrains Mono', monospace";
      var seedStamp = setObj.dateKey ? setObj.dateKey : ("SEED #" + String(setObj.seed).slice(0, 8));
      ctx.fillText(T.cardSub + "  ·  " + seedStamp, 114, 286, 850);

      // 4. Hero Score Card + Circular Grade Stamp
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(114, 368, 852, 340);
      ctx.strokeStyle = "#D3DEE8";
      ctx.lineWidth = 2;
      ctx.strokeRect(114, 368, 852, 340);

      ctx.fillStyle = "#5C6E84";
      ctx.font = "700 22px 'JetBrains Mono', monospace";
      ctx.fillText(T.cardScoreLabel, 156, 434);

      ctx.fillStyle = "#101B29";
      ctx.font = "700 124px 'Space Grotesk', 'Inter', sans-serif";
      ctx.fillText(String(diag.scorePct) + "%", 156, 566);

      ctx.fillStyle = "#415368";
      ctx.font = "700 32px 'JetBrains Mono', monospace";
      ctx.fillText(String(diag.correctCount) + " / " + String(diag.total) + "  ·  " + fmt(T.topPct, { pct: diag.percentileTop }), 156, 646);

      // Grade Stamp Circle
      var stampColor = diag.grade === "S" || diag.grade === "A"
        ? "#0D7A5F"
        : (diag.grade === "C" ? "#C84B11" : "#0F4C81");
      ctx.beginPath();
      ctx.arc(822, 538, 102, 0, Math.PI * 2);
      ctx.fillStyle = "#F3F6F9";
      ctx.fill();
      ctx.lineWidth = 9;
      ctx.strokeStyle = stampColor;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = stampColor;
      ctx.font = "700 96px 'Space Grotesk', 'Inter', sans-serif";
      ctx.fillText(diag.grade, 822, 566);
      ctx.font = "700 20px 'JetBrains Mono', monospace";
      ctx.fillText(T.gradeSub, 822, 608);

      // 5. Two Metric Strip Cards (Percentile & Avg Pace)
      ctx.textAlign = "left";
      var stripMetrics = [
        { x: 114, label: T.cardPctLabel, value: fmt(T.topPct, { pct: diag.percentileTop }), accent: "#0F4C81" },
        { x: 552, label: T.cardPaceLabel, value: fmt(T.secPerQ, { sec: diag.avgTimeSec.toFixed(1) }), accent: diag.avgTimeSec <= 60 ? "#0D7A5F" : "#C84B11" },
      ];
      for (var m = 0; m < stripMetrics.length; m += 1) {
        var sm = stripMetrics[m];
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(sm.x, 742, 414, 152);
        ctx.strokeStyle = "#D3DEE8";
        ctx.lineWidth = 2;
        ctx.strokeRect(sm.x, 742, 414, 152);
        ctx.fillStyle = sm.accent;
        ctx.fillRect(sm.x, 742, 10, 152);

        ctx.fillStyle = "#5C6E84";
        ctx.font = "700 20px 'JetBrains Mono', monospace";
        ctx.fillText(sm.label, sm.x + 34, 796, 360);
        ctx.fillStyle = "#101B29";
        ctx.font = "700 54px 'Space Grotesk', 'Inter', sans-serif";
        ctx.fillText(sm.value, sm.x + 34, 862, 360);
      }

      // 6. 5-Category Horizontal Breakdown Bars
      ctx.fillStyle = "#0F4C81";
      ctx.font = "700 24px 'JetBrains Mono', monospace";
      ctx.fillText(T.cardBreakdown, 114, 962, 850);

      var yRow = 996;
      for (var r = 0; r < answers.length; r += 1) {
        var ans = answers[r];
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(114, yRow, 852, 92);
        ctx.strokeStyle = "#D3DEE8";
        ctx.lineWidth = 2;
        ctx.strokeRect(114, yRow, 852, 92);

        // Status bar on left
        ctx.fillStyle = ans.isCorrect ? "#0D7A5F" : "#C84B11";
        ctx.fillRect(114, yRow, 14, 92);

        // Category label
        ctx.fillStyle = "#101B29";
        ctx.textAlign = "left";
        ctx.font = "700 28px 'Inter', sans-serif";
        ctx.fillText("Q" + String(r + 1) + "  " + ans.categoryLabel, 154, yRow + 44, 520);

        // Pace bar
        var barW = 420;
        var fillRatio = Math.min(1, ans.timeMs / 60000);
        ctx.fillStyle = "#E8EFF5";
        ctx.fillRect(154, yRow + 62, barW, 14);
        ctx.fillStyle = ans.isCorrect ? "#0D7A5F" : "#C84B11";
        ctx.fillRect(154, yRow + 62, Math.max(18, Math.round(barW * fillRatio)), 14);

        // Right result + seconds
        ctx.textAlign = "right";
        ctx.fillStyle = ans.isCorrect ? "#0D7A5F" : "#C84B11";
        ctx.font = "700 28px 'JetBrains Mono', monospace";
        ctx.fillText(
          (ans.isCorrect ? "✓ " : "✕ ") + fmt(T.secPerQ, { sec: (ans.timeMs / 1000).toFixed(1) }),
          936,
          yRow + 56,
          240
        );
        yRow += 110;
      }

      // 7. Bottom Footer Band (Single Domain devluce-studio.web.app/numdraft)
      ctx.fillStyle = "#E8EFF5";
      ctx.fillRect(114, 1576, 852, 128);
      ctx.strokeStyle = "#0F4C81";
      ctx.lineWidth = 2;
      ctx.strokeRect(114, 1576, 852, 128);

      ctx.textAlign = "center";
      ctx.fillStyle = "#415368";
      ctx.font = "600 24px 'Inter', sans-serif";
      ctx.fillText(T.cardInvite, 540, 1626, 800);
      ctx.fillStyle = "#0F4C81";
      ctx.font = "700 32px 'JetBrains Mono', monospace";
      ctx.fillText(T.cardFooter, 540, 1676, 800);

      var link = document.createElement("a");
      link.download = "numdraft-report-" + (setObj.dateKey || String(setObj.seed)) + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast(T.pngSaved);
    }

    function startSession(useRandom) {
      stopTimer();
      qIndex = 0;
      answers = [];
      accumulatedMs = 0;
      setObj = E.generateWebDiagnosticSet({
        lang: lang,
        dateKey: activeDateKey,
        seed: useRandom ? E.createRandomSeed() : E.getDailySeed(activeDateKey),
        isRandom: Boolean(useRandom),
      });
      renderQuestion();
    }

    // Bind Controls
    if (elScratchToggle) {
      elScratchToggle.addEventListener("click", function () {
        setScratchActive(!scratchActive);
      });
    }
    if (elDoneBtn) {
      elDoneBtn.textContent = T.scratchDone;
      elDoneBtn.addEventListener("click", function () {
        setScratchActive(false);
      });
    }
    if (elUndoBtn) {
      elUndoBtn.textContent = T.undoBtn;
      elUndoBtn.addEventListener("click", function () {
        if (strokes.length > 0) {
          strokes.pop();
          redrawCanvas();
        }
      });
    }
    if (elClearBtn) {
      elClearBtn.textContent = T.clearBtn;
      elClearBtn.addEventListener("click", clearScratchpad);
    }
    for (var b = 0; b < elInkBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeInk = btn.getAttribute("data-ink") || "prussian";
          for (var j = 0; j < elInkBtns.length; j += 1) {
            elInkBtns[j].classList.toggle("is-active", elInkBtns[j] === btn);
            elInkBtns[j].setAttribute("aria-pressed", elInkBtns[j] === btn ? "true" : "false");
          }
        });
      })(elInkBtns[b]);
    }

    if (elNewSeedBtn) {
      elNewSeedBtn.textContent = T.newSeedBtn;
      elNewSeedBtn.addEventListener("click", function () {
        startSession(true);
      });
    }
    if (elNextBtn) {
      elNextBtn.addEventListener("click", function () {
        if (qIndex < setObj.problems.length - 1) {
          qIndex += 1;
          renderQuestion();
        } else {
          renderReport();
        }
      });
    }
    if (elPngBtn) {
      elPngBtn.textContent = T.pngBtn;
      elPngBtn.addEventListener("click", exportScoreCardPng);
    }
    if (elCopyLinkBtn) {
      elCopyLinkBtn.textContent = T.copyLinkBtn;
      elCopyLinkBtn.addEventListener("click", function () {
        var url = window.location.origin + window.location.pathname + "?daily=" + activeDateKey;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            showToast(T.copiedLink);
          }).catch(function () {
            showToast(url);
          });
        } else {
          showToast(url);
        }
      });
    }
    if (elReplayBtn) {
      elReplayBtn.textContent = T.replayBtn;
      elReplayBtn.addEventListener("click", function () {
        startSession(true);
      });
    }

    // Keyboard shortcuts (1-5 choose, S toggle scratchpad, Enter next)
    document.addEventListener("keydown", function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (elReportPanel && !elReportPanel.hidden) return;

      if (ev.key >= "1" && ev.key <= "5" && !currentAnswered) {
        submitChoice(Number(ev.key) - 1);
      } else if (ev.key === "s" || ev.key === "S") {
        setScratchActive(!scratchActive);
      } else if (ev.key === "Enter" && currentAnswered && elNextBtn && !elNextBtn.hidden) {
        elNextBtn.click();
      }
    });

    startSession(false);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initDiagnosticDesk();
  });
})();
