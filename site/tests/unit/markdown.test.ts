import { describe, expect, it } from "vitest";
import { publishedGuides, publishedServices, sitePages } from "@content/routes.ts";
import { story } from "@content/story.ts";
import { FEED, feed } from "~/lib/feed";
import { LOCALES } from "~/lib/i18n";
import { markdownOf, markdownPages, markdownPath } from "~/lib/markdown";
import { caseStudies } from "~/lib/site";

const SITE = "https://mohamedhatem.dev";
const READ = ["service", "guide", "case", "about", "story", "glossary", "hire"];

describe("the pages as Markdown (lib/markdown.ts)", () => {
  it("covers every page that is read, in both languages", () => {
    expect(markdownPages.map((p) => p.path)).toEqual(sitePages.filter((p) => READ.includes(p.kind)).map((p) => p.path));
    expect(markdownPath("/services/ai-chatbots/", "en")).toBe("/services/ai-chatbots.md");
    expect(markdownPath("/about/", "ar")).toBe("/ar/about.md");
  });

  it("opens with the title and the page to cite, in its own language, and leaves nothing unfinished", () => {
    for (const page of markdownPages)
      for (const l of LOCALES) {
        const text = markdownOf(page, l);
        const where = `${l} ${page.path}`;
        expect(text.match(/^# .+$/gm), where).toHaveLength(1);
        expect(text, where).toContain(`${SITE}${l === "ar" ? "/ar" : ""}${page.path}\n`);
        expect(text, where).not.toMatch(/undefined|\[object|\]\(\/|\{\w+\}|\n{3,}/);
        // The links of a page's text stay in its language.
        if (l === "ar") for (const [, path] of text.matchAll(/\]\(https:\/\/mohamedhatem\.dev(\/[^)]*)\)/g)) expect(path, where).toMatch(/^\/ar\/|^\/media\//);
        for (const table of text.matchAll(/(?:^\|.*\|$\n?)+/gm)) {
          const columns = table[0].trim().split("\n").map((row) => row.replace(/\\\|/g, "").split("|").length);
          expect(new Set(columns).size, `${where}: ${table[0].slice(0, 60)}`).toBe(1);
        }
      }
  });

  it("carries the whole text: every question, source, outcome and part", () => {
    const of = (path: string, l: "en" | "ar") => markdownOf(sitePages.find((p) => p.path === path)!, l);
    for (const l of LOCALES) {
      for (const s of publishedServices) for (const f of s.faqs) expect(of(`/services/${s.slug}/`, l)).toContain(f.q[l]);
      for (const g of publishedGuides) for (const b of g.body[l]) if (b.type === "sources") for (const x of b.items) expect(of(`/guides/${g.slug}/`, l)).toContain(x.href);
      for (const c of caseStudies) for (const o of c.outcome) expect(of(`/work/${c.slug}/`, l)).toContain(o.text[l]);
      for (const c of story.chapters) expect(of("/story/", l)).toContain(c.text[l]);
    }
  });
});

describe("the guides as a feed (lib/feed.ts)", () => {
  it("is Atom with every guide once, newest change first, and a date and an address for each", () => {
    for (const l of LOCALES) {
      const xml = feed(l);
      expect(xml).toContain(`<link rel="self" type="application/atom+xml" href="${SITE}${FEED[l]}"/>`);
      const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => m[1]!);
      expect(entries).toHaveLength(publishedGuides.length);
      const ids = entries.map((e) => e.match(/<id>([^<]+)</)![1]);
      expect(new Set(ids)).toEqual(new Set(publishedGuides.map((g) => `${SITE}${l === "ar" ? "/ar" : ""}/guides/${g.slug}/`)));
      const dates = entries.map((e) => e.match(/<updated>(\d{4}-\d{2}-\d{2}T00:00:00Z)</)![1]!);
      expect(dates).toEqual([...dates].sort().reverse());
      expect(xml).not.toMatch(/&(?!amp;|lt;|gt;|quot;)|\*\*|undefined/);
    }
  });
});
