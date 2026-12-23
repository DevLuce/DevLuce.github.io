/* BlindSlot Interactive 2-Mode Web Tool UI (6 Languages · Safe DOM APIs Only · Zero Server Uploads)
 * Mode 1: Daily Blind 5 + ?d= Offline Same-Order Rebuttal Challenge Player + 1-Swap Rescue
 * Mode 2: 16-Bracket Tournament + 1-Tap S-D Tier List + Local 9:16 Risograph PNG Poster Export
 */
(function () {
  "use strict";

  var THEME_KEY = "blindslot-theme";

  function applyTheme(theme) {
    var root = document.documentElement;
    var isDark = theme === "dark";
    if (isDark) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#111521" : "#F7F3EA");
    var btns = document.querySelectorAll('[data-role="theme-toggle"]');
    for (var i = 0; i < btns.length; i += 1) {
      btns[i].setAttribute("aria-pressed", isDark ? "true" : "false");
    }
  }

  function initThemeToggle() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch (_e) {
      saved = null;
    }
    applyTheme(saved === "dark" ? "dark" : "light");
    var btns = document.querySelectorAll('[data-role="theme-toggle"]');
    for (var i = 0; i < btns.length; i += 1) {
      btns[i].addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          window.localStorage.setItem(THEME_KEY, next);
        } catch (_e) {}
      });
    }
  }

  var STRINGS = {
    en: {
      dailyPrefix: "DAILY",
      dailyOption: "Today's Daily Blind 5",
      localGroup: "Regional Decks",
      globalGroup: "40 Global Decks",
      randomBtn: "Random 5",
      swapBtn: "Swap 1\u00d7",
      swapUsed: "Swapped",
      swapHint1: "Swap mode: tap 2 locked slots to switch them.",
      swapHint2: "Now tap a second locked slot to swap.",
      swapCancel: "Cancel",
      cardCounter: "CARD",
      rolling: "MYSTERY DRAW",
      doneTag: "COMPLETE",
      tapSlotHint: "Tap any empty slot below to lock this card in place.",
      allLockedHint: "All slots locked! Check your result & challenge friends below.",
      emptySlotPrefix: "Tap to place at #",
      lockedTag: "LOCKED",
      codeLabel: "Have a friend's ?d= rebuttal link or code?",
      codePlaceholder: "Paste ?d=... link or challenge code",
      codeAccept: "Accept Challenge",
      codeInvalid: "Invalid challenge code. Paste a full ?d= link or valid BlindSlot code.",
      codeLoaded: "Friend challenge loaded — same deck & exact same draw order!",
      challengeBanner: "FRIEND REBUTTAL CHALLENGE — Exact same order!",
      challengeClear: "Exit Challenge",
      matchHeading: "MATCH",
      matchStats: "{exact} exact \u00b7 {near} adjacent",
      myTop: "MY #1",
      friendTop: "FRIEND #1",
      resultBlindTitle: "Your Blind Ranking",
      resultBracketTitle: "Tournament Champion",
      viewRank: "Rank List",
      viewTier: "S\u2013D Tier List",
      copyLink: "Copy ?d= Rebuttal Link",
      copiedLink: "Rebuttal link copied!",
      downloadPng: "Download PNG Poster",
      playAgain: "Play Again",
      tryBracket: "Try 16-Bracket",
      skinLabel: "Poster:",
      skinLight: "Cotton Ivory",
      skinDark: "Indigo Press",
      hotTake: "HOT TAKE — WHAT'S YOUR #1?",
      round16: "ROUND OF 16",
      round8: "QUARTERFINALS",
      round4: "SEMIFINALS",
      round2: "GRAND FINAL",
      matchLabel: "MATCH",
      pickKeyA: "PICK A",
      pickKeyB: "PICK B",
      customToggle: "Custom Items",
      customTitlePh: "Custom deck title (optional)",
      customItemsPh: "Enter 4 to 16 items, one per line...",
      customStart: "Start Custom Bracket",
      customError: "Enter at least 4 non-empty lines (up to 16 items).",
      newBracket: "Shuffle Bracket",
      emptyTier: "\u2014",
      championLabel: "CHAMPION",
      slotsUnit: "{count} SLOTS",
      customDefaultTitle: "Custom Bracket",
      posterDailyTag: "DAILY BLIND 5 // #{num}",
      posterBlindRankTag: "BLIND {count} // RANKING",
      posterBlindTierTag: "BLIND {count} // S\u2013D TIERS",
      posterBracketRankTag: "{size}-BRACKET // CHAMPION",
      posterBracketTierTag: "{size}-BRACKET // S\u2013D TIERS",
      posterFooterNote: "OFFLINE BLIND RANKING",
      playStoreCta: "Play 45 Decks Offline — Google Play"
    },
    ko: {
      dailyPrefix: "오늘의",
      dailyOption: "오늘의 Daily Blind 5",
      localGroup: "한국 특화 덱",
      globalGroup: "글로벌 40덱",
      randomBtn: "랜덤 5장",
      swapBtn: "1회 스왑",
      swapUsed: "스왑 완료",
      swapHint1: "스왑 모드: 맞바꿀 확정 슬롯 2개를 차례로 탭하세요.",
      swapHint2: "맞바꿀 두 번째 확정 슬롯을 탭하세요.",
      swapCancel: "취소",
      cardCounter: "카드",
      rolling: "블라인드 추첨",
      doneTag: "완료",
      tapSlotHint: "아래 빈 슬롯을 탭해 이 카드의 순위를 즉시 확정하세요.",
      allLockedHint: "순위 완성! 아래에서 S–D 티어표와 친구 반박 링크를 확인하세요.",
      emptySlotPrefix: "탭해서 배치 · #",
      lockedTag: "확정",
      codeLabel: "친구가 보낸 ?d= 반박 링크나 코드가 있나요?",
      codePlaceholder: "?d=... 링크 또는 반박 챌린지 코드 붙여넣기",
      codeAccept: "반박 도전",
      codeInvalid: "유효하지 않은 챌린지 코드입니다. ?d= 링크나 코드를 확인해 주세요.",
      codeLoaded: "친구 반박 챌린지 로드 완료 — 똑같은 덱과 순서로 대결하세요!",
      challengeBanner: "친구 반박 챌린지 진행 중 — 100% 동일한 순서!",
      challengeClear: "챌린지 종료",
      matchHeading: "일치율",
      matchStats: "정확 일치 {exact}개 \u00b7 1칸 차이 {near}개",
      myTop: "내 1위",
      friendTop: "친구 1위",
      resultBlindTitle: "완성된 블라인드 순위",
      resultBracketTitle: "토너먼트 최종 우승",
      viewRank: "순위표",
      viewTier: "S–D 티어표",
      copyLink: "?d= 반박 링크 복사",
      copiedLink: "반박 링크를 복사했습니다!",
      downloadPng: "PNG 포스터 저장",
      playAgain: "다시 플레이",
      tryBracket: "16강 월드컵 해보기",
      skinLabel: "포스터:",
      skinLight: "코튼 아이보리",
      skinDark: "인디고 프레스",
      hotTake: "너라면 1위는 누구?",
      round16: "16강전",
      round8: "8강전",
      round4: "4강전",
      round2: "결승전",
      matchLabel: "매치",
      pickKeyA: "A 선택",
      pickKeyB: "B 선택",
      customToggle: "직접 입력",
      customTitlePh: "커스텀 월드컵 제목 (선택)",
      customItemsPh: "4~16개 항목을 한 줄에 하나씩 입력하세요...",
      customStart: "커스텀 월드컵 시작",
      customError: "최소 4개 이상의 항목을 줄바꿈으로 입력해 주세요 (최대 16개).",
      newBracket: "새 대진표",
      emptyTier: "\u2014",
      championLabel: "우승",
      slotsUnit: "{count}칸",
      customDefaultTitle: "커스텀 월드컵",
      posterDailyTag: "오늘의 블라인드 5 // #{num}",
      posterBlindRankTag: "블라인드 {count} // 순위표",
      posterBlindTierTag: "블라인드 {count} // S\u2013D 티어표",
      posterBracketRankTag: "{size}강 토너먼트 // 우승",
      posterBracketTierTag: "{size}강 토너먼트 // S\u2013D 티어표",
      posterFooterNote: "오프라인 블라인드 랭킹",
      playStoreCta: "Google Play에서 45종 덱 오프라인 플레이"
    },
    ja: {
      dailyPrefix: "今日の",
      dailyOption: "今日の Daily Blind 5",
      localGroup: "日本ローカルデッキ",
      globalGroup: "グローバル40デッキ",
      randomBtn: "ランダム5枚",
      swapBtn: "1回入替",
      swapUsed: "入替済",
      swapHint1: "入替モード：確定済みの枠を2つタップして入れ替えます。",
      swapHint2: "入れ替える2つ目の枠をタップしてください。",
      swapCancel: "キャンセル",
      cardCounter: "カード",
      rolling: "ブラインド抽選",
      doneTag: "完了",
      tapSlotHint: "下の空いているスロットをタップして順位を確定してください。",
      allLockedHint: "全スロット確定！下でティア表と友達対戦リンクを確認できます。",
      emptySlotPrefix: "タップして配置 #",
      lockedTag: "確定",
      codeLabel: "友達の ?d= 対戦リンクやコードがありますか？",
      codePlaceholder: "?d=... リンクまたは対戦コードを貼り付け",
      codeAccept: "同じ順番で挑戦",
      codeInvalid: "無効な対戦コードです。正しい ?d= リンクを貼り付けてください。",
      codeLoaded: "友達の対戦コードを読み込みました — 同じ順番で勝負！",
      challengeBanner: "同一シード対戦中 — 友達と完全に同じ順番！",
      challengeClear: "対戦終了",
      matchHeading: "一致率",
      matchStats: "完全一致 {exact} \u00b7 隣接 {near}",
      myTop: "自分の1位",
      friendTop: "友達の1位",
      resultBlindTitle: "完成したブラインド順位",
      resultBracketTitle: "トーナメント王者",
      viewRank: "順位表",
      viewTier: "S〜Dティア表",
      copyLink: "?d= 対戦リンクをコピー",
      copiedLink: "対戦リンクをコピーしました！",
      downloadPng: "PNGポスター保存",
      playAgain: "もう一度遊ぶ",
      tryBracket: "16強大会を試す",
      skinLabel: "ポスター:",
      skinLight: "コットン",
      skinDark: "インディゴ",
      hotTake: "あなたなら1位はどれ？",
      round16: "16強戦",
      round8: "準々決勝",
      round4: "準決勝",
      round2: "決勝戦",
      matchLabel: "第",
      pickKeyA: "Aを選ぶ",
      pickKeyB: "Bを選ぶ",
      customToggle: "自由入力",
      customTitlePh: "カスタム大会タイトル（任意）",
      customItemsPh: "4〜16項目を1行に1つずつ入力...",
      customStart: "カスタム大会を開始",
      customError: "4行以上の項目を入力してください（最大16項目）。",
      newBracket: "シャッフル",
      emptyTier: "\u2014",
      championLabel: "優勝",
      slotsUnit: "{count}枠",
      customDefaultTitle: "カスタム大会",
      posterDailyTag: "今日のブラインド5 // #{num}",
      posterBlindRankTag: "ブラインド{count} // 順位表",
      posterBlindTierTag: "ブラインド{count} // S\u301cDティア表",
      posterBracketRankTag: "{size}強大会 // 優勝",
      posterBracketTierTag: "{size}強大会 // S\u301cDティア表",
      posterFooterNote: "オフラインランキング",
      playStoreCta: "Google Playで45デッキをオフライン体験"
    },
    es: {
      dailyPrefix: "DIARIO",
      dailyOption: "Daily Blind 5 de hoy",
      localGroup: "Mazos locales",
      globalGroup: "40 mazos globales",
      randomBtn: "5 al azar",
      swapBtn: "Cambio 1\u00d7",
      swapUsed: "Cambiado",
      swapHint1: "Modo cambio: toca 2 puestos fijados para intercambiarlos.",
      swapHint2: "Ahora toca el segundo puesto fijado.",
      swapCancel: "Cancelar",
      cardCounter: "CARTA",
      rolling: "SORTEO CIEGO",
      doneTag: "LISTO",
      tapSlotHint: "Toca cualquier espacio libre abajo para fijar esta carta.",
      allLockedHint: "\u00a1Ranking listo! Revisa tu vista S–D y reta a tus amigos.",
      emptySlotPrefix: "Toca para puesto #",
      lockedTag: "FIJO",
      codeLabel: "\u00bfTienes un enlace ?d= o c\u00f3digo de un amigo?",
      codePlaceholder: "Pega un enlace ?d=... o c\u00f3digo de reto",
      codeAccept: "Aceptar reto",
      codeInvalid: "C\u00f3digo no v\u00e1lido. Pega un enlace ?d= completo o c\u00f3digo v\u00e1lido.",
      codeLoaded: "\u00a1Reto cargado — mismo mazo y exactamente el mismo orden!",
      challengeBanner: "RETO DE AMIGO — \u00a1Exactamente el mismo orden!",
      challengeClear: "Salir del reto",
      matchHeading: "COINCIDENCIA",
      matchStats: "{exact} exactos \u00b7 {near} cercanos",
      myTop: "MI #1",
      friendTop: "AMIGO #1",
      resultBlindTitle: "Tu Ranking Ciego",
      resultBracketTitle: "Campe\u00f3n del Torneo",
      viewRank: "Ranking",
      viewTier: "Tier List S–D",
      copyLink: "Copiar enlace ?d=",
      copiedLink: "\u00a1Enlace de reto copiado!",
      downloadPng: "Descargar PNG",
      playAgain: "Jugar otra vez",
      tryBracket: "Probar Torneo de 16",
      skinLabel: "P\u00f3ster:",
      skinLight: "Marfil",
      skinDark: "\u00cdndigo",
      hotTake: "\u00bfCU\u00c1L ES TU #1?",
      round16: "OCTAVOS (16)",
      round8: "CUARTOS",
      round4: "SEMIFINAL",
      round2: "GRAN FINAL",
      matchLabel: "DUELO",
      pickKeyA: "ELEGIR A",
      pickKeyB: "ELEGIR B",
      customToggle: "Lista propia",
      customTitlePh: "T\u00edtulo del torneo (opcional)",
      customItemsPh: "Escribe de 4 a 16 opciones, una por l\u00ednea...",
      customStart: "Iniciar torneo propio",
      customError: "Escribe al menos 4 l\u00edneas (m\u00e1ximo 16).",
      newBracket: "Nuevo cuadro",
      emptyTier: "\u2014",
      championLabel: "CAMPE\u00d3N",
      slotsUnit: "{count} PUESTOS",
      customDefaultTitle: "Torneo Propio",
      posterDailyTag: "BLIND 5 DEL D\u00cdA // #{num}",
      posterBlindRankTag: "CIEGO {count} // RANKING",
      posterBlindTierTag: "CIEGO {count} // TIERS S\u2013D",
      posterBracketRankTag: "TORNEO {size} // CAMPE\u00d3N",
      posterBracketTierTag: "TORNEO {size} // TIERS S\u2013D",
      posterFooterNote: "RANKING OFFLINE",
      playStoreCta: "Juega 45 mazos offline — Google Play"
    },
    de: {
      dailyPrefix: "TAGES",
      dailyOption: "Heutiges Daily Blind 5",
      localGroup: "Regionale Decks",
      globalGroup: "40 Globale Decks",
      randomBtn: "Zufall 5",
      swapBtn: "1\u00d7 Tausch",
      swapUsed: "Getauscht",
      swapHint1: "Tauschmodus: Tippe 2 belegte Pl\u00e4tze zum Tauschen an.",
      swapHint2: "Tippe jetzt den zweiten belegten Platz an.",
      swapCancel: "Abbrechen",
      cardCounter: "KARTE",
      rolling: "BLIND-ZIEHUNG",
      doneTag: "FERTIG",
      tapSlotHint: "Tippe unten auf einen freien Platz, um die Karte festzulegen.",
      allLockedHint: "Alle Pl\u00e4tze vergeben! Pr\u00fcfe deine S–D-Tier-List & fordere Freunde heraus.",
      emptySlotPrefix: "Tippen f\u00fcr Platz #",
      lockedTag: "FEST",
      codeLabel: "Hast du einen ?d=-Vergleichslink oder Code?",
      codePlaceholder: "?d=... Link oder Code einf\u00fcgen",
      codeAccept: "Code starten",
      codeInvalid: "Ung\u00fcltiger Code. F\u00fcge einen g\u00fcltigen ?d=-Link ein.",
      codeLoaded: "Freunde-Code geladen — gleiches Deck & gleiche Reihenfolge!",
      challengeBanner: "FREUNDE-DUELL — Exakt dieselbe Reihenfolge!",
      challengeClear: "Duell beenden",
      matchHeading: "TREFFER",
      matchStats: "{exact} exakt \u00b7 {near} nah dran",
      myTop: "MEINE #1",
      friendTop: "FREUND #1",
      resultBlindTitle: "Dein Blind Ranking",
      resultBracketTitle: "Turnier-Sieger",
      viewRank: "Rangliste",
      viewTier: "S–D Tier List",
      copyLink: "?d=-Link kopieren",
      copiedLink: "Vergleichslink kopiert!",
      downloadPng: "PNG-Poster laden",
      playAgain: "Nochmal",
      tryBracket: "16er-Turnier testen",
      skinLabel: "Poster:",
      skinLight: "Elfenbein",
      skinDark: "Indigo",
      hotTake: "WAS IST DEINE #1?",
      round16: "ACHTELFINALE",
      round8: "VIERTELFINALE",
      round4: "HALBFINALE",
      round2: "FINALE",
      matchLabel: "DUELL",
      pickKeyA: "A W\u00c4HLEN",
      pickKeyB: "B W\u00c4HLEN",
      customToggle: "Eigene Liste",
      customTitlePh: "Turniertitel (optional)",
      customItemsPh: "4 bis 16 Begriffe eingeben, einer je Zeile...",
      customStart: "Eigenes Turnier starten",
      customError: "Bitte mindestens 4 Zeilen eingeben (max. 16).",
      newBracket: "Neu mischen",
      emptyTier: "\u2014",
      championLabel: "SIEGER",
      slotsUnit: "{count} PL\u00c4TZE",
      customDefaultTitle: "Eigenes Turnier",
      posterDailyTag: "TAGES-BLIND 5 // #{num}",
      posterBlindRankTag: "BLIND {count} // RANGLISTE",
      posterBlindTierTag: "BLIND {count} // S\u2013D TIERS",
      posterBracketRankTag: "{size}ER-TURNIER // SIEGER",
      posterBracketTierTag: "{size}ER-TURNIER // S\u2013D TIERS",
      posterFooterNote: "OFFLINE-RANGLISTE",
      playStoreCta: "45 Decks offline spielen — Google Play"
    },
    "zh-hant": {
      dailyPrefix: "每日",
      dailyOption: "今日 Daily Blind 5",
      localGroup: "在地精選牌組",
      globalGroup: "40 款全球牌組",
      randomBtn: "隨機 5 張",
      swapBtn: "交換 1 次",
      swapUsed: "已交換",
      swapHint1: "交換模式：依序點擊 2 個已鎖定順位進行互換。",
      swapHint2: "請點擊第二個要互換的已鎖定順位。",
      swapCancel: "取消",
      cardCounter: "卡片",
      rolling: "盲抽進行中",
      doneTag: "完成",
      tapSlotHint: "點擊下方任一空位，立即蓋章鎖定名次。",
      allLockedHint: "排位完成！在下方查看 S–D 層級表或分享同序反駁連結。",
      emptySlotPrefix: "點擊排入第 #",
      lockedTag: "鎖定",
      codeLabel: "收到好友的 ?d= 反駁連結或挑戰代碼？",
      codePlaceholder: "貼上 ?d=... 連結或挑戰代碼",
      codeAccept: "接受挑戰",
      codeInvalid: "無效的挑戰代碼，請貼上完整的 ?d= 連結或有效代碼。",
      codeLoaded: "已載入好友挑戰 — 相同牌組、完全相同的抽卡順序！",
      challengeBanner: "好友同序反駁挑戰 — 100% 相同出牌順序！",
      challengeClear: "結束挑戰",
      matchHeading: "一致率",
      matchStats: "完全一致 {exact} 項 \u00b7 相鄰 {near} 項",
      myTop: "我的第 1 名",
      friendTop: "好友第 1 名",
      resultBlindTitle: "你的盲排結果",
      resultBracketTitle: "錦標賽總冠軍",
      viewRank: "排行榜",
      viewTier: "S–D 層級表",
      copyLink: "複製 ?d= 反駁連結",
      copiedLink: "已複製好友反駁連結！",
      downloadPng: "下載 PNG 海報",
      playAgain: "再玩一次",
      tryBracket: "挑戰 16 強錦標賽",
      skinLabel: "海報樣式:",
      skinLight: "棉紙米白",
      skinDark: "靛藍印刷",
      hotTake: "換你排，第 1 名是誰？",
      round16: "16 強賽",
      round8: "8 強賽",
      round4: "4 強賽",
      round2: "總決賽",
      matchLabel: "對決",
      pickKeyA: "選擇 A",
      pickKeyB: "選擇 B",
      customToggle: "自訂項目",
      customTitlePh: "自訂錦標賽名稱（選填）",
      customItemsPh: "每行輸入 1 個項目（4 至 16 項）...",
      customStart: "開始自訂錦標賽",
      customError: "請輸入至少 4 個項目（最多 16 項）。",
      newBracket: "重新洗牌",
      emptyTier: "\u2014",
      championLabel: "冠軍",
      slotsUnit: "{count} 格",
      customDefaultTitle: "自訂錦標賽",
      posterDailyTag: "每日盲排 5 // #{num}",
      posterBlindRankTag: "盲排 {count} // 排行榜",
      posterBlindTierTag: "盲排 {count} // S\u2013D 層級表",
      posterBracketRankTag: "{size} 強錦標賽 // 冠軍",
      posterBracketTierTag: "{size} 強錦標賽 // S\u2013D 層級表",
      posterFooterNote: "離線盲排排行榜",
      playStoreCta: "前往 Google Play 離線暢玩 45 款牌組"
    }
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function normalizeLangKey(raw) {
    var s = String(raw || "en").toLowerCase();
    if (s === "zh-hant" || s === "zh-tw" || s === "zh-hk") return "zh-hant";
    if (STRINGS[s]) return s;
    return "en";
  }

  function formatTemplate(tpl, vars) {
    var out = tpl;
    for (var k in vars) {
      if (Object.prototype.hasOwnProperty.call(vars, k)) {
        out = out.replace("{" + k + "}", String(vars[k]));
      }
    }
    return out;
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function renderPosterPng(opts) {
    var W = 1080;
    var H = 1920;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var isDark = opts.skin === "dark";
    var bg = isDark ? "#111521" : "#F7F3EA";
    var surface = isDark ? "#1A2033" : "#FFFDF8";
    var ink = isDark ? "#F4EFE4" : "#161822";
    var shadow = isDark ? "#07090F" : "#161822";
    var subText = isDark ? "#B8C0D6" : "#474B5E";
    var cobalt = isDark ? "#4F83FF" : "#1D4ED8";
    var vermilion = isDark ? "#FF5E4D" : "#D93829";
    var marigold = isDark ? "#FBBF24" : "#F59E0B";
    var emerald = isDark ? "#34D399" : "#15803D";
    var onAccent = isDark ? "#111521" : "#FFFFFF";

    // Full-bleed solid canvas
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle halftone risograph dot grid
    ctx.fillStyle = isDark ? "rgba(244,239,228,0.06)" : "rgba(22,24,34,0.06)";
    for (var dy = 24; dy < H; dy += 28) {
      for (var dx = 24; dx < W; dx += 28) {
        ctx.beginPath();
        ctx.arc(dx, dy, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Outer frame
    ctx.strokeStyle = ink;
    ctx.lineWidth = 6;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    function drawHardBox(x, y, w, h, fill, strokeW) {
      ctx.fillStyle = shadow;
      ctx.fillRect(x + 8, y + 8, w, h);
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = ink;
      ctx.lineWidth = strokeW || 4;
      ctx.strokeRect(x, y, w, h);
    }

    function fitText(text, maxW, startSize, weight, family) {
      var size = startSize;
      while (size > 20) {
        ctx.font = weight + " " + size + "px " + family;
        if (ctx.measureText(text).width <= maxW) break;
        size -= 2;
      }
      return size;
    }

    var displayFont = '"Bricolage Grotesque", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif';
    var monoFont = '"Space Mono", Menlo, Consolas, monospace';

    // Top badge banner
    drawHardBox(84, 92, W - 168, 176, surface, 5);
    ctx.fillStyle = cobalt;
    ctx.fillRect(108, 114, 460, 44);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    ctx.strokeRect(108, 114, 460, 44);
    ctx.fillStyle = onAccent;
    var kickerText = String(opts.kicker || "");
    var kickerSize = fitText(kickerText, 424, 24, "700", displayFont);
    ctx.font = "700 " + kickerSize + "px " + displayFont;
    ctx.textBaseline = "middle";
    ctx.fillText(kickerText, 126, 137);

    ctx.fillStyle = ink;
    var titleSize = fitText(opts.deckTitle, W - 220, 56, "800", displayFont);
    ctx.font = "800 " + titleSize + "px " + displayFont;
    ctx.fillText(opts.deckTitle, 108, 214);

    var cursorY = 310;

    // Optional Match % comparison strip
    if (opts.matchInfo) {
      drawHardBox(84, cursorY, W - 168, 140, cobalt, 5);
      ctx.fillStyle = onAccent;
      ctx.font = "700 44px " + monoFont;
      ctx.fillText(opts.matchHeading + " " + opts.matchInfo.matchPct + "%", 116, cursorY + 48);
      ctx.font = "700 26px " + displayFont;
      var vsLine = opts.myTopLabel + ": " + opts.myTop + "   vs   " + opts.friendTopLabel + ": " + opts.friendTop;
      var vsSize = fitText(vsLine, W - 232, 26, "700", displayFont);
      ctx.font = "700 " + vsSize + "px " + displayFont;
      ctx.fillText(vsLine, 116, cursorY + 102);
      cursorY += 178;
    }

    if (opts.viewMode === "tier" && opts.tierMap) {
      var grades = ["S", "A", "B", "C", "D"];
      var gradeColors = { S: vermilion, A: marigold, B: cobalt, C: emerald, D: ink };
      var gradeTextColors = { S: onAccent, A: "#161822", B: onAccent, C: onAccent, D: bg };
      var availH = 1600 - cursorY;
      var rowH = Math.min(220, Math.floor((availH - 4 * 20) / 5));

      for (var g = 0; g < grades.length; g += 1) {
        var gr = grades[g];
        var y = cursorY + g * (rowH + 20);
        drawHardBox(84, y, W - 168, rowH, surface, 4);
        ctx.fillStyle = gradeColors[gr];
        ctx.fillRect(84, y, 124, rowH);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.strokeRect(84, y, 124, rowH);
        ctx.fillStyle = gradeTextColors[gr];
        ctx.font = "700 62px " + monoFont;
        ctx.textAlign = "center";
        ctx.fillText(gr, 84 + 62, y + rowH / 2 + 2);
        ctx.textAlign = "left";

        var list = opts.tierMap[gr] || [];
        var labels = list.map(function (it) { return (it.emoji ? it.emoji + " " : "") + it.label; });
        var joined = labels.length ? labels.join("  \u00b7  ") : "\u2014";
        ctx.fillStyle = ink;
        var lineSize = fitText(joined, W - 340, 34, "700", displayFont);
        ctx.font = "700 " + lineSize + "px " + displayFont;
        ctx.fillText(joined, 232, y + rowH / 2 + 2);
      }
    } else {
      var items = opts.rankedItems.slice(0, 10);
      var count = items.length;
      var avail = 1600 - cursorY;
      var gap = count > 5 ? 14 : 24;
      var cardH = Math.min(count > 5 ? 112 : 196, Math.floor((avail - (count - 1) * gap) / Math.max(1, count)));

      for (var i = 0; i < count; i += 1) {
        var it = items[i];
        var ry = cursorY + i * (cardH + gap);
        var isFirst = i === 0;
        drawHardBox(84, ry, W - 168, cardH, surface, 4);
        var numBg = isFirst ? vermilion : i < 3 ? cobalt : ink;
        var numFg = isFirst || i < 3 ? onAccent : bg;
        ctx.fillStyle = numBg;
        ctx.fillRect(84, ry, 134, cardH);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.strokeRect(84, ry, 134, cardH);

        ctx.fillStyle = numFg;
        ctx.font = "700 " + (count > 5 ? 40 : 52) + "px " + monoFont;
        ctx.textAlign = "center";
        ctx.fillText(pad2(i + 1), 84 + 67, ry + cardH / 2 + 2);
        ctx.textAlign = "left";

        var text = (it.emoji ? it.emoji + " " : "") + it.label;
        ctx.fillStyle = ink;
        var fs = fitText(text, W - 360, isFirst ? 44 : count > 5 ? 30 : 38, "800", displayFont);
        ctx.font = "800 " + fs + "px " + displayFont;
        ctx.fillText(text, 242, ry + cardH / 2 + 2);
      }
    }

    // Footer hot-take + colophon
    drawHardBox(84, 1650, W - 168, 178, marigold, 5);
    ctx.fillStyle = "#161822";
    var htSize = fitText(opts.hotTake, W - 220, 44, "800", displayFont);
    ctx.font = "800 " + htSize + "px " + displayFont;
    ctx.textAlign = "center";
    ctx.fillText(opts.hotTake, W / 2, 1714);
    ctx.font = "700 28px " + monoFont;
    ctx.fillStyle = "#161822";
    ctx.fillText("BlindSlot  //  devluce-studio.web.app/blindslot", W / 2, 1782);
    ctx.textAlign = "left";

    // Sub-note outside frame
    ctx.fillStyle = subText;
    var footerNoteText = opts.footerNote || "OFFLINE BLIND RANKING";
    var footerNoteSize = fitText(footerNoteText, W - 168, 20, "700", displayFont);
    ctx.font = "700 " + footerNoteSize + "px " + displayFont;
    ctx.fillText(footerNoteText, 84, 1862);

    var filename = "blindslot-" + (opts.viewMode === "tier" ? "tier" : "rank") + ".png";
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) return;
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      }, "image/png");
    } else {
      var a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }

  function initTool() {
    var rootEl = document.getElementById("blindslot-tool");
    if (!rootEl) return;
    var Engine = window.BlindSlotEngine;
    var Decks = window.BlindSlotDecks;
    if (!Engine || !Decks) return;

    var langKey = normalizeLangKey(rootEl.getAttribute("data-lang") || document.documentElement.lang);
    var S = STRINGS[langKey] || STRINGS.en;
    var pageBaseUrl = window.location.origin + window.location.pathname;
    if (!pageBaseUrl.endsWith("/")) pageBaseUrl += "/";

    var globalDecks = Decks.getGlobalDecks(langKey);
    var localDecks = Decks.getLocalDecks(langKey);
    var dateKey = Engine.getLocalDateKey(new Date());
    var dailyPick = Engine.pickDailyBlind5(dateKey, globalDecks);

    // State
    var state = {
      activeTab: "blind", // "blind" | "bracket"
      blindSession: Engine.createBlindSession({
        mode: "daily5",
        deckId: dailyPick.deck.id,
        deckTitle: dailyPick.deck.title,
        items: dailyPick.deck.items,
        seed: dailyPick.seed,
        isDaily: true,
        dailyDate: dailyPick.dateKey,
        dailyNumber: dailyPick.dailyNumber,
        exactDrawOrder: dailyPick.drawOrder
      }),
      blindView: "rank",
      swapMode: false,
      swapFirstIdx: null,
      bracketSession: Engine.createBracketSession({
        deckId: localDecks[0] ? localDecks[0].id : globalDecks[0].id,
        deckTitle: localDecks[0] ? localDecks[0].title : globalDecks[0].title,
        items: localDecks[0] ? localDecks[0].items : globalDecks[0].items,
        seed: Engine.hashString("brk:" + dateKey)
      }),
      bracketView: "tier",
      customOpen: false,
      posterSkin: "light",
      statusMsg: "",
      statusIsError: false
    };

    // DOM refs inside #blindslot-tool
    var tabBlindBtn = rootEl.querySelector('[data-tab="blind"]');
    var tabBracketBtn = rootEl.querySelector('[data-tab="bracket"]');
    var panelBlind = rootEl.querySelector('[data-panel="blind"]');
    var panelBracket = rootEl.querySelector('[data-panel="bracket"]');

    var blindChallengeBanner = rootEl.querySelector('[data-role="blind-challenge-banner"]');
    var blindChallengeText = rootEl.querySelector('[data-role="blind-challenge-text"]');
    var blindChallengeClear = rootEl.querySelector('[data-role="blind-challenge-clear"]');
    var blindDeckSelect = rootEl.querySelector('[data-role="blind-deck-select"]');
    var blindEditionPill = rootEl.querySelector('[data-role="blind-edition"]');
    var blindRandomBtn = rootEl.querySelector('[data-role="blind-random"]');
    var blindSwapBtn = rootEl.querySelector('[data-role="blind-swap"]');
    var blindSwapNotice = rootEl.querySelector('[data-role="blind-swap-notice"]');
    var blindSwapNoticeText = rootEl.querySelector('[data-role="blind-swap-notice-text"]');
    var blindSwapCancel = rootEl.querySelector('[data-role="blind-swap-cancel"]');
    var blindPromptCard = rootEl.querySelector('[data-role="blind-prompt-card"]');
    var blindPromptCount = rootEl.querySelector('[data-role="blind-prompt-count"]');
    var blindPromptStatus = rootEl.querySelector('[data-role="blind-prompt-status"]');
    var blindPromptEmoji = rootEl.querySelector('[data-role="blind-prompt-emoji"]');
    var blindPromptTitle = rootEl.querySelector('[data-role="blind-prompt-title"]');
    var blindPromptHint = rootEl.querySelector('[data-role="blind-prompt-hint"]');
    var blindSlotsBox = rootEl.querySelector('[data-role="blind-slots"]');
    var blindResultBox = rootEl.querySelector('[data-role="blind-result"]');
    var blindCodeInput = rootEl.querySelector('[data-role="code-input"]');
    var blindCodeBtn = rootEl.querySelector('[data-role="code-accept"]');
    var blindCodeStatus = rootEl.querySelector('[data-role="code-status"]');

    var brkDeckSelect = rootEl.querySelector('[data-role="brk-deck-select"]');
    var brkShuffleBtn = rootEl.querySelector('[data-role="brk-shuffle"]');
    var brkCustomToggle = rootEl.querySelector('[data-role="brk-custom-toggle"]');
    var brkCustomBox = rootEl.querySelector('[data-role="brk-custom-box"]');
    var brkCustomTitle = rootEl.querySelector('[data-role="brk-custom-title"]');
    var brkCustomItems = rootEl.querySelector('[data-role="brk-custom-items"]');
    var brkCustomStart = rootEl.querySelector('[data-role="brk-custom-start"]');
    var brkCustomError = rootEl.querySelector('[data-role="brk-custom-error"]');
    var brkArena = rootEl.querySelector('[data-role="brk-arena"]');
    var brkRoundLabel = rootEl.querySelector('[data-role="brk-round-label"]');
    var brkMatchLabel = rootEl.querySelector('[data-role="brk-match-label"]');
    var brkProgressFill = rootEl.querySelector('[data-role="brk-progress-fill"]');
    var brkCardA = rootEl.querySelector('[data-role="brk-card-a"]');
    var brkCardB = rootEl.querySelector('[data-role="brk-card-b"]');
    var brkResultBox = rootEl.querySelector('[data-role="brk-result"]');

    function populateDeckSelect(selectEl, includeDaily) {
      if (!selectEl) return;
      selectEl.replaceChildren();
      if (includeDaily) {
        var dailyOpt = el("option", "", "\u2605 " + S.dailyOption + " (#" + String(dailyPick.dailyNumber).padStart(3, "0") + ")");
        dailyOpt.value = "__daily__";
        selectEl.appendChild(dailyOpt);
      }
      if (localDecks.length) {
        var locGrp = document.createElement("optgroup");
        locGrp.label = S.localGroup;
        for (var i = 0; i < localDecks.length; i += 1) {
          var o = el("option", "", "\u2605 " + localDecks[i].title);
          o.value = localDecks[i].id;
          locGrp.appendChild(o);
        }
        selectEl.appendChild(locGrp);
      }
      var globGrp = document.createElement("optgroup");
      globGrp.label = S.globalGroup;
      for (var j = 0; j < globalDecks.length; j += 1) {
        var og = el("option", "", globalDecks[j].title);
        og.value = globalDecks[j].id;
        globGrp.appendChild(og);
      }
      selectEl.appendChild(globGrp);
    }

    populateDeckSelect(blindDeckSelect, true);
    populateDeckSelect(brkDeckSelect, false);
    if (blindDeckSelect) blindDeckSelect.value = "__daily__";
    if (brkDeckSelect) brkDeckSelect.value = state.bracketSession.deckId;

    function setActiveTab(tab) {
      state.activeTab = tab;
      var isBlind = tab === "blind";
      if (tabBlindBtn) tabBlindBtn.setAttribute("aria-selected", isBlind ? "true" : "false");
      if (tabBracketBtn) tabBracketBtn.setAttribute("aria-selected", isBlind ? "false" : "true");
      if (panelBlind) panelBlind.hidden = !isBlind;
      if (panelBracket) panelBracket.hidden = isBlind;
    }

    function resolveChallengerTopLabel(deck, ranks) {
      if (!ranks || !ranks.length) return null;
      var topId = ranks[0];
      for (var i = 0; i < deck.items.length; i += 1) {
        if (deck.items[i].id === topId) {
          return (deck.items[i].emoji ? deck.items[i].emoji + " " : "") + deck.items[i].label;
        }
      }
      return null;
    }

    function applyChallengePayload(payload) {
      if (!payload) return false;
      var deck = null;
      var challengerTopLabel = null;
      if (payload.t === "c") {
        deck = Decks.getDeckById(payload.deckId, langKey);
        if (!deck) return false;
        challengerTopLabel = resolveChallengerTopLabel(deck, payload.ranks);
      } else {
        var synth = Engine.buildSyntheticDeckFromCustomChallenge(payload);
        deck = synth.deck;
        challengerTopLabel = synth.challengerTopLabel;
      }

      var playMode = Engine.challengeTokenToPlayMode(payload.mode);
      if (playMode === "bracket16") {
        state.bracketSession = Engine.createBracketSession({
          deckId: deck.id,
          deckTitle: deck.title,
          items: deck.items,
          seed: payload.seed,
          challengerRanks: payload.ranks || null,
          challengerTopLabel: challengerTopLabel
        });
        state.bracketView = "tier";
        setActiveTab("bracket");
        renderBracket();
        return true;
      }

      state.blindSession = Engine.createBlindSession({
        mode: playMode === "blind10" ? "blind10" : "daily5",
        deckId: deck.id,
        deckTitle: deck.title,
        items: deck.items,
        seed: payload.seed,
        isDaily: false,
        challengerRanks: payload.ranks || null,
        challengerTopLabel: challengerTopLabel
      });
      state.swapMode = false;
      state.swapFirstIdx = null;
      state.blindView = "rank";
      setActiveTab("blind");
      renderBlind();
      return true;
    }

    function buildResultSection(targetEl, session, rankedItems, tierMap, viewMode, setViewFn, onReplayFn) {
      targetEl.replaceChildren();
      targetEl.hidden = false;

      // Match % Comparison Card when playing a ?d= challenge
      var matchInfo = null;
      if (session.challengerRanks && session.challengerRanks.length) {
        var myIds = rankedItems.map(function (it) { return it.id; });
        matchInfo = Engine.computeChallengeMatch(myIds, session.challengerRanks);
        var matchCard = el("div", "match-card");
        var topRow = el("div", "match-card__top");
        topRow.appendChild(el("span", "match-card__pct", S.matchHeading + " " + matchInfo.matchPct + "%"));
        topRow.appendChild(el("span", "mono", formatTemplate(S.matchStats, {
          exact: matchInfo.exactMatches,
          near: matchInfo.nearMatches
        })));
        matchCard.appendChild(topRow);

        var picks = el("div", "match-card__picks");
        var myPick = el("div", "match-pick");
        myPick.appendChild(el("div", "match-pick__k", S.myTop));
        var myFirst = rankedItems[0] ? ((rankedItems[0].emoji ? rankedItems[0].emoji + " " : "") + rankedItems[0].label) : "\u2014";
        myPick.appendChild(el("div", "match-pick__v", myFirst));
        picks.appendChild(myPick);

        var frPick = el("div", "match-pick");
        frPick.appendChild(el("div", "match-pick__k", S.friendTop));
        frPick.appendChild(el("div", "match-pick__v", session.challengerTopLabel || "\u2014"));
        picks.appendChild(frPick);

        matchCard.appendChild(picks);
        targetEl.appendChild(matchCard);
      }

      // Header + Rank / S-D Tier Toggle
      var head = el("div", "result-head");
      var headingText = session.kind === "bracket"
        ? S.resultBracketTitle + ": " + (rankedItems[0] ? ((rankedItems[0].emoji ? rankedItems[0].emoji + " " : "") + rankedItems[0].label) : "")
        : S.resultBlindTitle + " \u2014 " + session.deckTitle;
      head.appendChild(el("h3", "result-title", headingText));

      var toggle = el("div", "view-toggle");
      var btnRank = el("button", "", S.viewRank);
      btnRank.type = "button";
      btnRank.setAttribute("aria-pressed", viewMode === "rank" ? "true" : "false");
      btnRank.addEventListener("click", function () { setViewFn("rank"); });

      var btnTier = el("button", "", S.viewTier);
      btnTier.type = "button";
      btnTier.setAttribute("aria-pressed", viewMode === "tier" ? "true" : "false");
      btnTier.addEventListener("click", function () { setViewFn("tier"); });

      toggle.appendChild(btnRank);
      toggle.appendChild(btnTier);
      head.appendChild(toggle);
      targetEl.appendChild(head);

      // Body: either Rank List or S-D Tier List
      if (viewMode === "tier") {
        var tierTable = el("div", "tier-table");
        var grades = ["S", "A", "B", "C", "D"];
        for (var g = 0; g < grades.length; g += 1) {
          var gr = grades[g];
          var row = el("div", "tier-row");
          row.appendChild(el("div", "tier-row__grade tier-row__grade--" + gr, gr));
          var cell = el("div", "tier-row__items");
          var items = tierMap[gr] || [];
          if (!items.length) {
            cell.appendChild(el("span", "slot-row__label--empty", S.emptyTier));
          } else {
            for (var t = 0; t < items.length; t += 1) {
              var chipLabel = (items[t].emoji ? items[t].emoji + " " : "") + items[t].label;
              cell.appendChild(el("span", "tier-chip", chipLabel));
            }
          }
          row.appendChild(cell);
          tierTable.appendChild(row);
        }
        targetEl.appendChild(tierTable);
      } else {
        var rankList = el("div", "slots-stack");
        for (var r = 0; r < rankedItems.length; r += 1) {
          var item = rankedItems[r];
          var rowEl = el("div", "slot-row is-locked");
          rowEl.setAttribute("data-rank", String(r + 1));
          rowEl.appendChild(el("span", "slot-row__num", pad2(r + 1)));
          rowEl.appendChild(el("span", "slot-row__label", (item.emoji ? item.emoji + " " : "") + item.label));
          if (r === 0) {
            rowEl.appendChild(el("span", "slot-row__tag", session.kind === "bracket" ? S.championLabel : "#1"));
          } else {
            rowEl.appendChild(el("span", "", ""));
          }
          rankList.appendChild(rowEl);
        }
        targetEl.appendChild(rankList);
      }

      // Action buttons: Copy ?d= Link, Poster Skin, Download PNG, Play Again
      var actions = el("div", "result-actions");
      var copyFeedback = el("span", "status-msg", "");

      var copyBtn = el("button", "btn btn--vermilion", "\u2694\uFE0F " + S.copyLink);
      copyBtn.type = "button";
      copyBtn.addEventListener("click", function () {
        var payload = Engine.buildChallengePayloadFromResult({
          deckId: session.deckId,
          deckTitle: session.deckTitle,
          mode: session.mode,
          seed: session.seed,
          rankedItems: rankedItems
        });
        var shareUrl = Engine.encodeChallengeWebUrl(payload, pageBaseUrl);
        copyText(shareUrl).then(function () {
          copyFeedback.textContent = S.copiedLink;
        });
      });
      actions.appendChild(copyBtn);

      var skinWrap = el("label", "skin-select");
      skinWrap.appendChild(el("span", "", S.skinLabel));
      var skinSel = el("select", "deck-select");
      skinSel.style.minWidth = "132px";
      var optLight = el("option", "", S.skinLight);
      optLight.value = "light";
      var optDark = el("option", "", S.skinDark);
      optDark.value = "dark";
      skinSel.appendChild(optLight);
      skinSel.appendChild(optDark);
      skinSel.value = state.posterSkin;
      skinSel.addEventListener("change", function () {
        state.posterSkin = skinSel.value;
      });
      skinWrap.appendChild(skinSel);
      actions.appendChild(skinWrap);

      var dlBtn = el("button", "btn btn--cobalt", "\u2B07 " + S.downloadPng);
      dlBtn.type = "button";
      dlBtn.addEventListener("click", function () {
        var kicker = session.isDaily
          ? formatTemplate(S.posterDailyTag, { num: String(session.dailyNumber || dailyPick.dailyNumber).padStart(3, "0") })
          : session.kind === "bracket"
            ? formatTemplate(viewMode === "tier" ? S.posterBracketTierTag : S.posterBracketRankTag, { size: session.bracketSize })
            : formatTemplate(viewMode === "tier" ? S.posterBlindTierTag : S.posterBlindRankTag, { count: session.slotCount });
        var myFirstText = rankedItems[0] ? ((rankedItems[0].emoji ? rankedItems[0].emoji + " " : "") + rankedItems[0].label) : "\u2014";
        renderPosterPng({
          skin: state.posterSkin,
          kicker: kicker,
          deckTitle: session.deckTitle,
          viewMode: viewMode,
          rankedItems: rankedItems,
          tierMap: tierMap,
          hotTake: S.hotTake,
          footerNote: S.posterFooterNote,
          matchInfo: matchInfo,
          matchHeading: S.matchHeading,
          myTopLabel: S.myTop,
          myTop: myFirstText,
          friendTopLabel: S.friendTop,
          friendTop: session.challengerTopLabel || "\u2014"
        });
      });
      actions.appendChild(dlBtn);

      var replayBtn = el("button", "btn", S.playAgain);
      replayBtn.type = "button";
      replayBtn.addEventListener("click", onReplayFn);
      actions.appendChild(replayBtn);

      if (session.kind === "blind") {
        var toBrkBtn = el("button", "btn btn--marigold", S.tryBracket);
        toBrkBtn.type = "button";
        toBrkBtn.addEventListener("click", function () {
          setActiveTab("bracket");
          renderBracket();
        });
        actions.appendChild(toBrkBtn);
      }

      targetEl.appendChild(actions);
      targetEl.appendChild(copyFeedback);

      var storeRow = el("div", "result-store");
      var playLink = el("a", "btn btn--cobalt result-store__play-btn", S.playStoreCta);
      playLink.href = "https://play.google.com/store/apps/details?id=com.devluce.blindslot&referrer=utm_source%3Ddevluce_web%26utm_medium%3Dtool_report%26utm_campaign%3Dblindslot";
      playLink.rel = "noopener noreferrer";
      playLink.setAttribute("data-analytics-event", "store_cta_click");
      playLink.setAttribute("data-app", "blindslot");
      playLink.setAttribute("data-store", "google_play");
      playLink.setAttribute("data-slot", "tool_report");
      storeRow.appendChild(playLink);
      targetEl.appendChild(storeRow);
    }

    function renderBlind() {
      var sess = state.blindSession;
      var complete = Engine.isBlindSessionComplete(sess);
      var currentCard = Engine.getCurrentBlindCard(sess);

      if (blindChallengeBanner) {
        var hasChallenge = Boolean(sess.challengerRanks && sess.challengerRanks.length);
        blindChallengeBanner.hidden = !hasChallenge;
        if (blindChallengeText) {
          blindChallengeText.textContent = S.challengeBanner + " (" + sess.deckTitle + ")";
        }
      }

      if (blindEditionPill) {
        blindEditionPill.textContent = sess.isDaily
          ? S.dailyPrefix + " #" + String(sess.dailyNumber || dailyPick.dailyNumber).padStart(3, "0") + " \u00b7 " + dailyPick.dateKey
          : sess.deckTitle + " \u00b7 " + formatTemplate(S.slotsUnit, { count: sess.slotCount });
      }

      if (blindSwapBtn) {
        var canSwap = Engine.canUseBlindSwap(sess);
        blindSwapBtn.disabled = !canSwap;
        blindSwapBtn.textContent = sess.swappedOnce ? "\u2713 " + S.swapUsed : "\u21C4 " + S.swapBtn;
      }

      if (blindSwapNotice) {
        blindSwapNotice.hidden = !state.swapMode;
        if (blindSwapNoticeText) {
          blindSwapNoticeText.textContent = state.swapFirstIdx === null ? S.swapHint1 : S.swapHint2;
        }
      }

      if (blindPromptCount) {
        var shown = complete ? sess.slotCount : Math.min(sess.slotCount, sess.currentDrawIndex + 1);
        blindPromptCount.textContent = S.cardCounter + " " + shown + " / " + sess.slotCount + " \u00b7 " + sess.deckTitle;
      }
      if (blindPromptStatus) {
        blindPromptStatus.textContent = complete ? S.doneTag : S.rolling;
      }
      if (blindPromptEmoji && blindPromptTitle && blindPromptHint) {
        if (complete) {
          var winner = sess.slots[0];
          blindPromptEmoji.textContent = winner && winner.emoji ? winner.emoji : "\uD83C\uDFC6";
          blindPromptTitle.textContent = winner ? "#1 " + winner.label : S.doneTag;
          blindPromptHint.textContent = S.allLockedHint;
        } else if (currentCard) {
          blindPromptEmoji.textContent = currentCard.emoji || "\uD83C\uDFB4";
          blindPromptTitle.textContent = currentCard.label;
          blindPromptHint.textContent = S.tapSlotHint;
        }
      }

      if (blindSlotsBox) {
        blindSlotsBox.replaceChildren();
        for (var i = 0; i < sess.slots.length; i += 1) {
          (function (idx) {
            var item = sess.slots[idx];
            var btn = el("button", "slot-row" + (item ? " is-locked" : "") + (state.swapFirstIdx === idx ? " is-swap-pick" : ""));
            btn.type = "button";
            btn.setAttribute("data-rank", String(idx + 1));
            btn.appendChild(el("span", "slot-row__num", pad2(idx + 1)));

            if (item) {
              btn.appendChild(el("span", "slot-row__label", (item.emoji ? item.emoji + " " : "") + item.label));
              btn.appendChild(el("span", "slot-row__tag", state.swapMode ? "\u21C4" : S.lockedTag));
              if (!state.swapMode) {
                btn.disabled = true;
              }
            } else {
              btn.appendChild(el("span", "slot-row__label slot-row__label--empty", S.emptySlotPrefix + (idx + 1)));
              btn.appendChild(el("span", "", ""));
              if (state.swapMode || complete) {
                btn.disabled = true;
              }
            }

            btn.addEventListener("click", function () {
              if (state.swapMode) {
                if (!sess.slots[idx]) return;
                if (state.swapFirstIdx === null) {
                  state.swapFirstIdx = idx;
                  renderBlind();
                } else if (state.swapFirstIdx === idx) {
                  state.swapFirstIdx = null;
                  renderBlind();
                } else {
                  state.blindSession = Engine.swapLockedSlots(state.blindSession, state.swapFirstIdx, idx);
                  state.swapMode = false;
                  state.swapFirstIdx = null;
                  renderBlind();
                }
                return;
              }
              if (sess.slots[idx] || complete) return;
              state.blindSession = Engine.placeCardInSlot(state.blindSession, idx);
              if (blindPromptCard) {
                blindPromptCard.classList.remove("is-stamped");
                void blindPromptCard.offsetWidth;
                blindPromptCard.classList.add("is-stamped");
              }
              renderBlind();
            });

            blindSlotsBox.appendChild(btn);
          })(i);
        }
      }

      if (blindResultBox) {
        if (complete) {
          var ranked = Engine.buildRankedItemsFromBlind(sess);
          var tiers = Engine.computeTierMap(sess.mode, ranked);
          buildResultSection(
            blindResultBox,
            sess,
            ranked,
            tiers,
            state.blindView,
            function (nextView) {
              state.blindView = nextView;
              renderBlind();
            },
            function () {
              state.blindSession = Engine.createBlindSession({
                mode: sess.mode,
                deckId: sess.deckId,
                deckTitle: sess.deckTitle,
                items: sess.drawOrder,
                seed: sess.seed,
                isDaily: sess.isDaily,
                dailyDate: sess.dailyDate,
                dailyNumber: sess.dailyNumber,
                exactDrawOrder: sess.drawOrder,
                challengerRanks: sess.challengerRanks,
                challengerTopLabel: sess.challengerTopLabel
              });
              state.swapMode = false;
              state.swapFirstIdx = null;
              renderBlind();
            }
          );
        } else {
          blindResultBox.hidden = true;
          blindResultBox.replaceChildren();
        }
      }
    }

    function getRoundName(size) {
      if (size <= 2) return S.round2;
      if (size <= 4) return S.round4;
      if (size <= 8) return S.round8;
      return S.round16;
    }

    function renderBracket() {
      var sess = state.bracketSession;
      var match = Engine.getCurrentBracketMatch(sess);
      var prog = Engine.getBracketProgress(sess);

      if (brkRoundLabel) {
        brkRoundLabel.textContent = sess.deckTitle + " \u00b7 " + getRoundName(prog.roundSize);
      }
      if (brkMatchLabel) {
        brkMatchLabel.textContent = S.matchLabel + " " + prog.matchNumber + " / " + prog.totalMatchesInRound;
      }
      if (brkProgressFill) {
        var pct = Math.round((prog.completedMatches / Math.max(1, prog.totalMatchesOverall)) * 100);
        brkProgressFill.style.width = pct + "%";
      }

      if (sess.champion) {
        if (brkArena) brkArena.hidden = true;
        var ranked = Engine.buildRankedItemsFromBracket(sess);
        var tiers = Engine.computeTierMap("bracket16", ranked, sess.eliminatedByRound);
        buildResultSection(
          brkResultBox,
          sess,
          ranked,
          tiers,
          state.bracketView,
          function (nextView) {
            state.bracketView = nextView;
            renderBracket();
          },
          function () {
            var baseDeck = Decks.getDeckById(sess.deckId, langKey);
            var sourceItems = baseDeck ? baseDeck.items : ranked.map(function (it) {
              return { id: it.id, emoji: it.emoji, label: it.label };
            });
            state.bracketSession = Engine.createBracketSession({
              deckId: sess.deckId,
              deckTitle: sess.deckTitle,
              items: sourceItems,
              seed: (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0
            });
            renderBracket();
          }
        );
      } else {
        if (brkArena) brkArena.hidden = false;
        if (brkResultBox) {
          brkResultBox.hidden = true;
          brkResultBox.replaceChildren();
        }
        if (match && brkCardA && brkCardB) {
          brkCardA.replaceChildren(
            el("span", "vs-card__emoji", match[0].emoji || "\uD83C\uDFB4"),
            el("span", "vs-card__label", match[0].label),
            el("span", "vs-card__key", S.pickKeyA)
          );
          brkCardB.replaceChildren(
            el("span", "vs-card__emoji", match[1].emoji || "\uD83C\uDFB4"),
            el("span", "vs-card__label", match[1].label),
            el("span", "vs-card__key", S.pickKeyB)
          );
        }
      }
    }

    // Event wiring
    if (tabBlindBtn) tabBlindBtn.addEventListener("click", function () { setActiveTab("blind"); });
    if (tabBracketBtn) tabBracketBtn.addEventListener("click", function () { setActiveTab("bracket"); renderBracket(); });

    if (blindDeckSelect) {
      blindDeckSelect.addEventListener("change", function () {
        var val = blindDeckSelect.value;
        state.swapMode = false;
        state.swapFirstIdx = null;
        if (val === "__daily__") {
          state.blindSession = Engine.createBlindSession({
            mode: "daily5",
            deckId: dailyPick.deck.id,
            deckTitle: dailyPick.deck.title,
            items: dailyPick.deck.items,
            seed: dailyPick.seed,
            isDaily: true,
            dailyDate: dailyPick.dateKey,
            dailyNumber: dailyPick.dailyNumber,
            exactDrawOrder: dailyPick.drawOrder
          });
        } else {
          var chosen = Decks.getDeckById(val, langKey);
          if (!chosen) return;
          state.blindSession = Engine.createBlindSession({
            mode: "daily5",
            deckId: chosen.id,
            deckTitle: chosen.title,
            items: chosen.items,
            seed: (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0,
            isDaily: false
          });
        }
        renderBlind();
      });
    }

    if (blindRandomBtn) {
      blindRandomBtn.addEventListener("click", function () {
        var allCurated = Decks.getCuratedDecks(langKey);
        var randDeck = allCurated[Math.floor(Math.random() * allCurated.length)];
        if (!randDeck) return;
        if (blindDeckSelect) blindDeckSelect.value = randDeck.id;
        state.swapMode = false;
        state.swapFirstIdx = null;
        state.blindSession = Engine.createBlindSession({
          mode: "daily5",
          deckId: randDeck.id,
          deckTitle: randDeck.title,
          items: randDeck.items,
          seed: (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0,
          isDaily: false
        });
        renderBlind();
      });
    }

    if (blindSwapBtn) {
      blindSwapBtn.addEventListener("click", function () {
        if (!Engine.canUseBlindSwap(state.blindSession)) return;
        state.swapMode = !state.swapMode;
        state.swapFirstIdx = null;
        renderBlind();
      });
    }

    if (blindSwapCancel) {
      blindSwapCancel.addEventListener("click", function () {
        state.swapMode = false;
        state.swapFirstIdx = null;
        renderBlind();
      });
    }

    if (blindChallengeClear) {
      blindChallengeClear.addEventListener("click", function () {
        if (blindDeckSelect) blindDeckSelect.value = "__daily__";
        state.blindSession = Engine.createBlindSession({
          mode: "daily5",
          deckId: dailyPick.deck.id,
          deckTitle: dailyPick.deck.title,
          items: dailyPick.deck.items,
          seed: dailyPick.seed,
          isDaily: true,
          dailyDate: dailyPick.dateKey,
          dailyNumber: dailyPick.dailyNumber,
          exactDrawOrder: dailyPick.drawOrder
        });
        state.swapMode = false;
        state.swapFirstIdx = null;
        renderBlind();
      });
    }

    if (blindCodeBtn && blindCodeInput) {
      blindCodeBtn.addEventListener("click", function () {
        var parsed = Engine.parseChallengeInput(blindCodeInput.value);
        if (!parsed || !applyChallengePayload(parsed)) {
          if (blindCodeStatus) {
            blindCodeStatus.className = "status-msg status-msg--error";
            blindCodeStatus.textContent = S.codeInvalid;
          }
          return;
        }
        if (blindCodeStatus) {
          blindCodeStatus.className = "status-msg";
          blindCodeStatus.textContent = S.codeLoaded;
        }
        blindCodeInput.value = "";
      });
    }

    if (brkDeckSelect) {
      brkDeckSelect.addEventListener("change", function () {
        var chosen = Decks.getDeckById(brkDeckSelect.value, langKey);
        if (!chosen) return;
        state.bracketSession = Engine.createBracketSession({
          deckId: chosen.id,
          deckTitle: chosen.title,
          items: chosen.items,
          seed: (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0
        });
        renderBracket();
      });
    }

    if (brkShuffleBtn) {
      brkShuffleBtn.addEventListener("click", function () {
        var chosen = Decks.getDeckById(brkDeckSelect ? brkDeckSelect.value : state.bracketSession.deckId, langKey) || globalDecks[0];
        state.bracketSession = Engine.createBracketSession({
          deckId: chosen.id,
          deckTitle: chosen.title,
          items: chosen.items,
          seed: (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0
        });
        renderBracket();
      });
    }

    if (brkCustomToggle && brkCustomBox) {
      brkCustomToggle.addEventListener("click", function () {
        state.customOpen = !state.customOpen;
        brkCustomBox.hidden = !state.customOpen;
        brkCustomToggle.setAttribute("aria-expanded", state.customOpen ? "true" : "false");
      });
    }

    if (brkCustomStart && brkCustomItems) {
      brkCustomStart.addEventListener("click", function () {
        var lines = brkCustomItems.value
          .split(/\r?\n/)
          .map(function (l) { return l.trim(); })
          .filter(function (l) { return l.length > 0; })
          .slice(0, 16);
        if (lines.length < 4) {
          if (brkCustomError) brkCustomError.textContent = S.customError;
          return;
        }
        if (brkCustomError) brkCustomError.textContent = "";
        var title = (brkCustomTitle && brkCustomTitle.value.trim()) || S.customDefaultTitle;
        var customSeed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
        var items = lines.map(function (label, idx) {
          return { id: "c" + idx, emoji: "\uD83C\uDFB4", label: label.slice(0, 48) };
        });
        state.bracketSession = Engine.createBracketSession({
          deckId: "custom:" + customSeed,
          deckTitle: title.slice(0, 40),
          items: items,
          seed: customSeed
        });
        state.customOpen = false;
        if (brkCustomBox) brkCustomBox.hidden = true;
        renderBracket();
      });
    }

    if (brkCardA) {
      brkCardA.addEventListener("click", function () {
        state.bracketSession = Engine.pickBracketWinner(state.bracketSession, "A");
        renderBracket();
      });
    }
    if (brkCardB) {
      brkCardB.addEventListener("click", function () {
        state.bracketSession = Engine.pickBracketWinner(state.bracketSession, "B");
        renderBracket();
      });
    }

    // Check URL query ?d=... on initial load
    var params = new URLSearchParams(window.location.search);
    var dParam = params.get("d");
    if (dParam) {
      var parsedUrlChallenge = Engine.parseChallengeInput(dParam);
      if (parsedUrlChallenge && applyChallengePayload(parsedUrlChallenge)) {
        if (blindCodeStatus) {
          blindCodeStatus.className = "status-msg";
          blindCodeStatus.textContent = S.codeLoaded;
        }
        return;
      }
    }

    renderBlind();
    renderBracket();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initThemeToggle();
      initTool();
    });
  } else {
    initThemeToggle();
    initTool();
  }
})();
