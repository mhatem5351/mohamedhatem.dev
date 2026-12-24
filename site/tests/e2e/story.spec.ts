/**
 * The career video: the player on /story/ (scripts/film.ts) and the films in pieces (HTTP Range), which Safari needs. Runs
 * against the static server and against the real Worker (`npm run dev:worker`, E2E_BASE_URL): scripts/serve.mjs answers
 * ranges with the Worker's own rules.
 */
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { story } from "../../../content/story.ts";
import { reach } from "../../../content/i18n/reach.ts";
import { expect, test } from "./fixtures";

test.use({ film: true });

const film = (page: Page) => page.locator("[data-film]");
const state = (page: Page, name: string) => expect(film(page)).toHaveAttribute("data-state", name, { timeout: 15_000 });
const at = (page: Page) => page.locator("[data-film] video").evaluate((v: HTMLVideoElement) => v.currentTime);
const muted = (page: Page) => page.locator("[data-film] video").evaluate((v: HTMLVideoElement) => v.muted);
/** The film requests of a page, as they leave it. */
function filmRequests(page: Page): string[] {
  const seen: string[] = [];
  page.on("request", (r) => r.url().includes("/media/") && r.url().includes(".mp4") && seen.push(new URL(r.url()).pathname));
  return seen;
}
const LANGS = [
  { l: "en", path: "/story/" },
  { l: "ar", path: "/ar/story/" },
] as const;

test.beforeEach(async ({ page }) => {
  await page.goto("about:blank");
  // A browser built without H.264 (some Linux builds) can't play the film; what doesn't need playback is tested in unit tests.
  test.skip(!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"'))), "no H.264 in this browser");
});

for (const { l, path } of LANGS) {
  test(`${path} starts by itself without sound, and "Play with sound" starts it again with sound`, async ({ page, isMobile, errors }) => {
    const asked = filmRequests(page);
    await page.goto(path);
    await state(page, "preview");
    await expect.poll(() => at(page)).toBeGreaterThan(0.3);
    expect(await muted(page)).toBe(true);
    const shape = isMobile ? "tall" : "wide";
    expect(new Set(asked)).toEqual(new Set([story.files[l][shape].src]));
    // While it runs, nothing of the page lies over the picture: the button is in the bar.
    const button = page.getByRole("button", { name: reach.filmSound[l] });
    await expect(button).toHaveCount(1);
    const [b, v] = [(await button.boundingBox())!, (await page.locator("[data-film] video").boundingBox())!];
    expect(b.y).toBeGreaterThanOrEqual(v.y + v.height);
    expect(b.height).toBeGreaterThanOrEqual(44);
    await page.waitForTimeout(700);
    const before = await at(page);
    await button.click();
    await state(page, "playing");
    expect(await muted(page)).toBe(false);
    expect(await at(page)).toBeLessThan(before);
    await expect(button).toHaveCount(0);
    await expect(page.locator("[data-film-play]")).toBeFocused();
    expect(errors).toEqual([]);
  });

  test(`${path} works from the keyboard: stop, go on, move, sound`, async ({ page }) => {
    await page.goto(path);
    await state(page, "preview");
    await page.getByRole("button", { name: reach.filmSound[l] }).press("Enter");
    await state(page, "playing");
    await expect.poll(() => at(page)).toBeGreaterThan(0.2);
    await page.keyboard.press("Space");
    await state(page, "paused");
    await expect(page.locator("[data-film-play]")).toHaveAccessibleName(reach.filmPlay[l]);
    const slider = page.getByRole("slider", { name: reach.filmSeek[l] });
    await slider.focus();
    const before = await at(page);
    // Forward is to the right in Arabic too: the bar runs left to right.
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => at(page)).toBeGreaterThan(before + 2);
    await expect(slider).toHaveAttribute("aria-valuetext", /0:0[3-9]/);
    await page.keyboard.press("ArrowLeft");
    await expect.poll(() => at(page)).toBeLessThan(before + 2);
    const sound = page.locator("[data-film-mute]");
    await expect(sound).toHaveAccessibleName(reach.filmMute[l]);
    await sound.press("Enter");
    expect(await muted(page)).toBe(true);
  });
}

test("the parts lead to their second: pressed, and as a link", async ({ page }) => {
  test.skip(story.chapters.length < 3, "the film has no parts yet");
  const part = story.chapters[2]!;
  await page.goto("/story/");
  await state(page, "preview");
  await film(page).locator(`[data-film-part="${part.start}"]`).click();
  await state(page, "playing");
  await expect.poll(() => at(page)).toBeGreaterThanOrEqual(part.start);
  expect(await at(page)).toBeLessThan(part.start + 4);
  await expect(film(page).locator("[aria-current]")).toHaveAttribute("data-film-part", String(part.start));
  // From the text below, the film comes back into view.
  const inText = page.locator(`#part-${part.id} [data-film-part]`);
  await inText.click();
  await expect(page.locator("[data-film] .film__stage")).toBeInViewport({ ratio: 0.5 });
  // The address search results use for a part.
  await page.goto((await inText.getAttribute("href"))!);
  await state(page, "preview");
  await expect.poll(() => at(page)).toBeGreaterThanOrEqual(part.start);
});

test("it stops out of view and goes on when it is back", async ({ page }) => {
  await page.goto("/story/");
  await state(page, "preview");
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await state(page, "paused");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(film(page)).toHaveAttribute("data-running", "");
});

for (const path of ["/", "/ar/", "/story/", "/ar/story/"])
  test(`${path}: on a phone the bottom bar and the avatar are away while the film runs`, async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones");
    await page.goto(path);
    const host = page.locator("[data-mh-chat]");
    await film(page).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(film(page)).toHaveAttribute("data-running", "", { timeout: 15_000 });
    await expect(host).toHaveAttribute("data-dodge", "");
    // Longer than the 1.2 s after which a rest from scrolling brings them back.
    await page.waitForTimeout(1600);
    await expect(film(page)).toHaveAttribute("data-running", "");
    await expect(host).toHaveAttribute("data-dodge", "");
    if (await page.locator("[data-dock]").count()) await expect(page.locator("[data-dock]")).toBeHidden();
  });

test("at the end the poster is back, with WhatsApp and Watch again; each event is counted once", async ({ page, browserName }) => {
  const events: string[] = [];
  await page.route("**/api/event", async (r) => {
    const body = JSON.parse(r.request().postData() ?? "{}") as { e?: string; at?: string };
    if (body.e?.startsWith("video_")) events.push(`${body.e} ${body.at}`);
    await r.fulfill({ status: 204, body: "" });
  });
  await page.goto("/story/");
  await state(page, "preview");
  await page.getByRole("button", { name: reach.filmSound.en }).click();
  await state(page, "playing");
  await page.locator("[data-film] video").evaluate((v: HTMLVideoElement) => void (v.currentTime = v.duration - 0.6));
  await state(page, "ended");
  await expect(page.locator(".film__poster")).toHaveCSS("opacity", "1");
  await expect(page.locator(".film__end a")).toHaveAttribute("href", /^https:\/\/wa\.me\//);
  const height = await film(page).evaluate((f) => f.clientHeight);
  await page.getByRole("button", { name: reach.filmAgain.en }).click();
  await state(page, "playing");
  expect(await at(page)).toBeLessThan(3);
  expect(await film(page).evaluate((f) => f.clientHeight)).toBe(height);
  // WebKit hides a beacon's body from tests.
  if (browserName === "chromium") expect(events.sort()).toEqual(["video_end story", "video_play story", "video_sound story"]);
});

test("with reduced motion nothing starts or loads until it is pressed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const asked = filmRequests(page);
  await page.goto("/story/");
  await expect(film(page)).toHaveAttribute("data-ready", "");
  await page.waitForTimeout(800);
  await state(page, "idle");
  expect(asked).toEqual([]);
  await page.getByRole("button", { name: reach.filmSound.en }).click();
  await state(page, "playing");
  expect(await muted(page)).toBe(false);
});

test("a film that doesn't load says so and leaves the page readable", async ({ page }) => {
  await page.route("**/media/*.mp4", (r) => r.abort());
  await page.goto("/story/");
  await state(page, "failed");
  await expect(page.getByText(reach.filmFailed.en)).toBeVisible();
  await expect(page.locator(".film__poster")).toHaveCSS("opacity", "1");
  await expect(page.locator(".story-text li").first()).toBeAttached();
});

test("nothing moves when the film starts, runs and gets its sound @desktop-only", async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { shift: number };
    w.shift = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) if (!e.hadRecentInput) w.shift += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/story/");
  await state(page, "preview");
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => (window as unknown as { shift: number }).shift)).toBeLessThan(0.01);
});

for (const theme of ["dark", "light"] as const)
  test(`axe: the player while it runs, stopped and at the end (${theme}) @desktop-only`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem("mh-theme", t), theme);
    await page.goto("/story/");
    const check = async () => (await new AxeBuilder({ page }).include("[data-film]").analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`);
    await state(page, "preview");
    expect(await check()).toEqual([]);
    await page.getByRole("button", { name: reach.filmSound.en }).click();
    await page.keyboard.press("Space");
    await state(page, "paused");
    expect(await check()).toEqual([]);
    await page.keyboard.press("Space");
    await page.locator("[data-film] video").evaluate((v: HTMLVideoElement) => void (v.currentTime = v.duration - 0.3));
    await state(page, "ended");
    await page.waitForTimeout(700);
    expect(await check()).toEqual([]);
  });

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("it is the browser's own player, with the parts as links", async ({ page }) => {
    await page.goto("/story/");
    await expect(page.locator("[data-film] video")).toHaveAttribute("controls", "");
    for (const ours of [".film__bar", ".film__sound", ".film__end"]) await expect(page.locator(ours)).toBeHidden();
    if (story.chapters.length > 1) await expect(film(page).locator("ol a").nth(1)).toHaveAttribute("href", /^\/story\/\?t=\d+$/);
  });
});

test("the films answer every form of Range @desktop-only", async ({ request }) => {
  const url = story.files.en.wide.src;
  const head = await request.head(url);
  expect(head.status()).toBe(200);
  expect(head.headers()["accept-ranges"]).toBe("bytes");
  expect(head.headers()["content-type"]).toBe("video/mp4");
  const size = Number(head.headers()["content-length"]);
  expect(size).toBeGreaterThan(1000);
  const get = async (range: string) => {
    const res = await request.get(url, { headers: { range } });
    return { status: res.status(), range: res.headers()["content-range"], length: (await res.body()).length };
  };
  // Safari's first question.
  expect(await get("bytes=0-1")).toEqual({ status: 206, range: `bytes 0-1/${size}`, length: 2 });
  expect(await get("bytes=-100")).toEqual({ status: 206, range: `bytes ${size - 100}-${size - 1}/${size}`, length: 100 });
  const open = await get("bytes=0-");
  expect(open.status).toBe(206);
  expect(open.length).toBe(Math.min(size, 1024 * 1024));
  expect((await get(`bytes=${size}-`)).status).toBe(416);
});
