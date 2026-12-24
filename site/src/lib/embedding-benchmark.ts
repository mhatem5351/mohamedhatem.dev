/** The rows of the benchmark chart (components/demo/EmbeddingBenchmark.astro), from the published results. */
import { CHART_GROUPS, HABITS, SYSTEM_NAMES, type NamedSystem } from "@content/guides/arabic-retrieval-chart.ts";
import { f3, results, signed, typed, type Habit } from "@content/guides/arabic-retrieval-results.ts";
import type { Locale } from "~/lib/i18n";

/** One bar: the score as typed, the score as written, and the difference as the page writes it. */
export interface Bar {
  readonly id: NamedSystem;
  readonly typed: number;
  readonly original: number;
  readonly value: string;
  readonly change: string;
}
export const IDS: readonly NamedSystem[] = CHART_GROUPS.flatMap((g) => g.systems);

/** A score from 0 to 1 as a length on the chart: "77.39%". */
export const percent = (score: number): string => `${(score * 100).toFixed(2)}%`;

export function bar(id: NamedSystem, habit: Habit): Bar {
  const t = typed(id, habit);
  return { id, typed: t.score, original: t.original, value: f3(t.score), change: signed(t.change[0]) };
}

/** What the script needs: per habit the question count, the example and [typed, original, change] for each system. */
export type ChartData = Readonly<Record<string, { readonly n: string; readonly example: string; readonly bars: readonly (readonly [number, number, string])[] }>>;
export const chartData = (): ChartData =>
  Object.fromEntries(
    HABITS.map((h) => [
      h.id,
      {
        n: results.typing[h.id].questions.toLocaleString("en-US"),
        example: h.example,
        bars: IDS.map((id) => {
          const b = bar(id, h.id);
          return [b.typed, b.original, b.change] as const;
        }),
      },
    ]),
  );

/** The table behind the chart: a row per system, a column per habit. */
export const tableRows = (locale: Locale): string[][] =>
  IDS.map((id) => [SYSTEM_NAMES[id][locale], f3(results.clean[id]!.none!.ndcg10[0]), ...HABITS.map((h) => signed(typed(id, h.id).change[0]))]);
