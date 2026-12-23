import { describe, expect, it } from "vitest";
import { profile } from "@content/profile.ts";
import { readdirSync } from "node:fs";
import { architectureText, askQuestion, caseLogo, datedByRole, decisionOf, edgesOf, eyebrowParts, nodesByKind, periodInfo, screenGroups, sharesRolePeriod, sourcesText, stackGroups, tocOf } from "~/lib/case";
import { CASE_DIAGRAMS, diagram } from "~/lib/diagrams";

describe("case-study helpers", () => {
  for (const cs of profile.caseStudies) {
    it(`${cs.slug}: renders every component and connection, in both languages`, () => {
      expect(nodesByKind(cs).flatMap((g) => g.nodes)).toHaveLength(cs.architecture.nodes.length);
      for (const locale of ["en", "ar"] as const) {
        expect(edgesOf(cs, locale)).toHaveLength(cs.architecture.edges.length);
        expect(sourcesText(cs.source, locale).length).toBeGreaterThan(0);
        expect(askQuestion(cs, locale)).toContain(cs.shortTitle[locale]);
        const eb = eyebrowParts(cs, locale);
        expect(eb.company).toBeTruthy();
        expect(periodInfo(cs, locale).main).toBeTruthy();
      }
      expect(stackGroups(cs).flatMap((g) => g.items).sort()).toEqual([...cs.stack].sort());
    });
  }

  it("shows each case study's own organisation in its logo tile, never another client's", () => {
    // Only the site built for Logic Controls may carry its mark (it was the helper's fallback once, and a new case study
    // without a tile silently showed it).
    for (const cs of profile.caseStudies) {
      const logo = caseLogo(cs);
      expect(logo.monogram, cs.slug).toBeTruthy();
      if (cs.slug === "logic-controls-website") expect(logo.file).toBe("logic-controls");
      else expect(logo.file, cs.slug).not.toBe("logic-controls");
      if (cs.client?.tile) expect(logo, cs.slug).toEqual(cs.client.tile);
    }
    expect(caseLogo(profile.caseStudies.find((c) => c.slug === "almajed-sales-assistant")!).file).toMatch(/almajed/);
  });

  it("gives a length only to finished work (a count for work still going on would go stale)", () => {
    for (const cs of profile.caseStudies)
      if (cs.period.end === null) for (const locale of ["en", "ar"] as const) expect(periodInfo(cs, locale).small, cs.slug).toBeUndefined();
  });

  it("does not print the architecture sentence twice when figure 1 already carries it", () => {
    for (const cs of profile.caseStudies)
      for (const locale of ["en", "ar"] as const) {
        const text = architectureText(cs, locale);
        const main = CASE_DIAGRAMS[cs.slug]?.[0];
        if (text) expect(text).not.toBe(diagram(main!).caption[locale]);
        else if (main) expect(diagram(main).caption[locale].trim()).toBe(cs.architecture.caption[locale].trim());
      }
  });

  it("lists every full case study's sections in the TOC, with unique anchors", () => {
    for (const cs of profile.caseStudies.filter((c) => c.depth === "full")) {
      const toc = tocOf(cs, "en");
      expect(toc.length).toBeGreaterThanOrEqual(4);
      expect(new Set(toc.map((t) => JSON.stringify(t))).size).toBe(toc.length);
    }
  });

  it("only quotes decisions the sources state (a verbatim approach fact)", () => {
    for (const cs of profile.caseStudies) {
      const d = decisionOf(cs);
      if (d) expect(cs.approach[d.index]).toBe(d.fact);
    }
  });

  it("dates work that shares a role's period as 'during the role', not as the project's own dates", () => {
    for (const slug of ["gov-bilingual-assistant", "aip-semantic-search", "wakeb-bilingual-chatbot"] as const) {
      const cs = profile.caseStudies.find((c) => c.slug === slug)!;
      expect(periodInfo(cs, "en").isRolePeriod, slug).toBe(true);
      expect(sharesRolePeriod(cs), slug).toBe(true);
    }
    // A role with one case study: that case study is the role's work, dated by it.
    const arabsstock = profile.caseStudies.find((c) => c.slug === "arabsstock-assistant")!;
    expect(sharesRolePeriod(arabsstock)).toBe(false);
    expect(datedByRole(arabsstock)).toBe(true);
    expect(datedByRole(profile.caseStudies.find((c) => c.slug === "logic-controls-website")!)).toBe(false);
  });

  it("lists the approach among the technical sections only where a delivery ledger tells the story instead", () => {
    for (const cs of profile.caseStudies.filter((c) => c.depth === "full")) {
      const ids = tocOf(cs, "en").map((t) => t.id);
      expect(ids.includes("approach"), cs.slug).toBe(!!cs.delivery);
      expect(ids[0]).toBe("problem");
      expect(ids.at(-1)).toBe("sources");
    }
  });
});

describe("screens gallery", () => {
  const sta = profile.caseStudies.find((c) => c.slug === "sta-tourism-assistants")!;

  it("has screens only where they may be shown, each file present", () => {
    // Approved captures (the named STA and Al Majed Oud case studies), or public pages of a site anyone can open.
    const APPROVED = ["sta-tourism-assistants", "almajed-sales-assistant"];
    const PUBLIC_SITES = ["bloom-store", "logic-controls-website"];
    for (const slug of APPROVED) expect(profile.caseStudies.find((c) => c.slug === slug)?.screens?.length, slug).toBeGreaterThan(0);
    for (const cs of profile.caseStudies.filter((c) => c.screens?.length)) {
      expect([...APPROVED, ...PUBLIC_SITES], cs.slug).toContain(cs.slug);
      const present = readdirSync(new URL(`../../src/assets/screens/${cs.slug}/`, import.meta.url));
      for (const s of cs.screens!) expect(present, s.file).toContain(s.file);
    }
    // Al Majed Oud: demo-data chat screens, each captioned as such (the sign-in screen has no data), files present.
    const almajed = profile.caseStudies.find((c) => c.slug === "almajed-sales-assistant")!;
    const almajedFiles = readdirSync(new URL("../../src/assets/screens/almajed-sales-assistant/", import.meta.url));
    for (const s of almajed.screens!) {
      expect(almajedFiles, s.file).toContain(s.file);
      expect(s.density, s.file).toBe(s.frame === "desktop" ? 2 : 1);
      if (!/sign-in/.test(s.file)) {
        expect(s.caption.en, s.file).toMatch(/illustrative demo data/);
        expect(s.caption.ar, s.file).toMatch(/بيانات توضيحية/);
      }
    }
    expect(almajed.screensNote?.en).toMatch(/illustrative demo data/);
    const files = readdirSync(new URL("../../src/assets/screens/sta-tourism-assistants/", import.meta.url));
    expect(sta.screens!.length).toBeGreaterThanOrEqual(4);
    expect(sta.screens!.length).toBeLessThanOrEqual(6);
    for (const s of sta.screens!) {
      expect(files, s.file).toContain(s.file);
      for (const locale of ["en", "ar"] as const) {
        expect(s.alt[locale].length, s.file).toBeGreaterThan(5);
        expect(s.caption[locale].length, s.file).toBeGreaterThan(20);
      }
      // 1x captures are the phone screen and the dialog; the desktop screens are 2x.
      expect(s.density, s.file).toBe(s.frame === "desktop" ? 2 : 1);
    }
  });

  it("groups screens by product, a lead across the grid only with three or more desktop screens, phone and dialog beside", () => {
    const groups = screenGroups(sta);
    expect(groups.map((g) => g.product.en)).toEqual(["Noura, for visitors", "The staff assistant"]);
    const [noura, staff] = groups;
    expect(noura!.slots.map((s) => s.place)).toEqual(["lead", "main", "main", "side"]);
    expect(noura!.slots[3]!.rows).toBe(2);
    expect(staff!.slots.map((s) => s.place)).toEqual(["main", "side"]);
    expect(staff!.slots[1]!.rows).toBe(1);
    expect(groups.flatMap((g) => g.slots.map((s) => s.screen))).toEqual(sta.screens);
    expect(screenGroups(profile.caseStudies.find((c) => c.slug === "arabsstock-assistant")!)).toEqual([]);
  });

  it("keeps the STA case study at the approved, light level", () => {
    const text = JSON.stringify(sta);
    // One agent, never multi-agent; accepted in UAT, never "in production" or launched; he leads the AI engineering
    // (present tense, his current role) with a team of 7 (round 7, R7-02).
    expect(text).not.toMatch(/multi-agent|multi agent|متعدد(ة)? الوكلاء/i);
    expect(text).not.toMatch(/in production|launched|بيئة الإنتاج/i);
    expect(text).not.toMatch(/led the project/i);
    expect(sta.contribution.en).toMatch(/^Leading the AI engineering and a team of 7/);
    expect(sta.summary.en).toMatch(/^Leading the AI engineering, with a team of 7,/);
    expect(text).not.toMatch(/\bLed the AI engineering|every action|any action|أي إجراء|كل إجراء/);
    // The only figure: 96 tools, 27 visible to visitors, behind one agent; then the one outcome, Noura's UAT
    // acceptance (round 6, HM-20: the tool count leads, not a lone "1").
    expect(sta.figures.map((f) => f.value.en)).toEqual(["96", "27", "Sep 2026"]);
    expect(sta.figures[0]!.label.en).toMatch(/one LangGraph agent/);
    // Page dates (published / updated, YYYY-MM-DD) are metadata, not figures: only the text's own numbers count.
    const numbers = new Set(text.replace(/"\d{4}-\d{2}-\d{2}"/g, '""').match(/\b\d+\b/g)!.filter((n) => !/^(19|20)\d\d$/.test(n)));
    // "7" is the team of 7 (binding, rounds 6 and 7), not a figure of the system.
    for (const n of numbers) expect(["1", "2", "7", "96", "27", "01", "02", "04", "06", "08", "10", "10x"]).toContain(n);
    expect(text.match(/\b7\b/g)!.length).toBe((text.match(/team of 7|من 7 أعضاء/g) ?? []).length);
    // No provider or infrastructure names.
    expect(text).not.toMatch(/Azure|OpenAI|pgvector|Kubernetes|Langfuse|Entra|Qdrant|Helm/i);
    expect(sta.client?.name.en).toBe("Saudi Tourism Authority");
    expect(sta.roleId).toBe("globant");
    expect(profile.experience.find((r) => r.id === "globant")!.caseStudies).toContain("sta-tourism-assistants");
  });
});
