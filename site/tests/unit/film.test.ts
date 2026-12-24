import { describe, expect, it } from "vitest";
import { story, type StoryChapter } from "@content/story.ts";
import { casesOfPart, clock, filmChapters, filmMoment, isoDuration, partName, wholeSecond } from "~/lib/film";
import { filmEntries } from "~/lib/film-sitemap";
import { momentOf } from "~/scripts/film";

const part = (id: string, title: string, text: string): StoryChapter => ({ id, start: 0, title: { en: title, ar: "" }, text: { en: text, ar: "" } });

describe("the career video (content/story.ts, lib/film.ts, scripts/film.ts)", () => {
  it("has parts that follow each other from the first second to the last, each with its text", () => {
    expect(story.chapters[0]!.start).toBe(0);
    expect(filmChapters.at(-1)!.end).toBe(story.duration);
    for (const c of filmChapters) {
      expect(c.end, c.id).toBeGreaterThan(c.start);
      for (const l of ["en", "ar"] as const) expect(c.title[l].length * c.text[l].length, c.id).toBeGreaterThan(0);
    }
    expect(new Set(story.chapters.map((c) => c.id)).size).toBe(story.chapters.length);
  });

  it("has a wide and a tall file in each language, with their posters", () => {
    for (const shapes of Object.values(story.files)) {
      expect(shapes.wide.width / shapes.wide.height).toBeCloseTo(16 / 9, 2);
      expect(shapes.tall.width / shapes.tall.height).toBeCloseTo(4 / 5, 2);
      for (const f of Object.values(shapes)) {
        expect(f.src).toMatch(/^\/media\/[\w.-]+\.mp4$/);
        expect(f.poster).toMatch(/^\/media\/[\w.-]+\.(jpg|png)$/);
      }
    }
  });

  it("writes times the way people, HTML and search engines read them", () => {
    expect([0, 9, 61, 119.9].map(clock)).toEqual(["0:00", "0:09", "1:01", "1:59"]);
    expect([0, 45, 60, 68].map(isoDuration)).toEqual(["PT0S", "PT45S", "PT1M", "PT1M8S"]);
    // A link never lands before its part.
    expect([5, 17.5].map(wholeSecond)).toEqual([5, 18]);
    expect(filmMoment("ar", 17.5)).toBe("/ar/story/?t=18");
  });

  it("opens at the second a link names, and only inside the film", () => {
    expect(["?t=12", "?t=12s", "?x=1&t=17.5", "?t=0", "", "?t=-3", "?t=68", "?t=1e1", "?t=abc"].map((q) => momentOf(q, 68))).toEqual([12, 12, 17.5, 0, 0, 0, 0, 0, 0]);
  });

  it("shortens a part's name to what stands before the colon", () => {
    expect(partName("Globant, 2026 to today: 96 tools and a team of 7")).toBe("Globant, 2026 to today");
    expect(partName("MDP، 2020: البيانات")).toBe("MDP، 2020");
    expect(partName("Tabaqat، 2023 - 2024: خطوط البيانات وراء الخرائط")).toBe("Tabaqat، 2023–2024");
    expect(partName("What should we build?")).toBe("What should we build?");
  });

  it("links the case studies of the companies a part names, and no others", () => {
    const parts = [
      part("start", "Every job added a node", "AI Team Lead at Globant."),
      part("a", "ArabsStock, 2023 to 2024", "14 agents, one assistant."),
      part("w", "Two languages", "Senior AI & MLOps Engineer at Wakeb Data."),
      part("g", "Globant, 2026 to today", "The Saudi Tourism Authority's assistants."),
      part("end", "Put together, it answers", "One agent, 96 tools."),
    ];
    const of = (id: string) => casesOfPart(parts.find((p) => p.id === id)!, parts).map((c) => c.slug);
    expect(of("a")).toContain("arabsstock-assistant");
    expect(of("w")).toContain("wakeb-bilingual-chatbot");
    // The part with the name in its title, not the first one that mentions it.
    expect(of("g")).toContain("sta-tourism-assistants");
    expect(of("start")).toEqual([]);
    expect(of("end")).toEqual([]);
  });

  it("is in the sitemap on its own page only, with what Google asks for", () => {
    expect(filmEntries("/", "https://mohamedhatem.dev")).toBeUndefined();
    for (const [path, l] of [["/story/", "en"], ["/ar/story/", "ar"]] as const) {
      const [v] = filmEntries(path, "https://mohamedhatem.dev")!;
      expect(v).toMatchObject({ content_loc: `https://mohamedhatem.dev${story.files[l].wide.src}`, thumbnail_loc: `https://mohamedhatem.dev${story.files[l].wide.poster}`, duration: story.duration });
      expect(v!.publication_date).toMatch(/T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
      expect(v!.description.length).toBeLessThanOrEqual(2048);
    }
  });
});
