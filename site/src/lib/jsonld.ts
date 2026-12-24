/**
 * JSON-LD (schema.org) for every page, built only from content/ (profile, services, guides, routes, i18n). Every page has
 * the Person and the WebSite, plus:
 *   home, cv:              ProfilePage
 *   about:                 AboutPage (about the Person)
 *   services, guides, work: CollectionPage with the list of its pages, in the order shown; services also has the catalog
 *                          of what he offers (OfferCatalog by group, without Offer nodes: no prices are published)
 *   service:               WebPage + Service (provider: the Person)
 *   guide:                 Article, about its subject, with its sources as citations
 *   case study:            Article (genre "case study", about the system: its producer, the employer or freelance client,
 *                          and its sponsor, the client where it approved being named)
 *   start, privacy, story: WebPage
 *   glossary:              WebPage whose mainEntity is a DefinedTermSet: every term, its names and its one-sentence definition
 *   hire:                  WebPage about the Person
 * and, except the home page, a BreadcrumbList. `pageJsonLd(page, locale)` is the entry point (layouts/Base.astro).
 *
 * Left out on purpose: price, rating, review, address of a business, areaServed, FAQPage and ProfessionalService. The site
 * states none of them, and FAQ rich results ended in May 2026.
 *
 * One entity, one description: the Person (#person) and the WebSite (#website) have the same content on every page
 * and in both languages (English values; the Arabic names are `alternateName`), so the same @id never carries two
 * different names or URLs. Page-level nodes (ProfilePage, Article, WebPage) are per locale, with their own URL.
 * Every node that points at #website has the WebSite node on the same page.
 *
 * The story page also has the career video as a VideoObject with its parts (lib/jsonld-nodes.ts).
 * What only some pages show stays on them: the roles he has held are on the pages about him (home, about, CV), inside
 * their mainEntity, not in the shared Person.
 *
 * Dates are full ISO dates (src/lib/dates.ts). A case study dated only by its role (the sources don't date the
 * project itself) gets no dateCreated / temporalCoverage: the role's dates aren't presented as the project's.
 *
 * Honesty rules applied here (content/README.md): alumniOf lists only completed programmes (the M.Sc. is in
 * progress, so it is not claimed); the AWS certification is a credential "earned 2022" with no validity claim; the
 * unnamed client is never named (case studies only carry the employer / context the content discloses). No
 * givenName / familyName: the sources give the full name (Mohamed Hatem Radwan) but not which part is the family
 * name, so only `name` and `alternateName` are stated.
 * Pure functions (no I/O), so tests can call them directly.
 */
import type { CaseStudy, Certification, Client, Locale, Period } from "@content/profile.ts";
import { datedByRole } from "./case";
import { reach } from "@content/i18n/reach.ts";
import { glossary, glossaryTerms } from "@content/glossary.ts";
import { format, localePath, messages, parseIso } from "./i18n";
import { PATHS, absolute, caseStudies, caseStudyBySlug, contact, byLocale, link, ogImage, profile } from "./site";
import { versioned } from "./og-version";
import type { Block, ServiceSlug } from "@content/services.ts";
import { guideGroups, pageByPath, publishedGuides, publishedServices, serviceGroups, type SitePage } from "@content/routes.ts";
import { arabicRetrievalDataset } from "@content/guides/arabic-retrieval-results.ts";
import { dataset, videoObject } from "./jsonld-nodes";

export const PERSON_ID = `${profile.site.url}/#person`;
export const WEBSITE_ID = `${profile.site.url}/#website`;
/** Stable photo URL for structured data (public/mohamed-hatem.jpg, the square crop at 480 px). */
export const PERSON_IMAGE = absolute("/mohamed-hatem.jpg");
const HOME = absolute("/");
/** The services as one catalog; the English page's is the one the Person points to. */
export const CATALOG_ID = absolute("/services/#catalog");

const CONTEXT = "https://schema.org";
const LANG = { en: "en", ar: "ar" } as const;

/** schema.org temporalCoverage for a period: "2023-04/2024-12", an open end "2026-04/..", one value "2026". */
export function temporalCoverage(period: Period): string {
  if (period.end === period.start) return period.start;
  return `${period.start}/${period.end === null ? ".." : period.end}`;
}

/**
 * The certifications the CV lists (round 6, HM-10: no certification is "featured" any more). Today that is
 * "AWS Certified Machine Learning – Specialty" (2022).
 */
export const onCv = (c: Certification): boolean => c.onCv === true;

function organization(name: string, url?: string): Record<string, unknown> {
  return { "@type": "Organization", name, ...(url ? { url } : {}) };
}

/**
 * The subjects a client looks for, before the tools, each with the services it belongs to: a subject counts once one of
 * them is published, so the list never says more than the site shows. The first six have case studies as well.
 */
const SUBJECTS: readonly (readonly [string, readonly ServiceSlug[]])[] = [
  ["AI agents", ["ai-agents"]],
  ["AI chatbots", ["ai-chatbots"]],
  ["Retrieval-augmented generation (RAG)", ["company-data-assistants"]],
  ["Arabic natural language processing", ["private-arabic-ai", "arabic-nlp"]],
  ["Text-to-SQL", ["company-data-assistants"]],
  ["LLM evaluation", ["ai-chatbots", "llm-evaluation"]],
  ["Semantic search", ["ai-search"]],
  ["Machine learning", ["machine-learning"]],
  ["Data engineering", ["data-engineering"]],
  ["LLM serving", ["mlops-llm-serving", "private-arabic-ai"]],
  ["Image, video and audio search", ["media-ai"]],
  ["Business process automation", ["business-automation"]],
];
const subjectsOf = (slugs: readonly string[]): string[] => SUBJECTS.filter(([, of]) => of.some((x) => slugs.includes(x))).map(([name]) => name);

/** The CV's shorter names for two of the subjects: listed once. */
const SAME = ["RAG", "LLM and agent evaluation"];

/** What he works on: the subjects first, then the tools of the CV's skills summary (the first items of each line). */
export function knowsAbout(): string[] {
  const seen = new Set<string>(subjectsOf(publishedServices.map((s) => s.slug)));
  for (const line of profile.cv.skills) for (const item of line.items.slice(0, 3)) if (!SAME.includes(item.en)) seen.add(item.en);
  return [...seen];
}

/** The Person: identical on every page and in both languages (see the header). */
export function person(): Record<string, unknown> {
  const b = profile.basics;
  const completed = profile.education.filter((e) => e.status === "completed");
  return {
    "@context": CONTEXT,
    "@type": "Person",
    "@id": PERSON_ID,
    name: b.name.en,
    alternateName: [...new Set([b.fullName.en, b.name.ar, b.fullName.ar])],
    jobTitle: b.title.en,
    // The one sentence that describes him everywhere (content/profile.ts → basics.entity), always with the role after it.
    description: `${b.entity.en} ${messages("en").aboutPage.globant}`,
    url: HOME,
    image: PERSON_IMAGE,
    email: `mailto:${contact("email").display}`,
    worksFor: organization(b.employer, b.employerUrl),
    hasOccupation: { "@type": "Occupation", name: b.title.en },
    // What he offers, by group: the catalog is on the services page.
    hasOfferCatalog: { "@id": CATALOG_ID },
    address: { "@type": "PostalAddress", addressLocality: b.location.city.en, addressCountry: "EG" },
    alumniOf: completed.map((e) => ({ "@type": "EducationalOrganization", name: e.institution.en })),
    knowsAbout: knowsAbout(),
    knowsLanguage: b.languages.map((l) => ({
      "@type": "Language",
      name: l.name.en,
      alternateName: l.name.en === "Arabic" ? "ar" : "en",
    })),
    hasCredential: profile.certifications
      .filter(onCv)
      .map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name.en,
        credentialCategory: "certification",
        recognizedBy: organization(c.issuer.en),
        ...(c.issued ? { dateCreated: c.issued } : {}),
      })),
    award: profile.honors.map((h) => `${h.title.en}, ${h.issuer.en}`),
    sameAs: [link("linkedin").href, link("github").href],
  };
}

/** The WebSite: identical on every page and in both languages; its languages are listed in inLanguage. */
export function website(): Record<string, unknown> {
  const en = messages("en");
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: HOME,
    name: en.meta.siteName,
    alternateName: [messages("ar").meta.siteName, new URL(HOME).hostname],
    description: en.meta.home.description,
    inLanguage: [LANG.en, LANG.ar],
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

/** The author reference used by page-level nodes (the same name and URL as the Person node). */
const author = (): Record<string, unknown> => ({ "@id": PERSON_ID, "@type": "Person", name: profile.basics.name.en, url: HOME });

/** The page's own last change: the Arabic page's when it has one. */
const modifiedOf = (page: SitePage, locale: Locale): string => (locale === "ar" ? page.updatedAr : undefined) ?? page.updated;

/** The roles he has held, newest first, for the pages that show them all: title, months, and where (in words: a past employer is not a `worksFor`). */
const occupations = (locale: Locale): Record<string, unknown>[] =>
  [...profile.experience]
    .sort((a, b) => b.period.start.localeCompare(a.period.start))
    .map((r) => ({
      "@type": "Role",
      hasOccupation: { "@type": "Occupation", name: r.title[locale] },
      description: `${r.title[locale]}${locale === "ar" ? "، " : ", "}${r.company[locale]}`,
      startDate: r.period.start,
      ...(r.period.end ? { endDate: r.period.end } : {}),
    }));

/** A page-level node: its name, description and dates are the page list's (content/routes.ts). */
function webPage(type: "WebPage" | "ProfilePage" | "AboutPage" | "CollectionPage", page: SitePage, locale: Locale, extra: Record<string, unknown> = {}): Record<string, unknown> {
  const url = at(page.path, locale);
  return {
    "@context": CONTEXT,
    "@type": type,
    "@id": `${url}#page`,
    url,
    name: page.title[locale],
    description: page.description[locale],
    inLanguage: LANG[locale],
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    datePublished: page.published,
    dateModified: modifiedOf(page, locale),
    ...extra,
  };
}

/** The glossary's terms. `name` is the page's language; the other language's name and every other name are alternates. */
function termSet(page: SitePage, locale: Locale): Record<string, unknown> {
  const url = at(page.path, locale);
  const set = `${url}#terms`;
  return {
    "@type": "DefinedTermSet",
    "@id": set,
    url,
    name: glossary.h1[locale],
    inLanguage: ["ar", "en"],
    author: { "@id": PERSON_ID },
    hasDefinedTerm: glossaryTerms.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${t.id}`,
      url: `${url}#${t.id}`,
      name: t[locale],
      alternateName: [t[locale === "ar" ? "en" : "ar"], ...(t.enAlso ?? []), ...(t.arAlso ?? [])],
      description: t.def[locale],
      inDefinedTermSet: { "@id": set },
    })),
  };
}

/** The pages that are about him. */
const personPage = (type: "ProfilePage" | "AboutPage", page: SitePage, locale: Locale): Record<string, unknown> =>
  webPage(type, page, locale, {
    mainEntity: { "@type": "Person", "@id": PERSON_ID, name: profile.basics.name.en, hasOccupation: occupations(locale) },
    about: { "@id": PERSON_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: PERSON_IMAGE },
  });

interface Crumb {
  name: string;
  /** Absolute URL. */
  url: string;
}

export function breadcrumbs(crumbs: readonly Crumb[]): Record<string, unknown> {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
}

/** Absolute URL of an English site path in a locale. */
const at = (path: string, locale: Locale): string => absolute(localePath(path, locale));

/* ------------------------------------------------------------------------------------------------------------ */
/* Pages                                                                                                        */
/* ------------------------------------------------------------------------------------------------------------ */

/** The page list's entry for a path (a missing one is a bug: check-dist.mjs fails on it too). */
function listed(path: string): SitePage {
  const page = pageByPath(path);
  if (!page) throw new Error(`jsonld: ${path} is not in content/routes.ts`);
  return page;
}

/** Home → (hub) → page. */
function crumbsTo(locale: Locale, ...rest: readonly { name: string; path: string }[]): Record<string, unknown> {
  return breadcrumbs([{ name: messages(locale).nav.home, url: at("/", locale) }, ...rest.map((c) => ({ name: c.name, url: at(c.path, locale) }))]);
}

/** The pages a hub lists, in the order it shows them. */
const itemList = (items: readonly { name: string; path: string }[], locale: Locale): Record<string, unknown> => ({
  "@type": "ItemList",
  numberOfItems: items.length,
  itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: at(x.path, locale) })),
});

function hubJsonLd(page: SitePage, locale: Locale): object[] {
  const m = messages(locale);
  const items =
    page.kind === "services"
      ? serviceGroups.flatMap((g) => g.items).map((x) => ({ name: x.name[locale], path: PATHS.service(x.slug) }))
      : page.kind === "guides"
        ? guideGroups.flatMap((g) => g.items).map((x) => ({ name: x.name[locale], path: PATHS.guide(x.slug) }))
        : caseStudies.map((x) => ({ name: x.shortTitle[locale], path: PATHS.work(x.slug) }));
  const name = page.kind === "services" ? m.nav.services : page.kind === "guides" ? m.nav.guides : m.nav.work;
  return [
    webPage("CollectionPage", page, locale, { mainEntity: itemList(items, locale) }),
    ...(page.kind === "services" ? [serviceCatalog(locale)] : []),
    crumbsTo(locale, { name, path: page.path }),
  ];
}

/** The services by group. Without Offer nodes: an offer has terms, and the site publishes none. */
function serviceCatalog(locale: Locale): Record<string, unknown> {
  return {
    "@context": CONTEXT,
    "@type": "OfferCatalog",
    "@id": `${at(PATHS.services, locale)}#catalog`,
    name: messages(locale).nav.services,
    itemListElement: serviceGroups.map((g) => ({
      "@type": "OfferCatalog",
      name: g.name[locale],
      description: g.lead[locale],
      itemListElement: g.items.map((s) => ({ "@type": "Service", "@id": `${at(PATHS.service(s.slug), locale)}#service`, name: s.name[locale], url: at(PATHS.service(s.slug), locale) })),
    })),
  };
}

function serviceJsonLd(page: SitePage, locale: Locale): object[] {
  const service = publishedServices.find((x) => x.slug === page.slug);
  if (!service) return [];
  const url = at(page.path, locale);
  return [
    webPage("WebPage", page, locale, { mainEntity: { "@id": `${url}#service` } }),
    {
      "@context": CONTEXT,
      "@type": "Service",
      "@id": `${url}#service`,
      url,
      mainEntityOfPage: { "@id": `${url}#page` },
      name: service.name[locale],
      serviceType: service.serviceType[locale],
      category: serviceGroups.find((g) => g.items.includes(service))?.name[locale],
      description: page.description[locale],
      provider: { "@id": PERSON_ID },
      // schema.org gives languages to the channel, not to the service: where a project starts, in both languages.
      availableChannel: { "@type": "ServiceChannel", serviceUrl: at(PATHS.start(), locale), availableLanguage: [LANG.ar, LANG.en] },
    },
    crumbsTo(locale, { name: messages(locale).nav.services, path: PATHS.services }, { name: service.name[locale], path: page.path }),
  ];
}

function guideJsonLd(page: SitePage, locale: Locale): object[] {
  const data = arabicRetrievalDataset;
  const guide = publishedGuides.find((x) => x.slug === page.slug);
  if (!guide) return [];
  const url = at(page.path, locale);
  const service = publishedServices.find((s) => s.slug === guide.service);
  const sources = guide.body[locale].flatMap((b: Block) => (b.type === "sources" ? b.items : []));
  return [
    {
      "@context": CONTEXT,
      "@type": "Article",
      "@id": `${url}#article`,
      url,
      mainEntityOfPage: url,
      headline: guide.h1[locale],
      about: subjectsOf([guide.service]).map((name) => ({ "@type": "Thing", name })),
      ...(service ? { mentions: { "@type": "Service", "@id": `${at(PATHS.service(service.slug), locale)}#service`, name: service.name[locale], url: at(PATHS.service(service.slug), locale) } } : {}),
      // The sources listed under the guide, as listed.
      ...(sources.length ? { citation: sources.map((x) => ({ "@type": "CreativeWork", name: x.label, url: x.href })) } : {}),
      description: page.description[locale],
      inLanguage: LANG[locale],
      image: absolute(versioned(ogImage(page.ogKey, locale))),
      author: author(),
      publisher: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      datePublished: page.published,
      dateModified: modifiedOf(page, locale),
    },
    // The one guide with a results file to download.
    ...(guide.slug === data.guide
      ? [dataset({ name: data.name[locale], description: data.description[locale], url: `${url}#method`, published: data.published, measured: ["nDCG@10", "Recall@5", "MRR@10"], files: [{ href: data.file.url, format: data.file.type }] }, author())]
      : []),
    crumbsTo(locale, { name: messages(locale).nav.guides, path: PATHS.guides }, { name: guide.name[locale], path: page.path }),
  ];
}

/** Everything a page of the list says about itself (content/routes.ts → layouts/Base.astro). */
export function pageJsonLd(page: SitePage, locale: Locale): object[] {
  const m = messages(locale);
  const shared = [person(), website()];
  switch (page.kind) {
    case "home":
      return [...shared, personPage("ProfilePage", page, locale)];
    case "cv":
      return [...shared, personPage("ProfilePage", page, locale), crumbsTo(locale, { name: m.nav.cv, path: page.path })];
    case "about":
      return [...shared, personPage("AboutPage", page, locale), crumbsTo(locale, { name: m.nav.about, path: page.path })];
    case "privacy":
      return [...shared, webPage("WebPage", page, locale), crumbsTo(locale, { name: m.footer.privacy, path: page.path })];
    case "start":
      return [...shared, webPage("WebPage", page, locale), crumbsTo(locale, { name: m.nav.start, path: page.path })];
    case "story":
      return [...shared, webPage("WebPage", page, locale, { mainEntity: { "@id": `${at(page.path, locale)}#video` }, about: { "@id": PERSON_ID } }), videoObject(locale, author()), crumbsTo(locale, { name: reach.nameStory[locale], path: page.path })];
    case "glossary":
      return [...shared, webPage("WebPage", page, locale, { mainEntity: termSet(page, locale) }), crumbsTo(locale, { name: reach.nameGlossary[locale], path: page.path })];
    case "hire":
      return [...shared, webPage("WebPage", page, locale, { about: { "@id": PERSON_ID } }), crumbsTo(locale, { name: reach.nameHire[locale], path: page.path })];
    case "services":
    case "guides":
    case "work":
      return [...shared, ...hubJsonLd(page, locale)];
    case "service":
      return [...shared, ...serviceJsonLd(page, locale)];
    case "guide":
      return [...shared, ...guideJsonLd(page, locale)];
    case "case":
      return [...shared, ...caseNodes(page, locale)];
  }
}

export const homeJsonLd = (locale: Locale): object[] => pageJsonLd(listed(PATHS.home), locale);
export const cvJsonLd = (locale: Locale): object[] => pageJsonLd(listed(PATHS.cv), locale);
export const privacyJsonLd = (locale: Locale): object[] => pageJsonLd(listed(PATHS.privacy), locale);
export const caseStudyJsonLd = (slug: string, locale: Locale): object[] => (caseStudyBySlug(slug) ? pageJsonLd(listed(PATHS.work(slug)), locale) : []);

/** Organisation a case study belongs to, at the level the content discloses (employer or freelance client). */
function caseOrganisation(cs: CaseStudy, locale: Locale): string {
  const role = cs.roleId ? profile.experience.find((r) => r.id === cs.roleId) : undefined;
  if (role) return role.company[locale];
  // Freelance work outside the experience list: the context's first clause names the client ("Logic Controls, …").
  return cs.context[locale].split(/[،,]/)[0]!.trim();
}

/** A named client as an Organization: its name in the page's language, the other language and the abbreviation as alternates. */
function clientOrganisation(client: Client, locale: Locale): Record<string, unknown> {
  const other = locale === "en" ? "ar" : "en";
  return { "@type": "Organization", name: client.name[locale], alternateName: [client.name[other], ...(client.abbreviation ? [client.abbreviation] : [])] };
}

function caseNodes(page: SitePage, locale: Locale): object[] {
  const cs = page.slug ? caseStudyBySlug(page.slug) : undefined;
  if (!cs) return [];
  const m = messages(locale);
  const url = at(page.path, locale);
  // A link may be one URL per language (SEO-04): each page names its own.
  const links = cs.links.map((l) => ({ ...l, href: byLocale(l.href as string | Record<Locale, string>, locale) }));
  const live = links.find((l) => /^https?:\/\//.test(l.href) && !l.href.includes("github.com"));
  const code = links.find((l) => l.href.includes("github.com"));
  const article = {
    "@context": CONTEXT,
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: cs.title[locale],
    alternativeHeadline: cs.shortTitle[locale],
    description: cs.summary[locale],
    genre: m.experience.caseStudy,
    inLanguage: LANG[locale],
    image: absolute(versioned(ogImage(page.ogKey, locale))),
    author: author(),
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    datePublished: page.published,
    dateModified: modifiedOf(page, locale),
    // A stack item may be a product name or a { en, ar } concept (round 7, R7-30).
    keywords: (cs.stack as readonly (string | Record<Locale, string>)[]).map((t) => byLocale(t, locale)).join(", "),
    about: {
      "@type": "CreativeWork",
      name: cs.title[locale],
      description: cs.problem[locale],
      creator: { "@id": PERSON_ID },
      producer: organization(caseOrganisation(cs, locale)),
      // The client, only where it approved being named (the Saudi Tourism Authority); never the unnamed client.
      ...(cs.client ? { sponsor: clientOrganisation(cs.client, locale) } : {}),
      // Dated only by its role: no project dates are claimed (audit FC-7).
      ...(datedByRole(cs) ? {} : { temporalCoverage: temporalCoverage(cs.period), dateCreated: String(parseIso(cs.period.start).y) }),
      ...(live ? { url: live.href } : {}),
      ...(code ? { hasPart: { "@type": "SoftwareSourceCode", name: new URL(code.href).pathname.split("/").filter(Boolean).at(-1), codeRepository: code.href } } : {}),
    },
  };
  return [article, crumbsTo(locale, { name: m.nav.work, path: PATHS.workIndex }, { name: cs.shortTitle[locale], path: page.path })];
}

/** Used by the 404 page title helper and tests: the localized "{title} · Mohamed Hatem". */
export const caseMetaTitle = (cs: CaseStudy, locale: Locale): string => format(messages(locale).meta.caseStudy.title, { title: cs.shortTitle[locale] });
