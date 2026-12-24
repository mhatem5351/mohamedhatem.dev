/**
 * The career video's entry in the sitemap, on its own page in each language
 * (https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps). The same facts as the
 * VideoObject on the page (lib/jsonld-nodes.ts). Imported by astro.config.mjs, so it uses relative imports.
 */
import { reach } from "../../../content/i18n/reach.ts";
import { story } from "../../../content/story.ts";

export function filmEntries(pathname: string, site: string) {
  const locale = pathname === "/story/" ? "en" : pathname === "/ar/story/" ? "ar" : undefined;
  if (!locale) return undefined;
  const file = story.files[locale].wide;
  return [
    {
      thumbnail_loc: new URL(file.poster, site).href,
      title: reach.filmName[locale],
      description: reach.storyMetaDescription[locale],
      content_loc: new URL(file.src, site).href,
      duration: story.duration,
      publication_date: `${story.published}T09:00:00+02:00`,
      family_friendly: true,
      live: false,
    },
  ];
}
