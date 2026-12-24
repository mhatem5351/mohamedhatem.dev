/**
 * Case-study pages, told for someone who may want the same: whose work and what they needed, the product, what they got,
 * how it was delivered, then the technical part under one heading (open on desktops, folded on phones, a link to one of
 * its sections opens it), then one filled button and the next case. Brief case studies say why they are short.
 */
import { profile } from "@content/profile.ts";
import { en } from "@content/i18n/en.ts";
import { ar } from "@content/i18n/ar.ts";
import { extra } from "@content/i18n/extra.ts";
import { expect, test } from "./fixtures";

const brief = profile.caseStudies.filter((c) => c.depth === "brief");
const full = profile.caseStudies.filter((c) => c.depth === "full");
const LOCALES = [["en", "", en], ["ar", "/ar", ar]] as const;
/** Text as read: soft joins and no-break spaces are typography, not content. */
const plain = (t: string) => t.replace(/[\u200e\u200f\u2060-\u2069]/g, "").replace(/\s+/g, " ").trim();

test.describe("the first screen of a case study", () => {
  for (const [locale, prefix, m] of LOCALES)
    test(`${prefix || "/en"}: company and years, title, what they needed, his part; nothing sold before the end`, async ({ page }) => {
      for (const cs of profile.caseStudies) {
        await page.goto(`${prefix}/work/${cs.slug}/`);
        const top = page.locator(".case-top");
        // textContent: WebKit's innerText drops the space where a line wraps before an unbreakable name.
        expect(plain((await top.locator("h1").textContent())!), cs.slug).toBe(plain(cs.title[locale]));
        expect(plain(await top.locator(".case-top__need .lead").innerText()), cs.slug).toBe(plain(cs.needed[locale]));
        expect(plain(await top.locator(".case-facts dd").first().innerText()), cs.slug).toContain(plain(cs.contribution[locale]));
        await expect(top.locator(".case-by__brief"), cs.slug).toHaveCount(cs.depth === "brief" ? 1 : 0);
        await expect(top.getByRole("button", { name: m.work.page.ask }), cs.slug).toBeVisible();
        // One filled button on the page, in the contact band; its message names the project.
        await expect(page.locator("main .btn--go"), cs.slug).toHaveCount(1);
        const href = await page.locator("#contact .btn--go").getAttribute("href");
        expect(decodeURIComponent(href!), cs.slug).toContain(cs.shortTitle[locale]);
      }
    });
});

test.describe("brief case studies", () => {
  for (const cs of brief)
    for (const [, prefix, m] of LOCALES)
      test(`${prefix}/work/${cs.slug}/: compact, and says why it is short`, async ({ page }) => {
        await page.goto(`${prefix}/work/${cs.slug}/`);
        for (const id of ["outcome", "approach"]) await expect(page.locator(`section#${id} h2`)).toBeVisible();
        await expect(page.locator("main")).toContainText(m.work.briefNote);
        await expect(page.locator("#technical")).toHaveCount(0);
        // A capability view of five boxes or fewer (users, assistant, model…) adds nothing to the text: no figure (HM-22).
        await expect(page.locator("#architecture")).toHaveCount(cs.architecture.nodes.length > 5 ? 1 : 0);
      });
});

test.describe("full case studies", () => {
  /** The sections older links, the CV and the assistant open. */
  const OLD_IDS = ["problem", "approach", "components", "architecture", "outcome", "stack", "sources"];

  for (const cs of full)
    test(`/work/${cs.slug}/: what they got with 2-4 sourced figures, and every older section id once`, async ({ page }) => {
      await page.goto(`/work/${cs.slug}/`);
      await expect(page.locator("#outcome h2")).toHaveText(extra.caseGot.en);
      await expect(page.locator(".case-got > .case-got__list > li")).toHaveCount(cs.got.length);
      const values = await page.locator(".case-nums dd").allInnerTexts();
      expect(cs.figures.length).toBeGreaterThanOrEqual(2);
      expect(values.map(plain)).toEqual(cs.figures.slice(0, 4).map((f) => plain([f.value.en, f.unit?.en].filter(Boolean).join(" "))));
      for (const id of OLD_IDS) await expect(page.locator(`[id="${id}"]`), id).toHaveCount(1);
      await expect(page.locator("#screens")).toHaveCount(cs.screens?.length ? 1 : 0);
    });

  test("the technical part: open on desktops with its own list of sections; on phones one tap away", async ({ page, isMobile }) => {
    await page.goto("/work/arabsstock-assistant/");
    const body = page.locator("#hood-body");
    const toggle = page.locator("#technical [data-disclose-toggle]");
    if (!isMobile) {
      await expect(body).toBeVisible();
      await expect(toggle).toBeHidden();
      const links = page.locator(".hood__toc a");
      expect(await links.count()).toBeGreaterThanOrEqual(4);
      for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) await expect(page.locator(href)).toHaveCount(1);
      return;
    }
    await expect(body).toBeHidden();
    await expect(toggle).toHaveAccessibleName(extra.caseHood.en);
    await toggle.scrollIntoViewIfNeeded();
    await toggle.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(body).toBeVisible();
  });

  test("a link to a section inside the technical part opens it and lands there", async ({ page }) => {
    for (const path of ["/work/arabsstock-assistant/#architecture", "/ar/work/sta-tourism-assistants/#stack"]) {
      await page.goto(path);
      const target = page.locator(path.slice(path.indexOf("#")));
      await expect(target, path).toBeVisible();
      await expect(target, path).toBeInViewport();
    }
  });

  test("without JavaScript nothing is folded", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/work/arabsstock-assistant/");
    await expect(page.locator("#problem")).toBeVisible();
    await expect(page.locator("#technical [data-disclose-toggle]")).toBeHidden();
    await ctx.close();
  });

  test("figure notes start with a bold term, in English and Arabic", async ({ page }) => {
    for (const path of ["/work/arabsstock-assistant/", "/ar/work/arabsstock-assistant/", "/work/wakeb-bilingual-chatbot/"]) {
      await page.goto(path);
      const notes = page.locator(".fig .callouts li");
      const count = await notes.count();
      expect(count, path).toBeGreaterThan(3);
      await expect(page.locator(".fig .callouts li b")).toHaveCount(count);
    }
    await page.goto("/work/arabsstock-assistant/");
    await expect(page.locator(".fig .callouts li").first().locator("b")).toHaveText("Orchestrator.");
  });
});

test.describe("home: selected work", () => {
  for (const [locale, prefix] of LOCALES)
    test(`${prefix || "/"}: every case study once, by company, each naming whose it was, with one link`, async ({ page, isMobile }) => {
      await page.goto(`${prefix}/`);
      const slugs = [...profile.caseStudies].sort((a, b) => a.order - b.order).map((c) => c.slug);
      const hrefs = await page.locator("#work :is(article.work, .built__item) a").evaluateAll((els) => els.map((a) => a.getAttribute("href")));
      expect(hrefs).toEqual(slugs.map((slug) => `${prefix}/work/${slug}/`));
      const feature = page.locator("#work article.work").first();
      await expect(feature).toHaveClass(/work--feature/);
      await expect(feature.locator(".org__name")).toHaveText("Globant");
      // The summary on a card is the case study's own; phones fold the shorter lists behind one button.
      for (const cs of profile.caseStudies.filter((c) => c.group !== "built"))
        expect(plain((await page.locator(`#work-${cs.slug} .work__summary`).textContent())!), cs.slug).toBe(plain(cs.summary[locale]));
      await expect(page.locator("#work .more-work").first()).toBeVisible({ visible: !isMobile });
    });
});

test.describe("/work/: the list of all his work", () => {
  for (const [locale, prefix] of LOCALES)
    test(`${prefix || "/en"}: the home page's order, each with a picture or its drawing, what they needed, and one link`, async ({ page }) => {
      await page.goto(`${prefix}/work/`);
      const rows = page.locator("main .wrow");
      await expect(rows).toHaveCount(profile.caseStudies.length);
      const hrefs = await rows.locator("a").evaluateAll((els) => els.map((a) => a.getAttribute("href")));
      expect(hrefs).toEqual([...profile.caseStudies].sort((a, b) => a.order - b.order).map((c) => `${prefix}/work/${c.slug}/`));
      for (const cs of profile.caseStudies) {
        const row = rows.filter({ has: page.locator(`a[href="${prefix}/work/${cs.slug}/"]`) });
        expect(plain((await row.locator(".wrow__need").textContent())!), cs.slug).toBe(plain(cs.needed[locale]));
        // A real screen or an architecture drawing, or (the shorter list) a row set as text: never an empty frame.
        await expect(row.locator(".wrow__pic :is(img, svg)").first(), cs.slug).toBeAttached({ attached: cs.group !== "more" });
        await expect(row.locator(".org__name"), cs.slug).toHaveText(/\S/);
      }
    });
});

test.describe("figures (round 6: C-01, C-04, C-05, C-07, C-08, C-24)", () => {
  const DESIGNED = ["/work/sta-tourism-assistants/", "/work/arabsstock-assistant/", "/work/wakeb-bilingual-chatbot/", "/work/empoweromics-ml/"];
  /** Rendered size of every visible diagram label (CSS px) and the fill of every visible pill behind a tab or label. */
  const measure = (page: import("@playwright/test").Page) =>
    page.evaluate(() => {
      const sizes: number[] = [];
      const pills: string[] = [];
      for (const svg of document.querySelectorAll<SVGSVGElement>(".fig-panel svg.dg")) {
        if (!svg.getClientRects().length) continue;
        const k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
        for (const t of svg.querySelectorAll("text")) if (t.getClientRects().length && t.textContent?.trim()) sizes.push(parseFloat(getComputedStyle(t).fontSize) * k);
        for (const r of svg.querySelectorAll(".dg-tabbg, .dg-elbg")) pills.push(getComputedStyle(r).fill);
      }
      return { sizes, pills, bg: getComputedStyle(document.querySelector(".fig-panel__canvas")!).backgroundColor };
    });

  for (const width of [1440, 1280, 1024])
    test(`at ${width} px every diagram label reads at 11 px or more, on a filled pill (C-07, C-08) @desktop-only`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of DESIGNED) {
        await page.goto(path);
        const { sizes, pills, bg } = await measure(page);
        expect(sizes.length, path).toBeGreaterThan(10);
        expect(Math.min(...sizes), path).toBeGreaterThanOrEqual(10.95);
        // The pill takes the canvas colour, so no group border or edge runs through the text.
        for (const fill of pills) expect(fill, path).toBe(bg);
      }
    });

  test("every figure stays inside the article's column @desktop-only", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/work/wakeb-bilingual-chatbot/");
    const col = (await page.locator(".hood__in").boundingBox())!;
    for (const fig of await page.locator(".fig-panel").all()) {
      const b = (await fig.boundingBox())!;
      expect(b.x).toBeGreaterThanOrEqual(col.x - 1);
      expect(b.x + b.width).toBeLessThanOrEqual(col.x + col.width + 1);
    }
  });

  for (const [path, end] of [["/work/sta-tourism-assistants/", "right"], ["/ar/work/sta-tourism-assistants/", "left"]] as const)
    test(`${path}: Enlarge fills the window, draws the figure larger than the page does, closes from the ${end} corner @desktop-only`, async ({ page }) => {
      for (const [width, height] of [[1440, 900], [1024, 768]] as const) {
        await page.setViewportSize({ width, height });
        await page.goto(path);
        const inline = await page.locator("#architecture svg.dg").evaluateAll((svgs) => {
          const s = (svgs as SVGSVGElement[]).find((x) => x.getClientRects().length)!;
          return s.getBoundingClientRect().width / s.viewBox.baseVal.width;
        });
        const btn = page.locator("#architecture [data-zoom-figure]");
        // Settled and clickable before the position is read: a click retried while the figure still moves scrolls the page itself.
        await btn.click({ trial: true });
        const y = await page.evaluate(() => scrollY);
        await btn.click();
        const dialog = page.locator("dialog[data-zoom-dialog]");
        await expect(dialog).toBeVisible();
        await page.waitForTimeout(300); // the opening fade
        const box = (await dialog.boundingBox())!;
        // The whole window: no strip of bare page beside it (R7 C-24).
        expect(box.width, `${width}: dialog width`).toBeGreaterThanOrEqual(width - 1);
        expect(box.height, `${width}: dialog height`).toBeGreaterThanOrEqual(height - 1);
        const scale = await dialog.locator("[data-zoom-body] > svg").evaluate((s) => {
          const svg = s as SVGSVGElement;
          return (svg.getBoundingClientRect().width - 32) / svg.viewBox.baseVal.width;
        });
        // At its design size or more: fitted to the window where that still reads, else the readable zoom (R7-CASE-03).
        expect(scale, `${width}: enlarged`).toBeGreaterThanOrEqual(1);
        expect(scale, `${width}: larger than the page's own`).toBeGreaterThan(inline);
        const close = (await dialog.locator("[data-zoom-close]").boundingBox())!;
        if (end === "right") expect(box.x + box.width - (close.x + close.width)).toBeLessThanOrEqual(16);
        else expect(close.x - box.x).toBeLessThanOrEqual(16);
        // Panning shows its hint; the page behind doesn't move under the wheel.
        const pans = await dialog.evaluate((d) => d.hasAttribute("data-pans"));
        await expect(dialog.locator("[data-zoom-hint]")).toBeVisible({ visible: pans });
        await page.mouse.move(4, height - 4);
        await page.mouse.wheel(0, 800);
        await page.waitForTimeout(150);
        expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThanOrEqual(1);
        await page.keyboard.press("Escape");
        await expect(dialog).toBeHidden();
        await expect(btn).toBeFocused();
      }
    });
});
