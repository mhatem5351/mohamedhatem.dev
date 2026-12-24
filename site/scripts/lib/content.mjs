/**
 * Loads ../content (TypeScript: profile.ts, routes.ts, services.ts, guides.ts, i18n) from plain Node scripts, through
 * tsx's loader API (tsx is a devDependency of site/). Usage:
 *   const { profile, sitePages, messages, format } = await loadContent();
 */
import { register } from "tsx/esm/api";

let cached;

export async function loadContent() {
  if (cached) return cached;
  const unregister = register();
  try {
    const p = await import(new URL("../../../content/profile.ts", import.meta.url).href);
    const i = await import(new URL("../../../content/i18n/index.ts", import.meta.url).href);
    const x = await import(new URL("../../../content/i18n/reach.ts", import.meta.url).href);
    const r = await import(new URL("../../../content/routes.ts", import.meta.url).href);
    const s = await import(new URL("../../../content/story.ts", import.meta.url).href);
    cached = {
      profile: p.profile,
      messages: i.getMessages,
      reach: x.reach,
      format: i.format,
      pluralize: i.pluralize,
      sitePages: r.sitePages,
      services: r.publishedServices,
      guides: r.publishedGuides,
      story: s.story,
    };
    return cached;
  } finally {
    await unregister();
  }
}

/** The site's analytics token and its checks (src/lib/analytics.ts). */
export async function loadAnalytics() {
  const unregister = register();
  try {
    return await import(new URL("../../src/lib/analytics.ts", import.meta.url).href);
  } finally {
    await unregister();
  }
}

/** "2023-04" → 2023. */
export const yearOf = (iso) => Number(String(iso).slice(0, 4));

/** "2023–2024" (or one year), with an open end counted to the current year. */
export function yearsOf(period, now = new Date()) {
  const s = yearOf(period.start);
  const e = period.end === null ? now.getUTCFullYear() : yearOf(period.end);
  return s === e ? String(s) : `${s}–${e}`;
}
