import { test, expect } from "@playwright/test";

for (const [width, height] of [
  [360, 800],
  [390, 844],
  [768, 1024],
  [1366, 768],
  [1920, 1080],
]) {
  test(`reversible experience ${width}x${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width: width!, height: height! });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    const requests: string[] = [];
    page.on("request", (r) => requests.push(r.url()));
    await page.goto("/experience");
    await expect(page.locator("canvas")).toHaveAttribute("data-frames", /\d+/, {
      timeout: 60000,
    });
    for (const progress of [0, 0.15, 0.25, 0.5, 0.75, 1]) {
      await page.evaluate(
        (p) =>
          scrollTo(
            0,
            (document.querySelector<HTMLElement>("[data-experience]")!
              .offsetHeight -
              innerHeight) *
              p,
          ),
        progress,
      );
      await expect
        .poll(async () =>
          Number(await page.locator("canvas").getAttribute("data-progress")),
        )
        .toBeCloseTo(progress, 2);
      await page.waitForTimeout(250);
      await page.screenshot({
        path: info.outputPath(`${width}-${progress * 100}.png`),
        animations: "disabled",
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    await expect(
      page.getByRole("link", { name: "Conheça nossa coleção" }),
    ).toHaveAttribute("href", "/search");
    await expect(
      page.getByRole("link", { name: "Ir para a loja" }),
    ).toHaveAttribute("href", "/search");
    await page.evaluate(() => scrollTo(0, 0));
    await expect(page.locator("canvas")).toHaveAttribute("data-lid", "0.0000");
    await page.getByRole("button", { name: "Ir para Revelação" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("[data-experience]")).toHaveAttribute(
      "data-stage",
      "2",
    );
    await page.waitForTimeout(1000);
    const idle = await page.locator("canvas").getAttribute("data-frames");
    await page.waitForTimeout(600);
    expect(await page.locator("canvas").getAttribute("data-frames")).toBe(idle);
    expect(errors).toEqual([]);
    expect(
      requests.filter((r) => /mercadopago|clarity.ms|api\/v1/.test(r)),
    ).toEqual([]);
  });
}
test("reduced motion uses a short static experience", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/experience");
  await expect(page.locator("[data-experience]")).toHaveAttribute(
    "data-mode",
    "reduced",
  );
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Conheça nossa coleção" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollHeight <= innerHeight + 1,
    ),
  ).toBe(true);
  await expect(
    page.locator('img[src$="unboxing-poster.png"]'),
  ).toHaveJSProperty("complete", true);
  await expect(
    page.locator('img[src$="unboxing-poster.png"]'),
  ).toHaveJSProperty("naturalWidth", 1200);
  await page.screenshot({ path: info.outputPath("reduced-motion.png") });
});

for (const [width, height] of [
  [1424, 629],
  [1187, 524],
  [1366, 600],
  [1920, 600],
]) {
  test(`desktop copy stays above chapter controls ${width}x${height}`, async ({
    page,
  }, info) => {
    await page.setViewportSize({ width: width!, height: height! });
    await page.goto("/experience");
    await expect(page.locator("canvas")).toHaveAttribute("data-frames", /\d+/);
    for (const name of ["Curiosidade", "Encantamento", "PLATUN"]) {
      await page
        .getByRole("button", { name: `Ir para ${name}`, exact: true })
        .click();
      await expect(page.locator("[data-experience]")).toHaveAttribute(
        "data-stage",
        name === "Curiosidade" ? "1" : name === "Encantamento" ? "3" : "4",
      );
      await page.waitForTimeout(300);
      const bounds = await page.locator('[class*="copy"]').evaluate((el) => {
        const text = el.getBoundingClientRect(),
          footer = document.querySelector("footer")!.getBoundingClientRect(),
          header = document.querySelector("header")!.getBoundingClientRect();
        return {
          top: text.top,
          bottom: text.bottom,
          headerBottom: header.bottom,
          footerTop: footer.top,
          overflow: el.scrollWidth > el.clientWidth,
        };
      });
      expect(bounds.top).toBeGreaterThanOrEqual(bounds.headerBottom + 8);
      expect(bounds.bottom).toBeLessThan(bounds.footerTop - 12);
      expect(bounds.overflow).toBe(false);
      if (name === "Curiosidade")
        await page.screenshot({
          path: info.outputPath(`${width}x${height}-title.png`),
          animations: "disabled",
        });
    }
  });
}
test("no WebGL and context loss both retain the catalog", async ({
  page,
}, info) => {
  await page.addInitScript(() => {
    const native = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type.startsWith("webgl")) return null;
      return (native as Function).apply(this, [type, ...args]);
    } as typeof native;
  });
  await page.goto("/experience");
  await expect(page.locator("[data-experience]")).toHaveAttribute(
    "data-mode",
    "unavailable",
  );
  await expect(
    page.getByRole("link", { name: "Conheça nossa coleção" }),
  ).toBeVisible();
  await page.screenshot({ path: info.outputPath("no-webgl.png") });
});
test("WebGL context loss exits the long timeline", async ({ page }) => {
  await page.goto("/experience");
  await expect(page.locator("canvas")).toHaveAttribute("data-frames", /\d+/);
  await page
    .locator("canvas")
    .evaluate((c) =>
      c.dispatchEvent(new Event("webglcontextlost", { cancelable: true })),
    );
  await expect(page.locator("[data-experience]")).toHaveAttribute(
    "data-mode",
    "unavailable",
  );
  await expect(page.locator("canvas")).toHaveCount(0);
});
test("motion preference can change during the visit", async ({ page }) => {
  await page.goto("/experience");
  await expect(page.locator("canvas")).toHaveAttribute("data-frames", /\d+/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("canvas")).toHaveAttribute("data-frames", /\d+/);
});
