/** The tools inside the engineering guides: the GPU memory calculator and the request for proposals to copy. */
import { rfpText, rfpWords } from "@content/guides/rfp-template.ts";
import { expect, test } from "./fixtures";

const GPU = { en: "/guides/llm-gpu-calculator/", ar: "/ar/guides/llm-gpu-calculator/" } as const;
const RFP = { en: "/guides/chatbot-rfp-checklist/", ar: "/ar/guides/chatbot-rfp-checklist/" } as const;
const LOCALES = ["en", "ar"] as const;

test.describe("GPU memory calculator", () => {
  for (const locale of LOCALES)
    test(`opens on the guide's example, and follows every field by keyboard (${locale})`, async ({ page }) => {
      await page.goto(GPU[locale]);
      const calc = page.locator("[data-gpu-calc]");
      const total = calc.locator("[data-total]");
      const count = (card: string) => calc.locator(`[data-card="${card}"] [data-count]`);
      await expect(total).toHaveText("75.0");
      await expect(count("rtxpro6000")).toHaveText("1");
      await expect(calc.locator("[data-one]")).toHaveAttribute("data-card", "rtxpro6000");
      await expect(count("a100-h100")).toHaveText("2");
      await expect(count("l40s")).toHaveText("2");

      // Typed in Arabic digits, as many people do.
      await page.locator("#gpu-requests").fill("٤٠");
      await expect(total).toHaveText("115.0");
      await expect(calc.locator("[data-working]")).toHaveText("40 × 2.00 GiB");
      await page.keyboard.press("Tab");
      await expect(page.locator("#gpu-requests")).toHaveValue("40");

      // A half-typed or emptied field leaves the last result.
      await page.locator("#gpu-requests").fill("");
      await expect(total).toHaveText("115.0");

      // A model published in one precision, and a context longer than a model accepts.
      await calc.locator("[data-model]").selectOption("gpt-oss-120b");
      await expect(calc.locator("[data-precision]")).toHaveValue("4");
      await expect(total).toHaveText("89.9");
      await calc.locator("[data-context]").selectOption("131072");
      await calc.locator("[data-model]").selectOption("allam-7b");
      await expect(calc.locator("[data-context]")).toHaveValue("4096");
      await expect(calc.locator("[data-note]")).toContainText("4,096");
    });

  test("another model: the four numbers of its config file", async ({ page }) => {
    await page.goto(GPU.en);
    const calc = page.locator("[data-gpu-calc]");
    await expect(page.locator("#gpu-layers")).toBeHidden();
    await calc.locator("[data-model]").selectOption("other");
    await page.locator("#gpu-params").fill("32.76");
    await page.locator("#gpu-layers").fill("64");
    await calc.locator("[data-precision]").selectOption("16");
    await calc.locator("[data-context]").selectOption("8192");
    await page.locator("#gpu-requests").fill("20");
    // Qwen3-32B typed in by hand gives what its preset gives.
    await expect(calc.locator('[data-part="weights"]')).toHaveText("61.0");
    await expect(calc.locator('[data-part="cache"]')).toHaveText("40.0");
    await page.locator("#gpu-requests").fill("9000");
    await expect(calc.locator('[data-card="l4"] [data-count]')).toHaveText("More than 8");
  });

  test("nothing sticks out on a phone, and the first result needs no JavaScript @desktop-only", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
    const page = await context.newPage();
    for (const locale of LOCALES) {
      await page.goto(GPU[locale]);
      await expect(page.locator("[data-gpu-calc] [data-total]")).toHaveText("75.0");
      const wide = await page.locator("[data-gpu-calc]").evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(wide, locale).toBeLessThanOrEqual(0);
    }
    await context.close();
  });
});

test.describe("request for proposals", () => {
  for (const locale of LOCALES)
    test(`the button copies the whole numbered template (${locale})`, async ({ page, context, browserName }) => {
      test.skip(browserName !== "chromium", "reading the clipboard back needs a permission only Chromium has");
      await context.grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.goto(RFP[locale]);
      await page.locator(".rfp__copy").click();
      await expect(page.locator("#live")).toHaveText(rfpWords.copied[locale]);
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(rfpText(locale));
    });
});
