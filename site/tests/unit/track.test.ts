import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EVENT_MAX_BODY, EVENT_NAMES } from "../../../worker/src/event/names";
import { eventOfHref, sourceOf } from "../../src/scripts/track";

describe("the source of a visit", () => {
  const own = "mohamedhatem.dev";
  it("comes from the referrer's host, and never keeps the referrer", () => {
    for (const [referrer, source] of [
      ["", "direct"],
      ["https://mohamedhatem.dev/work/", "direct"],
      ["https://www.google.com/", "google"],
      ["https://www.google.com.sa/search?q=x", "google"],
      ["android-app://com.google.android.googlequicksearchbox/", "google"],
      ["https://gemini.google.com/", "gemini"],
      ["https://chatgpt.com/", "chatgpt"],
      ["https://www.perplexity.ai/", "perplexity"],
      ["https://copilot.microsoft.com/", "copilot"],
      ["https://www.bing.com/", "bing"],
      ["https://lnkd.in/abc", "linkedin"],
      ["https://www.linkedin.com/feed/", "linkedin"],
      ["https://github.com/mhatem5351", "github"],
      ["https://notgoogle.example/", "other"],
    ] as const)
      expect(sourceOf(referrer, "", own), referrer).toBe(source);
  });
  it("utm_source wins over the referrer", () => {
    expect(sourceOf("https://www.google.com/", "?utm_source=chatgpt.com", own)).toBe("chatgpt");
    expect(sourceOf("", "?utm_source=LinkedIn", own)).toBe("linkedin");
    expect(sourceOf("", "?utm_source=newsletter", own)).toBe("other");
  });
});

describe("contact links nobody labelled", () => {
  it("count by where they lead", () => {
    expect(eventOfHref("https://wa.me/201142070946?text=Hi")).toBe("whatsapp");
    expect(eventOfHref("mailto:hatem@mohamedhatem.dev")).toBe("email");
    expect(eventOfHref("https://www.linkedin.com/in/mohamed-hatem-6a5790173")).toBe("linkedin");
    expect(eventOfHref("/cv/Mohamed-Hatem-CV.pdf")).toBe("cv_pdf");
    expect(eventOfHref("/mohamed-hatem.vcf")).toBe("vcard");
    for (const other of ["/work/", "/cv/", "https://business.whatsapp.com/products", "https://www.linkedin.com/company/x"]) expect(eventOfHref(other), other).toBeUndefined();
  });
});

describe("track", () => {
  const sent: { url: string; body: string }[] = [];
  const page = (pathname: string, lang: string, referrer = "", search = "") => {
    vi.stubGlobal("location", { pathname, search, hostname: "mohamedhatem.dev" });
    vi.stubGlobal("document", { referrer, documentElement: { lang } });
  };
  beforeEach(() => {
    vi.resetModules(); // the double-click memory lives in the module
    sent.length = 0;
    const store = new Map<string, string>();
    vi.stubGlobal("sessionStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
    vi.stubGlobal("navigator", { sendBeacon: (url: string, body: string) => (sent.push({ url, body }), true) });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("sends one small text request with the English path, the language and the source", async () => {
    page("/ar/services/ai-chatbots/", "ar", "https://www.google.com/");
    const { track } = await import("../../src/scripts/track");
    track("whatsapp", "hero");
    expect(sent).toHaveLength(1);
    expect(sent[0]!.url).toBe("/api/event");
    // A string, not a Blob: text/plain needs no CORS preflight and is what the Worker expects.
    expect(JSON.parse(sent[0]!.body)).toEqual({ e: "whatsapp", at: "hero", p: "/services/ai-chatbots/", l: "ar", s: "google" });
    expect(sent[0]!.body.length).toBeLessThan(EVENT_MAX_BODY);
  });

  it("counts a double click once, and another action straight away", async () => {
    page("/", "en");
    const { track } = await import("../../src/scripts/track");
    track("whatsapp", "hero");
    track("whatsapp", "hero");
    track("email", "hero");
    expect(sent.map((s) => JSON.parse(s.body).e)).toEqual(["whatsapp", "email"]);
  });

  it("keeps the first page's source for the rest of the visit", async () => {
    page("/", "en", "https://chatgpt.com/");
    const { track } = await import("../../src/scripts/track");
    track("chat_open", "chat");
    page("/work/", "en", "https://mohamedhatem.dev/");
    track("whatsapp", "footer");
    expect(sent.map((s) => JSON.parse(s.body).s)).toEqual(["chatgpt", "chatgpt"]);
  });

  it("never throws: storage blocked, or a browser without sendBeacon", async () => {
    page("/", "en");
    vi.stubGlobal("sessionStorage", undefined);
    vi.stubGlobal("navigator", {});
    const { track } = await import("../../src/scripts/track");
    for (const e of EVENT_NAMES) expect(() => track(e)).not.toThrow();
  });
});
