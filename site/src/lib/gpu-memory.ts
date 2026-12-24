/**
 * How much GPU memory a language model needs while people use it (the calculator in the GPU guide). Pure functions.
 *
 *   total = weights + requests × (KV cache of one request) + working space per card
 *
 * Every number about a model was read from its maker's own repository on Hugging Face on 2026-12-24: the layer counts
 * and head sizes from `config.json`, the weights from the size of the published .safetensors files. Units are GiB
 * (1024³ bytes), because that is what vLLM and nvidia-smi print. The checks against published measurements are in
 * tests/unit/gpu-memory.test.ts.
 */
export const GIB = 2 ** 30;
/** vLLM keeps the KV cache in 16-bit numbers unless told otherwise, however small the weights are. */
const KV_BYTES = 2;
/** Activations, CUDA graphs and the driver, per card. Startup logs in vLLM's issues show 2.2 to 6 GiB; most are near 3. */
export const WORKSPACE_GIB = 3;
/**
 * The share of a card these sums fill. vLLM stops at 92% by default before version 0.34 and wherever it can't measure
 * the free memory; newer versions use the whole card, and there the rest is room for a larger working space.
 */
export const USABLE = 0.92;
/** The larger of the batches below: for a result that isn't about one card. */
const MAX_BATCH = 8192;
/** Tensor parallelism splits the attention heads evenly, so cards come in these numbers. */
export const CARD_COUNTS = [1, 2, 4, 8] as const;

export type Precision = "16" | "8" | "4";
export const PRECISIONS: readonly Precision[] = ["16", "8", "4"];

export interface ModelShape {
  /** Layers that keep every token of the conversation (all of them in a classic model). */
  readonly fullLayers: number;
  /** `num_key_value_heads` and `head_dim` in config.json. */
  readonly kvHeads: number;
  readonly headDim: number;
  /** Layers that keep only the last `window` tokens. */
  readonly sliding?: { readonly layers: number; readonly window: number };
  /** Bytes of state the linear-attention layers keep for one request, whatever its length. */
  readonly stateBytes?: number;
}

export interface GpuModel extends ModelShape {
  readonly id: string;
  readonly name: string;
  /** Parameters in billions, all of them and those the quantised files leave in 16 bits (embeddings, output, norms). */
  readonly params: number;
  readonly kept16: number;
  /** Size in memory of what the maker publishes. A precision that isn't here is worked out by `weightsGib`. */
  readonly files: Partial<Record<Precision, number>>;
  /** The maker publishes one precision only. */
  readonly only?: Precision;
  /** `max_position_embeddings`. */
  readonly maxContext: number;
}

/** State of a gated delta net layer (Qwen3.5 and later): a matrix per head in 32 bits and a short convolution. */
const deltaState = (layers: number, valueHeads: number): number => {
  const head = 128;
  const keyHeads = 16;
  return layers * (valueHeads * head * head + 3 * (2 * keyHeads * head + valueHeads * head)) * 4;
};

export const GPU_MODELS: readonly GpuModel[] = [
  { id: "qwen3-8b", name: "Qwen3-8B", params: 8.19, kept16: 1.245, files: { "16": 15.26, "8": 8.79, "4": 5.68 }, fullLayers: 36, kvHeads: 8, headDim: 128, maxContext: 40960 },
  { id: "qwen3-14b", name: "Qwen3-14B", params: 14.77, kept16: 1.556, files: { "16": 27.51, "8": 15.21, "4": 9.29 }, fullLayers: 40, kvHeads: 8, headDim: 128, maxContext: 40960 },
  { id: "qwen3-32b", name: "Qwen3-32B", params: 32.76, kept16: 1.557, files: { "16": 61.02, "8": 31.97, "4": 18.0 }, fullLayers: 64, kvHeads: 8, headDim: 128, maxContext: 40960 },
  { id: "qwen3-30b-a3b", name: "Qwen3-30B-A3B", params: 30.53, kept16: 0.635, files: { "16": 56.87, "8": 30.22, "4": 15.77 }, fullLayers: 48, kvHeads: 4, headDim: 128, maxContext: 40960 },
  { id: "qwen3.8-27b", name: "Qwen3.8-27B", params: 27.78, kept16: 3.082, files: { "16": 51.75, "8": 28.75 }, fullLayers: 16, kvHeads: 4, headDim: 256, stateBytes: deltaState(48, 48), maxContext: 262144 },
  { id: "qwen3.6-35b-a3b", name: "Qwen3.6-35B-A3B", params: 35.95, kept16: 1.499, files: { "16": 66.97, "8": 34.89 }, fullLayers: 10, kvHeads: 2, headDim: 256, stateBytes: deltaState(30, 32), maxContext: 262144 },
  // The makers' files are 12.82 and 60.77 GiB; vLLM's logs show more once they are loaded, so the logs are used here.
  { id: "gpt-oss-20b", name: "gpt-oss-20b", params: 20.91, kept16: 1.804, files: { "4": 13.72 }, only: "4", fullLayers: 12, kvHeads: 8, headDim: 64, sliding: { layers: 12, window: 128 }, maxContext: 131072 },
  { id: "gpt-oss-120b", name: "gpt-oss-120b", params: 116.83, kept16: 2.167, files: { "4": 64.38 }, only: "4", fullLayers: 18, kvHeads: 8, headDim: 64, sliding: { layers: 18, window: 128 }, maxContext: 131072 },
  { id: "allam-7b", name: "ALLaM-7B-Instruct-preview", params: 7.0, kept16: 0.524, files: { "16": 13.04 }, fullLayers: 32, kvHeads: 32, headDim: 128, maxContext: 4096 },
];

export interface Card {
  readonly id: string;
  /** Name and the size it is sold as. */
  readonly name: string;
  readonly sold: number;
  /** What the driver reports, from published vLLM startup logs: some cards keep part of the memory for error correction. */
  readonly gib: number;
  /**
   * `max_num_batched_tokens` when nobody sets it (vLLM 0.35's API server): 8,192 from 70 GiB up, 2,048 below that and
   * on an A100. The A100 / H100 entry takes the H100's, which needs more memory. Sliding-window layers hold the window
   * plus one such batch: on an H100, gpt-oss keeps all of a request under 8,192 tokens in every layer.
   */
  readonly batch: number;
}
export const CARDS: readonly Card[] = [
  { id: "l4", name: "L4", sold: 24, gib: 22.0, batch: 2048 },
  { id: "rtx5090", name: "RTX 5090", sold: 32, gib: 31.4, batch: 2048 },
  { id: "l40s", name: "L40S", sold: 48, gib: 44.4, batch: 2048 },
  { id: "a100-h100", name: "A100 / H100", sold: 80, gib: 79.1, batch: 8192 },
  { id: "rtxpro6000", name: "RTX PRO 6000", sold: 96, gib: 94.9, batch: 8192 },
  { id: "h200", name: "H200", sold: 141, gib: 139.7, batch: 8192 },
];

/** Bytes per parameter of the quantised layers: FP8 files hold one byte; AWQ and GPTQ files hold 4 bits and a scale. */
const QUANTISED_BYTES: Record<Precision, number> = { "16": 2, "8": 1, "4": 0.52 };

/** Weights in GiB from the parameter count (billions): the quantised part, and the part that stays in 16 bits. */
export function estimateWeights(params: number, precision: Precision, kept16 = params * 0.1): number {
  const kept = precision === "16" ? 0 : Math.min(kept16, params);
  return ((params - kept) * QUANTISED_BYTES[precision] + kept * 2) * (1e9 / GIB);
}

/** The published size where there is one, else the estimate. */
export function weightsGib(model: Pick<GpuModel, "params" | "kept16" | "files">, precision: Precision): { gib: number; estimated: boolean } {
  const file = model.files[precision];
  return file === undefined ? { gib: estimateWeights(model.params, precision, model.kept16), estimated: true } : { gib: file, estimated: false };
}

/** Bytes one more token adds to a request: a key and a value, per layer, per KV head. */
export const kvBytesPerToken = (s: ModelShape): number => 2 * s.fullLayers * s.kvHeads * s.headDim * KV_BYTES;

/** KV cache of one request, in GiB, once `context` tokens (question, documents, history and answer) are in it. */
export function kvPerRequest(s: ModelShape, context: number, batch = MAX_BATCH): number {
  const sliding = s.sliding ? 2 * s.sliding.layers * s.kvHeads * s.headDim * KV_BYTES * Math.min(context, s.sliding.window + batch) : 0;
  // With prefix caching on, vLLM keeps two copies of the state: its log for Qwen3.6-35B-A3B shows it.
  return (kvBytesPerToken(s) * context + sliding + 2 * (s.stateBytes ?? 0)) / GIB;
}

export interface Need {
  readonly weights: number;
  readonly kv: number;
  /** On one card. */
  readonly workspace: number;
  readonly total: number;
  readonly perRequest: number;
}
export function memoryNeed(shape: ModelShape, weights: number, context: number, requests: number, batch = MAX_BATCH): Need {
  const perRequest = kvPerRequest(shape, context, batch);
  const kv = perRequest * requests;
  return { weights, kv, workspace: WORKSPACE_GIB, total: weights + kv + WORKSPACE_GIB, perRequest };
}

/**
 * Cache that `count` cards hold for a request: past the number of KV heads the heads are copied, not split, so eight
 * cards store the cache of a model with two KV heads four times.
 */
const copies = (count: number, kvHeads: number): number => Math.max(1, count / kvHeads);

/** Room for weights and cache on `count` cards, each keeping its own working space. */
const room = (card: Card, count: number): number => count * (card.gib * USABLE - WORKSPACE_GIB);

/** The fewest cards (1, 2, 4 or 8) that hold the weights and the cache. */
export const cardsNeeded = (card: Card, need: Need, kvHeads: number): number | undefined =>
  CARD_COUNTS.find((n) => need.weights + need.kv * copies(n, kvHeads) <= room(card, n));

/** Requests of this length that `count` cards can hold at the same moment. */
export const requestsThatFit = (card: Card, count: number, need: Need, kvHeads: number): number =>
  Math.max(0, Math.floor((room(card, count) - need.weights) / (need.perRequest * copies(count, kvHeads))));

export interface Plan {
  /** On the smallest card that holds it alone, else with the larger batch. */
  readonly need: Need;
  readonly smallest?: Card;
  /** `count` is undefined when eight cards aren't enough. */
  readonly rows: readonly { readonly card: Card; readonly count?: number; readonly fits?: number }[];
}
/** What the calculator shows: the need of each card with its own batch, and the total of the row it marks. */
export function plan(shape: ModelShape, weights: number, context: number, requests: number): Plan {
  const on = (card?: Card) => memoryNeed(shape, weights, context, requests, card?.batch);
  const rows = CARDS.map((card) => {
    const need = on(card);
    const count = cardsNeeded(card, need, shape.kvHeads);
    return { card, count, fits: count && requestsThatFit(card, count, need, shape.kvHeads) };
  });
  const smallest = rows.find((r) => r.count === 1)?.card;
  return { need: on(smallest), smallest, rows };
}

/** A number as people type it (Arabic digits, separators, a decimal comma or point), within limits; else undefined. */
export function parseNumber(input: string, min: number, max: number, whole = true): number | undefined {
  const latin = input
    .trim()
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/٫/g, ".")
    .replace(/[\s٬،]|,(?=\d{3}(\D|$))/g, "")
    .replace(",", ".");
  if (!(whole ? /^\d+$/ : /^\d+(\.\d+)?$/).test(latin)) return undefined;
  return Math.min(max, Math.max(min, Number(latin)));
}

/** 74.97 → "75.0": one decimal, Western digits in both languages. */
export const gib = (n: number): string => n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** The bar's three rectangles on a scale of 100, a small gap between neighbours. */
export function barParts(need: Need): { x: number; width: number }[] {
  const GAP = 0.6;
  let x = 0;
  return [need.weights, need.kv, need.workspace].map((part) => {
    const width = (part / need.total) * 100;
    const r = { x: Number(x.toFixed(2)), width: Number(Math.max(0, width - GAP).toFixed(2)) };
    x += width;
    return r;
  });
}
