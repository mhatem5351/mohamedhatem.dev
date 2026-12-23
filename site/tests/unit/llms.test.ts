import { describe, expect, it } from "vitest";
import { profile } from "@content/profile.ts";
import { sitePages } from "@content/routes.ts";
import { llmsFullTxt, llmsTxt } from "~/lib/llms";

const headings = (text: string) => [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1]);

describe("llms.txt", () => {
  it("opens with the one sentence that describes him, then services, guides, work and contact; roles come after", () => {
    const text = llmsTxt();
    expect(text.split("\n").slice(0, 3)).toEqual([`# ${profile.basics.name.en}`, "", `> ${profile.basics.entity.en} He is AI Team Lead at Globant.`]);
    expect(headings(text).slice(0, 5)).toEqual(["Services", "Guides", "Case studies", "Contact", "Experience"]);
    expect(headings(llmsFullTxt()).slice(0, 4)).toEqual(["Services", "Guides", "Case studies", "Contact"]);
    expect(text.indexOf(profile.basics.openTo.line.en)).toBeGreaterThan(text.indexOf("## Experience"));
  });

  it("links every service, guide and case study, and only pages that exist", () => {
    const known = new Set(sitePages.map((p) => p.path));
    for (const text of [llmsTxt(), llmsFullTxt()]) {
      for (const p of sitePages.filter((x) => ["service", "guide", "case", "start", "about"].includes(x.kind))) expect(text, p.path).toContain(`(https://mohamedhatem.dev${p.path})`);
      for (const [, path] of text.matchAll(/\]\(https:\/\/mohamedhatem\.dev(\/[^)#.?]*)(?:\?[^)#]*)?\)/g)) expect(known.has(path!.replace(/^\/ar\//, "/")), path).toBe(true);
      // Page copy is written for the site's renderer: no emphasis marks or site-relative links may be left.
      expect(text).not.toMatch(/\*\*|\]\(\//);
      expect(text).not.toMatch(/undefined|\[object/);
    }
  });
});
