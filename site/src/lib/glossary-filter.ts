/**
 * The glossary's filter: which terms fit what the visitor typed. A word fits when a word of the term starts with it, in
 * either language, whatever the hamza, the ta marbuta, the vowel marks or the Arabic article. Names come first; the
 * definitions are searched only when no name fits, so "RAG" shows RAG and not every term that mentions it.
 */
import { normalize } from "./grounded-demo";

const bare = (word: string): string => word.replace(/^ال(?=.{2})/, "");
/** The words of a name or a text, ready to compare. */
export const wordsOf = (text: string): string[] => normalize(text).split(" ").filter(Boolean).map(bare);

export interface Entry {
  names: readonly string[];
  text: readonly string[];
}

/** The indexes that fit, or null when nothing was typed (everything shows). */
export function find(query: string, entries: readonly Entry[]): Set<number> | null {
  const asked = wordsOf(query);
  if (!asked.length) return null;
  const pick = (key: keyof Entry) => entries.flatMap((e, i) => (asked.every((q) => e[key].some((w) => w.startsWith(q))) ? [i] : []));
  const byName = pick("names");
  return new Set(byName.length ? byName : pick("text"));
}
