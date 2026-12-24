/**
 * Presentation data for the home page's "Selected work": which place and accent each case study gets.
 * Order and place stay in content/profile.ts (`order`, `group`); this only splits them into the page's lists and maps
 * slugs to the design's category colours (DESIGN.md 3.2), the ones the same jobs have in the experience trace:
 * teal = Globant, coral = ArabsStock, saffron = Wakeb Data, sky = Empoweromics, sage = guarded assistants (the
 * government assistant, Al Majed Oud), slate = data platforms, teal again for his own web products.
 */
import type { CaseStudy, CaseStudySlug } from "@content/profile.ts";
import type { Accent } from "./case";
import { caseStudies } from "./site";

export const CASE_ACCENT: Record<CaseStudySlug, Accent> = {
  "sta-tourism-assistants": "teal",
  "arabsstock-assistant": "coral",
  "wakeb-bilingual-chatbot": "saffron",
  "empoweromics-ml": "sky",
  "gov-bilingual-assistant": "sage",
  "aip-semantic-search": "slate",
  "tabaqat-gis": "slate",
  "almajed-sales-assistant": "sage",
  "bloom-store": "teal",
  "logic-controls-website": "teal",
};

export interface WorkLayout {
  /** The first case of the main group: the full-width card. */
  feature: CaseStudy | undefined;
  /** The rest of the main group: the card grid, two across. */
  grid: CaseStudy[];
  /** The compact "More work" list. */
  more: CaseStudy[];
  /** "Also built end to end": last and quietest. */
  built: CaseStudy[];
}

/** Splits case studies into the home layout, in display order (profile.ts `order`). */
export function workLayout(all: readonly CaseStudy[] = caseStudies): WorkLayout {
  const [feature, ...grid] = all.filter((c) => c.group === "main");
  return { feature, grid, more: all.filter((c) => c.group === "more"), built: all.filter((c) => c.group === "built") };
}

/** Each case is an anchor on the home page and on /work/; logic-controls.com keeps the older "#craft" on the home page. */
export const workAnchor = (cs: Pick<CaseStudy, "slug">): string => `work-${cs.slug}`;
