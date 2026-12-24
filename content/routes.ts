/**
 * The one list of the site's pages. Everything that needs "every page" reads it: titles and descriptions
 * (site/src/layouts/Base.astro), dates (site/src/lib/dates.ts → sitemap, JSON-LD), share images (site/scripts/og.mjs),
 * the build checks (site/scripts/check-dist.mjs), the assistant's links and the CSP report route (the Worker, through
 * worker/scripts/gen-content.mjs), llms.txt and the UI scenarios.
 *
 * A page exists in both languages: `path` is the English one, Arabic is "/ar" + the same path. A page that isn't listed
 * fails the build checks; an unpublished service or guide is left out here and nowhere else.
 */
import { profile, type L10n } from "./profile.ts";
import { glossary } from "./glossary.ts";
import { guides, type Guide } from "./guides.ts";
import { hire } from "./hire.ts";
import { services, type Service } from "./services.ts";
import { en } from "./i18n/en.ts";
import { ar } from "./i18n/ar.ts";
import { reach } from "./i18n/reach.ts";
import { story } from "./story.ts";

export type PageKind = "home" | "cv" | "privacy" | "about" | "start" | "services" | "service" | "guides" | "guide" | "work" | "case" | "story" | "glossary" | "hire";

export interface SitePage {
  readonly kind: PageKind;
  /** Service, guide or case-study slug. */
  readonly slug?: string;
  /** English path, with a trailing slash. */
  readonly path: string;
  /** Share-image key: home, cv, privacy, about, start, story, glossary, hire, services, service-<slug>, guides, guide-<slug>, work, work-<slug>. */
  readonly ogKey: string;
  /** At most 60 and 155 characters, unique. */
  readonly title: L10n;
  readonly description: L10n;
  /** YYYY-MM-DD. `updatedAr`: the Arabic page's own last change, when it isn't `updated`. */
  readonly published: string;
  readonly updated: string;
  readonly updatedAr?: string;
}

/** Day the client pages (services, guides, work, about, start) were first published. */
export const CLIENT_PAGES_PUBLISHED = "2026-12-23";
/** Day the privacy page's facts were last checked against the Worker, the widget and wrangler.jsonc. */
export const PRIVACY_UPDATED = "2026-12-24";
/** Last content change of the pages whose words live in ./i18n. */
const ABOUT_UPDATED = "2026-12-24";
const START_UPDATED = "2026-12-23";
const HUBS_UPDATED = "2026-12-24";

const newest = (dates: readonly string[]): string => [...dates].sort().at(-1)!;
const byOrder = <T extends { readonly order: number }>(items: readonly T[]): T[] => [...items].sort((a, b) => a.order - b.order);

/** Published services, guides and case studies, in display order. */
export const publishedServices: readonly Service[] = byOrder(services.filter((s) => s.published));
export const publishedGuides: readonly Guide[] = byOrder(guides.filter((g) => g.published));
const cases = byOrder(profile.caseStudies);

/** Published pages that belong together, in reading order (the hubs, the footer, related pages). */
export interface PageGroup<T> {
  readonly id: string;
  readonly name: L10n;
  /** When someone needs this group, in one sentence. */
  readonly lead: L10n;
  readonly items: readonly T[];
}
function grouped<T extends { readonly slug: string }>(items: readonly T[], groups: readonly (readonly [string, L10n, L10n, readonly T["slug"][]])[]): readonly PageGroup<T>[] {
  const listed = groups.flatMap(([, , , slugs]) => slugs);
  const missing = items.filter((x) => !listed.includes(x.slug));
  if (missing.length) throw new Error(`content/routes.ts: ${missing.map((x) => x.slug).join(", ")} is in no group`);
  return groups
    .map(([id, name, lead, slugs]) => ({ id, name, lead, items: slugs.flatMap((slug) => items.find((x) => x.slug === slug) ?? []) }))
    .filter((g) => g.items.length > 0);
}

/** Services by what the visitor needs; web products last. */
export const serviceGroups = grouped<Service>(publishedServices, [
  ["assistants", reach.groupAssistants, reach.groupAssistantsLead, ["ai-chatbots", "company-data-assistants", "ai-agents", "business-automation"]],
  ["search", reach.groupSearch, reach.groupSearchLead, ["ai-search", "private-arabic-ai", "arabic-nlp"]],
  ["data", reach.groupData, reach.groupDataLead, ["machine-learning", "data-engineering", "media-ai", "mlops-llm-serving"]],
  ["quality", reach.groupQuality, reach.groupQualityLead, ["ai-consulting", "llm-evaluation", "ai-training"]],
  ["web", reach.groupWeb, reach.groupWebLead, ["web-products"]],
]);
/** Guides by the question behind them. */
export const guideGroups = grouped<Guide>(publishedGuides, [
  ["cost", reach.guidesCost, reach.guidesCostLead, ["ai-chatbot-cost", "whatsapp-ai-chatbot-cost", "chatbot-rfp-checklist", "llm-gpu-calculator", "ai-data-law-saudi-egypt"]],
  ["build", reach.guidesBuild, reach.guidesBuildLead, ["rag-or-text-to-sql", "arabic-rag", "arabic-embedding-models", "multi-agent-design"]],
  ["test", reach.guidesTest, reach.guidesTestLead, ["test-arabic-chatbot", "llm-release-tests"]],
]);

type MetaKey = "home" | "cv" | "privacy" | "about" | "start" | "services" | "guides" | "work";
const meta = (key: MetaKey): Pick<SitePage, "title" | "description"> => ({
  title: { en: en.meta[key].title, ar: ar.meta[key].title },
  description: { en: en.meta[key].description, ar: ar.meta[key].description },
});
const caseTitle = (title: string, template: string): string => template.replace("{title}", title);
const arabicDate = (p: { readonly updatedAr?: string }): Pick<SitePage, "updatedAr"> => (p.updatedAr ? { updatedAr: p.updatedAr } : {});

/** Published pages only, in reading order. */
export const sitePages: readonly SitePage[] = [
  {
    kind: "home",
    path: "/",
    ogKey: "home",
    ...meta("home"),
    published: profile.site.published,
    // The home page shows the services, the work and the guides, so it changes whenever they do.
    updated: newest([
      profile.site.updated,
      profile.cv.updated,
      ...cases.map((c) => c.updated),
      ...publishedServices.map((s) => s.updated),
      ...publishedGuides.map((g) => g.updated),
    ]),
  },
  {
    kind: "services",
    path: "/services/",
    ogKey: "services",
    ...meta("services"),
    published: CLIENT_PAGES_PUBLISHED,
    updated: newest([HUBS_UPDATED, ...publishedServices.map((s) => s.updated)]),
  },
  ...publishedServices.map(
    (s): SitePage => ({
      kind: "service",
      slug: s.slug,
      path: `/services/${s.slug}/`,
      ogKey: `service-${s.slug}`,
      title: s.meta.title,
      description: s.meta.description,
      published: s.publishedOn,
      updated: s.updated,
      ...arabicDate(s),
    }),
  ),
  {
    kind: "work",
    path: "/work/",
    ogKey: "work",
    ...meta("work"),
    published: CLIENT_PAGES_PUBLISHED,
    updated: newest([HUBS_UPDATED, ...cases.map((c) => c.updated)]),
  },
  ...cases.map(
    (c): SitePage => ({
      kind: "case",
      slug: c.slug,
      path: `/work/${c.slug}/`,
      ogKey: `work-${c.slug}`,
      title: { en: caseTitle(c.shortTitle.en, en.meta.caseStudy.title), ar: caseTitle(c.shortTitle.ar, ar.meta.caseStudy.title) },
      description: c.summary,
      published: c.published,
      updated: c.updated,
      ...arabicDate(c),
    }),
  ),
  {
    kind: "guides",
    path: "/guides/",
    ogKey: "guides",
    ...meta("guides"),
    published: CLIENT_PAGES_PUBLISHED,
    updated: newest([HUBS_UPDATED, ...publishedGuides.map((g) => g.updated)]),
  },
  ...publishedGuides.map(
    (g): SitePage => ({
      kind: "guide",
      slug: g.slug,
      path: `/guides/${g.slug}/`,
      ogKey: `guide-${g.slug}`,
      title: g.meta.title,
      description: g.meta.description,
      published: g.publishedOn,
      updated: g.updated,
      ...arabicDate(g),
    }),
  ),
  { kind: "glossary", path: "/glossary/", ogKey: "glossary", ...glossary.meta, published: glossary.published, updated: glossary.updated },
  { kind: "hire", path: "/hire/", ogKey: "hire", ...hire.meta, published: hire.published, updated: hire.updated },
  { kind: "start", path: "/start/", ogKey: "start", ...meta("start"), published: CLIENT_PAGES_PUBLISHED, updated: START_UPDATED },
  { kind: "story", path: "/story/", ogKey: "story", title: reach.storyMetaTitle, description: reach.storyMetaDescription, published: story.published, updated: story.updated },
  { kind: "about", path: "/about/", ogKey: "about", ...meta("about"), published: CLIENT_PAGES_PUBLISHED, updated: newest([ABOUT_UPDATED, profile.cv.updated]) },
  { kind: "cv", path: "/cv/", ogKey: "cv", ...meta("cv"), published: profile.site.published, updated: profile.cv.updated },
  { kind: "privacy", path: "/privacy/", ogKey: "privacy", ...meta("privacy"), published: profile.site.published, updated: PRIVACY_UPDATED },
];

/** The page at a path of either language ("/ar/cv/" and "/cv/" are the same page), or undefined. */
export function pageByPath(path: string): SitePage | undefined {
  const english = path === "/ar" || path === "/ar/" ? "/" : path.replace(/^\/ar(?=\/)/, "");
  return sitePages.find((p) => p.path === english);
}
