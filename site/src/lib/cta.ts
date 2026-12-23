/**
 * The two ways to start a project, with the same words and the same order everywhere: a WhatsApp message (the filled
 * button) and the project brief beside it. Swap the lead action for the whole site here.
 */
import type { NeedId } from "@content/services.ts";
import { pageByPath, publishedGuides, publishedServices } from "@content/routes.ts";
import { localePath, messages, type Locale } from "./i18n";
import { PATHS, caseStudyBySlug, whatsappHref } from "./site";

export type CtaId = "whatsapp" | "describe";
export const PRIMARY_CTA: CtaId = "whatsapp";

export interface Cta {
  id: CtaId;
  href: string;
  label: string;
  icon: string;
  /** data-track value: opening the brief is counted by the brief itself, when it is started. */
  track?: "whatsapp";
}

/**
 * What a page's contact links say they are about: the service, the guide or the project. The home page, the hubs, the CV
 * and the rest have no subject of their own, and their links keep the general greeting.
 */
export function aboutOf(path: string, locale: Locale): string | undefined {
  const page = pageByPath(path);
  switch (page?.kind) {
    case "service":
      return publishedServices.find((s) => s.slug === page.slug)?.name[locale];
    case "guide":
      return publishedGuides.find((g) => g.slug === page.slug)?.name[locale];
    case "case":
      return page.slug ? caseStudyBySlug(page.slug)?.shortTitle[locale] : undefined;
    default:
      return undefined;
  }
}

/** The need a page is about: the brief opens with its first question answered. */
export function needOf(path: string): NeedId | undefined {
  const page = pageByPath(path);
  const service = (slug: string | undefined) => publishedServices.find((s) => s.slug === slug)?.need;
  if (page?.kind === "service") return service(page.slug);
  if (page?.kind === "guide") return service(publishedGuides.find((g) => g.slug === page.slug)?.service);
  if (page?.kind === "case" && page.slug) return service(caseStudyBySlug(page.slug)?.service);
  return undefined;
}

/** Both actions, lead first. `about` names the page or project in the message; `need` answers the brief's first question. */
export function ctas(locale: Locale, opts: { about?: string; need?: NeedId } = {}): readonly [Cta, Cta] {
  const m = messages(locale);
  const whatsapp: Cta = { id: "whatsapp", href: whatsappHref(locale, opts.about), label: m.cta.whatsapp, icon: "whatsapp", track: "whatsapp" };
  const describe: Cta = { id: "describe", href: localePath(PATHS.start(opts.need), locale), label: m.cta.describe, icon: "file-text" };
  return PRIMARY_CTA === "whatsapp" ? [whatsapp, describe] : [describe, whatsapp];
}
