/**
 * Arabic direction (round 6: A-01, A-02, A-04). A localized label takes the page's direction and isolates only its
 * Latin runs (`<bdi dir="ltr">`, components/ui/BidiText.astro), so an Arabic phrase that starts with a Latin word
 * ("vLLM يخدم Qwen") never becomes a left-to-right paragraph that reads backwards, and a Latin-only label sits at the
 * start (right) of its Arabic card. Year ranges stay left to right; TOC numbers keep their gap from the label.
 * Checked on the rendered page (DOM order against x positions and computed direction), so it holds whatever the copy.
 */
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";
import { openHood } from "./helpers";

const CASES = ["/ar/work/wakeb-bilingual-chatbot/", "/ar/work/empoweromics-ml/", "/ar/work/logic-controls-website/", "/ar/work/tabaqat-gis/", "/ar/work/sta-tourism-assistants/"];
/** Localized labels of the architecture lists, the component views and the skills section. */
const LABELS = [
  ".arch-list__items > li",
  ".cv-node__t",
  ".cv-node__s",
  ".cv-edges__end",
  ".matrix-list__skill",
  ".matrix th > span",
  ".toolbox .tool > span:first-child",
  ".toolbox__also > bdi",
].join(", ");

interface Label {
  text: string;
  dir: string;
  /** Latin runs (in logical order) that, on one line, sit to the right of the run before them. */
  reversed: boolean;
  /** A Latin-only label: does its run sit at the start (right edge) of a block label? */
  latinOnlyAtStart: boolean | null;
}

const audit = (page: Page) =>
  page.evaluate((sel): Label[] => {
    const out: Label[] = [];
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      if (!el.getClientRects().length) continue;
      const runs = [...el.querySelectorAll<HTMLElement>('bdi[dir="ltr"]')].filter((b) => /[A-Za-z]/.test(b.textContent ?? ""));
      const rects = runs.map((b) => b.getBoundingClientRect());
      let reversed = false;
      for (let i = 1; i < rects.length; i++) if (Math.abs(rects[i]!.top - rects[i - 1]!.top) < 4 && rects[i]!.left > rects[i - 1]!.left) reversed = true;
      const text = (el.textContent ?? "").trim();
      const block = getComputedStyle(el).display === "block";
      const latinOnly = runs.length === 1 && runs[0]!.textContent!.trim() === text;
      out.push({ text, dir: getComputedStyle(el).direction, reversed, latinOnlyAtStart: block && latinOnly ? el.getBoundingClientRect().right - rects[0]!.right < 3 : null });
    }
    return out;
  }, LABELS);

test.describe("Arabic labels read in the page's direction (A-01)", () => {
  for (const path of CASES)
    test(`${path}: no label is auto-directed, and no Latin run reads backwards`, async ({ page }) => {
      await page.goto(path);
      await openHood(page);
      expect(await page.locator("main [dir=auto]").count(), "dir=auto in main").toBe(0);
      expect(await page.locator("main bdi:not([dir])").count(), "bare <bdi> in main").toBe(0);
      const labels = await audit(page);
      expect(labels.length, "labels found").toBeGreaterThan(3);
      for (const l of labels) {
        expect(l.dir, l.text).toBe("rtl");
        expect(l.reversed, l.text).toBe(false);
        if (l.latinOnlyAtStart !== null) expect(l.latinOnlyAtStart, `${l.text} starts at the right`).toBe(true);
      }
    });

  test("Wakeb: in the model row, the first Latin name (in reading order) is the rightmost", async ({ page }) => {
    await page.goto("/ar/work/wakeb-bilingual-chatbot/");
    await openHood(page);
    const row = page.locator(".arch-list__items > li", { hasText: "Qwen" }).filter({ hasText: "vLLM" }).first();
    const order = await row.evaluate((li) => {
      const runs = [...li.querySelectorAll<HTMLElement>('bdi[dir="ltr"]')].filter((b) => /Qwen|vLLM/.test(b.textContent ?? ""));
      return runs.map((b) => b.getBoundingClientRect().left);
    });
    expect(order.length).toBe(2);
    expect(order[0]!).toBeGreaterThan(order[1]!);
  });

  test("dates of a project read in order: the first month on the right, a range of bare years left to right", async ({ page }) => {
    for (const [path, rtl] of [["/ar/work/almajed-sales-assistant/", true], ["/work/almajed-sales-assistant/", false]] as const) {
      await page.goto(path);
      const ends = await page.locator(".case-facts bdi:has(> .nowrap + .nowrap)").first().locator(".nowrap").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().left));
      expect(ends.length, path).toBe(2);
      expect(ends[0]! > ends[1]!, path).toBe(rtl);
    }
  });

  test("/ar/ skills: every skill takes the page's direction, the Latin ones aligned right", async ({ page, isMobile }) => {
    await page.goto("/ar/#skills");
    if (isMobile) await page.locator('[aria-controls="matrix-list"]').click(); // phones fold all but the first group
    expect(await page.locator("#skills [dir=auto]").count()).toBe(0);
    expect(await page.locator("#skills bdi:not([dir])").count()).toBe(0);
    const labels = await audit(page);
    expect(labels.length).toBeGreaterThan(10);
    for (const l of labels) {
      expect(l.dir, l.text).toBe("rtl");
      expect(l.reversed, l.text).toBe(false);
      if (l.latinOnlyAtStart !== null) expect(l.latinOnlyAtStart, `${l.text} starts at the right`).toBe(true);
    }
  });
});

test.describe("ranges and numbers in Arabic (A-02, A-04)", () => {
  test("/ar/: every year range in the hero, the work and the experience reads left to right (2023 – 2027, never 2027 – 2023)", async ({ page }) => {
    await page.goto("/ar/");
    const pairs = await page.evaluate(() => {
      const out: { text: string; ok: boolean }[] = [];
      for (const root of document.querySelectorAll(".hero, #work, #experience, #education")) {
        const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let n: Node | null; (n = walk.nextNode()); ) {
          const t = n as Text;
          if (!(t.parentElement?.getClientRects().length ?? 0)) continue;
          const m = /(\d{4})\s*[–-]\s*(\d{4})/.exec(t.data);
          if (!m) continue;
          const at = (i: number, len: number) => {
            const r = document.createRange();
            r.setStart(t, i);
            r.setEnd(t, i + len);
            return r.getBoundingClientRect();
          };
          const a = at(m.index, 4);
          const b = at(m.index + m[0].length - 4, 4);
          // A bare year range reads left to right; a month range ("سبتمبر 2023 – 2027 (متوقع)") reads right to left
          // like every other month range, its start month and year first (round 7, A-02).
          const monthRange = /[؀-ۿ]\s+$/.test(t.data.slice(0, m.index));
          if (Math.abs(a.top - b.top) < 4) out.push({ text: m[0], ok: monthRange ? a.left > b.left : a.left < b.left });
        }
      }
      return out;
    });
    expect(pairs.length).toBeGreaterThan(2);
    for (const p of pairs) expect(p.ok, p.text).toBe(true);
  });
});

test.describe("whose work it was, on Arabic pages (U 1)", () => {
  test("the line over each title: the logo and name at the right, the years at the left end, nothing cut", async ({ page }) => {
    for (const path of ["/ar/", "/ar/work/"]) {
      await page.goto(path);
      const lines = await page.locator("main .org").evaluateAll((els) =>
        els
          .filter((el) => el.getClientRects().length)
          .map((el) => {
            const box = (sel: string) => el.querySelector(sel)!.getBoundingClientRect();
            const line = el.getBoundingClientRect();
            return {
              text: el.textContent!.trim(),
              dir: getComputedStyle(el).direction,
              cut: el.scrollWidth - el.clientWidth,
              logoFirst: Math.abs(box(".org__logo").right - line.right) < 2 && box(".org__who").right <= box(".org__logo").left,
              yearsLast: box(".org__years").left < box(".org__who").right,
            };
          }),
      );
      expect(lines.length, path).toBeGreaterThanOrEqual(3);
      for (const l of lines) expect(l, l.text).toMatchObject({ dir: "rtl", cut: 0, logoFirst: true, yearsLast: true });
    }
  });
});

test.describe("a Latin word keeps the spaces around it", () => {
  test("no row lays out bare text beside an isolated word: the space between them would vanish", async ({ page }) => {
    for (const path of ["/ar/", "/ar/services/", "/ar/services/ai-chatbots/", "/ar/guides/whatsapp-ai-chatbot-cost/", "/ar/guides/rag-or-text-to-sql/", "/ar/guides/test-arabic-chatbot/", "/ar/work/", "/ar/about/"]) {
      await page.goto(path);
      const glued = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("body :has(> bdi)")]
          .filter((el) => /flex|grid/.test(getComputedStyle(el).display) && [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim()))
          .map((el) => el.textContent!.trim()),
      );
      expect(glued, path).toEqual([]);
    }
  });
});
