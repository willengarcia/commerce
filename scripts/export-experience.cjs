// Run from the repository root with the local development server on port 3000.
const { chromium } = require("@playwright/test");
const fs = require("node:fs/promises");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({ channel: "chromium" });
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 1000 },
    });
    await page.goto("http://localhost:3000/experience");
    await page.waitForFunction(
      () => document.querySelector("canvas")?.exportExperienceModel,
    );
    await page.evaluate(() =>
      scrollTo(
        0,
        document.querySelector("[data-experience]").offsetHeight - innerHeight,
      ),
    );
    await page.waitForFunction(
      () => document.querySelector("canvas")?.dataset.progress === "1.0000",
    );
    await page.addStyleTag({
      content:
        '[class*="scene"] {left:0!important;top:0!important;width:100%!important;height:100%!important} header,footer,[class*="copy"],[class*="annotation"],[class*="disclaimer"],nextjs-portal{visibility:hidden!important} html,body,main,[class*="stage"]{background:transparent!important}',
    });
    await page.waitForTimeout(600);
    await fs.mkdir(path.resolve("public/experience"), { recursive: true });
    await page.locator("canvas").screenshot({
      path: path.resolve("public/experience/unboxing-poster.png"),
      omitBackground: true,
    });
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForFunction(
      () => document.querySelector("canvas")?.dataset.progress === "0.0000",
    );
    const bytes = await page.evaluate(async () =>
      Array.from(
        new Uint8Array(
          await document.querySelector("canvas").exportExperienceModel(),
        ),
      ),
    );
    await fs.mkdir(path.resolve("public/models"), { recursive: true });
    await fs.writeFile(
      path.resolve("public/models/platun-unboxing-study.glb"),
      Buffer.from(bytes),
    );
    console.log(
      `Exported original GLB: ${bytes.length} bytes and static poster.`,
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
