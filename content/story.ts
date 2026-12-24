/**
 * The career video ("every job added a node"): its files, chapters and transcript, in both languages. The home page
 * shows it right under the hero; /story/ is its own page. The files are in site/public/media/, named by content.
 */
import type { L10n } from "./profile.ts";

export type StoryShape = "wide" | "tall";

export interface StoryFile {
  /** "/media/story-en-wide.<hash>.mp4": H.264 + AAC, faststart. */
  readonly src: string;
  /** The poster and share image, same shape, in site/public/media/. */
  readonly poster: string;
  readonly width: number;
  readonly height: number;
  readonly bytes: number;
}

export interface StoryChapter {
  readonly id: string;
  /** Seconds from the start. */
  readonly start: number;
  readonly title: L10n;
  /** What the screen says and shows, as text: the transcript of this part. */
  readonly text: L10n;
}

export const story = {
  /** Whole seconds. */
  duration: 60,
  /** YYYY-MM-DD */
  published: "2026-12-24",
  updated: "2026-12-24",
  files: {
    en: {
      wide: { src: "/media/story-en-wide.mp4", poster: "/media/story-en-wide.jpg", width: 1920, height: 1080, bytes: 0 },
      tall: { src: "/media/story-en-tall.mp4", poster: "/media/story-en-tall.jpg", width: 1080, height: 1350, bytes: 0 },
    },
    ar: {
      wide: { src: "/media/story-ar-wide.mp4", poster: "/media/story-ar-wide.jpg", width: 1920, height: 1080, bytes: 0 },
      tall: { src: "/media/story-ar-tall.mp4", poster: "/media/story-ar-tall.jpg", width: 1080, height: 1350, bytes: 0 },
    },
  } satisfies Record<"en" | "ar", Record<StoryShape, StoryFile>>,
  chapters: [
    { id: "start", start: 0, title: { en: "Placeholder", ar: "نص مؤقت" }, text: { en: "Placeholder until the final film is in.", ar: "نص مؤقت حتى يصل الفيديو النهائي." } },
  ] as readonly StoryChapter[],
} as const;
