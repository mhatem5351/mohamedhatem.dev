/**
 * Nodes for single things a page shows: a video and a published dataset. Pure functions; lib/jsonld.ts and the views put
 * them into the page's graph.
 */
import { story } from "@content/story.ts";
import { reach } from "@content/i18n/reach.ts";
import { filmChapters, filmFile, filmMoment, isoDuration, wholeSecond } from "./film";
import type { Locale } from "./i18n";
import { PATHS, absolute } from "./site";
import { localePath } from "./i18n";

const CONTEXT = "https://schema.org";
/** The film's day of publication as Google asks for it, with a time zone (Cairo in winter). */
export const filmDate = (day: string): string => `${day}T09:00:00+02:00`;

/**
 * The career video (https://developers.google.com/search/docs/appearance/structured-data/video, read 24 December 2026):
 * name, thumbnailUrl and uploadDate are required, the rest recommended. The parts are "key moments": each has its own
 * start and a link that opens the page at that second. `transcript` is schema.org's, for other readers.
 */
export function videoObject(locale: Locale, creator: Record<string, unknown>): Record<string, unknown> {
  const page = absolute(localePath(PATHS.story, locale));
  const file = filmFile(locale, "wide");
  return {
    "@context": CONTEXT,
    "@type": "VideoObject",
    "@id": `${page}#video`,
    url: page,
    mainEntityOfPage: { "@id": `${page}#page` },
    name: reach.filmName[locale],
    description: reach.storyMetaDescription[locale],
    thumbnailUrl: [absolute(file.poster), absolute(filmFile(locale, "tall").poster)],
    uploadDate: filmDate(story.published),
    ...(story.updated !== story.published ? { dateModified: filmDate(story.updated) } : {}),
    duration: isoDuration(story.duration),
    contentUrl: absolute(file.src),
    encodingFormat: "video/mp4",
    width: { "@type": "QuantitativeValue", value: file.width, unitCode: "E37" },
    height: { "@type": "QuantitativeValue", value: file.height, unitCode: "E37" },
    inLanguage: locale,
    isFamilyFriendly: true,
    creator,
    transcript: filmChapters.map((c) => `${c.title[locale]}. ${c.text[locale]}`).join("\n"),
    // Google needs at least two parts to show them, and a film of 30 seconds or more.
    ...(filmChapters.length > 1 && story.duration >= 30
      ? {
          hasPart: filmChapters.map((c) => ({
            "@type": "Clip",
            name: c.title[locale],
            startOffset: wholeSecond(c.start),
            endOffset: wholeSecond(c.end),
            url: absolute(filmMoment(locale, c.start)),
          })),
        }
      : {}),
  };
}

export interface DatasetInfo {
  readonly name: string;
  /** 50 to 5,000 characters (Google's limits): what was measured, on what, and how. */
  readonly description: string;
  /** Where the page describes it: an absolute URL, with its anchor. */
  readonly url: string;
  readonly published: string;
  readonly updated?: string;
  /** Absolute URL of the licence it is published under, once its owner has chosen one. */
  readonly license?: string;
  readonly keywords?: readonly string[];
  /** What each row states: "nDCG@10", "milliseconds per query". */
  readonly measured?: readonly string[];
  readonly files: readonly { readonly href: string; readonly format: string }[];
}

/**
 * A dataset a page publishes, for Google's Dataset Search
 * (https://developers.google.com/search/docs/appearance/structured-data/dataset). Only for data that can be downloaded
 * from the links given: a table in an article is not one.
 */
export function dataset(info: DatasetInfo, creator: Record<string, unknown>): Record<string, unknown> {
  if (info.description.length < 50 || info.description.length > 5000) throw new Error(`dataset "${info.name}": the description is ${info.description.length} characters (50 to 5,000)`);
  if (!info.files.length) throw new Error(`dataset "${info.name}": no file to download`);
  return {
    "@context": CONTEXT,
    "@type": "Dataset",
    "@id": info.url.includes("#") ? info.url : `${info.url}#dataset`,
    url: info.url,
    name: info.name,
    description: info.description,
    ...(info.license ? { license: info.license } : {}),
    creator,
    isAccessibleForFree: true,
    datePublished: info.published,
    dateModified: info.updated ?? info.published,
    ...(info.keywords?.length ? { keywords: info.keywords } : {}),
    ...(info.measured?.length ? { variableMeasured: info.measured } : {}),
    distribution: info.files.map((f) => ({ "@type": "DataDownload", encodingFormat: f.format, contentUrl: f.href })),
  };
}
