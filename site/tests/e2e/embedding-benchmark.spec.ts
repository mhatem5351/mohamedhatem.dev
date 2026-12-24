/** The Arabic retrieval chart on the guide "arabic-embedding-models": bars, menu, table, both directions, no JavaScript. */
import { expect, test } from "@playwright/test";
import { CHART_GROUPS, HABITS } from "../../../content/guides/arabic-retrieval-chart.ts";
import { results, signed, typed } from "../../../content/guides/arabic-retrieval-results.ts";

const PATHS = ["/guides/arabic-embedding-models/", "/ar/guides/arabic-embedding-models/"] as const;
const IDS = CHART_GROUPS.flatMap((g) => g.systems);

for (const path of PATHS)
  test.describe(path, () => {
    test("each way of typing shows its own scores, and no data is requested", async ({ page }) => {
      await page.goto(path);
      const chart = page.locator("[data-embedding-benchmark]");
      await chart.scrollIntoViewIfNeeded();
      const calls: string[] = [];
      page.on("request", (r) => ["fetch", "xhr"].includes(r.resourceType()) && !/\/api\/event|cloudflareinsights/.test(r.url()) && calls.push(r.url()));
      for (const h of [...HABITS].reverse()) {
        await chart.locator("[data-habit]").selectOption(h.id);
        await expect(chart.locator("[data-example]")).toHaveText(h.example);
        await expect(chart.locator("[data-note]")).toContainText(results.typing[h.id].questions.toLocaleString("en-US"));
        for (const [i, id] of IDS.entries()) {
          const row = chart.locator(`[data-i="${i}"]`);
          await expect(row.locator("[data-value]")).toHaveText(typed(id, h.id).score.toFixed(3));
          await expect(row.locator("[data-change]")).toHaveText(signed(typed(id, h.id).change[0]));
        }
      }
      expect(calls).toEqual([]);
    });

    test("a bar is as long as its score and starts on the reading side", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const rtl = path.startsWith("/ar/");
      const boxes = await page.locator("[data-embedding-benchmark] [data-i]").evaluateAll((rows) =>
        rows.map((r) => {
          const [t, b, k] = [".eb__track", "[data-bar]", ".eb__tick"].map((s) => r.querySelector(s)!.getBoundingClientRect());
          return { i: Number((r as HTMLElement).dataset.i), track: [t!.left, t!.right], bar: [b!.left, b!.right], tick: (k!.left + k!.right) / 2 };
        }),
      );
      expect(boxes).toHaveLength(IDS.length);
      for (const { i, track, bar, tick } of boxes) {
        const width = track[1]! - track[0]!;
        const t = typed(IDS[i]!, HABITS[0]!.id);
        expect(Math.abs((bar[1]! - bar[0]!) / width - t.score)).toBeLessThan(0.01);
        expect(Math.abs(rtl ? bar[1]! - track[1]! : bar[0]! - track[0]!)).toBeLessThan(1);
        expect(Math.abs((rtl ? track[1]! - tick : tick - track[0]!) / width - t.original)).toBeLessThan(0.015);
      }
    });

    test("the table behind the chart opens and holds every system; the page never scrolls sideways", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 720 });
      await page.goto(path);
      const all = page.locator(".eb__all");
      await all.locator("summary").click();
      await expect(all.locator("tbody tr")).toHaveCount(IDS.length);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    });
  });

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  for (const path of PATHS)
    test(`${path}: the first way of typing and the whole table are in the page`, async ({ page }) => {
      await page.goto(path);
      const chart = page.locator("[data-embedding-benchmark]");
      await expect(chart.locator("[data-habit]")).toBeHidden();
      await expect(chart.locator(".eb__habit")).toBeVisible();
      await expect(chart.locator('[data-i="0"] [data-value]')).toHaveText(typed(IDS[0]!, HABITS[0]!.id).score.toFixed(3));
      expect(await chart.locator('[data-i="0"] [data-bar]').evaluate((b) => b.getBoundingClientRect().width)).toBeGreaterThan(20);
      await chart.locator("summary").click();
      await expect(chart.locator("tbody tr").first()).toBeVisible();
    });
});
