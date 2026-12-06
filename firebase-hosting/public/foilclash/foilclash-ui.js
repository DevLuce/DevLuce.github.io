/* FoilClash 6-Language Interactive 3-Pack Web Demo & 9:16 Prismatic PNG Renderer
 * 100% safe DOM node creation & HTML5 Canvas rendering
 */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var E = window.FoilClashEngine;

  var I18N = {
    en: {
      factions: { vanguard: "Vanguard", arcana: "Arcana", wild: "Wild", forge: "Forge" },
      synShort: { vanguard: "Shield", arcana: "Arc", wild: "Speed", forge: "AoE" },
      rarities: { common: "Common", rare: "Rare", epic: "Epic", prismatic: "Prismatic" },
      packStandard: "STANDARD FOIL PACK",
      packGolden: "GOLDEN FOIL PACK",
      packSubStd: "60/27/10/3% Transparent Odds",
      packSubGold: "Epic+ Guaranteed in Demo",
      packDone: "3 / 3 PACKS OPENED",
      tearText: "SWIPE TO RIP →",
      tearDone: "SEAL BROKEN ✓",
      ripBtn: "Rip Foil Pack",
      ripDoneBtn: "Build 2×3 Squad →",
      revealEmpty: "Swipe the golden tear strip (or tap Rip Foil Pack) to reveal 3 enamel crest cards with 3D foil sheen.",
      revealTitle: "Pack {n} / 3 Reveal",
      newTag: "NEW",
      mergeTag: "MERGE Lv.{lv}",
      pityTag: "EPIC+ GUARANTEED",
      frontLabel: "Frontline (Absorbs Hits)",
      backLabel: "Backline (Damage & Support)",
      emptySpot: "+ Place Crest",
      tapPlaceHint: "Tap a collected crest below, then tap any velvet mat spot (up to 4 units).",
      squadReadyHint: "{n} / 4 deployed — adjust positions or launch 4v4 auto-battle!",
      needOneUnit: "Place at least 1 crest token on the mat first.",
      enemySide: "Enemy Wave Squad (4v4 Demo)",
      allySide: "Your Foil Crest Squad",
      speed1x: "Speed 1×",
      speed2x: "Speed 2×",
      battleStart: "4v4 Auto-Battle Engaged!",
      battleHit: "{a} strikes {b} for {d}",
      battleCrit: "CRIT! {a} hits {b} for {d}!",
      battleArc: "Arcana Chain Arc deals {d}!",
      battleSlam: "Forge AoE Slam hits for {d}!",
      battleHeal: "{a} restores +{d} HP",
      victoryTitle: "Wave Cleared — Foil Squad Victory!",
      defeatTitle: "Close Fight — Rearrange & Retry!",
      resultSub: "MVP: {mvp} ({rarity} Lv.{lv}) · {dmg} DMG · +{gold}G Wave Payout",
      linkCopied: "Today's daily seed link copied!",
      pngSaved: "9:16 Prismatic Card PNG saved!",
      sealHeader: "PRISMATIC SEAL",
      sealBadge: "3-PACK DEMO CLEAR",
      sealFooter: "Play 50 waves & 96 Codex free offline",
      tokens: {
        iron_bastion: "Iron Bastion", aegis_owl: "Aegis Owl", prism_crest: "Prism Crest", bulwark_tower: "Bulwark Tower",
        sentinel_crown: "Sentinel Crown", cobalt_lance: "Cobalt Lance", astral_eye: "Astral Eye", eclipse_orb: "Eclipse Orb",
        chrono_glass: "Chrono Glass", rune_prism: "Rune Prism", nebula_moth: "Nebula Moth", void_chalice: "Void Chalice",
        volt_falcon: "Volt Falcon", gale_stag: "Gale Stag", thorn_viper: "Thorn Viper", ember_fox: "Ember Fox",
        canopy_lynx: "Canopy Lynx", tide_fang: "Tide Fang", clockwork_gear: "Clockwork Gear", anvil_core: "Anvil Core",
        solar_hammer: "Solar Hammer", brass_golem: "Brass Golem", molten_spark: "Molten Spark", meridian_compass: "Meridian Compass",
      },
    },
    ko: {
      factions: { vanguard: "뱅가드", arcana: "아르카나", wild: "와일드", forge: "포지" },
      synShort: { vanguard: "보호막", arcana: "연쇄아크", wild: "공속", forge: "광역강타" },
      rarities: { common: "커먼", rare: "레어", epic: "에픽", prismatic: "프리즈매틱" },
      packStandard: "스탠다드 호일 팩",
      packGolden: "골든 호일 팩",
      packSubStd: "투명 확률 60/27/10/3%",
      packSubGold: "데모 Epic+ 1장 확정!",
      packDone: "3 / 3 팩 개봉 완료",
      tearText: "스와이프로 찢기 →",
      tearDone: "개봉 완료 ✓",
      ripBtn: "호일 팩 찢기",
      ripDoneBtn: "2×3 스쿼드 배치 →",
      revealEmpty: "금박 절취선을 스와이프하거나 [호일 팩 찢기] 버튼을 눌러 3D 호일 광택 문장 카드 3장을 확인하세요.",
      revealTitle: "{n} / 3 팩 개봉 결과",
      newTag: "신규",
      mergeTag: "합성 Lv.{lv}",
      pityTag: "에픽+ 확정",
      frontLabel: "전열 (전방 방어)",
      backLabel: "후열 (화력 · 지원)",
      emptySpot: "+ 문장 배치",
      tapPlaceHint: "아래 보유 문장을 탭한 뒤 벨벳 매트 원하는 자리에 배치하세요 (최대 4유닛).",
      squadReadyHint: "{n} / 4 출격 준비 완료 — 시너지를 확인하고 4v4 오토배틀을 시작하세요!",
      needOneUnit: "최소 1개 이상의 문장을 매트에 배치해 주세요.",
      enemySide: "적 웨이브 스쿼드 (4v4 체험)",
      allySide: "내 호일 문장 스쿼드",
      speed1x: "배속 1×",
      speed2x: "배속 2×",
      battleStart: "4v4 오토배틀 개시!",
      battleHit: "{a} → {b} {d} 피해",
      battleCrit: "치명타! {a} → {b} {d}!",
      battleArc: "아르카나 연쇄 아크 {d} 피해!",
      battleSlam: "포지 광역 강타 {d} 피해!",
      battleHeal: "{a} 체력 +{d} 회복",
      victoryTitle: "웨이브 돌파 — 스쿼드 승리!",
      defeatTitle: "아쉬운 패배 — 진형을 바꿔 재도전하세요!",
      resultSub: "MVP: {mvp} ({rarity} Lv.{lv}) · 총 피해 {dmg} · +{gold}G 획득",
      linkCopied: "오늘의 데일리 시드 링크를 복사했습니다!",
      pngSaved: "9:16 프리즈매틱 인장 PNG를 저장했습니다!",
      sealHeader: "프리즈매틱 인장",
      sealBadge: "3팩 웹 데모 클리어",
      sealFooter: "50웨이브·96종 도감 오프라인 100% 무료",
      tokens: {
        iron_bastion: "강철 보루", aegis_owl: "수호 부엉이", prism_crest: "프리즘 문장", bulwark_tower: "성채 탑",
        sentinel_crown: "파수꾼 왕관", cobalt_lance: "코발트 창", astral_eye: "성운의 눈", eclipse_orb: "일식 보주",
        chrono_glass: "시간의 모래시계", rune_prism: "룬 프리즘", nebula_moth: "성운 나방", void_chalice: "공허의 성배",
        volt_falcon: "번개 매", gale_stag: "질풍 사슴", thorn_viper: "가시 독사", ember_fox: "불씨 여우",
        canopy_lynx: "숲속 스라소니", tide_fang: "파도 송곳니", clockwork_gear: "태엽 톱니", anvil_core: "모루 핵",
        solar_hammer: "태양 망치", brass_golem: "황동 골렘", molten_spark: "용암 불꽃", meridian_compass: "자오선 나침반",
      },
    },
    ja: {
      factions: { vanguard: "ヴァンガード", arcana: "アルカナ", wild: "ワイルド", forge: "フォージ" },
      synShort: { vanguard: "シールド", arcana: "連鎖電撃", wild: "攻速", forge: "範囲強打" },
      rarities: { common: "コモン", rare: "レア", epic: "エピック", prismatic: "プリズマティック" },
      packStandard: "スタンダードホイルパック",
      packGolden: "ゴールデンホイルパック",
      packSubStd: "透明確率 60/27/10/3%",
      packSubGold: "デモ Epic+ 1枚確定！",
      packDone: "3 / 3 パック開封完了",
      tearText: "スワイプで開封 →",
      tearDone: "開封完了 ✓",
      ripBtn: "ホイルパックを破る",
      ripDoneBtn: "2×3部隊を編成 →",
      revealEmpty: "金箔の切り取り線をスワイプ（またはボタンを押下）して3枚の3Dホイル紋章カードを開封しましょう。",
      revealTitle: "{n} / 3 パック開封結果",
      newTag: "新着",
      mergeTag: "合成 Lv.{lv}",
      pityTag: "Epic+ 確定",
      frontLabel: "前衛（防御）",
      backLabel: "後衛（火力・支援）",
      emptySpot: "+ 紋章を配置",
      tapPlaceHint: "下の所持紋章をタップしてベルベットマットへ配置（最大4体）。",
      squadReadyHint: "{n} / 4 出撃準備完了 — シナジーを確認して4v4自動バトルへ！",
      needOneUnit: "まず1体以上の紋章をマットに配置してください。",
      enemySide: "敵ウェーブ部隊（4v4体験）",
      allySide: "あなたのホイル部隊",
      speed1x: "速度 1×",
      speed2x: "速度 2×",
      battleStart: "4v4 自動バトル開始！",
      battleHit: "{a} が {b} に {d} ダメージ",
      battleCrit: "会心！ {a} → {b} {d}！",
      battleArc: "アルカナ連鎖電撃 {d}！",
      battleSlam: "フォージ範囲強打 {d}！",
      battleHeal: "{a} がHP +{d} 回復",
      victoryTitle: "ウェーブ突破 — 部隊勝利！",
      defeatTitle: "惜敗 — 陣形を変えて再挑戦！",
      resultSub: "MVP: {mvp} ({rarity} Lv.{lv}) · 与ダメ {dmg} · +{gold}G",
      linkCopied: "今日のデイリーシードURLをコピーしました！",
      pngSaved: "9:16 プリズムカードPNGを保存しました！",
      sealHeader: "プリズム紋章カード",
      sealBadge: "3パック体験クリア",
      sealFooter: "50ウェーブ＆96種図鑑・完全無料オフライン",
      tokens: {
        iron_bastion: "鉄の砦", aegis_owl: "守護の梟", prism_crest: "プリズム紋章", bulwark_tower: "城壁の塔",
        sentinel_crown: "衛兵の王冠", cobalt_lance: "蒼の槍", astral_eye: "星界の瞳", eclipse_orb: "蝕の宝珠",
        chrono_glass: "刻の砂時計", rune_prism: "ルーン稜鏡", nebula_moth: "星雲蛾", void_chalice: "虚空の聖杯",
        volt_falcon: "雷隼", gale_stag: "疾風鹿", thorn_viper: "茨の毒蛇", ember_fox: "熾火狐",
        canopy_lynx: "樹冠ヤマネコ", tide_fang: "潮の牙", clockwork_gear: "歯車仕掛け", anvil_core: "金床の核",
        solar_hammer: "太陽の鎚", brass_golem: "真鍮ゴーレム", molten_spark: "溶岩の火花", meridian_compass: "子午線羅針盤",
      },
    },
    es: {
      factions: { vanguard: "Vanguardia", arcana: "Arcana", wild: "Salvaje", forge: "Forja" },
      synShort: { vanguard: "Escudo", arcana: "Arco", wild: "Vel.", forge: "Área" },
      rarities: { common: "Común", rare: "Rara", epic: "Épica", prismatic: "Prismática" },
      packStandard: "SOBRE FOIL ESTÁNDAR",
      packGolden: "SOBRE FOIL DORADO",
      packSubStd: "Tasas transparentes 60/27/10/3 %",
      packSubGold: "¡Épica+ garantizada en demo!",
      packDone: "3 / 3 SOBRES ABIERTOS",
      tearText: "DESLIZA PARA ABRIR →",
      tearDone: "ABIERTO ✓",
      ripBtn: "Abrir Sobre Foil",
      ripDoneBtn: "Armar Escuadrón 2×3 →",
      revealEmpty: "Desliza la tira dorada (o toca Abrir Sobre Foil) para revelar 3 emblemas con brillo foil 3D.",
      revealTitle: "Sobre {n} / 3 Revelado",
      newTag: "NUEVO",
      mergeTag: "FUSIÓN Nv.{lv}",
      pityTag: "ÉPICA+ SEGURA",
      frontLabel: "Vanguardia (Defensa)",
      backLabel: "Retaguardia (Daño y Apoyo)",
      emptySpot: "+ Colocar",
      tapPlaceHint: "Toca un emblema abajo y luego un puesto en el tapete (hasta 4 unidades).",
      squadReadyHint: "{n} / 4 listos — ajusta sinergias e inicia la auto batalla 4v4.",
      needOneUnit: "Coloca al menos 1 emblema en el tapete primero.",
      enemySide: "Oleada Enemiga (Demo 4v4)",
      allySide: "Tu Escuadrón Foil",
      speed1x: "Vel. 1×",
      speed2x: "Vel. 2×",
      battleStart: "¡Combate 4v4 en marcha!",
      battleHit: "{a} golpea a {b} por {d}",
      battleCrit: "¡CRÍTICO! {a} inflige {d} a {b}",
      battleArc: "¡Rayo Arcana inflige {d}!",
      battleSlam: "¡Golpe Forja de área por {d}!",
      battleHeal: "{a} cura +{d} HP",
      victoryTitle: "¡Oleada Superada — Victoria!",
      defeatTitle: "¡Casi! Reordena y reintenta",
      resultSub: "MVP: {mvp} ({rarity} Nv.{lv}) · {dmg} daño · +{gold}G",
      linkCopied: "¡Enlace de la semilla diaria copiado!",
      pngSaved: "¡Tarjeta Prismática 9:16 PNG guardada!",
      sealHeader: "SELLO PRISMÁTICO",
      sealBadge: "DEMO 3 SOBRES SUPERADA",
      sealFooter: "50 oleadas y Códice de 96 gratis offline",
      tokens: {
        iron_bastion: "Bastión Férreo", aegis_owl: "Búho Égida", prism_crest: "Cresta Prisma", bulwark_tower: "Torre Baluarte",
        sentinel_crown: "Corona Vigía", cobalt_lance: "Lanza Cobalto", astral_eye: "Ojo Astral", eclipse_orb: "Orbe Eclipse",
        chrono_glass: "Reloj Crono", rune_prism: "Prisma Rúnico", nebula_moth: "Polilla Nébula", void_chalice: "Cáliz Vacío",
        volt_falcon: "Halcón Voltio", gale_stag: "Ciervo Vendaval", thorn_viper: "Víbora Espina", ember_fox: "Zorro Brasa",
        canopy_lynx: "Lince Fronda", tide_fang: "Colmillo Marea", clockwork_gear: "Engranaje", anvil_core: "Núcleo Yunque",
        solar_hammer: "Martillo Solar", brass_golem: "Gólem Latón", molten_spark: "Chispa Fundida", meridian_compass: "Brújula Solar",
      },
    },
    de: {
      factions: { vanguard: "Vorhut", arcana: "Arkana", wild: "Wildnis", forge: "Schmiede" },
      synShort: { vanguard: "Schild", arcana: "Kettenblitz", wild: "Tempo", forge: "Fläche" },
      rarities: { common: "Gewöhnlich", rare: "Selten", epic: "Episch", prismatic: "Prismatisch" },
      packStandard: "STANDARD-FOIL-PACK",
      packGolden: "GOLDENES FOIL-PACK",
      packSubStd: "Transparente Raten 60/27/10/3 %",
      packSubGold: "Episch+ in Demo garantiert!",
      packDone: "3 / 3 PACKS GEÖFFNET",
      tearText: "WISCHEN ZUM ÖFFNEN →",
      tearDone: "GEÖFFNET ✓",
      ripBtn: "Foil-Pack öffnen",
      ripDoneBtn: "2×3-Squad bauen →",
      revealEmpty: "Wische über die goldene Aufreißlinie (oder tippe auf Öffnen), um 3 Foil-Wappen mit 3D-Glanz zu enthüllen.",
      revealTitle: "Pack {n} / 3 Enthüllung",
      newTag: "NEU",
      mergeTag: "FUSION St.{lv}",
      pityTag: "EPISCH+ GARANTIE",
      frontLabel: "Frontreihe (Schutz)",
      backLabel: "Rückreihe (Schaden & Support)",
      emptySpot: "+ Platzieren",
      tapPlaceHint: "Tippe unten ein Wappen an und wähle einen Platz auf der Samtmatte (bis 4 Einheiten).",
      squadReadyHint: "{n} / 4 bereit — Synergien prüfen und 4v4 Auto-Kampf starten!",
      needOneUnit: "Platziere zuerst mindestens 1 Wappen auf der Matte.",
      enemySide: "Gegner-Welle (4v4 Demo)",
      allySide: "Dein Foil-Squad",
      speed1x: "Tempo 1×",
      speed2x: "Tempo 2×",
      battleStart: "4v4 Auto-Kampf gestartet!",
      battleHit: "{a} trifft {b} für {d}",
      battleCrit: "KRIT! {a} trifft {b} für {d}!",
      battleArc: "Arkana-Kettenblitz: {d} Schaden!",
      battleSlam: "Schmiede-Flächenschlag: {d}!",
      battleHeal: "{a} heilt +{d} LP",
      victoryTitle: "Welle gemeistert — Squad-Sieg!",
      defeatTitle: "Knapp verloren — Neu aufstellen!",
      resultSub: "MVP: {mvp} ({rarity} St.{lv}) · {dmg} Schaden · +{gold}G",
      linkCopied: "Heutiger Tages-Seed-Link kopiert!",
      pngSaved: "9:16 Prism-Karte als PNG gespeichert!",
      sealHeader: "PRISMEN-SIEGEL",
      sealBadge: "3-PACK DEMO SIEG",
      sealFooter: "50 Wellen & 96-Kodex 100 % gratis offline",
      tokens: {
        iron_bastion: "Eisenbollwerk", aegis_owl: "Ägis-Eule", prism_crest: "Prismenwappen", bulwark_tower: "Bollwerkturm",
        sentinel_crown: "Wächterkrone", cobalt_lance: "Kobaltlanze", astral_eye: "Astralauge", eclipse_orb: "Finsternis-Orb",
        chrono_glass: "Chronoglas", rune_prism: "Runenprisma", nebula_moth: "Nebelfalter", void_chalice: "Leerenkelch",
        volt_falcon: "Blitzfalke", gale_stag: "Sturmhirsch", thorn_viper: "Dornenviper", ember_fox: "Glutfuchs",
        canopy_lynx: "Kronenluchs", tide_fang: "Flutzahn", clockwork_gear: "Uhrwerkzahn", anvil_core: "Ambosskern",
        solar_hammer: "Sonnenhammer", brass_golem: "Messinggolem", molten_spark: "Schmelzfunken", meridian_compass: "Meridiankompass",
      },
    },
    "zh-hant": {
      factions: { vanguard: "先鋒", arcana: "奧術", wild: "荒野", forge: "鍛造" },
      synShort: { vanguard: "護盾", arcana: "連鎖電弧", wild: "攻速", forge: "範圍重擊" },
      rarities: { common: "普通", rare: "稀有", epic: "史詩", prismatic: "稜鏡" },
      packStandard: "標準箔卡補充包",
      packGolden: "黃金箔卡補充包",
      packSubStd: "透明機率 60/27/10/3%",
      packSubGold: "試玩必出史詩+！",
      packDone: "已撕開 3 / 3 包",
      tearText: "滑動撕開金箔 →",
      tearDone: "已撕開 ✓",
      ripBtn: "撕開箔卡包",
      ripDoneBtn: "配置 2×3 小隊 →",
      revealEmpty: "滑動金色切線（或點擊撕開箔卡包），即可體驗 3D 流光琺瑯徽章三連抽！",
      revealTitle: "第 {n} / 3 包開卡結果",
      newTag: "新獲得",
      mergeTag: "合成 Lv.{lv}",
      pityTag: "史詩+ 保底",
      frontLabel: "前排（承受傷害）",
      backLabel: "後排（輸出與輔助）",
      emptySpot: "+ 部署徽章",
      tapPlaceHint: "點選下方收藏的徽章，再點擊絲絨墊上的空位進行編隊（最多 4 名）。",
      squadReadyHint: "已部署 {n} / 4 名 — 確認陣營羈絆後立即開戰！",
      needOneUnit: "請先在絲絨墊上放置至少 1 枚徽章。",
      enemySide: "敵方波次陣容（4v4 試玩）",
      allySide: "你的箔卡小隊",
      speed1x: "倍速 1×",
      speed2x: "倍速 2×",
      battleStart: "4v4 自動戰鬥開打！",
      battleHit: "{a} 攻擊 {b} 造成 {d} 傷害",
      battleCrit: "暴擊！{a} 對 {b} 造成 {d}！",
      battleArc: "奧術連鎖電弧造成 {d} 傷害！",
      battleSlam: "鍛造範圍重擊造成 {d} 傷害！",
      battleHeal: "{a} 恢復 +{d} 生命",
      victoryTitle: "突破波次 — 小隊獲勝！",
      defeatTitle: "惜敗 — 調整陣型再戰一次！",
      resultSub: "MVP：{mvp}（{rarity} Lv.{lv}）· 總傷害 {dmg} · +{gold}G",
      linkCopied: "已複製今日種子試玩連結！",
      pngSaved: "已儲存 9:16 稜鏡收藏卡 PNG！",
      sealHeader: "稜鏡紋章收藏卡",
      sealBadge: "3 包網頁試玩通關",
      sealFooter: "50 波次與 96 種圖鑑・100% 免費離線",
      tokens: {
        iron_bastion: "鋼鐵堡壘", aegis_owl: "神盾貓頭鷹", prism_crest: "稜鏡紋章", bulwark_tower: "壁壘高塔",
        sentinel_crown: "哨兵王冠", cobalt_lance: "鈷藍長槍", astral_eye: "星界之眼", eclipse_orb: "日蝕寶珠",
        chrono_glass: "時空沙漏", rune_prism: "符文稜鏡", nebula_moth: "星雲飛蛾", void_chalice: "虛空聖杯",
        volt_falcon: "雷電獵鷹", gale_stag: "疾風雄鹿", thorn_viper: "荊棘毒蛇", ember_fox: "餘燼靈狐",
        canopy_lynx: "林冠山貓", tide_fang: "潮汐利牙", clockwork_gear: "發條齒輪", anvil_core: "鐵砧核心",
        solar_hammer: "烈陽重錘", brass_golem: "黃銅魔像", molten_spark: "熔岩火花", meridian_compass: "子午羅盤",
      },
    },
  };

  function fmt(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] !== undefined ? String(vars[k]) : "";
    });
  }

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    var keys = Object.keys(attrs || {});
    for (var i = 0; i < keys.length; i += 1) {
      el.setAttribute(keys[i], String(attrs[keys[i]]));
    }
    return el;
  }

  function buildTokenSvg(glyph, color, size) {
    var svg = svgEl("svg", { width: size, height: size, viewBox: "0 0 48 48", "aria-hidden": "true" });
    var stroke = "#F8FAFC";
    function add(tag, attrs) { svg.appendChild(svgEl(tag, attrs)); }

    switch (glyph) {
      case "shield_bastion":
        add("path", { d: "M24 5L40 11V24C40 34 33 40 24 44C15 40 8 34 8 24V11L24 5Z", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("path", { d: "M24 12V37M14 21H34", stroke: stroke, "stroke-width": 2.2, "stroke-linecap": "round" });
        break;
      case "owl_aegis":
        add("polygon", { points: "24,6 39,16 35,38 24,43 13,38 9,16", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("circle", { cx: 18, cy: 21, r: 4, fill: "none", stroke: stroke, "stroke-width": 2 });
        add("circle", { cx: 30, cy: 21, r: 4, fill: "none", stroke: stroke, "stroke-width": 2 });
        add("polygon", { points: "24,25 27,31 24,35 21,31", fill: stroke });
        break;
      case "prism_crest":
        add("polygon", { points: "24,4 42,24 24,44 6,24", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("polygon", { points: "24,12 34,24 24,36 14,24", fill: "none", stroke: stroke, "stroke-width": 1.8 });
        add("circle", { cx: 24, cy: 24, r: 3.5, fill: stroke });
        break;
      case "tower_bulwark":
        add("path", { d: "M13 10H18V15H22V10H26V15H30V10H35V20L33 41H15L13 20V10Z", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("rect", { x: 21, y: 25, width: 6, height: 10, rx: 3, fill: stroke });
        break;
      case "crown_sentinel":
        add("path", { d: "M7 35L10 15L18 23L24 10L30 23L38 15L41 35H7Z", fill: color, stroke: stroke, "stroke-width": 2.2, "stroke-linejoin": "round" });
        add("rect", { x: 9, y: 37, width: 30, height: 4, rx: 2, fill: stroke });
        break;
      case "lance_cobalt":
        add("polygon", { points: "24,4 33,22 24,44 15,22", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("path", { d: "M12 24H36", stroke: stroke, "stroke-width": 2.5, "stroke-linecap": "round" });
        break;
      case "eye_astral":
        add("path", { d: "M4 24C10 13 38 13 44 24C38 35 10 35 4 24Z", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("circle", { cx: 24, cy: 24, r: 7, fill: "none", stroke: stroke, "stroke-width": 2.2 });
        add("polygon", { points: "24,18 27,24 24,30 21,24", fill: stroke });
        break;
      case "orb_eclipse":
        add("circle", { cx: 24, cy: 24, r: 15, fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("path", { d: "M29 11A13 13 0 1 0 29 37A10 10 0 1 1 29 11Z", fill: stroke });
        break;
      case "hourglass_chrono":
        add("path", { d: "M12 8H36L27 24L36 40H12L21 24L12 8Z", fill: color, stroke: stroke, "stroke-width": 2.2, "stroke-linejoin": "round" });
        add("path", { d: "M10 8H38M10 40H38", stroke: stroke, "stroke-width": 2.5, "stroke-linecap": "round" });
        break;
      case "rune_prism":
        add("polygon", { points: "24,5 40,15 40,33 24,43 8,33 8,15", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("path", { d: "M24 11V37M15 18L33 30M33 18L15 30", stroke: stroke, "stroke-width": 2, "stroke-linecap": "round" });
        break;
      case "moth_nebula":
        add("path", { d: "M24 22L8 10L11 27L21 28L13 38L24 33L35 38L27 28L37 27L40 10L24 22Z", fill: color, stroke: stroke, "stroke-width": 2.1, "stroke-linejoin": "round" });
        add("path", { d: "M24 12V36", stroke: stroke, "stroke-width": 2.2, "stroke-linecap": "round" });
        break;
      case "chalice_void":
        add("path", { d: "M11 10H37L33 25C32 30 28 32 24 32C20 32 16 30 15 25L11 10Z", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("path", { d: "M24 32V40M15 40H33", stroke: stroke, "stroke-width": 2.5, "stroke-linecap": "round" });
        break;
      case "falcon_volt":
        add("path", { d: "M6 18L22 14L29 6L33 17L42 20L31 28L25 42L21 29L11 31L18 22L6 18Z", fill: color, stroke: stroke, "stroke-width": 2.1, "stroke-linejoin": "round" });
        break;
      case "stag_gale":
        add("polygon", { points: "24,18 35,28 24,43 13,28", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("path", { d: "M18 20L10 9M15 15L19 10M30 20L38 9M33 15L29 10", stroke: stroke, "stroke-width": 2.3, "stroke-linecap": "round" });
        break;
      case "viper_thorn":
        add("path", { d: "M14 38C10 29 18 25 24 22C30 19 37 15 32 8C24 6 15 11 18 18C20 22 30 25 32 32C34 38 24 42 14 38Z", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("circle", { cx: 26, cy: 12, r: 2.2, fill: stroke });
        break;
      case "fox_ember":
        add("polygon", { points: "11,9 19,19 29,19 37,9 40,26 24,42 8,26", fill: color, stroke: stroke, "stroke-width": 2.2, "stroke-linejoin": "round" });
        add("circle", { cx: 18, cy: 26, r: 2.2, fill: stroke });
        add("circle", { cx: 30, cy: 26, r: 2.2, fill: stroke });
        break;
      case "lynx_canopy":
        add("polygon", { points: "10,12 18,16 30,16 38,12 37,32 24,41 11,32", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("path", { d: "M15 26L21 28M33 26L27 28M24 31V36", stroke: stroke, "stroke-width": 2.2, "stroke-linecap": "round" });
        break;
      case "fang_tide":
        add("path", { d: "M10 10C12 24 17 34 24 42C24 30 26 22 38 14C29 12 20 12 10 10Z", fill: color, stroke: stroke, "stroke-width": 2.2, "stroke-linejoin": "round" });
        add("path", { d: "M18 18C21 23 23 28 24 34", stroke: stroke, "stroke-width": 2, "stroke-linecap": "round" });
        break;
      case "gear_clockwork":
        add("circle", { cx: 24, cy: 24, r: 13, fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("path", { d: "M24 5V11M24 37V43M5 24H11M37 24H43M10 10L15 15M33 33L38 38M38 10L33 15M15 33L10 38", stroke: stroke, "stroke-width": 2.5, "stroke-linecap": "round" });
        add("circle", { cx: 24, cy: 24, r: 5, fill: "none", stroke: stroke, "stroke-width": 2.2 });
        break;
      case "anvil_core":
        add("path", { d: "M7 15H39L35 24H29L33 38H15L19 24H12L7 15Z", fill: color, stroke: stroke, "stroke-width": 2.2, "stroke-linejoin": "round" });
        add("path", { d: "M11 38H37", stroke: stroke, "stroke-width": 2.5, "stroke-linecap": "round" });
        break;
      case "hammer_solar":
        add("rect", { x: 10, y: 9, width: 28, height: 12, rx: 3, fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("rect", { x: 21, y: 21, width: 6, height: 20, rx: 2, fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("circle", { cx: 24, cy: 15, r: 3, fill: stroke });
        break;
      case "golem_brass":
        add("polygon", { points: "15,8 33,8 40,22 33,40 15,40 8,22", fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("rect", { x: 15, y: 18, width: 18, height: 5, rx: 2, fill: stroke });
        add("path", { d: "M17 31H31", stroke: stroke, "stroke-width": 2.2, "stroke-linecap": "round" });
        break;
      case "spark_molten":
        add("polygon", { points: "24,4 29,18 44,24 29,30 24,44 19,30 4,24 19,18", fill: color, stroke: stroke, "stroke-width": 2 });
        add("circle", { cx: 24, cy: 24, r: 4, fill: stroke });
        break;
      default:
        add("circle", { cx: 24, cy: 24, r: 16, fill: color, stroke: stroke, "stroke-width": 2.2 });
        add("polygon", { points: "24,10 29,24 24,38 19,24", fill: stroke });
        add("polygon", { points: "10,24 24,20 38,24 24,28", fill: "none", stroke: stroke, "stroke-width": 1.8 });
        break;
    }
    return svg;
  }

  function setupThemeToggle() {
    var btn = document.querySelector('[data-role="theme-toggle"]');
    if (!btn) return;
    var saved = "";
    try { saved = localStorage.getItem("foilclash-theme") || ""; } catch (_) {}
    if (saved === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      btn.setAttribute("aria-pressed", "true");
    }
    btn.addEventListener("click", function () {
      var isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        btn.setAttribute("aria-pressed", "false");
        try { localStorage.setItem("foilclash-theme", "dark"); } catch (_) {}
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        btn.setAttribute("aria-pressed", "true");
        try { localStorage.setItem("foilclash-theme", "light"); } catch (_) {}
      }
    });
  }

  function initDemo() {
    setupThemeToggle();
    var root = document.getElementById("foilclash-demo");
    if (!root || !E) return;

    var langKey = root.getAttribute("data-lang") || "en";
    var T = I18N[langKey] || I18N.en;

    function q(role) { return root.querySelector('[data-role="' + role + '"]'); }

    var params = new URLSearchParams(window.location.search);
    var urlDate = params.get("daily");
    var dateKey = /^\d{4}-\d{2}-\d{2}$/.test(urlDate || "") ? urlDate : E.getLocalDateKey();
    var replayCount = 0;

    var state = {
      step: 1,
      seed: E.getDailySeed(dateKey),
      packs: [],
      openedCount: 0,
      lastRevealed: [],
      collection: {},
      board: [null, null, null, null, null, null],
      selectedTokenId: null,
      speed: 1,
      battle: null,
      battleTimer: null,
      lastResult: null,
    };

    var dateBadge = q("date-badge");
    var stepTab1 = q("step-tab-1");
    var stepTab2 = q("step-tab-2");
    var stepTab3 = q("step-tab-3");
    var panel1 = q("panel-1");
    var panel2 = q("panel-2");
    var panel3 = q("panel-3");
    var packEl = q("foil-pack");
    var packLabelEl = q("pack-label");
    var packSubEl = q("pack-sub");
    var tearStripEl = q("tear-strip");
    var tearGlowEl = q("tear-glow");
    var ripBtn = q("rip-btn");
    var packDotsEl = q("pack-dots");
    var revealTitleEl = q("reveal-title");
    var revealFanEl = q("reveal-fan");
    var toSquadBtn = q("to-squad-btn");
    var synergyBarEl = q("synergy-bar");
    var frontGridEl = q("front-grid");
    var backGridEl = q("back-grid");
    var squadHintEl = q("squad-hint");
    var trayListEl = q("tray-list");
    var autoBestBtn = q("auto-best-btn");
    var startBattleBtn = q("start-battle-btn");
    var enemyRowEl = q("enemy-row");
    var allyRowEl = q("ally-row");
    var battleSynergyEl = q("battle-synergies");
    var battleLogEl = q("battle-log");
    var speedBtn = q("speed-btn");
    var resultPanelEl = q("result-panel");
    var resultTitleEl = q("result-title");
    var resultSubEl = q("result-sub");
    var downloadSealBtn = q("download-seal-btn");
    var copyLinkBtn = q("copy-link-btn");
    var replayBtn = q("replay-btn");
    var toastEl = q("demo-toast");
    var toastTimer = null;

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.hidden = true;
      }, 2600);
    }

    function tokenName(tokenId) {
      return (T.tokens && T.tokens[tokenId]) || tokenId;
    }

    function rarityStars(rarity) {
      if (rarity === "prismatic") return "✦✦✦✦";
      if (rarity === "epic") return "◆◆◆";
      if (rarity === "rare") return "◆◆";
      return "◆";
    }

    function stopBattleLoop() {
      if (state.battleTimer) {
        clearInterval(state.battleTimer);
        state.battleTimer = null;
      }
    }

    function startFreshDraft(newSeed, label) {
      stopBattleLoop();
      state.seed = newSeed;
      state.packs = E.generateThreePackDraft(newSeed);
      state.openedCount = 0;
      state.lastRevealed = [];
      state.collection = {};
      state.board = [null, null, null, null, null, null];
      state.selectedTokenId = null;
      state.battle = null;
      state.lastResult = null;
      if (dateBadge) dateBadge.textContent = label;
      if (resultPanelEl) resultPanelEl.hidden = true;
      setStep(1);
    }

    function setStep(stepNum) {
      if (stepNum > 1 && state.openedCount < 3) return;
      if (stepNum === 3) {
        var placedCount = state.board.filter(Boolean).length;
        if (placedCount === 0) {
          state.board = E.buildAutoBestSquad(state.collection, 4);
        }
      }
      if (stepNum !== 3) {
        stopBattleLoop();
      }
      state.step = stepNum;
      panel1.hidden = stepNum !== 1;
      panel2.hidden = stepNum !== 2;
      panel3.hidden = stepNum !== 3;
      updateStepTabs();
      if (stepNum === 1) renderStep1();
      if (stepNum === 2) renderStep2();
      if (stepNum === 3) launchBattle();
    }

    function updateStepTabs() {
      var tabs = [stepTab1, stepTab2, stepTab3];
      for (var i = 0; i < tabs.length; i += 1) {
        var n = i + 1;
        var tab = tabs[i];
        if (!tab) continue;
        tab.classList.toggle("is-active", state.step === n);
        tab.classList.toggle("is-done", (n === 1 && state.openedCount === 3 && state.step > 1) || (n === 2 && state.step === 3));
        tab.disabled = n > 1 && state.openedCount < 3;
      }
    }

    function attachCardTilt(cardEl) {
      cardEl.addEventListener("pointermove", function (ev) {
        var r = cardEl.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width;
        var y = (ev.clientY - r.top) / r.height;
        var ry = ((x - 0.5) * 18).toFixed(1) + "deg";
        var rx = ((0.5 - y) * 16).toFixed(1) + "deg";
        cardEl.style.setProperty("--rx", rx);
        cardEl.style.setProperty("--ry", ry);
        cardEl.style.setProperty("--mx", Math.round(x * 100) + "%");
        cardEl.style.setProperty("--my", Math.round(y * 100) + "%");
      });
      cardEl.addEventListener("pointerleave", function () {
        cardEl.style.setProperty("--rx", "0deg");
        cardEl.style.setProperty("--ry", "0deg");
      });
    }

    function renderStep1() {
      var isDone = state.openedCount >= 3;
      var isGoldenNext = state.openedCount === 2;
      packEl.classList.toggle("is-golden", isGoldenNext);
      packEl.classList.toggle("is-opened", isDone);
      packEl.classList.remove("is-ripping");
      if (tearGlowEl) tearGlowEl.style.width = "0%";

      if (isDone) {
        packLabelEl.textContent = T.packDone;
        packSubEl.textContent = T.packSubGold;
        tearStripEl.textContent = T.tearDone;
        ripBtn.textContent = T.ripDoneBtn;
      } else {
        packLabelEl.textContent = isGoldenNext ? T.packGolden : T.packStandard;
        packSubEl.textContent = isGoldenNext ? T.packSubGold : T.packSubStd;
        tearStripEl.textContent = T.tearText;
        ripBtn.textContent = T.ripBtn + " (" + (state.openedCount + 1) + "/3)";
      }

      if (toSquadBtn) {
        toSquadBtn.hidden = !isDone;
      }

      // Pack dots
      packDotsEl.replaceChildren();
      for (var d = 0; d < 3; d += 1) {
        var dot = document.createElement("span");
        dot.className = "pack-dot";
        if (d < state.openedCount) dot.classList.add("is-done");
        else if (d === state.openedCount) dot.classList.add("is-current");
        dot.textContent = d === 2 ? "★ #3" : "#" + (d + 1);
        packDotsEl.appendChild(dot);
      }

      // Revealed cards
      revealFanEl.replaceChildren();
      if (!state.lastRevealed.length) {
        revealTitleEl.textContent = fmt(T.revealTitle, { n: 1 });
        var ph = document.createElement("div");
        ph.className = "reveal-placeholder";
        ph.textContent = T.revealEmpty;
        revealFanEl.appendChild(ph);
        return;
      }

      revealTitleEl.textContent = fmt(T.revealTitle, { n: state.openedCount });
      for (var i = 0; i < state.lastRevealed.length; i += 1) {
        var pull = state.lastRevealed[i];
        var spec = E.getTokenSpec(pull.tokenId);
        var stats = E.getCardStats(pull.tokenId, pull.rarity, pull.newLevel);
        var card = document.createElement("div");
        card.className = "foil-card foil-card--" + pull.rarity;
        card.style.animationDelay = (i * 80) + "ms";

        var topRow = document.createElement("div");
        topRow.className = "foil-card__top";
        var facTag = document.createElement("span");
        facTag.className = "foil-card__tag";
        facTag.textContent = T.factions[spec.faction];
        var statusTag = document.createElement("span");
        statusTag.className = "foil-card__tag " + (pull.guaranteed ? "foil-card__tag--pity" : pull.isNew ? "foil-card__tag--new" : "foil-card__tag--merge");
        statusTag.textContent = pull.guaranteed ? T.pityTag : pull.isNew ? T.newTag : fmt(T.mergeTag, { lv: pull.newLevel });
        topRow.appendChild(facTag);
        topRow.appendChild(statusTag);

        var glyphBox = document.createElement("div");
        glyphBox.className = "foil-card__glyph";
        glyphBox.appendChild(buildTokenSvg(spec.glyph, E.FACTION_COLORS[spec.faction], 48));

        var nameEl = document.createElement("div");
        nameEl.className = "foil-card__name";
        nameEl.textContent = tokenName(pull.tokenId);

        var rarEl = document.createElement("div");
        rarEl.className = "foil-card__rarity";
        rarEl.style.color = E.RARITY_SPECS[pull.rarity].hex;
        rarEl.textContent = T.rarities[pull.rarity] + " " + rarityStars(pull.rarity);

        var stRow = document.createElement("div");
        stRow.className = "foil-card__stats tabular";
        var hpSp = document.createElement("span");
        hpSp.textContent = "HP " + stats.hp;
        var atkSp = document.createElement("span");
        atkSp.textContent = "ATK " + stats.atk;
        stRow.appendChild(hpSp);
        stRow.appendChild(atkSp);

        card.appendChild(topRow);
        card.appendChild(glyphBox);
        card.appendChild(nameEl);
        card.appendChild(rarEl);
        card.appendChild(stRow);
        attachCardTilt(card);
        revealFanEl.appendChild(card);
      }
    }

    function openNextPack() {
      if (state.openedCount >= 3) {
        setStep(2);
        return;
      }
      var pack = state.packs[state.openedCount];
      packEl.classList.add("is-ripping");
      var merged = E.mergePackIntoCollection(state.collection, pack.cards);
      state.collection = merged.collection;
      state.lastRevealed = merged.revealed;
      state.openedCount += 1;

      if (state.openedCount === 3) {
        state.board = E.buildAutoBestSquad(state.collection, 4);
      }
      updateStepTabs();
      setTimeout(function () {
        renderStep1();
      }, 140);
    }

    // Swipe / drag gesture on foil pack
    var dragActive = false;
    var dragStartX = 0;
    packEl.addEventListener("pointerdown", function (ev) {
      if (state.openedCount >= 3) return;
      dragActive = true;
      dragStartX = ev.clientX;
      try { packEl.setPointerCapture(ev.pointerId); } catch (_) {}
    });
    packEl.addEventListener("pointermove", function (ev) {
      if (!dragActive || state.openedCount >= 3) return;
      var dx = Math.max(0, ev.clientX - dragStartX);
      var pct = Math.min(100, Math.round((dx / 115) * 100));
      if (tearGlowEl) tearGlowEl.style.width = pct + "%";
      if (pct >= 75) {
        dragActive = false;
        openNextPack();
      }
    });
    packEl.addEventListener("pointerup", function (ev) {
      if (!dragActive) return;
      dragActive = false;
      var dx = Math.abs(ev.clientX - dragStartX);
      if (tearGlowEl) tearGlowEl.style.width = "0%";
      if (dx < 14) {
        openNextPack();
      }
    });
    packEl.addEventListener("pointercancel", function () {
      dragActive = false;
      if (tearGlowEl) tearGlowEl.style.width = "0%";
    });

    ripBtn.addEventListener("click", openNextPack);
    if (toSquadBtn) {
      toSquadBtn.addEventListener("click", function () { setStep(2); });
    }

    // STEP 2: 2x3 Velvet Mat Formation
    function renderSynergyRow(container, units) {
      container.replaceChildren();
      var syns = E.computeSynergies(units);
      for (var i = 0; i < syns.length; i += 1) {
        var s = syns[i];
        var chip = document.createElement("span");
        chip.className = "synergy-chip" + (s.tier >= 2 ? " is-active" : "");
        chip.setAttribute("data-faction", s.faction);
        chip.textContent = T.factions[s.faction] + " " + s.count + (s.tier >= 2 ? " · " + T.synShort[s.faction] + " +" + s.tier : "");
        container.appendChild(chip);
      }
    }

    function renderStep2() {
      var deployedCards = [];
      for (var b = 0; b < state.board.length; b += 1) {
        if (state.board[b] && state.collection[state.board[b]]) {
          deployedCards.push(state.collection[state.board[b]]);
        }
      }
      renderSynergyRow(synergyBarEl, deployedCards);

      if (squadHintEl) {
        squadHintEl.textContent = deployedCards.length
          ? fmt(T.squadReadyHint, { n: deployedCards.length })
          : T.tapPlaceHint;
      }

      frontGridEl.replaceChildren();
      backGridEl.replaceChildren();

      for (var pos = 0; pos < 6; pos += 1) {
        (function (spotIndex) {
          var tokenId = state.board[spotIndex];
          var cell = document.createElement("button");
          cell.type = "button";
          cell.className = "mat-cell" + (tokenId ? " is-filled" : "");
          if (tokenId && state.collection[tokenId]) {
            var c = state.collection[tokenId];
            var spec = E.getTokenSpec(tokenId);
            var st = E.getCardStats(tokenId, c.rarity, c.level);
            cell.style.borderColor = E.RARITY_SPECS[c.rarity].hex;
            cell.appendChild(buildTokenSvg(spec.glyph, E.FACTION_COLORS[spec.faction], 38));
            var nm = document.createElement("span");
            nm.className = "mini-token__name";
            nm.textContent = tokenName(tokenId);
            var sub = document.createElement("span");
            sub.className = "mini-token__sub tabular";
            sub.textContent = "Lv." + c.level + " · " + st.atk + " ATK";
            cell.appendChild(nm);
            cell.appendChild(sub);
          } else {
            var hint = document.createElement("span");
            hint.className = "mat-cell__hint";
            hint.textContent = T.emptySpot;
            cell.appendChild(hint);
          }

          cell.addEventListener("click", function () {
            if (state.selectedTokenId) {
              // Remove selected token from previous spot if already placed
              var prevIdx = state.board.indexOf(state.selectedTokenId);
              if (prevIdx !== -1) state.board[prevIdx] = null;
              var curCount = state.board.filter(Boolean).length;
              if (!state.board[spotIndex] && curCount >= 4) {
                // Swap out the last filled spot
                for (var r = 5; r >= 0; r -= 1) {
                  if (state.board[r]) { state.board[r] = null; break; }
                }
              }
              state.board[spotIndex] = state.selectedTokenId;
              state.selectedTokenId = null;
              renderStep2();
            } else if (state.board[spotIndex]) {
              state.board[spotIndex] = null;
              renderStep2();
            }
          });

          if (spotIndex < 3) frontGridEl.appendChild(cell);
          else backGridEl.appendChild(cell);
        })(pos);
      }

      // Collection Tray
      trayListEl.replaceChildren();
      var colKeys = Object.keys(state.collection);
      colKeys.sort(function (a, b) {
        var ca = state.collection[a];
        var cb = state.collection[b];
        return E.getCardStats(cb.tokenId, cb.rarity, cb.level).power - E.getCardStats(ca.tokenId, ca.rarity, ca.level).power;
      });

      for (var k = 0; k < colKeys.length; k += 1) {
        (function (tid) {
          var card = state.collection[tid];
          var spec = E.getTokenSpec(tid);
          var isDeployed = state.board.indexOf(tid) !== -1;
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "mini-token" + (isDeployed ? " is-deployed" : "") + (state.selectedTokenId === tid ? " is-selected" : "");
          btn.style.borderColor = state.selectedTokenId === tid ? "#F5C451" : E.RARITY_SPECS[card.rarity].hex;
          btn.appendChild(buildTokenSvg(spec.glyph, E.FACTION_COLORS[spec.faction], 32));
          var nm = document.createElement("span");
          nm.className = "mini-token__name";
          nm.textContent = tokenName(tid);
          var sub = document.createElement("span");
          sub.className = "mini-token__sub tabular";
          sub.textContent = T.factions[spec.faction] + " · Lv." + card.level;
          btn.appendChild(nm);
          btn.appendChild(sub);

          btn.addEventListener("click", function () {
            if (isDeployed) {
              var idx = state.board.indexOf(tid);
              if (idx !== -1) state.board[idx] = null;
              state.selectedTokenId = null;
            } else if (state.selectedTokenId === tid) {
              // Quick double-tap auto-places in ideal row
              var pref = spec.role === "front" ? [0, 1, 2, 3, 4, 5] : [3, 4, 5, 0, 1, 2];
              if (state.board.filter(Boolean).length < 4) {
                for (var p = 0; p < pref.length; p += 1) {
                  if (!state.board[pref[p]]) { state.board[pref[p]] = tid; break; }
                }
              }
              state.selectedTokenId = null;
            } else {
              // Auto-place immediately if space available, else select for swap
              if (state.board.filter(Boolean).length < 4) {
                var prefSpots = spec.role === "front" ? [0, 1, 2, 3, 4, 5] : [3, 4, 5, 0, 1, 2];
                for (var s = 0; s < prefSpots.length; s += 1) {
                  if (!state.board[prefSpots[s]]) { state.board[prefSpots[s]] = tid; break; }
                }
                state.selectedTokenId = null;
              } else {
                state.selectedTokenId = tid;
              }
            }
            renderStep2();
          });
          trayListEl.appendChild(btn);
        })(colKeys[k]);
      }
    }

    autoBestBtn.addEventListener("click", function () {
      state.board = E.buildAutoBestSquad(state.collection, 4);
      state.selectedTokenId = null;
      renderStep2();
    });

    startBattleBtn.addEventListener("click", function () {
      if (!state.board.some(Boolean)) {
        showToast(T.needOneUnit);
        return;
      }
      setStep(3);
    });

    // STEP 3: 4v4 Mini Auto-Battle
    var unitDomMap = {};

    function createUnitCard(unit) {
      var spec = E.getTokenSpec(unit.tokenId);
      var el = document.createElement("div");
      el.className = "unit-card" + (unit.side === "enemy" ? " unit-card--enemy" : "");
      el.style.borderColor = E.RARITY_SPECS[unit.rarity].hex;

      el.appendChild(buildTokenSvg(spec.glyph, E.FACTION_COLORS[spec.faction], 36));

      var nm = document.createElement("div");
      nm.className = "unit-card__name";
      nm.textContent = tokenName(unit.tokenId);

      var bar = document.createElement("div");
      bar.className = "unit-card__hpbar";
      var fill = document.createElement("div");
      fill.className = "unit-card__hpfill";
      fill.style.width = "100%";
      var sh = document.createElement("div");
      sh.className = "unit-card__shield";
      sh.style.width = unit.shield > 0 ? Math.min(40, Math.round((unit.shield / unit.maxHp) * 100)) + "%" : "0%";
      bar.appendChild(fill);
      bar.appendChild(sh);

      var nums = document.createElement("div");
      nums.className = "unit-card__nums tabular";
      nums.textContent = unit.hp + "/" + unit.maxHp;

      el.appendChild(nm);
      el.appendChild(bar);
      el.appendChild(nums);

      unitDomMap[unit.uid] = { el: el, fill: fill, shield: sh, nums: nums };
      return el;
    }

    function updateUnitDom(unit) {
      var ref = unitDomMap[unit.uid];
      if (!ref) return;
      var pct = Math.max(0, Math.min(100, Math.round((unit.hp / unit.maxHp) * 100)));
      ref.fill.style.width = pct + "%";
      ref.shield.style.width = unit.shield > 0 ? Math.min(45, Math.round((unit.shield / unit.maxHp) * 100)) + "%" : "0%";
      ref.nums.textContent = unit.hp + "/" + unit.maxHp;
      ref.el.classList.toggle("is-ko", unit.hp <= 0);
    }

    function spawnFloat(uid, text, kind) {
      var ref = unitDomMap[uid];
      if (!ref) return;
      var f = document.createElement("span");
      f.className = "float-dmg" + (kind ? " float-dmg--" + kind : "");
      f.textContent = text;
      ref.el.appendChild(f);
      setTimeout(function () {
        if (f.parentNode) f.parentNode.removeChild(f);
      }, 540);
    }

    function pulseAnim(uid, cls) {
      var ref = unitDomMap[uid];
      if (!ref) return;
      ref.el.classList.remove(cls);
      void ref.el.offsetWidth;
      ref.el.classList.add(cls);
      setTimeout(function () { ref.el.classList.remove(cls); }, 200);
    }

    function launchBattle() {
      stopBattleLoop();
      resultPanelEl.hidden = true;
      unitDomMap = {};
      state.battle = E.createBattleSession(state.board, state.collection, state.seed);
      renderSynergyRow(battleSynergyEl, state.battle.allies);

      enemyRowEl.replaceChildren();
      allyRowEl.replaceChildren();
      for (var e = 0; e < state.battle.enemies.length; e += 1) {
        enemyRowEl.appendChild(createUnitCard(state.battle.enemies[e]));
      }
      for (var a = 0; a < state.battle.allies.length; a += 1) {
        allyRowEl.appendChild(createUnitCard(state.battle.allies[a]));
      }
      battleLogEl.textContent = T.battleStart;
      speedBtn.textContent = state.speed === 2 ? T.speed2x : T.speed1x;

      state.battleTimer = setInterval(function () {
        if (!state.battle || state.battle.finished) {
          stopBattleLoop();
          return;
        }
        var evs = E.stepBattle(state.battle, 0.1 * state.speed);
        var allU = state.battle.allies.concat(state.battle.enemies);
        for (var u = 0; u < allU.length; u += 1) updateUnitDom(allU[u]);

        for (var k = 0; k < evs.length; k += 1) {
          var ev = evs[k];
          if (ev.type === "hit" || ev.type === "crit") {
            pulseAnim(ev.actorUid, ev.actorSide === "ally" ? "is-lunge-up" : "is-lunge-down");
            pulseAnim(ev.targetUid, "is-hit");
            spawnFloat(ev.targetUid, "-" + ev.amount + (ev.type === "crit" ? "!" : ""), ev.type === "crit" ? "crit" : "");
          } else if (ev.type === "arc") {
            spawnFloat(ev.targetUid, "⚡-" + ev.amount, "arc");
          } else if (ev.type === "slam") {
            spawnFloat(ev.targetUid, "💥-" + ev.amount, "crit");
          } else if (ev.type === "heal") {
            spawnFloat(ev.targetUid, "+" + ev.amount, "heal");
          }
        }

        if (evs.length) {
          var last = evs[evs.length - 1];
          var actor = allU.find(function (x) { return x.uid === last.actorUid; });
          var target = allU.find(function (x) { return x.uid === last.targetUid; });
          if (last.type === "crit" && actor && target) {
            battleLogEl.textContent = fmt(T.battleCrit, { a: tokenName(actor.tokenId), b: tokenName(target.tokenId), d: last.amount });
          } else if (last.type === "arc") {
            battleLogEl.textContent = fmt(T.battleArc, { d: last.amount });
          } else if (last.type === "slam") {
            battleLogEl.textContent = fmt(T.battleSlam, { d: last.amount });
          } else if (last.type === "heal" && actor) {
            battleLogEl.textContent = fmt(T.battleHeal, { a: tokenName(actor.tokenId), d: last.amount });
          } else if (actor && target) {
            battleLogEl.textContent = fmt(T.battleHit, { a: tokenName(actor.tokenId), b: tokenName(target.tokenId), d: last.amount });
          }
        }

        if (state.battle.finished) {
          stopBattleLoop();
          showBattleResult();
        }
      }, 100);
    }

    function showBattleResult() {
      var b = state.battle;
      var mvp = b.allies[0];
      for (var i = 1; i < b.allies.length; i += 1) {
        if (b.allies[i].damageDealt > mvp.damageDealt) mvp = b.allies[i];
      }
      var forgeBonus = b.synMap.forge === 4 ? 1.5 : b.synMap.forge === 2 ? 1.25 : 1.0;
      var gold = Math.round((b.victory ? 180 : 95) * forgeBonus);
      state.lastResult = { victory: b.victory, mvp: mvp, gold: gold };

      resultTitleEl.textContent = b.victory ? T.victoryTitle : T.defeatTitle;
      resultSubEl.textContent = fmt(T.resultSub, {
        mvp: tokenName(mvp.tokenId),
        rarity: T.rarities[mvp.rarity],
        lv: mvp.level,
        dmg: mvp.damageDealt,
        gold: gold,
      });
      resultPanelEl.hidden = false;
    }

    speedBtn.addEventListener("click", function () {
      state.speed = state.speed === 1 ? 2 : 1;
      speedBtn.textContent = state.speed === 2 ? T.speed2x : T.speed1x;
    });

    // 9:16 1080x1920 Prismatic Seal Card PNG Renderer (100% Client-Side Canvas)
    function exportPrismaticSealPng() {
      var res = state.lastResult;
      if (!res || !res.mvp) return;
      var mvp = res.mvp;
      var canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      var ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Solid opaque Midnight Velvet background (#0E131F)
      ctx.fillStyle = "#0E131F";
      ctx.fillRect(0, 0, 1080, 1920);

      // Subtle prism radial highlight
      var grad = ctx.createRadialGradient(540, 760, 40, 540, 760, 620);
      grad.addColorStop(0, "rgba(245, 196, 81, 0.24)");
      grad.addColorStop(0.5, "rgba(56, 189, 248, 0.12)");
      grad.addColorStop(1, "rgba(14, 19, 31, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1920);

      // Gold stitch collector frame (respecting 162px safe top/bottom margin)
      ctx.strokeStyle = "rgba(245, 196, 81, 0.42)";
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.strokeRect(72, 162, 936, 1596);
      ctx.setLineDash([]);

      // Top badge & Wordmark
      ctx.fillStyle = "#F5C451";
      ctx.font = "700 34px 'Chakra Petch', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(T.sealHeader + " · " + dateKey, 540, 260);

      ctx.fillStyle = "#F8FAFC";
      ctx.font = "700 84px 'Chakra Petch', sans-serif";
      ctx.fillText("FoilClash", 540, 365);

      ctx.fillStyle = "#34D399";
      ctx.font = "700 32px 'DM Sans', sans-serif";
      ctx.fillText(T.sealBadge, 540, 430);

      // Center Showcase Foil Card
      var cardX = 210;
      var cardY = 510;
      var cardW = 660;
      var cardH = 820;
      var rarHex = E.RARITY_SPECS[mvp.rarity].hex;

      ctx.fillStyle = "#151D2E";
      ctx.fillRect(cardX, cardY, cardW, cardH);
      ctx.strokeStyle = rarHex;
      ctx.lineWidth = 8;
      ctx.strokeRect(cardX, cardY, cardW, cardH);

      // Prism diagonal gloss
      var gloss = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
      gloss.addColorStop(0, "rgba(245,196,81,0.12)");
      gloss.addColorStop(0.5, "rgba(56,189,248,0.16)");
      gloss.addColorStop(1, "rgba(192,132,252,0.12)");
      ctx.fillStyle = gloss;
      ctx.fillRect(cardX + 4, cardY + 4, cardW - 8, cardH - 8);

      // Diamond emblem crest
      ctx.save();
      ctx.translate(540, 810);
      ctx.beginPath();
      ctx.moveTo(0, -155);
      ctx.lineTo(145, 0);
      ctx.lineTo(0, 155);
      ctx.lineTo(-145, 0);
      ctx.closePath();
      ctx.fillStyle = E.FACTION_COLORS[mvp.faction];
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#F8FAFC";
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -86);
      ctx.lineTo(80, 0);
      ctx.lineTo(0, 86);
      ctx.lineTo(-80, 0);
      ctx.closePath();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#0E131F";
      ctx.stroke();
      ctx.restore();

      // MVP Text inside card
      ctx.fillStyle = rarHex;
      ctx.font = "700 34px 'Chakra Petch', sans-serif";
      ctx.fillText(T.rarities[mvp.rarity].toUpperCase() + "  " + rarityStars(mvp.rarity), 540, 1060);

      ctx.fillStyle = "#F8FAFC";
      ctx.font = "700 58px 'Chakra Petch', sans-serif";
      ctx.fillText(tokenName(mvp.tokenId), 540, 1145);

      ctx.fillStyle = "#B6C2D9";
      ctx.font = "700 34px 'DM Sans', sans-serif";
      ctx.fillText(T.factions[mvp.faction] + " · Lv." + mvp.level + " · " + mvp.damageDealt + " DMG", 540, 1225);

      // Bottom colophon
      ctx.fillStyle = "#B6C2D9";
      ctx.font = "600 32px 'DM Sans', sans-serif";
      ctx.fillText(T.sealFooter, 540, 1530);

      ctx.strokeStyle = "#F5C451";
      ctx.lineWidth = 3;
      ctx.strokeRect(210, 1585, 660, 88);
      ctx.fillStyle = "#F5C451";
      ctx.font = "700 34px 'Chakra Petch', sans-serif";
      ctx.fillText("devluce-studio.web.app/foilclash", 540, 1641);

      var link = document.createElement("a");
      link.download = "foilclash-seal-" + dateKey + ".png";
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast(T.pngSaved);
    }

    if (downloadSealBtn) {
      downloadSealBtn.addEventListener("click", exportPrismaticSealPng);
    }

    if (copyLinkBtn) {
      copyLinkBtn.addEventListener("click", function () {
        var shareUrl = window.location.origin + window.location.pathname + "?daily=" + dateKey;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () {
            showToast(T.linkCopied);
          }).catch(function () {
            showToast(shareUrl);
          });
        } else {
          showToast(shareUrl);
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        replayCount += 1;
        var nextSeed = E.hashStringToSeed("foilclash-replay-" + dateKey + "-" + replayCount + "-" + Date.now());
        startFreshDraft(nextSeed, dateKey + " #" + (replayCount + 1));
      });
    }

    if (stepTab1) stepTab1.addEventListener("click", function () { setStep(1); });
    if (stepTab2) stepTab2.addEventListener("click", function () { setStep(2); });
    if (stepTab3) stepTab3.addEventListener("click", function () { setStep(3); });

    // Initialize with Today's deterministic Daily Seed
    startFreshDraft(E.getDailySeed(dateKey), dateKey);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDemo);
  } else {
    initDemo();
  }
})();
