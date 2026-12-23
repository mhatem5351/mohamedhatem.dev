/**
 * The pages a client uses: "Describe your project" (/start/), the services, the guides, the work list and its delivery
 * ledger, and the two small tools (change the data and watch the answer; what WhatsApp charges). Nothing in here is
 * sent anywhere: links are read, never followed.
 */
import type { Page } from "@playwright/test";
import { profile } from "@content/profile.ts";
import { publishedGuides, publishedServices } from "@content/routes.ts";
import { en } from "@content/i18n/en.ts";
import { ar } from "@content/i18n/ar.ts";
import { extra } from "@content/i18n/extra.ts";
import { expect, test } from "./fixtures";

const LOCALES = [["en", "", en], ["ar", "/ar", ar]] as const;
const plain = (t: string) => t.replace(/[\u200e\u200f\u2060-\u2069]/g, "").replace(/\s+/g, " ").trim();
/** The message inside a WhatsApp or mail link. */
const messageOf = (href: string) => new URL(href.replace(/^mailto:/, "https://mail.example/")).searchParams.get(href.startsWith("mailto:") ? "body" : "text") ?? "";

test.describe("the ways to start", () => {
  for (const [, prefix, m] of LOCALES)
    test(`${prefix || "/"}: a service page's message and brief already know the service`, async ({ page }) => {
      for (const s of publishedServices) {
        await page.goto(`${prefix}/services/${s.slug}/`);
        const [wa, brief] = [page.locator(".phead .btn--go"), page.locator(".phead .btn--line")];
        const name = s.name[prefix ? "ar" : "en"];
        expect(messageOf((await wa.getAttribute("href"))!), s.slug).toContain(name);
        await expect(brief, s.slug).toHaveAttribute("href", `${prefix}/start/?need=${s.need}`);
        await expect(brief).toHaveText(m.cta.describe);
      }
    });

  test("every WhatsApp link on the site goes to the same number, with a message", async ({ page }) => {
    for (const path of ["/", "/ar/", "/about/", "/services/", "/work/almajed-sales-assistant/", "/start/"]) {
      await page.goto(path);
      const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
      expect(hrefs.length, path).toBeGreaterThan(1);
      for (const h of hrefs) expect(h, path).toMatch(/^https:\/\/wa\.me\/201142070946\?text=.+/);
    }
  });
});

test.describe("the project brief", () => {
  const pick = (page: Page, name: string, value: string) => page.locator(`.bq__opt:has(input[name="${name}"][value="${value}"])`).click();

  for (const [locale, prefix] of LOCALES)
    test(`${prefix}/start/: the answers become the message, in the message field and in both links`, async ({ page, errors }) => {
      await page.goto(`${prefix}/start/?need=data`);
      await expect(page.locator('input[name="need"][value="data"]')).toBeChecked();
      const draft = page.locator("[data-draft]");
      await expect(draft).toHaveValue(new RegExp(extra.briefNeedData[locale].slice(0, 12)));
      for (const [name, value] of [["need", "chatbot"], ["channel", "whatsapp"], ["source", "documents"], ["language", "both"], ["timing", "soon"]] as const) await pick(page, name, value);
      await page.locator("#brief-critical").fill(locale === "ar" ? "كم سعر هذا المنتج" : "What does this product cost");
      const text = await draft.inputValue();
      for (const key of ["briefNeedChatbot", "briefLangBoth", "briefChannelWhatsapp", "briefSourceDocuments", "briefTimingSoon", "briefCritical"] as const) expect(text).toContain(extra[key][locale]);
      for (const a of await page.locator("[data-send]").all()) {
        const href = (await a.getAttribute("href"))!;
        expect(messageOf(href)).toBe(text);
        expect(href.length).toBeLessThan(2000);
      }
      // The project's own facts follow the first answer.
      await expect(page.locator('.brief__facts[data-for="chatbot"]')).toBeVisible();
      await expect(page.locator('.brief__facts[data-for="data"]')).toBeHidden();
      expect(errors).toEqual([]);
    });

  test("text changed by hand is kept when an answer changes, and can be written again", async ({ page }) => {
    await page.goto("/start/");
    const draft = page.locator("[data-draft]");
    await draft.fill("My own words.");
    await pick(page, "need", "agent");
    await expect(draft).toHaveValue("My own words.");
    expect(messageOf((await page.locator("[data-send]").first().getAttribute("href"))!)).toBe("My own words.");
    await page.locator("[data-rewrite]").click();
    await expect(draft).toHaveValue(new RegExp(extra.briefNeedAgent.en.slice(0, 12)));
    await expect(page.locator("[data-rewrite]")).toBeHidden();
  });

  test("a very long Arabic message is cut in the links, which stay under 2,000 characters, and the page says so", async ({ page }) => {
    await page.goto("/ar/start/");
    await page.locator("[data-draft]").fill("مرحبًا، أريد مساعدًا يجيب عملاءنا. ".repeat(60));
    for (const a of await page.locator("[data-send]").all()) expect((await a.getAttribute("href"))!.length).toBeLessThan(2000);
    await expect(page.locator("[data-cut]")).toBeVisible();
  });

  test("on a phone nothing floats over the answers: the chat launcher waits until the brief has scrolled past", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones");
    for (const path of ["/start/", "/ar/start/"]) {
      await page.goto(path);
      const host = page.locator("[data-mh-chat]");
      await expect(host).toHaveAttribute("data-art", "on", { timeout: 10_000 });
      await expect(host).toHaveAttribute("data-dodge", "");
      await page.locator(".bq").nth(2).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      await page.waitForTimeout(1500);
      await expect(host).toHaveAttribute("data-dodge", "");
    }
  });

  test("the form on the page takes the message over, and sends nothing by itself", async ({ page }) => {
    let posts = 0;
    await page.route("**/api/contact", (r) => (posts++, r.abort()));
    await page.goto("/start/?need=private");
    const text = await page.locator("[data-draft]").inputValue();
    await page.locator("[data-to-form]").click();
    await expect(page.locator("#cf-message")).toHaveValue(text);
    await expect(page.locator("#cf-subject")).toHaveValue("project");
    await expect(page.locator("#cf-name")).toBeFocused();
    expect(posts).toBe(0);
  });

  test("keyboard only: every question is one stop, arrows choose, and the lead action is reachable", async ({ page, isMobile, browserName }) => {
    test.skip(isMobile || browserName !== "chromium", "keyboard flows are desktop");
    await page.goto("/start/");
    await page.locator('input[name="need"][value="chatbot"]').focus();
    await page.keyboard.press("Space");
    for (const name of ["channel", "source", "language", "timing"]) {
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => (document.activeElement as HTMLInputElement).name)).toBe(name);
      await page.keyboard.press("ArrowDown");
      await expect(page.locator(`input[name="${name}"]:checked`)).toHaveCount(1);
    }
    await page.keyboard.press("Tab");
    await expect(page.locator("#brief-critical")).toBeFocused();
    await page.keyboard.type("Is it in stock?");
    await page.keyboard.press("Enter"); // must not submit or reload
    await expect(page).toHaveURL(/\/start\/$/);
    await page.keyboard.press("Tab");
    await expect(page.locator("[data-draft]")).toBeFocused();
    await expect(page.locator("[data-draft]")).toHaveValue(/Is it in stock\?/);
    await page.keyboard.press("Tab");
    await expect(page.locator(".brief .btn--go")).toBeFocused();
  });

  test("without JavaScript the questions are a checklist, and WhatsApp and email are there", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    for (const [, prefix, m] of LOCALES) {
      await page.goto(`${prefix}/start/`);
      await expect(page.locator(".brief")).toBeHidden();
      await expect(page.locator(".brief-list")).toContainText(m.start.questions.need);
      await expect(page.locator('#contact a[href*="wa.me"]').first()).toBeVisible();
      await expect(page.locator('#contact a[href^="mailto:"]').first()).toBeVisible();
    }
    await ctx.close();
  });
});

test.describe("hubs and guides", () => {
  test("the services hub links every service, and each page links back and names itself", async ({ page }) => {
    for (const [locale, prefix, m] of LOCALES) {
      await page.goto(`${prefix}/services/`);
      for (const s of publishedServices) await expect(page.locator(`main a[href="${prefix}/services/${s.slug}/"]`).first(), s.slug).toBeAttached();
      for (const s of publishedServices) {
        await page.goto(`${prefix}/services/${s.slug}/`);
        expect(plain(await page.locator("h1").innerText())).toBe(plain(s.h1[locale]));
        await expect(page.locator(`.crumbs a[href="${prefix}/services/"]`)).toBeVisible();
        await expect(page.locator(".nav__links a[aria-current]")).toHaveText(m.nav.services);
      }
    }
  });

  test("a guide says when it was written, lists its sections, and every entry lands on a heading", async ({ page }) => {
    for (const g of publishedGuides) {
      await page.goto(`/guides/${g.slug}/`);
      expect(plain(await page.locator("h1").innerText())).toBe(plain(g.h1.en));
      const hrefs = await page.locator('.gtoc a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
      for (const h of hrefs) await expect(page.locator(`[id="${decodeURIComponent(h.slice(1))}"]`), h).toHaveCount(1);
    }
  });
});

test.describe("the work list", () => {
  for (const [, prefix] of LOCALES)
    test(`${prefix}/work/: every case study once, each a single link`, async ({ page }) => {
      await page.goto(`${prefix}/work/`);
      for (const cs of profile.caseStudies) await expect(page.locator(`.wrow a[href="${prefix}/work/${cs.slug}/"]`), cs.slug).toHaveCount(1);
    });

  test("the ledger: a table on wide screens; on phones one project at a time, chosen by name", async ({ page }) => {
    await page.goto("/work/");
    const ledger = page.locator(".ledger");
    test.skip((await ledger.count()) === 0, "no case study has delivery facts in this build");
    const cells = ledger.locator("tbody td");
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(ledger.locator(".ledger__pick")).toBeHidden();
    for (const c of await cells.all()) await expect(c).toBeVisible();
    await page.setViewportSize({ width: 375, height: 667 });
    const radios = ledger.locator('input[type="radio"]');
    const n = await radios.count();
    for (let i = 1; i <= n; i++) {
      await ledger.locator(".ledger__pick label").nth(i - 1).click();
      await expect(ledger.locator(`tbody td[data-p="${i}"]`).first()).toBeVisible();
      for (let k = 1; k <= n; k++) if (k !== i) await expect(ledger.locator(`tbody td[data-p="${k}"]`).first()).toBeHidden();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
});

test.describe("change the data, watch the answer", () => {
  for (const [locale, prefix] of LOCALES)
    test(`${prefix}/work/almajed-sales-assistant/: answers from the rows, asks back, declines, and corrects a spelling`, async ({ page }) => {
      let requests = 0;
      await page.goto(`${prefix}/work/almajed-sales-assistant/`);
      const demo = page.locator("[data-grounded-demo]");
      await demo.scrollIntoViewIfNeeded();
      page.on("request", (r) => /\/api\//.test(r.url()) && !/\/api\/event/.test(r.url()) && requests++);
      const price = demo.locator('[data-row="lamp"] [data-cell="price"]');
      await price.fill("1234");
      await price.blur();
      await expect(demo.locator("[data-answer]")).toContainText(/1,?234/);
      await expect(demo.locator("[data-check]")).toBeVisible();
      const ask = async (i: number) => demo.locator(".gd__q").nth(i).click();
      await ask(1);
      await expect(demo.locator("[data-answer]")).toContainText(/\d/);
      await ask(2);
      await expect(demo.locator("[data-status]")).toHaveAttribute("data-status", "answered");
      await ask(3);
      await expect(demo.locator("[data-answer]")).toHaveText(extra.demoPeriod[locale]);
      await expect(demo.locator("[data-check]")).toBeHidden();
      await ask(4);
      await expect(demo.locator("[data-answer]")).toHaveText(extra.demoMissing[locale]);
      await demo.locator("#gd-own").fill(locale === "ar" ? "بكم صابون زيت الزيتون؟" : "How much is the olive soap?");
      await demo.locator("[data-own] button").click();
      await expect(demo.locator("[data-answer]")).toContainText("45");
      expect(requests, "nothing leaves the browser").toBe(0);
    });
});

test.describe("what WhatsApp charges", () => {
  test("country and replies give the monthly charge, as in the guide's own table", async ({ page }) => {
    await page.goto("/guides/whatsapp-ai-chatbot-cost/");
    const calc = page.locator("[data-wa-calc]");
    test.skip((await calc.count()) === 0, "the guide has no rate table in this build");
    const total = calc.locator("[data-total]");
    const rate = Number(await calc.locator("[data-country]").inputValue()) / 10_000;
    const free = Number(await calc.getAttribute("data-free"));
    await calc.locator("[data-country]").selectOption({ index: 0 });
    await page.locator("#calc-replies").fill("10000");
    const shown = Number((await total.innerText()).replace(/[^\d.]/g, ""));
    expect(Math.abs(shown - (10_000 - free) * rate)).toBeLessThan(0.51);
    // Inside the free allowance Meta charges nothing.
    await page.locator("#calc-replies").fill(String(free));
    await expect(total).toHaveText(/^\$0(\.00)?$/);
  });

  test("a phone shows the rate and the month's cost without scrolling the table @desktop-only", async ({ page }) => {
    for (const path of ["/guides/whatsapp-ai-chatbot-cost/", "/ar/guides/whatsapp-ai-chatbot-cost/"])
      for (const width of [320, 390]) {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const inView = await page.locator(".tbl--figures").evaluate((t) => {
          const box = t.parentElement!.getBoundingClientRect();
          return [...t.querySelectorAll("tbody tr:first-child > :nth-child(-n + 3)")].map((c) => {
            const r = c.getBoundingClientRect();
            return r.left >= box.left - 1 && r.right <= box.right + 1;
          });
        });
        expect(inView, `${path} at ${width}px`).toEqual([true, true, true]);
      }
  });
});
