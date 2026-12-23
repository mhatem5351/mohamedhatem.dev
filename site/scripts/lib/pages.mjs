/** Page lists shared by the scripts (screenshots, budgets, the build checks): content/routes.ts, both languages. */
import { loadContent } from "./content.mjs";

/** The Arabic path of an English one. */
export const arabic = (path) => (path === "/" ? "/ar/" : `/ar${path}`);

/** The published pages, as content/routes.ts lists them (English paths). */
export async function sitePages() {
  return (await loadContent()).sitePages;
}

/** Case-study slugs in display order. */
export async function caseSlugs() {
  return (await sitePages()).filter((p) => p.kind === "case").map((p) => p.slug);
}

/** Every built HTML page, EN and AR. */
export async function allPages() {
  const en = (await sitePages()).map((p) => p.path);
  return [...en, ...en.map(arabic)];
}
