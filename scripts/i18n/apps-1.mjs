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

const CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
const APPLE_SVG = `<svg class="btn__svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z"/></svg>`;
const PLAY_SVG = `<svg class="btn__svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.1l-.1.1zm12.6 12.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1zm-12.5 7 9.9-5.6-3.2-3.2-6.7 8.8zm0-19.6 6.7 8.8 3.2-3.2-9.9-5.6z"/></svg>`;

/* ============================================================
 * 1. SWIPECLEAN
 * ============================================================ */
const SC_DATA = {
  en: {
    appName: "SwipeClean: Photo Cleaner",
    title: "SwipeClean — On-Device Swipe Photo Cleaner",
    desc: "Clean 100 photos daily with zero mid-swipe ads and 100% on-device privacy. Group similar shots, scrub large videos & review before deleting.",
    nav: ["Features", "Screenshots", "FAQ"],
    metaSub: "By DevLuce · iOS 15.1+ & Android 10+ · v1.0.0",
    h1: "Swipe to clean your camera roll—offline & on-device.",
    lead: "Reclaim gigabytes of iPhone and Android storage at your own pace. Clean 100 photos every day with zero mid-swipe popup ads, on-device similar-photo grouping, large video scrubbing, and 100% local privacy.",
    checks: ["offline ($0)", "Zero Mid-Swipe Ads", "100% On-Device Privacy", "100 Swipes / Day"],
    iosCta: "Download on App Store",
    playCta: "Get it on Google Play",
    geoQ: "What is SwipeClean?",
    geoP1: "SwipeClean (com.devluce.swipeclean) is an offline iOS and Android swipe photo and storage cleaner that processes every photo and video locally on your device with zero cloud uploads and zero mid-swipe ads. Clean 100 photos every day—with your entire first cleanup session focused and distraction-free—and optionally unlock 30-minute unlimited passes (+100 bonus photos) via a single voluntary short ad.",
    geoP2: "All photo scanning, 64-bit dHash similar and burst photo grouping with automatic Best Shot picks, large video file-size sorting with inline scrubbing, and screenshot cleanup run 100% locally. Every swipe auto-saves immediately to local SQLite, and you review queued items in an in-app Trash grid before moving them to native OS Recently Deleted (30-day recovery).",
    stats: [["64-bit", "On-device dHash"], ["100 / day", "Daily swipe organizer"], ["0 bytes", "Photos uploaded to cloud"], ["30 days", "Trash review + OS recovery"]],
    featH2: "Built for calm, uninterrupted photo cleanup",
    featSub: "No surprise paywalls, no popups between swipes, and no lost progress when you switch apps.",
    feats: [
      ["Daily Flow", "100 Swipes Daily & Guided Queue", "Clean 100 photos every day with smooth month-by-month gesture navigation. Want to keep going? Optionally watch one short rewarded ad for a 30-minute unlimited pass (+100 bonus photos), or wait for tomorrow's reset."],
      ["Zero Mid-Swipe Ads", "Uninterrupted 120fps Swiping & Month-by-Month Flow", "Swipe left to queue for Trash, right to Keep, or tap Undo anytime. There are zero popup ads and zero banners on the swipe screen or Trash review screen—so your cleanup rhythm never breaks."],
      ["100% On-Device 64-bit dHash", "Smart Similar Photos, Huge Videos & Screenshots", "Native on-device 64-bit dHash clustering groups burst and lookalike shots and highlights the sharpest Best Shot automatically. Sort large videos by exact file size with inline muted playback and scrubbing, or clear screenshots in bulk."],
      ["Crash-Safe & Double Safety Net", "Instant SQLite Auto-Save & 30-Day OS Recovery", "Every single swipe persists immediately to local SQLite so closing the app never resets your progress. Review queued deletions in a 3-column Trash grid first, keep your Recents timeline order intact, and recover confirmed items from OS Trash for 30 days."],
    ],
    shotsH2: "Inside SwipeClean",
    shotsSub: "Porcelain-Aqua clarity paired with a color-accurate neutral studio swipe stage so your photos stay true to life.",
    shots: [
      "1. Hook: Track live storage progress and reclaim gigabytes offline.",
      "2. Core Swipe: Swipe left to trash, right to keep—zero popup ads on the swipe stage.",
      "3. Smart Clean: On-device Best Shot picks for burst photos plus inline 4K video scrubbing.",
      "4. Safety Net: Review every item before deleting, with instant auto-save and 30-day OS recovery.",
      "5. Privacy & Months: Cross off completed months while keeping 100% of photos on your phone.",
    ],
    faqH2: "Frequently Asked Questions",
    faqSub: "Straight answers about privacy, local storage, and photo safety.",
    faqs: [
      ["Does SwipeClean process photos offline?", "Yes. SwipeClean v1.0.0 is offline with on-device storage. You get 100 photo swipes every day, every photo and video stays strictly on your device, and you can optionally watch one short rewarded ad for a 30-minute unlimited pass (+100 bonus photos)."],
      ["Does SwipeClean upload my photos to the cloud?", "No. All photo scanning, 64-bit dHash similar-photo grouping, and video sorting run 100% locally on your phone with zero cloud servers. Ad SDK identifiers never access or view your photos, videos, or metadata."],
      ["Can I recover photos if I accidentally swipe left?", "Yes. Swiping left only places photos in SwipeClean's in-app Trash so you can review and restore any item before confirming. Even after confirming deletion, photos move to your phone's native Recently Deleted folder for 30 days."],
      ["What happens if I close SwipeClean halfway through a month?", "Every swipe auto-saves immediately to a local SQLite database on your device. You can close the app anytime and resume at the exact photo where you stopped."],
    ],
    ctaH2: "Reclaim gigabytes cleanly and offline.",
    ctaSub: "offline download on iOS and Android. No account required.",
    footerTag: "offline Swipe Photo Cleaner · Zero Mid-Swipe Ads · 100% On-Device",
  },
  ko: {
    appName: "SwipeClean - 스와이프 사진 정리",
    title: "SwipeClean — 온디바이스 스와이프 사진 정리 앱",
    desc: "스와이프 방해 광고 0%, 사진 외부 전송 0%. 매일 100장 정리와 유사 사진 묶음·대용량 동영상 탐색·휴지통 이중 안전망을 지원합니다.",
    nav: ["핵심 기능", "화면 미리보기", "FAQ"],
    metaSub: "DevLuce · iOS 15.1+ & Android 10+ · v1.0.0",
    h1: "스와이프로 갤러리 용량 비우기 — · 온디바이스.",
    lead: "복잡한 가입이나 방해 팝업 없이 내 속도에 맞춰 저장 공간을 비워 보세요. 매일 100장 정리, 스와이프 중 광고 0%, 기기 내 유사 사진 베스트 샷 묶음, 대용량 동영상 탐색을 지원합니다.",
    checks: ["($0)", "스와이프 중 광고 0%", "100% 온디바이스 로컬", "매일 100장 정리"],
    iosCta: "App Store에서 다운로드",
    playCta: "Google Play에서 받기",
    geoQ: "SwipeClean이란 무엇인가요?",
    geoP1: "SwipeClean(com.devluce.swipeclean)은 모든 사진과 동영상을 클라우드 업로드 없이 내 휴대폰 안에서만 처리하는 iOS·Android 스와이프 사진 정리 앱입니다. 첫 정리 세션은 완전 무광고이며 매일 100장을 정리하고, 더 정리하고 싶을 때만 짧은 보상형 광고 1회로 30분 무제한 패스(+100장 보장)를 열 수 있습니다.",
    geoP2: "64-bit dHash 유사·연사 사진 자동 묶음과 베스트 샷 추천, 파일 크기순 대용량 동영상 인라인 스크러빙, 스크린샷 일괄 정리가 모두 로컬에서 작동합니다. 매 스와이프가 즉시 로컬 SQLite에 자동 저장되며, 앱 내 휴지통 최종 검토와 OS 최근 삭제된 항목 30일 복구 안전망을 제공합니다.",
    stats: [["64-bit", "온디바이스 dHash"], ["100장/일", "매일 + 첫 세션 무광고"], ["0바이트", "사진 외부 서버 전송"], ["30일", "휴지통 검토 + OS 복구"]],
    featH2: "방해 없이 쾌적한 갤러리 정리를 위한 설계",
    featSub: "갑작스러운 페이월도, 스와이프 중간 팝업도, 앱 종료로 인한 진행 유실도 없습니다.",
    feats: [
      ["오프라인", "매일 100장 · 첫 정리 세션 완전 무광고", "매일 100장을 기본 정리할 수 있으며 첫 설치 후 첫 정리 세션은 광고가 전혀 없습니다. 계속 정리하고 싶다면 원할 때만 짧은 광고 1회로 30분 무제한 패스(+100장 보장)를 열 수 있습니다."],
      ["스와이프 중 광고 0%", "끊김 없는 120fps 월별 스와이프 정리", "왼쪽은 휴지통, 오른쪽은 보관, 실수하면 즉시 되돌리기(Undo). 스와이프 화면과 휴지통 검토 화면에는 배너나 전면 광고가 단 1개도 뜨지 않습니다."],
      ["온디바이스 64-bit dHash", "유사 사진 베스트 샷 · 대용량 동영상 · 스크린샷", "기기 내 64-bit dHash로 연사·유사 사진을 묶고 가장 선명한 베스트 샷을 추천합니다. 대용량 동영상은 카드 안에서 바로 시크바로 탐색한 뒤 골라 비울 수 있습니다."],
      ["크래시 안전 · 이중 복구", "매 스와이프 즉시 저장 & 30일 OS 복구", "매 스와이프가 즉시 로컬 SQLite에 저장되어 앱을 닫아도 마지막 사진 위치에서 이어집니다. 앱 내 휴지통에서 최종 확인 후 삭제해도 30일간 OS 휴지통에서 복구할 수 있습니다."],
    ],
    shotsH2: "SwipeClean 화면 미리보기",
    shotsSub: "사진 본연의 색감을 해치지 않는 뉴트럴 스튜디오 스와이프 무대와 포슬린 아쿠아 대시보드.",
    shots: [
      "1. 홈 대시보드: 확보된 저장 공간을 한눈에 추적하고 오프라인으로 용량을 비우세요.",
      "2. 핵심 스와이프: 왼쪽은 휴지통, 오른쪽은 보관 — 스와이프 중 팝업 광고 0%.",
      "3. 스마트 정리: 온디바이스 유사 사진 베스트 샷 추천 및 4K 대용량 동영상 탐색.",
      "4. 이중 안전망: 삭제 전 휴지통 그리드 최종 검토, 즉시 자동 저장 및 30일 OS 복구.",
      "5. 월별 완료 & 프라이버시: 완료된 달에 취소선을 그으며 100% 내 폰 안에서만 정리.",
    ],
    faqH2: "자주 묻는 질문",
    faqSub: "운영, 온디바이스 프라이버시, 사진 안전 복구에 대한 명쾌한 안내입니다.",
    faqs: [
      ["SwipeClean은 정말 오프라인인가요?", "네. SwipeClean v1.0.0은 페이월이 없는 앱입니다. 매일 100장 정리와 첫 세션 무광고를 제공하며, 더 정리할 때만 자발적 보상형 광고로 30분 무제한 패스(+100장 보장)를 열 수 있습니다."],
      ["사진이 클라우드나 외부 서버로 업로드되나요?", "아니요. 모든 스캔·유사 사진 묶음·동영상 정렬은 100% 내 휴대폰 안에서만 처리됩니다. 운영용 AdMob SDK는 사진·동영상·촬영 정보에 절대 접근하지 않습니다."],
      ["실수로 왼쪽으로 넘긴 사진을 복구할 수 있나요?", "네. 왼쪽 스와이프는 즉시 삭제가 아니라 앱 내 휴지통 대기열로 이동하므로 1탭으로 복원할 수 있으며, 최종 삭제 후에도 OS 기본 휴지통에서 30일간 복구 가능합니다."],
      ["정리 도중 앱을 닫으면 처음부터 다시 해야 하나요?", "아니요. 매 스와이프가 로컬 SQLite DB에 즉시 자동 저장되어 언제 앱을 닫아도 중단한 정확한 사진에서 그대로 이어집니다."],
    ],
    ctaH2: "부담 없이 갤러리 기가바이트를 비워 보세요.",
    ctaSub: "iOS와 Android에서 회원가입 없이 오프라인으로 시작하세요.",
    footerTag: "스와이프 사진 정리 · 스와이프 광고 0% · 100% 온디바이스",
  },
  ja: {
    appName: "SwipeClean — スワイプ写真整理",
    title: "SwipeClean — オフライン・端末内スワイプ写真整理アプリ",
    desc: "スワイプ中広告ゼロ＆完全端末内処理！毎日100枚整理、類似写真ベストショット提案、大容量動画プレビュー、30日復元安全網。",
    nav: ["主な機能", "スクリーンショット", "FAQ"],
    metaSub: "DevLuce · iOS 15.1+ / Android 10+ · v1.0.0",
    h1: "スワイプで写真整理 — オフライン・端末内完結。",
    lead: "アカウント登録不要・クラウドアップロード一切なしで、自分のペースで空き容量を安全に確保。毎日100枚整理、スワイプ中の割り込み広告ゼロ、端末内類似写真グループ化、大容量動画シーク対応。",
    checks: ["100%  ($0)", "スワイプ中広告ゼロ", "完全端末内処理", "毎日100枚整理"],
    iosCta: "App Store で入手",
    playCta: "Google Play で入手",
    geoQ: "SwipeClean とは？",
    geoP1: "SwipeClean（com.devluce.swipeclean）は、写真や動画を外部サーバーへ一切送信せず端末内だけで処理する100%のiOS/Android写真・ストレージ整理アプリです。初回セッションは完全広告なし、毎日100枚で整理でき、続けたい時だけ任意の短い動画視聴で30分無制限パス（+100枚保証）を開放できます。",
    geoP2: "64-bit dHash による類似・連写写真の自動グループ化とベストショット提案、サイズ順の大容量動画インライン再生＆シーク、スクリーンショット整理をすべてローカルで実行。1枚ごとにSQLiteへ即時自動保存され、アプリ内ゴミ箱での最終確認とOS標準30日間復元で誤削除を防ぎます。",
    stats: [["64-bit", "端末内dHash分類"], ["100枚/日", "毎日＋初回広告なし"], ["0バイト", "クラウド外部送信"], ["30日間", "ゴミ箱確認＋OS復元"]],
    featH2: "ストレスゼロの写真整理のために設計",
    featSub: "ペイウォールも、スワイプ途中のポップアップも、途中終了によるリセットもありません。",
    feats: [
      ["100% ", "毎日100枚・初回セッション広告ゼロ", "毎日100枚までで整理でき、初回セッションは完全広告なし。もっと整理したい時だけ任意の短い広告で30分無制限パス（+100枚保証）を開放できます。"],
      ["スワイプ中広告ゼロ", "途切れない120fps月別スワイプ整理", "左スワイプでゴミ箱、右で残す、いつでもUndoで取り消し。スワイプ画面とゴミ箱確認画面にバナー・全画面広告は一切表示されません。"],
      ["端末内 64-bit dHash", "類似写真ベストショット・大容量動画・スクショ", "連写や類似写真を端末内で自動グルーピングし最良の1枚を提案。大容量動画はカード内でシークバー確認してから削除できます。"],
      ["二重セーフティ", "即時SQLite自動保存＆30日間OS復元", "1枚ごとにローカルSQLiteへ即時保存されるためアプリを閉じても続きから再開。アプリ内ゴミ箱で一覧確認でき、確定後もOSゴミ箱から30日間復元可能です。"],
    ],
    shotsH2: "SwipeClean の画面プレビュー",
    shotsSub: "写真の色を正確に保つニュートラルなスワイプ画面と清潔なダッシュボード。",
    shots: [
      "1. ダッシュボード：確保した容量をリアルタイムで確認しオフラインで整理。",
      "2. コアスワイプ：左でゴミ箱、右で残す — スワイプ中の割り込み広告ゼロ。",
      "3. スマート整理：端末内ベストショット提案と大容量動画インライン確認。",
      "4. 安全網：削除前のゴミ箱一覧確認、即時自動保存、30日間OS復元。",
      "5. 月別完了＆プライバシー：整理済みの月に取り消し線、完全端末内完結。",
    ],
    faqH2: "よくある質問",
    faqSub: "オフライン運営、端末内プライバシー、写真復元についての回答です。",
    faqs: [
      ["SwipeClean は本当にオフラインですか？", "はい。SwipeClean v1.0.0 はオフラインです。毎日100枚整理・初回セッション広告ゼロで、続けたい時だけ任意の短い動画視聴で30分無制限パス（+100枚保証）を利用できます。"],
      ["写真や動画がクラウドへアップロードされますか？", "いいえ。スキャンや類似写真解析は100%端末内で完結します。運営用のAdMob SDKが写真やメタデータへアクセスすることは一切ありません。"],
      ["間違えて左へスワイプした写真は戻せますか？", "はい。左スワイプはアプリ内ゴミ箱へ一時移動するだけなのでいつでも復元でき、削除確定後もOS標準の「最近削除した項目」から30日間復元できます。"],
      ["途中でアプリを閉じたら最初からやり直しですか？", "いいえ。1枚スワイプごとに端末内SQLiteへ即時自動保存されるため、止めた写真の続きからすぐ再開できます。"],
    ],
    ctaH2: "スマホの空き容量を安心・でスッキリ。",
    ctaSub: "iOS・Android にて登録不要・オフラインでダウンロード。",
    footerTag: "オフラインスワイプ写真整理 · スワイプ中広告ゼロ · 完全端末内処理",
  },
  es: {
    appName: "SwipeClean: Limpiar Fotos",
    title: "SwipeClean — Limpiador de Fotos Local",
    desc: "Limpia 100 fotos al día sin anuncios al deslizar y 100 % en tu dispositivo. Agrupa similares, revisa videos grandes y papelera segura.",
    nav: ["Funciones", "Capturas", "FAQ"],
    metaSub: "Por DevLuce · iOS 15.1+ y Android 10+ · v1.0.0",
    h1: "Desliza para limpiar tu galería — offline y local.",
    lead: "Libera gigabytes de espacio en iPhone y Android a tu ritmo. Limpia 100 fotos cada día sin anuncios al deslizar, agrupación local de fotos similares, vista previa de videos grandes y privacidad 100 % en tu teléfono.",
    checks: ["offline ($0)", "0 Anuncios al Deslizar", "100 % En Tu Dispositivo", "100 Fotos / Día"],
    iosCta: "Descargar en App Store",
    playCta: "Obtener en Google Play",
    geoQ: "¿Qué es SwipeClean?",
    geoP1: "SwipeClean (com.devluce.swipeclean) es un limpiador de fotos y videos offline para iOS y Android que procesa todo localmente en tu dispositivo sin subir archivos a la nube y sin anuncios al deslizar. Limpia 100 fotos cada día —con tu primera sesión totalmente sin anuncios— y abre pases opcionales de 30 minutos (+100 fotos extra) con un anuncio corto voluntario.",
    geoP2: "La detección local dHash de 64 bits agrupa fotos similares y ráfagas eligiendo la Mejor Toma automáticamente, ordena videos grandes por tamaño con barra de avance integrada y limpia capturas en lote. Cada gesto se guarda al instante en SQLite local y cuentas con papelera de revisión previa más recuperación de 30 días del sistema.",
    stats: [["$0", "offline Siempre"], ["100 / día", "Fotos + 1.ª sesión sin ads"], ["0 bytes", "Fotos subidas a la nube"], ["30 días", "Papelera previa + recuperación OS"]],
    featH2: "Diseñado para limpiar sin interrupciones",
    featSub: "en modo offline, sin ventanas emergentes al deslizar y sin perder tu avance al cerrar la app.",
    feats: [
      ["Daily Flow", "100 Fotos al Día y 1.ª Sesión Sin Anuncios", "Limpia 100 fotos cada día con tu primera sesión libre de anuncios. Si deseas seguir, mira opcionalmente un anuncio corto para abrir un pase de 30 minutos (+100 fotos) o espera el reinicio diario."],
      ["0 Anuncios al Deslizar", "Fluidez 120fps Mes a Mes", "Desliza a la izquierda para la papelera, a la derecha para conservar o pulsa Deshacer cuando quieras. Cero banners ni anuncios emergentes en las pantallas de deslizado o papelera."],
      ["dHash 64-bit Local", "Fotos Similares, Videos Grandes y Capturas", "Agrupa ráfagas y duplicados en tu dispositivo marcando la Mejor Toma. Revisa videos pesados con reproducción silenciosa integrada o borra capturas antiguas al instante."],
      ["Doble Seguridad", "Autoguardado SQLite y Recuperación 30 Días", "Cada toque se guarda al momento en SQLite local para retomar justo donde lo dejaste. Revisa todo en la papelera interna antes de confirmar y conserva 30 días de recuperación en tu teléfono."],
    ],
    shotsH2: "Por dentro de SwipeClean",
    shotsSub: "Claridad aguamarina combinada con un escenario neutro que mantiene fieles los colores de tus fotos.",
    shots: [
      "1. Panel inicial: Controla el espacio liberado en tiempo real offline.",
      "2. Deslizado rápido: Izquierda a papelera, derecha conservar — cero anuncios emergentes.",
      "3. Limpieza inteligente: Mejor Toma local para ráfagas y vista previa de videos 4K.",
      "4. Red de seguridad: Revisa antes de borrar, autoguardado al instante y 30 días de recuperación.",
      "5. Meses y privacidad: Tacha cada mes completado manteniendo tus fotos 100 % locales.",
    ],
    faqH2: "Preguntas Frecuentes",
    faqSub: "Respuestas claras sobre gratuidad, privacidad local y seguridad de tus recuerdos.",
    faqs: [
      ["¿SwipeClean es realmente offline?", "Sí. SwipeClean v1.0.0 es 100 % offline. Incluye 100 fotos cada día, primera sesión sin anuncios y pases opcionales de 30 minutos (+100 fotos) con un anuncio corto voluntario."],
      ["¿SwipeClean sube mis fotos a la nube?", "No. Todo el escaneo, la agrupación dHash de fotos similares y el orden de videos ocurren 100 % en tu dispositivo. Los identificadores de anuncios nunca acceden ni leen tus fotos o metadatos."],
      ["¿Puedo recuperar una foto si deslicé a la izquierda por error?", "Sí. Deslizar a la izquierda solo la mueve a la papelera interna para revisar o restaurar en un toque; tras confirmar, sigue 30 días en Eliminados Recientemente de tu teléfono."],
      ["¿Qué pasa si cierro la app a mitad de un mes?", "Cada gesto se guarda automáticamente en SQLite local. Puedes cerrar la app cuando quieras y continuar en la foto exacta donde quedaste."],
    ],
    ctaH2: "Recupera gigabytes de espacio offline.",
    ctaSub: "Descarga en iOS y Android sin crear cuenta.",
    footerTag: "Limpiador de Fotos offline · 0 Anuncios al Deslizar · 100 % Local",
  },
  de: {
    appName: "SwipeClean: Fotos Aufräumen",
    title: "SwipeClean — Lokaler Foto-Cleaner",
    desc: "100 Fotos täglich aufräumen ohne Werbung beim Wischen & 100 % lokal. Ähnliche Fotos gruppieren, große Videos prüfen & sicher löschen.",
    nav: ["Funktionen", "Screenshots", "FAQ"],
    metaSub: "Von DevLuce · iOS 15.1+ & Android 10+ · v1.0.0",
    h1: "Fotos per Wisch aufräumen — offline & lokal.",
    lead: "Schaffe Gigabyte an Speicherplatz auf iPhone und Android in deinem Tempo. 100 Fotos täglich ohne Werbung beim Wischen, lokale Ähnlichkeits-Gruppierung, Video-Vorschau und 100 % Datenschutz auf dem Gerät.",
    checks: ["offline ($0)", "Keine Wisch-Werbung", "100 % Lokal auf Gerät", "100 Fotos / Tag"],
    iosCta: "Im App Store laden",
    playCta: "Bei Google Play holen",
    geoQ: "Was ist SwipeClean?",
    geoP1: "SwipeClean (com.devluce.swipeclean) ist ein Foto- und Speicher-Cleaner für iOS und Android, der jedes Foto und Video ausschließlich lokal auf deinem Gerät verarbeitet – ohne Cloud-Upload und ohne Werbung beim Wischen. Räume täglich 100 Fotos auf (erste Sitzung komplett werbefrei) und schalte bei Bedarf per optionalem kurzem Clip einen 30-Minuten-Pass (+100 Fotos) frei.",
    geoP2: "Lokales 64-Bit-dHash-Clustering bündelt ähnliche Serienaufnahmen samt automatischem Best-Shot-Vorschlag, sortiert große Videos nach Dateigröße mit direkter Vorschau und bereinigt Screenshots im Stapel. Jeder Wisch wird sofort lokal in SQLite gespeichert, und der interne Papierkorb plus 30 Tage System-Wiederherstellung schützen deine Erinnerungen.",
    stats: [["$0", "Dauerhaft offline"], ["100 / Tag", "täglich + 1. Sitzung werbefrei"], ["0 Bytes", "Cloud-Foto-Upload"], ["30 Tage", "Papierkorb-Check + OS-Schutz"]],
    featH2: "Gebaut für ruhiges Aufräumen ohne Störungen",
    featSub: "Keine Bezahlschranken, keine Pop-ups beim Wischen und kein verlorener Fortschritt beim App-Wechsel.",
    feats: [
      ["Daily Flow", "100 Fotos Täglich & 1. Sitzung Werbefrei", "Räume jeden Tag 100 Fotos auf – deine erste Sitzung ist komplett werbefrei. Möchtest du weitermachen, schaltet ein kurzer optionaler Clip 30 Minuten frei (+100 Fotos)."],
      ["Keine Wisch-Werbung", "Flüssiges 120fps-Wischen Monat für Monat", "Links wischen für den Papierkorb, rechts zum Behalten oder jederzeit rückgängig machen. Garantiert keine Banner oder Pop-ups beim Wischen oder im Papierkorb."],
      ["100 % Lokales dHash", "Ähnliche Fotos, Große Videos & Screenshots", "Lokales 64-Bit-dHash gruppiert Serienbilder und markiert den schärfsten Best Shot. Prüfe große Videos direkt in der Karte mit Zeitleiste oder lösche alte Screenshots gesammelt."],
      ["Doppeltes Sicherheitsnetz", "Sofortiges SQLite-Speichern & 30 Tage OS-Schutz", "Jeder Wisch landet direkt in deiner lokalen SQLite-Datenbank, damit du jederzeit exakt an derselben Stelle weitermachst. Prüfe alles vor dem Löschen – danach bleiben 30 Tage im System-Papierkorb."],
    ],
    shotsH2: "Einblick in SwipeClean",
    shotsSub: "Klare Porzellan-Aqua-Übersicht kombiniert mit einer farbneutralen Wisch-Bühne für unverfälschte Fotos.",
    shots: [
      "1. Übersicht: Behalte freigegebenen Speicher im Blick – 100 % .",
      "2. Wisch-Bühne: Links Papierkorb, rechts behalten – null Pop-up-Werbung.",
      "3. Smart Clean: Lokaler Best-Shot-Vorschlag und direkte 4K-Video-Vorschau.",
      "4. Sicherheitsnetz: Vor dem Löschen prüfen, sofort speichern und 30 Tage OS-Wiederherstellung.",
      "5. Monate & Datenschutz: Abgehakte Monate und 100 % lokale Verarbeitung.",
    ],
    faqH2: "Häufige Fragen",
    faqSub: "Klare Antworten zu Kostenfreiheit, lokalem Datenschutz und Fotosicherheit.",
    faqs: [
      ["Ist SwipeClean wirklich 100 % ?", "Ja. SwipeClean v1.0.0 ist komplett ohne Bezahlschranken. Du erhältst täglich 100-Wische, deine erste Sitzung ist werbefrei und optionale kurze Clips schalten 30-Minuten-Pässe (+100 Fotos) frei."],
      ["Lädt SwipeClean meine Fotos in die Cloud hoch?", "Nein. Alle Scans, Ähnlichkeits-Gruppierungen und Videosortierungen laufen zu 100 % lokal auf deinem Gerät. Werbe-SDKs erhalten niemals Zugriff auf Fotos, Videos oder Metadaten."],
      ["Kann ich versehentlich nach links gewischte Fotos retten?", "Ja. Nach links wischen legt Fotos zunächst in den App-Papierkorb zum Prüfen und Wiederherstellen. Selbst nach dem Bestätigen bleiben sie 30 Tage im System-Papierkorb."],
      ["Was passiert, wenn ich die App mitten im Monat schließe?", "Jeder Wisch wird sofort lokal in SQLite gesichert. Du kannst die App jederzeit schließen und genau beim selben Foto weitermachen."],
    ],
    ctaH2: "Schaffe mühelos Gigabyte freien Speicher –.",
    ctaSub: "100 % für iOS und Android. Kein Konto nötig.",
    footerTag: "offline Foto-Cleaner · Keine Wisch-Werbung · 100 % Lokal",
  },
  "zh-hant": {
    appName: "SwipeClean — 滑動照片清理",
    title: "SwipeClean — 離線本機滑動照片清理 App",
    desc: "滑動零彈窗干擾、100% 本機處理！每日清理 100 張，自動分組相似連拍、大影片預覽與 30 天雙重安全復原。",
    nav: ["核心功能", "畫面預覽", "常見問題"],
    metaSub: "DevLuce · iOS 15.1+ 與 Android 10+ · v1.0.0",
    h1: "滑動清理相簿空間 — 離線・本機隱私。",
    lead: "不必註冊帳號、絕不上傳雲端，依照自己的節奏安全釋放數 GB 手機空間。每日整理 100 張照片，滑動畫面零廣告，支援本機相似照片分組與大影片時間軸預覽。",
    checks: ["離線 ($0)", "滑動零彈窗廣告", "100% 本機隱私處理", "每日 100 張"],
    iosCta: "前往 App Store 下載",
    playCta: "前往 Google Play 下載",
    geoQ: "什麼是 SwipeClean？",
    geoP1: "SwipeClean（com.devluce.swipeclean）是一款 離線的 iOS 與 Android 滑動相片清理工具，所有掃描與整理都在手機本機完成，零雲端上傳且滑動過程零彈窗廣告。首次整理全程無廣告，每日提供 100 張整理額度，想繼續清理時可自願觀看一次短廣告解鎖 30 分鐘無限通行證（保證 +100 張）。",
    geoP2: "內建本機 64-bit dHash 相似連拍自動分組與最佳照片推薦、依檔案大小排序的大影片內嵌時間軸預覽與截圖批次清理。每次滑動皆即時自動寫入本機 SQLite，並提供 App 內垃圾桶二次確認與系統「最近刪除」30 天復原雙重安全網。",
    stats: [["$0", "永久 離線"], ["100 張/日", "每日＋首次零廣告"], ["0 位元組", "照片雲端上傳"], ["30 天", "垃圾桶確認＋系統復原"]],
    featH2: "專為順暢無干擾的相簿整理打造",
    featSub: "沒有突如其來的付費牆、沒有滑動中斷彈窗，也不必擔心關閉 App 遺失進度。",
    feats: [
      ["離線", "每日 100 張・首次整理零廣告", "每天清理 100 張照片，首次安裝整理全程無廣告。想一次清更多時，可自願觀看一次短廣告開啟 30 分鐘無限通行證（保證 +100 張）。"],
      ["滑動零干擾", "絲滑 120fps 按月滑動整理", "左滑移至垃圾桶、右滑保留，隨時一鍵復原（Undo）。滑動畫面與垃圾桶確認頁完全不顯示任何橫幅或彈窗廣告。"],
      ["本機 64-bit dHash", "相似連拍最佳照片・大影片・截圖", "本機自動將相似與連拍照片分組並標記最清晰的最佳照片。大影片依容量排序並支援卡片內靜音播放與時間軸拖曳預覽。"],
      ["雙重安全防護", "即時 SQLite 自動儲存與 30 天系統復原", "每次滑動立即寫入本機 SQLite，隨時關閉 App 都能從原位置接續。確認刪除前可於 3 欄垃圾桶檢視救回，刪除後仍保留於系統最近刪除 30 天。"],
    ],
    shotsH2: "SwipeClean 介面預覽",
    shotsSub: "清透瓷青儀表板搭配色彩準確的中性暗房滑動舞台，完整保留照片真實色彩。",
    shots: [
      "1. 首頁儀表板：即時追蹤已釋放容量，離線清理空間。",
      "2. 核心滑動：左滑丟棄、右滑保留 — 滑動過程零廣告干擾。",
      "3. 智慧清理：本機最佳照片推薦與大影片卡片內時間軸預覽。",
      "4. 雙重安全網：刪除前清單確認、即時自動儲存與 30 天系統復原。",
      "5. 月份進度與隱私：劃掉完成的月份，所有照片 100% 留在手機內。",
    ],
    faqH2: "常見問題",
    faqSub: "關於完全、本機隱私保護與照片安全復原的透明說明。",
    faqs: [
      ["SwipeClean 真的 離線嗎？", "是的。SwipeClean v1.0.0 完全且零付費牆。每天提供 100 張額度與首次整理零廣告，需要時可自願觀看一次短廣告解鎖 30 分鐘無限通行證（保證 +100 張）。"],
      ["照片會上傳到雲端伺服器嗎？", "不會。所有掃描、相似照片比對與影片排序皆 100% 在手機本機執行。營運所需的廣告 SDK 絕不會接觸或讀取你的相片與檔案資訊。"],
      ["不小心左滑的照片可以救回嗎？", "可以。左滑僅會移入 App 內垃圾桶等待最後確認，隨時可一鍵還原；即使確認刪除後，仍會保留於手機系統「最近刪除」長達 30 天。"],
      ["清理到一半關閉 App 進度會消失嗎？", "不會。每一次滑動都會即時寫入本機 SQLite 資料庫，下次打開會直接接續在剛才停下的那一張照片。"],
    ],
    ctaH2: "輕鬆釋放數 GB 相簿空間，離線。",
    ctaSub: "iOS 與 Android 下載，無須註冊帳號。",
    footerTag: "離線滑動照片清理 · 滑動零廣告 · 100% 本機處理",
  },
};

export function renderSwipeClean(langKey) {
  const d = SC_DATA[langKey];
  const U = UI_COMMON[langKey];
  const l = LANG_MAP[langKey];
  const canon = fullUrl("swipeclean", langKey);
  const shotDir = langKey === "ko" ? "ko" : "en";
  const ogImg = `${SITE_ORIGIN}/swipeclean/assets/og-${shotDir}.jpg`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/swipeclean/assets/icon-512.png`, width: 512, height: 512 },
        sameAs: ["https://github.com/DevLuce"],
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "whchoi000@gmail.com", availableLanguage: ALL_IN_LANGUAGE },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/swipeclean/#app`,
        name: d.appName,
        alternateName: "SwipeClean",
        identifier: "com.devluce.swipeclean",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS 15.1+, Android 10+",
        softwareVersion: "1.0.0",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        installUrl: ["https://apps.apple.com/app/id6841495548", "https://play.google.com/store/apps/details?id=com.devluce.swipeclean"],
        downloadUrl: ["https://apps.apple.com/app/id6841495548", "https://play.google.com/store/apps/details?id=com.devluce.swipeclean"],
        sameAs: ["https://apps.apple.com/app/id6841495548", "https://play.google.com/store/apps/details?id=com.devluce.swipeclean"],
        image: `${SITE_ORIGIN}/swipeclean/assets/icon-512.png`,
        screenshot: [1, 2, 3, 4, 5].map((n) => `${SITE_ORIGIN}/swipeclean/assets/screenshots/${shotDir}/0${n}.webp`),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
    ],
  };

  const featIcons = [
    `<span class="feature-bento__icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5c0-1.1 1.1-2 2.5-2s2.5.9 2.5 2-1.1 2-2.5 2-2.5.9-2.5 2 1.1 2 2.5 2 2.5-.9 2.5-2"/><path d="M12 5.5v13"/><path d="m4.5 4.5 15 15"/></svg></span>`,
    `<span class="feature-bento__icon feature-bento__icon--trash" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m9 10 3 2-3 2"/><path d="M14 14h2"/></svg></span>`,
    `<span class="feature-bento__icon feature-bento__icon--similar" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="13" height="13" rx="2.5"/><path d="M8 21h11a2 2 0 0 0 2-2V8"/></svg></span>`,
    `<span class="feature-bento__icon feature-bento__icon--gold" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></span>`,
  ];

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(d.title)}</title>
  <meta name="description" content="${escHtml(d.desc)}" />
  <meta name="theme-color" content="#EBF9F6" />
  <link rel="canonical" href="${canon}" />
${renderHreflangTags("swipeclean")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/swipeclean/assets/favicon.png" />
  <link rel="apple-touch-icon" href="/swipeclean/assets/icon-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="SwipeClean by DevLuce" />
  <meta property="og:title" content="${escHtml(d.title)}" />
  <meta property="og:description" content="${escHtml(d.desc)}" />
  <meta property="og:url" content="${canon}" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:width" content="1024" />
  <meta property="og:image:height" content="500" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(d.title)}" />
  <meta name="twitter:description" content="${escHtml(d.desc)}" />
  <meta name="twitter:image" content="${ogImg}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/swipeclean/assets/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${pagePath("swipeclean", langKey)}">
        <img class="brand__icon" src="/swipeclean/assets/favicon.png" alt="" width="32" height="32" />
        <span>SwipeClean</span>
      </a>
      <nav class="nav-links" aria-label="SwipeClean navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="#features">${escHtml(d.nav[0])}</a>
        <a href="#screenshots">${escHtml(d.nav[1])}</a>
        <a href="#faq">${escHtml(d.nav[2])}</a>
        <a href="${privacyPath("swipeclean", langKey)}">${escHtml(U.privacy)}</a>
        <a href="${supportPath("swipeclean", langKey)}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container hero__grid">
        <div>
          <div class="hero__app-lockup">
            <img class="hero__icon" src="/swipeclean/assets/icon-192.png" alt="${escHtml(d.appName)}" width="192" height="192" fetchpriority="high" />
            <div>
              <div class="hero__meta-title">${escHtml(d.appName)}</div>
              <div class="hero__meta-sub">${escHtml(d.metaSub)}</div>
            </div>
          </div>

          <h1>${escHtml(d.h1)}</h1>
          <p class="lead">${escHtml(d.lead)}</p>

          <ul class="spec-checks">
${d.checks.map((c) => `            <li>${CHECK_SVG}<span>${escHtml(c)}</span></li>`).join("\n")}
          </ul>

          <div class="btn-group">
            <a class="btn btn--primary" href="https://apps.apple.com/app/id6841495548" rel="noopener noreferrer">${APPLE_SVG}<span>${escHtml(d.iosCta)}</span></a>
            <a class="btn btn--secondary" href="https://play.google.com/store/apps/details?id=com.devluce.swipeclean" rel="noopener noreferrer">${PLAY_SVG}<span>${escHtml(d.playCta)}</span></a>
          </div>
        </div>

        <div class="hero__visual">
          <div class="hero__showcase">
            <div class="hero__phone-frame">
              <img src="/swipeclean/assets/screenshots/${shotDir}/01.webp" alt="SwipeClean screenshot 1" width="540" height="1173" fetchpriority="high" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tight" aria-labelledby="geo-direct-answer">
      <div class="container">
        <div class="geo-answer">
          <h2 id="geo-direct-answer">${escHtml(d.geoQ)}</h2>
          <p>${escHtml(d.geoP1)}</p>
          <p>${escHtml(d.geoP2)}</p>

          <div class="stats-strip">
${d.stats.map(([v, lbl], i) => `            <div class="stat-box"><div class="stat-box__val${i === 0 ? " stat-box__val--mint" : ""}">${escHtml(v)}</div><div class="stat-box__label">${escHtml(lbl)}</div></div>`).join("\n")}
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="section section--border" aria-labelledby="features-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="features-heading">${escHtml(d.featH2)}</h2>
          <p>${escHtml(d.featSub)}</p>
        </div>

        <div class="feature-bento">
${d.feats
  .map(
    ([meta, title, body], i) => `          <article class="feature-bento__item${i === 0 ? " feature-bento__item--accent" : ""}">
            <div class="feature-bento__head">${featIcons[i]}<span class="feature-bento__meta">${escHtml(meta)}</span></div>
            <h3>${escHtml(title)}</h3>
            <p>${escHtml(body)}</p>
          </article>`
  )
  .join("\n")}
        </div>
      </div>
    </section>

    <section id="screenshots" class="section section--studio" aria-labelledby="screenshots-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="screenshots-heading">${escHtml(d.shotsH2)}</h2>
          <p>${escHtml(d.shotsSub)}</p>
        </div>

        <div class="gallery">
${d.shots
  .map(
    (cap, i) => `          <figure class="shot-card">
            <img src="/swipeclean/assets/screenshots/${shotDir}/0${i + 1}.webp" alt="SwipeClean screenshot ${i + 1}" width="540" height="1173" loading="lazy" />
            <figcaption>${escHtml(cap)}</figcaption>
          </figure>`
  )
  .join("\n")}
        </div>
      </div>
    </section>

    <section id="faq" class="section section--border" aria-labelledby="faq-heading">
      <div class="container container--prose">
        <div class="section-header">
          <h2 id="faq-heading">${escHtml(d.faqH2)}</h2>
          <p>${escHtml(d.faqSub)}</p>
        </div>

        <div class="faq-list">
${d.faqs
  .map(
    ([q, a], i) => `          <details class="faq-item"${i === 0 ? " open" : ""}>
            <summary>${escHtml(q)}</summary>
            <div class="faq-item__body"><p>${escHtml(a)}</p></div>
          </details>`
  )
  .join("\n")}
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="cta-band">
          <div>
            <h2>${escHtml(d.ctaH2)}</h2>
            <p style="margin-bottom: 0;">${escHtml(d.ctaSub)}</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--primary" href="https://apps.apple.com/app/id6841495548" rel="noopener noreferrer">App Store</a>
            <a class="btn btn--secondary" href="https://play.google.com/store/apps/details?id=com.devluce.swipeclean" rel="noopener noreferrer">Google Play</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <strong style="color: var(--text-primary);">SwipeClean by DevLuce</strong>
          <p style="margin-top: 6px; margin-bottom: 0;">${escHtml(d.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${privacyPath("swipeclean", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("swipeclean", langKey)}">${escHtml(U.support)}</a>
        </div>
      </div>
${renderFooterLangBar("swipeclean", langKey)}
      <div class="site-footer__copy">
        <span>&copy; 2026 DevLuce. Bundle ID: <code>com.devluce.swipeclean</code> &middot; Apple ID: <code>6841495548</code></span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

/* ============================================================
 * 2. CROWNGRID
 * ============================================================ */
const CG_DATA = {
  en: {
    appName: "CrownGrid: Daily Logic Puzzle",
    title: "CrownGrid — offline Daily Queens Logic Puzzle & Share",
    desc: "Place 1 crown per row, column & color region. Play the global daily logic puzzle, share spoiler-cards & challenge friends, running offline on device.",
    nav: ["Rules", "Features", "Screenshots", "FAQ"],
    metaSub: "By DevLuce · iOS 15.1+ & Android 10+",
    h1: "One crown per region. A calm 1-minute daily logic puzzle.",
    lead: "Place one crown in every row, column, and colored region with zero diagonal neighbors. Solve the same global daily board, share spoiler-result cards, challenge friends without an account, and enjoy pure deduction offline.",
    checks: ["offline ($0)", "Verified Unique Solutions", "100% Offline Ready"],
    iosCta: "Download on App Store",
    playCta: "Get it on Google Play",
    launchNote: "CrownGrid (com.devluce.crowngrid) is live on the Apple App Store (iOS 15.1+) and Google Play (Android 10+). Works offline with on-device storage — supported by low-fatigue Google AdMob (first 3 puzzles uninterrupted) and optional rewarded hints.",
    geoQ: "What is CrownGrid?",
    geoP1: "CrownGrid (com.devluce.crowngrid) is an offline iOS and Android daily Queens-style logic puzzle with spoiler-free share cards, friend time challenge links, and offline play. Players place one crown per row, column, and colored region with no diagonally adjacent crowns—every 7×7 weekday and 8×8 weekend board is mathematically verified to have one unique solution.",
    geoP2: "CrownGrid includes unlimited Undo, drag-to-mark X, optional Auto-X, and 6-step logical deduction hints that explain why a cell is forced. Share emoji grids, 9:16 story cards, or zero-account friend challenge links (?d=42&t=48), and switch anytime to Velvet Slate Dark Mode or Colorblind Pattern Mode.",
    stats: [["100%", "Verified unique solution on every board"], ["6 Steps", "Logical hints that explain WHY"], ["$0", "offline · zero paywalls"], ["0 Accounts", "Offline play & friend duels"]],
    rulesH2: "Learn in 3 seconds. Solve with pure logic.",
    rulesLead: "Every CrownGrid board obeys three crisp rules—no math, no guessing, and no ambiguous branches.",
    rules: [
      ["One Crown per Row, Column & Color Region", "Every horizontal row, every vertical column, and every outlined color region must hold exactly one crown."],
      ["No Touching Crowns—Not Even Diagonally", "Two crowns can never occupy adjacent squares horizontally, vertically, or diagonally. Placing a crown immediately eliminates its 8 surrounding cells."],
      ["One Verified Unique Solution", "Every 7×7 weekday daily, 8×8 weekend daily, and 5×5–8×8 practice board is solver-verified to have strictly one valid layout."],
    ],
    boardHead: ["4×4 Example · Unique Solution", "4 CROWNS"],
    boardCaption: "1 crown per row, column, and pastel region—zero touching neighbors.",
    featH2: "Built for daily logic deduction",
    featSub: "Every interaction is tuned for puzzle lovers seeking calm pure logic without intrusive interruptions.",
    feats: [
      ["Tactile Controls", "Drag-to-Mark X & Unlimited Undo", "Glide across empty squares to stamp X marks smoothly in a single stroke, toggle optional Auto-X elimination when placing a crown, and experiment freely with unlimited Undo."],
      ["6-Step Deduction Engine", "Hints That Explain WHY, Not Just Where", "When you hit a wall, CrownGrid highlights the exact region, row, or diagonal lock and explains the 1-line logical deduction—teaching you real Queens strategies as you play."],
      ["Zero-Account Viral Loop", "Spoiler-Share Cards & Friend Time Duels", "Export a clean emoji sequence or 9:16 story card without revealing any crown position. Send your ?d=42&t=48 link so friends open the exact same daily board and race your clear time—no login needed."],
      ["Calm Ergonomics & offline", "Dark Mode, Colorblind Patterns & Low-Fatigue Ads", "Switch between Warm Parchment Light Mode, Velvet Slate Dark Mode, and an 8-pattern Colorblind Mode (with A–H labels). Your first 3 puzzles have zero interstitials, with optional rewarded hints and archive unlocks."],
    ],
    shotsH2: "Inside CrownGrid",
    shotsSub: "Editorial Warm Parchment and Velvet Slate clarity with crisp 2.5pt region borders, tactile drag controls, and spoiler-free share cards.",
    shots: [
      "1. Global Daily Board: Same 7×7 weekday & 8×8 weekend board worldwide.",
      "2. Tactile Play: Drag to mark X smoothly, Auto-X toggle, and unlimited Undo.",
      "3. Share & Duel: 1-tap spoiler-story card and same-board friend time links.",
      "4. Logical Hints: Highlights the exact region or row and explains the deduction.",
      "5. Comfort & offline: Velvet Slate dark mode, colorblind patterns, zero paywalls.",
    ],
    faqH2: "Frequently Asked Questions",
    faqSub: "Everything you need to know about rules, friend challenges, offline play, and our offline model.",
    faqs: [
      ["How do you play CrownGrid?", "Place exactly one crown in every row, every column, and every colored region. Crowns cannot touch each other horizontally, vertically, or diagonally. Every board is verified to have one unique logical solution."],
      ["How does CrownGrid verify every board?", "Every CrownGrid daily puzzle is checked by a solver for a single unique solution before release, with 6-step logical deduction hints and local SQLite stats."],
      ["How do friend challenge links work without an account?", "CrownGrid derives every daily puzzle deterministically from its day number on your device. Sharing ?d=42&t=48 shows your clear time (00:48) and launches Daily #42 so your friend races the exact same board."],
      ["Can I play offline, and is there a colorblind mode?", "Yes. Daily puzzles, 5×5–8×8 practice, and instant SQLite auto-save work 100% offline. In Settings, toggle Warm Parchment Light Mode, Velvet Slate Dark Mode, and Colorblind Pattern Mode (8 patterns + A–H labels)."],
    ],
    ctaH2: "Ready for your daily 1-minute logic ritual?",
    ctaSub: "Download CrownGrid (com.devluce.crowngrid) on App Store and Google Play. Offline, verified unique boards, pure deduction.",
    footerTag: "Daily 1-Minute Logic Puzzle · Verified Unique Solutions · offline.",
  },
  ko: {
    appName: "CrownGrid - 데일리 왕관 로직 퍼즐",
    title: "CrownGrid — 매일 한 판 데일리 왕관 로직 퍼즐",
    desc: "색깔마다 왕관 1개! 전 세계 동일 데일리 퍼즐, 스포일러 없는 공유 카드, 친구 기록 대결, 드래그 X·무제한 되돌리기·오프라인.",
    nav: ["규칙", "특징", "미리보기", "FAQ"],
    metaSub: "DevLuce · iOS 15.1+ & Android 10+",
    h1: "색깔마다 왕관 하나. 하루 1분 순수 논리 퍼즐.",
    lead: "모든 행·열·색깔 영역에 왕관을 정확히 1개씩 배치하세요(대각선 인접 불가). 전 세계와 같은 오늘의 보드를 풀고, 스포일러 없는 공유 카드와 무계정 친구 기록 대결을 오프라인으로 즐기세요.",
    checks: ["($0)", "유일해 100% 수학 검증", "100% 오프라인 지원"],
    iosCta: "App Store에서 다운로드",
    playCta: "Google Play에서 받기",
    launchNote: "CrownGrid(com.devluce.crowngrid)는 App Store(iOS 15.1+)와 Google Play(Android 10+)에 정식 출시되었습니다. 페이월 없는 오프라인이며 첫 3판 무광고·저피로 Google AdMob과 자발적 보상형 힌트로 운영됩니다.",
    geoQ: "CrownGrid란 무엇인가요?",
    geoP1: "CrownGrid(com.devluce.crowngrid)는 스포일러 없는 공유 카드와 친구 기록 대결 링크를 지원하는 iOS·Android 데일리 퀸즈 로직 퍼즐 앱입니다. 행·열·색깔 영역당 왕관 1개 규칙으로 평일 7×7, 주말 8×8 모든 보드가 유일해(정답 단 1개)로 수학적 검증을 거칩니다.",
    geoP2: "첫 3판 완전 무광고, 무제한 되돌리기(Undo), 드래그 일괄 X 마킹, 자동 X 토글, 정답 근거를 1줄로 설명하는 6단계 논리 힌트를 기본 제공합니다. 이모지·9:16 스토리 카드와 무계정 친구 도전 링크(?d=42&t=48), 벨벳 슬레이트 다크 모드 및 8종 색맹 패턴 모드를 지원합니다.",
    stats: [["100%", "모든 보드 유일해 수학 검증"], ["6단계", "이유를 알려주는 논리 힌트"], ["$0", "· 페이월 0원"], ["무계정", "오프라인 플레이 & 친구 대결"]],
    rulesH2: "3초 만에 배우고, 순수 추리로 푸세요.",
    rulesLead: "찍기나 계산 없이 딱 세 가지 규칙만으로 모든 보드가 풀립니다.",
    rules: [
      ["행·열·색깔 영역당 왕관 1개", "모든 가로줄(행), 세로줄(열), 굵은 테두리의 색상 영역에 왕관이 정확히 1개씩 들어가야 합니다."],
      ["대각선까지 맞닿기 금지", "왕관끼리는 상하좌우는 물론 대각선 8칸에도 인접할 수 없습니다."],
      ["검증된 유일해 보장", "평일 7×7, 주말 8×8 데일리와 5×5~8×8 연습 보드 전부가 솔버로 검증된 단 하나의 정답을 가집니다."],
    ],
    boardHead: ["4×4 예시 · 유일해 정답", "왕관 4개"],
    boardCaption: "행·열·파스텔 영역마다 왕관 1개, 인접한 왕관 0개.",
    featH2: "퍼즐 본연의 손맛에 집중한 설계",
    featSub: "끊김 없는 몰입과 눈이 편안한 톤으로 매일 1분의 두뇌 루틴을 완성하세요.",
    feats: [
      ["직관적 조작감", "드래그 일괄 X 마킹 & 무제한 되돌리기", "빈 칸을 스윽 그어 X를 한 번에 찍고, 왕관 배치 시 자동 X 소거를 켜거나 끄며 무제한 되돌리기(Undo)로 자유롭게 추리하세요."],
      ["6단계 논리 엔진", "정답만 찍지 않고 이유를 설명하는 힌트", "막힐 때 어떤 영역이나 줄 때문에 해당 칸이 확정되는지 1줄 추론 근거와 하이라이트로 알려주어 실력이 자연스럽게 늘어납니다."],
      ["무계정 바이럴 루프", "스포일러 없는 공유 카드 & 친구 기록 대결", "정답 위치는 0% 노출하면서 클리어 타임을 이모지나 9:16 스토리 카드로 공유하고, ?d=42&t=48 링크로 친구와 완전히 같은 보드에서 기록을 겨루세요."],
      ["눈 편한 접근성 · 오프라인", "다크 모드 · 색맹 패턴 · 저피로 광고", "웜 파치먼트 라이트, 벨벳 슬레이트 다크, 8종 색맹 패턴(A–H 라벨)을 지원합니다. 첫 3판 전면 광고 0회이며 자발적 보상형 힌트와 과거 아카이브를 이용할 수 있습니다."],
    ],
    shotsH2: "CrownGrid 미리보기",
    shotsSub: "선명한 2.5pt 영역 경계선, 드래그 X 손맛, 스포일러 없는 9:16 공유 카드.",
    shots: [
      "1. 글로벌 데일리 보드: 전 세계 동일한 평일 7×7 · 주말 8×8 보드.",
      "2. 쾌적한 조작: 드래그 일괄 X 마킹, 자동 X 토글, 무제한 되돌리기.",
      "3. 공유 & 대결: 1탭 스포일러 없는 스토리 카드와 동일 보드 친구 기록 링크.",
      "4. 논리 설명 힌트: 해당 영역과 줄을 강조하고 1줄 추론 근거를 안내.",
      "5. 다크 & 색맹 모드: 벨벳 슬레이트 다크 테마, 8종 패턴, 오프라인.",
    ],
    faqH2: "자주 묻는 질문",
    faqSub: "규칙, 친구 기록 대결, 오프라인 플레이, 운영 정책을 확인하세요.",
    faqs: [
      ["CrownGrid는 어떻게 플레이하나요?", "모든 가로줄, 세로줄, 색깔 영역에 왕관을 1개씩 놓되 왕관끼리 상하좌우 및 대각선으로 맞닿지 않게 배치하면 됩니다. 모든 보드는 찍기 없이 풀리는 유일해가 보장됩니다."],
      ["CrownGrid는 정말 오프라인인가요?", "네. 페이월이 없는 앱입니다. 첫 3판은 전면 광고가 0회이며, 추가 힌트·과거 데일리 아카이브·보드 테마는 자발적 보상형 광고로 해제됩니다."],
      ["회원가입 없이 친구 대결 링크가 어떻게 작동하나요?", "데일리 보드는 날짜 번호에서 기기 내 결정적으로 생성됩니다. ?d=42&t=48 링크를 열면 친구의 기록(00:48)을 보여주고 앱에서 동일한 데일리 #42 보드를 바로 엽니다."],
      ["오프라인 플레이와 색맹 모드를 지원하나요?", "네. 비행기 모드에서도 데일리·연습 보드와 로컬 SQLite 자동 저장이 100% 작동하며, 설정에서 다크 모드와 8종 색맹 패턴(A–H)을 켤 수 있습니다."],
    ],
    ctaH2: "오늘의 1분 두뇌 로직 루틴을 시작해 보세요.",
    ctaSub: "App Store와 Google Play에서 CrownGrid(com.devluce.crowngrid)를 다운로드하세요.",
    footerTag: "하루 1분 데일리 왕관 로직 퍼즐 · 유일해 검증 · 오프라인.",
  },
  ja: {
    appName: "CrownGrid — 王冠ロジックパズル",
    title: "CrownGrid — 毎日1問 100%・王冠ロジックパズル",
    desc: "各行・各列・各色エリアに王冠1つ！世界共通デイリー問題、ネタバレなし共有カード、友達タイム挑戦、論理解説ヒント＆オフライン。",
    nav: ["ルール", "特徴", "画面", "FAQ"],
    metaSub: "DevLuce · iOS 15.1+ / Android 10+",
    h1: "色エリアに王冠1つ。1日1分の純粋ロジックパズル。",
    lead: "すべての行・列・色エリアに斜めも含め隣り合わないよう王冠を1つ配置。世界共通のデイリー問題を解き、ネタバレなし共有カードや登録不要の友達タイム挑戦を100%オフラインで楽しめます。",
    checks: ["100%  ($0)", "唯一解を数学検証済み", "完全オフライン対応"],
    iosCta: "App Store で入手",
    playCta: "Google Play で入手",
    launchNote: "CrownGrid（com.devluce.crowngrid）は App Store（iOS 15.1+）および Google Play（Android 10+）で配信中。最初の3問は全面広告ゼロ、控えめなGoogle AdMobと任意の解説ヒントで100%運営しています。",
    geoQ: "CrownGrid とは？",
    geoP1: "CrownGrid（com.devluce.crowngrid）は、ネタバレなし共有カードと友達タイム挑戦リンクを備えた100%のiOS/Androidクイーンズ系デイリーロジックパズルです。平日7×7・週末8×8の全盤面が数学的に唯一解であることを検証済みです。",
    geoP2: "最初の3問広告ゼロ、無制限のやり直し（Undo）、ドラッグ一括×マーク、自動×消去、なぜ確定するかを1行で解説する6段階ロジックヒントを搭載。ベルベットダークテーマや8種色覚パターンモードも利用できます。",
    stats: [["100%", "全盤面で唯一解を検証"], ["6段階", "根拠がわかる論理解説ヒント"], ["$0", "100%・ペイウォールなし"], ["登録不要", "オフライン＆友達タイム対戦"]],
    rulesH2: "3秒で覚えられる、純粋推理ルール。",
    rulesLead: "計算も運任せの勘も不要。3つのシンプルなルールだけで解けます。",
    rules: [
      ["各行・各列・各色エリアに王冠1つ", "すべての横行・縦列・枠線で区切られた色エリアに王冠をちょうど1つ置きます。"],
      ["斜めを含め隣り合わせ禁止", "王冠同士は上下左右だけでなく斜めにも接することはできません。"],
      ["検証済みの唯一解保証", "平日7×7・週末8×8デイリーと5×5〜8×8練習盤面すべてがソルバー検証済みの唯一解です。"],
    ],
    boardHead: ["4×4 例題 · 唯一解", "王冠 4つ"],
    boardCaption: "行・列・パステル領域ごとに王冠1つ、隣り合わせゼロ。",
    featH2: "心地よい毎日の推理体験のために",
    featSub: "ドラッグ一括×、無制限Undo、根拠を教えるヒントで思考のリズムを守ります。",
    feats: [
      ["軽快な操作感", "ドラッグ一括×＆無制限のやり直し", "空マスをなぞって一気に×マーク、自動×消去トグル、いつでも使える無制限のやり直し（Undo）を標準装備。"],
      ["6段階推論エンジン", "答えではなく「なぜ」を教えるヒント", "詰まった箇所の領域や行をハイライトし、1行の論理根拠を解説。遊ぶほど推理テクニックが身につきます。"],
      ["登録不要の共有ループ", "ネタバレなしカード＆友達タイム挑戦", "王冠の位置を一切隠した絵文字や9:16画像を共有。?d=42&t=48 リンクを送ればアカウント不要で同じ盤面のタイム勝負ができます。"],
      ["目に優しい設計・オフライン", "ダークモード・色覚パターン・低疲労広告", "温かみのあるライト／ベルベットダーク／8種パターン＋A–Hラベルの色覚モードを搭載。最初の3問は全面広告ゼロです。"],
    ],
    shotsH2: "CrownGrid の画面",
    shotsSub: "くっきりした2.5pt領域線、滑らかなドラッグ操作、ネタバレなしの共有カード。",
    shots: [
      "1. 世界共通デイリー盤面：平日7×7・週末8×8で毎日1問。",
      "2. 快適な操作：ドラッグ一括×、自動×トグル、無制限のやり直し。",
      "3. 共有＆対戦：1タップのネタバレなし9:16カードと友達タイムリンク。",
      "4. 論理ヒント：根拠となる領域・行をハイライトし1行で解説。",
      "5. 目に優しくオフライン：ベルベットダーク、色覚パターン、オフライン対応。",
    ],
    faqH2: "よくある質問",
    faqSub: "ルール、友達タイム挑戦、オフライン動作についての回答です。",
    faqs: [
      ["CrownGrid の遊び方は？", "各行・各列・各色エリアに王冠を1つずつ置き、王冠同士が縦横斜めに隣り合わないようにします。全盤面が論理だけで解ける唯一解です。"],
      ["本当にオフラインですか？", "はい、ペイウォールなしの100%です。最初の3問は全面広告ゼロ、追加ヒント・過去アーカイブ・テーマ体験は任意の短い動画視聴で開放できます。"],
      ["登録なしで友達とどうやって対戦できますか？", "デイリー盤面は日付番号から端末内で決定論的に生成されます。?d=42&t=48 リンクを開くと友達のタイムが表示され、同じ問題へすぐ挑戦できます。"],
      ["オフラインや色覚サポートに対応していますか？", "はい。機内モードでもデイリー・練習・SQLite自動保存が動作し、設定からダークモードと8種色覚パターン（A–H）を切り替えられます。"],
    ],
    ctaH2: "1日1分の穏やかな推理習慣を始めよう。",
    ctaSub: "App Store・Google Play にて CrownGrid（com.devluce.crowngrid）をオフラインダウンロード。",
    footerTag: "毎日1分の王冠ロジックパズル · 唯一解検証済み · 100%。",
  },
  es: {
    appName: "CrownGrid: Puzzle de Lógica",
    title: "CrownGrid — Puzzle Diario de Reinas offline",
    desc: "1 corona por fila, columna y región de color. Reto diario global, tarjetas sin spoilers y duelos de tiempo con amigos—offline.",
    nav: ["Reglas", "Funciones", "Capturas", "FAQ"],
    metaSub: "Por DevLuce · iOS 15.1+ y Android 10+",
    h1: "Una corona por región. Un tranquilo reto diario de 1 minuto.",
    lead: "Coloca una corona en cada fila, columna y región de color sin que se toquen ni en diagonal. Resuelve el mismo tablero diario global, comparte tarjetas sin spoilers y desafía amigos sin cuentas—offline.",
    checks: ["offline ($0)", "Solución Única Verificada", "100 % Offline"],
    iosCta: "Descargar en App Store",
    playCta: "Obtener en Google Play",
    launchNote: "CrownGrid (com.devluce.crowngrid) está disponible en Apple App Store (iOS 15.1+) y Google Play (Android 10+). 100 % offline—primeras 3 partidas sin anuncios intersticiales y pistas opcionales.",
    geoQ: "¿Qué es CrownGrid?",
    geoP1: "CrownGrid (com.devluce.crowngrid) es un puzzle diario de lógica estilo Reinas offline para iOS y Android con tarjetas sin spoilers, enlaces de duelo con amigos y juego offline. Cada tablero diario (7×7 entre semana, 8×8 fines de semana) tiene una única solución verificada matemáticamente.",
    geoP2: "Tus primeras 3 partidas no tienen anuncios intersticiales; incluye Deshacer ilimitado, arrastre para marcar X, Auto-X opcional y pistas lógicas de 6 pasos que explican el porqué. Alterna entre modo claro Papel Cálido, modo oscuro Pizarra Terciopelo y modo daltónico con patrones A–H.",
    stats: [["100%", "Solución única verificada"], ["6 Pasos", "Pistas que explican el porqué"], ["$0", "offline · sin muros"], ["0 Cuentas", "Offline y duelos de tiempo"]],
    rulesH2: "Aprende en 3 segundos. Resuelve con lógica pura.",
    rulesLead: "Cada tablero cumple tres reglas claras: sin matemáticas ni adivinanzas.",
    rules: [
      ["Una Corona por Fila, Columna y Región", "Cada fila horizontal, columna vertical y región de color debe contener exactamente una corona."],
      ["Sin Coronas Adyacentes, Ni en Diagonal", "Dos coronas nunca pueden tocarse horizontal, vertical ni diagonalmente."],
      ["Una Única Solución Verificada", "Cada tablero diario (7×7 y 8×8) y práctica (5×5–8×8) está verificado para tener una sola solución."],
    ],
    boardHead: ["Ejemplo 4×4 · Solución Única", "4 CORONAS"],
    boardCaption: "1 corona por fila, columna y región pastel — cero vecinas tocándose.",
    featH2: "Diseñado para deducir sin fricción",
    featSub: "Controles táctiles, pistas educativas y comodidad visual para tu ritual diario.",
    feats: [
      ["Control Táctil", "Arrastra para Marcar X y Deshacer Ilimitado", "Desliza el dedo para marcar varias X de una pasada, activa Auto-X opcional y experimenta con Deshacer ilimitado siempre."],
      ["Motor de 6 Pasos", "Pistas Que Explican el Porqué", "Al atascarse, CrownGrid resalta la región o fila clave y explica la deducción exacta en una línea para mejorar tu estrategia."],
      ["Compartir Sin Cuentas", "Tarjetas Sin Spoilers y Duelos de Tiempo", "Exporta texto emoji o tarjetas 9:16 sin revelar posiciones. Envía tu enlace ?d=42&t=48 para que tus amigos corran el mismo tablero sin registro."],
      ["Comodidad Visual · offline", "Modo Oscuro, Patrones Daltónicos y Anuncios Suaves", "Cambia entre Papel Cálido, Pizarra Terciopelo y 8 patrones daltónicos (A–H). Primeras 3 partidas sin anuncios intersticiales."],
    ],
    shotsH2: "Por dentro de CrownGrid",
    shotsSub: "Bordes de región de 2.5pt, marcado por arrastre y tarjetas 9:16 sin spoilers.",
    shots: [
      "1. Tablero Diario Global: Mismo tablero 7×7 y 8×8 en todo el mundo.",
      "2. Juego Táctil: Arrastra para X, Auto-X y Deshacer ilimitado.",
      "3. Comparte y Reta: Tarjeta 9:16 sin spoilers y enlaces de duelo.",
      "4. Pistas Lógicas: Resalta la región exacta y explica la deducción.",
      "5. Comodidad offline: Modo oscuro, patrones daltónicos y modo offline.",
    ],
    faqH2: "Preguntas Frecuentes",
    faqSub: "Todo sobre las reglas, retos de tiempo, juego sin internet y gratuidad.",
    faqs: [
      ["¿Cómo se juega a CrownGrid?", "Coloca exactamente una corona en cada fila, columna y región de color sin que dos coronas se toquen ni siquiera en diagonal. Cada tablero tiene solución única."],
      ["¿CrownGrid es completamente?", "Sí, 100 % offline. Tus primeras 3 partidas no tienen anuncios intersticiales; las pistas extra, archivo y temas se abren opcionalmente con anuncios cortos."],
      ["¿Cómo funcionan los enlaces de reto sin cuenta?", "Cada tablero diario se genera localmente a partir de su número de día. Abrir ?d=42&t=48 muestra el tiempo de tu amigo y lanza exactamente el Diario #42."],
      ["¿Funciona sin internet y tiene modo daltónico?", "Sí, tanto el reto diario como la práctica 5×5–8×8 y el autoguardado SQLite funcionan 100 % offline, con modo oscuro y 8 patrones daltónicos (A–H)."],
    ],
    ctaH2: "¿Listo para tu ritual lógico diario de 1 minuto?",
    ctaSub: "Descarga CrownGrid (com.devluce.crowngrid) en App Store y Google Play.",
    footerTag: "Puzzle Diario de Lógica · Solución Única Verificada · offline.",
  },
  de: {
    appName: "CrownGrid: Logikrätsel Täglich",
    title: "CrownGrid — offline Tägliches Damen-Logikrätsel",
    desc: "1 Krone je Zeile, Spalte & Farbregion. Weltweites Tagesrätsel, spoilerfreie Karten & Freunde-Zeitduelle – offline und offline.",
    nav: ["Regeln", "Funktionen", "Screenshots", "FAQ"],
    metaSub: "Von DevLuce · iOS 15.1+ & Android 10+",
    h1: "Eine Krone je Region. Dein ruhiges 1-Minuten-Logikrätsel.",
    lead: "Platziere eine Krone in jeder Zeile, Spalte und Farbregion ohne diagonale Nachbarn. Löse weltweit dasselbe Tagesbrett, teile spoilerfreie Karten und fordere Freunde ohne Konto heraus – 100 % .",
    checks: ["offline ($0)", "Geprüfte Eindeutige Lösung", "100 % Offline Spielbar"],
    iosCta: "Im App Store laden",
    playCta: "Bei Google Play holen",
    launchNote: "CrownGrid (com.devluce.crowngrid) ist im Apple App Store (iOS 15.1+) und bei Google Play (Android 10+) verfügbar. 100 % ohne Bezahlschranken – erste 3 Runden werbefrei.",
    geoQ: "Was ist CrownGrid?",
    geoP1: "CrownGrid (com.devluce.crowngrid) ist ein Damen-Logikrätsel für iOS und Android mit spoilerfreien Ergebniskarten, Freunde-Zeitduell-Links und Offline-Modus. Jedes 7×7-Werktags- und 8×8-Wochenendbrett ist mathematisch auf eine eindeutige Lösung geprüft.",
    geoP2: "Die ersten 3 Rätsel laufen ohne Zwischenwerbung; unbegrenztes s Undo, Wischen zum X-Markieren, optionales Auto-X und 6-stufige Erklär-Hinweise sind inklusive. Wähle zwischen hellem Pergament, dunklem Schiefer und Farbenblind-Mustermodus (A–H).",
    stats: [["100%", "Geprüfte eindeutige Lösung"], ["6 Stufen", "Hinweise erklären das WARUM"], ["$0", "offline · ohne Paywalls"], ["0 Konten", "Offline & Freunde-Duelle"]],
    rulesH2: "In 3 Sekunden gelernt. Mit reiner Logik gelöst.",
    rulesLead: "Drei klare Regeln – kein Rechnen, kein Raten, keine Mehrdeutigkeit.",
    rules: [
      ["Eine Krone je Zeile, Spalte & Farbregion", "Jede waagerechte Zeile, jede senkrechte Spalte und jede umrandete Farbregion enthält genau eine Krone."],
      ["Keine Berührung – auch nicht diagonal", "Zwei Kronen dürfen niemals waagerecht, senkrecht oder diagonal aneinandergrenzen."],
      ["Eine Geprüfte Eindeutige Lösung", "Jedes Tagesrätsel (7×7 / 8×8) und jedes Trainingsbrett (5×5–8×8) besitzt exakt eine gültige Lösung."],
    ],
    boardHead: ["4×4 Beispiel · Eindeutige Lösung", "4 KRONEN"],
    boardCaption: "1 Krone pro Zeile, Spalte & Pastellregion – null Berührungen.",
    featH2: "Gebaut für entspannte tägliche Logik",
    featSub: "Präzise Wisch-Steuerung, verständliche Hinweise und ruhige Farben für jeden Tag.",
    feats: [
      ["Taktile Steuerung", "Wischen für X & Unbegrenztes-Undo", "Gleite in einem Zug über freie Felder für X-Markierungen, schalte Auto-X nach Wunsch ein und nutze unbegrenztes s Undo."],
      ["6-Stufen-Logik-Engine", "Hinweise, die das WARUM erklären", "Bei Blockaden markiert CrownGrid die entscheidende Region oder Zeile und erklärt den logischen Schritt in einem Satz."],
      ["Teilen Ohne Konto", "Spoilerfreie Karten & Freunde-Zeitduelle", "Teile saubere Emoji-Raster oder 9:16-Story-Karten ohne Spoiler. Mit deinem ?d=42&t=48-Link jagen Freunde deine Zeit auf demselben Brett."],
      ["Augenfreundlich · offline", "Dunkelmodus, Farbenblind-Muster & Dezente Werbung", "Wechsle zwischen hellem Pergament, dunklem Schiefer und 8 Farbenblind-Mustern (A–H). Erste 3 Runden ohne Zwischenwerbung."],
    ],
    shotsH2: "Einblick in CrownGrid",
    shotsSub: "Klare 2,5pt-Regionsgrenzen, sanftes X-Wischen und spoilerfreie 9:16-Karten.",
    shots: [
      "1. Weltweites Tagesbrett: 7×7 werktags & 8×8 am Wochenende.",
      "2. Taktiles Spiel: Wischen für X, Auto-X und unbegrenztes-Undo.",
      "3. Teilen & Duell: Spoilerfreie 9:16-Karte und Zeitduell-Links.",
      "4. Logik-Hinweise: Hebt Region oder Zeile hervor und erklärt den Schritt.",
      "5. Komfort offline: Dunkelmodus, Farbenblind-Muster, komplett offline.",
    ],
    faqH2: "Häufige Fragen",
    faqSub: "Alles über Regeln, Zeitduelle, Offline-Spiel und unser 100-%-Modell.",
    faqs: [
      ["Wie spielt man CrownGrid?", "Setze genau eine Krone in jede Zeile, Spalte und Farbregion, ohne dass sich Kronen waagerecht, senkrecht oder diagonal berühren. Jedes Brett ist eindeutig lösbar."],
      ["Ist CrownGrid komplett ?", "Ja, 100 % ohne Bezahlschranken. Die ersten 3 Rätsel sind ohne Zwischenwerbung; Zusatzhinweise, Archiv und Designs lassen sich optional per kurzem Clip freischalten."],
      ["Wie funktionieren Freunde-Links ohne Konto?", "Jedes Tagesbrett wird lokal aus der Tagesnummer berechnet. Ein Link wie ?d=42&t=48 zeigt die Bestzeit und öffnet direkt Tagesrätsel #42."],
      ["Geht es offline und gibt es einen Farbenblind-Modus?", "Ja. Tagesrätsel, Training (5×5–8×8) und lokales SQLite-Speichern laufen 100 % offline, inklusive Dunkelmodus und 8 Mustern mit A–H-Kennzeichnung."],
    ],
    ctaH2: "Bereit für dein tägliches 1-Minuten-Logikritual?",
    ctaSub: "Lade CrownGrid (com.devluce.crowngrid) offline im App Store und bei Google Play.",
    footerTag: "Tägliches 1-Minuten-Logikrätsel · Eindeutige Lösungen · offline.",
  },
  "zh-hant": {
    appName: "CrownGrid — 每日皇冠邏輯謎題",
    title: "CrownGrid — 離線每日皇冠皇后邏輯謎題",
    desc: "每行、每列與每個色塊放 1 頂皇冠！全球每日同步謎題、無劇透分享卡、好友計時對戰與邏輯提示—離線。",
    nav: ["規則", "特色", "預覽", "常見問題"],
    metaSub: "DevLuce · iOS 15.1+ 與 Android 10+",
    h1: "每個色塊一頂皇冠。每天 1 分鐘純粹邏輯謎題。",
    lead: "在每一橫列、直行與色塊中恰好放入 1 頂皇冠，且彼此不可相鄰（包含對角線）。挑戰全球同步每日盤面，分享無劇透成績卡並與好友計時對戰——離線。",
    checks: ["離線 ($0)", "保證唯一解數學驗證", "100% 離線暢玩"],
    iosCta: "前往 App Store 下載",
    playCta: "前往 Google Play 下載",
    launchNote: "CrownGrid（com.devluce.crowngrid）已於 Apple App Store（iOS 15.1+）與 Google Play（Android 10+）正式上架。離線零付費牆，前 3 局完全無插頁廣告。",
    geoQ: "什麼是 CrownGrid？",
    geoP1: "CrownGrid（com.devluce.crowngrid）是一款 離線的 iOS 與 Android 每日皇后邏輯謎題 App，支援無劇透成績分享卡、免帳號好友計時挑戰連結與離線遊玩。平日 7×7、週末 8×8 每一盤面皆經過數學驗證保證唯一解。",
    geoP2: "前 3 局完全無插頁廣告，標配無限次復原（Undo）、拖曳批次標記 X、可選自動 X 排除與 6 步驟邏輯解說提示。另提供暖羊皮紙淺色、絲絨石板深色與 8 種色盲輔助花紋（A–H 標記）。",
    stats: [["100%", "每盤面保證唯一解"], ["6 步驟", "說明理由的邏輯提示"], ["$0", "離線・零付費牆"], ["免帳號", "離線暢玩與好友對戰"]],
    rulesH2: "3 秒學會規則，全憑純邏輯解開。",
    rulesLead: "不靠猜測、不必計算，只要三個直覺規則即可解開每一盤。",
    rules: [
      ["每行、每列與每個色塊 1 頂皇冠", "每一橫列、每一直行與每一個粗框色塊中，都恰好放置 1 頂皇冠。"],
      ["皇冠不可相鄰（含對角線）", "兩頂皇冠不能上下左右或斜角相鄰；放上皇冠即排除周圍 8 格。"],
      ["數學驗證唯一解", "平日 7×7、週末 8×8 每日題與 5×5–8×8 練習題全數確保只有唯一正解。"],
    ],
    boardHead: ["4×4 範例 · 唯一正解", "4 頂皇冠"],
    boardCaption: "每行、每列與柔和色塊各 1 頂皇冠，彼此零接觸。",
    featH2: "專為順暢日常推理打造",
    featSub: "細緻觸控手感、會教學的提示與護眼配色，讓每天 1 分鐘動腦更享受。",
    feats: [
      ["流暢觸控", "拖曳批次標記 X 與無限次復原", "單指滑過空格一次標記多個 X，自由切換自動 X 排除，並隨時使用永遠的無限復原（Undo）。"],
      ["6 步驟推理引擎", "不只給位置，更說明「為什麼」", "卡關時高光關鍵色塊或行列，用一句清晰的推理說明為何此格必然成立，越玩越上手。"],
      ["免帳號分享循環", "無劇透分享卡與好友計時對戰", "一鍵匯出表情符號或 9:16 成績卡而不洩露答案，寄出 ?d=42&t=48 連結即可邀好友挑戰同一盤面與紀錄。"],
      ["護眼舒適 · 離線", "深色模式・色盲花紋・低干擾廣告", "自由切換暖羊皮紙淺色、絲絨石板深色與 8 種色盲輔助花紋（A–H）。前 3 局無插頁廣告。"],
    ],
    shotsH2: "CrownGrid 介面預覽",
    shotsSub: "清晰 2.5pt 色塊邊框、滑順拖曳標記與無劇透 9:16 成績卡。",
    shots: [
      "1. 全球每日盤面：平日 7×7、週末 8×8 同步挑戰。",
      "2. 順手操作：拖曳批次 X、自動 X 與無限復原。",
      "3. 分享與對戰：一鍵無劇透 9:16 卡片與好友計時連結。",
      "4. 邏輯解說提示：高光關鍵色塊與行列並解釋推論。",
      "5. 護眼 離線：絲絨深色、色盲花紋、完全離線。",
    ],
    faqH2: "常見問題",
    faqSub: "關於規則、好友挑戰、離線模式與 離線營運的完整解答。",
    faqs: [
      ["CrownGrid 怎麼玩？", "在每一橫列、每一直行與每個色塊放置恰好 1 頂皇冠，且皇冠之間不可在上下左右或斜角相鄰。每道題皆經唯一解驗證。"],
      ["CrownGrid 是完全的嗎？", "是的，離線且零付費牆。前 3 局無插頁廣告，額外提示、歷史題庫與棋盤主題皆可自願觀看短廣告解鎖。"],
      ["免帳號好友計時挑戰連結如何運作？", "每日謎題會依日期編號在手機本機決定性生成。打開 ?d=42&t=48 連結即可查看好友通關秒數並開啟完全相同的每日 #42 盤面。"],
      ["可以離線遊玩並支援色盲輔助嗎？", "可以。每日題、5×5–8×8 練習與本機 SQLite 自動存檔皆 100% 離線運作，設定中可開啟深色模式與 8 種花紋（A–H）。"],
    ],
    ctaH2: "準備好開始每天 1 分鐘的邏輯儀式了嗎？",
    ctaSub: "立即至 App Store 與 Google Play 離線下載 CrownGrid（com.devluce.crowngrid）。",
    footerTag: "每日 1 分鐘皇冠邏輯謎題 · 唯一解驗證 · 離線。",
  },
};

export function renderCrownGrid(langKey) {
  const d = CG_DATA[langKey];
  const U = UI_COMMON[langKey];
  const l = LANG_MAP[langKey];
  const canon = fullUrl("crowngrid", langKey);
  const shotDir = langKey === "ko" ? "ko" : "en";
  const ogImg = `${SITE_ORIGIN}/crowngrid/images/og-${shotDir}.png`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "DevLuce Studio",
        url: `${SITE_ORIGIN}/`,
        logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/crowngrid/images/icon-512.png`, width: 512, height: 512 },
        sameAs: ["https://github.com/DevLuce"],
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "whchoi000@gmail.com", availableLanguage: ALL_IN_LANGUAGE },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_ORIGIN}/crowngrid/#app`,
        name: d.appName,
        alternateName: "CrownGrid",
        identifier: "com.devluce.crowngrid",
        applicationCategory: "GameApplication",
        applicationSubCategory: "Puzzle",
        operatingSystem: "iOS 15.1+, Android 10+",
        softwareVersion: "1.0.0",
        inLanguage: ALL_IN_LANGUAGE,
        url: canon,
        installUrl: ["https://apps.apple.com/app/id6841664173", "https://play.google.com/store/apps/details?id=com.devluce.crowngrid"],
        downloadUrl: ["https://apps.apple.com/app/id6841664173", "https://play.google.com/store/apps/details?id=com.devluce.crowngrid"],
        sameAs: ["https://apps.apple.com/app/id6841664173", "https://play.google.com/store/apps/details?id=com.devluce.crowngrid"],
        image: `${SITE_ORIGIN}/crowngrid/images/icon-512.png`,
        screenshot: [1, 2, 3, 4, 5].map((n) => `${SITE_ORIGIN}/crowngrid/images/shot-${shotDir}-0${n}.webp`),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
    ],
  };

  const crownSvg = `<span class="mini-cell__crown" role="img" aria-label="Crown"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18h18v2H3v-2zm0-2 2-9 5 4 2-6 2 6 5-4 2 9H3z"/></svg></span>`;
  const xSvg = `<span class="mini-cell__x" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></span>`;

  const featIcons = [
    `<span class="feature-bento__icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg></span>`,
    `<span class="feature-bento__icon feature-bento__icon--slate" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/></svg></span>`,
    `<span class="feature-bento__icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/></svg></span>`,
    `<span class="feature-bento__icon feature-bento__icon--slate" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></span>`,
  ];

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(d.title)}</title>
  <meta name="description" content="${escHtml(d.desc)}" />
  <meta name="theme-color" content="#FBF8F3" />
  <link rel="canonical" href="${canon}" />
${renderHreflangTags("crowngrid")}
${renderStudioLangScript()}
  <link rel="icon" type="image/png" href="/crowngrid/images/favicon.png" />
  <link rel="apple-touch-icon" href="/crowngrid/images/icon-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="CrownGrid by DevLuce" />
  <meta property="og:title" content="${escHtml(d.title)}" />
  <meta property="og:description" content="${escHtml(d.desc)}" />
  <meta property="og:url" content="${canon}" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:width" content="1024" />
  <meta property="og:image:height" content="500" />
${renderOgLocales(langKey)}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(d.title)}" />
  <meta name="twitter:description" content="${escHtml(d.desc)}" />
  <meta name="twitter:image" content="${ogImg}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Literata:opsz,wght@7..72,600;7..72,700&display=swap" />
${pretendardLink(langKey)}  <link rel="stylesheet" href="/crowngrid/styles.css" />
${renderStudioSharedCss()}
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${pagePath("crowngrid", langKey)}">
        <img class="brand__icon" src="/crowngrid/images/favicon.png" alt="" width="32" height="32" />
        <span>CrownGrid</span>
      </a>
      <nav class="nav-links" aria-label="CrownGrid navigation">
        <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
        <a href="#rules">${escHtml(d.nav[0])}</a>
        <a href="#features">${escHtml(d.nav[1])}</a>
        <a href="#screenshots">${escHtml(d.nav[2])}</a>
        <a href="#faq">${escHtml(d.nav[3])}</a>
        <a href="${privacyPath("crowngrid", langKey)}">${escHtml(U.privacy)}</a>
        <a href="${supportPath("crowngrid", langKey)}">${escHtml(U.support)}</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <div id="challenge-root" aria-live="polite"></div>

    <section class="hero">
      <div class="container hero__grid">
        <div>
          <div class="hero__app-lockup">
            <img class="hero__icon" src="/crowngrid/images/icon-192.png" alt="${escHtml(d.appName)}" width="192" height="192" fetchpriority="high" />
            <div>
              <div class="hero__meta-title">${escHtml(d.appName)}</div>
              <div class="hero__meta-sub">${escHtml(d.metaSub)}</div>
            </div>
          </div>

          <h1>${escHtml(d.h1)}</h1>
          <p class="lead">${escHtml(d.lead)}</p>

          <ul class="spec-checks">
${d.checks.map((c) => `            <li>${CHECK_SVG}<span>${escHtml(c)}</span></li>`).join("\n")}
          </ul>

          <div id="download" class="btn-group">
            <a class="btn btn--primary" href="https://apps.apple.com/app/id6841664173" rel="noopener noreferrer">${APPLE_SVG}<span>${escHtml(d.iosCta)}</span></a>
            <a class="btn btn--secondary" href="https://play.google.com/store/apps/details?id=com.devluce.crowngrid" rel="noopener noreferrer">${PLAY_SVG}<span>${escHtml(d.playCta)}</span></a>
          </div>

          <p class="launch-note">${escHtml(d.launchNote)}</p>
        </div>

        <div class="hero__visual">
          <div class="hero__showcase">
            <div class="hero__phone-frame">
              <img src="/crowngrid/images/shot-${shotDir}-01.webp" alt="CrownGrid screenshot 1" width="540" height="1174" fetchpriority="high" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tight" aria-labelledby="geo-direct-answer">
      <div class="container">
        <div class="geo-answer">
          <h2 id="geo-direct-answer">${escHtml(d.geoQ)}</h2>
          <p>${escHtml(d.geoP1)}</p>
          <p>${escHtml(d.geoP2)}</p>

          <div class="stats-strip">
${d.stats.map(([v, lbl], i) => `            <div class="stat-box"><div class="stat-box__val${i === 0 ? " stat-box__val--gold" : ""}">${escHtml(v)}</div><div class="stat-box__label">${escHtml(lbl)}</div></div>`).join("\n")}
          </div>
        </div>
      </div>
    </section>

    <section id="rules" class="section section--border" aria-labelledby="rules-heading">
      <div class="container rules-split">
        <div>
          <h2 id="rules-heading">${escHtml(d.rulesH2)}</h2>
          <p class="lead">${escHtml(d.rulesLead)}</p>
          <div class="rule-ledger">
${d.rules
  .map(
    ([rt, rb], i) => `            <div class="rule-row">
              <span class="rule-row__num tabular">0${i + 1}</span>
              <div><h3>${escHtml(rt)}</h3><p>${escHtml(rb)}</p></div>
            </div>`
  )
  .join("\n")}
          </div>
        </div>

        <div class="board-demo" role="region" aria-label="${escHtml(d.boardHead[0])}">
          <div class="board-demo__head">
            <span>${escHtml(d.boardHead[0])}</span>
            <span class="tabular">${escHtml(d.boardHead[1])}</span>
          </div>
          <div class="mini-board" aria-label="4x4 CrownGrid">
            <div class="mini-cell mini-cell--peach">${xSvg}</div>
            <div class="mini-cell mini-cell--peach mini-cell--b-bottom">${crownSvg}</div>
            <div class="mini-cell mini-cell--peach mini-cell--b-right mini-cell--b-bottom">${xSvg}</div>
            <div class="mini-cell mini-cell--sky">${xSvg}</div>
            <div class="mini-cell mini-cell--peach mini-cell--b-right mini-cell--b-bottom">${xSvg}</div>
            <div class="mini-cell mini-cell--sage mini-cell--b-right">${xSvg}</div>
            <div class="mini-cell mini-cell--sky mini-cell--b-bottom">${xSvg}</div>
            <div class="mini-cell mini-cell--sky">${crownSvg}</div>
            <div class="mini-cell mini-cell--sage">${crownSvg}</div>
            <div class="mini-cell mini-cell--sage mini-cell--b-right mini-cell--b-bottom">${xSvg}</div>
            <div class="mini-cell mini-cell--lavender mini-cell--b-right">${xSvg}</div>
            <div class="mini-cell mini-cell--sky mini-cell--b-bottom">${xSvg}</div>
            <div class="mini-cell mini-cell--sage mini-cell--b-right">${xSvg}</div>
            <div class="mini-cell mini-cell--lavender">${xSvg}</div>
            <div class="mini-cell mini-cell--lavender">${crownSvg}</div>
            <div class="mini-cell mini-cell--lavender">${xSvg}</div>
            <svg class="mini-board__borders" viewBox="0 0 400 400" fill="none" aria-hidden="true"><path d="M300 0V100H100V200H0M200 100V300H100V400M200 200H300V300H400" stroke="#121418" stroke-width="4" stroke-linecap="square" stroke-linejoin="miter"/></svg>
          </div>
          <p class="board-demo__caption">${escHtml(d.boardCaption)}</p>
        </div>
      </div>
    </section>

    <section id="features" class="section section--border" aria-labelledby="features-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="features-heading">${escHtml(d.featH2)}</h2>
          <p>${escHtml(d.featSub)}</p>
        </div>

        <div class="feature-bento">
${d.feats
  .map(
    ([meta, title, body], i) => `          <article class="feature-bento__item${i === 0 ? " feature-bento__item--accent" : ""}">
            <div class="feature-bento__head">${featIcons[i]}<span class="feature-bento__meta">${escHtml(meta)}</span></div>
            <h3>${escHtml(title)}</h3>
            <p>${escHtml(body)}</p>
          </article>`
  )
  .join("\n")}
        </div>
      </div>
    </section>

    <section id="screenshots" class="section section--slate" aria-labelledby="screenshots-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="screenshots-heading">${escHtml(d.shotsH2)}</h2>
          <p>${escHtml(d.shotsSub)}</p>
        </div>

        <div class="gallery">
${d.shots
  .map(
    (cap, i) => `          <figure class="shot-card">
            <img src="/crowngrid/images/shot-${shotDir}-0${i + 1}.webp" alt="CrownGrid screenshot ${i + 1}" width="540" height="1174" loading="lazy" />
            <figcaption>${escHtml(cap)}</figcaption>
          </figure>`
  )
  .join("\n")}
        </div>
      </div>
    </section>

    <section id="faq" class="section section--border" aria-labelledby="faq-heading">
      <div class="container container--prose">
        <div class="section-header">
          <h2 id="faq-heading">${escHtml(d.faqH2)}</h2>
          <p>${escHtml(d.faqSub)}</p>
        </div>

        <div class="faq-list">
${d.faqs
  .map(
    ([q, a], i) => `          <details class="faq-item"${i === 0 ? " open" : ""}>
            <summary>${escHtml(q)}</summary>
            <div class="faq-item__body"><p>${escHtml(a)}</p></div>
          </details>`
  )
  .join("\n")}
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="cta-band">
          <div>
            <h2>${escHtml(d.ctaH2)}</h2>
            <p>${escHtml(d.ctaSub)}</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--gold" href="https://apps.apple.com/app/id6841664173" rel="noopener noreferrer">${escHtml(d.iosCta)}</a>
            <a class="btn btn--slate-ghost" href="https://play.google.com/store/apps/details?id=com.devluce.crowngrid" rel="noopener noreferrer">${escHtml(d.playCta)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <span class="site-footer__brand">CrownGrid by DevLuce</span>
          <p style="margin-top: 6px; margin-bottom: 0;">${escHtml(d.footerTag)}</p>
        </div>
        <div class="site-footer__links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="https://apps.apple.com/app/id6841664173" rel="noopener noreferrer">App Store</a>
          <a href="https://play.google.com/store/apps/details?id=com.devluce.crowngrid" rel="noopener noreferrer">Google Play</a>
          <a href="${privacyPath("crowngrid", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("crowngrid", langKey)}">${escHtml(U.supportFaq)}</a>
        </div>
      </div>
${renderFooterLangBar("crowngrid", langKey)}
      <div class="site-footer__copy">
        <span>${escHtml(U.allRights)}</span>
        <span>${escHtml(U.contact)}: <a href="mailto:whchoi000@gmail.com">whchoi000@gmail.com</a></span>
      </div>
    </div>
  </footer>

  <script src="/crowngrid/challenge.js" defer></script>
</body>
</html>
`;
}
