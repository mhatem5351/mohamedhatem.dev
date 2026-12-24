/** The glossary: its data (content/glossary.ts), what the page builds from it, and its filter. */
import { describe, expect, it } from "vitest";
import { glossary, glossaryDoubles, glossaryGroups, glossarySources, glossaryTerms } from "@content/glossary.ts";
import { guides } from "@content/guides.ts";
import { pageByPath, sitePages } from "@content/routes.ts";
import { services } from "@content/services.ts";
import { words } from "../../../content/scripts/check-pages.mjs";
import { alphabet, deeperLinks } from "~/lib/glossary";
import { find, wordsOf } from "~/lib/glossary-filter";
import { pageJsonLd } from "~/lib/jsonld";
import { caseStudyBySlug } from "~/lib/site";

const LOCALES = ["en", "ar"] as const;
const ids = glossaryTerms.map((t) => t.id);
const term = (id: string) => glossaryTerms.find((t) => t.id === id)!;
const chars = (s: string) => [...s].length;

describe("the terms", () => {
  it("are about sixty or more, each with one address, in a known group, and no group is empty", () => {
    expect(ids.length).toBeGreaterThanOrEqual(60);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const g of glossaryGroups) expect(glossaryTerms.some((t) => t.group === g.id), g.id).toBe(true);
    // The page's own ids: a term may not take one of them.
    for (const own of ["main", "contact", "page-title", "two-title", "sources-title", ...glossaryGroups.flatMap((g) => [`${g.id}-terms`, `${g.id}-title`])]) expect(ids).not.toContain(own);
  });

  it("have a name of their own in each language, and no other name twice", () => {
    for (const l of LOCALES) expect(new Set(glossaryTerms.map((t) => t[l])).size, l).toBe(ids.length);
    for (const t of glossaryTerms) {
      for (const list of [[t.en, ...(t.enAlso ?? [])], [t.ar, ...(t.arAlso ?? [])]]) expect(new Set(list).size, t.id).toBe(list.length);
      expect(t.ar, t.id).toMatch(/[ء-ي]/);
      for (const a of t.arAlso ?? []) expect(a, t.id).toMatch(/[ء-ي]/);
    }
  });

  it("are defined in one sentence that stands alone, then explained in two to four", () => {
    for (const t of glossaryTerms)
      for (const l of LOCALES) {
        const at = `${t.id}.${l}`;
        expect(words(t.def[l]), at).toBeLessThanOrEqual(34);
        expect(words(t.def[l]), at).toBeGreaterThanOrEqual(7);
        expect(chars(t.def[l]), at).toBeLessThanOrEqual(220);
        // One sentence: a full stop at the end and nowhere before it.
        expect(t.def[l].match(/[.؟?!](?=\s|$)/g), at).toEqual(["."]);
        expect(words(t.why[l]), at).toBeGreaterThanOrEqual(l === "en" ? 28 : 20);
        expect(words(t.why[l]), at).toBeLessThanOrEqual(62);
        expect(t.why[l], at).toMatch(/[.؟?]$/);
      }
  });

  it("start their definition from the term itself, so a quoted sentence says what it is about", () => {
    const first = (s: string) => wordsOf(s);
    for (const t of glossaryTerms) {
      const en = [t.en, ...(t.enAlso ?? [])].flatMap(first);
      expect(first(t.def.en).slice(0, 6).some((w) => en.includes(w) || en.some((n) => w.startsWith(n.slice(0, 5)))), `${t.id}.en`).toBe(true);
      const ar = [t.ar, ...(t.arAlso ?? []), ...(t.enAlso ?? [])].flatMap(first);
      expect(first(t.def.ar).slice(0, 3).some((w) => ar.includes(w) || ar.some((n) => w.startsWith(n))), `${t.id}.ar`).toBe(true);
    }
  });

  it("point at other terms that exist, and at pages by a slug the site knows", () => {
    const known = { service: new Set<string>(services.map((s) => s.slug)), guide: new Set<string>(guides.map((g) => g.slug)) };
    for (const t of glossaryTerms) {
      expect(t.see.length, t.id).toBeGreaterThan(0);
      expect(t.see.length, t.id).toBeLessThanOrEqual(3);
      expect(t.links.length, t.id).toBeLessThanOrEqual(3);
      for (const s of t.see) {
        expect(ids, `${t.id} → ${s}`).toContain(s);
        expect(s, t.id).not.toBe(t.id);
      }
      for (const l of t.links) if ("case" in l) expect(caseStudyBySlug(l.case), `${t.id} → ${l.case}`).toBeDefined();
      // What the page shows leads somewhere, whichever of the services and guides are published today.
      for (const l of LOCALES) for (const d of deeperLinks(t, l)) expect(pageByPath(d.href), `${t.id} → ${d.href}`).toBeDefined();
    }
    // Most terms go deeper than their own entry on the site as it is.
    expect(known.service.size + known.guide.size).toBeGreaterThan(0);
    expect(glossaryTerms.filter((t) => deeperLinks(t, "en").length).length).toBeGreaterThan(ids.length / 2);
  });
});

describe("the page's other words", () => {
  it("count the terms instead of naming a number", () => {
    for (const l of LOCALES) for (const s of [glossary.answer[l], glossary.meta.description[l], glossary.count[l]]) expect(s).toMatch(new RegExp(`\\b${ids.length}\\b`));
    for (const l of LOCALES) expect(words(glossary.answer[l])).toBeLessThanOrEqual(60);
  });

  it("send each double word to two different terms, and say it of them", () => {
    for (const d of glossaryDoubles) {
      const [a, b] = d.meanings.map((m) => m.term);
      expect(a).not.toBe(b);
      for (const id of [a!, b!]) expect(ids, d.word).toContain(id);
    }
  });

  it("cite pages with the day they were read", () => {
    for (const s of glossarySources) {
      expect(s.href).toMatch(/^https:\/\//);
      expect(s.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(new Set(glossarySources.map((s) => s.href)).size).toBe(glossarySources.length);
  });
});

describe("the alphabetical list", () => {
  it("holds every term once, each under its first letter, in order", () => {
    for (const l of LOCALES) {
      const list = alphabet(glossaryTerms, l);
      expect(list.flatMap((x) => x.terms.map((t) => t.id)).sort()).toEqual([...ids].sort());
      const letters = list.map((x) => x.letter);
      expect(new Set(letters).size, l).toBe(letters.length);
      expect([...letters].sort(new Intl.Collator(l).compare), l).toEqual(letters);
    }
  });

  it("doesn't file Arabic words under the article", () => {
    const at = (id: string) => alphabet(glossaryTerms, "ar").find((x) => x.terms.some((t) => t.id === id))!.letter;
    expect(at("generative-ai")).toBe("ذ");
    expect(at("hallucination")).toBe("ه");
    expect(at("accuracy")).toBe("د");
  });
});

describe("the filter", () => {
  const entries = glossaryTerms.map((t) => ({ names: [t.en, t.ar, ...(t.enAlso ?? []), ...(t.arAlso ?? [])].flatMap(wordsOf), text: wordsOf(t.def.en) }));
  const hits = (q: string) => [...(find(q, entries) ?? [])].map((i) => ids[i]);

  it("shows everything until something is typed", () => {
    for (const q of ["", "   ", "؟"]) expect(find(q, entries)).toBeNull();
  });

  it("finds a term by its name, its abbreviation or its other names, in either language", () => {
    expect(hits("rag")).toEqual(["rag"]);
    expect(hits("LLM")).toContain("llm");
    expect(hits("توكن")).toEqual(["token"]);
    expect(hits("روبوت محادثة")).toEqual(["chatbot"]);
    expect(hits("function call")).toEqual(["tool-calling"]);
  });

  it("forgives the hamza, the ta marbuta, the marks and the article", () => {
    for (const q of ["قاعده المعرفه", "قَاعِدَة المعرفة", "قاعدة معرفة"]) expect(hits(q), q).toContain("knowledge-base");
    expect(hits("الاوامر")).toEqual(hits("أوامر"));
    expect(hits("الهلوسه")).toEqual(["hallucination"]);
  });

  it("looks in the definitions only when no name fits, and says so when nothing does", () => {
    expect(hits("summarise")).toContain("llm");
    expect(find("zzzz", entries)).toEqual(new Set());
  });
});

describe("structured data", () => {
  it("lists every term as a DefinedTerm at its own address, named in both languages", () => {
    const page = sitePages.find((p) => p.kind === "glossary")!;
    for (const l of LOCALES) {
      const node = (pageJsonLd(page, l) as Record<string, any>[]).find((n) => n["@type"] === "WebPage")!;
      const set = node.mainEntity;
      expect(set["@type"]).toBe("DefinedTermSet");
      expect(set.hasDefinedTerm.map((d: any) => d.url)).toEqual(ids.map((id) => `https://mohamedhatem.dev${l === "ar" ? "/ar" : ""}/glossary/#${id}`));
      for (const d of set.hasDefinedTerm) {
        expect(d["@type"]).toBe("DefinedTerm");
        expect(d.inDefinedTermSet).toEqual({ "@id": set["@id"] });
        expect(d.description.length).toBeGreaterThan(20);
      }
      const rag = set.hasDefinedTerm.find((d: any) => d.url.endsWith("#rag"));
      expect(rag.name).toBe(term("rag")[l]);
      expect(rag.alternateName).toContain(term("rag")[l === "ar" ? "en" : "ar"]);
      expect(rag.alternateName).toContain("RAG");
    }
  });
});
