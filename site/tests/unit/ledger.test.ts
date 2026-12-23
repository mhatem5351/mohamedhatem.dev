import { describe, expect, it } from "vitest";
import { profile, type CaseStudy, type Fact } from "@content/profile.ts";
import { STAGES } from "@content/services.ts";
import { ledgerOf } from "~/lib/ledger";

const f = (t: string) => ({ text: { en: t, ar: t }, source: ["mohamed"] }) as unknown as Fact;
const withDelivery = (i: number, stages: readonly (typeof STAGES)[number][]): CaseStudy => ({ ...profile.caseStudies[i]!, order: i + 1, delivery: Object.fromEntries(stages.map((s) => [s, f(s)])) });

describe("the delivery ledger", () => {
  it("has one row per stage, in order, and keeps a stage without evidence empty", () => {
    const l = ledgerOf([withDelivery(0, ["discover", "build"]), withDelivery(1, ["build"])])!;
    expect(l.rows.map((r) => r.stage)).toEqual([...STAGES]);
    expect(l.rows.find((r) => r.stage === "discover")!.cells.map((c) => !!c)).toEqual([true, false]);
    expect(l.rows.find((r) => r.stage === "launch")!.cells).toEqual([undefined, undefined]);
  });
  it("takes the three best documented projects, in display order", () => {
    const l = ledgerOf([withDelivery(0, ["build"]), withDelivery(1, ["build", "test"]), withDelivery(2, [...STAGES]), withDelivery(3, ["discover", "build", "test"])])!;
    expect(l.projects.map((p) => p.order)).toEqual([2, 3, 4]);
  });
  it("is left out until two projects have evidence", () => {
    expect(ledgerOf([withDelivery(0, [...STAGES])])).toBeUndefined();
    expect(ledgerOf([])).toBeUndefined();
  });
});
