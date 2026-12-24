/**
 * Copy that states a checkable fact stays true, and the rules of the client pages hold (content/scripts/check-pages.mjs,
 * also run by `npm run check:content`):
 * - The assistant's test count is the size of content/chat/eval-set.json (round 7, BM-02: the set's size and what it
 *   covers, never a pass rate), on the assistant section and on the chatbot service.
 * - WhatsApp rates in the guide's text are the rates of its own table.
 * - The code of logic-controls.com is private (a client's site): no content links to its repository or lists it as open source.
 * - No Arabic page calls WhatsApp by its Latin name, and Al Majed Oud's contract has one Arabic term.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { profile } from "@content/profile.ts";
import { en } from "@content/i18n/en.ts";
import { ar } from "@content/i18n/ar.ts";
import { STAGES, services, servicesHubBody, servicesHubFaqs } from "@content/services.ts";
import { guides, guidesHubBody } from "@content/guides.ts";
import { briefChannels, briefLanguages, briefNeeds, briefSources, briefTimings } from "@content/brief.ts";
import { glossary, glossaryTerms } from "@content/glossary.ts";
import { hire } from "@content/hire.ts";
import { sitePages } from "@content/routes.ts";
import { checkPages } from "../../../content/scripts/check-pages.mjs";

const evalSet = JSON.parse(readFileSync(fileURLToPath(new URL("../../../content/chat/eval-set.json", import.meta.url)), "utf8")) as {
  cases: unknown[];
};

const real = () => ({
  services: structuredClone(services) as any[],
  guides: structuredClone(guides) as any[],
  faqSets: { servicesHubFaqs: structuredClone(servicesHubFaqs) as any[], hireFaqs: structuredClone(hire.faqs) as any[] },
  bodies: { servicesHubBody: structuredClone(servicesHubBody) as any, guidesHubBody: structuredClone(guidesHubBody) as any },
  copies: { hire: structuredClone(hire) as any, glossary: structuredClone(glossary) as any, glossaryTerms: structuredClone(glossaryTerms) as any },
  brief: { needs: structuredClone(briefNeeds) as any[], channels: [...briefChannels], sources: [...briefSources], languages: [...briefLanguages], timings: [...briefTimings] },
  cases: structuredClone(profile.caseStudies) as any[],
  paths: sitePages.map((p) => p.path),
  stages: STAGES,
  evalCases: evalSet.cases.length,
  banned: /\bseamless\b/i,
  today: new Date("2026-12-24T00:00:00Z"),
});
const problems = (change: (d: ReturnType<typeof real>) => void) => {
  const d = real();
  change(d);
  return checkPages(d);
};

describe("facts the copy states about this repository", () => {
  it("names the real size of the assistant's evaluation set, in both languages, with no pass rate", () => {
    const n = String(evalSet.cases.length);
    expect(en.assistant.howItWorks).toContain(`evaluation set of ${n} cases`);
    expect(ar.assistant.howItWorks).toContain(`من ${n} حالة`);
    for (const s of [en.assistant.howItWorks, ar.assistant.howItWorks]) expect(s).not.toMatch(/%|pass rate|passed|نسبة النجاح|نجحت/i);
  });

  it("never links to the private code of logic-controls.com, or lists it as open source; the assistant knows it is private", () => {
    const chat = (file: string) => readFileSync(fileURLToPath(new URL(`../../../content/chat/${file}`, import.meta.url)), "utf8");
    const knowledge = chat("knowledge.md");
    const instructions = chat("system-prompt.md");
    for (const text of [JSON.stringify([profile, services, guides, servicesHubFaqs, en, ar]), knowledge, instructions]) expect(text).not.toMatch(/github\.com\/mhatem5351\/logic-controls/i);
    expect(profile.projects.map((p) => p.name).join()).not.toMatch(/logic-controls/);
    expect(profile.caseStudies.find((c) => c.slug === "logic-controls-website")!.links.map((x) => x.href)).toEqual(["https://logic-controls.com"]);
    expect(knowledge).toMatch(/\*\*Code:\*\* private, because it belongs to a client's site/);
    expect(instructions).toMatch(/code of logic-controls\.com is private/);
  });

  it("quotes only rates that are in the WhatsApp guide's own table, wherever a reply's price is given", () => {
    const guide = guides.find((g) => g.slug === "whatsapp-ai-chatbot-cost")!;
    for (const loc of ["en", "ar"] as const) {
      const table = guide.body[loc].find((b) => b.type === "table")!;
      if (table.type !== "table") throw new Error("no table");
      const cells = new Set(table.rows.flat());
      expect(guide.answer[loc].match(/0\.0\d{3}/g), loc).toHaveLength(3);
      for (const g of [...guides, ...services])
        for (const price of JSON.stringify([g.answer[loc], g.body[loc], g.faqs.map((f) => f.a[loc])]).match(/\b0\.0\d{3}\b/g) ?? []) expect(cells, `${g.slug} ${price}`).toContain(`$${price}`);
      // In a right-to-left sentence "$0.0036" shows its sign on the wrong side: Arabic text says «دولار».
      if (loc === "ar")
        for (const g of [...guides, ...services])
          for (const s of JSON.stringify([g.answer.ar, g.card.ar, g.body.ar, g.faqs.map((f) => f.a.ar)]).match(/"(?:[^"\\]|\\.)*"/g) ?? []) if (/[\u0600-\u06ff]/.test(s)) expect(s).not.toMatch(/\$\d/);
    }
  });

  it("says the team of 7 is Globant's and client work his own, on the About page", () => {
    expect(en.aboutPage.team).toMatch(/team of 7 .*Globant's; client projects are his own/);
    expect(ar.aboutPage.team).toMatch(/7، هو فريق Globant؛ أما مشاريع العملاء فهي عمله الخاص/);
  });

  it("writes WhatsApp as واتساب in Arabic, and one term for contract work", () => {
    const arabic: string[] = [];
    const walk = (v: unknown): void => {
      if (typeof v === "string") arabic.push(v);
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) if (k !== "en") walk(x);
    };
    [ar, services, guides, briefNeeds, servicesHubFaqs, profile.caseStudies].forEach(walk);
    expect(arabic.filter((s) => /[\u0600-\u06ff]/.test(s) && s.includes("WhatsApp"))).toEqual([]);
    expect(ar.cv.contractWork).toBe("بعقد");
    expect(profile.caseStudies.find((c) => c.slug === "almajed-sales-assistant")!.context.ar).toContain("بعقد");
    expect(arabic.filter((s) => /عمل بعقد|بموجب عقد|تعاقد حر/.test(s))).toEqual([]);
  });
});

describe("the client pages' rules (content/scripts/check-pages.mjs)", () => {
  it("hold for what is published now", () => {
    expect(problems(() => {})).toEqual({ errors: [], warnings: [] });
  });

  it("catch a title that is too long, a wrong count, a promise, a dead link and an unknown case", () => {
    expect(problems((d) => (d.services[0].meta.title.en = "x".repeat(61))).errors.join()).toMatch(/ai-chatbots title\.en is 61 chars/);
    expect(problems((d) => (d.evalCases = 9999)).errors.join()).toMatch(/must state the eval set's real size, 9999/);
    expect(problems((d) => (d.services[1].card.en = "I am available now.")).errors.join()).toMatch(/hasn't confirmed: available now/);
    expect(problems((d) => (d.services[1].card.en = "See [the page](/services/nothing/).")).errors.join()).toMatch(/\/services\/nothing\/ is not a page/);
    expect(problems((d) => (d.services[1].card.en = "See [Meta](https://example.com/).")).errors.join()).toMatch(/belongs in a sources block/);
    expect(problems((d) => (d.services[2].proofs[0].case = "nobody")).errors.join()).toMatch(/unknown case study nobody/);
    expect(problems((d) => (d.services[2].card.ar = "أكثر من ٣ خطوات")).errors.join()).toMatch(/Eastern Arabic digits/);
    expect(problems((d) => (d.faqSets.servicesHubFaqs[0].a.en = "Yes.")).errors.join()).toMatch(/the answer has 1 words/);
    expect(problems((d) => (d.cases[0].got = [])).errors.join()).toMatch(/needed and got/);
    expect(problems((d) => (d.guides[1].body.ar = d.guides[1].body.ar.slice(2))).errors.join()).toMatch(/different sections/);
  });

  it("warn, and don't fail, when a cost guide's rates are more than 100 days old", () => {
    const late = problems((d) => (d.today = new Date("2027-04-10T00:00:00Z")));
    expect(late.errors).toEqual([]);
    expect(late.warnings).toHaveLength(guides.filter((g) => g.published && g.ratesChecked).length);
    expect(late.warnings[0]).toMatch(/rates were checked 108 days ago/);
  });
});
