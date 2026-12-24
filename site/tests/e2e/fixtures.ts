/**
 * Shared fixtures: every test page gets
 *  - third-party stubs: the Cloudflare Web Analytics beacon (empty script) and Turnstile (a fake api.js whose
 *    render() calls back with a test token), so tests are hermetic and deterministic;
 *  - /api/event answered with 204 (contact actions; enquiries.spec.ts reads the requests);
 *  - /api/chat answered with 503 "unavailable" unless a test routes it (the widget then shows its offline state);
 *  - the career video at rest, as for a visitor who saves data: a film that loads keeps the network busy for as long as
 *    it plays, and a page would never count as loaded. `test.use({ film: true })` lets it run (story.spec.ts);
 *  - a console/pageerror collector (`errors`), asserted empty by the page sweep.
 */
import { test as base, expect, type Page } from "@playwright/test";

export const TURNSTILE_STUB = `
  (function () {
    const widgets = {};
    const issue = (id) => setTimeout(() => { const o = widgets[id]; o && o.callback && o.callback("test-token"); }, 30);
    window.turnstile = {
      render(el, opts) {
        const id = "ts-" + Math.random().toString(36).slice(2);
        const box = typeof el === "string" ? document.querySelector(el) : el;
        if (box) box.setAttribute("data-turnstile-stub", id);
        widgets[id] = opts || {};
        issue(id);
        return id;
      },
      reset(id) { if (id && widgets[id]) issue(id); else Object.keys(widgets).forEach(issue); },
      remove(id) { delete widgets[id]; },
      getResponse() { return "test-token"; },
      execute(id) { issue(id); },
      ready(cb) { cb && cb(); },
    };
    const s = document.currentScript; const u = s && s.src ? new URL(s.src) : null;
    const onload = u && u.searchParams.get("onload");
    if (onload && typeof window[onload] === "function") window[onload]();
  })();
`;

export async function stubThirdParties(page: Page): Promise<void> {
  await page.route("https://static.cloudflareinsights.com/**", (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  await page.route("https://cloudflareinsights.com/**", (r) => r.fulfill({ status: 204, body: "" }));
  await page.route("https://challenges.cloudflare.com/**", (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: TURNSTILE_STUB }));
  await page.route("**/api/event", (r) => r.fulfill({ status: 204, body: "" }));
  await page.route("**/api/chat", (r) =>
    r.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ error: "unavailable", message: "offline in tests" }) }),
  );
}

/** Messages that are expected and harmless in tests (e.g. the mocked API's status codes). */
const IGNORED = [/status of 503/, /status of 404 \(Not Found\)/, /Failed to load resource.*\/api\//];
/**
 * WebKit engine quirk: any <select> on a page whose style-src has no 'unsafe-inline' logs this, because WebKit
 * applies its own user-agent stylesheet inside the select's shadow tree and checks it against the page CSP. The
 * select still renders and works (verified on the contact form); it is not a stylesheet of ours.
 *
 * The test build of WebKit ships without the pictures of its own video buttons and says so for every <video controls>
 * (the career video before its script takes over).
 */
const WEBKIT_IGNORED = [/^Refused to apply a stylesheet because its hash, its nonce, or 'unsafe-inline' does not appear in the style-src directive/, /^Button failed to load, iconName = /];

/** Answers "yes" to prefers-reduced-data, which only the career video asks for (scripts/film.ts). */
function restFilms(): void {
  const real = window.matchMedia.bind(window);
  window.matchMedia = (query) => real(query === "(prefers-reduced-data: reduce)" ? "all" : query);
}

export const test = base.extend<{ errors: string[]; film: boolean }>({
  film: [false, { option: true }],
  // auto: every test gets the stubs and the collector, even when it doesn't read `errors`.
  errors: [
    async ({ page, browserName, film }, use) => {
    const errors: string[] = [];
    const ignored = browserName === "webkit" ? [...IGNORED, ...WEBKIT_IGNORED] : IGNORED;
    page.on("console", (msg) => {
      if (msg.type() !== "error") return;
      const text = msg.text();
      if (!ignored.some((re) => re.test(text))) errors.push(text);
    });
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
    await stubThirdParties(page);
    if (!film) await page.addInitScript(restFilms);
    await use(errors);
    },
    { auto: true },
  ],
});

export { expect };

/**
 * A plain "open the chat" button in the page's header, for the scenarios about the chat itself: it works like every
 * [data-open-chat] button of the site (scripts/site.ts and chat.ts listen on the document) and doesn't depend on where
 * the design puts its own. Returns its selector; adding it twice changes nothing.
 */
export async function askButton(page: Page): Promise<string> {
  await page.evaluate(() => {
    if (document.querySelector("[data-test-ask]")) return;
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "Ask";
    b.dataset.testAsk = b.dataset.openChat = "";
    b.setAttribute("aria-haspopup", "dialog");
    b.setAttribute("aria-expanded", "false");
    Object.assign(b.style, { position: "absolute", insetBlockStart: "8px", insetInlineEnd: "80px", width: "48px", height: "44px", zIndex: "1" });
    document.querySelector("[data-nav]")!.append(b);
  });
  return "[data-test-ask]";
}

/** Marks the page's first visible element for `selector`, so in-page checks can find the same one. */
export async function markVisible(page: Page, selector: string): Promise<string> {
  await page.evaluate((sel) => {
    document.querySelector("[data-test-target]")?.removeAttribute("data-test-target");
    const el = [...document.querySelectorAll<HTMLElement>(sel)].find((x) => x.checkVisibility({ visibilityProperty: true }));
    el?.setAttribute("data-test-target", "");
  }, selector);
  await expect(page.locator("[data-test-target]")).toHaveCount(1);
  return "[data-test-target]";
}

/** Sets the stored theme before any script runs. */
export async function useTheme(page: Page, theme: "light" | "dark"): Promise<void> {
  await page.addInitScript((t) => {
    try {
      localStorage.setItem("mh-theme", t);
    } catch {}
  }, theme);
}
