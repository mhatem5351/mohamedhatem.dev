import { KEY_PAGES, NOT_FOUND, PAGES } from "./pages";
import { expect, test } from "./fixtures";

const WIDTHS = [320, 360, 390, 768, 1024, 1280, 1440, 1920];

test.describe("no horizontal overflow from 320 to 1920 @desktop-only", () => {
  for (const path of [...new Set([...KEY_PAGES, ...PAGES.filter((p) => !p.includes("/work/") || p.endsWith("/work/")), "/work/wakeb-bilingual-chatbot/", "/ar/work/logic-controls-website/", ...NOT_FOUND])]) {
    test(path, async ({ page }) => {
      const overflow: string[] = [];
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path, { waitUntil: "networkidle" });
        const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
        if (scroll > client) overflow.push(`${width}px: scrollWidth ${scroll} > ${client}`);
      }
      expect(overflow).toEqual([]);
    });
  }
});

test.describe("keyboard", () => {
  test("the skip link is the first tab stop and moves focus to main", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard flows are desktop");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.locator(".skip-link");
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  test("experience trace: the agent roles open on desktop; arrow keys move between rows; opening one closes the others", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard flows are desktop");
    await page.goto("/#experience");
    const rows = page.locator("[data-trace] details.span");
    const count = await rows.count();
    expect(count).toBeGreaterThan(5);
    // Globant (current), Wakeb Data and ArabsStock open by default on desktop (audit HM-30).
    for (const id of ["globant", "wakeb", "arabsstock"]) await expect(page.locator(`[data-trace] details.span--${id}`)).toHaveAttribute("open", "");
    expect(await page.locator("[data-trace] details.span[open]").count()).toBe(3);
    const first = rows.nth(0).locator(":scope > summary");
    await first.focus();
    await page.keyboard.press("ArrowDown");
    await expect(rows.nth(1).locator(":scope > summary")).toBeFocused();
    await page.keyboard.press("End");
    await expect(rows.nth(count - 1).locator(":scope > summary")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(rows.nth(count - 1)).toHaveAttribute("open", "");
    expect(await page.locator("[data-trace] details.span[open]").count()).toBe(1);
    await page.keyboard.press("Home");
    await expect(first).toBeFocused();
  });

  for (const path of ["/", "/services/ai-agents/"]) test(`${path}: the agent graph is one tab stop with arrow-key navigation and an accessible text alternative`, async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard flows are desktop");
    await page.goto(path);
    const graph = page.locator("[data-hero-graph], .hg").first();
    await graph.scrollIntoViewIfNeeded();
    await expect(graph).toBeVisible();
    // The figure carries a text description of the flow (figcaption / sr text / svg desc).
    const described = await graph.evaluate((el) => {
      const svg = el.querySelector("svg");
      return !!(el.closest("figure")?.querySelector("figcaption") || svg?.querySelector("desc") || svg?.getAttribute("aria-label"));
    });
    expect(described).toBe(true);
    const focusable = graph.locator('[tabindex="0"]');
    await expect(focusable).toHaveCount(1);
    await focusable.focus();
    const before = await page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? document.activeElement?.textContent);
    await page.keyboard.press("ArrowRight");
    const after = await page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? document.activeElement?.textContent);
    expect(after).not.toBe(before);
  });
});

test.describe("the header between 64 and 80rem (audit L-03) @desktop-only", () => {
  for (const path of ["/", "/ar/", "/work/arabsstock-assistant/", "/ar/work/arabsstock-assistant/"])
    test(`${path}: the name is whole, the links sit on one line, the header keeps its height`, async ({ page }) => {
      for (const width of [1024, 1100, 1180, 1280, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        const r = await page.evaluate(() => {
          const nav = document.querySelector<HTMLElement>("[data-nav]")!;
          const name = document.querySelector<HTMLElement>(".nav .brand > span:not(.brand__mark):not(.brand__role)")!;
          const role = document.querySelector<HTMLElement>(".nav .brand__role");
          // Lines per link: the distinct line boxes of its text.
          const links = [...document.querySelectorAll<HTMLElement>(".nav__links a")].map((a) => {
            const range = document.createRange();
            range.selectNodeContents(a);
            return new Set([...range.getClientRects()].filter((q) => q.width > 1).map((q) => Math.round(q.top))).size;
          });
          return {
            height: Math.round(nav.getBoundingClientRect().height),
            nameCut: name.scrollWidth > name.clientWidth + 1,
            role: role ? getComputedStyle(role).display !== "none" && role.scrollWidth <= role.clientWidth + 1 : false,
            roleCut: role ? getComputedStyle(role).display !== "none" && role.scrollWidth > role.clientWidth + 1 : false,
            tallest: Math.max(...links),
          };
        });
        expect(r.height, `${width}px`).toBeLessThanOrEqual(66);
        expect(r.nameCut, `${width}px: the name is never ellipsised`).toBe(false);
        expect(r.roleCut, `${width}px: the role shows whole or not at all`).toBe(false);
        expect(r.role, `${width}px: the role shows from 80rem`).toBe(width >= 1280);
        expect(r.tallest, `${width}px: one line per link`).toBe(1);
      }
    });
});

test.describe("home: the order of the page (DESIGN.md 10.0)", () => {
  for (const path of ["/", "/ar/"])
    test(`${path}: the story right after the hero, then the work, then the career, numbered 01 to 09`, async ({ page }) => {
      await page.goto(path);
      const ids = await page.evaluate(() => [...document.querySelectorAll("main > section[id]")].map((s) => s.id));
      expect(ids).toEqual(["top", "story", "work", "what", "experience", "about", "projects", "assistant", "skills", "education", "contact"]);
      expect(await page.locator("main .sec-head__index").allTextContents()).toEqual(["01", "02", "03", "04", "05", "06", "07", "08", "09"]);
      // No services, delivery steps, questions or guides on the home page: they have their own pages.
      await expect(page.locator('main a[href*="/services/"], main a[href*="/guides/"]')).toHaveCount(0);
      // The ids that older links, the CV and the assistant open still land somewhere on this page, once each.
      const cases = ["sta-tourism-assistants", "arabsstock-assistant", "wakeb-bilingual-chatbot", "empoweromics-ml", "gov-bilingual-assistant", "aip-semantic-search", "tabaqat-gis", "almajed-sales-assistant", "bloom-store", "logic-controls-website"];
      for (const id of ["open-to", "craft", ...cases.map((c) => `work-${c}`)]) await expect(page.locator(`[id="${id}"]`), id).toHaveCount(1);
    });

  // The heading block, not the h2 alone: beside a two-line lede (from 64rem) the h2 sits on the lede's last line.
  test("\"Watch my story\" lands on the film's heading, clear of the header", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of ["/", "/ar/"]) {
      await page.goto(path);
      await page.locator(".hero__story").click();
      await expect(page).toHaveURL(/#story$/);
      const at = () => page.evaluate(() => Math.round(document.querySelector(".story-sec__head")!.getBoundingClientRect().top - document.querySelector("[data-nav]")!.getBoundingClientRect().bottom));
      await expect.poll(at, path).toBeGreaterThanOrEqual(4);
      expect(await at(), path).toBeLessThanOrEqual(72);
    }
  });

  test("the header leads with the work and the career, then services, guides and the CV", async ({ page, isMobile }) => {
    test.skip(isMobile, "the links are in the menu there");
    for (const [path, base] of [["/", "/"], ["/ar/", "/ar/"]] as const) {
      await page.goto(path);
      const hrefs = await page.locator(".nav__links a").evaluateAll((els) => els.map((a) => a.getAttribute("href")));
      expect(hrefs).toEqual([`${base}work/`, `${base}about/`, `${base}services/`, `${base}guides/`, `${base}cv/`]);
      await expect(page.locator(".nav__actions a[href^='https://wa.me/']")).toBeVisible();
    }
  });
});

test.describe("work cards (audit H-01, H-02) @desktop-only", () => {
  test("every drawing fits its frame, at every width, on the home page and on /work/", async ({ page }) => {
    for (const path of ["/", "/work/"])
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const out = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>(".drawing")].flatMap((m) => {
            const box = m.getBoundingClientRect();
            const svg = m.querySelector<SVGSVGElement>(":scope > svg")!;
            if (!box.width) return []; // folded on phones
            // The drawing as painted: the viewBox letterboxed into the svg's box (preserveAspectRatio meet).
            const s = svg.getBoundingClientRect();
            const vb = svg.viewBox.baseVal;
            const k = Math.min(s.width / vb.width, s.height / vb.height);
            const left = s.left + (s.width - vb.width * k) / 2;
            const top = s.top + (s.height - vb.height * k) / 2;
            const inside = left >= box.left - 0.5 && top >= box.top - 0.5 && left + vb.width * k <= box.right + 0.5 && top + vb.height * k <= box.bottom + 0.5;
            return inside ? [] : [m.closest("article, li, div[id]")?.textContent?.trim().slice(0, 40)];
          }),
        );
        expect(out, `${path} ${width}px`).toEqual([]);
      }
  });

  test("a title never splits a domain or a hyphenated compound", async ({ page }) => {
    for (const path of ["/", "/ar/", "/work/", "/ar/work/"])
      for (const width of [320, 390, 768, 1024, 1180, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const split = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>(".wrow .nowrap, #work .work__title .nowrap")]
            .filter((n) => {
              const r = document.createRange();
              r.selectNodeContents(n);
              return new Set([...r.getClientRects()].filter((q) => q.width > 1).map((q) => Math.round(q.top))).size > 1;
            })
            .map((n) => n.textContent),
        );
        expect(split, `${path} ${width}px`).toEqual([]);
      }
  });
});

test("the header never flashes: none of its links or buttons fades in from the browser's own colours on load @chromium-only", async ({ page }) => {
  await page.addInitScript(() => {
    const ran: string[] = [];
    Object.assign(window, { ran });
    document.addEventListener("transitionrun", (e) => (e.target as Element).closest?.(".nav__inner") && ran.push(`${(e.target as Element).className} ${e.propertyName}`), true);
  });
  for (const path of ["/", "/ar/work/"]) {
    await page.goto(path);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => (window as unknown as { ran: string[] }).ran), path).toEqual([]);
  }
});
