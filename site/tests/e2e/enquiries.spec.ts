/**
 * Counting enquiries (scripts/track.ts → POST /api/event) and the project summary on its way from the chat to the
 * contact form (`mh:prefill`): one small anonymous request per contact action, none for loading or reading a page.
 */
import type { Page } from "@playwright/test";
import { EVENT_MAX_BODY, EVENT_NAMES, PLACEMENTS, SOURCES } from "../../../worker/src/event/names.ts";
import { expect, markVisible, test } from "./fixtures";

/**
 * The bodies sent to /api/event so far, without "the career video began to run": the film starts by itself where a page
 * shows it (story.spec.ts). Contact links are kept from leaving the page.
 */
async function record(page: Page): Promise<string[]> {
  const sent: string[] = [];
  page.on("request", (r) => {
    const body = r.postData() ?? "";
    if (new URL(r.url()).pathname === "/api/event" && !body.includes('"video_play"')) sent.push(body);
  });
  await page.addInitScript(() => addEventListener("click", (e) => (e.target as Element).closest?.("a[href^='https://wa.me'],a[href^='mailto:']") && e.preventDefault()));
  return sent;
}

const waLink = (page: Page) => page.locator('main a[href^="https://wa.me/"]:visible').first();

test.describe("contact actions are counted @desktop-only", () => {
  // WebKit and Firefox hide a beacon's body from tests; the desktop project is Chromium.
  test("reading a page from top to bottom sends nothing", async ({ page }) => {
    const sent = await record(page);
    for (const path of ["/", "/ar/", "/work/arabsstock-assistant/"]) {
      await page.goto(path);
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 900) {
        await page.mouse.wheel(0, 900);
        await page.waitForTimeout(40);
      }
    }
    await page.waitForTimeout(300);
    expect(sent).toEqual([]);
  });

  test("a WhatsApp click is one request, with the page, its language and the kind of site he was found on", async ({ page }) => {
    const sent = await record(page);
    await page.goto("/ar/?utm_source=chatgpt.com");
    await waLink(page).scrollIntoViewIfNeeded();
    await waLink(page).dblclick();
    await expect.poll(() => sent.length).toBe(1);
    await page.waitForTimeout(300);
    expect(sent).toHaveLength(1);
    const body = JSON.parse(sent[0]!) as Record<string, string>;
    expect(Object.keys(body).sort()).toEqual(["at", "e", "l", "p", "s"]);
    expect(body).toMatchObject({ e: "whatsapp", p: "/", l: "ar", s: "chatgpt" });
    expect(PLACEMENTS).toContain(body.at);
    expect(sent[0]!.length).toBeLessThan(EVENT_MAX_BODY);
  });

  test("the source stays with the visit on its next pages", async ({ page }) => {
    const sent = await record(page);
    await page.goto("/work/arabsstock-assistant/?utm_source=linkedin");
    await page.goto("/");
    await waLink(page).scrollIntoViewIfNeeded();
    await waLink(page).click();
    await expect.poll(() => sent.length).toBe(1);
    expect(JSON.parse(sent[0]!)).toMatchObject({ e: "whatsapp", p: "/", l: "en", s: "linkedin" });
  });

  test("opening the chat counts once, and its first question once", async ({ page }) => {
    const sent = await record(page);
    await page.goto("/");
    await page.locator(await markVisible(page, "main button[data-open-chat]")).click();
    await expect.poll(() => sent.map((b) => (JSON.parse(b) as { e: string }).e)).toContain("chat_open");
    const events = sent.map((b) => JSON.parse(b) as { e: string; at: string; s: string });
    expect(events.filter((x) => x.e === "chat_open")).toHaveLength(1);
    for (const x of events) {
      expect(EVENT_NAMES).toContain(x.e);
      expect(SOURCES).toContain(x.s);
    }
  });

  test("a page whose counting request fails works the same", async ({ page, errors }) => {
    await page.route("**/api/event", (r) => r.abort());
    await record(page);
    await page.goto("/");
    await waLink(page).scrollIntoViewIfNeeded();
    await waLink(page).click();
    await page.waitForTimeout(200);
    expect(errors.filter((e) => e.startsWith("pageerror"))).toEqual([]);
  });
});

test.describe("a project summary from the chat reaches the home page's form", () => {
  for (const [path, message] of [["/", "Project: a support chatbot for our shop"], ["/ar/", "المشروع: مساعد محادثة لمتجرنا"]] as const)
    test(`${path}: handed over once, after every script is listening, then gone from the tab`, async ({ page }) => {
      await page.addInitScript((text) => {
        const w = window as Window & { handed?: unknown[] };
        w.handed = [];
        document.addEventListener("mh:prefill", (e) => w.handed!.push(["document", document.readyState, (e as CustomEvent).detail]));
        addEventListener("mh:prefill", (e) => w.handed!.push(["window", document.readyState, (e as CustomEvent).detail]));
        if (!sessionStorage.getItem("seeded")) {
          sessionStorage.setItem("seeded", "1");
          sessionStorage.setItem("mh-chat:prefill", text);
        }
      }, message);
      await page.goto(`${path}#contact`);
      const handed = () => page.evaluate(() => (window as Window & { handed?: unknown[] }).handed);
      const detail = { topic: "project", message };
      await expect.poll(handed).toEqual([["document", "complete", detail], ["window", "complete", detail]]);
      expect(await page.evaluate(() => sessionStorage.getItem("mh-chat:prefill"))).toBeNull();
      await page.reload();
      await page.waitForTimeout(300);
      expect(await handed()).toEqual([]);
    });

  test("pressed on the home page itself: the chat makes way, and the form's scroll and focus come last", async ({ page, isMobile }) => {
    const ev = (e: string, d: unknown) => `event: ${e}\ndata: ${JSON.stringify(d)}\n\n`;
    await page.route("**/api/chat", (r) =>
      r.fulfill({
        contentType: "text/event-stream",
        body:
          ev("meta", { id: "m1", lang: "en", sessionExp: Date.now() + 30 * 60_000 }) +
          ev("token", { t: "That is what Hatem builds." }) +
          ev("tool", { name: "show_contact_card", args: { reason: "project", brief: { need: "Chatbot for our clinic", users: "patients" } } }) +
          ev("done", { finish: "stop", usage: { input: 1, output: 1, thoughts: 0, cached: 0 }, ms: { first: 1, total: 2 }, model: "mock" }),
      }),
    );
    // What the contact form does with the message (components/home/contact/form.ts): show itself, focus the name.
    await page.addInitScript(() =>
      document.addEventListener("mh:prefill", (e) => {
        (window as Window & { handed?: unknown }).handed = (e as CustomEvent).detail;
        const name = document.querySelector<HTMLElement>("#cf-name")!;
        name.closest("form")!.scrollIntoView({ block: "start", behavior: "auto" });
        name.focus({ preventScroll: true });
      }),
    );
    await page.goto("/");
    await page.waitForFunction(() => !!(window as Window & { MHChat?: unknown }).MHChat);
    await page.evaluate(() => (window as unknown as { MHChat: { open(o: object): void } }).MHChat.open({}));
    const chat = page.locator("[data-mh-chat]");
    await chat.locator("form textarea").fill("We need a chatbot for our clinic");
    await chat.locator("form textarea").press("Enter");
    const box = chat.locator(".card textarea");
    await expect(box).toHaveValue(/What I need: Chatbot for our clinic\nWho will use it: patients$/);
    const message = await box.inputValue();
    await chat.getByRole("link", { name: "Use in the contact form" }).click();
    await expect.poll(() => page.evaluate(() => (window as Window & { handed?: unknown }).handed)).toEqual({ topic: "project", message });
    await expect(page.locator("#cf-name")).toBeFocused();
    await expect(page.locator("#cf-name")).toBeInViewport();
    if (isMobile) await expect(chat.getByRole("dialog")).toBeHidden();
    await expect(page).toHaveURL(/\/#contact$/);
  });
});
