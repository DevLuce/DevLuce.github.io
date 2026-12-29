/** Firestore rules tests. Emulator only: refuses to run without FIRESTORE_EMULATOR_HOST on this machine.
 *  JAVA_HOME=/opt/homebrew/opt/openjdk firebase emulators:exec --config firebase.firestore.json \
 *    --only firestore --project demo-kasom-compare "node --test scripts/kasom-compare/rules.test.mjs" */
import assert from "node:assert/strict";
import fs from "node:fs";
import { beforeEach, test } from "node:test";
import { commitBody, documentId, FIELDS } from "../../firebase-hosting/public/kasom-compare/assets/analytics-cookieless.js";

const HOST = process.env.FIRESTORE_EMULATOR_HOST || "";
assert.match(HOST, /^(127\.0\.0\.1|localhost):\d+$/, "run through the Firestore emulator only");
const BASE = `http://${HOST}`;
const DB = "projects/devluce-compare-metrics/databases/(default)";
const DOCS = `${BASE}/v1/${DB}/documents`;
const OWNER = { Authorization: "Bearer owner" }; // emulator admin, skips rules
const DAY = 86_400_000;
const today = documentId();
const day = (offset) => documentId(new Date(Date.now() + offset * DAY));

const post = (body, headers = {}) =>
  fetch(`${DOCS}:commit`, { method: "POST", headers: { "Content-Type": "text/plain", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
const name = (id, collection = "public_daily_counters") => `${DB}/documents/${collection}/${id}`;
const transform = (id, fields, collection) => ({
  writes: [{ transform: { document: name(id, collection), fieldTransforms: fields.map(([fieldPath, value]) => ({ fieldPath, increment: value })) } }],
});
const int = (n) => ({ integerValue: String(n) });
const set = (id, fields, mask) => ({ writes: [{ update: { name: name(id), fields }, ...(mask ? { updateMask: { fieldPaths: mask } } : {}) }] });
const seed = async (id, fields) => assert.equal((await post(set(id, fields), OWNER)).status, 200);
const read = async (id) => (await fetch(`${DOCS}/public_daily_counters/${id}`, { headers: OWNER })).json();
const denied = async (response) => {
  const body = await response.text();
  assert.equal(response.status, 403, body);
  assert.match(body, /PERMISSION_DENIED/);
};
const allowed = async (response) => assert.equal(response.status, 200, await response.text());

beforeEach(async () => {
  const r = await fetch(`${BASE}/emulator/v1/${DB}/documents`, { method: "DELETE" });
  assert.equal(r.status, 200);
});

test("client field list and rules field list are identical", () => {
  const rules = fs.readFileSync(new URL("../../firestore.rules", import.meta.url), "utf8");
  const listed = [...rules.slice(rules.indexOf("return ["), rules.indexOf("];")).matchAll(/'(\w+)'/g)].map((m) => m[1]);
  const checked = [...rules.matchAll(/plusOne\('(\w+)', changed, before\)/g)].map((m) => m[1]);
  assert.deepEqual(listed, [...FIELDS]);
  assert.deepEqual(checked, [...FIELDS]);
  assert.equal(new Set(FIELDS).size, FIELDS.length);
});

test("the real client request creates at 1 and then adds 1, for every field", async () => {
  for (const field of FIELDS) {
    await allowed(await post(commitBody(field)));
    await allowed(await post(commitBody(field)));
  }
  const { fields } = await read(today);
  assert.deepEqual(Object.keys(fields).sort(), [...FIELDS].sort());
  for (const f of FIELDS) assert.deepEqual(fields[f], { integerValue: "2" });
});

for (const [label, value] of [
  ["+2", int(2)],
  ["0", int(0)],
  ["negative", int(-1)],
  ["fraction 1.5", { doubleValue: 1.5 }],
  ["double 1.0", { doubleValue: 1 }],
]) {
  test(`denies increment by ${label}, on create and on update`, async () => {
    await denied(await post(transform(today, [["pv_en", value]])));
    await seed(today, { pv_en: int(5) });
    await denied(await post(transform(today, [["pv_en", value]])));
    assert.deepEqual((await read(today)).fields, { pv_en: int(5) });
  });
}

test("denies strings, null, maps and jumps written directly", async () => {
  await seed(today, { pv_en: int(5) });
  for (const v of [{ stringValue: "6" }, { stringValue: "x" }, { nullValue: null }, { mapValue: { fields: {} } }, { booleanValue: true }, { doubleValue: 6 }, int(7), int(4), int(1000000)]) {
    await denied(await post(set(today, { pv_en: v }, ["pv_en"])));
  }
  await denied(await post(set(day(1), { pv_en: { stringValue: "1" } })));
});

test("denies two fields at once", async () => {
  await denied(await post(transform(today, [["pv_en", int(1)], ["pv_ko", int(1)]])));
  await seed(today, { pv_en: int(5) });
  await denied(await post(transform(today, [["pv_en", int(1)], ["pv_ko", int(1)]])));
});

test("denies the same field twice in one write", async () => {
  await denied(await post(transform(today, [["pv_en", int(1)], ["pv_en", int(1)]])));
});

test("denies unknown fields, alone or beside a valid one", async () => {
  for (const f of ["pv_fr", "note", "interact_real_hwp"]) await denied(await post(transform(today, [[f, int(1)]])));
  await denied(await post(set(today, { pv_en: int(1), note: { stringValue: "hello" } })));
});

test("denies removing or wiping fields", async () => {
  await seed(today, { pv_en: int(5), pv_ko: int(3) });
  await denied(await post(set(today, { pv_en: int(5) })));
  await denied(await post(set(today, { pv_en: int(6) })));
  await denied(await post(set(today, {})));
  await denied(await post(set(today, { pv_en: int(5), pv_ko: int(3) })));
});

test("allows yesterday and tomorrow in UTC, denies anything further", async () => {
  for (const d of [-1, 0, 1]) await allowed(await post(transform(day(d), [["pv_en", int(1)]])));
  for (const d of [-400, -30, -2, 2, 3, 365]) await denied(await post(transform(day(d), [["pv_en", int(1)]])));
  await seed(day(-2), { pv_en: int(5) });
  await denied(await post(transform(day(-2), [["pv_en", int(1)]])));
});

test("denies malformed document ids, including dates that roll over to today", async () => {
  const iso = today.slice(3);
  const now = new Date();
  // e.g. on 29 Dec: 2026-11-59 is 30 Nov + 29 days, which a lenient date parser turns into today.
  const previous = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
  const rolled = `kc-${previous.toISOString().slice(0, 8)}${previous.getUTCDate() + now.getUTCDate()}`;
  for (const id of [iso, `kc-${iso}x`, `kc-${iso}-1`, `xkc-${iso}`, `KC-${iso}`, "kc-2026-13-01", "kc-0000-00-00", "kc-abcd-ef-gh", "kc", "test", rolled]) {
    await denied(await post(transform(id, [["pv_en", int(1)]])));
  }
});

test("denies other collections and subcollections", async () => {
  await denied(await post(transform(today, [["pv_en", int(1)]], "users")));
  await denied(await post(transform(today, [["pv_en", int(1)]], "public_daily_counters_2")));
  await denied(await post(transform("x", [["pv_en", int(1)]], `public_daily_counters/${today}/sub`)));
});

test("denies get, list, query and delete", async () => {
  await seed(today, { pv_en: int(5) });
  await denied(await fetch(`${DOCS}/public_daily_counters/${today}`));
  await denied(await fetch(`${DOCS}/public_daily_counters`));
  await denied(
    await fetch(`${DOCS}:runQuery`, { method: "POST", body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "public_daily_counters" }] } }) })
  );
  await denied(await fetch(`${DOCS}/public_daily_counters/${today}`, { method: "DELETE" }));
  await denied(await post({ writes: [{ delete: name(today) }] }));
  assert.deepEqual((await read(today)).fields, { pv_en: int(5) });
});

test("records how far one commit with many writes can go", async (t) => {
  const one = JSON.parse(commitBody("pv_en")).writes[0];
  const r = await post({ writes: Array(20).fill(one) });
  const status = r.status;
  await r.text();
  const value = status === 200 ? (await read(today)).fields.pv_en.integerValue : "0";
  t.diagnostic(`20 × +1 on one field in a single commit: HTTP ${status}, counter = ${value}`);
});
