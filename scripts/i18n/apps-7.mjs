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
 * 14. AKEFUDA (App #15 — Edo Tatami & Lacquer Parlor Hanafuda Koi-Koi 1-Round Web Demo)
 * ============================================================ */
const AF_DATA = {
  en: {
    appName: "AkeFuda: Hanafuda Koi-Koi",
    altName: "AkeFuda — 花札こいこい・オフライン無料",
    webToolName: "AkeFuda Free 1-Round Hanafuda Koi-Koi & SHA-256 Fair Seed Demo",
    title: "AkeFuda — Fair-Seed Hanafuda Koi-Koi Free Card Game",
    desc: "Play a free 1-round Hanafuda Koi-Koi demo in 30s with verifiable SHA-256 Fair Seed deals! 48 Neo-Ukiyo-e cards, live yaku radar & 1-12 badges—100% free.",
    ogDesc: "Play a 30-second 1-round Japanese Hanafuda Koi-Koi demo on sunlit Edo tatami with live WebCrypto SHA-256 Fair Seed verification, 48 Neo-Ukiyo-e cards, and 9:16 Ukiyo-e scroll PNG export.",
    navDemo: "1-Round Web Demo",
    themeAria: "Toggle Sunlit Igusa Tatami light or Night Sumi-Urushi Lacquer dark theme",
    badges: [
      "Coming Soon · TestFlight · 6 Languages",
      "SHA-256 Fair Seed · Zero-Peeking AI",
      "100% Free · Zero Mid-Match Ads",
    ],
    h1: "Sunlit Edo Tatami. Fair-Seed Hanafuda Koi-Koi.",
    lead: "Play a full 1-round game of authentic Japanese Hanafuda Koi-Koi right in your browser—synced with the exact mulberry32 and SHA-256 Fair Seed engine of our mobile app. Match Neo-Ukiyo-e flower cards, call Koi-Koi or Agari, verify all 48 cards with WebCrypto SHA-256, and save a 9:16 Ukiyo-e scroll PNG.",
    parlorTitle: "Edo Tatami 1-Round Koi-Koi Parlor",
    fieldLabel: "Field Cards (Match Same Month)",
    handLabel: "Your Hand (Tap to Select)",
    capturedLabel: "Your Captured Pile",
    verifyBtn: "1-Tap Verify SHA-256 (48 Cards)",
    scrollBtn: "Save 9:16 Ukiyo-e Scroll PNG",
    copyLinkBtn: "Copy Daily Fair Seed Link",
    replayBtn: "Play Another Round",
    modalCopyBtn: "Copy Proof",
    modalCloseBtn: "Close",
    geoQ: "What is AkeFuda?",
    geoBody: "AkeFuda (com.devluce.akefuda) is a 100% free, zero-purchase offline Japanese Hanafuda Koi-Koi card game for iOS and Android. Set on a sunlit Edo Igusa tatami mat with vermilion lacquer accents, AkeFuda commits a cryptographic SHA-256 hash of all 48 cards before every round and lets players verify the exact deal order offline after finishing—mathematically proving zero rigged deals. Featuring 48 layered Neo-Ukiyo-e vector cards, optional 1-12 month number badges, a live 10-yaku radar (including Five Brights, Boar-Deer-Butterfly, Blossom Viewing Cup, and Moon Viewing Cup), honest 3-tier Zero-Peeking AI, Daily 12-Month Seed Challenges, and 9:16 Ukiyo-e scroll cards, AkeFuda runs completely offline with zero mid-match ads and pure traditional points (pts).",
    bridgeCopy: "Round complete & SHA-256 deck verified! Continue in AkeFuda for full 3/6/12-Month matches, Daily 12-Month Seed Challenges, 3-tier Zero-Peeking AI, the 48-card Codex, and AI Best-Move Review—100% free & offline on iOS and Android.",
    ctaSupport: "TestFlight & Support",
    featH2: "SHA-256 Fair Seed Proof, 48 Neo-Ukiyo-e Cards & 30-Second Yaku Radar",
    feats: [
      ["01 / SHA-256 FAIR SEED", "Pre-Committed 48-Card Shuffle Proof", "Before turn one begins, AkeFuda locks the SHA-256 digest of the entire 48-card mulberry32 shuffle at the top of the mat. After the round ends, tap once to inspect the seed and all 48 cards (your 8, AI 8, field 8, draw pile 24) and verify 100% match offline."],
      ["02 / ZERO-PEEKING AI", "3 Honest Tiers: Plum, Bamboo & Pine", "Every AI decision reads strictly public board state and its own hand—never inspecting your hidden hand or undealt draw pile. Start relaxed against Plum, sharpen tactics with Bamboo, or test master play against Pine."],
      ["03 / 48 NEO-UKIYO-E CARDS", "Gold-Leaf Match Glow & Optional 1-12 Badges", "All 12 floral months are crafted in crisp layered woodblock SVG with optional 1-12 month badges and live tracking for all 10 classic Yaku—including Five Brights, Boar-Deer-Butterfly, Blossom Viewing Cup, Moon Viewing Cup, and Red/Blue Ribbons."],
      ["04 / 9:16 UKIYO-E SCROLLS", "Daily 12-Month Seed · 48-Card Codex · Offline", "Play quick 3-Month commute games, classic 6/12-Month matches, or the global Daily 12-Month Seed with vermilion stamp calendar, export 1080×1920 9:16 Ukiyo-e scroll PNGs, and back up locally via free JSON."],
    ],
    honestH2: "Zero Mid-Match Ads · Pure Seasonal Points · 100% Free",
    honestBody: "AkeFuda is 100% free with zero accounts, zero paywalls, and pure traditional seasonal points (pts) for all ages (4+/G). Match tables, result screens, and settings display zero banner ads and zero forced interruptions between rounds. Supported transparently by G-rated Google AdMob banners isolated only to the Daily/Records and 48-Card Codex screens, spaced breaks after complete matches, and 3 fair voluntary rewards that never alter match outcomes (post-match AI Best-Move Review, 1-round public EV radar, and Daily retry / 24h Edo mat themes—with free offline fallback).",
    footerTag: "Verifiable SHA-256 Fair Seed Hanafuda Koi-Koi · 48 Neo-Ukiyo-e Cards · 100% Free Offline.",
  },
  ja: {
    appName: "AkeFuda — 花札こいこい・オフライン無料",
    altName: "AkeFuda: Hanafuda Koi-Koi",
    webToolName: "AkeFuda 30秒1局無料 HTML5 花札こいこい＆SHA-256公正シード検証デモ",
    title: "AkeFuda — イカサマなし公正配札の花札こいこい無料ゲーム",
    desc: "ブラウザで今すぐ1局無料体験！SHA-256公正シードでイカサマなしを証明する江戸畳48枚浮世絵花札こいこい。役ガイド付・対局中広告ゼロで完全無料オフライン。",
    ogDesc: "登録不要で今すぐ1局無料体験！アプリ同一mulberry32＋WebCrypto SHA-256公正シード検証、48枚ネオ浮世絵花札、リアルタイム役レーダー＆9:16役絵巻PNG保存。",
    navDemo: "1局無料Webデモ",
    themeAria: "い草畳ライト／黒漆ダークテーマ切替",
    badges: [
      "まもなく配信 · TestFlight · 6言語",
      "SHA-256 公正配札・Zero-Peeking AI",
      "完全無料・対局中広告ゼロ",
    ],
    h1: "イカサマなしを数学証明。江戸畳の花札こいこい。",
    lead: "登録不要・ブラウザで今すぐ本格「花札こいこい」を1局無料体験！アプリと完全同一のmulberry32＆SHA-256公正シードで対局前に全48枚の山札を事前コミットし、終局後にWebCrypto SHA-256で全48枚の並び順を1タップ検証＆9:16浮世絵役絵巻PNG保存まで体験できます。",
    parlorTitle: "江戸畳・1局無料こいこい座敷",
    fieldLabel: "場札（同じ月の札を合わせる）",
    handLabel: "あなたの手札（タップして選択）",
    capturedLabel: "あなたの獲得札",
    verifyBtn: "SHA-256 全48枚を1タップ検証",
    scrollBtn: "9:16 浮世絵役絵巻 PNG 保存",
    copyLinkBtn: "本日の公正シードURLコピー",
    replayBtn: "もう1局打つ",
    modalCopyBtn: "証明をコピー",
    modalCloseBtn: "閉じる",
    geoQ: "AkeFuda（朱札・あけふだ）とは？",
    geoBody: "AkeFuda（com.devluce.akefuda）は、登録不要・完全オフラインで遊べる完全無料の正統派日本「花札こいこい」アプリ（iOS・Android）です。毎局の開始前に48枚すべての山札シャッフルシードをSHA-256ハッシュで事前固定し、終局後に全48枚の並び順を1タップで公開検証できるため、配札操作（イカサマ）ゼロを数学的に証明します。陽の差す江戸畳と朱漆の座敷に29種モジュール設計の48枚ネオ浮世絵花札を配し、梅・竹・松の3段階Zero-Peeking AI、リアルタイム役レーダー、1〜12月数字バッジ切替、毎日12月戦、48枚図鑑、9:16浮世絵役絵巻カードを搭載。対局中のバナー・強制広告ゼロ、純粋な伝統得点（文）のみで全年齢（4+）安心して楽しめます。",
    bridgeCopy: "1局完走＆SHA-256公正検証完了！アプリ版 AkeFuda（朱札）なら、3/6/12月戦・毎日同シード12月戦・梅竹松3段階AI・48枚図鑑・AI棋譜分析まで完全無料オフライン＆対局中広告ゼロで遊べます。",
    ctaSupport: "TestFlight・サポート",
    featH2: "SHA-256公正配札証明・48枚ネオ浮世絵花札・初心者役レーダー",
    feats: [
      ["01 / SHA-256 公正シード", "全48枚の山札を事前コミット＆1タップ検証", "第1手の前に48枚すべての並び順から生成したSHA-256ハッシュを座敷上部に固定表示。終局後に1タップでシード値と全48枚（自手8・相手8・場8・山札24）を公開し、改ざんゼロを証明します。"],
      ["02 / ZERO-PEEKING AI", "手札も山札も覗かない梅・竹・松3段階AI", "AIは盤面の公開情報と自分の手札のみを参照する完全公開情報設計。入門（梅）、中級（竹）、名人（松）まで誠実な手応えで楽しめます。"],
      ["03 / 48枚ネオ浮世絵花札", "金箔一致発光＆10大役リアルタイムレーダー", "12ヶ月の草花を伝統6色木版画ベクターで精細に描画。一致札の金箔発光、1〜12月数字バッジ切替、五光・猪鹿蝶・花見で一杯・月見で一杯・赤短・青短の進行レーダーで初心者も30秒で打てます。"],
      ["04 / 9:16 浮世絵役絵巻", "毎日12月戦・48枚図鑑・完全無料オフライン", "3分通勤の3月戦、6/12月戦、世界共通シードの毎日12月戦（朱印カレンダー）、48枚図鑑、9:16役絵巻PNG保存、無料JSONバックアップまで完備。"],
    ],
    honestH2: "対局中バナー・強制広告ゼロ・全年齢（4+）完全無料",
    honestBody: "AkeFudaはアカウント登録不要・純粋な伝統得点（文）のみで楽しむ完全無料オフラインアプリです。座敷（対局画面）・結果・設定にはバナー広告も音が出る広告も1局ごとの強制広告も表示しません。図鑑・毎日カレンダー下部の独立安全エリアの静かなバナー（G指定AdMob）、3/6/12月戦の完走後クールダウン、勝敗の公正さを歪めない任意の選択報酬3種（AI棋譜分析・1局限定EVレーダー・毎日再挑戦＆24h畳スキン、オフライン無料フォールバック）のみで誠実に運営しています。",
    footerTag: "SHA-256公正配札証明・江戸畳48枚浮世絵花札こいこい・対局中広告ゼロで完全無料。",
  },
  ko: {
    appName: "AkeFuda — 일본 화투 코이코이 무료",
    altName: "AkeFuda — 花札こいこい・オフライン無料",
    webToolName: "AkeFuda 30초 무료 1국 일본 화투 코이코이 & SHA-256 공정 시드 웹 데모",
    title: "AkeFuda — 공정 시드 일본 화투 코이코이 무료 1국 체험",
    desc: "로그인 없이 30초 만에 1국 무료 체험! SHA-256 공정 시드 증명 에도 다다미 48장 우키요에 화투 코이코이. 실시간 족보 가이드·대국 중 광고 0회 100% 무료.",
    ogDesc: "앱과 동일한 mulberry32 + WebCrypto SHA-256 공정 시드로 1국 화투 코이코이를 바로 체험하고 48패 무조작 검증과 9:16 우키요에 두루마리 PNG를 저장하세요.",
    navDemo: "1국 무료 웹 데모",
    themeAria: "이구사 다다미 라이트 / 흑칠 다크 테마 전환",
    badges: [
      "출시 예정 · TestFlight · 6개 언어",
      "SHA-256 공정 시드 · Zero-Peeking AI",
      "100% 무료 · 대국 중 광고 0회",
    ],
    h1: "배패 조작 0% 수학 증명. 에도 다다미 화투 코이코이.",
    lead: "로그인 없이 브라우저에서 바로 정통 일본 화투 코이코이 1국을 무료 체험하세요. 앱과 동일한 mulberry32 · SHA-256 공정 시드로 시작 전 48장 배패를 커밋하고, 대국 후 WebCrypto SHA-256 1탭 검증과 9:16 우키요에 두루마리 PNG 저장까지 경험할 수 있습니다.",
    parlorTitle: "에도 다다미 1국 무료 코이코이 대국장",
    fieldLabel: "바닥패 (같은 월 패 매칭)",
    handLabel: "내 손패 (탭하여 선택)",
    capturedLabel: "내가 획득한 패",
    verifyBtn: "1탭 SHA-256 48패 검증",
    scrollBtn: "9:16 우키요에 두루마리 PNG 저장",
    copyLinkBtn: "오늘 공정 시드 링크 복사",
    replayBtn: "다시 1국 두기",
    modalCopyBtn: "증명 복사",
    modalCloseBtn: "닫기",
    geoQ: "AkeFuda(아케후다)란 무엇인가요?",
    geoBody: "AkeFuda(com.devluce.akefuda)는 회원가입과 결제 장벽 없이 오프라인으로 즐기는 100% 무료 정통 일본 화투 코이코이 카드 게임(iOS·Android)입니다. 매 국 시작 전 48장 전체 배패 시드의 SHA-256 해시를 커밋하고 대국 종료 후 48장 전체 순서를 1탭 공개 검증해 배패 조작 0%를 수학적으로 입증합니다. 에도 이구사 다다미 위 48장 네오-우키요에 화투패, 1~12월 숫자 배지, 실시간 10대 족보 레이더, 3단계 Zero-Peeking AI, 데일리 12월전, 48패 도감, 9:16 두루마리 공유 카드를 제공하며 대국 중 배너·강제 광고 0회 및 순수 점수(문) 전용 4+ 정책을 지킵니다.",
    bridgeCopy: "1국 완료 & SHA-256 공정 시드 검증 완료! AkeFuda 앱에서 3/6/12월전, 매일 동일 시드 12월전, 3단계 Zero-Peeking AI, 48패 도감, AI 기보 복기를 대국 중 광고 0회·100% 무료 오프라인으로 이어가세요.",
    ctaSupport: "TestFlight & 고객지원",
    featH2: "SHA-256 공정 시드 증명 · 48장 네오-우키요에 패 · 실시간 족보 레이더",
    feats: [
      ["01 / SHA-256 공정 시드", "48장 전체 배패 사전 커밋 & 1탭 공개 검증", "첫 수 전 48장 덱 셔플 시드의 SHA-256 해시를 상단에 고정합니다. 종료 후 시드와 48장 전체 순서(내 8·AI 8·바닥 8·산패 24)를 오프라인 재계산해 100% 무조작을 검증합니다."],
      ["02 / ZERO-PEEKING AI", "손패·산패 열람 0% 매·죽·송 3단계 정직 AI", "AI는 오직 공개된 바닥패·획득패와 자신의 손패만 참조합니다. 입문(매)부터 중급(죽), 명인(송)까지 공정한 수싸움을 즐기세요."],
      ["03 / 48장 네오-우키요에 패", "매칭 패 금박 발광 & 1~12월 숫자 배지 토글", "12개월 전통 식물을 6색 목판화 벡터로 정교하게 담았습니다. 매칭 바닥패 금박 발광, 1~12월 배지, 오광·저록접·꽃놀이 한 잔·달맞이 한 잔·홍단·청단 실시간 레이더로 30초 입문이 가능합니다."],
      ["04 / 9:16 두루마리 & 도감", "3/6/12월전 · 데일리 12월전 · 48패 도감", "3분 통근 3월전, 전 세계 동일 시드 데일리 12월전(주홍 낙관 캘린더), 48패 도감, 1080×1920 9:16 우키요에 두루마리 PNG 및 무료 JSON 백업을 지원합니다."],
    ],
    honestH2: "대국 중 광고 0회 · 순수 전통 점수(문) · 100% 무료 원칙",
    honestBody: "AkeFuda는 회원가입과 결제 장벽 없이 순수 전통 점수(문)로만 즐기는 전체 이용가(4+/G) 100% 무료 오프라인 앱입니다. 대국장·결과·설정 화면에는 배너 광고나 1국마다 뜨는 강제 광고가 전혀 없습니다. 데일리/도감 하단 안전 구역 격리 배너(G등급 AdMob), 전체 대국 완주 후 쿨다운 전환, 승패 공정성을 해치지 않는 자발적 보상형 3종(AI 최선수 기보 복기·1국 기대점수 레이더·데일리 1회 재도전 및 24h 다다미 스킨, 오프라인 무료 폴백)만으로 투명하게 운영합니다.",
    footerTag: "SHA-256 공정 시드 증명 · 에도 다다미 48장 우키요에 화투 코이코이 · 100% 무료 오프라인.",
  },
  es: {
    appName: "AkeFuda: Hanafuda Koi-Koi",
    altName: "AkeFuda — 花札こいこい・オフライン無料",
    webToolName: "AkeFuda Demo Web Gratis de 1 Ronda Hanafuda Koi-Koi y SHA-256 Fair Seed",
    title: "AkeFuda — Hanafuda Koi-Koi Gratis Con Barajado Justo",
    desc: "Juega 1 ronda gratis de Hanafuda Koi-Koi en 30s en tu navegador con verificación SHA-256. 48 cartas neo-ukiyo-e, radar de yaku y modo offline 100 % gratis.",
    ogDesc: "Juega 1 ronda gratis de Hanafuda Koi-Koi sobre tatami Edo con prueba SHA-256 Fair Seed en vivo, 48 cartas vectoriales neo-ukiyo-e y pergamino 9:16 PNG.",
    navDemo: "Demo Web 1 Ronda",
    themeAria: "Cambiar entre tema claro Tatami Edo y oscuro Laca Nocturna",
    badges: [
      "Próximamente · TestFlight · 6 Idiomas",
      "SHA-256 Fair Seed · IA Sin Trampas",
      "100 % Gratis · Cero Anuncios en Partida",
    ],
    h1: "Tatami Edo al Sol. Hanafuda Koi-Koi Con Prueba SHA-256.",
    lead: "Juega gratis una ronda completa de Hanafuda Koi-Koi en tu navegador con el mismo motor mulberry32 y SHA-256 Fair Seed de la app móvil. Empareja cartas florales neo-ukiyo-e, elige Koi-Koi o Agari, verifica las 48 cartas con WebCrypto SHA-256 y guarda tu pergamino 9:16 PNG.",
    parlorTitle: "Salón Tatami Edo · 1 Ronda Gratis",
    fieldLabel: "Cartas en Mesa (Empareja el Mismo Mes)",
    handLabel: "Tu Mano (Toca para Seleccionar)",
    capturedLabel: "Tus Cartas Capturadas",
    verifyBtn: "Verificar SHA-256 (48 Cartas)",
    scrollBtn: "Guardar Pergamino 9:16 PNG",
    copyLinkBtn: "Copiar Enlace Semilla Diaria",
    replayBtn: "Jugar Otra Ronda",
    modalCopyBtn: "Copiar Prueba",
    modalCloseBtn: "Cerrar",
    geoQ: "¿Qué es AkeFuda?",
    geoBody: "AkeFuda (com.devluce.akefuda) es un juego de cartas japonés Hanafuda Koi-Koi 100 % gratis, sin compras de dinero real y totalmente offline para iOS y Android. Sobre un luminoso tatami Edo con detalles de laca bermellón, AkeFuda fija el hash criptográfico SHA-256 de las 48 cartas antes de empezar cada ronda y permite verificar el reparto completo offline al terminar. Incluye 48 cartas vectoriales neo-ukiyo-e, insignias de mes 1-12 opcionales, radar de 10 yaku en vivo (Cinco Brillantes, Jabalí-Ciervo-Mariposa, Blossom Viewing Cup y Moon Viewing Cup), IA honesta de 3 niveles, Reto Diario de 12 Meses y pergaminos 9:16—sin anuncios durante la partida y solo con puntos tradicionales (pts).",
    bridgeCopy: "¡Ronda completada y baraja SHA-256 verificada! Sigue en AkeFuda con partidas de 3/6/12 meses, Reto Diario de 12 Meses, IA de 3 niveles sin trampas, Códice de 48 cartas y revisión de jugadas—100 % gratis y offline.",
    ctaSupport: "TestFlight y Soporte",
    featH2: "Barajado Justo SHA-256, 48 Cartas Neo-Ukiyo-e y Radar de Yaku",
    feats: [
      ["01 / SHA-256 FAIR SEED", "Prueba Verificable de las 48 Cartas", "Antes del primer turno se fija el hash SHA-256 del barajado mulberry32 completo. Al terminar, toca una vez para revelar las 48 cartas y comprobar 100 % offline que no hubo manipulación."],
      ["02 / IA SIN TRAMPAS", "3 Niveles Honestos: Ciruelo, Bambú y Pino", "La IA Zero-Peeking solo lee la mesa pública y su propia mano—nunca mira tu mano ni el mazo oculto. Ideal para aprender y progresar sin frustración."],
      ["03 / 48 CARTAS NEO-UKIYO-E", "Brillo en Pan de Oro e Insignias 1-12", "Los 12 meses florales japoneses en SVG nítido con insignias 1-12 activables y radar en vivo para los 10 Yaku clásicos, incluidos Blossom Viewing Cup y Moon Viewing Cup."],
      ["04 / PERGAMINOS 9:16", "Reto Diario de 12 Meses y Códice Offline", "Partidas rápidas de 3 meses, clásicas de 6/12 meses, Reto Diario global con sello bermellón, pergaminos 1080×1920 PNG y copia de seguridad JSON gratuita."],
    ],
    honestH2: "Cero Anuncios en Partida · Solo Puntos Tradicionales · 100 % Gratis",
    honestBody: "AkeFuda es 100 % gratis, sin cuentas, sin muros de pago y basado exclusivamente en puntos tradicionales (pts) apto para todas las edades (4+/G). La mesa, los resultados y los ajustes nunca muestran banners ni cortes entre rondas. Se financia de forma transparente mediante un banner silencioso apto para todo público (G) solo en Diario y Códice, una pausa espaciada tras partidas completas y 3 recompensas voluntarias que jamás alteran el resultado.",
    footerTag: "Hanafuda Koi-Koi con Prueba SHA-256 Fair Seed · 48 Cartas Neo-Ukiyo-e · 100 % Gratis Offline.",
  },
  de: {
    appName: "AkeFuda: Hanafuda Koi-Koi",
    altName: "AkeFuda — 花札こいこい・オフライン無料",
    webToolName: "AkeFuda Kostenlose 1-Runde Hanafuda Koi-Koi & SHA-256 Fair-Seed Demo",
    title: "AkeFuda — Faires Hanafuda Koi-Koi Kartenspiel Gratis",
    desc: "Spiele jetzt 1 Runde Hanafuda Koi-Koi gratis im Browser mit SHA-256 Fair-Seed-Nachweis! 48 Neo-Ukiyo-e-Blumenkarten, Live-Yaku-Radar & 100 % offline.",
    ogDesc: "Spiele 1 Runde klassisches Hanafuda Koi-Koi auf Edo-Tatami mit Live-WebCrypto-SHA-256-Nachweis, 48 Neo-Ukiyo-e-Karten und 9:16-Schriftrollen-PNG.",
    navDemo: "1-Runde Web-Demo",
    themeAria: "Helles Edo-Tatami oder dunkles Urushi-Lack-Design umschalten",
    badges: [
      "Bald verfügbar · TestFlight · 6 Sprachen",
      "SHA-256 Fair Seed · Ehrliche KI",
      "100 % Gratis · Null Werbung im Spiel",
    ],
    h1: "Helles Edo-Tatami. Faires Hanafuda Koi-Koi mit SHA-256.",
    lead: "Spiele eine komplette Runde authentisches japanisches Hanafuda Koi-Koi direkt im Browser – mit exakt demselben mulberry32- und SHA-256-Fair-Seed-Motor wie in unserer App. Kombiniere Neo-Ukiyo-e-Blumenkarten, rufe Koi-Koi oder Agari, prüfe alle 48 Karten live per WebCrypto SHA-256 und lade deine 9:16-Schriftrolle als PNG.",
    parlorTitle: "Edo-Tatami · 1-Runde Gratis-Demo",
    fieldLabel: "Tischkarten (Gleichen Monat paaren)",
    handLabel: "Deine Handkarten (Antippen)",
    capturedLabel: "Deine gewonnenen Karten",
    verifyBtn: "SHA-256 Prüfung (48 Karten)",
    scrollBtn: "9:16 Schriftrolle PNG speichern",
    copyLinkBtn: "Tages-Seed-Link kopieren",
    replayBtn: "Neue Runde spielen",
    modalCopyBtn: "Nachweis kopieren",
    modalCloseBtn: "Schließen",
    geoQ: "Was ist AkeFuda?",
    geoBody: "AkeFuda (com.devluce.akefuda) ist ein 100 % kostenloses Offline-Hanafuda-Koi-Koi-Kartenspiel für iOS und Android ohne Echtgeldkäufe und ohne Konto. Auf einer hellen Edo-Tatami-Matte fixiert AkeFuda vor jeder Runde den kryptografischen SHA-256-Hash aller 48 Karten und ermöglicht nach Rundenende die vollständige Offline-Überprüfung. Mit 48 Neo-Ukiyo-e-Vektorkarten, optionalen Monatszahlen 1-12, Live-Yaku-Radar (u. a. Fünf Lichtkarten, Eber-Hirsch-Schmetterling, Blossom Viewing Cup und Moon Viewing Cup), fairer 3-Stufen-KI ohne Kartenblick, täglicher 12-Monate-Challenge und 9:16-Schriftrollen – komplett offline mit reinen Traditionspunkten (Pkt.) und null Werbung während einer Partie.",
    bridgeCopy: "Runde beendet & SHA-256-Deck geprüft! Spiele in der AkeFuda-App weiter mit 3/6/12-Monate-Partien, täglicher 12-Monate-Challenge, 3-Stufen-KI ohne Kartenblick, 48-Karten-Kodex und KI-Zuganalyse – 100 % gratis offline.",
    ctaSupport: "TestFlight & Support",
    featH2: "SHA-256 Fair-Seed-Nachweis, 48 Neo-Ukiyo-e-Karten & Live-Yaku-Radar",
    feats: [
      ["01 / SHA-256 FAIR SEED", "Nachprüfbare 48-Karten-Mischung", "Vor Zug 1 fixiert AkeFuda den SHA-256-Hash der kompletten 48-Karten-Mischung. Nach der Runde prüfst du Seed und Kartenreihenfolge offline mit einem Tipp."],
      ["02 / FAIRE 3-STUFEN-KI", "Pflaume, Bambus & Kiefer ohne Kartenblick", "Unsere Zero-Peeking-KI kennt ausschließlich offene Tischkarten und ihre eigene Hand – niemals deine Handkarten oder den verdeckten Nachziehstapel."],
      ["03 / 48 NEO-UKIYO-E-KARTEN", "Blattgold-Leuchten & Monatszahlen 1-12", "Alle 12 Blumenmonate in scharfen Holzschnitt-Vektoren mit einblendbaren Monatszahlen 1-12 und Live-Radar für alle 10 Yaku inklusive Blossom Viewing Cup und Moon Viewing Cup."],
      ["04 / 9:16 SCHRIFTROLLEN", "Tages-Challenge, 48-Karten-Kodex & Backup", "3-Minuten-Partien, klassische 6/12-Monate-Spiele, weltweiter Tages-Seed mit Stempelkalender, 1080×1920-Schriftrollen-PNGs und kostenloses JSON-Backup."],
    ],
    honestH2: "Null Werbung im Spiel · Reine Punkte · 100 % Gratis",
    honestBody: "AkeFuda ist dauerhaft kostenlos ohne Konto, ohne Echtgeldkäufe und spielt ausschließlich um traditionelle Punkte (Pkt.) für alle Altersgruppen (4+/G). Spielmatte, Ergebnis und Einstellungen bleiben komplett bannerfrei und ohne Unterbrechung zwischen Runden. Finanziert nur über stille AdMob-Banner (G) in Tages- und Kodex-Ansichten, eine ruhige Pause nach vollen Partien sowie 3 freiwillige Boni ohne Einfluss auf die Spiel-Fairness.",
    footerTag: "Hanafuda Koi-Koi mit SHA-256 Fair-Seed-Nachweis · 48 Neo-Ukiyo-e-Karten · 100 % Gratis Offline.",
  },
  "zh-hant": {
    appName: "AkeFuda — 花札來來・免費離線公正配牌",
    altName: "AkeFuda: Hanafuda Koi-Koi",
    webToolName: "AkeFuda 免費 30 秒 1 局花札來來與 SHA-256 公正種子網頁試玩",
    title: "AkeFuda — SHA-256 公正配牌花札來來免費 1 局試玩",
    desc: "免登入 30 秒免費線上試玩 1 局江戶浮世繪花札來來！SHA-256 雜湊驗證零作弊配牌、即時役種雷達與 48 張花札圖鑑，對局中零廣告 100% 免費離線。",
    ogDesc: "與手機 App 同步 mulberry32 與 WebCrypto SHA-256 公正種子，免登入在江戶榻榻米試玩 1 局 48 張新浮世繪花札來來並下載 9:16 浮世繪卷軸 PNG。",
    navDemo: "1 局免費試玩",
    themeAria: "切換日光榻榻米淺色或黑漆深色主題",
    badges: [
      "即將推出 · TestFlight · 6 國語言",
      "SHA-256 公正配牌・零偷看 AI",
      "100% 免費・對局中零廣告",
    ],
    h1: "SHA-256 驗證零作弊。江戶榻榻米花札來來。",
    lead: "免登入直接在瀏覽器免費體驗 1 局正統日本「花札來來（Hanafuda Koi-Koi）」——與手機 App 採用完全相同的 mulberry32 與 SHA-256 公正種子。體驗 48 張新浮世繪向量花札、金箔配對發光、即時役種雷達、WebCrypto SHA-256 一鍵驗牌與 9:16 浮世繪卷軸 PNG 下載。",
    parlorTitle: "江戶榻榻米・1 局免費來來對局",
    fieldLabel: "場牌（配對同月份花札）",
    handLabel: "你的手牌（點擊選牌）",
    capturedLabel: "你已吃進的牌",
    verifyBtn: "一鍵驗證 SHA-256（全 48 張）",
    scrollBtn: "下載 9:16 浮世繪卷軸 PNG",
    copyLinkBtn: "複製今日公正種子連結",
    replayBtn: "再來 1 局",
    modalCopyBtn: "複製驗證證明",
    modalCloseBtn: "關閉",
    geoQ: "什麼是 AkeFuda（朱札）？",
    geoBody: "AkeFuda（com.devluce.akefuda）是一款零付費牆、免登入、100% 免費離線的正統日本「花札來來（Hanafuda Koi-Koi）」卡牌遊戲（iOS 與 Android）。鋪展於日光江戶榻榻米與朱漆座敷，每局開局前即以 SHA-256 雜湊鎖定全部 48 張洗牌種子，終局後一鍵於本機離線重算驗證全牌序，數學證明零作弊配牌。收錄 48 張模組化新浮世繪向量花札、1–12 月數字標記、即時 10 大役種雷達、梅竹松三階零偷看 AI、每日同種子 12 月戰、48 牌圖鑑與 9:16 浮世繪卷軸卡，對局中零橫幅零強制廣告，純以傳統點數（文）計分。",
    bridgeCopy: "1 局完賽並通過 SHA-256 公正驗證！在 AkeFuda App 中暢玩 3/6/12 月戰、每日同種子 12 月戰、三階零偷看 AI、48 牌圖鑑與 AI 最佳手復盤——iOS 與 Android 100% 免費離線。",
    ctaSupport: "TestFlight 與支援",
    featH2: "SHA-256 公正種子驗牌・48 張新浮世繪花札・即時役種雷達",
    feats: [
      ["01 / SHA-256 公正種子", "開局事前承諾・終局一鍵驗證全 48 張牌序", "第 1 手前即鎖定全部 48 張洗牌種子的 SHA-256 雜湊值；終局後一鍵揭露種子與完整牌序（自手 8、AI 8、場牌 8、山牌 24），離線即時驗證 100% 無竄改。"],
      ["02 / 零偷看三階 AI", "梅・竹・松三階公平對弈", "Zero-Peeking AI 僅依據公開場牌與自身手牌決策，絕不偷看玩家手牌與未翻山牌，帶來純粹誠實的策略樂趣。"],
      ["03 / 48 張新浮世繪花札", "金箔配對發光＆1–12 月數字標記", "傳統 6 色木版畫向量細緻繪製 12 月份花木，點選手牌即時亮起同月場牌金箔邊框，並透過即時雷達追蹤五光、豬鹿蝶、花見一杯、月見一杯、赤短、青短等 10 大役種。"],
      ["04 / 9:16 浮世繪卷軸", "每日 12 月戰・48 牌圖鑑・免費本機備份", "內建 3 分鐘快速 3 月戰、6/12 月戰、全球同種子每日 12 月戰（朱印月曆）、48 牌圖鑑、1080×1920 卷軸 PNG 下載與免費 JSON 備份。"],
    ],
    honestH2: "對局中零廣告・純傳統點數（文）・100% 免費",
    honestBody: "AkeFuda 免帳號、無任何付費牆，純以傳統點數（文）計分，適合全年齡（4+/G）安心遊玩。牌墊對局、結算與設定頁皆不放置橫幅或局間強制廣告；僅於每日與圖鑑頁底部安全區配置靜音全齡安全（G 級）AdMob 橫幅、整場結束後冷卻過場，以及絕不影響勝負公平性的 3 種自願獎勵（AI 棋譜復盤、單局期望值雷達、每日再挑戰與 24 小時牌墊外觀，離線自動免費替代）。",
    footerTag: "SHA-256 公正種子花札來來・48 張新浮世繪花札・對局中零廣告 100% 免費離線。",
  },
};

export function renderAkeFuda(langKey) {
  const D = AF_DATA[langKey];
  const U = UI_COMMON[langKey];
  const langObj = LANG_MAP[langKey];
  const canonUrl = fullUrl("akefuda", langKey);
  const appPath = pagePath("akefuda", langKey);
  const privHref = privacyPath("akefuda", langKey);
  const suppHref = supportPath("akefuda", langKey);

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
          url: `${SITE_ORIGIN}/assets/icons/akefuda.png`,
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
        "@id": `${SITE_ORIGIN}/akefuda/#app`,
        name: D.appName,
        alternateName: D.altName,
        operatingSystem: "iOS, Android",
        applicationCategory: "GameApplication",
        genre: "Card",
        url: canonUrl,
        image: `${SITE_ORIGIN}/assets/icons/akefuda.png`,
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
        "@id": `${SITE_ORIGIN}/akefuda/#webdemo`,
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
          "100% client-side HTML5/SVG 1-round Hanafuda Koi-Koi demo synced with app mulberry32 and WebCrypto SHA-256 Fair Seed",
          "48 Neo-Ukiyo-e vector cards with optional 1-12 month number badges and gold-leaf match highlights",
          "Instant offline 48-card SHA-256 deal verification modal and 1080x1920 9:16 Ukiyo-e scroll PNG export",
          "6-language switcher (en, ko, ja, es, de, zh-Hant) with zero login",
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
  <meta name="theme-color" content="#DFDFC8" />
  <link rel="canonical" href="${canonUrl}" />
${renderHreflangTags("akefuda")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/assets/icons/akefuda-192.png" />
  <link rel="apple-touch-icon" href="/assets/icons/akefuda-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="DevLuce App Studio" />
  <meta property="og:title" content="${escHtml(D.title)}" />
  <meta property="og:description" content="${escHtml(D.ogDesc)}" />
  <meta property="og:url" content="${canonUrl}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${SITE_ORIGIN}/assets/icons/akefuda.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escHtml(D.title)}" />
  <meta name="twitter:description" content="${escHtml(D.desc)}" />
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/icons/akefuda.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;700&family=IBM+Plex+Sans:wght@400;500;700&family=Shippori+Mincho:wght@600;800&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/akefuda/styles.css" />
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
        <img class="brand__icon" src="/assets/icons/akefuda-192.png" alt="AkeFuda icon" width="192" height="192" fetchpriority="high" />
        <span>AkeFuda</span>
        <span class="brand__seal">朱札</span>
      </a>
      <nav class="nav-links" aria-label="AkeFuda navigation">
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
          <span class="badge badge--vermilion">${escHtml(D.badges[0])}</span>
          <span class="badge badge--indigo">${escHtml(D.badges[1])}</span>
          <span class="badge badge--pine">${escHtml(D.badges[2])}</span>
        </div>
        <h1>${escHtml(D.h1)}</h1>
        <p class="lead">${escHtml(D.lead)}</p>
      </div>
    </section>

    <section class="demo-section" aria-label="${escHtml(D.webToolName)}">
      <div class="container">
        <div id="akefuda-demo" class="parlor-shell" data-lang="${langKey}">
          <div class="parlor-topbar">
            <div class="parlor-meta">
              <span class="parlor-title">${escHtml(D.parlorTitle)}</span>
              <span class="pill pill--gold tabular" data-role="date-badge">2026-12-07</span>
              <button type="button" class="pill pill--seed mono" data-role="seed-btn">SHA-256: …</button>
            </div>
            <div class="parlor-controls">
              <div class="tier-group" role="group" aria-label="AI Difficulty">
                <button type="button" class="tier-btn" data-tier="ume">梅</button>
                <button type="button" class="tier-btn is-active" data-tier="take">竹</button>
                <button type="button" class="tier-btn" data-tier="matsu">松</button>
              </div>
              <button type="button" class="btn btn--sm" data-role="badge-toggle">1-12</button>
              <button type="button" class="btn btn--sm" data-role="new-seed-btn">New</button>
            </div>
          </div>

          <!-- AI Status Strip -->
          <div class="status-strip">
            <div class="status-strip__left">
              <span class="status-strip__actor" data-role="ai-label">AI</span>
              <span class="status-strip__score tabular" data-role="ai-score">0</span>
              <div class="captured-counts" data-role="ai-counts"></div>
            </div>
            <div class="ai-hand-fan" data-role="ai-fan" aria-hidden="true"></div>
          </div>

          <!-- Live Yaku Radar -->
          <div class="radar-bar" data-role="radar-bar" aria-live="polite"></div>

          <!-- Prompt Strip -->
          <div class="prompt-bar" aria-live="polite">
            <span data-role="prompt-text"></span>
            <span class="prompt-bar__hint" data-role="prompt-hint"></span>
          </div>

          <!-- Tatami Field Recess -->
          <div class="field-recess">
            <div class="field-head">
              <span class="field-title">${escHtml(D.fieldLabel)}</span>
              <div class="draw-pile-info">
                <span class="draw-deck-badge tabular" data-role="draw-count">24</span>
              </div>
            </div>
            <div class="field-grid" data-role="field-grid"></div>
          </div>

          <!-- Player Status & Hand -->
          <div class="hand-area">
            <div class="hand-head">
              <div class="status-strip__left">
                <span class="status-strip__actor">${escHtml(D.handLabel)}</span>
                <span class="status-strip__score tabular" data-role="player-score">0</span>
              </div>
              <div class="captured-counts" data-role="player-counts"></div>
            </div>
            <div class="hand-grid" data-role="hand-grid"></div>
            <div class="captured-drawer">
              <div class="field-title" style="margin-bottom:6px;">${escHtml(D.capturedLabel)}</div>
              <div class="captured-row" data-role="player-captured-row"></div>
            </div>
          </div>

          <!-- Koi-Koi / Agari Vermilion Seal Decision Panel -->
          <div class="seal-panel" data-role="seal-panel" hidden aria-live="polite">
            <div class="seal-panel__eyebrow">YAKU</div>
            <h3>こいこい / あがり</h3>
            <div class="yaku-pills" data-role="seal-yaku"></div>
            <div class="seal-actions">
              <button type="button" class="btn btn--vermilion seal-btn" data-role="koikoi-btn">Koi-Koi!</button>
              <button type="button" class="btn btn--indigo seal-btn" data-role="agari-btn">Agari</button>
            </div>
          </div>

          <!-- Round Result Panel -->
          <div class="result-panel" data-role="result-panel" hidden aria-live="polite">
            <div class="result-seal mono" data-role="result-seal"></div>
            <h3 data-role="result-title"></h3>
            <p class="result-panel__sub tabular" data-role="result-sub"></p>
            <div class="yaku-pills" data-role="result-yaku"></div>
            <div class="result-actions">
              <button type="button" class="btn btn--pine" data-role="verify-btn">${escHtml(D.verifyBtn)}</button>
              <button type="button" class="btn btn--vermilion" data-role="scroll-btn">${escHtml(D.scrollBtn)}</button>
              <button type="button" class="btn btn--indigo" data-role="copy-link-btn">${escHtml(D.copyLinkBtn)}</button>
              <button type="button" class="btn" data-role="replay-btn">${escHtml(D.replayBtn)}</button>
            </div>
            <p class="result-bridge">${escHtml(D.bridgeCopy)}</p>
          </div>

          <div class="demo-toast" data-role="demo-toast" hidden aria-live="polite"></div>
        </div>
      </div>
    </section>

    <!-- 1-Tap SHA-256 Fair Seed Verification Modal -->
    <div id="fair-seed-modal" class="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="fair-seed-title">
      <div class="modal-sheet">
        <div class="modal-head">
          <h3 id="fair-seed-title" data-role="modal-title">SHA-256 Fair Seed</h3>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn--sm btn--indigo" data-role="modal-copy">${escHtml(D.modalCopyBtn)}</button>
            <button type="button" class="btn btn--sm" data-role="modal-close">${escHtml(D.modalCloseBtn)}</button>
          </div>
        </div>
        <div data-role="modal-body"></div>
      </div>
    </div>

    <section class="section section--border" aria-labelledby="geo-heading">
      <div class="container">
        <div class="geo-box">
          <h2 id="geo-heading">${escHtml(D.geoQ)}</h2>
          <p>${escHtml(D.geoBody)}</p>
        </div>

        <div class="app-bridge">
          <p>${escHtml(D.bridgeCopy)}</p>
          <div class="app-bridge__actions">
            <a class="btn btn--vermilion" href="${suppHref}">${escHtml(D.ctaSupport)}</a>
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
            <div class="feat-card__kicker">${escHtml(kicker)}</div>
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
          <div class="site-footer__brand">AkeFuda · DevLuce App Studio</div>
          <p class="site-footer__tag">${escHtml(D.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privHref}">${escHtml(U.privacyPolicy)}</a>
          <a href="${suppHref}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("akefuda", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/akefuda/akefuda-engine.js"></script>
  <script src="/akefuda/akefuda-ui.js"></script>
</body>
</html>
`;
}
