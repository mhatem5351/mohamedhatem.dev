/**
 * What the glossary page shows and how its filter finds a term. Pure, so the same functions build the page, run in the
 * browser (scripts/glossary.ts) and are tested (tests/unit/glossary.test.ts). The words are in content/glossary.ts.
 */
import type { GlossaryLink, GlossaryTerm } from "@content/glossary.ts";
import { publishedGuides, publishedServices } from "@content/routes.ts";
import { localePath, type Locale } from "./i18n";
import { PATHS, caseStudyBySlug } from "./site";

export interface DeeperLink {
  href: string;
  text: string;
}

/** The pages a term points at. A page that isn't published yet is left out, so nothing links to a 404. */
export function deeperLinks(term: GlossaryTerm, locale: Locale): DeeperLink[] {
  const one = (l: GlossaryLink): DeeperLink | undefined => {
    if ("service" in l) {
      const s = publishedServices.find((x) => x.slug === l.service);
      return s && { href: localePath(PATHS.service(s.slug), locale), text: s.name[locale] };
    }
    if ("guide" in l) {
      const g = publishedGuides.find((x) => x.slug === l.guide);
      return g && { href: localePath(PATHS.guide(g.slug), locale), text: g.name[locale] };
    }
    const c = caseStudyBySlug(l.case);
    return c && { href: localePath(PATHS.work(c.slug), locale), text: c.shortTitle[locale] };
  };
  return term.links.flatMap((l) => one(l) ?? []);
}

/** The Arabic article is not a sorting letter: «الاستدلال» stands under ا for «استدلال», «الذكاء» under ذ. */
const sortKey = (name: string): string => name.replace(/^ال(?=\S{3})/, "");
const letterOf = (key: string): string => key.charAt(0).toUpperCase().replace(/[أإآ]/, "ا");

/** The terms under their first letter, in the alphabet of the page's language. */
export function alphabet(terms: readonly GlossaryTerm[], locale: Locale): { letter: string; terms: GlossaryTerm[] }[] {
  const order = new Intl.Collator(locale);
  const sorted = [...terms].sort((a, b) => order.compare(sortKey(a[locale]), sortKey(b[locale])));
  const out: { letter: string; terms: GlossaryTerm[] }[] = [];
  for (const t of sorted) {
    const letter = letterOf(sortKey(t[locale]));
    if (out.at(-1)?.letter === letter) out.at(-1)!.terms.push(t);
    else out.push({ letter, terms: [t] });
  }
  return out;
}
