/** Firestore rules tests for the km- counters. Emulator only: refuses to run without FIRESTORE_EMULATOR_HOST on this machine.
 *  PATH=/opt/homebrew/opt/openjdk/bin:$PATH firebase emulators:exec --config firebase.firestore.json --only firestore --project demo-kasom-mail \
 *    "node --test scripts/kasom-mail/rules.test.mjs". The kc- block has its own tests in scripts/kasom-compare/rules.test.mjs. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { beforeEach, test } from "node:test";
import { FIELDS as COMPARE_FIELDS, commitBody as compareBody, documentId as compareDay } from "../../firebase-hosting/public/kasom-compare/assets/analytics-cookieless.js";
import { commitBody, documentId, FIELDS } from "../../firebase-hosting/public/kasom-mail/assets/analytics-cookieless.js";

const HOST = process.env.FIRESTORE_EMULATOR_HOST || "";
assert.match(HOST, /^(127\.0\.0\.1|localhost):\d+$/, "run through the Firestore emulator only");
const BASE = `http://${HOST}`;
const DB = "projects/devluce-compare-metrics/databases/(default)";
const DOCS = `${BASE}/v1/${DB}/documents`;
const OWNER = { Authorization: "Bearer owner" }; // emulator admin, skips rules
const today = documentId();
const day = (offset) => documentId(new Date(Date.now() + offset * 86_400_000));

const post = (body, headers = {}) => fetch(`${DOCS}:commit`, { method: "POST", headers: { "Content-Type": "text/plain", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
const name = (id, collection = "public_daily_counters") => `${DB}/documents/${collection}/${id}`;
const transform = (id, fields, collection) => ({ writes: [{ transform: { document: name(id, collection), fieldTransforms: fields.map(([fieldPath, value]) => ({ fieldPath, increment: value })) } }] });
const int = (n) => ({ integerValue: String(n) });
const set = (id, fields, mask) => ({ writes: [{ update: { name: name(id), fields }, ...(mask ? { updateMask: { fieldPaths: mask } } : {}) }] });
const seed = async (id, fields) => assert.equal((await post(set(id, fields), OWNER)).status, 200);
const read = async (id) => (await fetch(`${DOCS}/public_daily_counters/${id}`, { headers: OWNER })).json();
const full = (fields) => Object.fromEntries(fields.map((f) => [f, int(1_000_000)]));
/** The released kc- block already refuses bad writes by running into the limit of 1,000 expressions. The km- block must not. */
const refused = async (response, why = "") => assert.equal(response.status, 403, `${why} ${await response.text()}`);
const denied = async (response, why = "") => {
  const body = await response.text();
  assert.equal(response.status, 403, `${why} ${body}`);
  assert.match(body, /PERMISSION_DENIED/);
  assert.doesNotMatch(body, /maximum of 1000 expressions/, "denied by the rule itself, not by the size limit");
};
const allowed = async (response, why = "") => assert.equal(response.status, 200, `${why} ${await response.text()}`);
const RULES = fs.readFileSync(new URL("../../firestore.rules", import.meta.url), "utf8");

beforeEach(async () => assert.equal((await fetch(`${BASE}/emulator/v1/${DB}/documents`, { method: "DELETE" })).status, 200));

test("the kc- part is unchanged: removing the km- block gives the released file back, byte for byte", () => {
  const start = RULES.indexOf("\n    // Kasom Mail (/kasom-mail/)");
  const end = RULES.indexOf("\n    match /{document=**} {");
  assert.ok(start > 0 && end > start);
  const released = execFileSync("git", ["show", "5ae666e:firestore.rules"], { encoding: "utf8", cwd: new URL("../../", import.meta.url) });
  assert.equal(RULES.slice(0, start) + RULES.slice(end), released);
});

test("client field list and rules field list are identical: 25 keys", () => {
  const block = RULES.slice(RULES.indexOf("function mailFields()"));
  const listed = [...block.slice(0, block.indexOf("];")).matchAll(/'(\w+)'/g)].map((m) => m[1]);
  const checked = [...RULES.matchAll(/mailPlusOne\('(\w+)', changed, before\)/g)].map((m) => m[1]);
  assert.equal(FIELDS.length, 25);
  assert.deepEqual(listed, [...FIELDS]);
  assert.deepEqual(checked, [...FIELDS]);
  assert.equal(new Set(FIELDS).size, 25);
});

test("the real client request creates at 1 and then adds 1, for every field", async () => {
  for (const field of FIELDS) {
    await allowed(await post(commitBody(field)), field);
    await allowed(await post(commitBody(field)), field);
  }
  const { fields } = await read(today);
  assert.deepEqual(fields, Object.fromEntries(FIELDS.map((f) => [f, int(2)]).sort()));
});

test("expression limit: every key of a completely filled document, in both blocks", async () => {
  await seed(today, full(FIELDS));
  for (const f of FIELDS) await allowed(await post(commitBody(f)), f);
  await seed(compareDay(), full(COMPARE_FIELDS));
  for (const f of COMPARE_FIELDS) await allowed(await post(compareBody(f)), f);
  await denied(await post(transform(today, [["pv_fr", int(1)]])));
  await denied(await post(transform(today, [[FIELDS.at(-1), int(2)]])));
  await refused(await post(transform(compareDay(), [[COMPARE_FIELDS.at(-1), int(2)]])));
});

test("keys of the other tool are denied on either document", async () => {
  const onlyCompare = COMPARE_FIELDS.filter((f) => !FIELDS.includes(f));
  const onlyMail = FIELDS.filter((f) => !COMPARE_FIELDS.includes(f));
  assert.ok(onlyCompare.length > 10 && onlyMail.length > 5);
  for (const f of onlyCompare) await denied(await post(transform(today, [[f, int(1)]])), f);
  for (const f of onlyMail) await refused(await post(transform(compareDay(), [[f, int(1)]])), f);
  await seed(today, { pv_en: int(5) });
  await seed(compareDay(), { pv_en: int(5) });
  for (const f of onlyCompare) await denied(await post(transform(today, [[f, int(1)]])), f);
  for (const f of onlyMail) await refused(await post(transform(compareDay(), [[f, int(1)]])), f);
});

for (const [label, value] of [["+2", int(2)], ["0", int(0)], ["negative", int(-1)], ["fraction 1.5", { doubleValue: 1.5 }], ["double 1.0", { doubleValue: 1 }]]) {
  test(`denies increment by ${label}, on create and on update`, async () => {
    await denied(await post(transform(today, [["pv_en", value]])));
    await seed(today, { pv_en: int(5) });
    await denied(await post(transform(today, [["pv_en", value]])));
    assert.deepEqual((await read(today)).fields, { pv_en: int(5) });
  });
}

test("denies other types, jumps, two fields, the same field twice, unknown fields and removed fields", async () => {
  await seed(today, { pv_en: int(5), pv_ko: int(3) });
  for (const v of [{ stringValue: "6" }, { nullValue: null }, { mapValue: { fields: {} } }, { booleanValue: true }, { doubleValue: 6 }, int(7), int(4), int(1_000_000)]) await denied(await post(set(today, { pv_en: v }, ["pv_en"])));
  await denied(await post(transform(today, [["pv_en", int(1)], ["pv_ko", int(1)]])));
  await denied(await post(transform(today, [["pv_en", int(1)], ["pv_en", int(1)]])));
  for (const f of ["pv_fr", "note", "subject", "open_real_pst"]) await denied(await post(transform(today, [[f, int(1)]])));
  await denied(await post(set(today, { pv_en: int(6), pv_ko: int(3), note: { stringValue: "hello" } })));
  await denied(await post(set(today, { pv_en: int(6) })));
  await denied(await post(set(today, {})));
  await denied(await post(set(day(1), { pv_en: { stringValue: "1" } })));
  assert.deepEqual((await read(today)).fields, { pv_en: int(5), pv_ko: int(3) });
});

test("allows yesterday and tomorrow in UTC, denies anything further and every other document name", async () => {
  for (const d of [-1, 0, 1]) await allowed(await post(transform(day(d), [["pv_en", int(1)]])));
  for (const d of [-400, -30, -2, 2, 3, 365]) await denied(await post(transform(day(d), [["pv_en", int(1)]])));
  const iso = today.slice(3);
  const now = new Date();
  const previous = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
  const rolled = `km-${previous.toISOString().slice(0, 8)}${previous.getUTCDate() + now.getUTCDate()}`; // 2026-11-59 is not "today"
  for (const id of [iso, `km-${iso}x`, `km-${iso}-1`, `xkm-${iso}`, `KM-${iso}`, `kx-${iso}`, "km-2026-13-01", "km-0000-00-00", "km-abcd-ef-gh", "km", "test", rolled]) await denied(await post(transform(id, [["open_sample", int(1)]])), id);
  for (const c of ["users", "public_daily_counters_2", `public_daily_counters/${today}/sub`]) await denied(await post(transform("x", [["pv_en", int(1)]], c)));
});

test("denies get, list, query and delete", async () => {
  await seed(today, { pv_en: int(5) });
  await denied(await fetch(`${DOCS}/public_daily_counters/${today}`));
  await denied(await fetch(`${DOCS}/public_daily_counters`));
  await denied(await fetch(`${DOCS}:runQuery`, { method: "POST", body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "public_daily_counters" }] } }) }));
  await denied(await fetch(`${DOCS}/public_daily_counters/${today}`, { method: "DELETE" }));
  await denied(await post({ writes: [{ delete: name(today) }] }));
  assert.deepEqual((await read(today)).fields, { pv_en: int(5) });
});

/* Last: swaps the rules in the emulator to see how close to 1,000 expressions one request comes, and puts them back. */
test("room left before the limit of 1,000 expressions", async (t) => {
  const load = (content) => fetch(`${BASE}/emulator/v1/projects/devluce-compare-metrics:securityRules`, { method: "PUT", body: JSON.stringify({ rules: { files: [{ name: "firestore.rules", content }] } }) });
  // n harmless expressions, in functions of ten so that no single expression becomes too long for the compiler.
  const spend = (n) => {
    const tens = Array.from({ length: Math.ceil(n / 10) }, (_, i) => `function t${i}() { return ${Array(10).fill("true").join(" && ")}; }`);
    const groups = Array.from({ length: Math.ceil(tens.length / 10) }, (_, g) => `function g${g}() { return ${tens.slice(g * 10, g * 10 + 10).map((_, i) => `t${g * 10 + i}()`).join(" && ")}; }`);
    return { functions: [...tens, ...groups].join("\n"), call: groups.map((_, g) => `g${g}()`).join(" && ") || "true" };
  };
  try {
    for (const [what, body, id, fields, mark] of [
      ["km-", commitBody, today, FIELDS, "allow update: if isMailDocument() && "],
      ["kc-", compareBody, compareDay(), COMPARE_FIELDS, "allow update: if "],
    ]) {
      // Adds harmless expressions in front of the real condition until the emulator refuses the largest request.
      let [low, high] = [0, 1200];
      while (high - low > 10) {
        const mid = Math.round((low + high) / 20) * 10;
        const extra = spend(mid);
        const r = await load(RULES.replace("service cloud.firestore {", () => `service cloud.firestore {\n${extra.functions}`).replace(mark, () => `${mark}${extra.call} && `));
        assert.equal(r.status, 200, await r.text());
        await seed(id, full(fields));
        (await post(body(fields.at(-1)))).status === 200 ? (low = mid) : (high = mid);
      }
      t.diagnostic(`${what} last key, full document: about ${low} more "true" fit`);
      assert.ok(low >= 50, "some distance is left");
      assert.ok(high < 1200, "the search did reach the limit, so the limit is really enforced here");
    }
  } finally {
    await load(RULES);
  }
});
