/**
 * Which pages belong together, worked out from the content: a service's `proofs` and a case's own `service` say which
 * work shows which service; a service's `related.guides` and a guide's `service` say which guides explain it. So a new
 * page is linked from its neighbours the day it is published, in both directions, without a list to keep.
 */
import type { CaseStudy, CaseStudySlug } from "@content/profile.ts";
import type { Guide } from "@content/guides.ts";
import type { GuideSlug, Service, ServiceSlug } from "@content/services.ts";
import { guideGroups, publishedGuides, publishedServices, serviceGroups } from "@content/routes.ts";
import { caseStudies } from "./site";

const unique = <T>(items: readonly T[]): T[] => [...new Set(items)];
const serviceBy = (slug: string | undefined): Service[] => publishedServices.filter((s) => s.slug === slug);
const guideBy = (slug: string | undefined): Guide[] => publishedGuides.filter((g) => g.slug === slug);

/** The services a piece of work shows: its own first, then those that name it as proof. */
export const servicesOfCase = (slug: CaseStudySlug | string): readonly Service[] =>
  unique([...serviceBy(caseStudies.find((c) => c.slug === slug)?.service), ...publishedServices.filter((s) => s.proofs.some((p) => p.case === slug))]);

/** The work that shows a service: its proofs in their order, then cases that name it as theirs. */
export const casesOfService = (slug: ServiceSlug): readonly CaseStudy[] =>
  unique([...serviceBy(slug).flatMap((s) => s.proofs.flatMap((p) => caseStudies.filter((c) => c.slug === p.case))), ...caseStudies.filter((c) => c.service === slug)]);

/** The guides that explain a service: those it names, then those written for it. */
export const guidesOfService = (slug: ServiceSlug): readonly Guide[] =>
  unique([...serviceBy(slug).flatMap((s) => s.related.guides.flatMap(guideBy)), ...publishedGuides.filter((g) => g.service === slug)]);

/** The work under a guide: the cases it names, else those of its service. */
export function casesOfGuide(slug: GuideSlug): readonly CaseStudy[] {
  const g = guideBy(slug)[0];
  if (!g) return [];
  return g.cases ? g.cases.flatMap((c) => caseStudies.filter((x) => x.slug === c)) : casesOfService(g.service);
}

/** The services a guide leads to: its own, then those that name it. */
export const servicesOfGuide = (slug: GuideSlug): readonly Service[] =>
  unique([...serviceBy(guideBy(slug)[0]?.service), ...publishedServices.filter((s) => s.related.guides.includes(slug))]);

/** Services beside a service: those it names, those that name it, then its group. */
export function servicesNear(slug: ServiceSlug, max = 4): readonly Service[] {
  const named = serviceBy(slug).flatMap((s) => s.related.services.flatMap(serviceBy));
  const back = publishedServices.filter((s) => s.related.services.includes(slug));
  const group = serviceGroups.find((g) => g.items.some((s) => s.slug === slug))?.items ?? [];
  return unique([...named, ...back, ...group]).filter((s) => s.slug !== slug).slice(0, max);
}

/** What to read after a guide: the one it names, those that name it, the same service's, then its group. */
export function guidesNear(slug: GuideSlug, max = 3): readonly Guide[] {
  const own = guideBy(slug)[0];
  const back = publishedGuides.filter((g) => g.relatedGuide === slug);
  const sameService = publishedGuides.filter((g) => own && g.service === own.service);
  const group = guideGroups.find((g) => g.items.some((x) => x.slug === slug))?.items ?? [];
  return unique([...guideBy(own?.relatedGuide), ...back, ...sameService, ...group, ...publishedGuides]).filter((g) => g.slug !== slug).slice(0, max);
}

/** Guides on a case's subject: those of its services, its own service first. */
export const guidesOfCase = (slug: CaseStudySlug | string, max = 3): readonly Guide[] =>
  unique(servicesOfCase(slug).flatMap((s) => guidesOfService(s.slug))).slice(0, max);
