import { describe, expect, it } from "vitest";
import { CARDS, GPU_MODELS, cardsNeeded, gib, kvBytesPerToken, kvPerRequest, memoryNeed, weightsGib, type Precision } from "~/lib/gpu-memory";
import { llmGpuCalculator } from "@content/guides/llm-gpu-calculator.ts";
import { llmReleaseTests } from "@content/guides/llm-release-tests.ts";
import { chatbotRfpChecklist } from "@content/guides/chatbot-rfp-checklist.ts";
import { rfpTemplate, rfpText, rfpWords } from "@content/guides/rfp-template.ts";
import type { Guide } from "@content/guides.ts";
import evalSet from "@content/chat/eval-set.json";

const LOCALES = ["en", "ar"] as const;
/** The rows of the nth table of a guide. */
const table = (g: Guide, loc: "en" | "ar", n: number) => {
  const found = g.body[loc].filter((b) => b.type === "table")[n];
  if (found?.type !== "table") throw new Error(`${g.slug} ${loc}: no table ${n}`);
  return found.rows;
};
const num = (s: string) => Number(s.replace(/[^\d.]/g, ""));

/** "Qwen3-8B, 4-bit" / "Qwen3-8B، ‏4 بت" → the model and its precision. */
const modelOf = (cell: string) => {
  const m = GPU_MODELS.find((x) => cell.startsWith(x.name.replace("-Instruct-preview", "")))!;
  const bits = cell.match(/(16|8|4)(?:-bit| بت)/)?.[1] as Precision;
  return { m, bits };
};

describe.each(LOCALES)("the GPU guide's tables (%s)", (loc) => {
  it("worked examples: weights, cache, total and the smallest setup", () => {
    const rows = table(llmGpuCalculator, loc, 0);
    expect(rows).toHaveLength(10);
    for (const row of rows) {
      const { m, bits } = modelOf(row[0]!);
      const [requests, tokens] = row[1]!.split("×").map(num) as [number, number];
      const need = memoryNeed(m, weightsGib(m, bits).gib, tokens, requests);
      expect([gib(need.weights), gib(need.kv), gib(need.total)], row[0]).toEqual(row.slice(2, 5));
      const smallest = CARDS.find((c) => cardsNeeded(c, need, m.kvHeads) === 1)!;
      expect(num(row[5]!.match(/\((\d+) GB\)/)![1]!), row[0]).toBe(smallest.sold);
    }
  });

  it("cache by model: twenty requests of 4,096 tokens", () => {
    for (const row of table(llmGpuCalculator, loc, 2)) {
      const { m } = modelOf(`${row[0]!}, 16-bit`);
      expect(num(row[1]!.split(/ (?:billion|مليار)/)[0]!), row[0]).toBeCloseTo(m.params, 1);
      expect(num(row[2]!.match(/\d+ KiB/)![0]), row[0]).toBe(kvBytesPerToken(m) / 1024);
      expect(row[3], row[0]).toBe(`${gib(20 * kvPerRequest(m, 4096))} GiB`);
    }
  });

  it("the comparison with Qwen's benchmark: prediction and difference", () => {
    for (const row of table(llmGpuCalculator, loc, 3)) {
      const { m, bits } = modelOf(row[0]!);
      const mib = (weightsGib(m, bits).gib + kvPerRequest(m, 32_768)) * 1024;
      expect(Math.round(mib), row[0]).toBe(num(row[1]!));
      expect(`${((100 * (mib - num(row[2]!))) / num(row[2]!)).toFixed(1).replace("-", "−")}%`, row[0]).toBe(row[3]);
    }
  });
});

describe.each(LOCALES)("the release-test guide's figures (%s)", (loc) => {
  it("what 'all passed' leaves open: 1 − 0.05^(1/n)", () => {
    for (const [n, bound] of table(llmReleaseTests, loc, 3)) expect(`${(100 * (1 - 0.05 ** (1 / num(n!)))).toFixed(1)}%`, n).toBe(bound);
  });

  it("the cost of a run: calls × (4,000 in + 300 out)", () => {
    const call = (4000 * 0.3 + 300 * 2.5) / 1e6;
    for (const [n, one, five] of table(llmReleaseTests, loc, 4)) expect([num(n!) * call, num(n!) * 5 * call].map((c) => `$${c.toFixed(2)}`), n).toEqual([one, five]);
  });

  it("the starting mix adds up to 40", () => {
    expect(table(llmReleaseTests, loc, 0).reduce((sum, r) => sum + num(r[0]!), 0)).toBe(40);
  });
});

it("this site's cases: most list required words, more than half list forbidden ones", () => {
  const { cases } = evalSet as unknown as { cases: readonly { expect: { mustInclude?: unknown[]; mustNotInclude?: unknown[] } }[] };
  const share = (key: "mustInclude" | "mustNotInclude") => cases.filter((c) => c.expect[key]?.length).length / cases.length;
  expect(share("mustInclude")).toBeGreaterThan(0.7);
  expect(share("mustNotInclude")).toBeGreaterThan(0.5);
});

describe("the request for proposals", () => {
  it("has the same clauses in both languages, and the copied text has them all, numbered", () => {
    expect(rfpTemplate.ar.map((s) => s.lines.length)).toEqual(rfpTemplate.en.map((s) => s.lines.length));
    for (const loc of LOCALES) {
      const text = rfpText(loc);
      expect(text.startsWith(rfpWords.title[loc])).toBe(true);
      rfpTemplate[loc].forEach((s, i) => s.lines.forEach((line, j) => expect(text).toContain(`${i + 1}.${j + 1} ${line}\n`)));
      expect(text.match(/\[/g)).toHaveLength(text.match(/\]/g)!.length);
    }
  });

  it.each(LOCALES)("the scoring sheet adds up to 100, and the price table has the eight lines the guide names (%s)", (loc) => {
    expect(table(chatbotRfpChecklist, loc, 1).reduce((sum, r) => sum + num(r[1]!), 0)).toBe(100);
    expect(rfpTemplate[loc][7]!.lines).toHaveLength(8);
  });
});
