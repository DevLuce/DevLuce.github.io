/**
 * NeatLoop Official Web Room Cleaning Schedule Generator UI
 * 100% XSS-safe DOM rendering (textContent + createElement only; zero raw HTML injection).
 * Powered by window.NeatLoopNL1 (neatloop-nl1.js).
 */
(function () {
  'use strict';

  var root = document.getElementById('neatloop-generator');
  var NL1 = window.NeatLoopNL1;
  if (!root || !NL1) return;

  var I18N = {
    en: {
      copiedMsg: 'NL1 schedule code copied! Paste in NeatLoop -> Settings -> Import NL1 Code.',
      copyFailMsg: 'Copy failed. Select the NL1 code box above and copy manually.',
      summaryTpl: '{rooms} rooms \u00b7 {tasks} tasks \u00b7 {mins} total estimated min',
      daysSuffix: 'd cycle',
      minSuffix: 'min',
      cycleAriaPrefix: 'Cycle days for ',
    },
    ko: {
      copiedMsg: 'NL1 \ucf54\ub4dc\ub97c \ubcf5\uc0ac\ud588\uc5b4\uc694! NeatLoop \u2192 \uc124\uc815 \u2192 NL1 \ucf54\ub4dc \uac00\uc838\uc624\uae30\uc5d0 \ubd99\uc5ec\ub123\uc73c\uc138\uc694.',
      copyFailMsg: '\ubcf5\uc0ac\uc5d0 \uc2e4\ud328\ud588\uc5b4\uc694. \uc704 NL1 \ucf54\ub4dc \uc0c1\uc790\ub97c \uc9c1\uc811 \uc120\ud0dd\ud574 \ubcf5\uc0ac\ud574 \uc8fc\uc138\uc694.',
      summaryTpl: '{rooms}\uac1c \ubc29 \u00b7 {tasks}\uac1c \uacfc\uc81c \u00b7 \ucd1d \uc57d {mins}\ubd84',
      daysSuffix: '\uc77c \uc8fc\uae30',
      minSuffix: '\ubd84',
      cycleAriaPrefix: '\uccad\uc18c \uc8fc\uae30(\uc77c) - ',
    },
  };

  var params = new URLSearchParams(window.location.search);
  var attrLang = root.getAttribute('data-lang');
  var queryLang = params.get('lang');
  var lang = queryLang === 'ko' || (!queryLang && attrLang === 'ko') ? 'ko' : 'en';
  var dict = I18N[lang] || I18N.en;

  var activePreset = 'studio';
  var presetParam = params.get('preset');
  if (presetParam === 'studio' || presetParam === 'couple' || presetParam === 'family') {
    activePreset = presetParam;
  }
  var payload = NL1.buildPresetNl1Payload(activePreset);

  var roomsContainer = document.getElementById('rooms-container');
  var outputEl = document.getElementById('nl1-output');
  var summaryEl = document.getElementById('summary-line');
  var deepLinkEl = document.getElementById('deeplink-btn');
  var copyBtn = document.getElementById('copy-btn');
  var statusEl = document.getElementById('copy-status');
  var presetButtons = Array.prototype.slice.call(document.querySelectorAll('.preset-btn'));

  function syncPresetButtons() {
    presetButtons.forEach(function (btn) {
      var isMatch = btn.getAttribute('data-preset') === activePreset;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  function updateCodeOutput() {
    var code = NL1.encodeNl1Payload(payload);
    if (outputEl) outputEl.value = code;
    if (deepLinkEl) deepLinkEl.setAttribute('href', NL1.buildNl1DeepLink(code));

    var totalTasks = 0;
    var totalMins = 0;
    payload.r.forEach(function (rm) {
      totalTasks += rm.t.length;
      rm.t.forEach(function (t) {
        totalMins += t[2];
      });
    });

    if (summaryEl) {
      summaryEl.textContent = dict.summaryTpl
        .replace('{rooms}', String(payload.r.length))
        .replace('{tasks}', String(totalTasks))
        .replace('{mins}', String(totalMins));
    }
  }

  function renderRooms() {
    if (!roomsContainer) return;
    while (roomsContainer.firstChild) {
      roomsContainer.removeChild(roomsContainer.firstChild);
    }

    payload.r.forEach(function (room, rIdx) {
      var box = document.createElement('div');
      box.className = 'room-box';

      var head = document.createElement('div');
      head.className = 'room-head';
      var roomLabel = (NL1.ROOM_LABELS[room.k] && NL1.ROOM_LABELS[room.k][lang]) || room.k;
      head.textContent = roomLabel + ' (' + String(room.t.length) + ')';
      box.appendChild(head);

      room.t.forEach(function (tuple, tIdx) {
        var line = document.createElement('div');
        line.className = 'task-line';

        var spec = NL1.STANDARD_TASKS[tuple[0]];
        var taskName = (spec && spec[lang]) || tuple[0];

        var nameEl = document.createElement('span');
        nameEl.textContent = taskName;

        var cycleWrap = document.createElement('label');
        var cycleInput = document.createElement('input');
        cycleInput.type = 'number';
        cycleInput.min = '1';
        cycleInput.max = '365';
        cycleInput.value = String(tuple[1]);
        cycleInput.setAttribute('aria-label', dict.cycleAriaPrefix + taskName);
        cycleInput.addEventListener('input', function () {
          var v = parseInt(cycleInput.value, 10);
          if (Number.isFinite(v) && v >= 1 && v <= 365) {
            payload.r[rIdx].t[tIdx][1] = v;
            updateCodeOutput();
            if (statusEl) statusEl.textContent = '';
          }
        });

        var cycleUnit = document.createElement('span');
        cycleUnit.textContent = dict.daysSuffix;
        cycleWrap.appendChild(cycleInput);
        cycleWrap.appendChild(cycleUnit);

        var minTag = document.createElement('span');
        minTag.className = 'task-mins';
        minTag.textContent = String(tuple[2]) + dict.minSuffix;

        line.appendChild(nameEl);
        line.appendChild(cycleWrap);
        line.appendChild(minTag);
        box.appendChild(line);
      });

      roomsContainer.appendChild(box);
    });
  }

  presetButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nextPreset = btn.getAttribute('data-preset') || 'studio';
      activePreset = nextPreset;
      payload = NL1.buildPresetNl1Payload(activePreset);
      syncPresetButtons();
      renderRooms();
      updateCodeOutput();
      if (statusEl) statusEl.textContent = '';
    });
  });

  if (copyBtn && outputEl) {
    copyBtn.addEventListener('click', function () {
      var code = outputEl.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(
          function () {
            if (statusEl) statusEl.textContent = dict.copiedMsg;
          },
          function () {
            outputEl.select();
            try {
              document.execCommand('copy');
              if (statusEl) statusEl.textContent = dict.copiedMsg;
            } catch (_err) {
              if (statusEl) statusEl.textContent = dict.copyFailMsg;
            }
          }
        );
      } else {
        outputEl.select();
        try {
          document.execCommand('copy');
          if (statusEl) statusEl.textContent = dict.copiedMsg;
        } catch (_err) {
          if (statusEl) statusEl.textContent = dict.copyFailMsg;
        }
      }
    });
  }

  syncPresetButtons();
  renderRooms();
  updateCodeOutput();
})();
