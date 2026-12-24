/**
 * The career video (content/story.ts) as the page needs it: its files, its chapters with their time spans, and links to
 * a moment in it. The player: components/story/StoryVideo.astro, scripts/film.ts.
 */
import type { ImageMetadata } from "astro";
import type { CaseStudy } from "@content/profile.ts";
import { story, type StoryChapter, type StoryShape } from "@content/story.ts";
import { localePath, type Locale } from "./i18n";
import { PATHS, caseStudies, profile } from "./site";

/** Posters as images Astro can resize. They stay in public/media/ too: search engines and sharing cards need a fixed URL. */
const POSTERS = import.meta.glob<ImageMetadata>("../../public/media/*.{jpg,jpeg,png}", { eager: true, import: "default" });

export const filmFile = (locale: Locale, shape: StoryShape) => story.files[locale][shape];

export function filmPoster(locale: Locale, shape: StoryShape): ImageMetadata {
  const { poster } = filmFile(locale, shape);
  const img = POSTERS[`../../public${poster}`];
  if (!img) throw new Error(`content/story.ts names ${poster}, which is not in site/public/media`);
  return img;
}

export interface FilmChapter extends StoryChapter {
  /** Seconds: where the next one starts, or the film's end. */
  readonly end: number;
}
export const filmChapters: readonly FilmChapter[] = story.chapters.map((c, i) => ({ ...c, end: story.chapters[i + 1]?.start ?? story.duration }));

/** A part's start in whole seconds, never before the part itself: search results and shared links carry this one. */
export const wholeSecond = (seconds: number): number => Math.ceil(seconds);
/** "/story/?t=12": the video's page at that second (Google's "key moments" links use the same address). */
export const filmMoment = (locale: Locale, seconds: number): string => `${localePath(PATHS.story, locale)}?t=${wholeSecond(seconds)}`;
/** The name of a part where there is little room: "Globant, 2026 to today: 96 tools and a team of 7" → "Globant, 2026 to today", with
 *  its years in the form the cards and the graph use ("2022–2023"). */
export const partName = (title: string): string => title.split(/:\s/)[0]!.replace(/(\d{4}) - (\d{4})/, "$1–$2");

/** 72 → "1:12" */
export const clock = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
/** 72 → "PT1M12S" (ISO 8601, for <time> and VideoObject). */
export const isoDuration = (seconds: number): string => `PT${seconds >= 60 ? `${Math.floor(seconds / 60)}M` : ""}${seconds % 60 || seconds < 60 ? `${seconds % 60}S` : ""}`;

/** Whether a text names the company or client a case study is about. */
function names(cs: CaseStudy, text: string): boolean {
  const company = profile.experience.find((r) => r.id === cs.roleId)?.company.en;
  const known = [cs.client?.name.en, cs.client?.abbreviation, company?.replace(/ Data$/, ""), cs.roleId ? undefined : cs.shortTitle.en.split(":")[0]];
  return known.some((n) => !!n && new RegExp(`(^|\\W)${n.replace(/[^\w\s-]/g, "\\$&")}(\\W|$)`).test(text));
}

/** The part of the film that speaks about a case study's company: the one with its name in the title, or the first that says it. */
export function partOfCase(cs: CaseStudy, parts: readonly StoryChapter[] = filmChapters): StoryChapter | undefined {
  return parts.find((c) => names(cs, c.title.en)) ?? parts.find((c) => names(cs, c.text.en));
}
/** The case studies a part of the film speaks about, in the site's order; each belongs to one part. */
export const casesOfPart = (part: StoryChapter, parts: readonly StoryChapter[] = filmChapters): readonly CaseStudy[] => caseStudies.filter((cs) => partOfCase(cs, parts)?.id === part.id);

/** Where the film speaks about a case study's company; the film's page when it only stands for the career as a whole. */
export function filmOfCase(cs: CaseStudy, locale: Locale): string | undefined {
  const part = partOfCase(cs);
  return part ? filmMoment(locale, part.start) : cs.roleId ? localePath(PATHS.story, locale) : undefined;
}
