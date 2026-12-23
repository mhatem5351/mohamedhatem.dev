import { describe, expect, it } from "vitest";
import { profile } from "@content/profile.ts";
import { CASE_SLUGS, PAGES } from "../e2e/pages";

describe("e2e page list", () => {
  it("covers every case study in profile.ts, and every page in both languages", () => {
    expect([...CASE_SLUGS].sort()).toEqual(profile.caseStudies.map((c) => c.slug).sort());
    for (const p of PAGES.filter((x) => !x.startsWith("/ar/"))) expect(PAGES, p).toContain(p === "/" ? "/ar/" : `/ar${p}`);
  });
});
