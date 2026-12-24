/** The home page's agent graph, job by job (content/profile.ts `Role.graph`, lib/company-graph.ts). */
import { describe, expect, it } from "vitest";
import brand from "~/assets/logos/brand/brand.json";
import { profile, type GraphPart } from "@content/profile.ts";
import { LABEL } from "~/components/hero-graph/graph-data";
import { graphRoles, graphYears } from "~/lib/company-graph";

/** What a role's own facts must say (its bullets and the case studies done in it) before a part lights for it. */
const EVIDENCE: Readonly<Record<GraphPart, RegExp>> = {
  orchestrator: /LangGraph|\bagents?\b/,
  retrieve: /retriev|semantic search|vector search|fuzzy|BM25/i,
  rerank: /re-?rank/i,
  guard: /guardrail|approval gate|moderation|injection|validat|permission|read-only/i,
  evaluate: /evaluat|DeepEval|LLM.as.a.judge|\btest(s|ed|ing)?\b/i,
  generate: /Qwen|Gemini|GPT|LLM|Claude/,
  tools: /\btools?\b|MCP|API/i,
  data: /pipeline|SQL|scrap|dataset|data (collection|from)|PostGIS/i,
  gpu: /A100|vLLM|GPU/,
};

describe("the career in the agent graph", () => {
  it("covers the six companies of the logo row, newest first", () => {
    expect(graphRoles.map((r) => r.id)).toEqual(["globant", "wakeb", "arabsstock", "tabaqat", "empoweromics", "mdp"]);
    expect(graphRoles.map((r) => r.period.start)).toEqual(graphRoles.map((r) => r.period.start).sort().reverse());
    expect(Object.keys(brand.logos).sort()).toEqual(graphRoles.map((r) => r.id).sort());
  });

  it("lights a part only when the role's own facts name it", () => {
    for (const r of graphRoles) {
      const facts = JSON.stringify([r.bullets, r.stack, profile.caseStudies.filter((c) => c.roleId === r.id)]);
      expect(r.graph.parts.length, r.id).toBeGreaterThan(0);
      expect(new Set(r.graph.parts).size, r.id).toBe(r.graph.parts.length);
      for (const p of r.graph.parts) {
        expect(LABEL[p], `${r.id}: ${p} is a node`).toBeTruthy();
        expect(facts, `${r.id}: ${p}`).toMatch(EVIDENCE[p]);
      }
    }
  });

  it("every part of the graph belongs to at least one job", () => {
    const parts = new Set(graphRoles.flatMap((r) => r.graph.parts));
    expect(Object.keys(EVIDENCE).filter((p) => !parts.has(p as GraphPart))).toEqual([]);
  });

  it("says one short line in both languages; the Globant line never says multi-agent or in production", () => {
    for (const r of graphRoles)
      for (const text of [r.graph.line.en, r.graph.line.ar]) {
        expect(text.length, `${r.id}: ${text}`).toBeLessThanOrEqual(100);
        if (r.id === "globant") expect(text).not.toMatch(/multi-?agent|in production|متعدد الوكلاء|في الإنتاج/i);
      }
  });

  it("links to a case study done in that job", () => {
    for (const r of graphRoles) if (r.graph.caseStudy) expect(profile.caseStudies.find((c) => c.slug === r.graph.caseStudy)?.roleId, r.id).toBe(r.id);
  });

  it("writes the years in the page's words", () => {
    const by = (id: string) => graphRoles.find((r) => r.id === id)!;
    expect(graphYears(by("globant"), "en")).toBe("2026 – Present");
    expect(graphYears(by("wakeb"), "en")).toBe("2024–2026");
    expect(graphYears(by("mdp"), "ar")).toMatch(/^\d{4}(–\d{4})?$/);
  });
});
