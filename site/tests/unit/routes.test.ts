import { describe, expect, it } from "vitest";
import { pageByPath, publishedGuides, publishedServices, sitePages } from "@content/routes.ts";
import { profile } from "@content/profile.ts";
import { HOME_UPDATED, lastModified } from "~/lib/dates";
import { pageMeta } from "~/lib/page-meta";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

describe("the page list (content/routes.ts)", () => {
  it("has every page once, as an English path with both slashes", () => {
    const paths = sitePages.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) expect(p).toMatch(/^\/(?:[a-z0-9-]+\/)*$/);
    for (const p of paths) expect(p.startsWith("/ar/")).toBe(false);
    // Asked for by the plan as a 404: no such page may appear by accident.
    expect(paths).not.toContain("/hire/");
  });

  it("has a page for every published service, guide and case study, and for nothing unpublished", () => {
    const slugs = (kind: string) => sitePages.filter((p) => p.kind === kind).map((p) => p.slug);
    expect(slugs("service")).toEqual(publishedServices.map((s) => s.slug));
    expect(slugs("guide")).toEqual(publishedGuides.map((g) => g.slug));
    expect(slugs("case").sort()).toEqual(profile.caseStudies.map((c) => c.slug).sort());
    expect([...publishedServices, ...publishedGuides].every((p) => p.published)).toBe(true);
  });

  it("gives every page its own title, description and share card in both languages", () => {
    for (const l of ["en", "ar"] as const) {
      const titles = sitePages.map((p) => p.title[l]);
      const descriptions = sitePages.map((p) => p.description[l]);
      expect(new Set(titles).size, l).toBe(titles.length);
      expect(new Set(descriptions).size, l).toBe(descriptions.length);
      for (const p of sitePages) {
        expect(p.title[l].trim(), p.path).not.toBe("");
        expect(pageMeta(p.path, l), p.path).toBeDefined();
      }
    }
    expect(new Set(sitePages.map((p) => p.ogKey)).size).toBe(sitePages.length);
  });

  it("dates every page: published no later than changed, and the home page as new as its newest part", () => {
    for (const p of sitePages) {
      expect(p.published, p.path).toMatch(ISO);
      expect(p.updated >= p.published, p.path).toBe(true);
      expect(lastModified(p.path), p.path).toBe(p.updated);
      expect(lastModified(p.path === "/" ? "/ar/" : `/ar${p.path}`), p.path).toBe(p.updatedAr ?? p.updated);
      if (["service", "guide", "case"].includes(p.kind)) expect(HOME_UPDATED >= p.updated, p.path).toBe(true);
    }
  });

  it("finds a page by its path in either language", () => {
    for (const p of sitePages) {
      expect(pageByPath(p.path)).toBe(p);
      expect(pageByPath(p.path === "/" ? "/ar/" : `/ar${p.path}`)).toBe(p);
    }
    expect(pageByPath("/nope/")).toBeUndefined();
  });
});
