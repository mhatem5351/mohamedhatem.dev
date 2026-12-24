import { describe, expect, it } from "vitest";
import { CARDS, GIB, GPU_MODELS, USABLE, WORKSPACE_GIB, barParts, cardsNeeded, estimateWeights, gib, kvBytesPerToken, kvPerRequest, memoryNeed, parseNumber, plan, requestsThatFit, weightsGib, type Precision } from "~/lib/gpu-memory";

const model = (id: string) => GPU_MODELS.find((m) => m.id === id)!;
const card = (id: string) => CARDS.find((c) => c.id === id)!;
/** Predicted over measured, minus one, in percent. */
const error = (predicted: number, measured: number) => (100 * (predicted - measured)) / measured;

describe("GPU memory: against published measurements", () => {
  // qwen.readthedocs.io/en/latest/getting_started/speed_benchmark.html, read 2026-12-24: "GPU Memory (MB)" with
  // 30,720 tokens in and 2,048 out, Transformers, one request. The figures match only when read as MiB.
  const MEASURED: [string, Precision, number][] = [
    ["qwen3-8b", "16", 20267],
    ["qwen3-8b", "8", 13644],
    ["qwen3-8b", "4", 11001],
    ["qwen3-14b", "16", 33336],
    ["qwen3-14b", "8", 20813],
    ["qwen3-14b", "4", 15323],
    ["qwen3-32b", "16", 70728],
    ["qwen3-32b", "8", 41060],
    ["qwen3-32b", "4", 27718],
    ["qwen3-30b-a3b", "16", 61342],
  ];
  it.each(MEASURED)("%s at %s bits: Qwen's own benchmark, 32,768 tokens", (id, bits, mib) => {
    const m = model(id);
    const predicted = (weightsGib(m, bits).gib + kvPerRequest(m, 30720 + 2048)) * 1024;
    const e = error(predicted, mib);
    // 16 and 8 bits within 1%; 4 bits 4 to 5.3% low (Transformers unpacks part of those files).
    expect(e).toBeLessThan(0);
    expect(e).toBeGreaterThan(bits === "4" ? -5.3 : -0.6);
  });

  it("vLLM's startup logs: the cache of one request, and tokens per GiB", () => {
    // github.com/vllm-project/vllm/issues/27649: 69.18 GiB of cache holds 503,728 tokens of Qwen3-8B.
    expect(Math.abs(error((69.18 * GIB) / kvBytesPerToken(model("qwen3-8b")), 503_728))).toBeLessThan(0.01);
    // /57562: Qwen3.6-35B-A3B-FP8, 35.73 GiB = 6.96 requests of 262,144 tokens.
    expect(Math.abs(error(kvPerRequest(model("qwen3.6-35b-a3b"), 262_144), 35.73 / 6.96))).toBeLessThan(0.3);
    // /26480: gpt-oss-120b on two A100s (batch 2,048), 31.78 GiB each = 13.89 requests of 131,072 tokens.
    expect(Math.abs(error(kvPerRequest(model("gpt-oss-120b"), 131_072, 2048), (2 * 31.78) / 13.89))).toBeLessThan(0.1);
    // /29831: gpt-oss-20b, 24.38 GiB = 147.92 requests of 5,000 tokens.
    expect(Math.abs(error(kvPerRequest(model("gpt-oss-20b"), 5000, 2048), 24.38 / 147.92))).toBeLessThan(0.5);
  });

  it("gpt-oss-120b on one H100, where vLLM ran out of memory: the larger batch, and no single 80 GB card", () => {
    // /33155: requests of 5,120 tokens; 11.02 GiB of cache holds 160,480 tokens, so all 36 layers keep all of them.
    const m = model("gpt-oss-120b");
    const h100 = card("a100-h100");
    expect(h100.batch).toBe(8192);
    expect(Math.abs(error((11.02 * GIB * 5120) / (kvPerRequest(m, 5120, h100.batch) * GIB), 160_480))).toBeLessThan(0.01);
    const p = plan(m, weightsGib(m, "4").gib, 8192, 20);
    expect([p.need.weights, p.need.kv, p.need.total].map(gib)).toEqual(["64.4", "11.3", "78.6"]);
    expect(p.smallest?.id).toBe("rtxpro6000");
    expect(p.rows.find((r) => r.card === h100)?.count).toBe(2);
  });

  it("no setup takes more than 92% of a card, where vLLM stops by default before 0.34", () => {
    for (const m of GPU_MODELS)
      for (const requests of [1, 20, 200]) {
        const { need, smallest } = plan(m, weightsGib(m, m.only ?? "8").gib, Math.min(8192, m.maxContext), requests);
        if (smallest) expect(need.total, `${m.id} × ${requests}`).toBeLessThanOrEqual(0.92 * smallest.gib);
      }
  });
});

describe("GPU memory: the sums", () => {
  it("KV cache per token, in KiB, from config.json", () => {
    const kib = Object.fromEntries(GPU_MODELS.map((m) => [m.id, kvBytesPerToken(m) / 1024]));
    expect(kib).toMatchObject({ "qwen3-8b": 144, "qwen3-14b": 160, "qwen3-32b": 256, "qwen3.8-27b": 64, "qwen3.6-35b-a3b": 20, "gpt-oss-120b": 36, "allam-7b": 512 });
  });

  it("the first result of the calculator: Qwen3-32B, 8-bit, 20 requests of 8,192 tokens", () => {
    const m = model("qwen3-32b");
    const need = memoryNeed(m, weightsGib(m, "8").gib, 8192, 20);
    expect([need.weights, need.kv, need.workspace, need.total].map(gib)).toEqual(["32.0", "40.0", "3.0", "75.0"]);
    const p = plan(m, weightsGib(m, "8").gib, 8192, 20);
    expect(p.need).toEqual(need);
    expect(p.smallest?.id).toBe("rtxpro6000");
    expect(p.rows.map((r) => [r.card.id, r.count, r.fits])).toEqual([["l4", 8, 52], ["rtx5090", 4, 35], ["l40s", 2, 21], ["a100-h100", 2, 53], ["rtxpro6000", 1, 26], ["h200", 1, 46]]);
  });

  it("says when eight cards aren't enough, and copies the cache past the number of KV heads", () => {
    const m = model("qwen3-32b");
    const huge = memoryNeed(m, 61.02, 32768, 500);
    expect(cardsNeeded(card("h200"), huge, m.kvHeads)).toBeUndefined();
    const two = model("qwen3.6-35b-a3b");
    const need = memoryNeed(two, 34.89, 32768, 20);
    const fourOf = (heads: number) => requestsThatFit(card("l4"), 4, need, heads);
    expect(fourOf(2)).toBe(Math.floor((4 * (22 * USABLE - WORKSPACE_GIB) - 34.89) / (2 * need.perRequest)));
    expect(fourOf(4)).toBeGreaterThan(fourOf(2));
  });

  it("estimates weights close to the published files, with the layers that stay in 16 bits", () => {
    for (const m of GPU_MODELS)
      for (const bits of ["16", "8", "4"] as const)
        if (m.files[bits] && !m.only) expect(Math.abs(error(estimateWeights(m.params, bits, m.kept16), m.files[bits])), `${m.id} ${bits}`).toBeLessThan(5);
    expect(weightsGib(model("qwen3.8-27b"), "4")).toMatchObject({ estimated: true });
    expect(weightsGib(model("qwen3-8b"), "4")).toEqual({ gib: 5.68, estimated: false });
  });

  it("the bar fills its width and keeps its order", () => {
    const parts = barParts(memoryNeed(model("qwen3-32b"), 31.97, 8192, 20));
    expect(parts).toHaveLength(3);
    expect(parts[0]!.x).toBe(0);
    expect(parts[2]!.x + parts[2]!.width).toBeGreaterThan(99);
    expect(parts[2]!.x + parts[2]!.width).toBeLessThanOrEqual(100);
  });
});

describe("GPU memory: what people type", () => {
  it("reads Arabic digits, separators and decimals, within the limits", () => {
    expect(parseNumber("٥٠", 1, 100)).toBe(50);
    expect(parseNumber("1,000", 1, 10_000)).toBe(1000);
    expect(parseNumber("7٫5", 0.1, 5000, false)).toBe(7.5);
    expect(parseNumber("7,5", 0.1, 5000, false)).toBe(7.5);
    expect(parseNumber("0", 1, 100)).toBe(1);
    expect(parseNumber("999999", 1, 10_000)).toBe(10_000);
    for (const bad of ["", "abc", "-5", "7.5"]) expect(parseNumber(bad, 1, 100), bad).toBeUndefined();
  });
});
