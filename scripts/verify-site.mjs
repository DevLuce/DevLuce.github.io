#!/usr/bin/env node
/**
 * Local static site verification for DevLuce App Studio (https://devluce-studio.web.app)
 * Checks:
 *  1. SOP v3.1/v3.2 policy audit across ALL firebase-hosting/public/ files:
 *     - Zero unowned *.app domains, devluce.github.io, /vs/*, FAQPage, TableTin, TwinSpool
 *     - Zero IAP/Pro/subscription/paid/premium phrases
 *     - Zero third-party film/camera trademarks
 *  2. Exact app-ads.txt SHA-256 preservation + required root files + all 116 HTML pages
 *     (6 hub + 11 apps x 6 landing pages + 11 apps x 4 EN/KO privacy & support pages)
 *  3. Exact <html lang="...">, canonical URL match, meta title (<=60) & description (<=155),
 *     Open Graph (og:title, og:description, og:url, og:locale) on all 66 hub/app pages
 *  4. True bidirectional hreflang symmetry across all 106 HTML pages
 *     (6 langs + x-default on 66 hub/app pages; en + ko + x-default on 40 privacy/support pages)
 *  5. 6-language .lang-switch with aria-current="page" and same-context switching on all 66 hub/app pages
 *  6. Valid JSON-LD (zero aggregateRating/HowTo/FAQPage, $0 USD Offer, local URL resolution)
 *  7. Zero broken internal href/src links, explicit img width/height, WebP < 100 KB
 *  8. sitemap.xml exact 106 unique <loc> entries + valid xhtml:link targets
 *  9. Syntax check (node --check) & zero-XSS audit on every .js file in firebase-hosting/public/
 * 10. GitHub Pages root portfolio & preserved guard checks (0-byte root untouched verification)
 */

import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = process.cwd();
const ROOT = path.join(REPO_ROOT, "firebase-hosting", "public");
const SITE_ORIGIN = "https://devluce-studio.web.app";
const EXPECTED_APP_ADS_SHA256 = "d8ec45bf618c94d97c00c738bacc94a91a1797cb1c6929f506105b0e0e2dafa4";

const APP_SLUGS = [
  "swipeclean",
  "crowngrid",
  "studyblock",
  "piprelic",
  "ricoflux",
  "loadrack",
  "peakdeck",
  "neatloop",
  "retrohue",
  "blindslot",
  "glazesort",
  "foilclash",
  "akefuda",
  "numdraft",
  "notegrand",
  "reelyn",
  "skuro",
  "clovri",
  "celrik",
  "lodara",
  "kasom-compress",
  "kasom-redact",
  "kogvel",
  "cutlo",
  "pokbi",
  "floor2d",
  "invopdf",
  "stanch",
  "rankrail",
  "playslate",
];

const TERMS_SLUGS = ["floor2d", "invopdf"];
const APP_FAVICON_SLUGS = ["kasom-compress", "kasom-redact"];
const SIX_LANG_POLICY_SLUGS = ["stanch"];
const RANKRAIL_TOOL_SLUGS = ["charts", "localizations", "metadata-linter"];
const PLAYSLATE_TOOL_SLUGS = ["soccer", "futsal", "basketball", "handball", "volleyball", "hockey", "water-polo"];
const TIER1_IAP_SLUGS = [
  "floor2d",
  "kasom-compress",
  "stanch",
  "rankrail",
  "playslate",
  "invopdf",
  "retrohue",
  "skuro",
  "celrik",
  "cutlo",
];
const TIER1_NO_ADS_RE = /(\bAdMob\b|GoogleMobileAds|UserMessagingPlatform|MaxAdContentRating|rewarded\s+ad|보상형\s*광고|banner\s+ad|배너\s*광고|Google\s+banner\s+ads|Google\s+배너\s*광고|パーソナライズされないGoogleのバナー広告|banners\s+de\s+Google|Banner\s+von\s+Google|Google\s+的非個人化橫幅廣告|\bexpo-iap\b|\[\[AD_DATA_TABLE\]\])/i;

const LANG_SEGS = [
  { seg: "", htmlLang: "en", hreflang: "en" },
  { seg: "ko", htmlLang: "ko", hreflang: "ko" },
  { seg: "ja", htmlLang: "ja", hreflang: "ja" },
  { seg: "es", htmlLang: "es", hreflang: "es" },
  { seg: "de", htmlLang: "de", hreflang: "de" },
  { seg: "zh-hant", htmlLang: "zh-Hant", hreflang: "zh-Hant" },
];

const FORBIDDEN_RE = new RegExp("(" + [...APP_SLUGS, "krimpo"].join("|") + ")\\.app", "i");
const LEGACY_DOMAIN_RE = /devluce\.github\.io/i;
const FORBIDDEN_CONTENT_RE = /(FAQPage|tabletin|twinspool)/i;
const TRADEMARK_RE = /\b(kodak|fujifilm|fuji|portra|cinestill|ilford|pentax|leica|contax|olympus|ricoh|nikon|canon|agfa|polaroid|instax|kodachrome|tri-x|superia|velvia|provia|ektar|gold\s+200|lomography|lomo|hasselblad|minolta|yashica|mamiya|tiktok|instagram|tiermaker|wavelength|ball\s+sort\s+puzzle|water\s+sort(?:\s+puzzle)?)\b/i;
const MEDICAL_141_RE = /(\bdementia\b|\balzheimer(?:'?s)?\b|\bcognitive\s+(?:decline|impairment)\b|\bcure\b|\btherap(?:y|eutic)\b|치매|알츠하이머|인지\s*장애|치료|認知症|Demenz|demencia|失智|阿茲海默)/i;
const STRICT_MEDICAL_RE = /(\bmedical\b|의학|치매\s*예방)/i;
const GLOBAL_IAP_RE = /(\biap\b|구독|유료|프리미엄|subscription|in-app\s+purchase|paid\s+tier|\bpremium\b|앱 내 결제|인앱 결제|인앱결제|\bpro\s+(tier|plan|version|edition|upgrade|pass|membership)\b)/i;
const STRICT_PRO_RE = /\bpro\b/i;
const AKEFUDA_4PLUS_RE = /\b(sake|alcohol|liquor|bet|gamble|wager|slot|casino|chip|cash|jackpot|gacha)\b/i;
const NUMDRAFT_521_RE = /\b(SPI|GMAT|GRE|GSAT|SHL|SAT|PSAT|NCS)\b/i;
const NOTEGRAND_521_RE = /(\b(?:Rhodes|Steinway|Yamaha|Fender|ABRSM|Trinity|Simply\s+Piano|Yousician|Tenuto|Flowkey|Skoove|Trill|Perfect\s+Ear|Earpeggio)\b|로즈(?!우드)|ローズ(?!ウッド))/i;
const REELYN_521_RE = /(\b(?:Fishing\s+Clash|Ace\s+Fishing|Creatures\s+of\s+the\s+Deep|Fishing\s+and\s+Life|Rapala|Shimano|Daiwa|Bass\s+Pro|Dredge|Dave\s+the\s+Diver|Kovea|Nautica|Animal\s+Crossing|Webfishing)\b|捕魚機|博弈|贏金幣|轉盤)/i;
const SKURO_521_RE = /\b(?:Point\s+Blur|Mosaic\s+Pixelate|Censor\s+Photo|Blur\s+Photo(?:\s+(?:Editor|Background))?|EPIK|Meitu|PhotoDirector|FaceApp|Facetune|Picsart|Snapseed|Lightroom|Canva|Photoshop|Widgetsmith|Color\s+Widgets|Photo\s+Widget|CamCard|Apple\s+Vision|Google\s+ML\s+Kit)\b/i;
const SKURO_IPHONE_RE = /\biPhone\b/i;
const CLOVRI_521_RE = /\b(?:Animal\s+Crossing|Stardew\s+Valley|Harvest\s+Moon|Story\s+of\s+Seasons|Minecraft|Terraria|Forager|Hay\s+Day|Dreamdale|Pocket\s+Land|FarmVille|My\s+Dear\s+Farm|Harvest\s+Town|Mini\s+Mini\s+Farm)\b/i;
const CELRIK_521_RE = /\b(?:FlipaClip|Procreate(?:\s+Dreams)?|Adobe(?:\s+(?:Animate|Fresco))?|RoughAnimator|Animation\s+Desk|Callipeg|ToonSquid|Folioscope|Stick\s+Nodes|Flipnote)\b/i;
const KASOM_COMPRESS_521_RE = /\b(?:Dropshelf|Dropover|Yoink|ImageOptim|TinyPNG|TinyJPG|HandBrake|Permute|Dropzone\s+4|PDFgear|Pixelmator|PDF\s+Squeezer|Squash\s+3|PDF\s+Expert|Squoosh|CleanShot|1Password|Bitwarden)\b/i;
const KOGVEL_521_RE = /\b(?:Bloons|Kingdom\s+Rush|Gear\s+Fight|Plants\s+vs\.?\s+Zombies|Clash\s+Royale|BTD6)\b/i;
const CUTLO_521_RE = /\b(?:Photoroom|Remove\.bg|Canva|Photoshop|Picsart|Lightroom|Pixelmator|Depop|Poshmark|Mercari|eBay|Karrot|KakaoTalk|WhatsApp|Instagram|Apple\s+Vision|Google\s+ML\s+Kit)\b/i;
const POKBI_521_RE = /(\b(?:Tamagotchi|Pixel\s+Pals|Widgetable|Neko\s+Atsume|Pou)\b|다마고치|たまごっち|ねこあつめ)/i;
const FLOOR2D_521_RE = /(\b(?:Planner\s*5D|magicplan|Keyplan\s*3D|RoomSketcher|Floor\s+Plan\s+Creator|Live\s+Home\s+3D|Roomle|CubiCasa|Morpholio|Polycam|AutoCAD|SketchUp|Homestyler|RoomScan|Sweet\s+Home\s+3D|IKEA)\b|間取りTouch|오늘의집)/i;
const FLOOR2D_PROMO_RE = /(무료|\bfree\b|無料|gratis|gratuito|kostenlos|免費|할인|\bdiscount\b|\bsale\b|구독\s*없음|무료\s*체험)/i;
const INVOPDF_521_RE = /(\b(?:Invoice\s+Simple|Invoice2go|Billdu|Bookipi|Tiny\s+Invoice|Wave\s+Invoicing|Zoho\s+Invoice|FreshBooks|Square\s+Invoices|QuickBooks|Xero|sevdesk|Paywork)\b|페이워크)/i;
const INVOPDF_PROMO_RE = /(무료|\bfree\b|無料|gratis|gratuito|kostenlos|免費|구독\s*없음|무료\s*체험)/i;
const INVOPDF_EXT_FONT_RE = /(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)/i;
const STANCH_521_RE = /\b(?:Gamban|BetBlocker|GamBlock|Bet\s+Breaker|Cashed\s+Out|Evive|Quittr|Opal|I\s+Am\s+Sober|ScreenZen|Unchaind)\b/i;
const STANCH_OVERCLAIM_RE = /(unbypass|can.?t be bypassed|impossible to bypass|100%\s+block|절대\s*우회\s*불가|완벽\s*차단|完全に防|unmöglich|imposible|萬無一失)/i;
const STANCH_ANDROID_RE = /(\bAndroid\b|Google\s+Play|안드로이드)/i;
const STANCH_ANALYTICS_RE = /studio-analytics\.js/i;
const STANCH_PAID_RE = /(9\.99|49\.99|99\.99|7-day\s+trial|7일\s*체험|7日間|7\s+días|7\s+Tagen|7\s*天試用)/i;
const STANCH_STALE_AD_RE = /(\bAdMob\b|GoogleMobileAds|UserMessagingPlatform|Ad\s+privacy\s+choices|광고\s*개인정보\s*설정|広告のプライバシー設定|Privacidad\s+de\s+los\s+anuncios|Datenschutz\s+bei\s+Werbung|廣告隱私設定|reporting\s+ads|광고\s*신고|広告の報告|denuncia\s+de\s+anuncios|Anzeigen\s+melden|廣告檢舉|\[\[AD_DATA_TABLE\]\])/i;
const RANKRAIL_521_RE = /\b(?:Toplify|Astro|Sensor\s+Tower|AppTweak|Appfigures|DeepL|data\.ai|AppMagic|MobileAction|AppRadar)\b/i;
const RANKRAIL_PROMO_RE = /(무료|\bfree\b|無料|gratis|gratuito|kostenlos|免費|\$0|0원)/i;
const RANKRAIL_OLD_EMAIL_RE = /whchoi000@gmail\.com/i;
const PLAYSLATE_521_RE = /\b(?:TacticalPad|Coach\s+Tactic\s+Board|The\s+Hoops\s+Geek|Keynote|FIFA|NBA|FIBA|IHF|FIVB|IIHF|FIH|NHL|KakaoTalk|WhatsApp|Reels|Shorts)\b/i;
const PLAYSLATE_PROMO_RE = /(무료|\bfree\b|無料|gratis|gratuito|kostenlos|免費|할인|\bdiscount\b|\$)/i;
const PLAYSLATE_OLD_EMAIL_RE = /whchoi000@gmail\.com/i;
const STUDIO_PROMO_COPY_RE = /(무료|\bfree\b|無料|gratis|gratuito|kostenlos|免費|구독\s*없음|엔지니어링\s*원칙|공예|정직한|만듦새|#principles)/i;
const XSS_RE = /innerHTML|outerHTML|insertAdjacentHTML|document\.write/i;

// App #23 rename (Krimpo -> Kasom Compress): one rule per old page, each matching with and without the trailing slash.
const KRIMPO_REDIRECTS = new Map(
  ["", "ko/", "ja/", "es/", "de/", "zh-hant/", "privacy/", "ko/privacy/", "support/", "ko/support/"].map((sub) => [
    `/krimpo/${sub}`.slice(0, -1) + "{,/}",
    `/kasom-compress/${sub}`,
  ])
);
// Allowed leftover: the saved theme preference key.
const KRIMPO_ALLOWED_RE = /"krimpo-theme"/g;
// Version 1.0 ships without purchases or subscriptions.
const KASOM_COMPRESS_PAYMENT_RE = /(StoreKit|in-app\s+purchase|restore\s+purchases|subscription|인앱\s*결제|결제|구독|구매\s*복원)/i;

const errors = [];
const warnings = [];

const HUB_PAGES = LANG_SEGS.map((l) => (l.seg ? `${l.seg}/index.html` : "index.html"));
const EXPECTED_HUB_H1 = {
  "index.html": "Small software for everyday life.",
  "ko/index.html": "일상을 위한 작은 소프트웨어.",
  "ja/index.html": "日々のための小さなソフトウェア。",
  "es/index.html": "Pequeño software para el día a día.",
  "de/index.html": "Kleine Software für den Alltag.",
  "zh-hant/index.html": "日常裡的小巧軟體。",
};
const APP_LANDING_PAGES = APP_SLUGS.flatMap((slug) =>
  LANG_SEGS.map((l) => (l.seg ? `${slug}/${l.seg}/index.html` : `${slug}/index.html`))
);
const PRIVACY_SUPPORT_PAGES = APP_SLUGS.flatMap((slug) => {
  if (SIX_LANG_POLICY_SLUGS.includes(slug)) {
    return LANG_SEGS.flatMap((l) => [
      l.seg ? `${slug}/${l.seg}/privacy/index.html` : `${slug}/privacy/index.html`,
      l.seg ? `${slug}/${l.seg}/support/index.html` : `${slug}/support/index.html`,
    ]);
  }
  return [
    `${slug}/privacy/index.html`,
    `${slug}/ko/privacy/index.html`,
    ...(TERMS_SLUGS.includes(slug) ? [`${slug}/terms/index.html`, `${slug}/ko/terms/index.html`] : []),
    `${slug}/support/index.html`,
    `${slug}/ko/support/index.html`,
  ];
});

const SIX_LANG_POLICY_PAGES = SIX_LANG_POLICY_SLUGS.flatMap((slug) =>
  LANG_SEGS.flatMap((l) => [
    l.seg ? `${slug}/${l.seg}/privacy/index.html` : `${slug}/privacy/index.html`,
    l.seg ? `${slug}/${l.seg}/support/index.html` : `${slug}/support/index.html`,
  ])
);

const RANKRAIL_TOOL_PAGES = RANKRAIL_TOOL_SLUGS.flatMap((tool) =>
  LANG_SEGS.map((l) =>
    l.seg ? `rankrail/${l.seg}/tools/${tool}/index.html` : `rankrail/tools/${tool}/index.html`
  )
);

const PLAYSLATE_TOOL_PAGES = PLAYSLATE_TOOL_SLUGS.flatMap((tool) =>
  LANG_SEGS.map((l) =>
    l.seg ? `playslate/${l.seg}/tools/${tool}/index.html` : `playslate/tools/${tool}/index.html`
  )
);

// Web tool without a released app: six pages, no privacy/support/screenshots of its own.
const KASOM_COMPARE_PAGES = LANG_SEGS.map((l) => (l.seg ? `kasom-compare/${l.seg}/index.html` : "kasom-compare/index.html"));
const KASOM_MAIL_PAGES = LANG_SEGS.map((l) => (l.seg ? `kasom-mail/${l.seg}/index.html` : "kasom-mail/index.html"));

const REQUIRED_PAGES = [
  ...HUB_PAGES,
  ...APP_LANDING_PAGES,
  ...PRIVACY_SUPPORT_PAGES,
  ...RANKRAIL_TOOL_PAGES,
  ...PLAYSLATE_TOOL_PAGES,
  ...KASOM_COMPARE_PAGES,
  ...KASOM_MAIL_PAGES,
];
const SIX_LANG_PAGE_SET = new Set([
  ...HUB_PAGES,
  ...APP_LANDING_PAGES,
  ...SIX_LANG_POLICY_PAGES,
  ...RANKRAIL_TOOL_PAGES,
  ...PLAYSLATE_TOOL_PAGES,
  ...KASOM_COMPARE_PAGES,
  ...KASOM_MAIL_PAGES,
]);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const allFiles = walk(ROOT);
const htmlFiles = allFiles.filter((f) => f.endsWith(".html")).sort();
// Vendored libraries are checked by hash (section 9), not by the copywriting and code rules.
const VENDOR_DIRS = ["kasom-compare", "kasom-redact", "kasom-mail"].map((slug) => path.join(ROOT, slug, "assets", "vendor"));
const isVendor = (f) => VENDOR_DIRS.some((dir) => f.startsWith(dir + path.sep));
const jsFiles = allFiles.filter((f) => f.endsWith(".js") && !isVendor(f)).sort();
const textFiles = allFiles.filter((f) => !isVendor(f) && /\.(html|css|xml|txt|md|mjs|js|json)$/i.test(f));

// 1. Global SOP policy audit across Firebase Hosting public/
for (const f of textFiles) {
  const rel = path.relative(ROOT, f);
  const content = fs.readFileSync(f, "utf8");
  if (FORBIDDEN_RE.test(content)) {
    errors.push(`Forbidden unowned domain found in ${rel}`);
  }
  if (rel.startsWith("krimpo/") || /krimpo/i.test(content.replace(KRIMPO_ALLOWED_RE, ""))) {
    errors.push(`Old app name Krimpo found in firebase-hosting/public/${rel}`);
  }
  if (LEGACY_DOMAIN_RE.test(content)) {
    errors.push(`Legacy devluce.github.io reference found in firebase-hosting/public/${rel}`);
  }
  if (FORBIDDEN_CONTENT_RE.test(content)) {
    errors.push(`Forbidden FAQPage/TableTin/TwinSpool reference found in firebase-hosting/public/${rel}`);
  }
  if (TRADEMARK_RE.test(content)) {
    errors.push(`Forbidden third-party trademark found in firebase-hosting/public/${rel}`);
  }
  if (MEDICAL_141_RE.test(content)) {
    errors.push(`Forbidden Apple 1.4.1 medical claim found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("glazesort/") || HUB_PAGES.includes(rel)) && STRICT_MEDICAL_RE.test(content)) {
    errors.push(`Forbidden strict Apple 1.4.1 medical term found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("akefuda/") && AKEFUDA_4PLUS_RE.test(content)) {
    errors.push(`Forbidden 4+/G alcohol/wagering term found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("numdraft/") || HUB_PAGES.includes(rel)) && NUMDRAFT_521_RE.test(content)) {
    errors.push(`Forbidden Apple 5.2.1 exam trademark found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("notegrand/") || HUB_PAGES.includes(rel)) && NOTEGRAND_521_RE.test(content)) {
    errors.push(`Forbidden NoteGrand third-party trademark found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("reelyn/") || HUB_PAGES.includes(rel)) && REELYN_521_RE.test(content)) {
    errors.push(`Forbidden Reelyn Apple 5.2.1 trademark or gambling term found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("skuro/") || HUB_PAGES.includes(rel)) && SKURO_521_RE.test(content)) {
    errors.push(`Forbidden Skuro Apple 5.2.1 trademark found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("skuro/") && SKURO_IPHONE_RE.test(content)) {
    errors.push(`Forbidden iPhone trademark found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("clovri/") || HUB_PAGES.includes(rel)) && CLOVRI_521_RE.test(content)) {
    errors.push(`Forbidden Clovri Apple 5.2.1 trademark found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("celrik/") || HUB_PAGES.includes(rel)) && CELRIK_521_RE.test(content)) {
    errors.push(`Forbidden Celrik Apple 5.2.1 trademark found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("kasom-compress/") && KASOM_COMPRESS_PAYMENT_RE.test(content)) {
    errors.push(`Forbidden purchase/subscription wording found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("kasom-compress/") || HUB_PAGES.includes(rel)) && KASOM_COMPRESS_521_RE.test(content)) {
    errors.push(`Forbidden Kasom Compress Apple 5.2.1 trademark found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("kogvel/") || HUB_PAGES.includes(rel)) && KOGVEL_521_RE.test(content)) {
    errors.push(`Forbidden Kogvel Apple 5.2.1 trademark found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("cutlo/") || HUB_PAGES.includes(rel)) && CUTLO_521_RE.test(content)) {
    errors.push(`Forbidden Cutlo Apple 5.2.1 trademark found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("pokbi/") || HUB_PAGES.includes(rel)) && POKBI_521_RE.test(content)) {
    errors.push(`Forbidden Pokbi Apple 5.2.1 trademark found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("floor2d/") || HUB_PAGES.includes(rel)) && FLOOR2D_521_RE.test(content)) {
    errors.push(`Forbidden Floor2D Apple 5.2.1 competitor trademark found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("floor2d/") && FLOOR2D_PROMO_RE.test(content)) {
    errors.push(`Forbidden promo/discount/free wording found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("invopdf/") || HUB_PAGES.includes(rel)) && INVOPDF_521_RE.test(content)) {
    errors.push(`Forbidden InvoPDF competitor trademark found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("invopdf/") && INVOPDF_PROMO_RE.test(content)) {
    errors.push(`Forbidden promo/free wording found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("invopdf/") && INVOPDF_EXT_FONT_RE.test(content)) {
    errors.push(`Forbidden external CDN font reference found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("stanch/") || HUB_PAGES.includes(rel)) && STANCH_521_RE.test(content)) {
    errors.push(`Forbidden Stanch competitor name found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("stanch/") && STANCH_OVERCLAIM_RE.test(content)) {
    errors.push(`Forbidden Stanch bypass overclaim found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("stanch/") && STANCH_ANDROID_RE.test(content)) {
    errors.push(`Forbidden Android/Google Play reference on iOS-only Stanch page ${rel}`);
  }
  if (rel.startsWith("stanch/") && STANCH_ANALYTICS_RE.test(content)) {
    errors.push(`Forbidden analytics script on privacy-sensitive Stanch page ${rel}`);
  }
  if (rel.startsWith("stanch/") && INVOPDF_EXT_FONT_RE.test(content)) {
    errors.push(`Forbidden external CDN font reference on Stanch page ${rel}`);
  }
  if (rel.startsWith("stanch/") && STANCH_PAID_RE.test(content)) {
    errors.push(`Forbidden hardcoded price/trial promo copy found on Stanch page ${rel}`);
  }
  if (rel.startsWith("stanch/") && STANCH_STALE_AD_RE.test(content)) {
    errors.push(`Stale AdMob / UMP / ad-reporting marker found on Stanch page ${rel}`);
  }
  const isTier1Iap = TIER1_IAP_SLUGS.some((s) => rel.startsWith(`${s}/`));
  if (isTier1Iap && TIER1_NO_ADS_RE.test(content)) {
    errors.push(`Stale AdMob / rewarded-ad / banner-ad / expo-iap reference found on Tier 1 IAP page ${rel}`);
  }
  if ((rel.startsWith("rankrail/") || HUB_PAGES.includes(rel)) && RANKRAIL_521_RE.test(content)) {
    errors.push(`Forbidden Rankrail third-party trademark found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("rankrail/") && RANKRAIL_PROMO_RE.test(content)) {
    errors.push(`Forbidden price/free wording found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("rankrail/") && RANKRAIL_OLD_EMAIL_RE.test(content)) {
    errors.push(`Forbidden legacy email whchoi000@gmail.com found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("rankrail/") && /&amp;(?:amp|middot|lt|gt|quot|nbsp);/i.test(content)) {
    errors.push(`Double-escaped HTML entity found in firebase-hosting/public/${rel}`);
  }
  if ((rel.startsWith("playslate/") || HUB_PAGES.includes(rel)) && PLAYSLATE_521_RE.test(content)) {
    errors.push(`Forbidden Playslate competitor/league trademark found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("playslate/") && PLAYSLATE_PROMO_RE.test(content)) {
    errors.push(`Forbidden price/free/discount wording found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("playslate/") && PLAYSLATE_OLD_EMAIL_RE.test(content)) {
    errors.push(`Forbidden legacy email whchoi000@gmail.com found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("playslate/") && /apps\.apple\.com/i.test(content)) {
    errors.push(`Forbidden fake/unreleased App Store link found in firebase-hosting/public/${rel}`);
  }
  if (rel.startsWith("playslate/") && /\b(?:ATT|IDFA)\b/.test(content)) {
    errors.push(`Forbidden literal ATT/IDFA string found in firebase-hosting/public/${rel}`);
  }
  if (SIX_LANG_PAGE_SET.has(rel) && STUDIO_PROMO_COPY_RE.test(content)) {
    errors.push(`Forbidden promo/principles copy found in firebase-hosting/public/${rel}`);
  }
  // Free-tier (non-Tier-1) apps and Studio Hub keep strict zero-IAP/Pro policy;
  // The 9 Tier 1 Subscription/IAP apps (Hybrid Standard Option A, 2026-12-26) use StoreKit 2 or RevenueCat with 0 AdMob.
  if (!isTier1Iap) {
    if (GLOBAL_IAP_RE.test(content)) {
      errors.push(`Forbidden IAP/subscription/paid/premium phrase found in firebase-hosting/public/${rel}`);
    }
    // Strict standalone "pro" check on non-German HTML pages (German "pro" = preposition "per")
    if (f.endsWith(".html") && !rel.startsWith("de/") && !rel.includes("/de/")) {
      const stripped = content.replace(/<script[\s\S]*?<\/script>/gi, "");
      if (STRICT_PRO_RE.test(stripped)) {
        errors.push(`Forbidden standalone "Pro" term found in non-DE page ${rel}`);
      }
    }
  }
}

// 2. Root files, exact app-ads.txt SHA-256 & required 156 HTML pages check
for (const reqFile of [
  "app-ads.txt",
  "robots.txt",
  "sitemap.xml",
  "sitemap-live.xml",
  "index.html",
  "studio.css",
  "studio-shared.css",
  "studio-lang.js",
  "studio-analytics.js",
  "studio-hub.js",
  "favicon.svg",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "icon-512.png",
  "assets/og/og-studio-ko-v3.png",
  "assets/og/og-studio-en-v3.png",
]) {
  const fp = path.join(ROOT, reqFile);
  if (!fs.existsSync(fp)) {
    errors.push(`Missing required Firebase Hosting file: ${reqFile}`);
  } else if (fs.statSync(fp).size === 0) {
    errors.push(`Required Firebase Hosting file is empty: ${reqFile}`);
  }
}

const appAdsBuf = fs.readFileSync(path.join(ROOT, "app-ads.txt"));
const appAdsSha = crypto.createHash("sha256").update(appAdsBuf).digest("hex");
if (appAdsSha !== EXPECTED_APP_ADS_SHA256) {
  errors.push(`app-ads.txt SHA-256 mismatch: expected ${EXPECTED_APP_ADS_SHA256}, got ${appAdsSha}`);
}
if (!appAdsBuf.toString("utf8").includes("google.com, pub-2052076226310474, DIRECT, f08c47fec0942fa0")) {
  errors.push("firebase-hosting/public/app-ads.txt missing AdMob publisher line");
}

const fbRobots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
if (!fbRobots.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`)) {
  errors.push("firebase-hosting/public/robots.txt missing Firebase Hosting sitemap URL");
}
if (!fbRobots.includes(`Sitemap: ${SITE_ORIGIN}/sitemap-live.xml`)) {
  errors.push("firebase-hosting/public/robots.txt missing Firebase Hosting sitemap-live.xml URL");
}

for (const reqPage of REQUIRED_PAGES) {
  if (!fs.existsSync(path.join(ROOT, reqPage))) {
    errors.push(`Missing required HTML page: ${reqPage}`);
  }
}

function resolveInternalPath(urlPath, fromFile) {
  const clean = urlPath.split("#")[0].split("?")[0];
  if (!clean) return true;
  const target = clean.startsWith("/")
    ? path.join(ROOT, clean.slice(1))
    : path.resolve(path.dirname(fromFile), clean);
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  if (fs.existsSync(path.join(target, "index.html"))) return true;
  return false;
}

function expectedCanonicalFor(rel) {
  return rel === "index.html"
    ? `${SITE_ORIGIN}/`
    : `${SITE_ORIGIN}/${rel.replace(/index\.html$/, "")}`;
}

function expectedHtmlLangFor(rel) {
  if (rel.startsWith("ko/") || rel.includes("/ko/")) return "ko";
  if (rel.startsWith("ja/") || rel.includes("/ja/")) return "ja";
  if (rel.startsWith("es/") || rel.includes("/es/")) return "es";
  if (rel.startsWith("de/") || rel.includes("/de/")) return "de";
  if (rel.startsWith("zh-hant/") || rel.includes("/zh-hant/")) return "zh-Hant";
  return "en";
}

function checkJsonLdUrls(node, rel, file) {
  if (typeof node === "string") {
    if (node.startsWith(SITE_ORIGIN)) {
      const localPath = node.slice(SITE_ORIGIN.length) || "/";
      if (!resolveInternalPath(localPath, file)) {
        errors.push(`${rel}: JSON-LD site URL does not resolve locally: ${node}`);
      }
    }
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) checkJsonLdUrls(item, rel, file);
    return;
  }
  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (k === "@id") continue;
      checkJsonLdUrls(v, rel, file);
    }
  }
}

// 3. HTML checks & hreflang graph collection
let jsonLdCount = 0;
let imgCount = 0;
const hreflangGraph = new Map(); // canonicalUrl -> Map(hreflang -> targetUrl)

for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file);
  const html = fs.readFileSync(file, "utf8");
  if (/^google[a-f0-9]+\.html$/i.test(rel)) {
    const expectedLine = `google-site-verification: ${rel}`;
    if (html.trim() !== expectedLine) {
      errors.push(`${rel}: GSC verification file mismatch (expected "${expectedLine}")`);
    }
    continue;
  }
  const isSixLang = SIX_LANG_PAGE_SET.has(rel);
  const expectedCanon = expectedCanonicalFor(rel);

  // <html lang="..."> exact check
  const expectedLang = expectedHtmlLangFor(rel);
  const htmlLangMatch = html.match(/<html\s+lang="([^"]+)"/i);
  if (!htmlLangMatch || htmlLangMatch[1] !== expectedLang) {
    errors.push(`${rel}: expected <html lang="${expectedLang}">, got ${htmlLangMatch ? htmlLangMatch[1] : "missing"}`);
  }

  // Meta title length check
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch) {
    errors.push(`${rel}: missing <title>`);
  } else {
    const titleText = titleMatch[1].replace(/&amp;/g, "&").trim();
    if (titleText.length > 60) {
      errors.push(`${rel}: <title> exceeds 60 chars (${titleText.length}): ${titleText}`);
    }
  }

  // Meta description length check
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch) {
    errors.push(`${rel}: missing meta description`);
  } else {
    const descText = descMatch[1].replace(/&amp;/g, "&").trim();
    if (descText.length > 155) {
      errors.push(`${rel}: meta description exceeds 155 chars (${descText.length}): ${descText}`);
    }
  }

  // Canonical exact check
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch) {
    errors.push(`${rel}: missing canonical link`);
  } else if (canonMatch[1] !== expectedCanon) {
    errors.push(`${rel}: canonical mismatch: expected ${expectedCanon}, got ${canonMatch[1]}`);
  }

  // Exact 6-language Hub hero <h1> and OG v3 (1200x630) metadata check
  if (Object.prototype.hasOwnProperty.call(EXPECTED_HUB_H1, rel)) {
    const expectedTagline = EXPECTED_HUB_H1[rel];
    const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const actualH1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, "").trim() : "";
    if (actualH1 !== expectedTagline) {
      errors.push(`${rel}: expected hub <h1> "${expectedTagline}", got "${actualH1}"`);
    }
    const expectedOgImg =
      rel === "ko/index.html"
        ? `${SITE_ORIGIN}/assets/og/og-studio-ko-v3.png`
        : `${SITE_ORIGIN}/assets/og/og-studio-en-v3.png`;
    const hubMetaChecks = [
      ["og:image", `<meta\\s+property="og:image"\\s+content="${expectedOgImg}"`],
      ["twitter:image", `<meta\\s+name="twitter:image"\\s+content="${expectedOgImg}"`],
      ["og:image:width=1200", `<meta\\s+property="og:image:width"\\s+content="1200"`],
      ["og:image:height=630", `<meta\\s+property="og:image:height"\\s+content="630"`],
      ["og:image:type=image/png", `<meta\\s+property="og:image:type"\\s+content="image/png"`],
      ["twitter:card=summary_large_image", `<meta\\s+name="twitter:card"\\s+content="summary_large_image"`],
    ];
    for (const [label, pattern] of hubMetaChecks) {
      if (!new RegExp(pattern, "i").test(html)) {
        errors.push(`${rel}: missing or mismatched hub OG v3 tag (${label})`);
      }
    }
    for (const [attr, name] of [
      ["property", "og:title"],
      ["property", "og:description"],
      ["name", "twitter:title"],
      ["name", "twitter:description"],
    ]) {
      const m = html.match(new RegExp(`<meta\\s+${attr}="${name}"\\s+content="([^"]+)"`, "i"));
      if (!m) {
        errors.push(`${rel}: missing hub meta ${name}`);
      } else {
        const val = m[1];
        if (!val.includes(expectedTagline)) {
          errors.push(`${rel}: hub ${name} missing tagline "${expectedTagline}" (got "${val}")`);
        }
        if (/(매일 쓰는 앱|무료|\bfree\b)/i.test(val)) {
          errors.push(`${rel}: hub ${name} contains legacy/forbidden phrase: "${val}"`);
        }
      }
    }
  }

  // Open Graph checks on all 66 hub & app landing pages
  if (isSixLang) {
    for (const ogProp of ["og:title", "og:description", "og:url", "og:locale"]) {
      if (!new RegExp(`<meta\\s+property="${ogProp}"\\s+content="[^"]+"`, "i").test(html)) {
        errors.push(`${rel}: missing ${ogProp}`);
      }
    }
  }

  // hreflang declarations
  const requiredHreflangs = isSixLang
    ? ["en", "ko", "ja", "es", "de", "zh-Hant", "x-default"]
    : ["en", "ko", "x-default"];
  const pageAlts = new Map();
  for (const lang of requiredHreflangs) {
    const re = new RegExp(`<link\\s+rel="alternate"\\s+hreflang="${lang}"\\s+href="([^"]+)"`, "i");
    const m = html.match(re);
    if (!m) {
      errors.push(`${rel}: missing hreflang="${lang}"`);
    } else {
      const u = m[1];
      if (!u.startsWith(SITE_ORIGIN) || !u.endsWith("/")) {
        errors.push(`${rel}: hreflang="${lang}" URL invalid: ${u}`);
      } else {
        const pathPart = u.slice(SITE_ORIGIN.length);
        if (!resolveInternalPath(pathPart, file)) {
          errors.push(`${rel}: hreflang="${lang}" target does not exist locally: ${u}`);
        }
        pageAlts.set(lang, u);
      }
    }
  }
  hreflangGraph.set(expectedCanon, pageAlts);

  // Shared language auto-detection script & shared stylesheet checks on ALL 156 pages
  const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  if (!headMatch || !headMatch[1].includes('<script src="/studio-lang.js"></script>')) {
    errors.push(`${rel}: missing <script src="/studio-lang.js"></script> in <head>`);
  }
  if (!headMatch || !headMatch[1].includes('<link rel="stylesheet" href="/studio-shared.css" />')) {
    errors.push(`${rel}: missing <link rel="stylesheet" href="/studio-shared.css" /> in <head>`);
  }
  const favSlug = APP_FAVICON_SLUGS.find((s) => rel.startsWith(`${s}/`));
  if (favSlug) {
    for (const tag of [
      `<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/${favSlug}-192.png" />`,
      `<link rel="apple-touch-icon" sizes="512x512" href="/assets/icons/${favSlug}.png" />`,
    ]) {
      if (!headMatch || !headMatch[1].includes(tag)) errors.push(`${rel}: missing ${tag} in <head>`);
    }
    if (headMatch && /href="\/(?:favicon|apple-touch-icon)/.test(headMatch[1])) {
      errors.push(`${rel}: studio favicon must not be mixed with the app favicon`);
    }
  }
  if (!favSlug && !headMatch?.[1].includes('<link rel="icon" type="image/svg+xml" href="/favicon.svg" />')) {
    errors.push(`${rel}: missing Concept A <link rel="icon" type="image/svg+xml" href="/favicon.svg" /> in <head>`);
  }
  if (!favSlug && !headMatch?.[1].includes('<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />')) {
    errors.push(`${rel}: missing Concept A <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" /> in <head>`);
  }

  // Header must NOT contain .lang-switch (relocated to footer utility bar)
  const headerMatch = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i);
  if (headerMatch && /class="[^"]*\blang-switch\b/i.test(headerMatch[1])) {
    errors.push(`${rel}: <header> must not contain .lang-switch (must be in <footer>)`);
  }

  // Footer language switcher check on ALL 156 pages (6-lang on hub/app landings, EN/KO on privacy/support)
  const footerMatch = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i);
  if (!footerMatch) {
    errors.push(`${rel}: missing <footer>`);
  } else {
    const swMatch = footerMatch[1].match(/<nav\s+class="lang-switch lang-switch--footer"[^>]*>([\s\S]*?)<\/nav>/i);
    if (!swMatch) {
      errors.push(`${rel}: missing footer .lang-switch--footer inside <footer>`);
    } else {
      const swBody = swMatch[1];
      if (!/aria-current="page"/.test(swBody)) {
        errors.push(`${rel}: footer .lang-switch missing aria-current="page"`);
      }
      const linkMatches = [...swBody.matchAll(/<a\s+href="([^"]+)"[^>]*data-lang-choice="([^"]+)"/gi)];
      const expectedAltCount = isSixLang ? 5 : 1;
      if (linkMatches.length !== expectedAltCount) {
        errors.push(`${rel}: footer .lang-switch expected ${expectedAltCount} alternate links with data-lang-choice, found ${linkMatches.length}`);
      }
      const expectedLabels = isSixLang
        ? ["English", "한국어", "日本語", "Español", "Deutsch", "繁體中文"]
        : ["English", "한국어"];
      for (const lbl of expectedLabels) {
        if (!swBody.includes(`>${lbl}<`)) {
          errors.push(`${rel}: footer .lang-switch missing label ${lbl}`);
        }
      }
    }
  }

  if (rel.includes("/vs/") || /href="[^"]*\/vs\//i.test(html)) {
    errors.push(`${rel}: contains forbidden /vs/ competitor comparison path or link`);
  }

  // JSON-LD parsing & schema guardrails
  const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = ldRegex.exec(html)) !== null) {
    jsonLdCount++;
    const raw = match[1].trim();
    try {
      const parsed = JSON.parse(raw);
      const serialized = JSON.stringify(parsed);
      if (/aggregateRating/i.test(serialized)) {
        errors.push(`${rel}: JSON-LD contains forbidden aggregateRating`);
      }
      if (/"@type"\s*:\s*"HowTo"/i.test(serialized) && !rel.startsWith("stanch/")) {
        errors.push(`${rel}: JSON-LD contains deprecated HowTo schema`);
      }
      if (/"@type"\s*:\s*"FAQPage"/i.test(serialized)) {
        errors.push(`${rel}: JSON-LD contains forbidden FAQPage schema`);
      }
      if (FORBIDDEN_RE.test(serialized)) {
        errors.push(`${rel}: JSON-LD contains forbidden domain`);
      }
      checkJsonLdUrls(parsed, rel, file);
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD block: ${e.message}`);
    }
  }

  // OpenGraph / Twitter image resolution check
  const ogImgRegex = /<meta\s+(?:property="og:image"|name="twitter:image")\s+content="([^"]+)"/gi;
  let ogMatch;
  while ((ogMatch = ogImgRegex.exec(html)) !== null) {
    const imgUrl = ogMatch[1];
    if (imgUrl.startsWith(SITE_ORIGIN)) {
      const localPath = imgUrl.slice(SITE_ORIGIN.length);
      if (!resolveInternalPath(localPath, file)) {
        errors.push(`${rel}: meta image does not exist locally: ${imgUrl}`);
      }
    }
  }

  // Internal href & src check
  const attrRegex = /\b(href|src)="([^"]+)"/gi;
  let attrMatch;
  while ((attrMatch = attrRegex.exec(html)) !== null) {
    const [, attr, val] = attrMatch;
    if (
      val.startsWith("mailto:") ||
      val.startsWith("tel:") ||
      val.startsWith("crowngrid://") ||
      val.startsWith("loadrack://") ||
      val.startsWith("neatloop://") ||
      val.startsWith("retrohue://") ||
      val.startsWith("blindslot://") ||
      val.startsWith("glazesort://") ||
      val.startsWith("foilclash://") ||
      val.startsWith("akefuda://") ||
      val.startsWith("numdraft://") ||
      val.startsWith("notegrand://") ||
      val.startsWith("reelyn://") ||
      val.startsWith("skuro://") ||
      val.startsWith("clovri://") ||
      val.startsWith("celrik://") ||
      val.startsWith("lodara://") ||
      val.startsWith("krimpo://") ||
      val.startsWith("kogvel://") ||
      val.startsWith("cutlo://") ||
      val.startsWith("pokbi://") ||
      val.startsWith("floor2d://") ||
      val.startsWith("invopdf://") ||
      val.startsWith("stanch://") ||
      val.startsWith("rankrail://") ||
      val.startsWith("playslate://") ||
      val.startsWith("#")
    ) {
      continue;
    }
    if (val.startsWith("http://") || val.startsWith("https://")) {
      if (val.startsWith(SITE_ORIGIN)) {
        const localPath = val.slice(SITE_ORIGIN.length) || "/";
        if (!resolveInternalPath(localPath, file)) {
          errors.push(`${rel}: absolute site ${attr} does not resolve: ${val}`);
        }
      }
      continue;
    }
    if (!resolveInternalPath(val, file)) {
      errors.push(`${rel}: broken internal ${attr}="${val}"`);
    }
  }

  // Check explicit width and height on every <img>
  const imgRegex = /<img\b[^>]*>/gi;
  let imgMatch;
  while ((imgMatch = imgRegex.exec(html)) !== null) {
    imgCount++;
    const tag = imgMatch[0];
    if (!/\bwidth="\d+"/.test(tag) || !/\bheight="\d+"/.test(tag)) {
      errors.push(`${rel}: <img> missing explicit width/height: ${tag.slice(0, 80)}`);
    }
  }
}

// 3.5. True bidirectional hreflang symmetry check
for (const [srcUrl, alts] of hreflangGraph.entries()) {
  for (const [lang, targetUrl] of alts.entries()) {
    if (lang === "x-default") continue;
    const targetAlts = hreflangGraph.get(targetUrl);
    if (!targetAlts) {
      errors.push(`hreflang symmetry: ${srcUrl} -> ${lang} (${targetUrl}) not indexed`);
      continue;
    }
    const backLinks = new Set(targetAlts.values());
    if (!backLinks.has(srcUrl)) {
      errors.push(`hreflang symmetry broken: ${targetUrl} does not link back to ${srcUrl}`);
    }
  }
}

// 4. Verify sitemap.xml URLs exist locally, zero duplicates, cover all 106 required pages
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locRegex = /<loc>([^<]+)<\/loc>/g;
const xhtmlHrefRegex = /xhtml:link[^>]*href="([^"]+)"/g;
const locSet = new Set();
let locTotal = 0;

for (const re of [locRegex, xhtmlHrefRegex]) {
  let m;
  while ((m = re.exec(sitemap)) !== null) {
    const url = m[1].trim();
    if (re === locRegex) {
      locTotal++;
      if (locSet.has(url)) {
        errors.push(`sitemap.xml duplicate <loc>: ${url}`);
      }
      locSet.add(url);
    }
    if (!url.startsWith(SITE_ORIGIN) || !url.endsWith("/")) {
      errors.push(`sitemap.xml URL invalid or missing trailing slash: ${url}`);
      continue;
    }
    const localPath = url.slice(SITE_ORIGIN.length) || "/";
    if (!resolveInternalPath(localPath, path.join(ROOT, "sitemap.xml"))) {
      errors.push(`sitemap.xml URL does not map to local file: ${url}`);
    }
  }
}

for (const reqPage of REQUIRED_PAGES) {
  const expectedUrl = expectedCanonicalFor(reqPage);
  if (!locSet.has(expectedUrl)) {
    errors.push(`sitemap.xml missing required <loc>: ${expectedUrl}`);
  }
}

// 4b. Verify lightweight sitemap-live.xml (Hub + LIVE 3 apps only)
const sitemapLive = fs.readFileSync(path.join(ROOT, "sitemap-live.xml"), "utf8");
const liveLocSet = new Set();
for (const re of [/<loc>([^<]+)<\/loc>/g, /xhtml:link[^>]*href="([^"]+)"/g]) {
  let m;
  while ((m = re.exec(sitemapLive)) !== null) {
    const url = m[1].trim();
    if (re.source.startsWith("<loc>")) {
      if (liveLocSet.has(url)) errors.push(`sitemap-live.xml duplicate <loc>: ${url}`);
      liveLocSet.add(url);
    }
    if (!url.startsWith(SITE_ORIGIN) || !url.endsWith("/")) {
      errors.push(`sitemap-live.xml URL invalid: ${url}`);
      continue;
    }
    const localPath = url.slice(SITE_ORIGIN.length) || "/";
    if (!resolveInternalPath(localPath, path.join(ROOT, "sitemap-live.xml"))) {
      errors.push(`sitemap-live.xml URL does not map to local file: ${url}`);
    }
  }
}
if (liveLocSet.size < 24 || liveLocSet.size > 80) {
  errors.push(`sitemap-live.xml expected 24..80 URLs, got ${liveLocSet.size}`);
}

// 5. Screenshot size check (< 100 KB)
const webpFiles = allFiles.filter((f) => f.endsWith(".webp"));
for (const wf of webpFiles) {
  const bytes = fs.statSync(wf).size;
  if (bytes >= 100 * 1024) {
    errors.push(`Screenshot exceeds 100 KB: ${path.relative(ROOT, wf)} (${(bytes / 1024).toFixed(1)} KB)`);
  }
}

// 6. JS syntax (node --check) & XSS safety audit on EVERY .js file in firebase-hosting/public/
for (const jsPath of jsFiles) {
  const relJs = path.relative(ROOT, jsPath);
  const js = fs.readFileSync(jsPath, "utf8");
  if (XSS_RE.test(js)) {
    errors.push(`${relJs} uses unsafe HTML injection API`);
  }
  try {
    execFileSync(process.execPath, ["--check", jsPath], { stdio: "pipe" });
  } catch (e) {
    errors.push(`${relJs} failed node --check: ${e.message}`);
  }
}

for (const relJs of [
  "crowngrid/challenge.js",
  "loadrack/plate-calc.js",
  "loadrack/routine/routine-fallback.js",
  "studio-analytics.js",
  "peakdeck/peakdeck-engine.js",
  "peakdeck/peakdeck-ui.js",
  "neatloop/neatloop-nl1.js",
  "neatloop/neatloop-ui.js",
  "retrohue/retrohue-engine.js",
  "retrohue/retrohue-ui.js",
  "blindslot/blindslot-decks.js",
  "blindslot/blindslot-engine.js",
  "blindslot/blindslot-ui.js",
  "glazesort/glazesort-engine.js",
  "glazesort/glazesort-ui.js",
  "foilclash/foilclash-engine.js",
  "foilclash/foilclash-ui.js",
  "akefuda/akefuda-engine.js",
  "akefuda/akefuda-ui.js",
  "numdraft/numdraft-engine.js",
  "numdraft/numdraft-ui.js",
  "notegrand/notegrand-audio.js",
  "notegrand/notegrand-ui.js",
  "reelyn/reelyn-engine.js",
  "reelyn/reelyn-ui.js",
  "skuro/skuro-engine.js",
  "skuro/skuro-ui.js",
  "clovri/clovri-engine.js",
  "clovri/clovri-ui.js",
  "celrik/celrik-engine.js",
  "celrik/celrik-ui.js",
  "kasom-compress/kasom-compress-engine.js",
  "kasom-compress/kasom-compress-ui.js",
  "kogvel/kogvel-engine.js",
  "kogvel/kogvel-ui.js",
  "cutlo/cutlo-engine.js",
  "cutlo/cutlo-ui.js",
  "pokbi/pokbi-engine.js",
  "pokbi/pokbi-ui.js",
  "floor2d/floor2d-engine.js",
  "floor2d/floor2d-ui.js",
  "invopdf/invopdf-engine.js",
  "invopdf/invopdf-ui.js",
  "stanch/stanch-calc.js",
  "rankrail/rankrail-landing.js",
  "rankrail/tools/charts/charts.js",
  "rankrail/tools/localizations/localizations.js",
  "rankrail/tools/metadata-linter/metadata-linter.js",
  "playslate/playslate-board.js",
]) {
  const jsPath = path.join(ROOT, relJs);
  if (!fs.existsSync(jsPath)) {
    errors.push(`Missing ${relJs}`);
  } else {
    const js = fs.readFileSync(jsPath, "utf8");
    if (relJs.endsWith("challenge.js") && (!js.includes("textContent") || !js.includes("URLSearchParams"))) {
      errors.push(`${relJs} missing URLSearchParams or safe textContent rendering`);
    }
  }
}

// 7. GitHub Pages root portfolio & 1·2호 zero-downtime HTTP 200 preservation checks
const ghIndex = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
if (/noindex/i.test(ghIndex)) {
  errors.push("Root index.html must not contain noindex");
}
if (!ghIndex.includes('<link rel="canonical" href="https://devluce.github.io/">')) {
  errors.push("Root index.html missing canonical https://devluce.github.io/");
}
if (!ghIndex.includes("https://apps.apple.com/kr/app/id6799967025")) {
  errors.push("Root index.html missing Today Mound App Store URL");
}
if (/(swipeclean|crowngrid|zeroslip|studyblock|piprelic|ricoflux|loadrack|peakdeck|neatloop|twinspool|retrohue|blindslot|glazesort|foilclash|akefuda|numdraft|notegrand|reelyn|skuro|clovri|celrik|krimpo|kasom-compress|kogvel|cutlo|pokbi|floor2d|invopdf|stanch|FAQPage)/i.test(ghIndex)) {
  errors.push("Root index.html must not expose factory/legacy app slugs or FAQPage");
}
const ghRobots = fs.readFileSync(path.join(REPO_ROOT, "robots.txt"), "utf8").trim();
for (const reqLine of [
  "Allow: /",
  "Disallow: /swipeclean/",
  "Disallow: /crowngrid/",
  "Disallow: /zeroslip/",
  "Sitemap: https://devluce.github.io/sitemap.xml",
]) {
  if (!ghRobots.includes(reqLine)) {
    errors.push(`Root robots.txt missing required directive: ${reqLine}`);
  }
}
const ghSitemapPath = path.join(REPO_ROOT, "sitemap.xml");
if (!fs.existsSync(ghSitemapPath)) {
  errors.push("Root sitemap.xml is missing");
} else {
  const ghSitemap = fs.readFileSync(ghSitemapPath, "utf8");
  if (!ghSitemap.includes("<loc>https://devluce.github.io/</loc>")) {
    errors.push("Root sitemap.xml missing https://devluce.github.io/");
  }
  if (/(swipeclean|crowngrid|zeroslip|studyblock|piprelic|ricoflux|loadrack|peakdeck|neatloop|twinspool|retrohue|blindslot|glazesort|foilclash|akefuda|numdraft|notegrand|reelyn|skuro|clovri|celrik|krimpo|kasom-compress|kogvel|cutlo|pokbi|floor2d|invopdf|stanch)/i.test(ghSitemap)) {
    errors.push("Root sitemap.xml must not include legacy or factory app paths");
  }
}
const ghJs = fs.readFileSync(path.join(REPO_ROOT, "portfolio.js"), "utf8");
if (XSS_RE.test(ghJs)) {
  errors.push("Root portfolio.js uses unsafe HTML injection API");
}
for (const legacyPage of [
  "swipeclean/index.html",
  "swipeclean/ko/index.html",
  "swipeclean/privacy/index.html",
  "swipeclean/ko/privacy/index.html",
  "swipeclean/support/index.html",
  "swipeclean/ko/support/index.html",
  "crowngrid/index.html",
  "crowngrid/ko/index.html",
  "crowngrid/privacy/index.html",
  "crowngrid/ko/privacy/index.html",
  "crowngrid/support/index.html",
  "crowngrid/ko/support/index.html",
  "loadrack/index.html",
  "loadrack/privacy/index.html",
  "loadrack/support/index.html",
]) {
  const lp = path.join(REPO_ROOT, legacyPage);
  if (!fs.existsSync(lp)) {
    errors.push(`Missing preserved GitHub Pages guard file: ${legacyPage}`);
  } else {
    const content = fs.readFileSync(lp, "utf8");
    const expectedCanon = `${SITE_ORIGIN}/${legacyPage.replace(/index\.html$/, "")}`;
    if (!content.includes(`<link rel="canonical" href="${expectedCanon}"`)) {
      errors.push(`Preserved page ${legacyPage} missing canonical -> ${expectedCanon}`);
    }
  }
}

// 8. Deep link .well-known & firebase.json verification
const DEEPLINK_APPS = [
  { slug: "crowngrid", pkg: "com.devluce.crowngrid", appId: "79Q32HWWTW.com.devluce.crowngrid" },
  { slug: "loadrack", pkg: "com.devluce.loadrack", appId: "79Q32HWWTW.com.devluce.loadrack" },
  { slug: "blindslot", pkg: "com.devluce.blindslot", appId: "79Q32HWWTW.com.devluce.blindslot" },
  { slug: "glazesort", pkg: "com.devluce.glazesort", appId: "79Q32HWWTW.com.devluce.glazesort" },
  { slug: "ricoflux", pkg: "com.devluce.ricoflux", appId: "79Q32HWWTW.com.devluce.ricoflux" },
];
const ANDROID_ONLY_ASSETLINKS_PKGS = ["com.devluce.numdraft"];
const SHA256_COLON_RE = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;

// 8-1. assetlinks.json validation
const assetlinksPath = path.join(ROOT, ".well-known", "assetlinks.json");
let assetlinksFpCount = 0;
if (!fs.existsSync(assetlinksPath)) {
  errors.push("Missing firebase-hosting/public/.well-known/assetlinks.json");
} else {
  try {
    const assetlinks = JSON.parse(fs.readFileSync(assetlinksPath, "utf8"));
    if (!Array.isArray(assetlinks)) {
      errors.push("assetlinks.json root must be a JSON array");
    } else {
      const seenPkgs = new Set();
      const globalFps = new Set();
      for (const entry of assetlinks) {
        const pkg = entry?.target?.package_name;
        const rels = Array.isArray(entry?.relation) ? entry.relation : [];
        const fps = entry?.target?.sha256_cert_fingerprints;
        if (entry?.target?.namespace !== "android_app" || !pkg) {
          errors.push("assetlinks.json entry missing android_app target or package_name");
          continue;
        }
        if (!rels.includes("delegate_permission/common.handle_all_urls")) {
          errors.push(`assetlinks.json ${pkg} missing delegate_permission/common.handle_all_urls relation`);
        }
        if (seenPkgs.has(pkg)) {
          errors.push(`assetlinks.json duplicate package_name: ${pkg}`);
        }
        seenPkgs.add(pkg);
        if (!Array.isArray(fps) || fps.length === 0) {
          errors.push(`assetlinks.json ${pkg} missing sha256_cert_fingerprints`);
        } else {
          const pkgFps = new Set();
          for (const fp of fps) {
            assetlinksFpCount++;
            if (typeof fp !== "string" || !SHA256_COLON_RE.test(fp)) {
              errors.push(`assetlinks.json ${pkg} invalid SHA-256 fingerprint format: ${fp}`);
            }
            if (pkgFps.has(fp) || globalFps.has(fp)) {
              errors.push(`assetlinks.json duplicate SHA-256 fingerprint: ${fp}`);
            }
            pkgFps.add(fp);
            globalFps.add(fp);
          }
        }
      }
      for (const app of DEEPLINK_APPS) {
        if (!seenPkgs.has(app.pkg)) {
          errors.push(`assetlinks.json missing required package: ${app.pkg}`);
        }
      }
      for (const pkg of ANDROID_ONLY_ASSETLINKS_PKGS) {
        if (!seenPkgs.has(pkg)) {
          errors.push(`assetlinks.json missing required Android-only package: ${pkg}`);
        }
      }
    }
  } catch (e) {
    errors.push(`assetlinks.json invalid JSON: ${e.message}`);
  }
}

// 8-2. apple-app-site-association validation (UTF-8 without BOM, Team ID 79Q32HWWTW, exclude rules)
const aasaPath = path.join(ROOT, ".well-known", "apple-app-site-association");
if (!fs.existsSync(aasaPath)) {
  errors.push("Missing firebase-hosting/public/.well-known/apple-app-site-association");
} else {
  const aasaBuf = fs.readFileSync(aasaPath);
  if (aasaBuf.length >= 3 && aasaBuf[0] === 0xef && aasaBuf[1] === 0xbb && aasaBuf[2] === 0xbf) {
    errors.push("apple-app-site-association must be UTF-8 without BOM");
  }
  try {
    const aasa = JSON.parse(aasaBuf.toString("utf8"));
    const details = aasa?.applinks?.details;
    if (!Array.isArray(details)) {
      errors.push("apple-app-site-association missing applinks.details array");
    } else {
      for (const app of DEEPLINK_APPS) {
        const detail = details.find(
          (d) => (Array.isArray(d?.appIDs) && d.appIDs.includes(app.appId)) || d?.appID === app.appId
        );
        if (!detail) {
          errors.push(`apple-app-site-association missing appID: ${app.appId}`);
          continue;
        }
        const comps = Array.isArray(detail.components) ? detail.components : [];
        const excludedPaths = comps
          .filter((c) => c && c.exclude === true && typeof c["/"] === "string")
          .map((c) => c["/"]);
        for (const reqExclude of [
          `/${app.slug}/privacy`,
          `/${app.slug}/support`,
          `/${app.slug}/*/privacy`,
          `/${app.slug}/*/support`,
        ]) {
          if (!excludedPaths.some((p) => p.startsWith(reqExclude))) {
            errors.push(
              `apple-app-site-association ${app.appId} missing exclude:true rule for ${reqExclude}*`
            );
          }
        }
      }
    }
  } catch (e) {
    errors.push(`apple-app-site-association invalid JSON: ${e.message}`);
  }
}

// 8-3. firebase.json Content-Type: application/json header & zero-redirect check for .well-known
const firebaseJsonPath = path.join(REPO_ROOT, "firebase.json");
if (!fs.existsSync(firebaseJsonPath)) {
  errors.push("Missing root firebase.json");
} else {
  try {
    const fbCfg = JSON.parse(fs.readFileSync(firebaseJsonPath, "utf8"));
    const headerRules = Array.isArray(fbCfg?.hosting?.headers) ? fbCfg.hosting.headers : [];
    for (const wellKnownSrc of [
      "/.well-known/assetlinks.json",
      "/.well-known/apple-app-site-association",
    ]) {
      const rule = headerRules.find((r) => r?.source === wellKnownSrc);
      const hasJsonContentType =
        Array.isArray(rule?.headers) &&
        rule.headers.some(
          (h) =>
            typeof h?.key === "string" &&
            h.key.toLowerCase() === "content-type" &&
            typeof h?.value === "string" &&
            h.value.toLowerCase().includes("application/json")
        );
      if (!hasJsonContentType) {
        errors.push(`firebase.json missing Content-Type: application/json header for ${wellKnownSrc}`);
      }
    }
    if (Array.isArray(fbCfg?.hosting?.redirects)) {
      const allowedRedirects = new Map([
        ["/stanch/en", "/stanch/"],
        ["/stanch/en/", "/stanch/"],
        ["/stanch/en/privacy", "/stanch/privacy/"],
        ["/stanch/en/privacy/", "/stanch/privacy/"],
        ["/stanch/en/support", "/stanch/support/"],
        ["/stanch/en/support/", "/stanch/support/"],
        ...KRIMPO_REDIRECTS,
        ["/kasom-redact/en{,/}", "/kasom-redact/"],
        ["/kasom-mail/en{,/}", "/kasom-mail/"],
      ]);
      for (const rd of fbCfg.hosting.redirects) {
        if (
          !allowedRedirects.has(rd?.source) ||
          allowedRedirects.get(rd.source) !== rd?.destination ||
          rd?.type !== 301
        ) {
          errors.push(`firebase.json unexpected redirect rule (AASA must stay redirect-free): ${JSON.stringify(rd)}`);
        }
      }
      const krimpoSources = fbCfg.hosting.redirects
        .map((r) => r?.source)
        .filter((src) => typeof src === "string" && src.startsWith("/krimpo"));
      if (JSON.stringify(krimpoSources) !== JSON.stringify([...KRIMPO_REDIRECTS.keys()])) {
        errors.push("firebase.json /krimpo -> /kasom-compress/ redirects are incomplete");
      }
      if (!fbCfg.hosting.redirects.some((r) => r?.source === "/stanch/en/" && r?.destination === "/stanch/" && r?.type === 301)) {
        errors.push("firebase.json missing required /stanch/en/ -> /stanch/ 301 redirect");
      }
      if (!fbCfg.hosting.redirects.some((r) => r?.source === "/kasom-redact/en{,/}")) errors.push("firebase.json missing required /kasom-redact/en -> /kasom-redact/ 301 redirect");
      if (!fbCfg.hosting.redirects.some((r) => r?.source === "/kasom-mail/en{,/}")) errors.push("firebase.json missing required /kasom-mail/en -> /kasom-mail/ 301 redirect");
    } else {
      errors.push("firebase.json missing required /stanch/en/ -> /stanch/ 301 redirect");
    }
    if (Array.isArray(fbCfg?.hosting?.rewrites)) {
      const allowedSources = new Set(["/loadrack/routine**", "/loadrack/routine/**"]);
      for (const rw of fbCfg.hosting.rewrites) {
        if (!allowedSources.has(rw?.source) || rw?.destination !== "/loadrack/routine/index.html") {
          errors.push(`firebase.json unexpected rewrite rule: ${JSON.stringify(rw)}`);
        }
      }
    }
  } catch (e) {
    errors.push(`firebase.json invalid JSON: ${e.message}`);
  }
}

// 9. Kasom Compare, Kasom Redact and Kasom Mail: self-hosted only, nothing stored, unmodified vendor files
const KASOM_REDACT_PAGES = [...APP_LANDING_PAGES, ...PRIVACY_SUPPORT_PAGES].filter((p) => p.startsWith("kasom-redact/"));
for (const page of [...KASOM_COMPARE_PAGES, ...KASOM_REDACT_PAGES, ...KASOM_MAIL_PAGES]) {
  const fp = path.join(ROOT, page);
  if (!fs.existsSync(fp)) continue;
  const html = fs.readFileSync(fp, "utf8");
  for (const [, tag] of html.matchAll(/(<(?:script|img|iframe|source)\b[^>]*\bsrc="(?:https?:)?\/\/[^>]*>)/gi)) {
    errors.push(`${page}: external resource not allowed: ${tag}`);
  }
  for (const [tag] of html.matchAll(/<link\b[^>]*\brel="(?:stylesheet|preconnect|preload|modulepreload|dns-prefetch)"[^>]*>/gi)) {
    if (/href="(?:https?:)?\/\//i.test(tag)) errors.push(`${page}: external resource not allowed: ${tag}`);
  }
  if (!/<meta http-equiv="Content-Security-Policy" content="default-src 'none';/.test(html)) errors.push(`${page}: missing Content-Security-Policy`);
  if (/studio-analytics\.js|gtag|data-lang-switcher/.test(html)) errors.push(`${page}: must not load shared analytics or store the language choice`);
}
for (const f of jsFiles.filter((x) => VENDOR_DIRS.some((dir) => x.startsWith(path.dirname(dir) + path.sep)))) {
  if (/localStorage|sessionStorage|document\.cookie|cookieStore|indexedDB|\bcaches\b|storage\.getDirectory|serviceWorker/.test(fs.readFileSync(f, "utf8"))) {
    errors.push(`${path.relative(ROOT, f)}: must not store anything on the device`);
  }
}
for (const dir of VENDOR_DIRS) {
  const sums = path.join(dir, "SHA256SUMS");
  if (!fs.existsSync(sums)) {
    errors.push(`Missing ${path.relative(ROOT, sums)}`);
    continue;
  }
  const listed = new Map(fs.readFileSync(sums, "utf8").trim().split("\n").map((line) => [path.join(dir, line.slice(66)), line.slice(0, 64)]));
  for (const f of allFiles.filter((x) => x.startsWith(dir + path.sep) && !/SHA256SUMS$|VENDOR\.md$/.test(x))) {
    const sum = crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
    if (listed.get(f) !== sum) errors.push(`Vendor file changed or not listed in SHA256SUMS: ${path.relative(ROOT, f)}`);
    listed.delete(f);
  }
  for (const f of listed.keys()) errors.push(`Vendor file listed in SHA256SUMS is missing: ${path.relative(ROOT, f)}`);
}

// 10. Kasom Redact: wording rules (PRD chapter 7), no store claims before release, no counting of any kind
const KASOM_REDACT_WORDS = [
  ["price or promotion wording", /\b(?:free|gratis|gratuit[oa]s?|kostenlos\w*|discount\w*|no subscription|trial|rabatt\w*|descuentos?)\b|무료|無料|免費|체험판|0원|구독\s*없음|할인|특가|割引|折扣|[$€₩¥]\s?\d|\d+[.,]\d\d\s?(?:€|USD|EUR)/i],
  ["an exaggerated privacy claim", /100%\s*automatic|removes?\s*all\s*pii|never\s*misses|모든\s*개인정보.{0,12}자동\s*(?:제거|삭제)|완벽.{0,12}자동\s*감지/i],
  ["an old name", /redact\s*desk|document\s*desk|krimpo/i],
  ["a third-party product", /\b(?:Adobe|Acrobat|PDFgear|PDF\s*Expert|Smallpdf|iLovePDF|Sejda|Foxit|Nitro|Redactable|Preview\.app|CleanShot|ChatGPT|Gemini|Copilot|Tesseract)\b/i],
  ["offers, ratings or FAQ markup", /"offers"|AggregateRating|"Review"|FAQPage|"price"/],
  ["a store link", /apps\.apple\.com|play\.google\.com|\/vs\//],
];
for (const page of KASOM_REDACT_PAGES) {
  const fp = path.join(ROOT, page);
  if (!fs.existsSync(fp)) continue;
  const html = fs.readFileSync(fp, "utf8");
  for (const [what, re] of KASOM_REDACT_WORDS) if (re.test(html)) errors.push(`${page}: contains ${what}: "${html.match(re)[0]}"`);
}
for (const f of jsFiles.filter((x) => x.startsWith(path.join(ROOT, "kasom-redact") + path.sep))) {
  if (/sendBeacon|XMLHttpRequest|WebSocket|EventSource|https?:\/\/|console\./.test(fs.readFileSync(f, "utf8"))) errors.push(`${path.relative(ROOT, f)}: must not send, log, or name another origin`);
}

// 11. Kasom Mail: the mail frame's policy, no outside sources, wording rules
const KASOM_MAIL_CSP =
  "default-src 'none'; script-src 'self'; worker-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://firestore.googleapis.com; base-uri 'none'; form-action 'none'";
for (const page of KASOM_MAIL_PAGES) {
  const fp = path.join(ROOT, page);
  if (!fs.existsSync(fp)) continue;
  const html = fs.readFileSync(fp, "utf8");
  if (!html.includes(`content="${KASOM_MAIL_CSP}"`)) errors.push(`${page}: Content-Security-Policy differs from the reviewed one`);
  if (/<script(?![^>]*\b(?:src=|type="application\/(?:ld\+)?json"))|\son\w+=/i.test(html)) errors.push(`${page}: inline script`);
  if ([...html.matchAll(/hreflang="[^"]+" href="https:/g)].length !== 7) errors.push(`${page}: needs 7 hreflang links`);
  const [what, re] = KASOM_REDACT_WORDS.find(([, r]) => r.test(html.replace(/https:\/\/schema\.org/g, ""))) || [];
  if (what) errors.push(`${page}: contains ${what}: "${html.match(re)[0]}"`);
  // The mail program may be named where file formats are explained, not where the page names itself.
  const names = [/<title>[^<]*/, /<h1>[^<]*/, /<meta name="description"[^>]*/, /<header class="km-top">[\s\S]*?<\/header>/, /<script type="application\/ld\+json">[^<]*/];
  if (names.some((n) => /outlook/i.test(html.match(n)?.[0] || ""))) errors.push(`${page}: a third-party product name in the title, description, heading or structured data`);
}
const mailFrame = path.join(ROOT, "kasom-mail", "assets", "sanitize.js");
if (fs.existsSync(mailFrame) && !fs.readFileSync(mailFrame, "utf8").includes("\"default-src 'none'; img-src data:; style-src 'unsafe-inline';\"")) errors.push("kasom-mail: the frame policy differs from the reviewed one");
if (!/setAttribute\("sandbox", ""\)/.test(fs.readFileSync(path.join(ROOT, "kasom-mail", "assets", "app.js"), "utf8"))) errors.push("kasom-mail: the mail frame must keep an empty sandbox attribute");
for (const f of jsFiles.filter((x) => x.startsWith(path.join(ROOT, "kasom-mail") + path.sep) && !x.endsWith("analytics-cookieless.js"))) {
  if (/sendBeacon|XMLHttpRequest|WebSocket|EventSource|console\.|\beval\b|new Function|\.innerHTML|insertAdjacentHTML|document\.write/.test(fs.readFileSync(f, "utf8"))) errors.push(`${path.relative(ROOT, f)}: must not send, log or insert HTML`);
}

console.log(
  `Checked ${htmlFiles.length} HTML pages, ${jsonLdCount} JSON-LD blocks, ${imgCount} <img> tags, ${locSet.size}/${locTotal} sitemap <loc> entries, ${jsFiles.length} JS files, ${webpFiles.length} WebP screenshots, ${assetlinksFpCount} assetlinks SHA-256 fingerprints, AASA + firebase.json headers, app-ads.txt SHA-256 OK.`
);
if (warnings.length) {
  console.warn("Warnings:\n- " + warnings.join("\n- "));
}
if (errors.length) {
  console.error(`ERRORS (${errors.length}):\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log("ALL STATIC VERIFICATION CHECKS PASSED.");
