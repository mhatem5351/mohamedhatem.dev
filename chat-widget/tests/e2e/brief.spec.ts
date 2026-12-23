import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { answer, ask, bubble, dialog, mock, openDemo, requests, setup } from "./helpers";

/** The project summary under an answer: shown, edited, sent by the visitor or handed to the contact form. */
const BRIEF = { need: "Chatbot for the clinic's website", users: "patients", languages: "Arabic and English" };
const BRIEF_AR = { need: "شات بوت لموقع العيادة", users: "المرضى", data: "الأسئلة الشائعة في ملف PDF" };
const card = (page: Page) => page.locator("[data-mh-chat] .card", { has: page.locator("textarea") });
const waText = async (page: Page, name: string) => new URL((await page.getByRole("link", { name }).getAttribute("href"))!).searchParams.get("text");
const axe = async (page: Page) =>
  (await new AxeBuilder({ page }).include("[data-mh-chat]").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa", "best-practice"]).analyze()).violations.map((v) => v.id);

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await setup(page);
});

async function showBrief(page: Page, query: string, brief: object, question: string, text: string): Promise<void> {
  await openDemo(page, query);
  await bubble(page).click();
  await mock(page, answer(text, [["show_contact_card", { reason: "project", brief }], ["suggest_followups", { questions: ["How does a project run?"] }]]));
  await ask(page, question);
  await expect(card(page)).toBeVisible();
}

test("a project request ends in an editable message; nothing leaves the page by itself", async ({ page }) => {
  await showBrief(page, "theme=light", BRIEF, "We need a chatbot for our clinic", "Yes, that is what Hatem builds.");
  const box = card(page).getByRole("textbox", { name: "Your project, ready to send" });
  await expect(box).toHaveValue(/What I need: Chatbot for the clinic's website\nWho will use it: patients\nLanguages: Arabic and English$/);
  expect(await waText(page, "Send on WhatsApp")).toBe(await box.inputValue());
  // The plain contact card would repeat the same buttons.
  await expect(page.locator("[data-mh-chat] .card")).toHaveCount(1);

  await box.fill("Hi Hatem, we run a clinic in Riyadh.");
  expect(await waText(page, "Send on WhatsApp")).toBe("Hi Hatem, we run a clinic in Riyadh.");
  // Enter is a new line here, not "send the chat message".
  await box.press("End");
  await box.press("Enter");
  expect(await requests(page)).toHaveLength(1);

  // The visitor's version survives the next question and a reload, and only the conversation went to the Worker.
  await mock(page, answer("He starts from the questions it must get right."));
  await ask2(page, "How does a project run?");
  await expect(page.getByText("He starts from the questions")).toBeVisible();
  await expect(card(page).getByRole("textbox")).toHaveValue(/^Hi Hatem, we run a clinic in Riyadh\./);
  await page.reload();
  await expect(dialog(page)).toBeVisible();
  await expect(card(page).getByRole("textbox")).toHaveValue(/^Hi Hatem, we run a clinic in Riyadh\./);
  expect(JSON.stringify(await requests(page))).not.toContain("clinic in Riyadh");
});

/** The composer, when an answer has its own text box. */
async function ask2(page: Page, question: string): Promise<void> {
  await page.locator("[data-mh-chat] form textarea").fill(question);
  await page.locator("[data-mh-chat] form textarea").press("Enter");
}

test("'Use in the contact form' takes the message along to the home page's form", async ({ page }) => {
  await showBrief(page, "", BRIEF, "We need a chatbot", "Yes.");
  await page.route("**/*", (route) => (new URL(route.request().url()).pathname === "/" ? route.fulfill({ contentType: "text/html", body: "<title>home</title>" }) : route.fallback()));
  await page.getByRole("link", { name: "Use in the contact form" }).click();
  await page.waitForURL("**/#contact");
  expect(await page.evaluate(() => sessionStorage.getItem("mh-chat:prefill"))).toContain("What I need: Chatbot for the clinic's website");
});

test("if its code can't load, the plain contact card shows instead", async ({ page }) => {
  await page.route(/brief-[A-Z0-9]+\.js$/, (route) => route.abort());
  await openDemo(page);
  await bubble(page).click();
  await mock(page, answer("Yes.", [["show_contact_card", { reason: "project", brief: BRIEF }]]));
  await ask(page, "We need a chatbot");
  await expect(page.getByRole("group", { name: "Get in touch with Hatem" })).toBeVisible();
});

test("axe: the summary (EN light, AR dark)", async ({ page }) => {
  await showBrief(page, "theme=light", BRIEF, "We need a chatbot", "Yes.");
  expect(await axe(page)).toEqual([]);
  await page.evaluate(() => sessionStorage.clear());
  await showBrief(page, "lang=ar&theme=dark", BRIEF_AR, "نحتاج شات بوت للعيادة", "نعم، هذا ما يبنيه حاتم.");
  expect(await axe(page)).toEqual([]);
});

for (const [name, query, brief, question, text, title, wa] of [
  ["English", "theme=dark", BRIEF, "We need a chatbot for our clinic", "Yes, that is what Hatem builds.", "Your project, ready to send", "Send on WhatsApp"],
  ["Arabic", "lang=ar&theme=light", BRIEF_AR, "نحتاج شات بوت للعيادة", "نعم، هذا ما يبنيه حاتم.", "ملخص مشروعك، جاهز للإرسال", "أرسله عبر واتساب"],
] as const)
  test(`phone, ${name}: the summary fits the sheet, with touch-size buttons @mobile`, async ({ page }) => {
    await showBrief(page, query, brief, question, text);
    const box = card(page).getByRole("textbox", { name: title });
    await expect(box).toBeVisible();
    // The end of a short answer and its summary share the screen; nothing is wider than it.
    const sizes = await page.locator("[data-mh-chat] .log").evaluate((el) => ({ over: el.scrollWidth - el.clientWidth, width: el.clientWidth }));
    expect(sizes.over).toBeLessThanOrEqual(0);
    for (const b of await card(page).locator(".btn").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    // 16 px or more: iOS Safari would zoom into a smaller text box.
    expect(parseFloat(await box.evaluate((el) => getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
    expect(await waText(page, wa)).toBe(await box.inputValue());
  });
