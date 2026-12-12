/* Pitch9 — 30-Second 2026 ABS & Walk-Off Interactive UI Controller
 * Zero-XSS DOM manipulation (textContent / attributes only), 100% browser-local.
 */
(function (global, doc) {
  "use strict";

  function init() {
    var root = doc.getElementById("pitch9-demo");
    if (!root || !global.Pitch9Engine) return;

    var langKey = root.getAttribute("data-lang") || "en";
    var canvas = root.querySelector('[data-role="canvas"]');
    if (!canvas) return;

    var soundBtn = root.querySelector('[data-role="sound-btn"]');
    var resetBtn = root.querySelector('[data-role="reset-btn"]');
    var statusBadge = root.querySelector('[data-role="status-badge"]');
    var countVal = root.querySelector('[data-role="val-count"]');
    var absVal = root.querySelector('[data-role="val-abs"]');
    var momentumVal = root.querySelector('[data-role="val-momentum"]');
    var startBtn = root.querySelector('[data-role="start-btn"]');
    var absBtn = root.querySelector('[data-role="abs-btn"]');
    var swingBtn = root.querySelector('[data-role="swing-btn"]');
    var resultCard = root.querySelector('[data-role="result-card"]');
    var resFinalScore = root.querySelector('[data-role="res-final-score"]');
    var resExitVel = root.querySelector('[data-role="res-exit-vel"]');
    var resClutchScore = root.querySelector('[data-role="res-clutch-score"]');
    var exportBtn = root.querySelector('[data-role="export-btn"]');
    var replayBtn = root.querySelector('[data-role="replay-btn"]');
    var toastEl = root.querySelector('[data-role="toast"]');

    var quadBtns = root.querySelectorAll("[data-guess-pick]");
    var stepPills = {
      1: root.querySelector('[data-step-pill="1"]'),
      2: root.querySelector('[data-step-pill="2"]'),
      3: root.querySelector('[data-step-pill="3"]'),
    };

    var toastTimer = 0;
    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      if (toastTimer) global.clearTimeout(toastTimer);
      toastTimer = global.setTimeout(function () {
        toastEl.hidden = true;
      }, 3600);
    }

    function setStepState(pill, mode) {
      if (!pill) return;
      pill.classList.remove("is-active", "is-done");
      if (mode === "active") pill.classList.add("is-active");
      if (mode === "done") pill.classList.add("is-done");
    }

    function syncUi(st) {
      var T = st.strings;
      root.setAttribute("data-phase", st.phase);
      root.setAttribute("data-guess", st.guessId || "");
      root.setAttribute("data-abs-overturned", st.absOverturned ? "true" : "false");
      root.setAttribute("data-walkoff", st.walkoff ? "true" : "false");

      if (countVal) countVal.textContent = st.balls + "-" + st.strikes;
      if (absVal) absVal.textContent = "×" + st.absLeft;
      if (momentumVal) momentumVal.textContent = "+" + st.momentum + "%";

      if (soundBtn) {
        soundBtn.textContent = st.soundOn ? T.soundOn : T.soundOff;
        soundBtn.setAttribute("aria-pressed", st.soundOn ? "true" : "false");
      }

      // Sync 2x2 Guess Zone buttons
      var isGuessPhase = st.phase === "guess";
      for (var i = 0; i < quadBtns.length; i++) {
        var btn = quadBtns[i];
        var qid = btn.getAttribute("data-guess-pick");
        var active = qid === st.guessId;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
        btn.disabled = !isGuessPhase;
      }

      // Sync 3-step pills and status message
      if (st.phase === "guess" || st.phase === "pitch1") {
        setStepState(stepPills[1], "active");
        setStepState(stepPills[2], "");
        setStepState(stepPills[3], "");
      } else if (st.phase === "abs-ready" || st.phase === "abs-replay") {
        setStepState(stepPills[1], "done");
        setStepState(stepPills[2], "active");
        setStepState(stepPills[3], "");
      } else if (st.phase === "pitch2" || st.phase === "swing-window") {
        setStepState(stepPills[1], "done");
        setStepState(stepPills[2], "done");
        setStepState(stepPills[3], "active");
      } else if (st.phase === "walkoff") {
        setStepState(stepPills[1], "done");
        setStepState(stepPills[2], "done");
        setStepState(stepPills[3], "done");
      }

      if (statusBadge) {
        if (st.phase === "guess") statusBadge.textContent = T.statusGuess;
        else if (st.phase === "pitch1") statusBadge.textContent = T.statusPitch1;
        else if (st.phase === "abs-ready") statusBadge.textContent = T.statusAbsReady;
        else if (st.phase === "abs-replay") statusBadge.textContent = T.statusAbsReplay;
        else if (st.phase === "pitch2" || st.phase === "swing-window") statusBadge.textContent = T.statusPitch2;
        else if (st.phase === "walkoff") statusBadge.textContent = T.statusWalkoff;
      }

      // Action CTA visibility
      if (startBtn) {
        startBtn.hidden = st.phase !== "guess" && st.phase !== "pitch1";
        startBtn.disabled = st.phase !== "guess";
      }
      if (absBtn) {
        absBtn.hidden = st.phase !== "abs-ready" && st.phase !== "abs-replay";
        absBtn.disabled = st.phase !== "abs-ready";
      }
      if (swingBtn) {
        swingBtn.hidden = st.phase !== "pitch2" && st.phase !== "swing-window";
        swingBtn.disabled = st.phase !== "pitch2" && st.phase !== "swing-window";
      }

      // Walk-off summary card
      if (resultCard) {
        resultCard.hidden = st.phase !== "walkoff";
      }
      if (st.phase === "walkoff") {
        if (resFinalScore) resFinalScore.textContent = T.scoreWalkoff;
        if (resExitVel) resExitVel.textContent = st.exitVel + " km/h";
        if (resClutchScore) resClutchScore.textContent = st.clutchScore.toLocaleString("en-US");
      }
    }

    var engine = global.Pitch9Engine.createEngine(canvas, langKey, syncUi);

    // Quadrant buttons: lock & launch Pitch 1 immediately for crisp 30s flow
    for (var i = 0; i < quadBtns.length; i++) {
      quadBtns[i].addEventListener("click", function (ev) {
        var qid = ev.currentTarget.getAttribute("data-guess-pick");
        if (qid) engine.selectGuess(qid, true);
      });
    }

    if (startBtn) {
      startBtn.addEventListener("click", function () {
        engine.startPitch1();
      });
    }

    if (absBtn) {
      absBtn.addEventListener("click", function () {
        engine.triggerAbsChallenge();
      });
    }

    if (swingBtn) {
      swingBtn.addEventListener("click", function () {
        engine.triggerSwing();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        engine.reset();
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        engine.reset();
      });
    }

    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        engine.toggleSound();
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        engine.exportPosterPng();
        showToast(engine.getStrings().toastSaved);
      });
    }

    canvas.addEventListener("click", function (ev) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = (ev.clientX - rect.left) / rect.width;
      var ny = (ev.clientY - rect.top) / rect.height;
      engine.handleCanvasTap(nx, ny);
    });

    doc.addEventListener("keydown", function (ev) {
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      var phase = root.getAttribute("data-phase");
      if (phase === "guess") {
        if (ev.key === "1") engine.selectGuess("high-in", true);
        else if (ev.key === "2") engine.selectGuess("high-out", true);
        else if (ev.key === "3") engine.selectGuess("low-in", true);
        else if (ev.key === "4") engine.selectGuess("low-out", true);
      } else if (phase === "abs-ready" && (ev.key === "a" || ev.key === "A" || ev.key === "Enter")) {
        engine.triggerAbsChallenge();
      } else if ((phase === "pitch2" || phase === "swing-window") && ev.code === "Space") {
        ev.preventDefault();
        engine.triggerSwing();
      } else if (ev.key === "r" || ev.key === "R") {
        engine.reset();
      }
    });

    engine.start();
    root.setAttribute("data-ready", "true");
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
