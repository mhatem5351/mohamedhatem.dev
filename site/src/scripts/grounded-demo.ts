/**
 * The change-the-data demo (components/demo/GroundedDemo.astro). All decisions are in lib/grounded-demo.ts; this file
 * reads the table's cells, asks it, and writes the sentence. Nothing is stored and nothing leaves the page, except one
 * anonymous count the first time someone uses it.
 */
import { DEMO_ROWS, answer, figuresInRows, parseCell, type Lang, type Result, type Row } from "~/lib/grounded-demo";
import { track } from "./track";

type Strings = Record<string, string>;
const box = document.querySelector<HTMLElement>("[data-grounded-demo]");
const data = document.querySelector("script[data-gd-strings]");
if (box && data) {
  const t = JSON.parse(data.textContent || "{}") as Strings;
  const lang: Lang = box.dataset.lang === "ar" ? "ar" : "en";
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => box.querySelector<T>(sel)!;
  const rows: Row[] = DEMO_ROWS.map((r) => ({ ...r }));
  const chips = [...box.querySelectorAll<HTMLButtonElement>("[data-q]")];
  const own = $<HTMLInputElement>("#gd-own");
  let question = chips[0]!.dataset.q!;
  let used = false;
  const count = () => {
    if (!used) track("demo_use", "service");
    used = true;
  };

  const num = (n: number) => n.toLocaleString("en-US");
  const list = new Intl.ListFormat(lang === "ar" ? "ar" : "en-GB", { type: "conjunction" });
  const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);

  function sentence(r: Result): string {
    if (r.status === "asked") return t.demoPeriod!;
    if (r.status === "declined") return r.kind === "product" ? t.demoNoProduct! : r.kind === "rule" ? t.demoNoRule! : t.demoMissing!;
    const row = r.rows[0]!;
    const names = list.format(r.rows.map((x) => x.name[lang]));
    const said =
      r.kind === "price"
        ? fill(t.demoPriceA!, { name: row.name[lang], price: num(row.price) })
        : r.kind === "stock"
          ? fill(t.demoStockA!, { name: row.name[lang], stock: num(row.stock) })
          : r.kind === "lowest"
            ? fill(t.demoLowestA!, { names, stock: num(r.figures[0]!) })
            : fill(t.demoValueA!, { total: num(r.figures[0]!) });
    return r.corrected ? `${fill(t.demoCorrected!, { name: row.name[lang] })} ${said}` : said;
  }

  function show(): void {
    const r = answer(question, rows, lang);
    const text = sentence(r);
    $("[data-question]").textContent = question;
    $("[data-answer]").textContent = text;
    $("[data-status]").dataset.status = r.status;
    $("[data-status-text]").textContent = r.status === "answered" ? t.demoAnswered! : r.status === "asked" ? t.demoAsked! : t.demoDeclined!;
    // Kept in the layout when there is nothing to show, so a new answer never moves the page under it.
    const source = $("[data-source]");
    source.textContent = r.rows.length ? fill(t.demoSource!, { names: list.format(r.rows.map((x) => x.name[lang])) }) : "\u00a0";
    const figures = figuresInRows(text, r);
    $("[data-check]").toggleAttribute("data-off", !figures.length || !figures.every((f) => f.ok));
    for (const tr of box!.querySelectorAll<HTMLElement>("[data-row]")) tr.classList.toggle("is-used", r.rows.some((x) => x.id === tr.dataset.row));
    for (const c of chips) c.setAttribute("aria-pressed", String(c.dataset.q === question));
  }

  box.addEventListener("click", (e) => {
    const chip = (e.target as Element).closest<HTMLButtonElement>("[data-q]");
    if (chip) {
      question = chip.dataset.q!;
      count();
      show();
    } else if ((e.target as Element).closest("[data-reset]")) {
      DEMO_ROWS.forEach((r, i) => Object.assign(rows[i]!, r));
      for (const input of box.querySelectorAll<HTMLInputElement>("[data-cell]")) input.value = String(cellOf(input)![1]);
      show();
    }
  });
  const cellOf = (input: HTMLInputElement): [Row, number, "price" | "stock"] | undefined => {
    const row = rows.find((r) => r.id === input.closest<HTMLElement>("[data-row]")?.dataset.row);
    const key = input.dataset.cell as "price" | "stock";
    return row && [row, row[key], key];
  };
  box.addEventListener("input", (e) => {
    const input = e.target as HTMLInputElement;
    const cell = input.matches?.("[data-cell]") ? cellOf(input) : undefined;
    const value = parseCell(input.value);
    if (!cell || value === undefined) return;
    cell[0][cell[2]] = value;
    count();
    show();
  });
  // Leaving a cell with something that isn't a whole number puts back the value the answer uses.
  box.addEventListener("focusout", (e) => {
    const input = e.target as HTMLInputElement;
    const cell = input.matches?.("[data-cell]") ? cellOf(input) : undefined;
    if (cell) input.value = String(cell[1]);
  });
  $("[data-own]").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = own.value.trim();
    if (!q) return own.focus();
    question = q;
    count();
    show();
  });
}
