import { describe, expect, it } from "vitest";
import { briefChannels, briefLanguages, briefNeeds, briefSources, briefTimings } from "@content/brief.ts";
import { CRITICAL_MAX, LINK_MAX, NEEDS, briefMessage, messageLink, needFromUrl } from "~/lib/brief";
import { whatsappHref } from "~/lib/site";

const WA = "https://wa.me/201000000000?text=";

describe("briefMessage", () => {
  it("writes a message a client can send as it is", () => {
    expect(briefMessage({ need: "data", channel: "staff", source: "database", language: "both", timing: "months", critical: "yesterday's sales by branch" }, "en")).toBe(
      "Hi Hatem, I'd like an assistant that answers from our documents or data, in Arabic and English. Our staff will use it. It should know our database. Timing: in the next few months. It must never get this wrong: yesterday's sales by branch. (From mohamedhatem.dev/start)",
    );
    expect(briefMessage({ need: "chatbot", channel: "website", source: "catalogue", language: "both", timing: "soon", critical: "هل المنتج متوفر؟" }, "ar")).toBe(
      "مرحبًا حاتم، أريد شات بوت لعملائنا، بالعربية والإنجليزية. سيُستخدم على موقعنا الإلكتروني. مصدر معلوماته قائمة منتجاتنا أو موقعنا. الموعد: قريبًا. سؤال لا يجوز أن يخطئ فيه: هل المنتج متوفر؟ (من mohamedhatem.dev/start)",
    );
  });

  it("has words for every option of every question, in both languages", () => {
    expect([...NEEDS].sort()).toEqual(briefNeeds.map((n) => n.id).sort());
    for (const locale of ["en", "ar"] as const) {
      const all = [
        ...briefNeeds.map((o) => briefMessage({ need: o.id }, locale)),
        ...briefChannels.map((o) => briefMessage({ need: "chatbot", channel: o.id }, locale)),
        ...briefSources.map((o) => briefMessage({ need: "chatbot", source: o.id }, locale)),
        ...briefLanguages.map((o) => briefMessage({ need: "chatbot", language: o.id }, locale)),
        ...briefTimings.map((o) => briefMessage({ need: "chatbot", timing: o.id }, locale)),
      ];
      // "chatbot" alone is one of the needs; every other message is its own text
      expect(new Set(all).size).toBe(all.length);
      for (const text of all) {
        expect(text).not.toMatch(/undefined|\s{2}|\.\.|\s[.,،]/);
        expect(text.endsWith(")")).toBe(true);
      }
    }
  });

  it("leaves out what wasn't answered, and trims the open question", () => {
    expect(briefMessage({}, "en")).toBe("Hi Hatem, I have a project in mind and I'd like your advice on what to build. (From mohamedhatem.dev/start)");
    expect(briefMessage({ need: "web", critical: "   " }, "en")).not.toContain("never get this wrong");
    expect(briefMessage({ need: "web", critical: "a ".repeat(400) }, "en").length).toBeLessThan(CRITICAL_MAX + 200);
  });

  it("fits a WhatsApp link in both languages, whatever was picked", () => {
    const longest = <T extends { id: string }>(options: readonly T[], key: string, locale: "en" | "ar") =>
      options.map((o) => o.id).sort((a, b) => briefMessage({ [key]: b }, locale).length - briefMessage({ [key]: a }, locale).length)[0] as never;
    for (const locale of ["en", "ar"] as const) {
      const message = briefMessage(
        {
          need: longest(briefNeeds, "need", locale),
          channel: longest(briefChannels, "channel", locale),
          source: longest(briefSources, "source", locale),
          language: longest(briefLanguages, "language", locale),
          timing: longest(briefTimings, "timing", locale),
        },
        locale,
      );
      const { href, cut } = messageLink(WA, message);
      expect(cut, locale).toBe(false);
      expect(href.length, locale).toBeLessThan(2000);
    }
  });
});

describe("messageLink", () => {
  it("never passes the limit, cuts at a word and says so", () => {
    const { href, cut } = messageLink(WA, "كلمة ".repeat(900));
    expect(cut).toBe(true);
    expect(href.length).toBeLessThanOrEqual(LINK_MAX);
    expect(decodeURIComponent(href.slice(WA.length))).toMatch(/كلمة…$/);
  });
  it("copes with one unbroken word and a cut emoji", () => {
    for (const text of ["x".repeat(5000), "🙂".repeat(900)]) {
      const { href } = messageLink(WA, text);
      expect(href.length).toBeLessThanOrEqual(LINK_MAX);
      expect(() => decodeURIComponent(href.slice(WA.length))).not.toThrow();
    }
  });
});

describe("needFromUrl", () => {
  it("reads a known need and nothing else", () => {
    expect(needFromUrl("https://mohamedhatem.dev/start/?need=data")).toBe("data");
    expect(needFromUrl("/ar/start/?need=private&x=1")).toBe("private");
    for (const bad of ["/start/", "/start/?need=", "/start/?need=DATA", "/start/?need=<b>", "::"]) expect(needFromUrl(bad), bad).toBeUndefined();
  });
  it("the general WhatsApp link still works without a brief", () => expect(whatsappHref("en")).toContain("?text="));
});
