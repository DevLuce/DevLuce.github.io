/* Kasom Mail — anonymous daily counters. Sends one allow-listed field name and "+1", nothing else.
 * No SDK, no cookies, no identifiers, no retries (a lost count is better than a double count).
 * Nothing is stored on the device. What was already counted is known only to the open page, so a reload or a
 * language change starts over. No file name, subject, address or text ever reaches this file.
 */
const HOST = "devluce-studio.web.app";
const DATABASE = "projects/devluce-compare-metrics/databases/(default)";
const ENDPOINT = `https://firestore.googleapis.com/v1/${DATABASE}/documents:commit`;
const BOTS = /bot|crawl|spider|lighthouse|headless/i;
const MAX_PER_PAGE = 60;

const LANGS = ["en", "ko", "ja", "es", "de", "zh"];
/** Must match mailFields() in firestore.rules exactly (scripts/kasom-mail/rules.test.mjs checks it). */
export const FIELDS = Object.freeze([
  ...LANGS.map((l) => `pv_${l}`),
  "pv_direct",
  ...["msg", "tnef", "eml"].map((k) => `open_real_${k}`),
  "open_sample",
  "attach_download",
  "print_pdf",
  "redact_cta_click",
  ...LANGS.map((l) => `mac_click_real_${l}`),
  "mac_click_sample",
  ...["encrypted", "unsupported", "too_large", "parse"].map((k) => `err_${k}`),
]);

export const documentId = (now = new Date()) => `km-${now.toISOString().slice(0, 10)}`;

export const commitBody = (field, now) =>
  JSON.stringify({
    writes: [
      {
        transform: {
          document: `${DATABASE}/documents/public_daily_counters/${documentId(now)}`,
          fieldTransforms: [{ fieldPath: field, increment: { integerValue: "1" } }],
        },
      },
    ],
  });

/** Only the public site counts: localhost, LAN addresses and preview channels never send. */
export function isCountable(win) {
  const { location, navigator } = win;
  return (
    location.protocol === "https:" &&
    location.hostname === HOST &&
    navigator.webdriver !== true &&
    !BOTS.test(navigator.userAgent || "") &&
    new URLSearchParams(location.search).get("dev") !== "1"
  );
}

let sent = 0;
const counted = new Set();

/** True the first time on this page. Marked before sending, so a failed request is never repeated. */
function firstOnPage(key) {
  if (counted.has(key)) return false;
  counted.add(key);
  return true;
}

/** Resolves true only when the counter was accepted. Never throws. */
export async function count(field, { oncePerPage } = {}) {
  try {
    if (!FIELDS.includes(field) || !isCountable(window) || sent >= MAX_PER_PAGE) return false;
    if (oncePerPage && !firstOnPage(oncePerPage)) return false;
    sent++;
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain" }, // avoids a CORS preflight, as the official SDK does
      body: commitBody(field),
      keepalive: true,
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
    });
    return response.ok;
  } catch {
    return false;
  }
}

export function countPageView(langKey) {
  const run = () => {
    if (!isCountable(window)) return;
    if (!firstOnPage("page_view")) return;
    count(`pv_${langKey}`);
    if (document.referrer === "") count("pv_direct");
  };
  if (document.prerendering) document.addEventListener("prerenderingchange", run, { once: true });
  else run();
}
