import { describe, expect, it } from "vitest";
import { CHART_GROUPS, HABITS, SYSTEM_NAMES } from "@content/guides/arabic-retrieval-chart.ts";
import { arabicRetrievalDataset, results, score, signed, typed } from "@content/guides/arabic-retrieval-results.ts";
import { IDS, bar, chartData, tableRows } from "~/lib/embedding-benchmark";

describe("Arabic retrieval results", () => {
  it("every embedding model that ran is on the chart, under its own name", () => {
    const models = results.systems.filter((s) => s.kind === "embedding" && s.repo);
    expect(models.length).toBe(CHART_GROUPS[0]!.systems.length);
    for (const m of models) expect(IDS, m.id).toContain(m.id);
    for (const id of IDS) expect(SYSTEM_NAMES[id].en, id).toBeTruthy();
  });

  it("a mean lies inside its interval, and a change is the difference it says", () => {
    for (const id of IDS) {
      const [mean, low, high] = score(id);
      expect(low).toBeLessThanOrEqual(mean);
      expect(high).toBeGreaterThanOrEqual(mean);
      for (const h of HABITS) {
        const t = typed(id, h.id);
        expect(Math.abs(t.score - t.original - t.change[0]), `${id} ${h.id}`).toBeLessThan(0.0003);
      }
    }
  });

  it("the embedding models are listed from best to worst on the questions as written", () => {
    const s = CHART_GROUPS[0]!.systems.map((id) => score(id)[0]);
    expect(s).toEqual([...s].sort((a, b) => b - a));
  });

  it("the chart's data and its table say the same", () => {
    const data = chartData();
    HABITS.forEach((h, col) =>
      IDS.forEach((id, i) => {
        const [v, original, change] = data[h.id]!.bars[i]!;
        expect(v).toBeGreaterThanOrEqual(0);
        expect(original).toBeLessThanOrEqual(1);
        expect(bar(id, h.id).change).toBe(change);
        expect(tableRows("en")[i]![col + 2]).toBe(change);
      }),
    );
  });

  it("writes a change with a real minus sign, and no sign on zero", () => {
    expect([signed(-0.0474), signed(0.0301), signed(0), signed(-0.0002)]).toEqual(["−0.047", "+0.030", "0.000", "0.000"]);
  });

  it("the dataset facts are whole", () => {
    expect(arabicRetrievalDataset.url).toMatch(/^https:\/\/github\.com\/.+\/research\/arabic-retrieval$/);
    expect(arabicRetrievalDataset.licence.url).toMatch(/^https:/);
    expect(arabicRetrievalDataset.description.en).toContain(results.about.data.questions.toLocaleString("en-US"));
    expect(arabicRetrievalDataset.description.ar).toContain(results.about.data.questions.toLocaleString("en-US"));
  });
});
