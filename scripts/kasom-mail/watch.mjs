/** Watches one page, every frame in it and everything it asks for. */
export async function watch(page, base) {
  const own = new URL(base).host;
  const outside = [];
  const errors = [];
  let dialogs = 0;
  let popups = 0;
  await page.addInitScript(() => {
    if (window !== top) return;
    window.__heard = [];
    addEventListener("message", (e) => typeof e.data === "string" && e.data.startsWith("ran") && window.__heard.push(e.data));
  });
  page.on("dialog", (d) => (dialogs++, d.dismiss().catch(() => {})));
  page.context().on("page", () => popups++);
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("request", (r) => /^(?:https?|wss?):/.test(r.url()) && new URL(r.url()).host !== own && outside.push(r.url()));
  return {
    outside,
    async result() {
      const ran = await page.evaluate(() => [...window.__heard, ...(window.__ran ? ["parent changed"] : [])]).catch(() => ["page was replaced"]);
      return { ran, dialogs, popups, outside, errors };
    },
  };
}
