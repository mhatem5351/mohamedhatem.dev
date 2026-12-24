import { describe, expect, it } from "vitest";
import { profile } from "@content/profile.ts";
import { sitePages } from "@content/routes.ts";
import { llmsFullTxt, llmsTxt, llmsTxtAr } from "~/lib/llms";

const headings = (text: string) => [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1]);

describe("llms.txt", () => {
  it("opens with the one sentence that describes him, then services, guides, work and contact; roles come after", () => {
    const text = llmsTxt();
    expect(text.split("\n").slice(0, 3)).toEqual([`# ${profile.basics.name.en}`, "", `> ${profile.basics.entity.en} He is AI Team Lead at Globant.`]);
    expect(headings(text).slice(0, 5)).toEqual(["Services", "Guides", "Case studies", "Contact", "Experience"]);
    expect(headings(llmsFullTxt()).slice(0, 4)).toEqual(["Services", "Guides", "Case studies", "Contact"]);
    expect(text.indexOf(profile.basics.openTo.line.en)).toBeGreaterThan(text.indexOf("## Experience"));
  });

  it("the Arabic summary has the same parts, in Arabic, and links the Arabic pages", () => {
    const text = llmsTxtAr();
    expect(text).toContain(`> ${profile.basics.entity.ar}`);
    expect(headings(text)).toHaveLength(5);
    expect(headings(text).join("")).not.toMatch(/[A-Za-z]/);
    for (const [, path] of text.matchAll(/\]\(https:\/\/mohamedhatem\.dev(\/[^)]*)\)/g)) if (!/^\/(cv\/.*\.pdf|llms\.txt)$/.test(path!)) expect(path).toMatch(/^\/ar\//);
  });

  it("links every page that answers something, and only pages that exist; each with its Markdown copy", () => {
    const known = new Set(sitePages.map((p) => p.path));
    for (const [text, ar] of [[llmsTxt(), ""], [llmsFullTxt(), ""], [llmsTxtAr(), "/ar"]] as const) {
      for (const p of sitePages.filter((x) => ["service", "guide", "case", "start", "about", "story", "glossary", "hire"].includes(x.kind))) {
        expect(text, p.path).toContain(`(https://mohamedhatem.dev${ar}${p.path})`);
        if (p.kind !== "start") expect(text, p.path).toContain(`(https://mohamedhatem.dev${ar}${p.path.slice(0, -1)}.md)`);
      }
      for (const [, path] of text.matchAll(/\]\(https:\/\/mohamedhatem\.dev(\/[^)#.?]*)(?:\?[^)#]*)?\)/g)) expect(known.has(path!.replace(/^\/ar\//, "/")), path).toBe(true);
      // Page copy is written for the site's renderer: no emphasis marks or site-relative links may be left.
      expect(text).not.toMatch(/\*\*|\]\(\//);
      expect(text).not.toMatch(/undefined|\[object/);
    }
  });
});
