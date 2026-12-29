/** Saves pictures of the finished pages to $KR_SHOTS/screens. Usage: node scripts/kasom-redact/capture.mjs */
import fs from "node:fs";
import path from "node:path";
import { drag, launch, load, openTool, save, SEGS, SHOTS, startServer } from "./lib.mjs";

const out = path.join(SHOTS, "screens");
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const browser = await launch();
for (const [size, options] of [["1280", { viewport: { width: 1280, height: 900 } }], ["390", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }]])
  for (const colorScheme of ["light", "dark"])
    for (const seg of SEGS) {
      if (colorScheme === "dark" && !["", "ko"].includes(seg)) continue;
      const context = await browser.newContext({ ...options, colorScheme, acceptDownloads: true });
      const page = await context.newPage();
      const shot = (n, fullPage = false) => page.screenshot({ path: path.join(out, `${seg || "en"}-${size}-${colorScheme}-${n}.png`), fullPage });
      await openTool(page, server.base, seg);
      for (const img of await page.locator(".kr-shots img").all()) await img.evaluate((i) => ((i.loading = "eager"), i.decode()));
      await shot("1-page", true);
      await load(page);
      for (const i of [0, 1]) await page.locator("#finds input").nth(i).check();
      await drag(page, 0.32, 0.4, 0.62, 0.42);
      await shot("2-edit");
      await page.click("#review-button");
      await shot("3-review");
      await page.click("#review-back");
      await save(page);
      await shot("4-saved");
      if (["", "ko"].includes(seg) && colorScheme === "light")
        for (const p of ["privacy", "support"]) {
          await page.goto(`${server.base}/kasom-redact/${seg ? `${seg}/` : ""}${p}/${seg ? "" : "?lang=en"}`);
          await shot(`5-${p}`, true);
        }
      await context.close();
    }
await browser.close();
server.close();
console.log(`${fs.readdirSync(out).length} pictures in ${out}`);
