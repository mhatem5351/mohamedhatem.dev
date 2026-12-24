/**
 * The glossary (/glossary/) and the hiring page (/hire/), both languages: the terms and their addresses, the filter, the
 * page without JavaScript, and the two doors. Nothing is sent: links are read, never followed outside.
 */
import type { Page } from "@playwright/test";
import { glossary, glossaryGroups, glossaryTerms } from "@content/glossary.ts";
import { hire } from "@content/hire.ts";
import { profile } from "@content/profile.ts";
import { expect, test } from "./fixtures";

const LOCALES = [["en", ""], ["ar", "/ar"]] as const;
const plain = (t: string) => t.replace(/[\u200e\u200f\u2060-\u2069]/g, "").replace(/\s+/g, " ").trim();
const visibleTerms = (page: Page) => page.locator("[data-gl-term]:visible").evaluateAll((els) => els.map((e) => e.id));

test.describe("the glossary", () => {
  for (const [locale, prefix] of LOCALES) {
    test(`${prefix}/glossary/: every term is there with both names, its definition and an address of its own`, async ({ page, errors }) => {
      await page.goto(`${prefix}/glossary/`);
      expect(await visibleTerms(page)).toEqual(glossaryTerms.map((t) => t.id));
      const shown = await page.locator("[data-gl-term]").evaluateAll((els) => els.map((e) => e.textContent ?? ""));
      glossaryTerms.forEach((t, i) => {
        for (const s of [t.en, t.ar, t.def[locale], t.why[locale]]) expect(plain(shown[i]!), t.id).toContain(plain(s));
      });
      // A label and the English word in its brackets stay one run of text.
      for (const a of await page.locator(".gl-dbl a").all()) expect(await a.evaluate((el) => el.childElementCount)).toBe(1);
      for (const g of glossaryGroups) await expect(page.locator(`#${g.id}-title`)).toHaveText(g.name[locale]);
      // Every link inside the page lands on something.
      const dead = await page.locator('main a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!.slice(1)).filter((id) => !document.getElementById(id)));
      expect(dead).toEqual([]);
      expect(errors).toEqual([]);
    });

    test(`${prefix}/glossary/: the filter forgives spelling, counts, and clears`, async ({ page }) => {
      await page.goto(`${prefix}/glossary/`);
      const field = page.locator("#gl-q");
      const status = page.locator("[data-gl-status]");
      await expect(status).toHaveText(glossary.count[locale]);
      await field.fill("الهلوسه");
      expect(await visibleTerms(page)).toEqual(["hallucination"]);
      await expect(page.locator("[data-gl-group]:visible")).toHaveCount(1);
      await expect(status).toHaveText(glossary.find.shown[locale].replace("{n}", "1").replace("{total}", String(glossaryTerms.length)));
      await field.fill("rag");
      expect(await visibleTerms(page)).toEqual(["rag"]);
      await field.fill("zzzz");
      expect(await visibleTerms(page)).toEqual([]);
      await expect(page.locator("[data-gl-none]")).toBeVisible();
      await field.press("Escape");
      await expect(field).toHaveValue("");
      expect((await visibleTerms(page)).length).toBe(glossaryTerms.length);
      await expect(page.locator("[data-gl-none]")).toBeHidden();
      await field.fill("GPU");
      await page.locator("[data-gl-clear]").click();
      await expect(field).toBeFocused();
      await expect(page.locator("[data-gl-clear]")).toBeHidden();
      expect((await visibleTerms(page)).length).toBe(glossaryTerms.length);
    });
  }

  test("a link to a term that the filter hides clears the filter and arrives", async ({ page }) => {
    await page.goto("/glossary/");
    await page.locator("#gl-q").fill("rag");
    await page.locator('#rag a[href="#chunking"]').click();
    await expect(page).toHaveURL(/#chunking$/);
    await expect(page.locator("#chunking")).toBeInViewport();
    await expect(page.locator("#gl-q")).toHaveValue("");
  });

  test("an address with a term opens on it, clear of the header", async ({ page }) => {
    for (const [, prefix] of LOCALES) {
      await page.goto(`${prefix}/glossary/#quantisation`);
      const term = page.locator("#quantisation h3");
      await expect(term).toBeInViewport();
      const header = (await page.locator("[data-nav]").boundingBox())!;
      const top = (await term.boundingBox())!.y;
      expect(top).toBeGreaterThanOrEqual(header.y + header.height - 1);
      expect(top).toBeLessThan(260);
    }
  });

  test("a shared link stays on its term when the fonts arrive late, and lets go once the reader moves", async ({ page }) => {
    await page.route("**/*.woff2", async (r) => {
      await new Promise((done) => setTimeout(done, 700));
      await r.continue();
    });
    const top = () => page.locator("#etl h3").evaluate((el) => el.getBoundingClientRect().top);
    for (const [, prefix] of LOCALES) {
      await page.goto("about:blank");
      await page.goto(`${prefix}/glossary/#etl`);
      await page.evaluate(() => document.fonts.ready);
      await expect.poll(top).toBeLessThan(200);
      await page.waitForTimeout(500);
      expect(await top()).toBeLessThan(200);
      expect(await top()).toBeGreaterThan(40);
      // The reader scrolls on: nothing pulls the page back.
      await page.evaluate(() => scrollBy({ top: 600, behavior: "instant" }));
      await page.waitForTimeout(400);
      expect(await top()).toBeLessThan(-300);
    }
  });

  test("without JavaScript everything is readable and the filter isn't offered", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    for (const [locale, prefix] of LOCALES) {
      await page.goto(`${prefix}/glossary/`);
      await expect(page.locator("[data-gl-find]")).toBeHidden();
      await expect(page.locator("[data-gl-term]:visible")).toHaveCount(glossaryTerms.length);
      await page.locator(".gl-az summary").click();
      await expect(page.locator(".gl-az a").first()).toBeVisible();
      await expect(page.locator(".gl-az a")).toHaveCount(glossaryTerms.length);
      await expect(page.locator("h1")).toHaveText(glossary.h1[locale]);
    }
    await ctx.close();
  });

  test("Arabic names on the English page use the site's Arabic face", async ({ page }) => {
    await page.goto("/glossary/");
    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].filter((f) => f.status === "loaded" && /Plex Sans Arabic/i.test(f.family)).map((f) => f.weight);
    });
    expect(loaded).toContain("600");
  });
});

test.describe("the hiring page", () => {
  for (const [locale, prefix] of LOCALES) {
    test(`${prefix}/hire/: two doors, a project by WhatsApp or the brief, and a role by CV or email`, async ({ page, errors }) => {
      await page.goto(`${prefix}/hire/`);
      await expect(page.locator("h1")).toHaveText(hire.h1[locale]);
      const project = page.locator("#project");
      await expect(project.locator(".btn--go")).toHaveAttribute("href", /^https:\/\/wa\.me\/201142070946\?text=.+/);
      await expect(project.locator(".btn--line")).toHaveAttribute("href", `${prefix}/start/`);
      const role = page.locator("#role");
      await expect(role).toContainText(plain(profile.basics.openTo.noticePeriod[locale]));
      await expect(role.locator(".btn").first()).toHaveAttribute("href", `${prefix}/cv/`);
      const mail = (await role.locator('a[href^="mailto:"]').getAttribute("href"))!;
      expect(decodeURIComponent(mail)).toContain(hire.doors.role.subject[locale]);
      // One filled button in the first view; the contact band has the other.
      await expect(page.locator(".phead .btn--go")).toHaveCount(1);
      expect(errors).toEqual([]);
    });

    test(`${prefix}/hire/: the evidence opens the case studies, and the ten answers are all there`, async ({ page }) => {
      await page.goto(`${prefix}/hire/`);
      const cases = await page.locator("#proof h3 a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      expect(cases).toEqual(hire.proof.items.map((p) => `${prefix}/work/${p.case}/`));
      // On the page itself, not parked beside it: each row starts inside the window and has a size.
      const width = page.viewportSize()!.width;
      for (const row of await page.locator("#proof li").all()) {
        const box = (await row.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(box.height).toBeGreaterThan(60);
      }
      await expect(page.locator("#ten dt")).toHaveCount(hire.ten.items.length);
      await expect(page.locator("#fit tbody tr")).toHaveCount(hire.fit.rows.length);
      for (const s of hire.ways.steps) for (const who of [s.you, s.me]) await expect(page.locator(".steps")).toContainText(plain(who[locale]));
    });
  }

  test("the testing guide's ten questions are where the page says they are", async ({ page }) => {
    for (const [, prefix] of LOCALES) {
      await page.goto(`${prefix}/hire/`);
      await page.locator("#ten .head a").click();
      await expect(page).toHaveURL(new RegExp(`${prefix}/guides/test-arabic-chatbot/#before-you-sign$`));
      await expect(page.locator("#before-you-sign")).toBeInViewport();
      await page.goto(`${prefix}/services/#engineer-or-agency`);
      await expect(page.locator("#engineer-or-agency")).toBeInViewport();
    }
  });
});
