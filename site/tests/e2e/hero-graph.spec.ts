/**
 * The home page's agent graph and the "Worked at" logos that drive it (components/home/hero/company-graph.ts): a logo is
 * a toggle that lights its job's part of the graph and swaps the caption for that job's line and link; left alone, the
 * graph walks through the jobs in time order. The graph on its own: motion.spec.ts and layout.spec.ts.
 */
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const logo = (page: Page, id: string) => page.locator(`[data-graph-logos] [data-co="${id}"]`);
/** The company whose caption shows ("" = the resting caption). */
const caption = (page: Page) => page.locator("[data-note][data-on]").evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.note).join());
/** The nodes at full strength while a company is lit. */
const lit = (page: Page) =>
  page.locator(".hero .hg-node.is-near").evaluateAll((els) => els.map((e) => (e as SVGElement).dataset.id!).sort());
const dimmed = (page: Page) => page.locator(".hero .hg-svg").evaluate((s) => s.classList.contains("is-dim"));
async function open(page: Page, path = "/") {
  await page.goto(path, { waitUntil: "load" });
  await expect(page.locator("[data-graph-logos]")).toHaveAttribute("role", "group", { timeout: 10_000 });
}

test.describe("the logos light their part of the graph", () => {
  test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: "reduce" }));

  test("a mouse previews, a click pins, a second click or Escape lets go, and nothing on the page moves", async ({ page, isMobile }) => {
    test.skip(isMobile, "a mouse");
    await open(page);
    const top = () => page.locator(".metrics").evaluate((e) => e.getBoundingClientRect().top + scrollY);
    const before = await top();
    expect(await caption(page)).toBe("");

    await logo(page, "wakeb").hover();
    await expect.poll(() => caption(page)).toBe("wakeb");
    expect(await lit(page)).toEqual(["evaluate", "generate", "gpu", "orchestrator", "rerank", "retrieve", "tools"]);
    await expect(logo(page, "wakeb")).toHaveAttribute("aria-pressed", "false");
    await logo(page, "mdp").hover();
    await expect.poll(() => lit(page)).toEqual(["data"]);

    await logo(page, "globant").click();
    await expect(logo(page, "globant")).toHaveAttribute("aria-pressed", "true");
    await page.locator(".metrics").hover();
    await expect.poll(() => caption(page)).toBe("globant"); // pinned: it stays after the pointer leaves
    const note = page.locator('[data-note="globant"]');
    await expect(note).toBeVisible();
    await expect(note).toContainText("2026 – Present");
    await expect(note.locator("a")).toHaveAttribute("href", "/work/sta-tourism-assistants/");
    expect(await top()).toBe(before);

    await logo(page, "tabaqat").click(); // one at a time
    await expect(logo(page, "globant")).toHaveAttribute("aria-pressed", "false");
    await logo(page, "tabaqat").click();
    await expect(logo(page, "tabaqat")).toHaveAttribute("aria-pressed", "false");
    await expect.poll(() => caption(page)).toBe("");
    expect(await dimmed(page)).toBe(false);
    await logo(page, "tabaqat").click();
    await page.keyboard.press("Escape");
    await expect.poll(() => caption(page)).toBe("");
  });

  for (const [path, next] of [["/", "ArrowRight"], ["/ar/", "ArrowLeft"]] as const)
    test(`${path}: the keyboard: a named group of toggles, arrows between them, Enter and Space press`, async ({ page, isMobile }) => {
      test.skip(isMobile, "keyboard flows are desktop");
      await open(page, path);
      await expect(page.locator("[data-graph-logos]")).toHaveAccessibleName(/\S/);
      await expect(page.locator("[data-graph-logos] [role=button][aria-pressed]")).toHaveCount(6);
      // From the last figure's link, Tab reaches the first logo.
      await page.locator(".metrics a").last().focus();
      await page.keyboard.press("Tab");
      await expect(logo(page, "globant")).toBeFocused();
      await expect.poll(() => caption(page)).toBe("globant");
      await page.keyboard.press(next);
      await expect(logo(page, "wakeb")).toBeFocused();
      await page.keyboard.press("Space");
      await expect(logo(page, "wakeb")).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("Enter");
      await expect(logo(page, "wakeb")).toHaveAttribute("aria-pressed", "false");
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Escape");
      await expect.poll(() => caption(page)).toBe("");
    });

  test("a tap pins and unpins on a phone, right above the graph; the link opens the job's work", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones");
    await open(page);
    await logo(page, "arabsstock").scrollIntoViewIfNeeded();
    await logo(page, "arabsstock").tap();
    await expect(logo(page, "arabsstock")).toHaveAttribute("aria-pressed", "true");
    await expect.poll(() => lit(page)).toEqual(["evaluate", "generate", "guard", "orchestrator", "retrieve", "tools"]);
    await logo(page, "arabsstock").tap();
    await expect(logo(page, "arabsstock")).toHaveAttribute("aria-pressed", "false");
    await expect.poll(() => caption(page)).toBe("");
    await logo(page, "mdp").tap();
    await page.locator('[data-note="mdp"] a').tap(); // no case study for his first job: its row in the trace
    await expect(page).toHaveURL(/#role-mdp$/);
    await expect(page.locator("#role-mdp")).toHaveAttribute("open", "");
  });

  test("every company's line and link are the ones of its job, in both languages", async ({ page }) => {
    for (const [path, base] of [["/", ""], ["/ar/", "/ar"]] as const) {
      await open(page, path);
      const links = await page.locator("[data-note] a").evaluateAll((els) => els.map((a) => [a.closest<HTMLElement>("[data-note]")!.dataset.note, a.getAttribute("href")]));
      expect(links).toEqual([
        ["globant", `${base}/work/sta-tourism-assistants/`],
        ["wakeb", `${base}/work/wakeb-bilingual-chatbot/`],
        ["arabsstock", `${base}/work/arabsstock-assistant/`],
        ["tabaqat", `${base}/work/tabaqat-gis/`],
        ["empoweromics", `${base}/work/empoweromics-ml/`],
        ["mdp", "#role-mdp"],
      ]);
      // Only one caption at a time is there for anyone: the others are out of the tab order and the reading order.
      await expect(page.locator("[data-note]:visible")).toHaveCount(1);
    }
  });
});

test.describe("left alone, the graph walks through the jobs", () => {
  // A short loop: the walk is one company per request loop (9 s each on the page).
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript(() => {
      addEventListener("DOMContentLoaded", () => {
        const s = new CSSStyleSheet();
        s.replaceSync(":root { --duration-graph-loop: 900ms !important; }");
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, s];
      });
      const seen: string[] = [];
      Object.assign(window, { seen });
      addEventListener("DOMContentLoaded", () =>
        new MutationObserver((ms) => {
          for (const m of ms) if ((m.target as HTMLElement).hasAttribute("data-on")) seen.push((m.target as HTMLElement).dataset.note!);
        }).observe(document.querySelector(".notes")!, { subtree: true, attributes: true, attributeFilter: ["data-on"] }),
      );
    });
  });
  const seen = (page: Page) => page.evaluate(() => (window as unknown as { seen: string[] }).seen);

  test("in time order, once, then it rests on the whole graph", async ({ page }) => {
    await open(page);
    await page.locator(".hero .hg").scrollIntoViewIfNeeded();
    await expect.poll(() => seen(page), { timeout: 30_000 }).toEqual(["mdp", "empoweromics", "tabaqat", "arabsstock", "wakeb", "globant", ""]);
    expect(await dimmed(page)).toBe(false);
    await expect(page.locator(".hero .hg-svg")).not.toHaveClass(/is-run/);
  });

  for (const [how, act] of [
    ["a node", (page: Page) => page.locator('.hero [data-id="guard"]').click()],
    ["a logo", (page: Page) => page.locator('[data-co="globant"]').click()],
    ["the pause button", (page: Page) => page.locator(".hero .hg-btn").click()],
  ] as const)
    test(`it stops the moment the visitor uses ${how}`, async ({ page }) => {
      await open(page);
      await page.locator(".hero .hg").scrollIntoViewIfNeeded();
      await expect.poll(() => caption(page), { timeout: 20_000 }).toBe("mdp");
      await act(page);
      const now = how === "a logo" ? "globant" : "";
      await expect.poll(() => caption(page)).toBe(now);
      await page.waitForTimeout(2500); // more than two loops
      expect(await caption(page)).toBe(now);
    });
});

test("without the script a logo is a link to its job in the experience trace", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("[data-graph-logos] a").first()).toHaveAttribute("href", "#role-globant");
  for (const id of ["globant", "wakeb", "arabsstock", "empoweromics", "tabaqat", "mdp"]) await expect(page.locator(`#role-${id}`)).toHaveCount(1);
  await expect(page.locator("[data-note]:visible")).toHaveCount(1);
  await context.close();
});
