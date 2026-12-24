/**
 * The "Worked at" logos drive the agent graph (home page only; loaded on idle by HeroGraph.astro).
 * - A logo is a link to that job in the experience trace until this runs, then a toggle (aria-pressed): hover and
 *   keyboard focus preview the company's part of the graph, a click, a tap, Enter or Space pins it, once more or
 *   Escape lets go. The graph lights the nodes and edges of that job (data-parts), and the caption under it swaps to
 *   its one line and its link.
 * - While nobody touches either, the first run of the graph walks through the companies in time order, one per request
 *   loop: that job's parts lit, the ones added before at rest, the rest still waiting. Any use of the logos or the
 *   graph, or a pause, ends the walk for good.
 */
import { mountHeroGraph } from "~/components/hero-graph/hero-graph";
import { onMotionChange } from "~/scripts/motion-pref";

const list = document.querySelector<HTMLElement>("[data-graph-logos]")!;
const art = list.closest("section")!;
const graph = mountHeroGraph(art.querySelector<HTMLElement>("[data-hero-graph]")!);
const notes = art.querySelectorAll<HTMLElement>("[data-note]");
const logos = [...list.querySelectorAll<HTMLAnchorElement>("a[data-co]")];
const partsOf = (a: HTMLElement): string[] => a.dataset.parts!.split(" ");

let over: HTMLElement | null = null; // a preview: under the mouse, or focused with the keyboard
let pinned: HTMLElement | null = null;

function show(a: HTMLElement | null, before: HTMLElement[] = []): void {
  graph.show(a && partsOf(a), before.flatMap(partsOf));
  for (const n of notes) n.toggleAttribute("data-on", n.dataset.note === (a?.dataset.co ?? ""));
  for (const l of logos) l.toggleAttribute("data-lit", l === a);
}

/* ---------------------------------------------------------------- the walk */
const inTime = [...logos].sort((a, b) => Number(a.dataset.from) - Number(b.dataset.from));
let step = -1, walking = true;
/** Ends the walk; the visitor's own choice (or the whole graph) takes over. */
function stop(): void {
  if (!walking) return;
  walking = false;
  if (step >= 0) show(over ?? pinned);
}
graph.onUse = stop;
graph.onLoop = () => {
  if (!walking) return false;
  if (++step < inTime.length) show(inTime[step]!, inTime.slice(0, step));
  else stop();
  return walking;
};
onMotionChange((paused) => paused && stop());

/* ---------------------------------------------------------------- the toggles */
function preview(a: HTMLElement | null): void {
  stop();
  over = a;
  show(over ?? pinned);
}
function pin(a: HTMLElement | null): void {
  stop();
  pinned = a;
  for (const l of logos) l.setAttribute("aria-pressed", String(l === a));
  show(over ?? pinned);
}

list.setAttribute("role", "group");
list.setAttribute("aria-label", list.dataset.graphLogos!);
logos.forEach((a, i) => {
  a.setAttribute("role", "button");
  a.setAttribute("aria-pressed", "false");
  a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // a new tab still opens the role
    e.preventDefault();
    const next = pinned === a ? null : a;
    if (!next) over = null; // letting go shows it, even with the pointer still there
    pin(next);
  });
  a.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && preview(a));
  a.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && preview(null));
  a.addEventListener("focus", () => a.matches(":focus-visible") && preview(a));
  a.addEventListener("blur", () => over === a && preview(null));
  a.addEventListener("keydown", (e) => {
    const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
    const by = e.key === "ArrowRight" ? rtl : e.key === "ArrowLeft" ? -rtl : 0;
    if (by) logos[(i + by + logos.length) % logos.length]!.focus();
    else if (e.key === " ") a.click();
    else return;
    e.preventDefault();
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !(over || pinned)) return;
  over = null;
  pin(null);
});
