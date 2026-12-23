/* LoadRack Shared Routine Web Fallback (/loadrack/routine/ & /loadrack/ko/routine/)
 * Strictly safe DOM creation via textContent only (zero HTML string injection).
 */
(function () {
  "use strict";

  var root = document.getElementById("lr-routine-preview");
  if (!root) return;

  var isKo = String(document.documentElement.lang || "en").toLowerCase().indexOf("ko") === 0;
  var params = new URLSearchParams(window.location.search);
  var rawCode = (params.get("d") || "").trim();

  var COPY = isKo
    ? {
        sharedReady: "공유된 LoadRack 루틴 코드가 감지되었습니다",
        defaultTitle: "LoadRack 공유 루틴",
        defaultSub: "앱이 설치되어 있다면 아래 버튼으로 바로 불러오고, 미설치 상태라면 App Store 또는 Google Play에서 LoadRack을 설치한 뒤 링크를 다시 열어주세요.",
        openApp: "LoadRack 앱에서 루틴 열기",
        copyCode: "루틴 코드 복사",
        copied: "루틴 코드를 복사했습니다",
        exercisesLabel: "포함 종목",
        setsUnit: "세트",
      }
    : {
        sharedReady: "Shared LoadRack routine detected",
        defaultTitle: "LoadRack Shared Routine",
        defaultSub: "If LoadRack is installed, open this routine directly in the app. Otherwise install LoadRack on the App Store or Google Play and tap the link again.",
        openApp: "Open Routine in LoadRack",
        copyCode: "Copy Routine Code",
        copied: "Routine code copied",
        exercisesLabel: "Exercises",
        setsUnit: "sets",
      };

  function decodeBase64Url(input) {
    if (!input || input.length > 4096) return null;
    if (!/^[A-Za-z0-9\-_]+={0,2}$/.test(input)) return null;
    try {
      var padded = input.replace(/-/g, "+").replace(/_/g, "/");
      while (padded.length % 4 !== 0) padded += "=";
      var bin = window.atob(padded);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i += 1) {
        bytes[i] = bin.charCodeAt(i);
      }
      var text = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
      var parsed = JSON.parse(text);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  var decoded = rawCode ? decodeBase64Url(rawCode) : null;
  var routineTitle =
    decoded && typeof decoded.n === "string" && decoded.n.trim()
      ? decoded.n.trim().slice(0, 64)
      : decoded && typeof decoded.name === "string" && decoded.name.trim()
        ? decoded.name.trim().slice(0, 64)
        : COPY.defaultTitle;

  var items = [];
  var rawList = decoded && Array.isArray(decoded.e) ? decoded.e : decoded && Array.isArray(decoded.exercises) ? decoded.exercises : [];
  for (var i = 0; i < Math.min(rawList.length, 12); i += 1) {
    var entry = rawList[i];
    if (typeof entry === "string" && entry.trim()) {
      items.push(entry.trim().slice(0, 60));
    } else if (entry && typeof entry === "object") {
      var nm = typeof entry.n === "string" ? entry.n : typeof entry.name === "string" ? entry.name : typeof entry.id === "string" ? entry.id : "";
      var sets = Number(entry.s || entry.sets || 0);
      if (nm.trim()) {
        items.push(sets > 0 ? nm.trim().slice(0, 50) + " · " + String(sets) + " " + COPY.setsUnit : nm.trim().slice(0, 60));
      }
    }
  }

  while (root.firstChild) root.removeChild(root.firstChild);

  var card = document.createElement("div");
  card.className = "callout callout--red";

  var titleEl = document.createElement("strong");
  titleEl.textContent = rawCode ? routineTitle + " — " + COPY.sharedReady : COPY.defaultTitle;
  card.appendChild(titleEl);

  var descEl = document.createElement("p");
  descEl.style.margin = "8px 0 0";
  descEl.textContent = COPY.defaultSub;
  card.appendChild(descEl);

  if (items.length > 0) {
    var listLabel = document.createElement("p");
    listLabel.style.margin = "12px 0 6px";
    listLabel.style.fontWeight = "700";
    listLabel.textContent = COPY.exercisesLabel;
    card.appendChild(listLabel);

    var ul = document.createElement("ul");
    ul.style.margin = "0 0 12px";
    ul.style.paddingLeft = "20px";
    items.forEach(function (label) {
      var li = document.createElement("li");
      li.textContent = label;
      ul.appendChild(li);
    });
    card.appendChild(ul);
  }

  if (rawCode) {
    var btnRow = document.createElement("div");
    btnRow.className = "btn-group";
    btnRow.style.marginTop = "14px";

    var openBtn = document.createElement("a");
    openBtn.className = "btn btn--primary";
    openBtn.setAttribute("href", "loadrack://routine?d=" + encodeURIComponent(rawCode));
    openBtn.textContent = COPY.openApp;
    btnRow.appendChild(openBtn);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn--secondary";
      copyBtn.textContent = COPY.copyCode;
      copyBtn.addEventListener("click", function () {
        navigator.clipboard.writeText("loadrack://routine?d=" + encodeURIComponent(rawCode)).then(function () {
          copyBtn.textContent = COPY.copied;
        });
      });
      btnRow.appendChild(copyBtn);
    }

    card.appendChild(btnRow);
  }

  root.appendChild(card);
})();
