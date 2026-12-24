/**
 * The glossary's filter (views/GlossaryPage.astro). The page is complete without it: this only hides what doesn't fit.
 * Escape or the button clears it, and a link to a term that the filter hides clears it first, so no link is ever dead.
 * It also keeps a shared link (/glossary/#rag) on its term while the page is still loading.
 */
import { find, wordsOf } from "~/lib/glossary-filter";

// The fonts can arrive after the browser has jumped to the term, and re-wrap every term above it: far down the page the
// term ends up more than a screen away. Once they are in, put it back, unless the reader has moved in the meantime. Going
// back or reloading keeps the place the browser restores.
const shared = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
const arrival = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
if (shared?.closest(".gl") && arrival?.type === "navigate") {
  let moved = false;
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) addEventListener(type, () => (moved = true), { once: true, passive: true });
  const settle = async () => {
    await document.fonts.ready;
    if (!moved) shared.scrollIntoView({ behavior: "instant", block: "start" });
  };
  if (document.readyState === "complete") void settle();
  else addEventListener("load", () => void settle(), { once: true });
}

const box = document.querySelector<HTMLElement>("[data-gl-find]");
const input = box?.querySelector<HTMLInputElement>("input");
const status = box?.querySelector<HTMLElement>("[data-gl-status]");
const clear = box?.querySelector<HTMLButtonElement>("[data-gl-clear]");

if (box && input && status && clear) {
  const terms = [...document.querySelectorAll<HTMLElement>("[data-gl-term]")];
  const groups = [...document.querySelectorAll<HTMLElement>("[data-gl-group]")];
  const none = document.querySelector<HTMLElement>("[data-gl-none]");
  const entries = terms.map((t) => ({
    names: [...t.querySelectorAll("[data-n]")].flatMap((n) => wordsOf(n.textContent ?? "")),
    text: wordsOf(t.querySelector("[data-gl-def]")?.textContent ?? ""),
  }));

  const show = () => {
    const hits = find(input.value, entries);
    terms.forEach((t, i) => (t.hidden = !!hits && !hits.has(i)));
    for (const g of groups) {
      g.hidden = !!hits && !g.querySelector("[data-gl-term]:not([hidden])");
      const entry = document.querySelector<HTMLElement>(`[data-gl-subject="${g.id}"]`);
      if (entry) entry.toggleAttribute("data-empty", g.hidden);
    }
    if (none) none.hidden = !hits || hits.size > 0;
    clear.hidden = !input.value;
    status.textContent = hits ? status.dataset.glShown!.replace("{n}", String(hits.size)).replace("{total}", String(terms.length)) : status.dataset.glAll!;
  };
  const reset = () => {
    input.value = "";
    show();
  };

  input.addEventListener("input", show);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && input.value) {
      e.preventDefault();
      reset();
    }
  });
  clear.addEventListener("click", () => {
    reset();
    input.focus();
  });
  // Before the browser follows the link, so it finds the term where it will be.
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (a && document.getElementById(a.hash.slice(1))?.closest("[data-gl-term][hidden], [data-gl-group][hidden]")) reset();
  });
  // A browser that restores the field on "back" shows the list it belongs to.
  if (input.value) show();
}
