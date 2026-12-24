/**
 * The guides as an Atom feed (RFC 4287), one per language: /feed.xml and /ar/feed.xml. Each entry carries the guide's
 * answer, the part that stands on its own, and links to the page. For readers and automations that follow feeds.
 */
import { reach } from "@content/i18n/reach.ts";
import { publishedGuides, sitePages, type SitePage } from "@content/routes.ts";
import { inlineText } from "./inline";
import { localePath, messages, type Locale } from "./i18n";
import { absolute, profile } from "./site";

export const FEED = { en: "/feed.xml", ar: "/ar/feed.xml" } as const satisfies Record<Locale, string>;

const esc = (t: string): string => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const day = (iso: string): string => `${iso}T00:00:00Z`;
const changed = (page: SitePage, l: Locale): string => (l === "ar" && page.updatedAr) || page.updated;

export function feed(l: Locale): string {
  const pages = sitePages
    .filter((p) => p.kind === "guide")
    .sort((a, b) => changed(b, l).localeCompare(changed(a, l)) || b.published.localeCompare(a.published));
  const entries = pages.map((p) => {
    const g = publishedGuides.find((x) => x.slug === p.slug)!;
    const url = absolute(localePath(p.path, l));
    return [
      "  <entry>",
      `    <title>${esc(g.h1[l])}</title>`,
      `    <id>${url}</id>`,
      `    <link rel="alternate" type="text/html" href="${url}"/>`,
      `    <published>${day(p.published)}</published>`,
      `    <updated>${day(changed(p, l))}</updated>`,
      `    <summary>${esc(inlineText(g.answer[l]))}</summary>`,
      "  </entry>",
    ].join("\n");
  });
  const home = absolute(localePath("/guides/", l));
  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${l}">`,
    `  <title>${esc(reach.feedName[l])}</title>`,
    `  <subtitle>${esc(messages(l).guidesHub.lead)}</subtitle>`,
    `  <id>${absolute(FEED[l])}</id>`,
    `  <link rel="self" type="application/atom+xml" href="${absolute(FEED[l])}"/>`,
    `  <link rel="alternate" type="text/html" href="${home}"/>`,
    `  <updated>${day(pages.map((p) => changed(p, l)).sort().at(-1)!)}</updated>`,
    `  <author><name>${esc(profile.basics.name[l])}</name><uri>${absolute(localePath("/", l))}</uri></author>`,
    `  <icon>${absolute("/favicon.svg")}</icon>`,
    ...entries,
    "</feed>",
    "",
  ].join("\n");
}
