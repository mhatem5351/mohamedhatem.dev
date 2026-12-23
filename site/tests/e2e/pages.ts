/** The site's pages for the sweeps: the page list the site is built from (content/routes.ts), both languages. */
import { sitePages } from "../../../content/routes.ts";

export const CASE_SLUGS: readonly string[] = sitePages.filter((p) => p.kind === "case").map((p) => p.slug!);

const EN = sitePages.map((p) => p.path);
export const PAGES = [...EN, ...EN.map((p) => (p === "/" ? "/ar/" : `/ar${p}`))];
export const NOT_FOUND = ["/does-not-exist/", "/ar/does-not-exist/"];
/** A representative subset for the slower checks (axe in two themes, overflow sweep). */
export const KEY_PAGES = ["/", "/ar/", "/work/sta-tourism-assistants/", "/ar/work/sta-tourism-assistants/", "/work/almajed-sales-assistant/", "/ar/work/almajed-sales-assistant/", "/work/arabsstock-assistant/", "/ar/work/arabsstock-assistant/", "/work/gov-bilingual-assistant/", "/cv/", "/ar/cv/", "/privacy/", "/ar/privacy/"];
