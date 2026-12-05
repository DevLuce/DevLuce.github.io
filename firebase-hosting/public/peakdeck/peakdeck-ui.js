/* PeakDeck Web Demo UI Controller (EN / KO bilingual, strict DOM/SVG creation) */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var Engine = window.PeakDeckEngine;
  if (!Engine) return;

  var root = document.getElementById("peakdeck-demo");
  if (!root) return;
  function resolveLang(raw) {
    var l = String(raw || "en").toLowerCase();
    if (l.indexOf("ko") === 0) return "ko";
    if (l.indexOf("ja") === 0) return "ja";
    if (l.indexOf("es") === 0) return "es";
    if (l.indexOf("de") === 0) return "de";
    if (l.indexOf("zh") === 0) return "zh-hant";
    return "en";
  }

  var lang = resolveLang(root.getAttribute("data-lang") || document.documentElement.lang);

  var COPY = {
    en: {
      dailyPrefix: "Daily #",
      scorePrefix: "Score ",
      chainSuffix: " Chain",
      undoLabel: "Undo",
      wildLabel: "Wild",
      win: function (score, streak, stock) {
        return "Peaks Cleared! Score " + score + " · Max Chain " + streak + " · Stock Left " + stock;
      },
      stuck: "No moves left — tap Restart Daily Seed to retry this 100% solvable fair deal!",
    },
    ko: {
      dailyPrefix: "데일리 #",
      scorePrefix: "점수 ",
      chainSuffix: " 연쇄",
      undoLabel: "되돌리기",
      wildLabel: "와일드",
      win: function (score, streak, stock) {
        return "피크 클리어! 점수 " + score + " · 최대 연쇄 " + streak + " · 잔여 스톡 " + stock;
      },
      stuck: "이동할 카드가 없습니다 — '데일리 다시 풀기'를 눌러 100% 해답 보장 공정 덱에 재도전하세요!",
    },
    ja: {
      dailyPrefix: "デイリー #",
      scorePrefix: "スコア ",
      chainSuffix: " 連鎖",
      undoLabel: "やり直し",
      wildLabel: "ワイルド",
      win: function (score, streak, stock) {
        return "ピーククリア！スコア " + score + " · 最大連鎖 " + streak + " · 残りストック " + stock;
      },
      stuck: "動かせるカードがありません — 「デイリー再挑戦」で100%解法保証デッキに再挑戦しよう！",
    },
    es: {
      dailyPrefix: "Diario #",
      scorePrefix: "Puntos ",
      chainSuffix: " Racha",
      undoLabel: "Deshacer",
      wildLabel: "Comodín",
      win: function (score, streak, stock) {
        return "¡Picos despejados! Puntos " + score + " · Racha máx. " + streak + " · Mazo " + stock;
      },
      stuck: "Sin movimientos — toca Reiniciar Reto Diario para reintentar esta baraja 100 % resoluble.",
    },
    de: {
      dailyPrefix: "Tages-Seed #",
      scorePrefix: "Punkte ",
      chainSuffix: " Kombo",
      undoLabel: "Zurück",
      wildLabel: "Joker",
      win: function (score, streak, stock) {
        return "Gipfel geräumt! Punkte " + score + " · Max-Kombo " + streak + " · Stapel " + stock;
      },
      stuck: "Keine Züge mehr — tippe auf Tages-Seed neu starten für einen neuen Versuch dieses 100 % lösbaren Decks!",
    },
    "zh-hant": {
      dailyPrefix: "每日 #",
      scorePrefix: "分數 ",
      chainSuffix: " 連擊",
      undoLabel: "復原",
      wildLabel: "萬用牌",
      win: function (score, streak, stock) {
        return "三峰全清！分數 " + score + " · 最高連擊 " + streak + " · 剩餘底牌 " + stock;
      },
      stuck: "已無可出卡牌 — 點擊「重玩每日種子」再次挑戰這副 100% 必有解的公平牌局！",
    },
  };
  var t = COPY[lang] || COPY.en;

  function rankLabel(r) {
    return r === 1 ? "A" : r === 11 ? "J" : r === 12 ? "Q" : r === 13 ? "K" : String(r);
  }

  function suitColor(suit, fourColor) {
    if (suit === "spades") return "#1E1916";
    if (suit === "hearts") return "#C4321C";
    if (suit === "diamonds") return fourColor ? "#1D4E89" : "#C4321C";
    return fourColor ? "#1E6B47" : "#1E1916";
  }

  function createSuitSvg(suit, size, fourColor) {
    var col = suitColor(suit, fourColor);
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    if (suit === "diamonds") {
      var poly = document.createElementNS(SVG_NS, "polygon");
      poly.setAttribute("fill", col);
      poly.setAttribute("points", "12,2.2 20.4,12 12,21.8 3.6,12");
      svg.appendChild(poly);
    } else {
      var p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("fill", col);
      if (suit === "spades") {
        p.setAttribute("d", "M12 2C9.2 6.2 4 9.5 4 13.7C4 16.4 6.1 18.2 8.5 18.2C9.9 18.2 10.9 17.6 11.4 16.9L10.2 21.5H13.8L12.6 16.9C13.1 17.6 14.1 18.2 15.5 18.2C17.9 18.2 20 16.4 20 13.7C20 9.5 14.8 6.2 12 2Z");
      } else if (suit === "hearts") {
        p.setAttribute("d", "M12 21.2C11.7 21.2 11.4 21.1 11.1 20.9C6.3 17.2 3.5 13.9 3.5 9.8C3.5 6.5 6 4 9 4C10.6 4 11.5 4.8 12 5.7C12.5 4.8 13.4 4 15 4C18 4 20.5 6.5 20.5 9.8C20.5 13.9 17.7 17.2 12.9 20.9C12.6 21.1 12.3 21.2 12 21.2Z");
      } else {
        p.setAttribute("d", "M12 3.2C9.7 3.2 7.9 5 7.9 7.2C7.9 8.1 8.2 8.9 8.7 9.5C8.2 9.3 7.6 9.2 7 9.2C4.7 9.2 3 11 3 13.2C3 15.4 4.7 17.2 7 17.2C8.7 17.2 10.1 16.2 10.7 14.8L9.6 21.2H14.4L13.3 14.8C13.9 16.2 15.3 17.2 17 17.2C19.3 17.2 21 15.4 21 13.2C21 11 19.3 9.2 17 9.2C16.4 9.2 15.8 9.3 15.3 9.5C15.8 8.9 16.1 8.1 16.1 7.2C16.1 5 14.3 3.2 12 3.2Z");
      }
      svg.appendChild(p);
    }
    return svg;
  }

  function populateCardFace(container, rank, suit, fourColor, centerSize) {
    container.textContent = "";
    var top = document.createElement("div");
    top.className = "card-top";
    top.style.color = suitColor(suit, fourColor);
    var rSpan = document.createElement("span");
    rSpan.textContent = rankLabel(rank);
    top.appendChild(rSpan);
    top.appendChild(createSuitSvg(suit, 11, fourColor));

    var center = document.createElement("div");
    center.className = "card-center";
    center.appendChild(createSuitSvg(suit, centerSize, fourColor));

    container.appendChild(top);
    container.appendChild(center);
  }

  function setBtnLines(btn, line1, line2) {
    btn.textContent = "";
    btn.appendChild(document.createTextNode(line1));
    btn.appendChild(document.createElement("br"));
    btn.appendChild(document.createTextNode(line2));
  }

  var dailyKey = Engine.formatDailyKey(new Date());
  var fourColor = false;
  var state = null;

  function initGame() {
    var deal = Engine.generateDailyDeal(dailyKey);
    state = {
      deal: deal,
      layout: Engine.LAYOUTS[deal.layoutId],
      board: deal.board.map(function (c) { return Object.assign({}, c, { cleared: false }); }),
      stock: deal.stock.slice(),
      stockIndex: 0,
      waste: deal.waste.slice(),
      undoStack: [],
      score: 0,
      streak: 0,
      bestStreak: 0,
      meter: 0,
      wilds: 0,
      wildArmed: false,
      freeUndos: 3,
    };
    document.getElementById("daily-title").textContent = t.dailyPrefix + dailyKey + " · " + deal.layoutId.replace("_", " ");
    render();
  }

  function isExposed(slotIndex) {
    if (state.board[slotIndex].cleared) return false;
    var coveredBy = state.layout.slots[slotIndex].coveredBy;
    for (var i = 0; i < coveredBy.length; i += 1) {
      if (!state.board[coveredBy[i]].cleared) return false;
    }
    return true;
  }

  function pushUndo() {
    state.undoStack.push({
      cleared: state.board.map(function (c) { return c.cleared; }),
      stockIndex: state.stockIndex,
      waste: state.waste.slice(),
      score: state.score,
      streak: state.streak,
      bestStreak: state.bestStreak,
      meter: state.meter,
      wilds: state.wilds,
    });
  }

  function playCard(idx) {
    if (!isExposed(idx)) return;
    var card = state.board[idx];
    var top = state.waste[state.waste.length - 1];
    var match = Engine.isRankAdjacent(card.rank, top.rank);
    var usedWild = false;
    if (!match) {
      if (!state.wildArmed || state.wilds <= 0) return;
      usedWild = true;
    }
    pushUndo();
    card.cleared = true;
    state.waste.push({ cardId: card.cardId, rank: card.rank, suit: card.suit });
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.score += 100 * state.streak + (card.row === 0 ? 500 : 0);
    if (usedWild) {
      state.wilds -= 1;
      state.wildArmed = false;
    }
    state.meter += 1;
    if (state.meter >= 5) {
      state.meter = 0;
      if (state.wilds < 2) state.wilds += 1;
    }
    var left = state.board.filter(function (c) { return !c.cleared; }).length;
    if (left === 0) {
      state.score += (state.stock.length - state.stockIndex) * 300;
    }
    render();
  }

  function drawStock() {
    if (state.stockIndex >= state.stock.length) return;
    pushUndo();
    state.waste.push(state.stock[state.stockIndex]);
    state.stockIndex += 1;
    state.streak = 0;
    state.meter = 0;
    state.wildArmed = false;
    render();
  }

  function undo() {
    if (state.undoStack.length === 0 || state.freeUndos <= 0) return;
    var snap = state.undoStack.pop();
    for (var i = 0; i < state.board.length; i += 1) {
      state.board[i].cleared = snap.cleared[i];
    }
    state.stockIndex = snap.stockIndex;
    state.waste = snap.waste;
    state.score = snap.score;
    state.streak = snap.streak;
    state.bestStreak = snap.bestStreak;
    state.meter = snap.meter;
    state.wilds = snap.wilds;
    state.freeUndos -= 1;
    state.wildArmed = false;
    render();
  }

  function render() {
    var boardEl = document.getElementById("board");
    boardEl.textContent = "";
    var top = state.waste[state.waste.length - 1];
    var anyMove = false;
    var remainingCards = 0;

    state.board.forEach(function (card) {
      if (card.cleared) return;
      remainingCards += 1;
      var exposed = isExposed(card.slotIndex);
      var playable = exposed && (Engine.isRankAdjacent(card.rank, top.rank) || (state.wildArmed && state.wilds > 0));
      if (exposed && Engine.isRankAdjacent(card.rank, top.rank)) anyMove = true;

      var el = document.createElement(exposed ? "button" : "div");
      if (exposed) el.type = "button";
      el.className = "card " + (exposed ? "face" : "back") + (playable ? " playable" : "");
      el.style.left = Math.floor(card.col * 52) + "px";
      el.style.top = Math.floor(card.row * 34) + "px";
      el.style.zIndex = String(card.row * 10 + (playable ? 5 : 1));
      if (exposed) {
        populateCardFace(el, card.rank, card.suit, fourColor, 21);
        el.setAttribute("aria-label", rankLabel(card.rank) + " of " + card.suit);
        el.addEventListener("click", function () { playCard(card.slotIndex); });
      }
      boardEl.appendChild(el);
    });

    populateCardFace(document.getElementById("waste-slot"), top.rank, top.suit, fourColor, 22);

    var stockLeft = state.stock.length - state.stockIndex;
    var stockBtn = document.getElementById("stock-btn");
    stockBtn.className = "pile-btn" + (stockLeft === 0 ? " empty" : "");
    document.getElementById("stock-count").textContent = String(stockLeft);

    document.getElementById("score-readout").textContent = t.scorePrefix + state.score.toLocaleString("en-US");
    document.getElementById("streak-text").textContent = state.streak + t.chainSuffix;
    var dots = document.getElementById("streak-dots").children;
    for (var d = 0; d < dots.length; d += 1) {
      dots[d].className = "dot" + (d < state.meter ? " on" : "");
    }
    setBtnLines(document.getElementById("undo-btn"), "↺ " + state.freeUndos, t.undoLabel);
    var wildBtn = document.getElementById("wild-btn");
    setBtnLines(wildBtn, "★ " + state.wilds + "/2", t.wildLabel);
    wildBtn.className = "ctrl-btn" + (state.wildArmed ? " active" : "");

    var statusEl = document.getElementById("status-msg");
    if (remainingCards === 0) {
      statusEl.textContent = t.win(state.score.toLocaleString("en-US"), state.bestStreak, stockLeft);
      statusEl.className = "status-msg show";
    } else if (stockLeft === 0 && !anyMove && state.wilds === 0) {
      statusEl.textContent = t.stuck;
      statusEl.className = "status-msg show";
    } else {
      statusEl.className = "status-msg";
    }
  }

  document.getElementById("stock-btn").addEventListener("click", drawStock);
  document.getElementById("undo-btn").addEventListener("click", undo);
  document.getElementById("wild-btn").addEventListener("click", function () {
    if (state.wilds > 0) {
      state.wildArmed = !state.wildArmed;
      render();
    }
  });
  document.getElementById("four-color-toggle").addEventListener("change", function (e) {
    fourColor = e.target.checked;
    render();
  });
  document.getElementById("restart-btn").addEventListener("click", initGame);

  initGame();
})();
