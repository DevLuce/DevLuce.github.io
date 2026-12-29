/** Screens for the report, from the built-in samples and invented mails only. Usage: KM_BROWSER=webkit node scripts/kasom-mail/capture.mjs */
import fs from "node:fs";
import path from "node:path";
import { asFile, BROWSER, launch, load, mailFrame, openTool, SEGS, SHOTS, startServer } from "./lib.mjs";
import { STATES } from "./states.mjs";

fs.mkdirSync(SHOTS, { recursive: true });
const server = await startServer();
const browser = await launch();
const shot = (page, name) => page.screenshot({ path: path.join(SHOTS, `${BROWSER}-${name}.png`) });
const toMail = (page) => page.evaluate(() => scrollTo(0, document.getElementById("mail").getBoundingClientRect().top + scrollY - 12));
await Promise.all(
  [390, 1280].flatMap((width) =>
    ["light", "dark"].map(async (colorScheme) => {
      const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, colorScheme, deviceScaleFactor: width === 390 ? 2 : 1 });
      for (const seg of SEGS) {
        const page = await context.newPage();
        const name = (what) => `${seg || "en"}-${width}-${colorScheme}-${what}`;
        await openTool(page, server.base, seg);
        await shot(page, name("1-start"));
        await load(page);
        await mailFrame(page);
        await toMail(page);
        await page.waitForTimeout(150);
        await shot(page, name("2-mail"));
        await page.locator("#more").scrollIntoViewIfNeeded();
        await page.evaluate(() => scrollTo(0, 1e6));
        await shot(page, name("3-end"));
        if (seg === "ko") {
          await page.click("#links-title");
          await page.check('[name="view"][value="text"]', { force: true });
          await toMail(page);
          await shot(page, name("4-text-links"));
          await load(page, asFile("a.pdf", "x"));
          await page.evaluate(() => document.getElementById("tool").scrollIntoView());
          await shot(page, name("5-error"));
          await page.setInputFiles("#file", ["견적.eml", "회의.msg", "winmail.dat"].map((n) => asFile(n, "x")));
          await page.evaluate(() => document.getElementById("tool").scrollIntoView());
          await shot(page, name("6-queue"));
        }
        if (width === 390 && colorScheme === "light")
          for (const [state, file] of STATES) {
            const error = await load(page, file);
            await page.waitForTimeout(100);
            await (error ? page.evaluate(() => document.getElementById("tool").scrollIntoView()) : toMail(page));
            await shot(page, name(`7-${state}`));
          }
        await page.close();
      }
    })
  )
);
await browser.close();
server.close();
