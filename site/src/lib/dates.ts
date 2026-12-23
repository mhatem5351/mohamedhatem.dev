/**
 * Publication and last-change dates of every page (YYYY-MM-DD), for JSON-LD (datePublished / dateModified), the
 * article:* Open Graph tags and the sitemap's <lastmod>. All of them come from the one page list, content/routes.ts:
 * to re-date a page, change the date there or in the entry it reads (a case study, a service, a guide). Imported by
 * astro.config.mjs too, so it uses a relative import (the @content alias isn't available while the config loads).
 */
import { PRIVACY_UPDATED, pageByPath, sitePages } from "../../../content/routes.ts";
import { profile } from "../../../content/profile.ts";

export { PRIVACY_UPDATED };

/** First publication of the site (the home, CV and case-study pages went live together). */
export const SITE_PUBLISHED: string = profile.site.published;

/** The home page shows the services, the work and the guides, so it changes whenever they do. */
export const HOME_UPDATED: string = sitePages.find((p) => p.kind === "home")!.updated;

/** Last content change of the page at `pathname` (either language, trailing slash), or undefined for unknown paths. */
export function lastModified(pathname: string): string | undefined {
  const page = pageByPath(pathname);
  if (!page) return undefined;
  return (/^\/ar\//.test(pathname) ? page.updatedAr : undefined) ?? page.updated;
}
