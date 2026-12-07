import {
  SITE_ORIGIN,
  ALL_IN_LANGUAGE,
  LANG_MAP,
  UI_COMMON,
  escHtml,
  pagePath,
  fullUrl,
  hubPath,
  privacyPath,
  supportPath,
  renderHreflangTags,
  renderOgLocales,
  renderFooterLangBar,
  renderStudioLangScript,
  renderStudioSharedCss,
  pretendardLink,
} from "./common.mjs";

/* ============================================================
 * 13. FOILCLASH (App #14 — Prism Foil Vault & Velvet Collector Mat 3-Pack Web Demo)
 * ============================================================ */
const FC_DATA = {
  en: {
    appName: "FoilClash: Pack & Squad RPG",
    webToolName: "FoilClash Free 30-Second 3-Pack Foil Opener & 4v4 Auto-Battle Demo",
    title: "FoilClash — Free Foil Booster Pack & Squad Auto-Battle RPG",
    desc: "Swipe to rip 3 free foil booster packs in 30s & battle 4v4! 96-card codex, 5-pack Epic+ pity, 2x3 synergy auto-battle RPG—100% free offline.",
    ogDesc: "Rip 3 free foil booster packs on a midnight velvet mat, place your 2x3 faction synergy squad, run a 4v4 auto-battle, and export a 9:16 Prismatic Seal PNG—100% client-side.",
    navDemo: "3-Pack Web Demo",
    themeAria: "Toggle Midnight Velvet dark or Cool Archival Binder light theme",
    badges: ["Coming Soon · TestFlight · 6 Languages", "60/27/10/3% Transparent Odds · 5-Pack Pity", "100% Free · Zero Mid-Battle Ads"],
    h1: "Swipe. Rip. Foil Reveal. Deploy Your 2×3 Squad.",
    lead: "Experience FoilClash right in your browser in 30 seconds—synced via the exact same mulberry32 daily seed as the mobile app. Tear open 3 free foil packs (with 1 guaranteed Epic+ pull), arrange a 2×3 faction synergy squad, launch a 10-second 4v4 auto-battle, and save a 9:16 Prismatic Card PNG.",
    vaultTitle: "Daily 3-Pack Foil Vault",
    oddsPill: "60 / 27 / 10 / 3% Odds",
    step1: "Rip 3 Foil Packs",
    step2: "2×3 Squad Mat",
    step3: "4v4 Auto-Battle",
    ripBtn: "Rip Foil Pack (1/3)",
    toSquadBtn: "Continue to 2×3 Squad →",
    frontLabel: "Frontline (Absorbs Hits)",
    backLabel: "Backline (Damage & Support)",
    trayTitle: "Collected Enamel Crests (Tap to Deploy / Remove)",
    autoBestBtn: "1-Tap Auto Best Squad",
    startBattleBtn: "Start 4v4 Auto-Battle →",
    enemySide: "Enemy Wave Squad (4v4 Demo)",
    allySide: "Your Foil Crest Squad",
    speedBtn: "Speed 1×",
    downloadSealBtn: "Save 9:16 Prismatic Card PNG",
    copyLinkBtn: "Copy Daily Seed Link",
    replayBtn: "Rip 3 New Packs",
    geoQ: "What is FoilClash?",
    geoBody: "FoilClash (com.devluce.foilclash) is a 100% free, zero-cash-purchase offline foil booster pack and 2x3 tactical squad auto-battle incremental RPG for iOS and Android. Set on a midnight velvet collector mat, FoilClash lets players swipe open metallic foil packs to collect 24 original vector enamel crest tokens across 4 foil grades (Common 60%, Rare 27%, Epic 10%, Prismatic 3%) for a 96-card Prismatic Codex backed by transparent odds and a 5-pack Epic+ pity guarantee. Arrange squads across 4 faction synergies (Vanguard, Arcana, Wild, Forge) to conquer 5 chapters (50 waves), Abyss Endless, and Daily Seed Challenges while upgrading the 3-branch Mastery Forge—with zero mid-battle forced ads.",
    bridgeCopy: "Enjoyed the 3-pack demo? Take your foil squad offline through 5 chapters (50 waves), 96 Prismatic Codex crests, 5-pack Epic+ pity, and the permanent Mastery Forge in FoilClash — coming soon 100% free on iOS & Android.",
    ctaSupport: "TestFlight & Support",
    featH2: "Tactile Foil Packs, 2×3 Faction Synergy & 96-Card Prismatic Codex",
    feats: [
      ["01 / FOIL PACK OPENING", "Swipe to Rip & 5-Pack Epic+ Pity", "Tear open crimped metallic foil pouches on a midnight velvet collector mat to collect 24 original vector enamel crests across 4 foil finishes (Common 60%, Rare 27%, Epic 10%, Prismatic 3%). Duplicates auto-merge (+15% stats per level), and a visible 5-pack counter guarantees Epic (80%) or Prismatic (20%)."],
      ["02 / 2×3 SQUAD SYNERGY", "4 Faction Auras & 60fps 4v4 Auto-Battle", "Arrange up to 4 crest tokens across frontline and backline spots (or tap Auto Best Squad) to trigger Vanguard shields & reflect, Arcana chain lightning, Wild rapid attack speed & crits, and Forge bonus gold & AoE slams across 50 waves and chapter bosses."],
      ["03 / MASTERY FORGE", "Permanent 3-Branch Skill Tree & Archive Seal", "Spend earned wave gold across Pack Craft (higher rarity odds, +1 card per pack, shorter pity), Squad Tactics (ATK/HP, crit power, 4th deployment spot), and Vault Yield. Clear Wave 30 to unlock Archive Seal Prestige (+50% Prism Shards) and Abyss Endless."],
      ["04 / 100% FREE OFFLINE", "Zero Cash Packs · 9:16 Prismatic PNG Cards", "Play completely offline with zero accounts, free local JSON backup, Midnight Velvet Dark and Archival Binder Light themes, Reduced Motion support, and instant 1080×1920 9:16 Prismatic Seal PNG cards synced with today's web demo seed."],
    ],
    honestH2: "Zero Mid-Battle Forced Ads · Zero Cash Packs · 100% Free",
    honestBody: "FoilClash is 100% free with zero accounts, zero cash purchases, and zero real-money wagering. Pack opening, 4v4 combat arenas, result cards, and settings display zero banner ads and zero mid-battle interruptions. Supported transparently by G-rated Google AdMob banners isolated only to the 96 Codex and Mastery Forge, spaced cool-down breaks after completed runs, and optional voluntary rewards (Free Golden Foil Pack with Rare+ guaranteed, 2x Run Gold, and Boss Retry/Reroll—with free offline fallback).",
    footerTag: "Foil Booster Pack Opening · 2×3 Squad Auto-Battle RPG · 96 Prismatic Codex · 100% Free.",
  },
  ko: {
    appName: "FoilClash — 호일 팩 스쿼드 RPG",
    webToolName: "FoilClash 30초 무료 3팩 호일 개봉 & 4v4 오토배틀 웹 데모",
    title: "FoilClash — 무료 호일 부스터 팩 개봉 · 스쿼드 오토배틀 RPG",
    desc: "로그인 없이 30초 만에 무료 호일 부스터 팩 3장을 찢고 2×3 스쿼드 4v4 오토배틀을 체험하세요! 96종 도감·5팩 확정 천장 100% 무료.",
    ogDesc: "앱과 동일한 mulberry32 시드로 무료 호일 팩 3장 개봉, 2×3 진영 시너지 배치, 4v4 미니 오토배틀과 9:16 프리즈매틱 인장 PNG 저장까지 브라우저에서 즉시 체험하세요.",
    navDemo: "3팩 무료 데모",
    themeAria: "미드나잇 벨벳 다크 / 쿨 아카이브 라이트 테마 전환",
    badges: ["출시 예정 · TestFlight · 6개 언어", "60/27/10/3% 투명 확률 · 5팩 천장", "100% 무료 · 전투 중 광고 0회"],
    h1: "스와이프로 호일 팩을 찢고 2×3 스쿼드 오토배틀을 체험하세요.",
    lead: "앱과 100% 동일한 mulberry32 데일리 시드로 지금 브라우저에서 30초 만에 무료 체험하세요. 호일 부스터 팩 3장 개봉(데모 Epic+ 1장 확정), 2×3 벨벳 매트 진영 시너지 배치, 10초 4v4 미니 오토배틀, 9:16 프리즈매틱 인장 PNG 저장까지 로그인 없이 즐길 수 있습니다.",
    vaultTitle: "오늘의 3팩 무료 호일 볼트",
    oddsPill: "투명 확률 60 / 27 / 10 / 3%",
    step1: "3팩 호일 개봉",
    step2: "2×3 스쿼드 배치",
    step3: "4v4 오토배틀",
    ripBtn: "호일 팩 찢기 (1/3)",
    toSquadBtn: "2×3 스쿼드 배치하기 →",
    frontLabel: "전열 (전방 방어)",
    backLabel: "후열 (화력 · 지원)",
    trayTitle: "보유 에나멜 문장 (탭하여 배치 / 해제)",
    autoBestBtn: "1탭 자동 최강 편성",
    startBattleBtn: "4v4 오토배틀 시작 →",
    enemySide: "적 웨이브 스쿼드 (4v4 체험)",
    allySide: "내 호일 문장 스쿼드",
    speedBtn: "배속 1×",
    downloadSealBtn: "9:16 프리즈매틱 카드 PNG 저장",
    copyLinkBtn: "오늘 시드 링크 복사",
    replayBtn: "다시 3팩 뽑기",
    geoQ: "FoilClash란 무엇인가요?",
    geoBody: "FoilClash(com.devluce.foilclash)는 현금 결제와 회원가입 없이 오프라인으로 즐기는 100% 무료 호일 부스터 팩 개봉 × 2×3 택티컬 스쿼드 오토배틀 인크리멘탈 RPG(iOS·Android)입니다. 미드나잇 벨벳 매트 위에서 스와이프로 호일 팩을 찢어 24종 오리지널 에나멜 문장 토큰 × 4등급(Common 60% / Rare 27% / Epic 10% / Prismatic 3%) 총 96종 도감을 수집하며, 5팩 확정 Epic+ 천장을 투명하게 공개합니다. 4진영(뱅가드·아르카나·와일드·포지) 시너지로 5챕터 50웨이브·무한 심연·데일리 시드를 돌파하고 3갈래 마스터리 포지를 성장시키며 전투 중 강제 광고 0회를 지킵니다.",
    bridgeCopy: "3팩 웹 데모가 즐거우셨나요? 5챕터 50웨이브, 96종 프리즘 도감, 5팩 확정 Epic+ 천장, 영구 마스터리 포지 & 아카이브 씰 환생까지 FoilClash 앱에서 오프라인 100% 무료로 곧 만나보세요.",
    ctaSupport: "TestFlight & 고객지원",
    featH2: "손끝으로 찢는 호일 팩 · 2×3 4진영 시너지 · 96종 프리즘 도감",
    feats: [
      ["01 / 호일 팩 개봉", "스와이프 절개 & 5팩 확정 Epic+ 천장", "미드나잇 벨벳 매트 위 크림프 호일 팩을 스와이프로 찢어 24종 오리지널 벡터 에나멜 문장 × 4등급(60/27/10/3%) 96종 도감을 수집하세요. 중복 카드는 자동 합성(Lv당 스탯 +15%)되며 5팩 천장 카운터가 상시 공개됩니다."],
      ["02 / 2×3 진영 시너지", "4대 진영 오라 & 60fps 4v4 오토배틀", "전열·후열 2×3 진형에 최대 4유닛을 배치해 뱅가드 보호막·반사, 아르카나 연쇄 아크, 와일드 공속·치명타, 포지 골드·광역 강타 시너지를 조합하고 5챕터 50웨이브와 챕터 보스를 공략하세요."],
      ["03 / 영구 마스터리 포지", "3갈래 영구 스킬트리 & 아카이브 씰 환생", "웨이브 골드로 팩 마스터리(희귀 확률·카드 수·천장 단축), 스쿼드 전술(공격·체력·치명타·4번째 출격), 볼트 경제를 강화하고 웨이브 30 돌파 시 환생으로 프리즘 샤드(+50%)와 무한 심연을 해금하세요."],
      ["04 / 100% 무료 오프라인", "현금 결제 0원 · 9:16 프리즈매틱 인장 카드", "계정 없이 100% 오프라인으로 동작하며 무료 로컬 JSON 백업, 미드나잇 벨벳 다크·쿨 아카이브 라이트 테마, 동작 줄이기, 1080×1920 9:16 프리즈매틱 인장 PNG 저장을 지원합니다."],
    ],
    honestH2: "전투 중 강제 광고 0회 · 현금 결제 0원 · 100% 무료 원칙",
    honestBody: "FoilClash는 회원가입, 현금 결제, 사행성 요소가 전혀 없는 100% 무료 오프라인 게임입니다. 호일 팩 개봉, 4v4 전투 아레나, 정산 카드 및 설정 화면에는 배너 광고나 전투 중 강제 팝업이 노출되지 않습니다. 전체 이용가(G등급) Google AdMob 96종 도감·포지 하단 격리 배너, 런 완료 후 쿨다운 전환, 선택형 선물 보상(골든 호일 팩 Rare+ 확정 · 런 골드 2배 · 보스전 무료 재도전/리롤, 오프라인 무료 폴백)으로만 투명하게 운영됩니다.",
    footerTag: "호일 부스터 팩 개봉 · 2×3 스쿼드 오토배틀 RPG · 96종 프리즘 도감 · 100% 무료.",
  },
  ja: {
    appName: "FoilClash — ホイルパック自動バトル",
    webToolName: "FoilClash 30秒無料3パック開封＆4v4自動バトルWebデモ",
    title: "FoilClash — 無料ホイルパック開封＆2×3部隊自動バトルRPG",
    desc: "ブラウザで30秒無料ホイルパック3連開封＆2×3部隊4v4自動バトル体験！96種図鑑・5パック確定Epic+天井・完全無料オフライン。",
    ogDesc: "アプリと同一のmulberry32シードでホイルパック3連開封、2×3陣形シナジー編成、4v4自動バトル、9:16プリズムカードPNG保存をブラウザで無料体験。",
    navDemo: "3パック無料デモ",
    themeAria: "ベルベットダーク／アーカイブライトテーマ切替",
    badges: ["まもなく配信 · TestFlight · 6言語", "60/27/10/3% 透明確率・5パック天井", "100% 無料・戦闘中広告ゼロ"],
    h1: "スワイプでホイルパック開封。2×3部隊で4v4自動バトル。",
    lead: "アプリのデイリーシードと同じmulberry32で今すぐ30秒無料体験。3パック開封（デモでEpic+1枚確定）、2×3ベルベットマットでの陣営シナジー編成、10秒の4v4自動バトル、9:16プリズムカードPNG保存まで登録不要で遊べます。",
    vaultTitle: "本日の3パック無料ホイル体験",
    oddsPill: "透明確率 60 / 27 / 10 / 3%",
    step1: "3パック開封",
    step2: "2×3部隊編成",
    step3: "4v4自動バトル",
    ripBtn: "ホイルパックを破る (1/3)",
    toSquadBtn: "2×3部隊を編成する →",
    frontLabel: "前衛（防御）",
    backLabel: "後衛（火力・支援）",
    trayTitle: "獲得したエナメル紋章（タップで配置・解除）",
    autoBestBtn: "ワンタップ最適編成",
    startBattleBtn: "4v4 自動バトル開始 →",
    enemySide: "敵ウェーブ部隊（4v4体験）",
    allySide: "あなたのホイル部隊",
    speedBtn: "速度 1×",
    downloadSealBtn: "9:16 プリズムカードPNG保存",
    copyLinkBtn: "本日のシードURLコピー",
    replayBtn: "もう一度3パック開封",
    geoQ: "FoilClash とは？",
    geoBody: "FoilClash（com.devluce.foilclash）は、現金購入ゼロ・登録不要でオフラインで遊べる完全無料のホイルブースターパック開封×2×3戦術部隊自動バトルインクリメンタルRPG（iOS・Android）です。24種のオリジナル紋章×4等級（Common 60%・Rare 27%・Epic 10%・Prismatic 3%）＝全96種プリズム図鑑と5パック確定Epic+天井を公開。4陣営（ヴァンガード・アルカナ・ワイルド・フォージ）シナジーで全5章50ウェーブ、無限深淵、マスタリーフォージを戦闘中広告ゼロで楽しめます。",
    bridgeCopy: "3パック体験はいかがでしたか？全5章50ウェーブ、96種図鑑、5パック確定Epic+天井、永続マスタリーフォージ＆転生をFoilClashアプリで完全無料・オフラインでお楽しみください。",
    ctaSupport: "TestFlight・サポート",
    featH2: "触覚ホイルパック開封・2×3陣営シナジー・96種プリズム図鑑",
    feats: [
      ["01 / パック開封", "スワイプ開封＆5パック確定Epic+天井", "ミッドナイトベルベットマット上でホイルパックを破り、24種紋章×4等級（60/27/10/3%）全96種図鑑を収集。重複カードは自動合成で永続強化され、5パック天井カウンターを常時表示します。"],
      ["02 / 2×3 部隊シナジー", "4陣営オーラ＆60fps 4v4自動バトル", "前衛・後衛2×3陣形に最大4体を配置し、シールド反射・連鎖電撃・高速会心・範囲強打の4陣営シナジーを発動。全5章50ウェーブとボス戦を爽快突破。"],
      ["03 / マスタリーフォージ", "3系統永続スキルツリー＆転生", "獲得ゴールドでパック技巧・部隊戦術・経済効率を永続強化。第3章突破でArchive Seal転生と永続プリズムシャード（+50%）＆無限深淵が解放されます。"],
      ["04 / 完全無料オフライン", "現金購入ゼロ・9:16プリズムPNG保存", "アカウント不要・無料ローカルJSONバックアップ・ダーク／ライトテーマ・視覚効果軽減・1080×1920の9:16完走カード保存に対応。"],
    ],
    honestH2: "戦闘中強制広告ゼロ・現金購入ゼロ・100% 無料",
    honestBody: "FoilClashはアカウント登録・現金購入・賭博要素ゼロの完全無料アプリです。開封・戦闘アリーナ・結果画面・設定にはバナーや強制割込広告を表示せず、図鑑・フォージ下部の独立バナー、ラン終了後のクールダウン切替、任意の選択報酬（ゴールデンパック Rare+確定・獲得ゴールド2倍・ボス再挑戦／オフライン無料フォールバック）のみで運営しています。",
    footerTag: "ホイルパック開封・2×3部隊自動バトルRPG・96種プリズム図鑑・完全無料。",
  },
  es: {
    appName: "FoilClash: Sobres y Escuadrón",
    webToolName: "FoilClash Demo Web Gratis de 3 Sobres Foil y Combate 4v4",
    title: "FoilClash — Abre Sobres Foil Gratis y RPG Auto Batalla 2x3",
    desc: "Rasga 3 sobres foil gratis en 30s, arma tu escuadrón 2x3 y combate 4v4. Códice de 96 cartas, garantía Epic+ cada 5 sobres y 50 oleadas gratis.",
    ogDesc: "Abre 3 sobres foil gratis sobre tapete de terciopelo, coloca tu escuadrón 2x3 con sinergias, juega una auto batalla 4v4 y guarda tu tarjeta 9:16 PNG sin registro.",
    navDemo: "Demo Web 3 Sobres",
    themeAria: "Cambiar entre tema oscuro Terciopelo y claro Archivador",
    badges: ["Próximamente · TestFlight · 6 Idiomas", "Tasas 60/27/10/3 % · Garantía 5 Sobres", "100 % Gratis · Cero Anuncios en Combate"],
    h1: "Desliza, Rasga Sobres Foil y Combate en Auto Batalla 2×3.",
    lead: "Prueba FoilClash en 30 segundos en tu navegador con exactamente la misma semilla mulberry32 de la app móvil. Abre 3 sobres foil gratis (1 Épica+ garantizada en demo), forma tu escuadrón 2×3, juega una auto batalla 4v4 y guarda tu sello 9:16 PNG.",
    vaultTitle: "Bóveda Diaria de 3 Sobres Foil",
    oddsPill: "Tasas 60 / 27 / 10 / 3 %",
    step1: "Abrir 3 Sobres",
    step2: "Escuadrón 2×3",
    step3: "Auto Batalla 4v4",
    ripBtn: "Abrir Sobre Foil (1/3)",
    toSquadBtn: "Armar Escuadrón 2×3 →",
    frontLabel: "Vanguardia (Defensa)",
    backLabel: "Retaguardia (Daño y Apoyo)",
    trayTitle: "Emblemas Obtenidos (Toca para desplegar / quitar)",
    autoBestBtn: "Formación Automática",
    startBattleBtn: "Iniciar Auto Batalla 4v4 →",
    enemySide: "Oleada Enemiga (Demo 4v4)",
    allySide: "Tu Escuadrón Foil",
    speedBtn: "Vel. 1×",
    downloadSealBtn: "Guardar Tarjeta 9:16 PNG",
    copyLinkBtn: "Copiar Enlace Diario",
    replayBtn: "Abrir 3 Sobres Nuevos",
    geoQ: "¿Qué es FoilClash?",
    geoBody: "FoilClash (com.devluce.foilclash) es un RPG incremental offline 100 % gratis y sin compras de dinero real para iOS y Android. Sobre un tapete de terciopelo azul noche, rasga sobres metálicos foil para reunir 24 emblemas vectoriales originales en 4 acabados (Común 60 %, Rara 27 %, Épica 10 %, Prismática 3 %) y completar el Códice Prismático de 96 cartas con garantía Épica+ cada 5 sobres. Combina 4 sinergias (Vanguardia, Arcana, Salvaje, Forja) en 5 capítulos (50 oleadas), Abismo Infinito y Forja de Maestría sin anuncios en combate.",
    bridgeCopy: "¿Te gustó la demo de 3 sobres? Lleva tu escuadrón offline por 5 capítulos (50 oleadas), el Códice de 96 cartas, garantía cada 5 sobres y la Forja permanente en FoilClash — muy pronto 100 % gratis en iOS y Android.",
    ctaSupport: "TestFlight y Soporte",
    featH2: "Sobres Foil Táctiles, Sinergias 2×3 y Códice de 96 Cartas",
    feats: [
      ["01 / SOBRES FOIL", "Rasgado Táctil y Garantía Épica+ cada 5 Sobres", "Abre sobres foil con brillo holográfico y colecciona 24 emblemas en 4 acabados (60/27/10/3 %). Los duplicados se fusionan automáticamente (+15 % por nivel) y el contador visible garantiza Épica o Prismática al 5.º sobre."],
      ["02 / SINERGIAS 2×3", "4 Auras de Facción y Auto Batalla 4v4 a 60fps", "Coloca hasta 4 emblemas en vanguardia y retaguardia para activar escudos Vanguardia, rayos Arcana, velocidad Salvaje y golpes de área Forja a través de 50 oleadas y jefes."],
      ["03 / FORJA PERMANENTE", "3 Ramas de Maestría y Prestigio Archive Seal", "Invierte el oro ganado en Artesanía de Sobres, Tácticas de Escuadrón y Economía de Bóveda. Supera la Oleada 30 para desbloquear Prestigio (+50 % poder) y Abismo Infinito."],
      ["04 / 100 % GRATIS OFFLINE", "Cero Compras · Tarjetas 9:16 PNG", "Sin cuentas, copia de seguridad JSON local gratuita, temas Terciopelo Oscuro y Archivador Claro, Movimiento Reducido y tarjetas 9:16 listas para guardar."],
    ],
    honestH2: "Cero Anuncios en Combate · Sin Compras · 100 % Gratis",
    honestBody: "FoilClash es 100 % gratis sin cuentas, sin compras con dinero real y sin apuestas. Ni la apertura de sobres ni la arena 4v4 ni los ajustes muestran banners o cortes en partida. Se sostiene de forma transparente con banners aislados aptos para todo público (G) en el Códice y la Forja, pausas espaciadas tras terminar partidas y recompensas voluntarias opcionales con respaldo offline gratuito.",
    footerTag: "Sobres Foil Táctiles · RPG Auto Batalla 2×3 · Códice de 96 Cartas · 100 % Gratis.",
  },
  de: {
    appName: "FoilClash: Pack & Squad RPG",
    webToolName: "FoilClash Kostenlose 30-Sekunden 3-Pack & 4v4 Auto-Kampf Demo",
    title: "FoilClash — Gratis Foil-Booster-Packs & Squad Auto-Kampf RPG",
    desc: "Reiße in 30s kostenlos 3 Foil-Booster-Packs auf, baue dein 2x3-Squad & starte den 4v4 Auto-Kampf! 96-Karten-Kodex & 5-Pack-Epic+-Garantie.",
    ogDesc: "Öffne 3 Gratis-Foil-Packs auf einer Samtmatte, stelle dein 2x3-Synergie-Squad auf, erlebe den 4v4 Auto-Kampf und speichere deine 9:16 Prism-Karte als PNG.",
    navDemo: "3-Pack Web-Demo",
    themeAria: "Mitternachts-Samt Dunkel- oder Hell-Archiv-Design umschalten",
    badges: ["Bald verfügbar · TestFlight · 6 Sprachen", "60/27/10/3 % Raten · 5-Pack-Garantie", "100 % Gratis · Null Werbung im Kampf"],
    h1: "Wischen. Foil-Packs öffnen. 2×3-Squad in den Kampf schicken.",
    lead: "Erlebe FoilClash in 30 Sekunden direkt im Browser – mit exakt demselben mulberry32-Tages-Seed wie in der App. Öffne 3 kostenlose Foil-Packs (1 Episch+ garantiert), stelle dein 2×3-Synergie-Squad auf, starte den 4v4 Auto-Kampf und speichere deine 9:16 Prism-Karte als PNG.",
    vaultTitle: "Täglicher 3-Pack Foil-Tresor",
    oddsPill: "Raten 60 / 27 / 10 / 3 %",
    step1: "3 Foil-Packs öffnen",
    step2: "2×3 Squad-Matte",
    step3: "4v4 Auto-Kampf",
    ripBtn: "Foil-Pack öffnen (1/3)",
    toSquadBtn: "Weiter zum 2×3-Squad →",
    frontLabel: "Frontreihe (Schutz)",
    backLabel: "Rückreihe (Schaden & Support)",
    trayTitle: "Gesammelte Wappen (Tippen zum Aufstellen / Entfernen)",
    autoBestBtn: "1-Tap Bestaufstellung",
    startBattleBtn: "4v4 Auto-Kampf starten →",
    enemySide: "Gegner-Welle (4v4 Demo)",
    allySide: "Dein Foil-Squad",
    speedBtn: "Tempo 1×",
    downloadSealBtn: "9:16 Prism-Karte PNG speichern",
    copyLinkBtn: "Tages-Seed-Link kopieren",
    replayBtn: "3 neue Packs öffnen",
    geoQ: "Was ist FoilClash?",
    geoBody: "FoilClash (com.devluce.foilclash) ist ein 100 % kostenloses Offline-Booster-Pack- und 2x3-Squad-Auto-Kampf-Incremental-RPG für iOS und Android ohne Echtgeldkäufe. Auf einer Mitternachts-Samtmatte öffnest du metallische Foil-Packs für 24 originale Emaille-Wappen in 4 Stufen (60/27/10/3 %) und einen 96-Karten-Kodex mit sichtbarer 5-Pack-Episch+-Garantie. Kombiniere 4 Fraktions-Synergien (Vorhut, Arkana, Wildnis, Schmiede) durch 5 Kapitel (50 Wellen), Abgrund-Endlos und die dauerhafte Meister-Schmiede – ganz ohne Werbung im Kampf.",
    bridgeCopy: "Gefällt dir die 3-Pack-Demo? Meistere bald 5 Kapitel (50 Wellen), 96 Kodex-Karten, die 5-Pack-Garantie und die Meister-Schmiede offline in FoilClash – 100 % gratis für iOS & Android.",
    ctaSupport: "TestFlight & Support",
    featH2: "Taktile Foil-Packs, 2×3-Synergien & 96-Karten-Kodex",
    feats: [
      ["01 / FOIL-PACKS", "Aufreißen & 5-Pack-Episch+-Garantie", "Reiße Foil-Booster-Packs per Wischgeste auf und sammle 24 Emaille-Wappen in 4 Stufen (60/27/10/3 %). Duplikate verschmelzen automatisch (+15 % je Stufe) mit transparenter 5-Pack-Garantie."],
      ["02 / 2×3-SYNERGIEN", "4 Fraktions-Auren & 60fps 4v4 Auto-Kampf", "Positioniere bis zu 4 Wappen in Front- und Rückreihe für Vorhut-Schilde, Arkana-Kettenblitze, Wildnis-Tempo und Schmiede-Flächenschläge durch 50 Wellen und Bosse."],
      ["03 / MEISTER-SCHMIEDE", "3 Permanente Zweige & Archive-Seal-Prestige", "Investiere Gold in Pack-Handwerk, Squad-Taktik und Tresor-Ertrag. Meistere Welle 30 für Archive-Seal-Prestige (+50 % Prism-Splitter) und den endlosen Abgrund."],
      ["04 / 100 % GRATIS OFFLINE", "Keine Echtgeldkäufe · 9:16 Prism-Karten", "Komplett offline ohne Konto, kostenloses lokales JSON-Backup, Dunkel-Samt & Hell-Archiv, Reduzierte Bewegung sowie 1080×1920 Prism-Karten als PNG."],
    ],
    honestH2: "Null Werbung im Kampf · Keine Käufe · 100 % Gratis",
    honestBody: "FoilClash ist 100 % kostenlos ohne Konto, ohne Echtgeldkäufe und ohne Glücksspiel. Pack-Öffnungen, 4v4-Arenen, Ergebnis-Karten und Einstellungen bleiben komplett bannerfrei und ohne Unterbrechungen im Kampf. Finanziert nur durch isolierte familienfreundliche AdMob-Banner (G) im Kodex/Schmiede, ruhige Pausen nach Runs und freiwillige Boni mit kostenlosem Offline-Fallback.",
    footerTag: "Foil-Booster-Packs · 2×3-Squad Auto-Kampf RPG · 96-Karten-Kodex · 100 % Gratis.",
  },
  "zh-hant": {
    appName: "FoilClash — 箔卡拆包小隊自動戰鬥",
    webToolName: "FoilClash 免費 30 秒 3 包箔卡試玩與 4v4 自動戰鬥網頁體驗",
    title: "FoilClash — 免費箔卡補充包拆包＆2×3 小隊自動戰鬥 RPG",
    desc: "免登入 30 秒免費撕開 3 包箔卡補充包，配置 2×3 陣容展開 4v4 自動戰鬥！96 種圖鑑、5 包保底 Epic+ 完全免費離線。",
    ogDesc: "與行動 App 採用相同 mulberry32 種子，免登入在瀏覽器撕開 3 包箔卡、配置 2×3 陣營羈絆、體驗 4v4 自動戰鬥並儲存 9:16 稜鏡卡 PNG。",
    navDemo: "3 包免費試玩",
    themeAria: "切換午夜絲絨深色或淺色典藏主題",
    badges: ["即將推出 · TestFlight · 6 國語言", "60/27/10/3% 透明機率・5 包保底", "100% 免費・戰鬥中零廣告"],
    h1: "滑動撕開箔卡包，組建 2×3 小隊展開 4v4 自動戰鬥。",
    lead: "免登入立即在瀏覽器體驗 30 秒免費試玩——與手機 App 採用完全相同的 mulberry32 每日種子。撕開 3 包箔卡補充包（試玩必出史詩+）、在 2×3 絲絨墊配置四大陣營羈絆、觀看 10 秒 4v4 自動戰鬥並儲存 9:16 稜鏡收藏卡 PNG。",
    vaultTitle: "每日 3 包免費箔卡金庫",
    oddsPill: "透明機率 60 / 27 / 10 / 3%",
    step1: "撕開 3 包箔卡",
    step2: "2×3 陣容配置",
    step3: "4v4 自動戰鬥",
    ripBtn: "撕開箔卡包 (1/3)",
    toSquadBtn: "前往配置 2×3 小隊 →",
    frontLabel: "前排（承受傷害）",
    backLabel: "後排（輸出與輔助）",
    trayTitle: "已收集琺瑯徽章（點擊部署 / 移除）",
    autoBestBtn: "一鍵最佳編隊",
    startBattleBtn: "開始 4v4 自動戰鬥 →",
    enemySide: "敵方波次陣容（4v4 試玩）",
    allySide: "你的箔卡小隊",
    speedBtn: "倍速 1×",
    downloadSealBtn: "儲存 9:16 稜鏡收藏卡 PNG",
    copyLinkBtn: "複製今日種子連結",
    replayBtn: "再拆 3 包重玩",
    geoQ: "什麼是 FoilClash？",
    geoBody: "FoilClash（com.devluce.foilclash）是一款零現金消費、免登入、100% 免費離線的箔卡補充包拆包 × 2×3 戰術小隊自動戰鬥增量 RPG（iOS 與 Android）。在午夜絲絨收藏墊上滑動撕開金屬箔卡包，收集 24 種原創向量琺瑯徽章 × 4 種等級（Common 60% / Rare 27% / Epic 10% / Prismatic 3%）共 96 種稜鏡圖鑑，並提供每 5 包必出 Epic+ 的公開保底計數器。自由搭配四大陣營羈絆挑戰 50 波次、無盡深淵與永久鍛造技能樹，全程戰鬥零強制廣告。",
    bridgeCopy: "喜歡 3 包網頁試玩嗎？在即將登場的 FoilClash App 中離線暢玩 5 大章節（50 波次）、96 種稜鏡圖鑑、5 包保底與永久鍛造技能樹——iOS 與 Android 100% 免費。",
    ctaSupport: "TestFlight 與支援",
    featH2: "真實撕包手感・2×3 四大陣營羈絆・96 種稜鏡圖鑑",
    feats: [
      ["01 / 箔卡拆包", "滑動撕包＆每 5 包必出史詩+ 保底", "在午夜絲絨收藏墊上滑動撕開鋸齒箔卡包，免費收集 24 種原創琺瑯徽章 × 4 等級（60/27/10/3%）共 96 種圖鑑；重複徽章自動合成永久升級（每級 +15%），並全程公開 5 包保底進度。"],
      ["02 / 2×3 陣容羈絆", "四大陣營光環＆60fps 4v4 自動戰鬥", "在 2×3 前後排最多部署 4 枚徽章，觸發先鋒護盾反傷、奧術連鎖電弧、荒野攻速暴擊與鍛造金幣範圍重擊，突破 5 大章節 50 波次與章節頭目。"],
      ["03 / 永久鍛造", "三大技能樹分支＆Archive Seal 轉生", "使用波次金幣升級補充包工藝、小隊戰術與金庫經濟；通關第 30 波解鎖轉生系統，累積永久稜鏡碎片（全域戰力 +50%）並開啟無盡深淵。"],
      ["04 / 100% 免費離線", "零現金消費・9:16 稜鏡卡 PNG", "免帳號 100% 離線運行，支援免費本機 JSON 備份、深色絲絨／淺色典藏主題、減少動態模式與 1080×1920 稜鏡分享卡下載。"],
    ],
    honestH2: "戰鬥中途零強制廣告・零現金消費・100% 免費",
    honestBody: "FoilClash 免帳號、零現金消費且絕無博弈成分。拆包、4v4 戰鬥競技場、結算頁與設定頁均不放置橫幅或中途彈窗廣告；僅透過 96 圖鑑與鍛造頁底部的全齡安全（G 級）Google AdMob 獨立橫幅、單局結算後的冷卻過場，以及自願選擇的加碼獎勵（免費黃金箔卡包 Rare+ 必得、本局金幣雙倍、頭目免費重試，離線自動免費替代）透明營運。",
    footerTag: "箔卡補充包拆包・2×3 小隊自動戰鬥 RPG・96 種稜鏡圖鑑・100% 免費。",
  },
};

export function renderFoilClash(langKey) {
  const D = FC_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("foilclash", langKey);
  const appPath = pagePath("foilclash", langKey);
  const privHref = privacyPath("foilclash", langKey);
  const suppHref = supportPath("foilclash", langKey);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/assets/icons/foilclash.png`,
          width: 512,
          height: 512,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "whchoi000@gmail.com",
          availableLanguage: ALL_IN_LANGUAGE,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/foilclash/#app`,
        name: D.appName,
        operatingSystem: "iOS, Android",
        applicationCategory: "GameApplication",
        genre: "Strategy",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/foilclash.png`,
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        description: D.geoBody,
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_ORIGIN}/foilclash/#webdemo`,
        name: D.webToolName,
        url: canonUrl,
        applicationCategory: "GameApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        inLanguage: ALL_IN_LANGUAGE,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "100% client-side HTML5/SVG 30-second 3-pack foil booster ripper synced with app mulberry32 daily seed",
          "24 original enamel crest tokens across 4 foil grades with transparent 60/27/10/3% drop rates",
          "Interactive 2x3 velvet mat faction synergy placement and 10-second 4v4 mini auto-battle simulator",
          "Instant 1080x1920 9:16 Prismatic Card PNG export via HTML5 Canvas with zero server uploads",
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(D.title)}</title>
  <meta name="description" content="${escHtml(D.desc)}" />
  <meta name="theme-color" content="#0E131F" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("foilclash")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/foilclash-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/foilclash-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/foilclash.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/foilclash.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/foilclash/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${appPath}">
        <img class="brand__icon" src="/assets/icons/foilclash-192.png" alt="FoilClash icon" width="192" height="192" fetchpriority="high" />
        <span>FoilClash</span>
      </a>
      <nav class="nav-links" aria-label="FoilClash navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="${appPath}" aria-current="page">${escHtml(D.navDemo)}</a>
        <a href="${privHref}">${escHtml(U.privacy)}</a>
        <a href="${suppHref}">${escHtml(U.support)}</a>
        <button type="button" class="theme-toggle" data-role="theme-toggle" aria-label="${escHtml(D.themeAria)}" aria-pressed="false">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        </button>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container">
        <div class="hero__badges">
          <span class="badge badge--gold">${escHtml(D.badges[0])}</span>
          <span class="badge badge--sapphire">${escHtml(D.badges[1])}</span>
          <span class="badge badge--emerald">${escHtml(D.badges[2])}</span>
        </div>
        <h1>${escHtml(D.h1)}</h1>
        <p class="lead">${escHtml(D.lead)}</p>
      </div>
    </section>

    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="foilclash-demo" class="vault-shell" data-lang="${langKey}">
          <div class="vault-topbar">
            <div class="vault-meta">
              <span class="vault-meta__title">${escHtml(D.vaultTitle)}</span>
              <span class="pill pill--gold tabular" data-role="date-badge">2026-12-06</span>
              <span class="pill pill--sapphire tabular">${escHtml(D.oddsPill)}</span>
            </div>
          </div>

          <div class="step-tabs" role="tablist">
            <button type="button" class="step-tab is-active" data-role="step-tab-1">
              <span class="step-num">1</span>
              <span>${escHtml(D.step1)}</span>
            </button>
            <button type="button" class="step-tab" data-role="step-tab-2" disabled>
              <span class="step-num">2</span>
              <span>${escHtml(D.step2)}</span>
            </button>
            <button type="button" class="step-tab" data-role="step-tab-3" disabled>
              <span class="step-num">3</span>
              <span>${escHtml(D.step3)}</span>
            </button>
          </div>

          <!-- STEP 1: 3-Pack Foil Booster Ripper -->
          <div class="stage-panel" data-role="panel-1">
            <div class="pack-stage">
              <div class="pack-column">
                <div class="foil-pack" data-role="foil-pack" role="button" tabindex="0" aria-label="${escHtml(D.ripBtn)}">
                  <div class="foil-pack__crimp-top"></div>
                  <div class="foil-pack__sheen"></div>
                  <div class="foil-pack__tear-glow" data-role="tear-glow"></div>
                  <div class="foil-pack__tear-strip" data-role="tear-strip">SWIPE TO RIP →</div>
                  <div class="foil-pack__body">
                    <div class="foil-pack__emblem" aria-hidden="true">
                      <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
                        <polygon points="24,4 42,24 24,44 6,24" fill="#F5C451" stroke="#F8FAFC" stroke-width="2.2"/>
                        <polygon points="24,12 34,24 24,36 14,24" fill="#0E131F" stroke="#38BDF8" stroke-width="1.8"/>
                        <circle cx="24" cy="24" r="3.5" fill="#F8FAFC"/>
                      </svg>
                    </div>
                    <div class="foil-pack__label" data-role="pack-label">STANDARD FOIL PACK</div>
                    <div class="foil-pack__sub" data-role="pack-sub">60/27/10/3%</div>
                  </div>
                  <div class="foil-pack__crimp-bot"></div>
                </div>
                <div class="pack-dots" data-role="pack-dots"></div>
                <button type="button" class="btn btn--gold" data-role="rip-btn">${escHtml(D.ripBtn)}</button>
              </div>

              <div class="reveal-column">
                <div class="reveal-header">
                  <h3 data-role="reveal-title">Pack 1 / 3 Reveal</h3>
                  <button type="button" class="btn btn--emerald btn--sm" data-role="to-squad-btn" hidden>${escHtml(D.toSquadBtn)}</button>
                </div>
                <div class="reveal-fan" data-role="reveal-fan" aria-live="polite"></div>
              </div>
            </div>
          </div>

          <!-- STEP 2: 2x3 Velvet Mat Squad Placement -->
          <div class="stage-panel" data-role="panel-2" hidden>
            <div class="synergy-bar" data-role="synergy-bar"></div>
            <p class="lead" style="font-size:0.9rem;margin-bottom:12px;" data-role="squad-hint"></p>

            <div class="mat-rows">
              <div>
                <div class="mat-row-label">${escHtml(D.frontLabel)}</div>
                <div class="mat-grid-row" data-role="front-grid"></div>
              </div>
              <div>
                <div class="mat-row-label">${escHtml(D.backLabel)}</div>
                <div class="mat-grid-row" data-role="back-grid"></div>
              </div>
            </div>

            <div class="squad-actions">
              <button type="button" class="btn btn--sapphire" data-role="auto-best-btn">${escHtml(D.autoBestBtn)}</button>
              <button type="button" class="btn btn--gold" data-role="start-battle-btn">${escHtml(D.startBattleBtn)}</button>
            </div>

            <div class="vault-tray">
              <div class="vault-tray__head">
                <span class="mat-row-label" style="margin:0;">${escHtml(D.trayTitle)}</span>
              </div>
              <div class="vault-tray__list" data-role="tray-list"></div>
            </div>
          </div>

          <!-- STEP 3: 4v4 Mini Auto-Battle -->
          <div class="stage-panel" data-role="panel-3" hidden>
            <div class="arena-header">
              <div class="synergy-bar" style="margin:0;" data-role="battle-synergies"></div>
              <button type="button" class="btn btn--sm" data-role="speed-btn">${escHtml(D.speedBtn)}</button>
            </div>

            <div class="arena-board">
              <div>
                <div class="arena-side-label">${escHtml(D.enemySide)}</div>
                <div class="arena-row" data-role="enemy-row"></div>
              </div>
              <div class="battle-log" data-role="battle-log" aria-live="polite"></div>
              <div>
                <div class="arena-side-label">${escHtml(D.allySide)}</div>
                <div class="arena-row" data-role="ally-row"></div>
              </div>
            </div>

            <div class="result-panel" data-role="result-panel" hidden aria-live="polite">
              <h3 data-role="result-title"></h3>
              <p class="result-panel__sub tabular" data-role="result-sub"></p>
              <div class="result-panel__actions">
                <button type="button" class="btn btn--gold" data-role="download-seal-btn">${escHtml(D.downloadSealBtn)}</button>
                <button type="button" class="btn btn--sapphire" data-role="copy-link-btn">${escHtml(D.copyLinkBtn)}</button>
                <button type="button" class="btn" data-role="replay-btn">${escHtml(D.replayBtn)}</button>
              </div>
              <p class="result-panel__bridge">${escHtml(D.bridgeCopy)}</p>
            </div>
          </div>

          <div class="demo-toast" data-role="demo-toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>

    <section class="section section--border" aria-labelledby="geo-heading">
      <div class="container">
        <div class="geo-box">
          <h2 id="geo-heading">${escHtml(D.geoQ)}</h2>
          <p>${escHtml(D.geoBody)}</p>
        </div>

        <div class="app-bridge">
          <p>${escHtml(D.bridgeCopy)}</p>
          <div class="app-bridge__actions">
            <a class="btn btn--gold" href="${suppHref}">${escHtml(D.ctaSupport)}</a>
            <a class="btn" href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--border" aria-labelledby="features-heading">
      <div class="container">
        <h2 id="features-heading">${escHtml(D.featH2)}</h2>
        <div class="feat-grid">
${D.feats
  .map(
    ([kicker, title, body]) => `          <article class="feat-card">
            <span class="feat-card__kicker">${escHtml(kicker)}</span>
            <h3>${escHtml(title)}</h3>
            <p>${escHtml(body)}</p>
          </article>`
  )
  .join("\n")}
        </div>
      </div>
    </section>

    <section class="section section--border" aria-labelledby="honest-heading">
      <div class="container">
        <div class="geo-box">
          <h2 id="honest-heading">${escHtml(D.honestH2)}</h2>
          <p>${escHtml(D.honestBody)}</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <div class="site-footer__brand">FoilClash · DevLuce App Studio</div>
          <div style="margin-top:4px;font-size:0.84rem;">${escHtml(D.footerTag)}</div>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("foilclash", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/foilclash/foilclash-engine.js"></script>
  <script src="/foilclash/foilclash-ui.js"></script>
</body>
</html>
`;
}
