/** The menu of the benchmark chart (components/demo/EmbeddingBenchmark.astro). The figures come with the page. */
import type { ChartData } from "~/lib/embedding-benchmark";
import { track } from "./track";

const box = document.querySelector<HTMLElement>("[data-embedding-benchmark]");
const json = document.querySelector("[data-eb-data]")?.textContent;
if (box && json) {
  const data = JSON.parse(json) as ChartData;
  const habit = box.querySelector<HTMLSelectElement>("[data-habit]")!;
  const example = box.querySelector<HTMLElement>("[data-example]")!;
  const note = box.querySelector<HTMLElement>("[data-note]")!;
  const rows = [...box.querySelectorAll<HTMLElement>("[data-i]")];
  const show = () => {
    const chosen = data[habit.value];
    if (!chosen) return;
    example.textContent = chosen.example;
    note.textContent = box.dataset.count!.replace("{n}", chosen.n).replace("{all}", box.dataset.all!);
    for (const row of rows) {
      const [typed, original, change] = chosen.bars[Number(row.dataset.i)]!;
      row.querySelector("[data-bar]")!.setAttribute("width", `${typed * 100}%`);
      for (const tick of row.querySelectorAll("[data-tick]")) tick.setAttribute("x", `${original * 100}%`);
      row.querySelector("[data-value]")!.textContent = typed.toFixed(3);
      row.querySelector("[data-change]")!.textContent = change;
    }
  };
  habit.addEventListener("change", show);
  habit.addEventListener("change", () => track("demo_use", "guide"), { once: true });
  // A browser that restores the menu on Back shows the matching bars.
  show();
}
