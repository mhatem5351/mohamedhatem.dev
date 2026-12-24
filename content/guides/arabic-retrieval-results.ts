/**
 * The published results of the Arabic retrieval test (research/arabic-retrieval/), typed. The two guides, the benchmark
 * chart (site/src/components/demo/EmbeddingBenchmark.astro) and the Dataset markup read them here, so a figure on a page
 * is always the figure in the results file.
 */
import type { L10n } from "../profile.ts";
import data from "../../research/arabic-retrieval/results/results.json" with { type: "json" };

/** Mean and its 95 % interval. */
export type Estimate = readonly [mean: number, low: number, high: number];
export type Metric = "ndcg10" | "recall5" | "mrr10" | "hit5";
/** What is done before searching: nothing, cleaning the question, folding the question, folding question and passages. */
export type Setup = "none" | "clean" | "question" | "both";
export type Habit = "hamza" | "taa" | "yaa" | "marks" | "joined" | "split" | "typo" | "digits" | "mixed" | "phone" | "mixed-name" | "mixed-word";

export interface BenchmarkSystem {
  readonly id: string;
  readonly kind: "keyword" | "embedding" | "hybrid";
  readonly name?: string;
  readonly repo?: string;
  readonly licence?: string;
  readonly arabicOnly?: boolean;
  readonly dimensions?: number;
  readonly bytes?: number;
  readonly parameters?: number;
  /** Without the parts for images and sound, where a model has them. */
  readonly textParameters?: number;
  readonly maxTokens?: number;
}
type Scores = Readonly<Record<Metric, Estimate>>;
interface Typed {
  readonly ndcg10: number;
  readonly change: Estimate;
  readonly hit5?: number;
}
type TypedRow = { readonly original: number; readonly originalHit5: number } & Partial<Readonly<Record<Setup, Typed>>>;

interface Results {
  readonly about: {
    readonly ran: string;
    readonly machine: string;
    readonly seed: number;
    readonly data: { readonly name: string; readonly questions: number; readonly passages: number; readonly judged: number; readonly drawn: number; readonly collection: number };
    readonly versions: Readonly<Record<string, string>>;
  };
  readonly systems: readonly BenchmarkSystem[];
  readonly clean: Readonly<Record<string, Partial<Record<Setup, Scores>>>>;
  readonly typing: Readonly<Record<Habit, { readonly questions: number; readonly systems: Readonly<Record<string, TypedRow>> }>>;
  /** nDCG@10 of each model minus that of the best one, question by question. */
  readonly behind: { readonly best: string; readonly original: Readonly<Record<string, Estimate>>; readonly phone: Readonly<Record<string, Estimate>> };
  /** nDCG@10 of a fused search minus that of the model alone. */
  readonly added: Readonly<Record<string, Readonly<Record<"original" | "typo" | "phone" | "mixed", Estimate>>>>;
  readonly rerank: { readonly questions: number; readonly depth: number; readonly systems: Readonly<Record<string, { readonly before: Scores; readonly after: Scores; readonly change: Estimate }>> } | null;
  readonly checks: { readonly fullCollection: { readonly passages: number; readonly published: { readonly ndcg10: number; readonly source: string } } & Readonly<Record<"bm25-raw" | "bm25-fold" | "bm25-stem", Scores>> };
  /** Speed on the passages relative to `reference`, all measured in one run; `referenceDrift`: its fastest over its slowest. */
  readonly speed: { readonly reference: string; readonly relative: Readonly<Record<string, number>>; readonly referenceDrift: number };
  readonly natural: Readonly<Record<string, readonly [number, number]>>;
}

export const results = data as unknown as Results;

export const system = (id: string): BenchmarkSystem => {
  const s = results.systems.find((x) => x.id === id);
  if (!s) throw new Error(`arabic-retrieval: no system "${id}" in the results`);
  return s;
};
/** Score on the questions as MIRACL has them. */
export const score = (id: string, metric: Metric = "ndcg10", setup: Setup = "none"): Estimate => {
  const e = results.clean[id]?.[setup]?.[metric];
  if (!e) throw new Error(`arabic-retrieval: no ${metric} for ${id} (${setup})`);
  return e;
};
/** nDCG@10 of a keyword search on the full collection. */
export const full = (id: "bm25-raw" | "bm25-fold" | "bm25-stem"): number => results.checks.fullCollection[id].ndcg10[0];
/** nDCG@10 on the questions a habit changes: as written, as typed, and the difference. `found`: the share of them with a
 *  right passage among the first five, before and after. */
export const typed = (id: string, habit: Habit, setup: Setup = "none"): { readonly original: number; readonly score: number; readonly change: Estimate; readonly found: readonly [number, number] } => {
  const row = results.typing[habit]?.systems[id];
  const e = row?.[setup];
  if (!row || !e) throw new Error(`arabic-retrieval: no "${habit}" for ${id} (${setup})`);
  return { original: row.original, score: e.ndcg10, change: e.change, found: [row.originalHit5, e.hit5 ?? NaN] };
};
/** "0.784" */
export const f3 = (n: number): string => n.toFixed(3);
/** "83%" */
export const pct = (n: number): string => `${Math.round(n * 100)}%`;
/** A change with a real minus sign: "−0.047". */
export const signed = (n: number): string => `${n < -0.0004 ? "−" : n > 0.0004 ? "+" : ""}${Math.abs(n).toFixed(3)}`;

/** The dataset facts, for schema.org `Dataset` on the guide's page. */
export const arabicRetrievalDataset = {
  id: "arabic-retrieval-typing",
  /** The guide that presents it. */
  guide: "arabic-embedding-models",
  name: { en: "Arabic retrieval with everyday typing: results", ar: "نتائج اختبار البحث العربي مع أخطاء الكتابة اليومية" },
  description: {
    en: "Retrieval scores of embedding models and BM25 on the 2,896 Arabic development questions of MIRACL over 50,000 passages, for the questions as written and typed in ten everyday ways (hamza dropped, ة as ه, typos, vowel marks and more), with 95% intervals.",
    ar: "درجات نماذج التضمين وBM25 في البحث على 2,896 سؤالًا عربيًا من مجموعة MIRACL في 50,000 فقرة، للأسئلة كما كُتبت ثم بعشر طرق كتابة يومية (همزة محذوفة، وهاء بدل التاء المربوطة، وأخطاء مطبعية، وتشكيل وغيرها)، مع مجال ثقة 95%.",
  },
  licence: { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  /** The folder with the code, the versions and the results file. */
  url: "https://github.com/mhatem5351/mohamedhatem.dev/tree/main/research/arabic-retrieval",
  file: { url: "https://raw.githubusercontent.com/mhatem5351/mohamedhatem.dev/main/research/arabic-retrieval/results/results.json", type: "application/json" },
  basedOn: { name: "MIRACL", url: "https://huggingface.co/datasets/miracl/miracl", licence: "Apache-2.0" },
  published: "2026-12-24",
} as const satisfies { readonly name: L10n; readonly description: L10n } & Record<string, unknown>;
