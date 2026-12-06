/* AkeFuda — 6-Language Edo Tatami & Lacquer Parlor Web Demo UI
 * 48-Card Neo-Ukiyo-e Vector SVG Renderer + Live Yaku Radar + WebCrypto SHA-256 Fair Seed Modal + 1080x1920 9:16 Scroll PNG
 * Zero XSS APIs (strict DOM/SVG builders), Zero 4+/G forbidden terms
 */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var UKIYOE = {
    washi: "#FBF8F0",
    sumi: "#1B1A17",
    vermilion: "#B92B27",
    vermilionBright: "#D6453A",
    gold: "#C4922A",
    goldBright: "#E5B84B",
    indigo: "#1E344D",
    indigoSoft: "#35577D",
    pine: "#255C45",
    pineLight: "#3B7D5F",
    plum: "#6B3A6E",
    plumLight: "#945B98",
    sakura: "#E59797",
    ochre: "#B67F35",
  };

  var I18N = {
    en: {
      ptsUnit: "pts",
      you: "You",
      ai: "Honest AI",
      tiers: { ume: "Plum", take: "Bamboo", matsu: "Pine" },
      ranks: { hikari: "Bright", tane: "Animal", tanzaku: "Ribbon", kasu: "Plain" },
      rankShort: { hikari: "★", tane: "◆", tanzaku: "▬", kasu: "" },
      months: ["Pine", "Plum", "Cherry", "Wisteria", "Iris", "Peony", "Clover", "Moon", "Mum", "Maple", "Willow", "Paulownia"],
      yaku: {
        goko: "Five Brights",
        shiko: "Four Brights",
        ameshiko: "Rain Four Brights",
        sanko: "Three Brights",
        inoshikacho: "Boar-Deer-Butterfly",
        hanami: "Blossom Viewing Cup",
        tsukimi: "Moon Viewing Cup",
        akatan: "Red Poetry Ribbons",
        aotan: "Blue Ribbons",
        tane: "Animals (5+)",
        tanzaku: "Ribbons (5+)",
        kasu: "Plains (10+)",
      },
      promptPlay: "Tap a card in your hand — matching field cards glow in gold leaf.",
      promptSelectedMatch: "Tap a gold-highlighted field card (or tap the selected card again) to capture!",
      promptSelectedDiscard: "No field match — tap the selected card again to place it on the field.",
      promptChooseHand: "Two matches on field! Tap one gold-highlighted card to capture.",
      promptChooseDraw: "Drawn card matched two field cards! Tap one gold-highlighted card.",
      promptAiTurn: "Zero-Peeking AI is playing its turn…",
      promptKoiKoi: "Yaku formed! Choose Koi-Koi to push higher, or Agari to claim points.",
      promptOver: "Round complete! Verify all 48 cards with SHA-256 or save your 9:16 Ukiyo-e scroll.",
      radarEmpty: "Capture cards to track live progress toward 10 classic Yaku.",
      deckLabel: "Draw Pile",
      badgeOn: "1-12 Badges: ON",
      badgeOff: "1-12 Badges: OFF",
      newSeedBtn: "New Shuffle",
      aiCalledKoi: "AI called Koi-Koi!",
      youCalledKoi: "You called Koi-Koi!",
      koikoiEyebrow: "Yaku Achieved",
      koikoiTitle: "Call Koi-Koi or Claim Agari?",
      koikoiBtn: "Koi-Koi! (Continue)",
      agariBtn: "Agari (Claim Points)",
      winPlayer: "Victory — Round Won!",
      winAi: "AI Won the Round",
      winDraw: "Round Draw (No Yaku)",
      scoreLine: "Final Score: {pts} {unit} (Base {base} × {mult})",
      drawLine: "All 16 hand cards played with no scoring Yaku.",
      verifyTitle: "SHA-256 Fair Seed Verification",
      verifyLocked: "Pre-Committed Before Turn 1 — Finish round to reveal all 48 cards.",
      verifyPass: "✓ 100% VERIFIED (WebCrypto SHA-256 Match)",
      verifyFail: "Verification mismatch",
      verifySeedLabel: "Mulberry32 Effective Seed",
      verifyRedeal: "Redeal",
      verifyCommitLabel: "Pre-Committed SHA-256 Hash",
      verifyRecompLabel: "Live Recomputed SHA-256 (WebCrypto)",
      verifyPayloadLabel: "Canonical Commit Payload (48 Cards)",
      verifyGroups: { player: "You (1–8)", ai: "AI (9–16)", field: "Field (17–24)", draw: "Draw Pile (25–48)" },
      copiedLink: "Daily Fair Seed link copied!",
      copiedHash: "Fair Seed proof copied!",
      scrollSaved: "9:16 Ukiyo-e Scroll PNG downloaded!",
      scrollHeader: "AKEFUDA · HANAFUDA KOI-KOI",
      scrollSub: "EDO TATAMI FAIR-SEED EDITION",
      scrollVerified: "SHA-256 FAIR SEED ✓ VERIFIED",
      scrollNoYaku: "Round Draw · 48 Cards Verified",
      scrollFooter: "devluce-studio.web.app/akefuda",
    },
    ja: {
      ptsUnit: "文",
      you: "あなた",
      ai: "公正AI",
      tiers: { ume: "梅", take: "竹", matsu: "松" },
      ranks: { hikari: "光", tane: "種", tanzaku: "短", kasu: "かす" },
      rankShort: { hikari: "光", tane: "種", tanzaku: "短", kasu: "" },
      months: ["松", "梅", "桜", "藤", "菖蒲", "牡丹", "萩", "芒", "菊", "紅葉", "柳", "桐"],
      yaku: {
        goko: "五光",
        shiko: "四光",
        ameshiko: "雨四光",
        sanko: "三光",
        inoshikacho: "猪鹿蝶",
        hanami: "花見で一杯",
        tsukimi: "月見で一杯",
        akatan: "赤短",
        aotan: "青短",
        tane: "タネ (5枚+)",
        tanzaku: "タン (5枚+)",
        kasu: "カス (10枚+)",
      },
      promptPlay: "手札をタップすると、場の一致札が金箔で発光します。",
      promptSelectedMatch: "金箔発光した場札（または選択中の手札）をタップして獲得！",
      promptSelectedDiscard: "場の一致札なし — 選択中の手札をもう一度タップして場に出します。",
      promptChooseHand: "場に一致札が2枚あります。獲得する金箔札を選んでください。",
      promptChooseDraw: "めくった山札が2枚と一致！獲得する金箔札を選んでください。",
      promptAiTurn: "Zero-Peeking AI が思考中…",
      promptKoiKoi: "役が成立しました！「こいこい」で勝負を続けるか、「あがり」で確定してください。",
      promptOver: "1局終了！SHA-256で全48枚の公正配札を検証し、9:16 役絵巻を保存できます。",
      radarEmpty: "札を獲得すると10大役のリーチ状況がリアルタイム表示されます。",
      deckLabel: "山札",
      badgeOn: "1〜12月数字: ON",
      badgeOff: "1〜12月数字: OFF",
      newSeedBtn: "新規配札",
      aiCalledKoi: "AIが「こいこい」宣言！",
      youCalledKoi: "あなたが「こいこい」宣言！",
      koikoiEyebrow: "役成立",
      koikoiTitle: "こいこい？ あがり？",
      koikoiBtn: "こいこい！（続行）",
      agariBtn: "あがり（得点確定）",
      winPlayer: "勝利 — あがり！",
      winAi: "AIのあがり",
      winDraw: "引き分け（流局）",
      scoreLine: "獲得得点: {pts}{unit}（基本 {base}文 × {mult}倍）",
      drawLine: "双方の手札を使い切り、役なしで流局しました。",
      verifyTitle: "SHA-256 公正配札証明（48枚検証）",
      verifyLocked: "第1手前に事前コミット済み — 終局後に全48枚の並び順を公開検証できます。",
      verifyPass: "✓ 100% VERIFIED（WebCrypto SHA-256 完全一致）",
      verifyFail: "検証不一致",
      verifySeedLabel: "Mulberry32 シード値",
      verifyRedeal: "再配札",
      verifyCommitLabel: "対局前コミット SHA-256 ハッシュ",
      verifyRecompLabel: "即時再計算 SHA-256（WebCrypto）",
      verifyPayloadLabel: "検証ペイロード（全48枚）",
      verifyGroups: { player: "あなた (1〜8)", ai: "相手AI (9〜16)", field: "場札 (17〜24)", draw: "山札 (25〜48)" },
      copiedLink: "本日の公正シードURLをコピーしました！",
      copiedHash: "SHA-256 公正証明をコピーしました！",
      scrollSaved: "9:16 浮世絵役絵巻 PNG を保存しました！",
      scrollHeader: "朱札 AKEFUDA · 花札こいこい",
      scrollSub: "江戸畳・SHA-256公正配札エディション",
      scrollVerified: "SHA-256 公正配札 ✓ 検証済",
      scrollNoYaku: "流局 · 全48枚公正検証済",
      scrollFooter: "devluce-studio.web.app/akefuda",
    },
    ko: {
      ptsUnit: "문",
      you: "나",
      ai: "정직 AI",
      tiers: { ume: "매(입문)", take: "죽(중급)", matsu: "송(명인)" },
      ranks: { hikari: "광", tane: "열끗", tanzaku: "띠", kasu: "피" },
      rankShort: { hikari: "光", tane: "種", tanzaku: "短", kasu: "" },
      months: ["송학", "매조", "벚꽃", "등나무", "창포", "모란", "싸리", "공산", "국화", "단풍", "버들", "오동"],
      yaku: {
        goko: "오광(五光)",
        shiko: "사광(四光)",
        ameshiko: "비사광(雨四光)",
        sanko: "삼광(三光)",
        inoshikacho: "저록접(猪鹿蝶)",
        hanami: "꽃놀이 한 잔",
        tsukimi: "달맞이 한 잔",
        akatan: "홍단(赤短)",
        aotan: "청단(青短)",
        tane: "열끗 (5장+)",
        tanzaku: "띠 (5장+)",
        kasu: "피 (10장+)",
      },
      promptPlay: "손패를 탭하면 매칭되는 바닥패가 금박으로 빛납니다.",
      promptSelectedMatch: "금박으로 빛나는 바닥패(또는 선택한 손패)를 탭해 획득하세요!",
      promptSelectedDiscard: "매칭 바닥패 없음 — 선택한 손패를 한 번 더 탭해 바닥에 내려놓습니다.",
      promptChooseHand: "바닥에 같은 월 패가 2장 있습니다. 가져올 금박 패를 선택하세요.",
      promptChooseDraw: "뒤집은 산패가 2장과 일치합니다! 가져올 금박 패를 선택하세요.",
      promptAiTurn: "Zero-Peeking AI가 수를 두고 있습니다…",
      promptKoiKoi: "족보 완성! 코이코이로 고득점을 노리거나 아가리로 점수를 확정하세요.",
      promptOver: "1국 종료! SHA-256으로 48장 전체 배패를 검증하고 9:16 두루마리 PNG를 저장해 보세요.",
      radarEmpty: "패를 모으면 10대 족보 완성 임박 현황이 실시간 표시됩니다.",
      deckLabel: "산패",
      badgeOn: "1~12월 숫자: ON",
      badgeOff: "1~12월 숫자: OFF",
      newSeedBtn: "새 배패",
      aiCalledKoi: "AI가 코이코이 선언!",
      youCalledKoi: "내가 코이코이 선언!",
      koikoiEyebrow: "족보 달성",
      koikoiTitle: "코이코이? 아가리?",
      koikoiBtn: "코이코이! (계속)",
      agariBtn: "아가리 (점수 확정)",
      winPlayer: "승리 — 아가리!",
      winAi: "AI 승리",
      winDraw: "무승부 (나가리)",
      scoreLine: "최종 점수: {pts}{unit} (기본 {base}문 × {mult}배)",
      drawLine: "모든 손패를 사용했으나 성립된 족보가 없어 무승부입니다.",
      verifyTitle: "SHA-256 공정 시드 48패 검증",
      verifyLocked: "1턴 시작 전 사전 커밋 완료 — 대국 종료 후 48장 전체 순서를 공개 검증합니다.",
      verifyPass: "✓ 100% VERIFIED (WebCrypto SHA-256 완전 일치)",
      verifyFail: "검증 불일치",
      verifySeedLabel: "Mulberry32 유효 시드",
      verifyRedeal: "재배패",
      verifyCommitLabel: "대국 전 커밋 SHA-256 해시",
      verifyRecompLabel: "실시간 재계산 SHA-256 (WebCrypto)",
      verifyPayloadLabel: "정규 커밋 페이로드 (48패 전체)",
      verifyGroups: { player: "내 패 (1~8)", ai: "AI 패 (9~16)", field: "바닥패 (17~24)", draw: "산패 (25~48)" },
      copiedLink: "오늘의 공정 시드 링크를 복사했습니다!",
      copiedHash: "SHA-256 공정 시드 증명을 복사했습니다!",
      scrollSaved: "9:16 우키요에 두루마리 PNG를 저장했습니다!",
      scrollHeader: "AKEFUDA · 일본 화투 코이코이",
      scrollSub: "에도 다다미 SHA-256 공정 시드 에디션",
      scrollVerified: "SHA-256 공정 시드 ✓ 검증 완료",
      scrollNoYaku: "무승부 · 48패 무조작 검증 완료",
      scrollFooter: "devluce-studio.web.app/akefuda",
    },
    es: {
      ptsUnit: "pts",
      you: "Tú",
      ai: "IA Honesta",
      tiers: { ume: "Ciruelo", take: "Bambú", matsu: "Pino" },
      ranks: { hikari: "Brillante", tane: "Animal", tanzaku: "Cinta", kasu: "Básico" },
      rankShort: { hikari: "★", tane: "◆", tanzaku: "▬", kasu: "" },
      months: ["Pino", "Ciruelo", "Cerezo", "Glicinia", "Lirio", "Peonía", "Trébol", "Luna", "Crisant.", "Arce", "Sauce", "Paulownia"],
      yaku: {
        goko: "Cinco Brillantes",
        shiko: "Cuatro Brillantes",
        ameshiko: "Cuatro con Lluvia",
        sanko: "Tres Brillantes",
        inoshikacho: "Jabalí-Ciervo-Mariposa",
        hanami: "Blossom Viewing Cup",
        tsukimi: "Moon Viewing Cup",
        akatan: "Cintas Rojas",
        aotan: "Cintas Azules",
        tane: "Animales (5+)",
        tanzaku: "Cintas (5+)",
        kasu: "Básicos (10+)",
      },
      promptPlay: "Toca una carta de tu mano: las coincidencias de la mesa brillan en oro.",
      promptSelectedMatch: "Toca la carta resaltada en oro (o vuelve a tocar tu carta) para capturar.",
      promptSelectedDiscard: "Sin coincidencia: toca tu carta otra vez para dejarla en la mesa.",
      promptChooseHand: "¡Dos coincidencias en mesa! Elige una carta resaltada en oro.",
      promptChooseDraw: "¡La carta robada coincide con dos! Elige una en oro.",
      promptAiTurn: "Turno de la IA sin trampas…",
      promptKoiKoi: "¡Yaku logrado! Elige Koi-Koi para seguir o Agari para asegurar tus puntos.",
      promptOver: "¡Ronda completada! Verifica las 48 cartas con SHA-256 o guarda tu pergamino 9:16.",
      radarEmpty: "Captura cartas para seguir tu progreso en los 10 Yaku clásicos.",
      deckLabel: "Mazo",
      badgeOn: "Meses 1-12: SÍ",
      badgeOff: "Meses 1-12: NO",
      newSeedBtn: "Barajar Nuevo",
      aiCalledKoi: "¡La IA pidió Koi-Koi!",
      youCalledKoi: "¡Pediste Koi-Koi!",
      koikoiEyebrow: "Yaku Logrado",
      koikoiTitle: "¿Seguir (Koi-Koi) o Cobrar (Agari)?",
      koikoiBtn: "¡Koi-Koi! (Seguir)",
      agariBtn: "Agari (Asegurar)",
      winPlayer: "¡Victoria en la Ronda!",
      winAi: "La IA ganó la ronda",
      winDraw: "Empate (Sin Yaku)",
      scoreLine: "Puntuación final: {pts} {unit} (Base {base} × {mult})",
      drawLine: "Se jugaron todas las cartas sin formar ningún Yaku.",
      verifyTitle: "Verificación SHA-256 Fair Seed",
      verifyLocked: "Fijado antes del turno 1: termina la ronda para revelar las 48 cartas.",
      verifyPass: "✓ 100 % VERIFICADO (WebCrypto SHA-256)",
      verifyFail: "Error de verificación",
      verifySeedLabel: "Semilla Mulberry32",
      verifyRedeal: "Rebarajado",
      verifyCommitLabel: "Hash SHA-256 Fijado al Inicio",
      verifyRecompLabel: "SHA-256 Recalculado (WebCrypto)",
      verifyPayloadLabel: "Carga Canónica (48 Cartas)",
      verifyGroups: { player: "Tú (1–8)", ai: "IA (9–16)", field: "Mesa (17–24)", draw: "Mazo (25–48)" },
      copiedLink: "¡Enlace de semilla diaria copiado!",
      copiedHash: "¡Prueba SHA-256 copiada!",
      scrollSaved: "¡Pergamino 9:16 PNG descargado!",
      scrollHeader: "AKEFUDA · HANAFUDA KOI-KOI",
      scrollSub: "EDICIÓN TATAMI EDO FAIR SEED",
      scrollVerified: "SHA-256 FAIR SEED ✓ VERIFICADO",
      scrollNoYaku: "Empate · 48 Cartas Verificadas",
      scrollFooter: "devluce-studio.web.app/akefuda",
    },
    de: {
      ptsUnit: "Pkt.",
      you: "Du",
      ai: "Faire KI",
      tiers: { ume: "Pflaume", take: "Bambus", matsu: "Kiefer" },
      ranks: { hikari: "Licht", tane: "Tier", tanzaku: "Band", kasu: "Grund" },
      rankShort: { hikari: "★", tane: "◆", tanzaku: "▬", kasu: "" },
      months: ["Kiefer", "Pflaume", "Kirsche", "Blauregen", "Schwertl.", "Pfingstr.", "Buschkl.", "Mond", "Chrysanth.", "Ahorn", "Weide", "Paulownia"],
      yaku: {
        goko: "Fünf Lichtkarten",
        shiko: "Vier Lichtkarten",
        ameshiko: "Regen-Vier-Licht",
        sanko: "Drei Lichtkarten",
        inoshikacho: "Eber-Hirsch-Schmetterling",
        hanami: "Blossom Viewing Cup",
        tsukimi: "Moon Viewing Cup",
        akatan: "Rote Bänder",
        aotan: "Blaue Bänder",
        tane: "Tiere (5+)",
        tanzaku: "Bänder (5+)",
        kasu: "Grundkarten (10+)",
      },
      promptPlay: "Tippe eine Handkarte an – passende Tischkarten leuchten in Blattgold.",
      promptSelectedMatch: "Tippe eine gold leuchtende Tischkarte (oder erneut deine Karte) zum Nehmen!",
      promptSelectedDiscard: "Kein Treffer – tippe deine gewählte Karte erneut zum Ablegen.",
      promptChooseHand: "Zwei Treffer auf dem Tisch! Wähle eine goldene Karte.",
      promptChooseDraw: "Gezogene Karte passt zu zwei Karten! Wähle eine goldene Karte.",
      promptAiTurn: "Faire KI ohne Kartenblick zieht…",
      promptKoiKoi: "Yaku erreicht! Wähle Koi-Koi zum Weiterspielen oder Agari zum Sichern.",
      promptOver: "Runde beendet! Prüfe alle 48 Karten per SHA-256 oder lade deine 9:16-Schriftrolle.",
      radarEmpty: "Sammle Karten, um deinen Fortschritt bei allen 10 Yaku live zu sehen.",
      deckLabel: "Stapel",
      badgeOn: "Monate 1-12: AN",
      badgeOff: "Monate 1-12: AUS",
      newSeedBtn: "Neu Mischen",
      aiCalledKoi: "KI ruft Koi-Koi!",
      youCalledKoi: "Du rufst Koi-Koi!",
      koikoiEyebrow: "Yaku Erreicht",
      koikoiTitle: "Koi-Koi oder Agari?",
      koikoiBtn: "Koi-Koi! (Weiter)",
      agariBtn: "Agari (Punkte sichern)",
      winPlayer: "Sieg — Runde gewonnen!",
      winAi: "KI gewinnt die Runde",
      winDraw: "Unentschieden (Kein Yaku)",
      scoreLine: "Endstand: {pts} {unit} (Basis {base} × {mult})",
      drawLine: "Alle Handkarten gespielt, kein Yaku gebildet.",
      verifyTitle: "SHA-256 Fair-Seed-Prüfung",
      verifyLocked: "Vor Zug 1 fixiert – beende die Runde, um alle 48 Karten aufzudecken.",
      verifyPass: "✓ 100 % GEPRÜFT (WebCrypto SHA-256)",
      verifyFail: "Prüffehler",
      verifySeedLabel: "Mulberry32 Seed",
      verifyRedeal: "Neugabe",
      verifyCommitLabel: "Vorab fixierter SHA-256-Hash",
      verifyRecompLabel: "Live neu berechnet (WebCrypto)",
      verifyPayloadLabel: "Kanonische Prüfdaten (48 Karten)",
      verifyGroups: { player: "Du (1–8)", ai: "KI (9–16)", field: "Tisch (17–24)", draw: "Stapel (25–48)" },
      copiedLink: "Tages-Seed-Link kopiert!",
      copiedHash: "SHA-256-Nachweis kopiert!",
      scrollSaved: "9:16-Schriftrolle PNG gespeichert!",
      scrollHeader: "AKEFUDA · HANAFUDA KOI-KOI",
      scrollSub: "EDO-TATAMI FAIR-SEED EDITION",
      scrollVerified: "SHA-256 FAIR SEED ✓ GEPRÜFT",
      scrollNoYaku: "Unentschieden · 48 Karten geprüft",
      scrollFooter: "devluce-studio.web.app/akefuda",
    },
    "zh-hant": {
      ptsUnit: "文",
      you: "你",
      ai: "公正 AI",
      tiers: { ume: "梅", take: "竹", matsu: "松" },
      ranks: { hikari: "光", tane: "種", tanzaku: "短", kasu: "カス" },
      rankShort: { hikari: "光", tane: "種", tanzaku: "短", kasu: "" },
      months: ["松", "梅", "櫻", "藤", "菖蒲", "牡丹", "萩", "芒", "菊", "紅葉", "柳", "桐"],
      yaku: {
        goko: "五光",
        shiko: "四光",
        ameshiko: "雨四光",
        sanko: "三光",
        inoshikacho: "豬鹿蝶",
        hanami: "花見一杯",
        tsukimi: "月見一杯",
        akatan: "赤短",
        aotan: "青短",
        tane: "種牌 (5張+)",
        tanzaku: "短冊 (5張+)",
        kasu: "カス (10張+)",
      },
      promptPlay: "點擊手牌時，場上同月配對牌會亮起金箔邊框。",
      promptSelectedMatch: "點擊發光場牌（或再次點擊已選手牌）即可吃牌！",
      promptSelectedDiscard: "場上無同月牌 — 再點一次已選手牌將其打出至場上。",
      promptChooseHand: "場上有 2 張同月牌！請選擇 1 張發光牌吃進。",
      promptChooseDraw: "翻出的山牌配對到 2 張場牌！請選擇 1 張發光牌。",
      promptAiTurn: "零偷看 AI 正在出牌…",
      promptKoiKoi: "役種成立！選擇「來來 (Koi-Koi)」續戰拚高分，或「胡牌 (Agari)」鎖定得分。",
      promptOver: "本局結束！立即以 SHA-256 驗證全 48 張牌序，或下載 9:16 浮世繪卷軸 PNG。",
      radarEmpty: "吃進牌後將即時顯示 10 大經典役種的聽牌進度。",
      deckLabel: "山牌",
      badgeOn: "1–12 月數字：開",
      badgeOff: "1–12 月數字：關",
      newSeedBtn: "重新洗牌",
      aiCalledKoi: "AI 宣告來來 (Koi-Koi)！",
      youCalledKoi: "你宣告來來 (Koi-Koi)！",
      koikoiEyebrow: "役種達成",
      koikoiTitle: "續戰來來？還是鎖定得分？",
      koikoiBtn: "來來！(繼續)",
      agariBtn: "胡牌 (鎖定得分)",
      winPlayer: "獲勝 — 成功胡牌！",
      winAi: "AI 贏得本局",
      winDraw: "和局（流局）",
      scoreLine: "最終得分：{pts}{unit}（基本 {base}文 × {mult}倍）",
      drawLine: "雙方手牌皆出完且未成役種，本局流局。",
      verifyTitle: "SHA-256 公正種子 48 牌驗證",
      verifyLocked: "第 1 手前已鎖定雜湊 — 終局後可揭露並驗證全部 48 張牌序。",
      verifyPass: "✓ 100% VERIFIED（WebCrypto SHA-256 完全相符）",
      verifyFail: "驗證不符",
      verifySeedLabel: "Mulberry32 有效種子",
      verifyRedeal: "重洗次數",
      verifyCommitLabel: "開局前承諾 SHA-256 雜湊",
      verifyRecompLabel: "本機即時重算 SHA-256 (WebCrypto)",
      verifyPayloadLabel: "標準驗證負載（全 48 張）",
      verifyGroups: { player: "你 (1–8)", ai: "AI (9–16)", field: "場牌 (17–24)", draw: "山牌 (25–48)" },
      copiedLink: "已複製今日公正種子連結！",
      copiedHash: "已複製 SHA-256 公正驗證碼！",
      scrollSaved: "已下載 9:16 浮世繪卷軸 PNG！",
      scrollHeader: "朱札 AKEFUDA · 花札來來",
      scrollSub: "江戶榻榻米 SHA-256 公正種子版",
      scrollVerified: "SHA-256 公正種子 ✓ 驗證通過",
      scrollNoYaku: "流局 · 48 張牌序驗證通過",
      scrollFooter: "devluce-studio.web.app/akefuda",
    },
  };

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i += 1) {
        el.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    return el;
  }

  function appendPlant(g, plant, kasuVariant, isHikari) {
    var v = kasuVariant || 1;
    if (plant === "pine") {
      g.appendChild(svgEl("path", { d: "M 14 146 Q 26 112 22 84 Q 36 102 44 146 Z", fill: UKIYOE.sumi }));
      g.appendChild(svgEl("path", { d: "M 60 146 Q 68 118 82 94 L 92 98 Q 80 122 76 146 Z", fill: UKIYOE.sumi }));
      g.appendChild(svgEl("path", { d: "M 8 106 Q 26 76 48 96 Q 34 114 8 106 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("path", { d: "M 48 116 Q 72 86 95 108 Q 76 128 48 116 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("path", { d: "M 16 136 Q 48 104 86 132 Q 52 146 16 136 Z", fill: UKIYOE.pineLight, stroke: UKIYOE.sumi, "stroke-width": 1.8 }));
      if (!isHikari) {
        g.appendChild(svgEl("path", { d: v === 2 ? "M 10 42 Q 36 14 66 36 Q 42 54 10 42 Z" : "M 36 38 Q 68 14 94 40 Q 64 56 36 38 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      }
    } else if (plant === "plum") {
      g.appendChild(svgEl("path", { d: "M 6 136 Q 32 104 54 88 Q 74 72 94 34", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 6, "stroke-linecap": "round" }));
      g.appendChild(svgEl("path", { d: "M 38 102 Q 24 72 16 42", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 4, "stroke-linecap": "round" }));
      g.appendChild(svgEl("path", { d: "M 58 84 Q 78 96 92 114", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 3.5, "stroke-linecap": "round" }));
      [[22, 52, 9], [76, 48, 10], [48, 112, 9], [v === 2 ? 78 : 26, v === 2 ? 104 : 118, 8]].forEach(function (b) {
        var cx = b[0], cy = b[1], r = b[2];
        [[0, -0.55], [0.52, -0.15], [0.34, 0.48], [-0.34, 0.48], [-0.52, -0.15]].forEach(function (off) {
          g.appendChild(svgEl("circle", { cx: cx + r * off[0], cy: cy + r * off[1], r: r * 0.52, fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 1.2 }));
        });
        g.appendChild(svgEl("circle", { cx: cx, cy: cy, r: r * 0.3, fill: UKIYOE.goldBright }));
      });
    } else if (plant === "cherry") {
      g.appendChild(svgEl("path", { d: "M 4 38 Q 38 48 64 32 Q 82 22 96 28", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 5.5, "stroke-linecap": "round" }));
      g.appendChild(svgEl("path", { d: "M 32 42 Q 20 68 12 90", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 3.5, "stroke-linecap": "round" }));
      var blossoms = [[26, 32, 13], [66, 26, 14], [82, 52, 12], [22, 66, 11]];
      if (!isHikari) blossoms.push([v === 2 ? 64 : 44, 112, 13]);
      blossoms.forEach(function (b) {
        g.appendChild(svgEl("circle", { cx: b[0], cy: b[1], r: b[2], fill: UKIYOE.sakura, stroke: UKIYOE.vermilion, "stroke-width": 1.6 }));
        g.appendChild(svgEl("circle", { cx: b[0] - 4, cy: b[1] - 3, r: b[2] * 0.45, fill: UKIYOE.washi, opacity: 0.65 }));
        g.appendChild(svgEl("circle", { cx: b[0], cy: b[1], r: 3, fill: UKIYOE.vermilion }));
      });
    } else if (plant === "wisteria") {
      g.appendChild(svgEl("path", { d: "M 4 16 Q 48 6 96 18", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 5 }));
      g.appendChild(svgEl("path", { d: "M 18 14 L 18 76 M 46 12 L 46 98 M 78 15 L 78 82", stroke: UKIYOE.sumi, "stroke-width": 2 }));
      [[18, 5], [46, 7], [78, v === 2 ? 6 : 5]].forEach(function (col) {
        for (var ri = 0; ri < col[1]; ri += 1) {
          var y = 24 + ri * 12;
          var sp = Math.max(4, 12 - ri * 1.4);
          g.appendChild(svgEl("ellipse", { cx: col[0] - sp * 0.5, cy: y, rx: 5.5, ry: 4.5, fill: UKIYOE.plum, stroke: UKIYOE.sumi, "stroke-width": 1.1 }));
          g.appendChild(svgEl("ellipse", { cx: col[0] + sp * 0.5, cy: y, rx: 5.5, ry: 4.5, fill: UKIYOE.plumLight, stroke: UKIYOE.sumi, "stroke-width": 1.1 }));
        }
      });
      g.appendChild(svgEl("path", { d: "M 8 144 Q 26 116 44 144 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
      g.appendChild(svgEl("path", { d: "M 56 144 Q 76 118 94 144 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
    } else if (plant === "iris") {
      g.appendChild(svgEl("path", { d: "M 4 126 Q 28 118 52 126 T 96 126 L 96 146 L 4 146 Z", fill: UKIYOE.indigo, opacity: 0.85 }));
      g.appendChild(svgEl("path", { d: "M 18 134 Q 14 78 24 34 Q 30 82 28 134 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      g.appendChild(svgEl("path", { d: "M 44 134 Q 52 74 42 26 Q 58 76 54 134 Z", fill: UKIYOE.pineLight, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      g.appendChild(svgEl("path", { d: "M 74 134 Q 86 82 78 40 Q 72 86 66 134 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      [[26, 48], [v === 2 ? 74 : 52, 36]].forEach(function (f) {
        g.appendChild(svgEl("path", { d: "M " + f[0] + " " + (f[1] - 14) + " Q " + (f[0] + 12) + " " + (f[1] - 4) + " " + f[0] + " " + (f[1] + 8) + " Q " + (f[0] - 12) + " " + (f[1] - 4) + " " + f[0] + " " + (f[1] - 14) + " Z", fill: UKIYOE.plum, stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
        g.appendChild(svgEl("ellipse", { cx: f[0] - 8, cy: f[1] + 4, rx: 7, ry: 4, fill: UKIYOE.plumLight, stroke: UKIYOE.sumi, "stroke-width": 1.2 }));
        g.appendChild(svgEl("ellipse", { cx: f[0] + 8, cy: f[1] + 4, rx: 7, ry: 4, fill: UKIYOE.plumLight, stroke: UKIYOE.sumi, "stroke-width": 1.2 }));
        g.appendChild(svgEl("circle", { cx: f[0], cy: f[1] + 1, r: 2.8, fill: UKIYOE.goldBright }));
      });
    } else if (plant === "peony") {
      g.appendChild(svgEl("path", { d: "M 6 144 Q 24 94 52 114 Q 78 96 94 144 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      [[32, 112, 19], [70, v === 2 ? 104 : 118, 17]].forEach(function (p) {
        g.appendChild(svgEl("circle", { cx: p[0], cy: p[1], r: p[2], fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 1.8 }));
        g.appendChild(svgEl("circle", { cx: p[0] - 5, cy: p[1] - 4, r: p[2] * 0.62, fill: UKIYOE.vermilionBright, stroke: UKIYOE.sumi, "stroke-width": 1.2 }));
        g.appendChild(svgEl("circle", { cx: p[0], cy: p[1], r: 5, fill: UKIYOE.goldBright, stroke: UKIYOE.sumi, "stroke-width": 1.1 }));
      });
    } else if (plant === "bush_clover") {
      g.appendChild(svgEl("path", { d: "M 10 144 Q 26 96 52 74 Q 74 58 92 48", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 3 }));
      g.appendChild(svgEl("path", { d: "M 28 144 Q 42 106 20 62", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 2.5 }));
      [[24, 120, UKIYOE.pine], [38, 98, UKIYOE.vermilion], [56, 80, UKIYOE.pineLight], [74, 66, UKIYOE.vermilion], [20, 78, UKIYOE.vermilion], [78, 108, UKIYOE.pine]].forEach(function (l) {
        g.appendChild(svgEl("ellipse", { cx: l[0], cy: l[1], rx: 8, ry: 4.5, fill: l[2], stroke: UKIYOE.sumi, "stroke-width": 1.2 }));
        g.appendChild(svgEl("ellipse", { cx: l[0] + 7, cy: l[1] - 6, rx: 6, ry: 3.8, fill: l[2], stroke: UKIYOE.sumi, "stroke-width": 1.1 }));
      });
    } else if (plant === "susuki") {
      g.appendChild(svgEl("rect", { x: 2, y: 2, width: 96, height: isHikari ? 86 : 72, fill: isHikari ? UKIYOE.vermilion : UKIYOE.vermilionBright, opacity: isHikari ? 1 : 0.85 }));
      g.appendChild(svgEl("path", { d: "M 2 94 Q 50 56 98 94 L 98 146 L 2 146 Z", fill: UKIYOE.sumi }));
      g.appendChild(svgEl("path", { d: "M 22 138 Q 28 108 38 92 M 52 140 Q 54 108 48 88 M 78 138 Q 72 110 64 94", fill: "none", stroke: UKIYOE.gold, "stroke-width": 2 }));
    } else if (plant === "chrysanthemum") {
      g.appendChild(svgEl("path", { d: "M 6 144 Q 20 100 50 116 Q 82 98 94 144 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      var mums = [[28, 112, 16, UKIYOE.goldBright], [72, 114, 15, UKIYOE.vermilion]];
      if (v === 2) mums.push([50, 86, 13, UKIYOE.gold]);
      mums.forEach(function (fl) {
        g.appendChild(svgEl("circle", { cx: fl[0], cy: fl[1], r: fl[2], fill: fl[3], stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
        [0, 45, 90, 135].forEach(function (deg) {
          var rad = (deg * Math.PI) / 180;
          var dx = Math.cos(rad) * (fl[2] - 2);
          var dy = Math.sin(rad) * (fl[2] - 2);
          g.appendChild(svgEl("line", { x1: fl[0] - dx, y1: fl[1] - dy, x2: fl[0] + dx, y2: fl[1] + dy, stroke: UKIYOE.sumi, "stroke-width": 1.2 }));
        });
        g.appendChild(svgEl("circle", { cx: fl[0], cy: fl[1], r: 4.5, fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 1 }));
      });
    } else if (plant === "maple") {
      g.appendChild(svgEl("path", { d: "M 6 24 Q 44 40 94 20", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 4.5 }));
      [[24, 36, UKIYOE.vermilion], [66, 30, UKIYOE.vermilionBright], [80, 58, UKIYOE.gold], [34, 66, UKIYOE.vermilion], [v === 2 ? 68 : 26, 122, UKIYOE.vermilion]].forEach(function (m) {
        var x = m[0], y = m[1];
        var pts = x + "," + (y - 13) + " " + (x + 5) + "," + (y - 5) + " " + (x + 13) + "," + (y - 6) + " " + (x + 7) + "," + (y + 2) + " " + (x + 10) + "," + (y + 11) + " " + x + "," + (y + 6) + " " + (x - 10) + "," + (y + 11) + " " + (x - 7) + "," + (y + 2) + " " + (x - 13) + "," + (y - 6) + " " + (x - 5) + "," + (y - 5);
        g.appendChild(svgEl("polygon", { points: pts, fill: m[2], stroke: UKIYOE.sumi, "stroke-width": 1.3 }));
      });
    } else if (plant === "willow") {
      g.appendChild(svgEl("line", { x1: 16, y1: 12, x2: 10, y2: 112, stroke: UKIYOE.indigoSoft, "stroke-width": 1.2, opacity: 0.55 }));
      g.appendChild(svgEl("line", { x1: 48, y1: 10, x2: 42, y2: 110, stroke: UKIYOE.indigoSoft, "stroke-width": 1.2, opacity: 0.55 }));
      g.appendChild(svgEl("line", { x1: 84, y1: 12, x2: 78, y2: 112, stroke: UKIYOE.indigoSoft, "stroke-width": 1.2, opacity: 0.55 }));
      g.appendChild(svgEl("path", { d: "M 10 10 Q 18 66 12 126 M 30 8 Q 36 62 28 118 M 74 8 Q 82 64 76 126", fill: "none", stroke: UKIYOE.pine, "stroke-width": 3 }));
      g.appendChild(svgEl("path", { d: "M 4 128 Q 50 116 96 128 L 96 146 L 4 146 Z", fill: UKIYOE.indigo }));
      if (!isHikari && v === 1) {
        g.appendChild(svgEl("polygon", { points: "52,24 38,62 52,62 42,102 68,54 54,54", fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      }
    } else if (plant === "paulownia") {
      g.appendChild(svgEl("path", { d: "M 8 144 Q 10 104 34 102 Q 50 88 66 102 Q 90 104 92 144 Z", fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("path", { d: "M 50 144 L 50 96 M 50 124 L 22 114 M 50 124 L 78 114", stroke: UKIYOE.sumi, "stroke-width": 2 }));
      [30, 50, 70].forEach(function (cx) {
        g.appendChild(svgEl("line", { x1: cx, y1: 96, x2: cx, y2: isHikari ? 68 : 42, stroke: UKIYOE.sumi, "stroke-width": 2 }));
        g.appendChild(svgEl("circle", { cx: cx, cy: isHikari ? 74 : 50, r: 6, fill: v === 3 ? UKIYOE.goldBright : UKIYOE.plum, stroke: UKIYOE.sumi, "stroke-width": 1.3 }));
        g.appendChild(svgEl("circle", { cx: cx, cy: isHikari ? 86 : 64, r: 7, fill: v === 3 ? UKIYOE.gold : UKIYOE.plumLight, stroke: UKIYOE.sumi, "stroke-width": 1.3 }));
      });
    }
  }

  function appendSymbol(g, sym) {
    if (sym === "none") return;
    if (sym === "crane") {
      g.appendChild(svgEl("circle", { cx: 30, cy: 34, r: 22, fill: UKIYOE.goldBright, opacity: 0.35 }));
      g.appendChild(svgEl("circle", { cx: 30, cy: 34, r: 16, fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
      g.appendChild(svgEl("path", { d: "M 46 84 Q 68 70 86 80 Q 74 98 50 96 Z", fill: UKIYOE.washi, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("path", { d: "M 70 80 Q 82 78 90 88 Q 76 92 68 88 Z", fill: UKIYOE.sumi }));
      g.appendChild(svgEl("path", { d: "M 52 84 Q 44 62 56 46", fill: "none", stroke: UKIYOE.sumi, "stroke-width": 4, "stroke-linecap": "round" }));
      g.appendChild(svgEl("circle", { cx: 58, cy: 44, r: 5, fill: UKIYOE.washi, stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
      g.appendChild(svgEl("circle", { cx: 58, cy: 41, r: 2.6, fill: UKIYOE.vermilion }));
      g.appendChild(svgEl("polygon", { points: "62,43 74,45 62,47", fill: UKIYOE.gold, stroke: UKIYOE.sumi, "stroke-width": 1 }));
      g.appendChild(svgEl("line", { x1: 56, y1: 96, x2: 54, y2: 124, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("line", { x1: 64, y1: 96, x2: 66, y2: 124, stroke: UKIYOE.sumi, "stroke-width": 2 }));
    } else if (sym === "warbler") {
      g.appendChild(svgEl("ellipse", { cx: 54, cy: 70, rx: 18, ry: 11, fill: UKIYOE.pineLight, stroke: UKIYOE.sumi, "stroke-width": 1.8 }));
      g.appendChild(svgEl("ellipse", { cx: 50, cy: 74, rx: 11, ry: 6, fill: UKIYOE.goldBright }));
      g.appendChild(svgEl("circle", { cx: 36, cy: 64, r: 8, fill: UKIYOE.pine, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      g.appendChild(svgEl("polygon", { points: "28,64 19,67 28,69", fill: UKIYOE.gold, stroke: UKIYOE.sumi, "stroke-width": 1 }));
      g.appendChild(svgEl("polygon", { points: "70,68 88,60 82,76", fill: UKIYOE.sumi }));
    } else if (sym === "curtain") {
      g.appendChild(svgEl("rect", { x: 4, y: 64, width: 92, height: 14, fill: UKIYOE.goldBright, opacity: 0.45 }));
      g.appendChild(svgEl("rect", { x: 6, y: 84, width: 88, height: 58, fill: UKIYOE.washi, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("rect", { x: 6, y: 84, width: 88, height: 16, fill: UKIYOE.indigo }));
      g.appendChild(svgEl("rect", { x: 6, y: 114, width: 88, height: 14, fill: UKIYOE.vermilion }));
      g.appendChild(svgEl("rect", { x: 6, y: 128, width: 88, height: 14, fill: UKIYOE.indigo }));
      g.appendChild(svgEl("polygon", { points: "50,96 58,107 50,118 42,107", fill: UKIYOE.gold, stroke: UKIYOE.sumi, "stroke-width": 1.4 }));
    } else if (sym === "cuckoo") {
      g.appendChild(svgEl("path", { d: "M 76 34 A 12 12 0 1 0 88 50 A 9 9 0 1 1 76 34 Z", fill: UKIYOE.goldBright, stroke: UKIYOE.sumi, "stroke-width": 1.2 }));
      g.appendChild(svgEl("path", { d: "M 22 92 Q 44 76 74 88 Q 56 102 32 100 Z", fill: UKIYOE.indigo, stroke: UKIYOE.sumi, "stroke-width": 1.8 }));
      g.appendChild(svgEl("path", { d: "M 42 82 Q 30 56 58 68 Z", fill: UKIYOE.sumi }));
      g.appendChild(svgEl("polygon", { points: "22,92 12,95 24,97", fill: UKIYOE.vermilion }));
    } else if (sym === "bridge") {
      g.appendChild(svgEl("polygon", { points: "6,96 62,78 72,88 16,108", fill: UKIYOE.gold, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("polygon", { points: "36,104 94,88 94,102 44,118", fill: UKIYOE.ochre, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("line", { x1: 20, y1: 106, x2: 20, y2: 128, stroke: UKIYOE.sumi, "stroke-width": 3.5 }));
      g.appendChild(svgEl("line", { x1: 56, y1: 114, x2: 56, y2: 136, stroke: UKIYOE.sumi, "stroke-width": 3.5 }));
    } else if (sym === "butterflies") {
      [[34, 46, UKIYOE.goldBright, UKIYOE.vermilion], [68, 62, UKIYOE.vermilionBright, UKIYOE.goldBright]].forEach(function (bf) {
        g.appendChild(svgEl("ellipse", { cx: bf[0] - 10, cy: bf[1] - 6, rx: 10, ry: 7, fill: bf[2], stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
        g.appendChild(svgEl("ellipse", { cx: bf[0] + 10, cy: bf[1] - 6, rx: 10, ry: 7, fill: bf[2], stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
        g.appendChild(svgEl("ellipse", { cx: bf[0] - 7, cy: bf[1] + 6, rx: 7, ry: 5, fill: bf[3], stroke: UKIYOE.sumi, "stroke-width": 1.3 }));
        g.appendChild(svgEl("ellipse", { cx: bf[0] + 7, cy: bf[1] + 6, rx: 7, ry: 5, fill: bf[3], stroke: UKIYOE.sumi, "stroke-width": 1.3 }));
        g.appendChild(svgEl("rect", { x: bf[0] - 2, y: bf[1] - 10, width: 4, height: 20, rx: 2, fill: UKIYOE.sumi }));
      });
    } else if (sym === "boar") {
      g.appendChild(svgEl("ellipse", { cx: 52, cy: 70, rx: 28, ry: 18, fill: UKIYOE.ochre, stroke: UKIYOE.sumi, "stroke-width": 2.2 }));
      g.appendChild(svgEl("ellipse", { cx: 24, cy: 72, rx: 9, ry: 7, fill: UKIYOE.sumi }));
      g.appendChild(svgEl("path", { d: "M 18 76 Q 12 68 20 64", fill: "none", stroke: UKIYOE.washi, "stroke-width": 2.4 }));
      g.appendChild(svgEl("circle", { cx: 34, cy: 64, r: 2.2, fill: UKIYOE.washi }));
      g.appendChild(svgEl("line", { x1: 36, y1: 84, x2: 32, y2: 104, stroke: UKIYOE.sumi, "stroke-width": 4 }));
      g.appendChild(svgEl("line", { x1: 66, y1: 84, x2: 70, y2: 104, stroke: UKIYOE.sumi, "stroke-width": 4 }));
    } else if (sym === "moon") {
      g.appendChild(svgEl("circle", { cx: 34, cy: 36, r: 24, fill: UKIYOE.goldBright, opacity: 0.32 }));
      g.appendChild(svgEl("circle", { cx: 34, cy: 36, r: 19, fill: UKIYOE.washi, stroke: UKIYOE.gold, "stroke-width": 1.6 }));
    } else if (sym === "geese") {
      [[26, 34], [54, 24], [74, 46]].forEach(function (pt) {
        g.appendChild(svgEl("path", { d: "M " + (pt[0] - 14) + " " + (pt[1] + 4) + " Q " + (pt[0] - 4) + " " + (pt[1] - 8) + " " + pt[0] + " " + pt[1] + " Q " + (pt[0] + 4) + " " + (pt[1] - 8) + " " + (pt[0] + 14) + " " + (pt[1] + 4), fill: "none", stroke: UKIYOE.sumi, "stroke-width": 3.2, "stroke-linecap": "round" }));
      });
    } else if (sym === "autumn_cup") {
      g.appendChild(svgEl("path", { d: "M 22 46 Q 50 38 78 46 L 70 68 Q 50 76 30 68 Z", fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("ellipse", { cx: 50, cy: 46, rx: 28, ry: 8, fill: UKIYOE.vermilionBright, stroke: UKIYOE.goldBright, "stroke-width": 2.2 }));
      g.appendChild(svgEl("rect", { x: 38, y: 70, width: 24, height: 7, rx: 2, fill: UKIYOE.gold, stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
      g.appendChild(svgEl("polygon", { points: "50,42 56,46 50,50 44,46", fill: UKIYOE.goldBright }));
    } else if (sym === "deer") {
      g.appendChild(svgEl("ellipse", { cx: 54, cy: 96, rx: 22, ry: 14, fill: UKIYOE.ochre, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("circle", { cx: 48, cy: 94, r: 2.2, fill: UKIYOE.washi }));
      g.appendChild(svgEl("circle", { cx: 58, cy: 91, r: 2.2, fill: UKIYOE.washi }));
      g.appendChild(svgEl("path", { d: "M 38 90 Q 34 72 44 66", fill: "none", stroke: UKIYOE.ochre, "stroke-width": 9, "stroke-linecap": "round" }));
      g.appendChild(svgEl("ellipse", { cx: 48, cy: 66, rx: 8, ry: 5.5, fill: UKIYOE.ochre, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      g.appendChild(svgEl("path", { d: "M 44 61 L 36 48 M 50 61 L 58 48", stroke: UKIYOE.sumi, "stroke-width": 2, "stroke-linecap": "round" }));
      g.appendChild(svgEl("line", { x1: 40, y1: 108, x2: 36, y2: 132, stroke: UKIYOE.sumi, "stroke-width": 3 }));
      g.appendChild(svgEl("line", { x1: 66, y1: 108, x2: 70, y2: 132, stroke: UKIYOE.sumi, "stroke-width": 3 }));
    } else if (sym === "rainman") {
      g.appendChild(svgEl("circle", { cx: 50, cy: 40, r: 26, fill: UKIYOE.goldBright, opacity: 0.25 }));
      g.appendChild(svgEl("path", { d: "M 18 54 Q 50 26 82 54 Z", fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("circle", { cx: 50, cy: 64, r: 7, fill: UKIYOE.washi, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      g.appendChild(svgEl("path", { d: "M 34 122 L 42 72 L 58 72 L 66 122 Z", fill: UKIYOE.indigo, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("ellipse", { cx: 24, cy: 116, rx: 7, ry: 5, fill: UKIYOE.pineLight, stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
    } else if (sym === "swallow") {
      g.appendChild(svgEl("path", { d: "M 16 74 Q 44 50 84 68 Q 56 80 34 78 Z", fill: UKIYOE.indigo, stroke: UKIYOE.sumi, "stroke-width": 1.8 }));
      g.appendChild(svgEl("path", { d: "M 34 62 Q 20 38 56 54 Z", fill: UKIYOE.sumi }));
      g.appendChild(svgEl("circle", { cx: 30, cy: 72, r: 5, fill: UKIYOE.vermilion }));
    } else if (sym === "phoenix") {
      g.appendChild(svgEl("circle", { cx: 50, cy: 38, r: 24, fill: UKIYOE.goldBright, opacity: 0.45 }));
      g.appendChild(svgEl("path", { d: "M 22 46 Q 50 18 78 46 Q 56 54 44 54 Z", fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 1.8 }));
      g.appendChild(svgEl("path", { d: "M 14 34 Q 36 42 46 56 Q 28 60 14 34 Z", fill: UKIYOE.goldBright, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      g.appendChild(svgEl("path", { d: "M 86 34 Q 64 42 54 56 Q 72 60 86 34 Z", fill: UKIYOE.goldBright, stroke: UKIYOE.sumi, "stroke-width": 1.6 }));
      g.appendChild(svgEl("circle", { cx: 50, cy: 32, r: 6, fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 1.5 }));
      g.appendChild(svgEl("path", { d: "M 48 56 Q 32 76 20 84 M 50 56 Q 50 78 50 88 M 52 56 Q 68 76 80 84", stroke: UKIYOE.gold, "stroke-width": 3, "stroke-linecap": "round" }));
    }
  }

  function appendRibbon(g, ribbonType) {
    if (!ribbonType) return;
    if (ribbonType === "akatan") {
      g.appendChild(svgEl("rect", { x: 56, y: 20, width: 24, height: 78, rx: 2, fill: UKIYOE.vermilion, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("rect", { x: 60, y: 24, width: 16, height: 70, fill: "none", stroke: UKIYOE.goldBright, "stroke-width": 1.1 }));
      g.appendChild(svgEl("path", { d: "M 68 32 Q 64 40 70 46 Q 65 54 71 62 Q 65 72 69 84", fill: "none", stroke: UKIYOE.washi, "stroke-width": 2.2, "stroke-linecap": "round" }));
    } else if (ribbonType === "aotan") {
      g.appendChild(svgEl("rect", { x: 56, y: 20, width: 24, height: 78, rx: 2, fill: UKIYOE.indigo, stroke: UKIYOE.sumi, "stroke-width": 2 }));
      g.appendChild(svgEl("rect", { x: 60, y: 24, width: 16, height: 70, fill: "none", stroke: UKIYOE.goldBright, "stroke-width": 1.3 }));
    } else {
      g.appendChild(svgEl("rect", { x: 56, y: 22, width: 24, height: 76, rx: 2, fill: UKIYOE.vermilionBright, stroke: UKIYOE.sumi, "stroke-width": 2 }));
    }
  }

  function buildCardSvg(card) {
    var svg = svgEl("svg", { viewBox: "0 0 100 148", "aria-hidden": "true" });
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 100, height: 148, fill: UKIYOE.washi }));
    var g = svgEl("g");
    appendPlant(g, card.plant, card.kasuVariant, card.rank === "hikari");
    appendSymbol(g, card.symbol);
    appendRibbon(g, card.ribbonType);
    svg.appendChild(g);
    svg.appendChild(svgEl("rect", { x: 2.5, y: 2.5, width: 95, height: 143, rx: 2, fill: "none", stroke: UKIYOE.sumi, "stroke-width": 1, opacity: 0.45 }));
    return svg;
  }

  function formatTodayKey() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function initThemeToggle() {
    var saved = null;
    try { saved = localStorage.getItem("akefuda-theme"); } catch (_) {}
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    var btns = document.querySelectorAll('[data-role="theme-toggle"]');
    btns.forEach(function (btn) {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.addEventListener("click", function () {
        var nowDark = document.documentElement.getAttribute("data-theme") !== "dark";
        if (nowDark) document.documentElement.setAttribute("data-theme", "dark");
        else document.documentElement.removeAttribute("data-theme");
        btn.setAttribute("aria-pressed", String(nowDark));
        try { localStorage.setItem("akefuda-theme", nowDark ? "dark" : "light"); } catch (_) {}
      });
    });
  }

  function initParlorDemo() {
    var root = document.getElementById("akefuda-demo");
    if (!root || !window.AkeFudaEngine) return;

    var E = window.AkeFudaEngine;
    var lang = root.getAttribute("data-lang") || "en";
    var T = I18N[lang] || I18N.en;
    var isCjk = lang === "ja" || lang === "ko" || lang === "zh-hant";

    var params = new URLSearchParams(window.location.search);
    var queryDate = params.get("daily");
    var dateKey = queryDate && /^\d{4}-\d{2}-\d{2}$/.test(queryDate) ? queryDate : formatTodayKey();

    var showBadges = !isCjk;
    var difficulty = "take";
    var selectedHandCardId = null;
    var aiTimer = null;
    var toastTimer = null;

    var state = E.createDemoRound({
      mode: "daily",
      difficulty: difficulty,
      seed: E.createDailySeed(dateKey),
      dailyDateKey: dateKey,
    });

    function q(role) {
      return root.querySelector('[data-role="' + role + '"]');
    }

    var elDateBadge = q("date-badge");
    var elSeedBtn = q("seed-btn");
    var elBadgeToggle = q("badge-toggle");
    var elNewSeedBtn = q("new-seed-btn");
    var elTierBtns = root.querySelectorAll("[data-tier]");
    var elAiLabel = q("ai-label");
    var elAiScore = q("ai-score");
    var elAiCounts = q("ai-counts");
    var elAiFan = q("ai-fan");
    var elRadarBar = q("radar-bar");
    var elPromptText = q("prompt-text");
    var elPromptHint = q("prompt-hint");
    var elDrawCount = q("draw-count");
    var elFieldGrid = q("field-grid");
    var elPlayerScore = q("player-score");
    var elPlayerCounts = q("player-counts");
    var elPlayerCapturedRow = q("player-captured-row");
    var elHandGrid = q("hand-grid");
    var elSealPanel = q("seal-panel");
    var elSealYaku = q("seal-yaku");
    var elKoiBtn = q("koikoi-btn");
    var elAgariBtn = q("agari-btn");
    var elResultPanel = q("result-panel");
    var elResultSeal = q("result-seal");
    var elResultTitle = q("result-title");
    var elResultSub = q("result-sub");
    var elResultYaku = q("result-yaku");
    var elVerifyBtn = q("verify-btn");
    var elScrollBtn = q("scroll-btn");
    var elCopyLinkBtn = q("copy-link-btn");
    var elReplayBtn = q("replay-btn");
    var elToast = q("demo-toast");

    var elModal = document.getElementById("fair-seed-modal");
    var elModalClose = elModal ? elModal.querySelector('[data-role="modal-close"]') : null;
    var elModalBody = elModal ? elModal.querySelector('[data-role="modal-body"]') : null;
    var elModalCopy = elModal ? elModal.querySelector('[data-role="modal-copy"]') : null;

    function showToast(msg) {
      if (!elToast) return;
      elToast.textContent = msg;
      elToast.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { elToast.hidden = true; }, 2800);
    }

    function cardLabel(cardId) {
      var c = E.CARD_BY_ID[cardId];
      return c.month + " · " + T.months[c.month - 1] + " (" + T.ranks[c.rank] + ")";
    }

    function createCardButton(cardId, opts) {
      var c = E.CARD_BY_ID[cardId];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hf-card";
      btn.setAttribute("aria-label", cardLabel(cardId));
      if (opts.selected) btn.classList.add("hf-card--selected");
      if (opts.matched) btn.classList.add("hf-card--match");
      if (opts.playableDot) btn.classList.add("hf-card--playable-dot");
      if (opts.dim) btn.classList.add("hf-card--dim");
      if (opts.disabled) btn.disabled = true;

      btn.appendChild(buildCardSvg(c));

      if (showBadges) {
        var mEl = document.createElement("span");
        mEl.className = "hf-card__month tabular";
        mEl.textContent = String(c.month);
        btn.appendChild(mEl);

        if (c.rank !== "kasu") {
          var rEl = document.createElement("span");
          rEl.className = "hf-card__rank hf-card__rank--" + c.rank;
          rEl.textContent = T.rankShort[c.rank];
          btn.appendChild(rEl);
        }
      }
      if (opts.onClick) btn.addEventListener("click", opts.onClick);
      return btn;
    }

    function renderCounts(container, ev) {
      container.replaceChildren();
      [
        [T.ranks.hikari, ev.hikariCount],
        [T.ranks.tane, ev.taneCount],
        [T.ranks.tanzaku, ev.tanzakuCount],
        [T.ranks.kasu, ev.kasuCount],
      ].forEach(function (pair) {
        var sp = document.createElement("span");
        sp.className = "captured-tag tabular";
        sp.textContent = pair[0] + " " + pair[1];
        container.appendChild(sp);
      });
    }

    function scheduleAiIfNeeded() {
      if (aiTimer) clearTimeout(aiTimer);
      if (state.phase === "ai_turn") {
        aiTimer = setTimeout(function () {
          state = E.executeAiTurn(state);
          selectedHandCardId = null;
          render();
          if (state.phase === "ai_turn") scheduleAiIfNeeded();
        }, 560);
      }
    }

    function handleHandClick(cardId) {
      if (state.phase === "player_choose_hand_match") {
        if (state.pendingHandCardId === cardId) {
          state = E.cancelPlayerHandChoice(state);
          selectedHandCardId = null;
          render();
        }
        return;
      }
      if (state.phase !== "player_play_hand") return;

      var matches = E.getMatchingFieldCards(state.field, cardId);
      if (selectedHandCardId === cardId) {
        if (matches.length === 2) {
          state = E.playPlayerHandCard(state, cardId, null);
        } else {
          state = E.playPlayerHandCard(state, cardId, matches[0] || null);
          selectedHandCardId = null;
          scheduleAiIfNeeded();
        }
        render();
        return;
      }

      selectedHandCardId = cardId;
      render();
    }

    function handleFieldClick(fieldCardId) {
      if (state.phase === "player_choose_hand_match" || state.phase === "player_choose_draw_match") {
        if (state.pendingMatchCandidates.indexOf(fieldCardId) >= 0) {
          state = E.selectPlayerFieldMatch(state, fieldCardId);
          selectedHandCardId = null;
          render();
          scheduleAiIfNeeded();
        }
        return;
      }
      if (state.phase === "player_play_hand" && selectedHandCardId) {
        var matches = E.getMatchingFieldCards(state.field, selectedHandCardId);
        if (matches.indexOf(fieldCardId) >= 0) {
          state = E.playPlayerHandCard(state, selectedHandCardId, fieldCardId);
          selectedHandCardId = null;
          render();
          scheduleAiIfNeeded();
        }
      }
    }

    function render() {
      if (elDateBadge) {
        elDateBadge.textContent = state.dailyDateKey ? state.dailyDateKey : ("#" + state.fairProof.effectiveSeed);
      }
      if (elSeedBtn) {
        elSeedBtn.textContent = "SHA-256: " + E.formatShortHash(state.fairProof.commitHash);
        elSeedBtn.classList.toggle("pill--verified", state.phase === "round_over");
      }
      if (elBadgeToggle) {
        elBadgeToggle.textContent = showBadges ? T.badgeOn : T.badgeOff;
      }
      if (elNewSeedBtn) {
        elNewSeedBtn.textContent = T.newSeedBtn;
      }

      elTierBtns.forEach(function (b) {
        var t = b.getAttribute("data-tier");
        b.textContent = T.tiers[t];
        b.classList.toggle("is-active", t === difficulty);
      });

      var aiEv = E.evaluateYaku(state.aiCaptured, state.rules);
      var plEv = E.evaluateYaku(state.playerCaptured, state.rules);

      if (elAiLabel) elAiLabel.textContent = T.ai + " (" + T.tiers[state.difficulty] + ")";
      if (elAiScore) elAiScore.textContent = aiEv.basePoints + " " + T.ptsUnit + (state.aiCalledKoiKoi ? " · Koi-Koi" : "");
      if (elAiCounts) renderCounts(elAiCounts, aiEv);
      if (elAiFan) {
        elAiFan.replaceChildren();
        for (var i = 0; i < state.aiHand.length; i += 1) {
          var back = document.createElement("span");
          back.className = "card-back-mini";
          elAiFan.appendChild(back);
        }
      }

      if (elPlayerScore) {
        elPlayerScore.textContent = plEv.basePoints + " " + T.ptsUnit + (state.playerCalledKoiKoi ? " · Koi-Koi" : "");
      }
      if (elPlayerCounts) renderCounts(elPlayerCounts, plEv);

      if (elPlayerCapturedRow) {
        elPlayerCapturedRow.replaceChildren();
        state.playerCaptured.forEach(function (cid) {
          var wrap = document.createElement("span");
          wrap.className = "captured-mini";
          wrap.title = cardLabel(cid);
          wrap.appendChild(buildCardSvg(E.CARD_BY_ID[cid]));
          elPlayerCapturedRow.appendChild(wrap);
        });
      }

      // Live Yaku Radar
      if (elRadarBar) {
        elRadarBar.replaceChildren();
        var lbl = document.createElement("span");
        lbl.className = "radar-label";
        lbl.textContent = "YAKU RADAR";
        elRadarBar.appendChild(lbl);

        var radar = E.computeYakuRadar(state.playerCaptured, state.playerHand, state.field, state.rules).slice(0, 5);
        if (radar.length === 0) {
          var empty = document.createElement("span");
          empty.style.fontSize = "0.8rem";
          empty.style.color = "var(--text-muted)";
          empty.textContent = T.radarEmpty;
          elRadarBar.appendChild(empty);
        } else {
          radar.forEach(function (item) {
            var sp = document.createElement("span");
            sp.className = "radar-item tabular";
            if (item.completed) sp.classList.add("radar-item--done");
            else if (item.actionableOnBoard) sp.classList.add("radar-item--hot");
            sp.textContent = (T.yaku[item.id] || item.id) + " " + item.current + "/" + item.target;
            elRadarBar.appendChild(sp);
          });
        }
      }

      // Prompt Bar
      var activeHighlightIds = [];
      if (state.phase === "player_choose_hand_match" || state.phase === "player_choose_draw_match") {
        activeHighlightIds = state.pendingMatchCandidates.slice();
      } else if (state.phase === "player_play_hand" && selectedHandCardId) {
        activeHighlightIds = E.getMatchingFieldCards(state.field, selectedHandCardId);
      }

      if (elPromptText && elPromptHint) {
        var promptMsg = T.promptPlay;
        var hintMsg = "";
        if (state.phase === "player_choose_hand_match") {
          promptMsg = T.promptChooseHand;
        } else if (state.phase === "player_choose_draw_match") {
          promptMsg = T.promptChooseDraw;
          hintMsg = cardLabel(state.pendingDrawnCardId);
        } else if (state.phase === "ai_turn") {
          promptMsg = T.promptAiTurn;
        } else if (state.phase === "player_koikoi_decision") {
          promptMsg = T.promptKoiKoi;
        } else if (state.phase === "round_over") {
          promptMsg = T.promptOver;
        } else if (selectedHandCardId) {
          promptMsg = activeHighlightIds.length > 0 ? T.promptSelectedMatch : T.promptSelectedDiscard;
          hintMsg = cardLabel(selectedHandCardId);
        } else if (state.lastAction && state.lastAction.koikoiCalled) {
          hintMsg = state.lastAction.actor === "ai" ? T.aiCalledKoi : T.youCalledKoi;
        }
        elPromptText.textContent = promptMsg;
        elPromptHint.textContent = hintMsg;
      }

      if (elDrawCount) {
        elDrawCount.textContent = T.deckLabel + " (" + state.drawPile.length + ")";
      }

      // Field Cards
      if (elFieldGrid) {
        elFieldGrid.replaceChildren();
        state.field.forEach(function (fid) {
          var isMatch = activeHighlightIds.indexOf(fid) >= 0;
          var clickable = isMatch && (
            state.phase === "player_play_hand" ||
            state.phase === "player_choose_hand_match" ||
            state.phase === "player_choose_draw_match"
          );
          elFieldGrid.appendChild(
            createCardButton(fid, {
              matched: isMatch,
              dim: activeHighlightIds.length > 0 && !isMatch,
              disabled: !clickable,
              onClick: clickable ? function () { handleFieldClick(fid); } : null,
            })
          );
        });
      }

      // Player Hand
      if (elHandGrid) {
        elHandGrid.replaceChildren();
        var canTapHand = state.phase === "player_play_hand" || state.phase === "player_choose_hand_match";
        state.playerHand.forEach(function (hid) {
          var hasFieldMatch = E.getMatchingFieldCards(state.field, hid).length > 0;
          var isSel = selectedHandCardId === hid || state.pendingHandCardId === hid;
          elHandGrid.appendChild(
            createCardButton(hid, {
              selected: isSel,
              playableDot: state.phase === "player_play_hand" && hasFieldMatch,
              disabled: !canTapHand,
              onClick: canTapHand ? function () { handleHandClick(hid); } : null,
            })
          );
        });
      }

      // Koi-Koi Decision Panel
      if (elSealPanel) {
        var showKoi = state.phase === "player_koikoi_decision";
        elSealPanel.hidden = !showKoi;
        if (showKoi && elSealYaku) {
          elSealYaku.replaceChildren();
          plEv.yakuList.forEach(function (y) {
            var sp = document.createElement("span");
            sp.className = "yaku-pill tabular";
            sp.textContent = (T.yaku[y.id] || y.id) + " · " + y.points + " " + T.ptsUnit;
            elSealYaku.appendChild(sp);
          });
          if (elKoiBtn) elKoiBtn.textContent = T.koikoiBtn;
          if (elAgariBtn) {
            var preview = E.calculateFinalRoundPoints(plEv.basePoints, {
              opponentCalledKoiKoi: state.aiCalledKoiKoi,
              enableDoubleSeven: state.rules.enableDoubleSeven,
            });
            elAgariBtn.textContent = T.agariBtn + " (" + preview.finalPoints + " " + T.ptsUnit + ")";
          }
        }
      }

      // Result Panel
      if (elResultPanel) {
        var isOver = state.phase === "round_over" && state.roundSummary;
        elResultPanel.hidden = !isOver;
        if (isOver) {
          var sum = state.roundSummary;
          if (elResultSeal) elResultSeal.textContent = "SHA-256 ✓ " + E.formatShortHash(sum.fairProof.commitHash);
          if (elResultTitle) {
            elResultTitle.textContent = sum.winner === "player" ? T.winPlayer : (sum.winner === "ai" ? T.winAi : T.winDraw);
          }
          if (elResultSub) {
            if (sum.winner === "draw") {
              elResultSub.textContent = T.drawLine;
            } else {
              elResultSub.textContent = T.scoreLine
                .replace("{pts}", String(sum.breakdown.finalPoints))
                .replace("{unit}", T.ptsUnit)
                .replace("{base}", String(sum.breakdown.basePoints))
                .replace("{mult}", String(sum.breakdown.multiplier));
            }
          }
          if (elResultYaku) {
            elResultYaku.replaceChildren();
            sum.yakuList.forEach(function (y) {
              var sp = document.createElement("span");
              sp.className = "yaku-pill tabular";
              sp.textContent = (T.yaku[y.id] || y.id) + " · " + y.points + " " + T.ptsUnit;
              elResultYaku.appendChild(sp);
            });
          }
        }
      }
    }

    function openFairSeedModal() {
      if (!elModal || !elModalBody) return;
      elModalBody.replaceChildren();
      var proof = state.fairProof;
      var isOver = state.phase === "round_over";

      var hTitle = elModal.querySelector('[data-role="modal-title"]');
      if (hTitle) hTitle.textContent = T.verifyTitle;

      if (!isOver) {
        var lockNote = document.createElement("p");
        lockNote.style.marginTop = "0";
        lockNote.textContent = T.verifyLocked;
        elModalBody.appendChild(lockNote);

        var cBox = document.createElement("div");
        cBox.className = "hash-box mono";
        var cLbl = document.createElement("span");
        cLbl.className = "hash-box__label";
        cLbl.textContent = T.verifyCommitLabel;
        cBox.appendChild(cLbl);
        cBox.appendChild(document.createTextNode(proof.commitHash));
        elModalBody.appendChild(cBox);

        elModal.hidden = false;
        return;
      }

      var statusBar = document.createElement("div");
      statusBar.className = "verify-status";
      var badge = document.createElement("span");
      badge.className = "verify-status__badge";
      badge.textContent = "SHA-256…";
      statusBar.appendChild(badge);
      var meta = document.createElement("span");
      meta.className = "mono";
      meta.style.fontSize = "0.78rem";
      meta.textContent = T.verifySeedLabel + ": " + proof.effectiveSeed + " (" + T.verifyRedeal + " #" + proof.redealCount + ")";
      statusBar.appendChild(meta);
      elModalBody.appendChild(statusBar);

      function addHashBox(label, text) {
        var box = document.createElement("div");
        box.className = "hash-box mono";
        var l = document.createElement("span");
        l.className = "hash-box__label";
        l.textContent = label;
        box.appendChild(l);
        box.appendChild(document.createTextNode(text));
        elModalBody.appendChild(box);
        return box;
      }

      addHashBox(T.verifyCommitLabel, proof.commitHash);
      var recompBox = addHashBox(T.verifyRecompLabel, "Computing…");
      addHashBox(T.verifyPayloadLabel, proof.payload);

      var legend = document.createElement("div");
      legend.style.display = "flex";
      legend.style.flexWrap = "wrap";
      legend.style.gap = "8px";
      legend.style.fontSize = "0.76rem";
      legend.style.fontWeight = "700";
      legend.style.marginTop = "12px";
      [["player", "var(--accent-vermilion)"], ["ai", "var(--accent-indigo)"], ["field", "var(--accent-gold)"], ["draw", "var(--accent-pine)"]].forEach(function (g) {
        var sp = document.createElement("span");
        sp.textContent = "■ " + T.verifyGroups[g[0]];
        sp.style.color = g[1];
        legend.appendChild(sp);
      });
      elModalBody.appendChild(legend);

      var grid = document.createElement("div");
      grid.className = "deck-audit-grid";
      proof.deckIds.forEach(function (cid, idx) {
        var c = E.CARD_BY_ID[cid];
        var cell = document.createElement("div");
        var cls = idx < 8 ? "player" : (idx < 16 ? "ai" : (idx < 24 ? "field" : "draw"));
        cell.className = "deck-audit-cell deck-audit-cell--" + cls;
        cell.textContent = "#" + (idx + 1) + " · " + c.month + " " + T.ranks[c.rank];
        grid.appendChild(cell);
      });
      elModalBody.appendChild(grid);

      elModal.hidden = false;

      E.verifyFairDealProofAsync(proof).then(function (res) {
        badge.textContent = res.verified ? T.verifyPass : T.verifyFail;
        recompBox.lastChild.nodeValue = res.recomputedHash;
      });
    }

    function exportScrollPng() {
      var canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      var ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Sunlit Igusa Tatami solid base (minAlpha=255)
      ctx.fillStyle = "#DFDFC8";
      ctx.fillRect(0, 0, 1080, 1920);

      // Subtle horizontal Igusa weave lines
      ctx.fillStyle = "rgba(27, 26, 23, 0.035)";
      for (var y = 0; y < 1920; y += 8) {
        ctx.fillRect(0, y, 1080, 2);
      }

      // Top & Bottom Aizome Indigo silk hanging scroll rollers (with >=170px vertical safe margin)
      ctx.fillStyle = "#1E344D";
      ctx.fillRect(0, 0, 1080, 128);
      ctx.fillRect(0, 1792, 1080, 128);
      ctx.fillStyle = "#C4922A";
      ctx.fillRect(0, 128, 1080, 8);
      ctx.fillRect(0, 1784, 1080, 8);

      // Echizen Washi central scroll panel
      ctx.fillStyle = "#FBF8F0";
      ctx.fillRect(72, 192, 936, 1536);
      ctx.strokeStyle = "#1B1A17";
      ctx.lineWidth = 4;
      ctx.strokeRect(72, 192, 936, 1536);
      ctx.strokeStyle = "#C4922A";
      ctx.lineWidth = 2;
      ctx.strokeRect(90, 210, 900, 1500);

      // Header text
      ctx.textAlign = "center";
      ctx.fillStyle = "#1E344D";
      ctx.font = "700 30px 'IBM Plex Sans', sans-serif";
      ctx.fillText(T.scrollHeader, 540, 286);

      ctx.fillStyle = "#5F5E54";
      ctx.font = "600 22px 'IBM Plex Sans', sans-serif";
      ctx.fillText(T.scrollSub, 540, 326);

      // Vermilion Seal Stamp
      ctx.fillStyle = "#B92B27";
      ctx.fillRect(450, 368, 180, 62);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 30px 'Shippori Mincho', serif";
      ctx.fillText("朱札", 540, 410);

      var sum = state.roundSummary;
      var headline = sum
        ? (sum.winner === "player" ? T.winPlayer : (sum.winner === "ai" ? T.winAi : T.winDraw))
        : T.scrollNoYaku;

      ctx.fillStyle = "#1B1A17";
      ctx.font = "800 56px 'Shippori Mincho', sans-serif";
      ctx.fillText(headline, 540, 520, 840);

      var ptsText = sum && sum.winner !== "draw"
        ? (sum.breakdown.finalPoints + " " + T.ptsUnit)
        : "0 " + T.ptsUnit;
      ctx.fillStyle = "#B92B27";
      ctx.font = "800 108px 'IBM Plex Sans', sans-serif";
      ctx.fillText(ptsText, 540, 660);

      if (sum && sum.winner !== "draw") {
        ctx.fillStyle = "#47463E";
        ctx.font = "600 28px 'IBM Plex Sans', sans-serif";
        ctx.fillText(
          T.scoreLine
            .replace("{pts}", String(sum.breakdown.finalPoints))
            .replace("{unit}", T.ptsUnit)
            .replace("{base}", String(sum.breakdown.basePoints))
            .replace("{mult}", String(sum.breakdown.multiplier)),
          540,
          724,
          840
        );
      }

      // Yaku list pills
      var yakuItems = sum && sum.yakuList.length > 0 ? sum.yakuList : [];
      var yCursor = 808;
      if (yakuItems.length === 0) {
        ctx.fillStyle = "#5F5E54";
        ctx.font = "600 32px 'IBM Plex Sans', sans-serif";
        ctx.fillText(T.scrollNoYaku, 540, yCursor + 40);
      } else {
        yakuItems.slice(0, 5).forEach(function (yk) {
          ctx.fillStyle = "#F2EDE0";
          ctx.fillRect(180, yCursor, 720, 68);
          ctx.strokeStyle = "#C4922A";
          ctx.lineWidth = 2;
          ctx.strokeRect(180, yCursor, 720, 68);
          ctx.fillStyle = "#1B1A17";
          ctx.font = "700 32px 'IBM Plex Sans', sans-serif";
          ctx.fillText((T.yaku[yk.id] || yk.id) + "  ·  " + yk.points + " " + T.ptsUnit, 540, yCursor + 45, 680);
          yCursor += 86;
        });
      }

      // Stylized decorative Hanafuda Moon Fan emblem
      var cardY = 1290;
      ctx.save();
      ctx.translate(540, cardY + 95);
      [-12, 0, 12].forEach(function (deg, idx) {
        ctx.save();
        ctx.rotate((deg * Math.PI) / 180);
        ctx.fillStyle = idx === 1 ? "#B92B27" : "#FBF8F0";
        ctx.fillRect(-52, -78, 104, 156);
        ctx.strokeStyle = "#1B1A17";
        ctx.lineWidth = 4;
        ctx.strokeRect(-52, -78, 104, 156);
        if (idx === 1) {
          ctx.beginPath();
          ctx.arc(-10, -28, 24, 0, Math.PI * 2);
          ctx.fillStyle = "#FBF8F0";
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-52, 24);
          ctx.quadraticCurveTo(0, -14, 52, 24);
          ctx.lineTo(52, 78);
          ctx.lineTo(-52, 78);
          ctx.closePath();
          ctx.fillStyle = "#1B1A17";
          ctx.fill();
        } else {
          ctx.fillStyle = idx === 0 ? "#255C45" : "#1E344D";
          ctx.fillRect(-34, -48, 68, 96);
          ctx.fillStyle = "#E5B84B";
          ctx.beginPath();
          ctx.arc(0, 0, 18, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      ctx.restore();

      // SHA-256 Fair Seed Verified Box
      ctx.fillStyle = "#255C45";
      ctx.fillRect(156, 1510, 768, 114);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 30px 'IBM Plex Sans', sans-serif";
      ctx.fillText(T.scrollVerified, 540, 1558);
      ctx.font = "600 22px 'IBM Plex Mono', monospace";
      ctx.fillText("SEED " + state.fairProof.effectiveSeed + " · SHA-256 " + state.fairProof.commitHash.slice(0, 16) + "…", 540, 1600);

      // Footer URL
      ctx.fillStyle = "#1E344D";
      ctx.font = "700 26px 'IBM Plex Mono', monospace";
      ctx.fillText(T.scrollFooter, 540, 1682);

      var link = document.createElement("a");
      link.download = "akefuda-scroll-" + (state.dailyDateKey || state.fairProof.effectiveSeed) + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast(T.scrollSaved);
    }

    function startFreshRound(useRandom) {
      if (aiTimer) clearTimeout(aiTimer);
      selectedHandCardId = null;
      var newSeed = useRandom ? E.createRandomSeed() : E.createDailySeed(dateKey);
      state = E.createDemoRound({
        mode: useRandom ? "3m" : "daily",
        difficulty: difficulty,
        seed: newSeed,
        dailyDateKey: useRandom ? null : dateKey,
      });
      render();
    }

    // Bind controls
    if (elBadgeToggle) {
      elBadgeToggle.addEventListener("click", function () {
        showBadges = !showBadges;
        render();
      });
    }
    if (elNewSeedBtn) {
      elNewSeedBtn.addEventListener("click", function () { startFreshRound(true); });
    }
    elTierBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        difficulty = btn.getAttribute("data-tier") || "take";
        state = Object.assign({}, state, { difficulty: difficulty });
        render();
      });
    });
    if (elSeedBtn) elSeedBtn.addEventListener("click", openFairSeedModal);
    if (elVerifyBtn) elVerifyBtn.addEventListener("click", openFairSeedModal);
    if (elScrollBtn) elScrollBtn.addEventListener("click", exportScrollPng);
    if (elReplayBtn) elReplayBtn.addEventListener("click", function () { startFreshRound(true); });
    if (elKoiBtn) {
      elKoiBtn.addEventListener("click", function () {
        state = E.resolvePlayerKoiKoiDecision(state, "koikoi");
        render();
        scheduleAiIfNeeded();
      });
    }
    if (elAgariBtn) {
      elAgariBtn.addEventListener("click", function () {
        state = E.resolvePlayerKoiKoiDecision(state, "agari");
        render();
      });
    }
    if (elCopyLinkBtn) {
      elCopyLinkBtn.addEventListener("click", function () {
        var url = window.location.origin + window.location.pathname + "?daily=" + dateKey;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { showToast(T.copiedLink); }).catch(function () { showToast(url); });
        } else {
          showToast(url);
        }
      });
    }
    if (elModal && elModalClose) {
      elModalClose.addEventListener("click", function () { elModal.hidden = true; });
      elModal.addEventListener("click", function (ev) {
        if (ev.target === elModal) elModal.hidden = true;
      });
    }
    if (elModalCopy) {
      elModalCopy.addEventListener("click", function () {
        var text = "AkeFuda Fair Seed Proof\nSeed: " + state.fairProof.effectiveSeed + "\nSHA-256: " + state.fairProof.commitHash + "\nPayload: " + state.fairProof.payload;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { showToast(T.copiedHash); }).catch(function () { showToast(state.fairProof.commitHash); });
        } else {
          showToast(state.fairProof.commitHash);
        }
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initParlorDemo();
  });
})();
