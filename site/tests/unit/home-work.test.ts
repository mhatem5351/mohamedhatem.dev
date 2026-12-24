import { describe, expect, it } from "vitest";
import { profile } from "@content/profile.ts";
import { CASE_ACCENT, workAnchor, workLayout } from "~/lib/home-work";
import { caseStudies } from "~/lib/site";
import { ROLE_ACCENT } from "~/lib/trace";

describe("home page work layout", () => {
  const layout = workLayout();

  it("orders the work by company: Globant across the page, then ArabsStock, Wakeb, Empoweromics and the government assistant", () => {
    expect(layout.feature?.slug).toBe("sta-tourism-assistants");
    expect(layout.grid.map((c) => c.slug)).toEqual(["arabsstock-assistant", "wakeb-bilingual-chatbot", "empoweromics-ml", "gov-bilingual-assistant"]);
    // The main group is work done in a job; the contract and his own products come after it.
    for (const c of [layout.feature!, ...layout.grid]) expect(c.roleId, c.slug).not.toBeNull();
    // An even number of cards after the wide one: two by two, no row ends in a hole.
    expect(layout.grid.length % 2).toBe(0);
  });

  it("puts the shorter list next, and his own web products last", () => {
    expect(layout.more.map((c) => c.slug)).toEqual(["aip-semantic-search", "tabaqat-gis", "almajed-sales-assistant"]);
    expect(layout.built.map((c) => c.slug)).toEqual(["bloom-store", "logic-controls-website"]);
  });

  it("shows every case study once, in one order for the whole site", () => {
    const shown = [layout.feature!, ...layout.grid, ...layout.more, ...layout.built].map((c) => c.slug);
    expect(shown).toEqual(caseStudies.map((c) => c.slug));
    expect(new Set(shown.map((slug) => workAnchor({ slug }))).size).toBe(profile.caseStudies.length);
  });

  it("gives a job's first case study the colour that job has in the experience trace", () => {
    for (const slug of ["sta-tourism-assistants", "arabsstock-assistant", "wakeb-bilingual-chatbot", "empoweromics-ml", "tabaqat-gis"] as const) {
      const role = caseStudies.find((c) => c.slug === slug)!.roleId!;
      expect(CASE_ACCENT[slug], slug).toBe(ROLE_ACCENT[role]);
    }
  });
});

describe("what each job adds to the agent graph", () => {
  const roles = profile.experience.filter((r) => r.graph);

  it("covers the six companies of the logo row, each with one sourced line", () => {
    expect(roles.map((r) => r.id)).toEqual(["globant", "wakeb", "arabsstock", "tabaqat", "empoweromics", "mdp"]);
    for (const r of roles) {
      expect(r.graph!.parts.length, r.id).toBeGreaterThan(0);
      expect(new Set(r.graph!.parts).size, r.id).toBe(r.graph!.parts.length);
      for (const l of ["en", "ar"] as const) expect(r.graph!.line[l].length, `${r.id} ${l}`).toBeLessThanOrEqual(100);
    }
  });

  it("links to a case study of the same job, and says so plainly when there is none", () => {
    for (const r of roles) {
      if (r.graph!.caseStudy) expect(r.caseStudies, r.id).toContain(r.graph!.caseStudy);
      else expect(r.caseStudies, r.id).toEqual([]);
    }
  });

  it("never calls the Globant runtime multi-agent or in production", () => {
    const g = roles.find((r) => r.id === "globant")!.graph!;
    expect(`${g.line.en} ${g.line.ar}`).not.toMatch(/multi-?agent|production|الإنتاج|متعدد/i);
  });

  it("every part of the graph is somebody's: each node was added by a job", () => {
    const parts = new Set(roles.flatMap((r) => r.graph!.parts));
    expect([...parts].sort()).toEqual(["data", "evaluate", "generate", "gpu", "guard", "orchestrator", "rerank", "retrieve", "tools"]);
  });
});
