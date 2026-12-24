import { describe, expect, it } from "vitest";
import { guideGroups, publishedGuides, publishedServices, serviceGroups } from "@content/routes.ts";
import { casesOfService, guidesNear, guidesOfCase, guidesOfService, servicesNear, servicesOfCase, servicesOfGuide } from "~/lib/related";
import { caseStudies } from "~/lib/site";

const slugs = (items: readonly { slug: string }[]) => items.map((x) => x.slug);

describe("related pages (lib/related.ts) and groups (content/routes.ts)", () => {
  it("puts every published service and guide in exactly one group, and shows no empty group", () => {
    expect(slugs(serviceGroups.flatMap((g) => g.items)).sort()).toEqual(slugs(publishedServices).sort());
    expect(slugs(guideGroups.flatMap((g) => g.items)).sort()).toEqual(slugs(publishedGuides).sort());
    for (const g of [...serviceGroups, ...guideGroups]) {
      expect(g.items.length, g.id).toBeGreaterThan(0);
      expect(g.lead.en.length * g.lead.ar.length, g.id).toBeGreaterThan(0);
    }
  });

  it("links a case and its services both ways", () => {
    for (const cs of caseStudies) {
      const shown = servicesOfCase(cs.slug);
      if (publishedServices.some((s) => s.slug === cs.service)) expect(shown[0]!.slug, cs.slug).toBe(cs.service);
      for (const s of shown) expect(slugs(casesOfService(s.slug)), `${s.slug} → ${cs.slug}`).toContain(cs.slug);
    }
  });

  it("links a guide and its services both ways", () => {
    for (const g of publishedGuides) for (const s of servicesOfGuide(g.slug)) expect(slugs(guidesOfService(s.slug)), `${s.slug} → ${g.slug}`).toContain(g.slug);
  });

  it("never offers a page to itself, nor one twice, and stays within its limit", () => {
    for (const s of publishedServices) {
      const near = slugs(servicesNear(s.slug));
      expect(near).not.toContain(s.slug);
      expect(new Set(near).size).toBe(near.length);
      expect(near.length).toBeLessThanOrEqual(4);
      expect(near.length, s.slug).toBeGreaterThan(0);
    }
    for (const g of publishedGuides) {
      const near = slugs(guidesNear(g.slug));
      expect(near).not.toContain(g.slug);
      expect(new Set(near).size).toBe(near.length);
      expect(near.length).toBe(Math.min(3, publishedGuides.length - 1));
    }
    for (const cs of caseStudies) expect(guidesOfCase(cs.slug, 2).length).toBeLessThanOrEqual(2);
  });
});
