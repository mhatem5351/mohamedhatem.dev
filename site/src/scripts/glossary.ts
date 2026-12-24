/**
 * The glossary's filter (views/GlossaryPage.astro). The page is complete without it: this only hides what doesn't fit.
 * Escape or the button clears it, and a link to a term that the filter hides clears it first, so no link is ever dead.
 */
import { find, wordsOf } from "~/lib/glossary-filter";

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
    status.textContent = hits ? status.dataset.glStatus!.replace("{n}", String(hits.size)).replace("{total}", String(terms.length)) : status.dataset.glAll!;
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
