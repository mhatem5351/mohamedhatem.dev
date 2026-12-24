/** The hiring page's words (content/hire.ts): facts of the profile only, and nothing he hasn't said. */
import { describe, expect, it } from "vitest";
import { hire } from "@content/hire.ts";
import { guides } from "@content/guides.ts";
import { profile } from "@content/profile.ts";
import { sitePages } from "@content/routes.ts";
import { servicesHubBody } from "@content/services.ts";
import { words } from "../../../content/scripts/check-pages.mjs";
import { caseStudyBySlug } from "~/lib/site";

const LOCALES = ["en", "ar"] as const;
const all = (l: "en" | "ar"): string => {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === "object" && v) {
      const o = v as Record<string, unknown>;
      if (typeof o.en === "string" && typeof o.ar === "string") out.push(o[l] as string);
      else Object.values(o).forEach(walk);
    }
  };
  walk(hire);
  return out.join("\n");
};

describe("the hiring page", () => {
  it("answers in the first 60 words, and names both doors", () => {
    for (const l of LOCALES) expect(words(hire.answer[l]), l).toBeLessThanOrEqual(60);
    expect(hire.answer.en).toMatch(/AI Team Lead at Globant/);
    expect(hire.answer.ar).toMatch(/Globant/);
    // The role's door says what the profile says: roles, arrangements, notice period.
    expect(profile.basics.openTo.line.en).toContain(profile.basics.openTo.noticePeriod.en);
  });

  it("shows work he did, the career first, each with its case study", () => {
    expect(hire.proof.items.map((p) => p.role)).toEqual(["globant", "wakeb", "arabsstock", "empoweromics", "tabaqat", null]);
    for (const p of hire.proof.items) expect(caseStudyBySlug(p.case)?.roleId, p.case).toBe(p.role);
  });

  it("takes every figure of the evidence from the profile", () => {
    const facts = JSON.stringify(profile);
    const ok = new Set(["2", "5", "7"]);
    for (const l of LOCALES)
      for (const p of [...hire.proof.items.map((x) => x.did), hire.handover.example])
        for (const [n] of p[l].matchAll(/\d[\d,]*\+?/g)) if (!ok.has(n)) expect(facts, `${n} in: ${p[l]}`).toContain(n.replace(/,$/, ""));
  });

  it("answers the testing guide's ten questions, one by one", () => {
    const guide = guides.find((g) => g.slug === "test-arabic-chatbot")!;
    for (const l of LOCALES) {
      const list = guide.body[l].find((b) => b.type === "list" && b.ordered) as { items: readonly string[] };
      expect(hire.ten.items.length, l).toBe(list.items.length);
      expect(guide.body[l].some((b) => b.type === "h2" && b.id === "before-you-sign"), l).toBe(true);
      expect(servicesHubBody[l].some((b) => b.type === "h2" && b.id === "engineer-or-agency"), l).toBe(true);
    }
  });

  it("states nothing he hasn't confirmed: no price, hours, start date, reply time, ownership or support term", () => {
    expect(all("en")).not.toMatch(/\$|\bUSD\b|\bEGP\b|\bper hour\b|hourly|hours a week|working days?\b(?! overlap)|within \d|\bbusiness day|warranty|free support|one project at a time|you own the code|code is yours/i);
    expect(all("ar")).not.toMatch(/دولار|جنيه|ريال|درهم|بالساعة|ساعة في الأسبوع|يوم عمل|أيام عمل|خلال \d|ملكك|ملكًا لك|دعم مجاني/);
    // Every question of that kind is sent to the agreement before the work, not answered with a guess.
    const answer = (id: string) => hire.ten.items.find((x) => x.id === id)!.text.en;
    for (const id of ["own", "after"]) expect(answer(id)).toMatch(/[Aa]sk me/);
  });

  it("keeps the page names straight: one page of its kind, and the government client's work stays unnamed", () => {
    expect(sitePages.filter((p) => p.kind === "hire")).toHaveLength(1);
    for (const l of LOCALES) expect(all(l)).not.toMatch(/GADD|Ministry of Defen|وزارة الدفاع/i);
  });
});
