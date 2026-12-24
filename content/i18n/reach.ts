/**
 * Words of the pages and parts that help people find the site: the career video and its page, the names of the glossary
 * and hiring pages, the grouped hubs and footer, the feeds. `{ en, ar }` pairs, edited together, like ./extra.ts; the copy
 * rules of content/README.md apply here too.
 */
import type { L10n } from "../profile.ts";

export const reach = {
  /* ---- names of the pages: breadcrumbs, footer, sharing cards ---- */
  nameStory: { en: "Career video", ar: "فيديو المسيرة" },
  nameGlossary: { en: "AI glossary", ar: "معجم الذكاء الاصطناعي" },
  nameHire: { en: "Hire me", ar: "تعاقد معي" },
} as const satisfies Readonly<Record<string, L10n>>;
