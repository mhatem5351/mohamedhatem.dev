/**
 * Whether an English page's text shows enough Arabic to load the Arabic face (Base.astro `arabicFace`): examples in a
 * table or a paragraph, or the retrieval chart, not one word in passing.
 */
export const showsArabic = (body: unknown): boolean => (JSON.stringify(body).match(/[\u0621-\u064A]/g)?.length ?? 0) > 20 || JSON.stringify(body).includes("embedding-benchmark");
