import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_ORIGIN,
  LANGS,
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
  renderBrandMarkSvg,
  renderStudioFaviconLinks,
  renderStudioLangScript,
  renderStudioSharedCss,
} from "./common.mjs";

/* ============================================================
 * 27. STANCH (App #30 — iPhone Gambling Site & App Blocker)
 * Standalone 6-language × 3-page (18 pages total) static renderer:
 *   - Main: /stanch/{,ko/,ja/,es/,de/,zh-hant/}
 *   - Privacy: /stanch/{,ko/,ja/,es/,de/,zh-hant/}privacy/
 *   - Support: /stanch/{,ko/,ja/,es/,de/,zh-hant/}support/
 * Source of truth: scripts/i18n/stanch-data.json (exact copy of 3b-mkt-web.json)
 * Compliance: Zero analytics scripts, zero external CDN fonts, zero FAQPage,
 *   zero aggregateRating, zero /vs/, zero medical/1.4.1 claims, zero Android badges,
 *   zero free/promo copy, 0-byte browser-local 30-second loss calculator.
 * ============================================================ */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STANCH_DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "stanch-data.json"), "utf8"));

const SUPPORT_EMAIL = "whchoi000@gmail.com";
const APPLE_ID = "6850015667";
const APP_STORE_URL = STANCH_DATA.appStore;
const EFFECTIVE_DATE = "2026-12-21";

const APPLE_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z"/></svg>`;

const SCREEN_MANIFEST = JSON.parse(fs.readFileSync(path.join(__dirname, "screen-manifest.json"), "utf8"));
const SHOTS = SCREEN_MANIFEST.stanch.screens;

const HELPLINE_DIRECTORY = [
  {
    region: { en: "United States", ko: "미국", ja: "アメリカ", es: "Estados Unidos", de: "USA", "zh-hant": "美國" },
    org: "National Problem Gambling Helpline (NCPG)",
    telLabel: "1-800-MY-RESET (1-800-697-3738)",
    telHref: "tel:+18006973738",
    webLabel: "ncpgambling.org/chat",
    webHref: "https://www.ncpgambling.org/chat",
    hours: "24/7",
  },
  {
    region: { en: "South Korea", ko: "대한민국", ja: "韓国", es: "Corea del Sur", de: "Südkorea", "zh-hant": "韓國" },
    org: "한국도박문제예방치유원 (KCGP)",
    telLabel: "1336",
    telHref: "tel:1336",
    webLabel: "kcgp.or.kr",
    webHref: "https://www.kcgp.or.kr",
    hours: "09:00–22:00",
  },
  {
    region: { en: "Japan", ko: "일본", ja: "日本", es: "Japón", de: "Japan", "zh-hant": "日本" },
    org: "ギャンブル依存症予防回復支援センター",
    telLabel: "0120-683-705",
    telHref: "tel:0120683705",
    webLabel: "gaprsc.or.jp",
    webHref: "https://www.gaprsc.or.jp",
    hours: "24/7",
  },
  {
    region: { en: "Germany", ko: "독일", ja: "ドイツ", es: "Alemania", de: "Deutschland", "zh-hant": "德國" },
    org: "Check dein Spiel (BIÖG)",
    telLabel: "0800 1 37 27 00",
    telHref: "tel:08001372700",
    webLabel: "check-dein-spiel.de",
    webHref: "https://www.check-dein-spiel.de",
    hours: "Mo–Do 10–22, Fr–So 10–18",
  },
  {
    region: { en: "Spain", ko: "스페인", ja: "スペイン", es: "España", de: "Spanien", "zh-hant": "西班牙" },
    org: "FEJAR",
    telLabel: "900 200 225",
    telHref: "tel:900200225",
    webLabel: "fejar.org",
    webHref: "https://fejar.org",
    hours: "ES",
  },
  {
    region: { en: "Taiwan", ko: "대만", ja: "台湾", es: "Taiwán", de: "Taiwan", "zh-hant": "台灣" },
    org: "衛生福利部 1925 安心專線",
    telLabel: "1925",
    telHref: "tel:1925",
    webLabel: "dep.mohw.gov.tw",
    webHref: "https://dep.mohw.gov.tw",
    hours: "24/7",
  },
];

const CHROME = {
  en: {
    statusPill: "IPHONE SCREEN TIME · ON-DEVICE · NO VPN",
    platformLine: "iPhone · iOS 17.0 or later",
    navGuide: "6-Step Guide",
    navCalc: "Calculator",
    navHelpline: "Helpline",
    navSupport: "Support",
    jumpGuide: "Read 6-step guide",
    jumpCalc: "Estimate yearly cost",
    jumpHelp: "Talk to someone now",
    calcBadgeLocal: "0 BYTES SENT OR SAVED",
    calcBadgeOffline: "RUNS IN BROWSER · 15 CURRENCIES",
    calcCurrencyLabel: "Currency",
    defaultCurrency: "USD",
    locale: "en-US",
    altGroceries: "Groceries",
    altPhone: "New phone",
    altTrip: "Trips",
    altEmergency: "Emergency fund",
    unitMonths: "{n} mo",
    unitCount: "{n}×",
    unitWeeks: "{n} wk",
    tierBasicLabel: "Shield & Blocking",
    tierProLabel: "Pause, Recovery & Widgets",
    primaryCallLabel: "Call 1-800-MY-RESET",
    primaryCallHref: "tel:+18006973738",
    primaryWebLabel: "Open online chat",
    primaryWebHref: "https://www.ncpgambling.org/chat",
    dirTitle: "Official helplines in 6 countries",
    colCountry: "Country",
    colOrg: "Service",
    colHours: "Hours",
    colNumber: "Number",
    ymylAuthor: "Author: DevLuce",
    ymylUpdated: "Last checked: 2026-12-21",
    ymylSources: "References",
    srcApple: "Apple iPhone Screen Time Guide",
    srcNcpg: "NCPG National Helpline",
    shotCaptions: [
      "On-device shield status, protected amount, and 60s Panic Reset",
      "Home Screen and Lock Screen widgets (Classic & Private styles)",
      "Screen Time permission: no account, no VPN, data stays on iPhone",
      "Game-day automatic blocking on your schedule",
      "60-second Panic Reset and direct helpline access",
    ],
    privacyTitle: "Privacy Policy | Stanch",
    privacyDesc: "How Stanch handles data: Screen Time blocking and recovery logs stay on your iPhone; Recovery and Settings show non-personalized Google AdMob banners.",
    supportTitle: "Stanch Support | Help & Official Helplines",
    supportDesc: "Stanch iPhone support: Safari and private tab blocking, app selection, 24-hour wait, 4-digit code, reporting ads, and official helplines.",
    effectiveLabel: "Effective date: December 21, 2026",
    supportContactHeading: "Contact DevLuce",
    supportPrivacyNote: "You do not need to include betting amounts or personal records in your email.",
    supportVersion: "App version: 1.0.0 · iOS 17.0+",
    backToGuide: "Back to Stanch",
    footerTagline: "On-device sports betting blocker for iPhone.",
    sep: " · ",
  },
  ko: {
    statusPill: "IPHONE 스크린 타임 · 온디바이스 · VPN 없음",
    platformLine: "iPhone 전용 · iOS 17.0 이상",
    navGuide: "6단계 가이드",
    navCalc: "손실 계산기",
    navHelpline: "상담 전화",
    navSupport: "지원",
    jumpGuide: "6단계 가이드 보기",
    jumpCalc: "1년 손실 계산하기",
    jumpHelp: "지금 상담 전화 연결",
    calcBadgeLocal: "서버 전송 0B · 저장 없음",
    calcBadgeOffline: "브라우저 로컬 연산 · 15종 통화",
    calcCurrencyLabel: "통화",
    defaultCurrency: "KRW",
    locale: "ko-KR",
    altGroceries: "장보기",
    altPhone: "새 휴대폰",
    altTrip: "여행",
    altEmergency: "비상금",
    unitMonths: "{n}개월",
    unitCount: "{n}회",
    unitWeeks: "{n}주",
    tierBasicLabel: "차단 및 방어",
    tierProLabel: "멈춤 · 기록 · 위젯",
    primaryCallLabel: "1336 전화하기 (09:00–22:00)",
    primaryCallHref: "tel:1336",
    primaryWebLabel: "한국도박문제예방치유원",
    primaryWebHref: "https://www.kcgp.or.kr",
    dirTitle: "6개국 공식 상담 전화",
    colCountry: "국가",
    colOrg: "기관",
    colHours: "운영 시간",
    colNumber: "전화번호",
    ymylAuthor: "작성: DevLuce",
    ymylUpdated: "최종 확인: 2026-12-21",
    ymylSources: "출처",
    srcApple: "Apple iPhone 스크린 타임 설명서",
    srcNcpg: "NCPG 공식 헬프라인",
    shotCaptions: [
      "온디바이스 차단 상태, 지킨 금액, 60초 멈춤 화면",
      "홈 화면·잠금 화면 위젯 (일반 및 비공개 스타일)",
      "스크린 타임 권한 안내: 가입·VPN 없이 내 iPhone에만 저장",
      "일요일·저녁 등 정해 둔 시간 경기일 자동 차단",
      "60초 멈춤 호흡과 6개국 공식 상담 전화 연결",
    ],
    privacyTitle: "개인정보 처리방침 | Stanch",
    privacyDesc: "Stanch 개인정보 처리방침: 스크린 타임 차단과 회복 기록은 내 iPhone에만 저장되고, 회복·설정 탭에 비맞춤형 Google AdMob 배너가 표시돼요.",
    supportTitle: "Stanch 고객 지원 | 도움말 및 공식 상담 전화",
    supportDesc: "Stanch iPhone 지원: Safari 비공개 탭 차단, 앱 선택, 24시간 대기, 4자리 암호, 광고 신고, 6개국 공식 상담 전화 안내.",
    effectiveLabel: "시행일: 2026년 12월 21일",
    supportContactHeading: "DevLuce 문의",
    supportPrivacyNote: "메일 본문에 베팅 금액이나 개인 기록을 적지 않아도 돼요.",
    supportVersion: "앱 버전: 1.0.0 · iOS 17.0 이상",
    backToGuide: "Stanch 메인으로",
    footerTagline: "iPhone 스크린 타임 기반 온디바이스 도박 차단 도구.",
    sep: " · ",
  },
  ja: {
    statusPill: "IPHONE スクリーンタイム・端末内処理・VPNなし",
    platformLine: "iPhone専用・iOS 17.0以降",
    navGuide: "6ステップ手順",
    navCalc: "金額計算",
    navHelpline: "相談窓口",
    navSupport: "サポート",
    jumpGuide: "6ステップ手順を見る",
    jumpCalc: "1年の金額を計算する",
    jumpHelp: "今すぐ相談窓口を見る",
    calcBadgeLocal: "送信0バイト・保存なし",
    calcBadgeOffline: "ブラウザ内計算・15通貨対応",
    calcCurrencyLabel: "通貨",
    defaultCurrency: "JPY",
    locale: "ja-JP",
    altGroceries: "食費",
    altPhone: "新しいスマートフォン",
    altTrip: "旅行",
    altEmergency: "予備費",
    unitMonths: "{n}か月",
    unitCount: "{n}回",
    unitWeeks: "{n}週",
    tierBasicLabel: "ブロックと制限",
    tierProLabel: "ストップ・記録・ウィジェット",
    primaryCallLabel: "0120-683-705 に電話する",
    primaryCallHref: "tel:0120683705",
    primaryWebLabel: "支援センターを開く",
    primaryWebHref: "https://www.gaprsc.or.jp",
    dirTitle: "6か国の公的・公式相談窓口",
    colCountry: "国・地域",
    colOrg: "機関",
    colHours: "受付時間",
    colNumber: "電話番号",
    ymylAuthor: "作成：DevLuce",
    ymylUpdated: "最終確認：2026-12-21",
    ymylSources: "出典",
    srcApple: "Apple iPhoneスクリーンタイムガイド",
    srcNcpg: "NCPG公式ヘルプライン",
    shotCaptions: [
      "端末内ブロック状態・守った金額・60秒ストップ画面",
      "ホーム画面とロック画面のウィジェット（通常・控えめ表示）",
      "スクリーンタイム許可案内：登録・VPNなし、記録はiPhone内のみ",
      "日曜や夜など決めた時間の試合日自動ブロック",
      "60秒ストップの呼吸ガイドと公式相談窓口",
    ],
    privacyTitle: "プライバシーポリシー | Stanch",
    privacyDesc: "Stanchのプライバシーポリシー：スクリーンタイムのブロックや記録はiPhone内のみに保存され、記録・設定タブに非パーソナライズ広告が表示されます。",
    supportTitle: "Stanch サポート | ヘルプと公式相談窓口",
    supportDesc: "Stanchサポート：Safari・プライベートタブ確認、アプリ選択、24時間の待ち時間、広告の報告、公式相談窓口のご案内。",
    effectiveLabel: "施行日：2026年12月21日",
    supportContactHeading: "DevLuceへのお問い合わせ",
    supportPrivacyNote: "メール本文に賭けの金額や個人の記録を書く必要はありません。",
    supportVersion: "アプリバージョン：1.0.0・iOS 17.0以降",
    backToGuide: "Stanchトップへ戻る",
    footerTagline: "iPhoneスクリーンタイムを使った自己管理ツール。",
    sep: "・",
  },
  es: {
    statusPill: "TIEMPO DE USO · EN TU IPHONE · SIN VPN",
    platformLine: "iPhone · iOS 17.0 o posterior",
    navGuide: "Guía en 6 pasos",
    navCalc: "Calculadora",
    navHelpline: "Ayuda",
    navSupport: "Soporte",
    jumpGuide: "Ver guía de 6 pasos",
    jumpCalc: "Calcular gasto anual",
    jumpHelp: "Hablar con alguien ahora",
    calcBadgeLocal: "0 BYTES ENVIADOS NI GUARDADOS",
    calcBadgeOffline: "CÁLCULO LOCAL · 15 MONEDAS",
    calcCurrencyLabel: "Moneda",
    defaultCurrency: "EUR",
    locale: "es-ES",
    altGroceries: "Compra mensual",
    altPhone: "Móvil nuevo",
    altTrip: "Viajes",
    altEmergency: "Fondo de reserva",
    unitMonths: "{n} meses",
    unitCount: "{n}×",
    unitWeeks: "{n} sem.",
    tierBasicLabel: "Bloqueo y control",
    tierProLabel: "Pausa, registro y widgets",
    primaryCallLabel: "Llamar a FEJAR 900 200 225",
    primaryCallHref: "tel:900200225",
    primaryWebLabel: "Abrir fejar.org",
    primaryWebHref: "https://fejar.org",
    dirTitle: "Líneas oficiales en 6 países",
    colCountry: "País",
    colOrg: "Organización",
    colHours: "Horario",
    colNumber: "Teléfono",
    ymylAuthor: "Autor: DevLuce",
    ymylUpdated: "Última revisión: 2026-12-21",
    ymylSources: "Fuentes",
    srcApple: "Guía de Tiempo de uso de Apple",
    srcNcpg: "Línea nacional NCPG",
    shotCaptions: [
      "Estado del bloqueo local, dinero protegido y pausa de 60 s",
      "Widgets de pantalla de inicio y bloqueo (clásico y discreto)",
      "Permiso de Tiempo de uso: sin cuenta, sin VPN y datos locales",
      "Bloqueo automático en días de partido según tu horario",
      "Pausa de 60 segundos y acceso directo a líneas de ayuda",
    ],
    privacyTitle: "Política de privacidad | Stanch",
    privacyDesc: "Política de privacidad de Stanch: bloqueos y registros locales en tu iPhone; banners no personalizados de Google AdMob en Progreso y Ajustes.",
    supportTitle: "Ayuda de Stanch | Soporte y líneas oficiales",
    supportDesc: "Ayuda de Stanch para iPhone: Safari y pestañas privadas, selección de apps, espera de 24 horas, denuncia de anuncios y líneas oficiales.",
    effectiveLabel: "Fecha de vigencia: 21 de diciembre de 2026",
    supportContactHeading: "Contactar con DevLuce",
    supportPrivacyNote: "No hace falta incluir cantidades apostadas ni registros personales en tu correo.",
    supportVersion: "Versión de la app: 1.0.0 · iOS 17.0+",
    backToGuide: "Volver a Stanch",
    footerTagline: "Herramienta local de autocontrol para iPhone.",
    sep: " · ",
  },
  de: {
    statusPill: "BILDSCHIRMZEIT · AUF DEM IPHONE · OHNE VPN",
    platformLine: "iPhone · iOS 17.0 oder neuer",
    navGuide: "6-Schritte-Anleitung",
    navCalc: "Rechner",
    navHelpline: "Hilfe-Nummer",
    navSupport: "Hilfe",
    jumpGuide: "6 Schritte lesen",
    jumpCalc: "Jahreskosten berechnen",
    jumpHelp: "Jetzt mit jemandem reden",
    calcBadgeLocal: "0 BYTES GESENDET ODER GESPEICHERT",
    calcBadgeOffline: "LOKAL IM BROWSER · 15 WÄHRUNGEN",
    calcCurrencyLabel: "Währung",
    defaultCurrency: "EUR",
    locale: "de-DE",
    altGroceries: "Lebensmittel",
    altPhone: "Neues Smartphone",
    altTrip: "Reisen",
    altEmergency: "Notgroschen",
    unitMonths: "{n} Mon.",
    unitCount: "{n}×",
    unitWeeks: "{n} Wo.",
    tierBasicLabel: "Sperre & Schutz",
    tierProLabel: "Pause, Verlauf & Widgets",
    primaryCallLabel: "0800 1 37 27 00 anrufen",
    primaryCallHref: "tel:08001372700",
    primaryWebLabel: "check-dein-spiel.de öffnen",
    primaryWebHref: "https://www.check-dein-spiel.de",
    dirTitle: "Offizielle Hilfe-Nummern in 6 Ländern",
    colCountry: "Land",
    colOrg: "Beratungsstelle",
    colHours: "Zeiten",
    colNumber: "Nummer",
    ymylAuthor: "Autor: DevLuce",
    ymylUpdated: "Zuletzt geprüft: 2026-12-21",
    ymylSources: "Quellen",
    srcApple: "Apple iPhone-Handbuch Bildschirmzeit",
    srcNcpg: "NCPG National Helpline",
    shotCaptions: [
      "Lokaler Schutzstatus, geschützter Betrag und 60-Sek.-Pause",
      "Widgets für Home- und Sperrbildschirm (klassisch & diskret)",
      "Bildschirmzeit-Freigabe: kein Konto, kein VPN, alles auf dem iPhone",
      "Automatischer Spieltagsschutz nach deinem Zeitplan",
      "60-Sekunden-Pause und direkter Zugriff auf Hilfe-Nummern",
    ],
    privacyTitle: "Datenschutzerklärung | Stanch",
    privacyDesc: "Datenschutz bei Stanch: Sperren und Einträge bleiben auf deinem iPhone; Verlauf und Optionen zeigen nicht personalisierte Google-AdMob-Banner.",
    supportTitle: "Stanch Hilfe | Support & offizielle Hilfe-Nummern",
    supportDesc: "Stanch Hilfe für iPhone: Safari und private Tabs, App-Auswahl, 24-Stunden-Wartezeit, Anzeigen melden und offizielle Hilfe-Nummern.",
    effectiveLabel: "Stand: 21. Dezember 2026",
    supportContactHeading: "Kontakt zu DevLuce",
    supportPrivacyNote: "Du musst in deiner E-Mail keine Wettbeträge oder Einträge angeben.",
    supportVersion: "App-Version: 1.0.0 · iOS 17.0+",
    backToGuide: "Zurück zu Stanch",
    footerTagline: "Werkzeug zur Selbstkontrolle auf dem iPhone.",
    sep: " · ",
  },
  "zh-hant": {
    statusPill: "IPHONE 螢幕使用時間 · 本機處理 · 免 VPN",
    platformLine: "iPhone 專用 · iOS 17.0 或以上版本",
    navGuide: "6 步驟指南",
    navCalc: "金額試算",
    navHelpline: "求助專線",
    navSupport: "支援",
    jumpGuide: "閱讀 6 步驟指南",
    jumpCalc: "試算一年花費",
    jumpHelp: "立即聯絡求助專線",
    calcBadgeLocal: "0 位元組傳送 · 不儲存",
    calcBadgeOffline: "瀏覽器本機計算 · 15 種幣別",
    calcCurrencyLabel: "幣別",
    defaultCurrency: "TWD",
    locale: "zh-TW",
    altGroceries: "日常採買",
    altPhone: "新手機",
    altTrip: "旅行",
    altEmergency: "緊急預備金",
    unitMonths: "{n} 個月",
    unitCount: "{n} 次",
    unitWeeks: "{n} 週",
    tierBasicLabel: "封鎖與防護",
    tierProLabel: "暫停、紀錄與小工具",
    primaryCallLabel: "撥打 1925 安心專線（24 小時）",
    primaryCallHref: "tel:1925",
    primaryWebLabel: "衛生福利部資訊",
    primaryWebHref: "https://dep.mohw.gov.tw",
    dirTitle: "6 個國家與地區官方求助專線",
    colCountry: "地區",
    colOrg: "服務機構",
    colHours: "服務時間",
    colNumber: "電話",
    ymylAuthor: "撰寫：DevLuce",
    ymylUpdated: "最後確認：2026-12-21",
    ymylSources: "參考來源",
    srcApple: "Apple iPhone 螢幕使用時間使用手冊",
    srcNcpg: "NCPG 官方求助專線",
    shotCaptions: [
      "本機防護狀態、守住的金額與 60 秒暫停畫面",
      "主畫面與鎖定畫面小工具（標準與低調樣式）",
      "螢幕使用時間授權說明：免帳號、免 VPN、資料留在 iPhone",
      "依你設定的比賽時段自動開啟防護",
      "60 秒暫停呼吸引導與官方求助專線",
    ],
    privacyTitle: "隱私權政策 | Stanch",
    privacyDesc: "Stanch 隱私權政策：螢幕使用時間封鎖與紀錄留在 iPhone 本機，復原與設定分頁顯示非個人化 Google AdMob 橫幅廣告。",
    supportTitle: "Stanch 支援 | 常見問題與官方求助專線",
    supportDesc: "Stanch iPhone 支援：Safari 私密分頁封鎖、App 選擇、24 小時等待、廣告檢舉與 6 地區官方求助專線。",
    effectiveLabel: "生效日期：2026 年 12 月 21 日",
    supportContactHeading: "聯絡 DevLuce",
    supportPrivacyNote: "來信不需要附上你的下注金額或個人紀錄。",
    supportVersion: "App 版本：1.0.0 · iOS 17.0+",
    backToGuide: "返回 Stanch 主頁",
    footerTagline: "iPhone 螢幕使用時間本機自我控制工具。",
    sep: " · ",
  },
};

function jsonKeyFor(langKey) {
  return langKey === "zh-hant" ? "zh-Hant" : langKey;
}

function ogImageFor(langKey) {
  return `${SITE_ORIGIN}/stanch/og/stanch-${langKey}.png`;
}

function renderPolicyHreflangTags(section) {
  const lines = LANGS.map((l) => {
    const p = l.pathSeg ? `/stanch/${l.pathSeg}/${section}/` : `/stanch/${section}/`;
    return `  <link rel="alternate" hreflang="${l.hreflang}" href="${SITE_ORIGIN}${p}" />`;
  });
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/stanch/${section}/" />`);
  return lines.join("\n");
}

function formatInlineMarkdown(text) {
  const escaped = escHtml(text);
  return escaped
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(
      /(https:\/\/policies\.google\.com\/(?:privacy|technologies\/partner-sites))/g,
      `<a href="$1" rel="noopener noreferrer">$1</a>`
    )
    .replace(/\bwhchoi000@gmail\.com\b/g, `<a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>`)
    .replace(/\bncpgambling\.org\/chat\b/g, `<a href="https://www.ncpgambling.org/chat" rel="noopener noreferrer">ncpgambling.org/chat</a>`);
}

function renderAdDataTable(jKey) {
  const tbl = STANCH_DATA.adData.tables[jKey];
  const thead = tbl.cols.map((col) => `                  <th>${escHtml(col)}</th>`).join("\n");
  const tbody = tbl.rows
    .map(
      (row) => `                <tr>
                  <td>${escHtml(row[0])}</td>
                  <td>${escHtml(row[1])}</td>
                  <td>${escHtml(row[2])}</td>
                </tr>`
    )
    .join("\n");
  return `          <div class="st-table-wrap">
            <table class="st-ad-table">
              <thead>
                <tr>
${thead}
                </tr>
              </thead>
              <tbody>
${tbody}
              </tbody>
            </table>
            <p class="st-table-source">${escHtml(STANCH_DATA.adData.source)}</p>
          </div>`;
}

function renderPrivacyBlock(raw, jKey) {
  const parts = String(raw).split(/\n\n+/);
  const headingRaw = (parts[0] || "").replace(/^##\s*/, "").trim();
  const bodyParts = parts.slice(1);
  const marker = STANCH_DATA.adData.marker;
  const rendered = bodyParts.map((p) => {
    const trimmed = p.trim();
    if (trimmed === marker) {
      return renderAdDataTable(jKey);
    }
    return `          <p>${formatInlineMarkdown(trimmed)}</p>`;
  });
  return `        <section class="st-doc-section">
          <h2>${escHtml(headingRaw)}</h2>
${rendered.join("\n")}
        </section>`;
}

function renderHelplineTable(langKey, C) {
  const rows = HELPLINE_DIRECTORY.map(
    (row) => `            <tr>
              <td>${escHtml(row.region[langKey] || row.region.en)}</td>
              <td>${escHtml(row.org)}</td>
              <td>${escHtml(row.hours)}</td>
              <td><a href="${row.telHref}">${escHtml(row.telLabel)}</a></td>
            </tr>`
  ).join("\n");
  return `        <div style="margin-top:16px;">
          <p style="margin:0 0 8px;font-size:0.86rem;color:var(--st-muted);font-weight:600;">${escHtml(C.dirTitle)}</p>
          <table class="st-helpline-table">
            <thead>
              <tr>
                <th>${escHtml(C.colCountry)}</th>
                <th>${escHtml(C.colOrg)}</th>
                <th>${escHtml(C.colHours)}</th>
                <th>${escHtml(C.colNumber)}</th>
              </tr>
            </thead>
            <tbody>
${rows}
            </tbody>
          </table>
        </div>`;
}

function renderHeader(langKey, C, { onLanding }) {
  const mainHref = pagePath("stanch", langKey);
  const suppHref = supportPath("stanch", langKey);
  const privHref = privacyPath("stanch", langKey);
  const U = UI_COMMON[langKey];
  const navLinks = onLanding
    ? `        <a class="v3-nav__link" href="#guide">${escHtml(C.navGuide)}</a>
        <a class="v3-nav__link" href="#workbench-tool">${escHtml(C.navCalc)}</a>
        <a class="v3-nav__link v3-nav__link--desktop" href="#helpline">${escHtml(C.navHelpline)}</a>
        <a class="v3-nav__link v3-nav__link--desktop" href="${suppHref}">${escHtml(C.navSupport)}</a>`
    : `        <a class="v3-nav__link" href="${mainHref}">Stanch</a>
        <a class="v3-nav__link" href="${privHref}">${escHtml(U.privacy)}</a>
        <a class="v3-nav__link" href="${suppHref}">${escHtml(U.support)}</a>`;

  return `  <header class="v3-header v3-header--app">
    <div class="v3-container v3-header__inner">
      <div class="v3-crumb">
        <a class="v3-crumb__hub" href="${hubPath(langKey)}">
          ${renderBrandMarkSvg(22, "v3-brand__svg v3-crumb__mark")}
          <span>DevLuce</span>
        </a>
        <span class="v3-crumb__sep" aria-hidden="true">/</span>
        <a class="v3-crumb__app" href="${mainHref}">
          <img class="v3-crumb__icon" src="/assets/icons/stanch-192.png" alt="" width="192" height="192" />
          <span>Stanch</span>
        </a>
      </div>
      <nav class="v3-nav" aria-label="Stanch navigation">
${navLinks}
      </nav>
    </div>
  </header>`;
}

function renderFooter(langKey, C, section = "") {
  const U = UI_COMMON[langKey];
  const langBar = renderFooterLangBar("stanch", langKey, { koOnly: false, section });
  return `  <footer class="site-footer v3-footer">
    <div class="v3-container">
      <div class="v3-footer__grid v3-footer__grid--app">
        <div>
          <div class="v3-footer__brand">${renderBrandMarkSvg(20, "v3-footer__mark")}<span>Stanch${escHtml(C.sep)}DevLuce Studio</span></div>
          <p class="v3-footer__tagline">${escHtml(C.footerTagline)}</p>
        </div>
        <div class="v3-footer__inline-links">
          <a href="${hubPath(langKey)}">${escHtml(U.studioHub)}</a>
          <a href="${pagePath("stanch", langKey)}">Stanch</a>
          <a href="${privacyPath("stanch", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${supportPath("stanch", langKey)}">${escHtml(U.support)}</a>
          <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
        </div>
      </div>
${langBar}
      <div class="site-footer__copy v3-footer__copy">
        <span>${escHtml(U.allRights)}</span>
      </div>
    </div>
  </footer>`;
}

function renderHead({ langKey, title, desc, canonical, hreflangBlock, ogType = "website", jsonLd = null }) {
  const ogImg = ogImageFor(langKey);
  const jsonLdTag = jsonLd
    ? `\n  <script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n  </script>`
    : "";
  return `  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}" />
  <meta name="theme-color" content="#0B0F14" />
  <meta name="color-scheme" content="dark" />
  <meta name="apple-itunes-app" content="app-id=${APPLE_ID}" />
  <link rel="canonical" href="${canonical}" />
${hreflangBlock}
${renderStudioLangScript()}
${renderStudioFaviconLinks()}
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="DevLuce Studio" />
  <meta property="og:title" content="${escHtml(title)}" />
  <meta property="og:description" content="${escHtml(desc)}" />
  <meta property="og:url" content="${canonical}" />
${renderOgLocales(langKey)}
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(title)}" />
  <meta name="twitter:description" content="${escHtml(desc)}" />
  <meta name="twitter:image" content="${ogImg}" />
${renderStudioSharedCss()}
  <link rel="stylesheet" href="/stanch/styles.css" />${jsonLdTag}`;
}

export function renderStanch(langKey) {
  const langObj = LANG_MAP[langKey];
  const jKey = jsonKeyFor(langKey);
  const D = STANCH_DATA.copy[jKey];
  const C = CHROME[langKey];
  const U = UI_COMMON[langKey];
  const canonical = fullUrl("stanch", langKey);
  const jsonLd = STANCH_DATA.jsonld[jKey];

  const stepsHtml = [1, 2, 3, 4, 5, 6]
    .map(
      (n) => `          <li class="st-step" id="step-${n}">
            <span class="st-step__num">STEP 0${n}</span>
            <h3>${escHtml(D[`s${n}n`])}</h3>
            <p>${escHtml(D[`s${n}`])}</p>
          </li>`
    )
    .join("\n");

  const calcI18n = {
    defaultCurrency: C.defaultCurrency,
    locale: C.locale,
    err: D.c_err,
    altGroceries: C.altGroceries,
    altPhone: C.altPhone,
    altTrip: C.altTrip,
    altEmergency: C.altEmergency,
    unitMonths: C.unitMonths,
    unitCount: C.unitCount,
    unitWeeks: C.unitWeeks,
  };
  const calcI18nJson = JSON.stringify(calcI18n).replace(/</g, "\\u003c");

  const screensHtml = SHOTS.map(
    (sc, idx) => `          <figure class="st-screen">
            <div class="st-screen__frame">
              <img src="${sc.src}" alt="Stanch — ${escHtml(C.shotCaptions[idx])}" width="${sc.width}" height="${sc.height}" loading="lazy" decoding="async" />
            </div>
            <figcaption>${escHtml(C.shotCaptions[idx])}</figcaption>
          </figure>`
  ).join("\n");

  const domainsHtml = STANCH_DATA.domains.map((dom) => `            <li>${escHtml(dom)}</li>`).join("\n");

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${renderHead({
  langKey,
  title: D.title,
  desc: D.desc,
  canonical,
  hreflangBlock: renderHreflangTags("stanch"),
  ogType: "website",
  jsonLd,
})}
</head>
<body class="v3-app-page st-page" data-app-skin="stanch">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

${renderHeader(langKey, C, { onLanding: true })}

  <main id="main">
    <!-- BLOCK 1: HERO -->
    <section class="st-hero" aria-labelledby="st-h1">
      <div class="st-wrap st-hero__grid">
        <div>
          <span class="st-status-pill">
            <span class="st-status-pill__dot" aria-hidden="true"></span>
            <span>${escHtml(C.statusPill)}</span>
          </span>
          <div class="st-hero__brand">
            <img class="st-hero__icon" src="/assets/icons/stanch-192.png" alt="Stanch icon" width="192" height="192" fetchpriority="high" />
            <div>
              <div class="st-hero__appname">Stanch</div>
              <div class="st-hero__platform">${escHtml(C.platformLine)}</div>
            </div>
          </div>
          <h1 id="st-h1">${escHtml(D.h1)}</h1>
          <p class="st-lead">${escHtml(D.lead)}</p>
          <div class="st-cta-row">
            <a class="st-btn st-btn--primary" href="${APP_STORE_URL}" rel="noopener noreferrer">${APPLE_SVG}<span>${escHtml(D.cta)}</span></a>
            <a class="st-btn st-btn--secondary" href="#workbench-tool">${escHtml(C.jumpCalc)}</a>
          </div>
          <div class="st-hero__quicklinks">
            <a href="#guide">${escHtml(C.jumpGuide)}</a>
            <a href="#helpline">${escHtml(C.jumpHelp)}</a>
          </div>
        </div>
        <div class="st-hero__device">
          <div class="st-phone-frame">
            <img src="${SHOTS[0].src}" alt="Stanch — ${escHtml(C.shotCaptions[0])}" width="${SHOTS[0].width}" height="${SHOTS[0].height}" loading="eager" fetchpriority="high" decoding="async" />
          </div>
        </div>
      </div>
    </section>

    <!-- BLOCK 2: 6-STEP IPHONE BLOCKING GUIDE -->
    <section class="st-band" id="guide" aria-labelledby="guide-heading">
      <div class="st-wrap">
        <div class="st-section-head">
          <h2 id="guide-heading">${escHtml(D.g_h2)}</h2>
          <p>${escHtml(D.g_intro)}</p>
        </div>
        <ol class="st-steps">
${stepsHtml}
        </ol>
        <div class="st-callout st-callout--amber" role="note">
          ${escHtml(D.g_limit)}
        </div>
      </div>
    </section>

    <!-- BLOCK 3 & 4: 30-SECOND BROWSER-LOCAL LOSS CALCULATOR + CTA -->
    <section class="st-band st-band--alt" id="workbench-tool" aria-labelledby="calc-heading">
      <div class="st-wrap">
        <div class="st-section-head">
          <h2 id="calc-heading">${escHtml(D.c_h2)}</h2>
        </div>

        <div id="stanch-calc" class="st-calc">
          <div class="st-calc__top">
            <div class="st-calc__badges">
              <span class="st-chip-badge st-chip-badge--emerald">${escHtml(C.calcBadgeLocal)}</span>
              <span class="st-chip-badge">${escHtml(C.calcBadgeOffline)}</span>
            </div>
          </div>

          <div class="st-calc__grid">
            <div class="st-calc__inputs">
              <div class="st-field">
                <label for="st-weekly">${escHtml(D.c_q1)}</label>
                <p class="st-field__hint">${escHtml(D.c_h1)}</p>
                <div class="st-input-row">
                  <select id="st-currency" class="st-select st-select--currency" data-calc="currency" aria-label="${escHtml(C.calcCurrencyLabel)}"></select>
                  <input id="st-weekly" class="st-input" type="text" inputmode="decimal" autocomplete="off" data-calc="weekly" />
                </div>
                <div class="st-presets" data-calc="presets" role="group" aria-label="${escHtml(D.c_q1)}"></div>
                <p class="st-calc__error" data-calc="error" role="alert" hidden></p>
              </div>

              <div class="st-field">
                <label for="st-months">${escHtml(D.c_q2)}</label>
                <input id="st-months" class="st-input" type="text" inputmode="decimal" autocomplete="off" value="12" data-calc="months" />
              </div>

              <div class="st-field">
                <label for="st-goal">${escHtml(D.c_q3)}</label>
                <input id="st-goal" class="st-input" type="text" inputmode="decimal" autocomplete="off" placeholder="${escHtml(D.c_q3h)}" data-calc="goal" />
              </div>
            </div>

            <div class="st-calc__output" aria-live="polite">
              <div class="st-metrics">
                <div class="st-metric st-metric--primary">
                  <span class="st-metric__label">${escHtml(D.c_year)}</span>
                  <span class="st-metric__val" data-calc="out-year">—</span>
                </div>
                <div class="st-metric" data-calc="card-past">
                  <span class="st-metric__label">${escHtml(D.c_past)}</span>
                  <span class="st-metric__val" data-calc="out-past">—</span>
                </div>
                <div class="st-metric st-metric--goal" data-calc="card-goal" hidden>
                  <span class="st-metric__label">${escHtml(D.c_goal)}</span>
                  <span class="st-metric__val" data-calc="out-goal">—</span>
                </div>
              </div>

              <div class="st-alt-grid" data-calc="alt-grid"></div>

              <p class="st-calc__note">${escHtml(D.c_note)}</p>
            </div>
          </div>

          <div class="st-calc__cta-bar">
            <p class="st-calc__cta-copy">${escHtml(C.platformLine)}</p>
            <a class="st-btn st-btn--primary" href="${APP_STORE_URL}" rel="noopener noreferrer">${APPLE_SVG}<span>${escHtml(D.c_cta)}</span></a>
          </div>
          <script type="application/json" id="stanch-calc-i18n">${calcI18nJson}</script>
        </div>
      </div>
    </section>

    <!-- BLOCK 5: IPHONE SETTINGS ALONE + CLOSE ACCOUNT -->
    <section class="st-band" id="manual-settings" aria-labelledby="manual-heading">
      <div class="st-wrap st-two-col">
        <article class="st-card">
          <h2 id="manual-heading">${escHtml(D.m_h2)}</h2>
          <ul>
            <li>${escHtml(D.m26)}</li>
            <li>${escHtml(D.m27)}</li>
          </ul>
          <p>${escHtml(D.m_note)}</p>
        </article>
        <article class="st-card">
          <h2>${escHtml(D.x_h2)}</h2>
          <p>${escHtml(D.x)}</p>
        </article>
      </div>
    </section>

    <!-- BLOCK 6: WHAT YOU GET, PRICING & REAL SCREENS -->
    <section class="st-band st-band--alt" id="pricing" aria-labelledby="pricing-heading">
      <div class="st-wrap">
        <div class="st-section-head">
          <h2 id="pricing-heading">${escHtml(D.p_h2)}</h2>
        </div>
        <div class="st-tier-grid">
          <div class="st-tier-card">
            <span class="st-tier-tag">${escHtml(D.p_block_h)}</span>
            <p style="margin:0;color:var(--st-ink);">${escHtml(D.p_block)}</p>
          </div>
          <div class="st-tier-card st-tier-card--accent">
            <span class="st-tier-tag">${escHtml(D.p_pause_h)}</span>
            <p style="margin:0;color:var(--st-ink);">${escHtml(D.p_pause)}</p>
          </div>
        </div>
        <div class="st-price-box">
          ${escHtml(D.p_ads)}
        </div>
        <div class="st-screens" id="screens">
${screensHtml}
        </div>
      </div>
    </section>

    <!-- BLOCK 7: 45 BLOCKED SITES (COLLAPSIBLE TEXT-ONLY LIST) -->
    <section class="st-band" id="blocked-sites" aria-labelledby="sites-heading">
      <div class="st-wrap">
        <details class="st-details">
          <summary id="sites-heading">${escHtml(D.list_h2)}</summary>
          <p class="st-details__note">${escHtml(D.list)}</p>
          <ul class="st-domain-grid">
${domainsHtml}
          </ul>
        </details>
      </div>
    </section>

    <!-- BLOCK 8: HELPLINE, NON-MEDICAL DISCLAIMER & EDITORIAL TRANSPARENCY -->
    <section class="st-band st-band--alt" id="helpline" aria-labelledby="helpline-heading">
      <div class="st-wrap">
        <div class="st-helpline-card">
          <h2 id="helpline-heading">${escHtml(D.h_h2)}</h2>
          <p>${formatInlineMarkdown(D.h)}</p>
          <div class="st-helpline-actions">
            <a class="st-btn st-btn--helpline" href="${C.primaryCallHref}">${escHtml(C.primaryCallLabel)}</a>
            <a class="st-btn st-btn--secondary" href="${C.primaryWebHref}" rel="noopener noreferrer">${escHtml(C.primaryWebLabel)}</a>
          </div>
${renderHelplineTable(langKey, C)}
          <p class="st-disclaimer">${escHtml(D.foot)}</p>
        </div>

        <div class="st-ymyl">
          <span>${escHtml(C.ymylAuthor)}</span>
          <span>${escHtml(C.ymylUpdated)}</span>
          <span>${escHtml(C.ymylSources)}: <a href="https://support.apple.com/guide/iphone/create-change-remove-a-screen-time-passcode-iph272b4c4bd/ios" rel="noopener noreferrer">${escHtml(C.srcApple)}</a>${escHtml(C.sep)}<a href="https://www.ncpgambling.org/chat" rel="noopener noreferrer">${escHtml(C.srcNcpg)}</a></span>
        </div>
      </div>
    </section>
  </main>

${renderFooter(langKey, C, "")}
  <script src="/stanch/stanch-calc.js" defer></script>
</body>
</html>
`;
}

export function renderStanchPolicy(section, langKey) {
  const langObj = LANG_MAP[langKey];
  const jKey = jsonKeyFor(langKey);
  const C = CHROME[langKey];
  const U = UI_COMMON[langKey];
  const pathSeg = langObj.pathSeg;
  const canonical = pathSeg
    ? `${SITE_ORIGIN}/stanch/${pathSeg}/${section}/`
    : `${SITE_ORIGIN}/stanch/${section}/`;
  const hreflangBlock = renderPolicyHreflangTags(section);

  if (section === "privacy") {
    const P = STANCH_DATA.privacy[jKey];
    const sectionKeys = [
      "screen",
      "local",
      "none",
      "ads",
      "adsdata",
      "adschoice",
      "keep",
      "contact",
      "site",
      "control",
      "adult",
      "med",
      "mail",
    ];
    const sectionsHtml = sectionKeys.map((k) => renderPrivacyBlock(P[k], jKey)).join("\n");

    return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${renderHead({
  langKey,
  title: C.privacyTitle,
  desc: C.privacyDesc,
  canonical,
  hreflangBlock,
  ogType: "article",
})}
</head>
<body class="v3-app-page st-page" data-app-skin="stanch">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

${renderHeader(langKey, C, { onLanding: false })}

  <main id="main" class="st-doc">
    <div class="st-wrap st-wrap--narrow">
      <ol class="st-crumbs">
        <li><a href="${hubPath(langKey)}">DevLuce</a></li>
        <li><a href="${pagePath("stanch", langKey)}">Stanch</a></li>
        <li><span aria-current="page">${escHtml(P.title)}</span></li>
      </ol>

      <h1>${escHtml(P.title)}</h1>
      <p class="st-lead">${escHtml(P.intro)}</p>
      <p class="st-doc__meta">${escHtml(C.effectiveLabel)}${escHtml(C.sep)}com.devluce.stanch${escHtml(C.sep)}Apple ID ${APPLE_ID}</p>

${sectionsHtml}

      <section class="st-helpline-card" style="margin-top:20px;">
        <h2>${escHtml(STANCH_DATA.copy[jKey].h_h2)}</h2>
        <p>${formatInlineMarkdown(STANCH_DATA.copy[jKey].h)}</p>
${renderHelplineTable(langKey, C)}
      </section>

      <div class="st-contact-box">
        <div>
          <a class="st-btn st-btn--secondary" href="${pagePath("stanch", langKey)}">${escHtml(C.backToGuide)}</a>
          <a class="st-btn st-btn--secondary" href="${supportPath("stanch", langKey)}" style="margin-left:8px;">${escHtml(U.support)}</a>
        </div>
      </div>
    </div>
  </main>

${renderFooter(langKey, C, "privacy")}
</body>
</html>
`;
  }

  // Support page (pinned emergency help at top + 6 items + contact + privacy note, ZERO FAQPage JSON-LD)
  const S = STANCH_DATA.support[jKey];
  const urgentItem = S.items[S.items.length - 1];
  const otherItems = S.items.slice(0, -1);
  const itemsHtml = otherItems
    .map(
      (item) => `        <section class="st-doc-section">
          <h2>${escHtml(item.h)}</h2>
          <p>${formatInlineMarkdown(item.p)}</p>
        </section>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${langObj.htmlLang}">
<head>
${renderHead({
  langKey,
  title: C.supportTitle,
  desc: C.supportDesc,
  canonical,
  hreflangBlock,
  ogType: "article",
})}
</head>
<body class="v3-app-page st-page" data-app-skin="stanch">
  <a class="skip-link" href="#main">${escHtml(U.skip)}</a>

${renderHeader(langKey, C, { onLanding: false })}

  <main id="main" class="st-doc">
    <div class="st-wrap st-wrap--narrow">
      <ol class="st-crumbs">
        <li><a href="${hubPath(langKey)}">DevLuce</a></li>
        <li><a href="${pagePath("stanch", langKey)}">Stanch</a></li>
        <li><span aria-current="page">${escHtml(S.title)}</span></li>
      </ol>

      <h1>${escHtml(S.title)}</h1>
      <p class="st-doc__meta">${escHtml(C.supportVersion)}${escHtml(C.sep)}Apple ID ${APPLE_ID}</p>

      <!-- PINNED TOP: NEED HELP RIGHT NOW -->
      <section class="st-helpline-card" style="margin-bottom:22px;">
        <h2>${escHtml(urgentItem.h)}</h2>
        <p>${formatInlineMarkdown(urgentItem.p)}</p>
        <div class="st-helpline-actions">
          <a class="st-btn st-btn--helpline" href="${C.primaryCallHref}">${escHtml(C.primaryCallLabel)}</a>
          <a class="st-btn st-btn--secondary" href="${C.primaryWebHref}" rel="noopener noreferrer">${escHtml(C.primaryWebLabel)}</a>
        </div>
${renderHelplineTable(langKey, C)}
      </section>

${itemsHtml}

      <section class="st-contact-box">
        <h2 style="margin:0;font-size:1.12rem;">${escHtml(C.supportContactHeading)}</h2>
        <p style="margin:0;"><a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></p>
        <p class="st-contact-box__note">${escHtml(C.supportPrivacyNote)}</p>
        <p style="margin:0;font-size:0.86rem;color:var(--st-muted);">${escHtml(C.supportVersion)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:14px;font-size:0.9rem;margin-top:4px;">
          <a href="${privacyPath("stanch", langKey)}">${escHtml(U.privacyPolicy)}</a>
          <a href="${APP_STORE_URL}" rel="noopener noreferrer">App Store</a>
        </div>
      </section>
    </div>
  </main>

${renderFooter(langKey, C, "support")}
</body>
</html>
`;
}
