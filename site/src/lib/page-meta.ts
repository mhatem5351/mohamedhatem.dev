/**
 * What a page's <head> says, from the page list (content/routes.ts): title, description, sharing card and its
 * description, Open Graph type, article dates and JSON-LD. layouts/Base.astro uses it for every page of the list.
 */
import { pageByPath, publishedGuides, publishedServices, type SitePage } from "@content/routes.ts";
import { reach } from "@content/i18n/reach.ts";
import { companyOf, roleOf } from "./case";
import { format, formatYears, messages, tr, type Locale } from "./i18n";
import { pageJsonLd } from "./jsonld";
import { caseStudyBySlug, profile } from "./site";

export interface PageMeta {
  title: string;
  description: string;
  ogKey: string;
  ogImageAlt: string | undefined;
  ogType: "website" | "article" | "profile";
  article: { published: string; modified: string } | undefined;
  jsonLd: readonly object[];
}

const OG_TYPE: Partial<Record<SitePage["kind"], PageMeta["ogType"]>> = { home: "profile", cv: "profile", about: "profile", hire: "profile", case: "article", guide: "article" };

/** A page's title without the " · Mohamed Hatem" at its end. */
export const ownTitle = (page: SitePage, locale: Locale): string => page.title[locale].replace(/\s+·\s+[^·]+$/, "");

/** The sharing card's two lines for a page that isn't the home page, the CV, privacy or a case study. */
export function cardText(page: SitePage, locale: Locale): { label: string; title: string } {
  const m = messages(locale);
  switch (page.kind) {
    case "services":
      return { label: m.nav.services, title: m.servicesHub.title };
    case "guides":
      return { label: m.nav.guides, title: m.guidesHub.title };
    case "work":
      return { label: m.nav.work, title: m.workIndex.title };
    case "about":
      return { label: m.nav.about, title: tr(profile.basics.name, locale) };
    case "start":
      return { label: m.nav.start, title: m.start.title };
    case "service":
      return { label: m.nav.services, title: publishedServices.find((x) => x.slug === page.slug)!.h1[locale] };
    case "guide":
      return { label: m.nav.guides, title: publishedGuides.find((x) => x.slug === page.slug)!.h1[locale] };
    // The page's own title says what it is; the site's name after the dot is already on the card.
    case "story":
      return { label: reach.nameStory[locale], title: ownTitle(page, locale).replace(/^[^:]+:\s/, "") };
    case "glossary":
      return { label: reach.nameGlossary[locale], title: ownTitle(page, locale) };
    case "hire":
      return { label: reach.nameHire[locale], title: ownTitle(page, locale) };
    default:
      return { label: m.meta.siteName, title: page.title[locale] };
  }
}

/** Describes the page's sharing card (scripts/og.mjs draws it); undefined: the home card's default. */
function ogAlt(page: SitePage, locale: Locale): string | undefined {
  const m = messages(locale);
  if (page.kind === "home") return undefined;
  if (page.kind === "cv") return format(m.meta.ogImageAltCv, { summary: m.seo.ogCvSummary });
  if (page.kind === "privacy") return m.meta.ogImageAltPrivacy;
  const cs = page.kind === "case" && page.slug ? caseStudyBySlug(page.slug) : undefined;
  if (cs) {
    const role = roleOf(cs);
    return format(m.meta.ogImageAltCase, {
      title: tr(cs.title, locale),
      role: role ? tr(role.title, locale) : m.work.freelance,
      company: companyOf(cs, locale),
      years: formatYears(cs.period),
    });
  }
  return format(m.meta.ogImageAltPage, { ...cardText(page, locale) });
}

/** The head of the page at `path` (either language), or undefined when it isn't in the list. */
export function pageMeta(path: string, locale: Locale): PageMeta | undefined {
  const page = pageByPath(path);
  if (!page) return undefined;
  const ogType = OG_TYPE[page.kind] ?? "website";
  return {
    title: page.title[locale],
    description: page.description[locale],
    ogKey: page.ogKey,
    ogImageAlt: ogAlt(page, locale),
    ogType,
    article: ogType === "article" ? { published: page.published, modified: (locale === "ar" ? page.updatedAr : undefined) ?? page.updated } : undefined,
    jsonLd: pageJsonLd(page, locale),
  };
}
