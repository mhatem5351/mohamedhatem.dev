import { expect, type Page } from "@playwright/test";

/** Unfolds a case study's technical part on a phone, if a link hasn't already (it is always open on wider screens). */
export async function openHood(page: Page) {
  const toggle = page.locator("#technical [data-disclose-toggle]");
  if (!(await toggle.isVisible()) || (await toggle.getAttribute("aria-expanded")) === "true") return;
  await page.locator("#technical").evaluate((el) => {
    document.documentElement.style.scrollBehavior = "auto";
    el.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(350);
  await toggle.click();
  await expect(page.locator("#hood-body")).toBeVisible();
}
