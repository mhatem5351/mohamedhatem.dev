/**
 * "Change the data, watch the answer": the rules behind the small demo on the company-data service page and the Al Majed
 * Oud case study. A made-up shop table, a handful of questions, and four behaviours a business needs from an assistant
 * over its own numbers: answer from the rows, find a misspelt Arabic name, ask when the question is unclear, and say so
 * when the table can't answer. Plain rules in the browser: no model, no request, nothing stored. The page says that.
 *
 * Pure: no DOM and no copy. A result is data (`kind`, the rows used, the figures); components/demo/GroundedDemo.astro
 * holds the sentences and scripts/grounded-demo.ts fills them.
 */
export type Lang = "en" | "ar";

export interface Row {
  id: string;
  name: Record<Lang, string>;
  price: number;
  stock: number;
}

/** Everyday goods, on purpose nothing any client sells. Prices are round and invented. */
export const DEMO_ROWS: readonly Row[] = [
  { id: "mug", name: { en: "Clay mug", ar: "كوب فخار" }, price: 120, stock: 34 },
  { id: "soap", name: { en: "Olive soap", ar: "صابون زيت الزيتون" }, price: 45, stock: 210 },
  { id: "towel", name: { en: "Linen towel", ar: "منشفة كتان" }, price: 260, stock: 18 },
  { id: "lamp", name: { en: "Brass lamp", ar: "مصباح نحاسي" }, price: 950, stock: 6 },
  { id: "basket", name: { en: "Palm basket", ar: "سلة خوص" }, price: 180, stock: 0 },
];

/** Highest value a visitor can type into a cell: long enough to play with, short enough to stay on one line. */
export const MAX_CELL = 99_999;

/** A cell as typed: Western or Arabic digits, whole numbers from 0; anything else is refused (the old value stays). */
export function parseCell(input: string): number | undefined {
  const latin = input.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[\s,٬،]/g, "");
  return /^\d{1,5}$/.test(latin) ? Number(latin) : undefined;
}

/** One spelling for the ways people type the same Arabic name (أ/إ/آ, ة/ه, ى/ي, marks), lower case for Latin. */
export const normalize = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Edit distance, stopping early once it passes `max`. */
export function distance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j]! + 1, cur[j - 1]! + 1, prev[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (Math.min(...cur) > max) return max + 1;
    prev = cur;
  }
  return prev[b.length]!;
}

/** Arabic words arrive with a joined "ال", "لل" or "و", English ones with a plural "s": compared without it too. */
const stems = (w: string): string[] => [w, w.replace(/^(?:وال|بال|لل|ال)/, ""), w.replace(/^([a-z]{3,})s$/, "$1")].filter((x, i, all) => x.length > 1 && all.indexOf(x) === i);

const sameWord = (a: string, b: string): boolean => stems(a).some((x) => stems(b).some((y) => distance(x, y, 2) <= (Math.min(x.length, y.length) >= 6 ? 2 : Math.min(x.length, y.length) >= 4 ? 1 : 0)));

export interface Match {
  row: Row;
  /** The visitor's words differ from the table's (after the usual variants are levelled): the answer says what it read. */
  corrected: boolean;
}

/**
 * The product a question names: every word of the product's name has a close word in the question, or, failing that, the
 * thing itself is named without its material ("the towels" for "Linen towel"; the first word in Arabic).
 */
export function findRow(question: string, rows: readonly Row[], lang: Lang): Match | undefined {
  const words = normalize(question).split(" ");
  const names = rows.map((row) => ({ row, name: normalize(row.name[lang]).split(" ") }));
  for (const { row, name } of names)
    if (name.every((n) => words.some((w) => sameWord(w, n)))) return { row, corrected: !name.every((n) => words.some((w) => stems(w).some((x) => stems(n).includes(x)))) };
  for (const { row, name } of names) if (words.some((w) => sameWord(w, lang === "ar" ? name[0]! : name.at(-1)!))) return { row, corrected: true };
  return undefined;
}

export type Result =
  | { status: "answered"; kind: "price" | "stock"; rows: readonly Row[]; figures: readonly number[]; corrected: boolean }
  | { status: "answered"; kind: "lowest" | "value"; rows: readonly Row[]; figures: readonly number[]; corrected: false }
  | { status: "asked"; kind: "period"; rows: readonly []; figures: readonly [] }
  /** missing: nothing in the table is about this. product: a price is asked for, but the table has no such product.
   *  rule: the table may hold the answer, and this demo has no rule for the question. */
  | { status: "declined"; kind: "missing" | "product" | "rule"; rows: readonly []; figures: readonly [] };

const has = (q: string, words: readonly string[]) => words.some((w) => q.includes(normalize(w)));

/** What the visitor asked, by its words. Anything the table can't answer is declined, never guessed. */
export function answer(question: string, rows: readonly Row[], lang: Lang): Result {
  const q = normalize(question);
  if (has(q, ["sell", "sold", "sales", "بعنا", "مبيعات"])) return { status: "asked", kind: "period", rows: [], figures: [] };
  if (has(q, ["worth", "stock value", "قيمة المخزون", "قيمه"])) {
    const used = rows.filter((r) => r.stock > 0);
    return { status: "answered", kind: "value", rows: used, figures: [used.reduce((s, r) => s + r.price * r.stock, 0)], corrected: false };
  }
  if (has(q, ["running low", "lowest stock", "أوشك", "ينفد"])) {
    const least = Math.min(...rows.map((r) => r.stock));
    return { status: "answered", kind: "lowest", rows: rows.filter((r) => r.stock === least), figures: [least], corrected: false };
  }
  const match = findRow(question, rows, lang);
  if (match && has(q, ["how much is", "how much are", "price", "cost", "سعر", "بكم", "بكام"])) return { status: "answered", kind: "price", rows: [match.row], figures: [match.row.price], corrected: match.corrected };
  if (match && has(q, ["how many", "stock", "left", "كم بقي", "مخزون", "متوفر", "كم"])) return { status: "answered", kind: "stock", rows: [match.row], figures: [match.row.stock], corrected: match.corrected };
  const declined = (kind: "missing" | "product" | "rule"): Result => ({ status: "declined", kind, rows: [], figures: [] });
  // "The table can't answer that" would be untrue here: the demo is what falls short, and it says so.
  if (has(q, ["cheap", "expensive", "highest", "lowest", "average", "total", "products", "أرخص", "أغلى", "أعلى", "أقل", "متوسط", "مجموع", "إجمالي", "المنتجات", "منتجات"])) return declined("rule");
  if (has(q, ["how much is", "how much are", "price", "cost", "سعر", "بكم", "بكام"])) return declined("product");
  return declined("missing");
}

/**
 * The check shown under every answer: each figure in the sentence must come from the rows (a cell, or the sum the
 * result carries). It reads the finished sentence, so a wrong template fails here too.
 */
export function figuresInRows(sentence: string, result: Result): { figure: number; ok: boolean }[] {
  const allowed = new Set([...result.figures, ...result.rows.flatMap((r) => [r.price, r.stock]), result.rows.length]);
  return [...sentence.matchAll(/\d[\d,]*/g)].map((m) => {
    const figure = Number(m[0].replace(/,/g, ""));
    return { figure, ok: allowed.has(figure) };
  });
}
