/**
 * What the benchmark chart shows and says (site/src/components/demo/EmbeddingBenchmark.astro): the systems in their
 * order, their names, the typing habits with one example each. The figures come from ./arabic-retrieval-results.ts.
 */
import type { L10n } from "../profile.ts";
import { results, score, type Habit } from "./arabic-retrieval-results.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });
const same = (s: string): L10n => ({ en: s, ar: s });

/** Names for the reader; the models' own names stay in Latin letters. */
export const SYSTEM_NAMES = {
  "bge-m3": same("BGE-M3"),
  "e5-large": same("multilingual-e5-large"),
  "arctic-l-v2": same("Arctic Embed L v2.0"),
  "qwen3-0.6b": same("Qwen3-Embedding-0.6B"),
  "embeddinggemma-2": same("EmbeddingGemma 2"),
  "gte-base": same("gte-multilingual-base"),
  "e5-base": same("multilingual-e5-base"),
  "arabic-retrieval": same("Arabic-Retrieval-v1.0"),
  "minilm-l12": same("MiniLM-L12-v2 (multilingual)"),
  "bm25-raw": l("BM25, text as it is", "BM25 والنص كما هو"),
  "bm25-fold": l("BM25, letters unified", "BM25 بعد توحيد الحروف"),
  "bm25-stem": l("BM25, letters unified and light stemming", "BM25 بعد توحيد الحروف وتجذيع خفيف"),
  "bm25-pieces": l("BM25, words cut into pieces of three letters", "BM25 بعد تقطيع الكلمات إلى أجزاء من ثلاثة أحرف"),
  "bge-m3+bm25": l("BGE-M3 and BM25, equal votes", "BGE-M3 مع BM25 بوزنين متساويين"),
  "bge-m3+pieces-light": l("BGE-M3 and a small vote for word pieces", "BGE-M3 مع وزن صغير لأجزاء الكلمات"),
} as const satisfies Readonly<Record<string, L10n>>;
export type NamedSystem = keyof typeof SYSTEM_NAMES;

/** The embedding models, best first on the questions as written. */
export const MODELS: readonly NamedSystem[] = results.systems
  .filter((s) => s.kind === "embedding")
  .map((s) => s.id as NamedSystem)
  .sort((a, b) => score(b)[0] - score(a)[0]);

export const CHART_GROUPS: readonly { readonly title: L10n; readonly systems: readonly NamedSystem[] }[] = [
  { title: l("Embedding models", "نماذج التضمين"), systems: MODELS },
  { title: l("Keyword search", "البحث بالكلمات"), systems: ["bm25-raw", "bm25-stem", "bm25-pieces"] },
  { title: l("Both together", "الاثنان معًا"), systems: ["bge-m3+bm25", "bge-m3+pieces-light"] },
];

/** The habits of the chart, in the order of the menu, with "When was Cairo University founded?" typed that way. */
export const HABITS: readonly { readonly id: Habit; readonly name: L10n; readonly example: string }[] = [
  { id: "phone", name: l("In a hurry: all the letter habits and one typo", "على عجل: كل عادات الحروف مع خطأ مطبعي واحد"), example: "متى تاسست جاعمه القاهره؟" },
  { id: "hamza", name: l("Hamza dropped: أ as ا", "همزة محذوفة: ا بدل أ"), example: "متى تاسست جامعة القاهرة؟" },
  { id: "taa", name: l("ة typed as ه", "ه بدل ة"), example: "متى تأسست جامعه القاهره؟" },
  { id: "yaa", name: l("Final ي and ى swapped", "تبديل ي وى في آخر الكلمة"), example: "متي تأسست جامعة القاهرة؟" },
  { id: "marks", name: l("With vowel marks", "مع التشكيل"), example: "مَتَى تَأَسَّسَتْ جَامِعَةُ الْقَاهِرَةِ؟" },
  { id: "joined", name: l("A space missing", "مسافة ناقصة"), example: "متى تأسست جامعةالقاهرة؟" },
  { id: "split", name: l("An extra space", "مسافة زائدة"), example: "متى تأسست جا معة القاهرة؟" },
  { id: "typo", name: l("One typo", "خطأ مطبعي واحد"), example: "متى تأسست جاعمة القاهرة؟" },
  { id: "mixed", name: l("One word in English", "كلمة واحدة بالإنجليزية"), example: "متى تأسست جامعة Cairo؟" },
];

export const CHART_WORDS = {
  title: l("Choose how the question is typed", "اختر كيف يُكتب السؤال"),
  pick: l("The question is typed", "طريقة كتابة السؤال"),
  written: l("As written", "كما كُتب"),
  typed: l("As typed", "كما كُتب على عجل"),
  bar: l("Score for the questions typed this way", "الدرجة حين تُكتب الأسئلة بهذه الطريقة"),
  tick: l("Score for the same questions as first written", "درجة الأسئلة نفسها كما كُتبت أول مرة"),
  score: l("Score", "الدرجة"),
  change: l("Change", "الفرق"),
  /** {n}: questions this habit changes; {all}: every question. */
  count: l("nDCG@10 from 0 to 1, over the {n} of {all} questions this changes. Nothing is repaired before the search.", "‏nDCG@10 من 0 إلى 1، على {n} من أصل {all} سؤالًا تتغير بهذه الطريقة، ومن دون أي إصلاح قبل البحث."),
  all: l("All the figures in one table", "كل الأرقام في جدول واحد"),
  tableCaption: l("Change in nDCG@10 for each way of typing", "تغيّر nDCG@10 مع كل طريقة كتابة"),
  system: l("Search", "طريقة البحث"),
} as const satisfies Readonly<Record<string, L10n>>;
