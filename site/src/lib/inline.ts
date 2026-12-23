/**
 * The only markup a service or guide text may carry: `**bold**` and `[text](/english/path/)` (content/services.ts,
 * content/guides.ts). Everything else is escaped, so a stray "<" in the copy can never become an element. Links are
 * written with the English path; the Arabic page gets the /ar/ one. Latin words inside Arabic text are isolated the
 * same way as every other label on the site (lib/bidi.ts).
 */
import { bidiUnits } from "./bidi";
import { localePath, type Locale } from "./i18n";

const esc = (t: string): string => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escaped text with its Latin runs isolated (Arabic) and its number ranges kept whole. */
const run = (text: string, locale: Locale): string =>
  bidiUnits(text, locale)
    .map((u) => {
      const t = esc(u.text);
      if (u.dir) return `<bdi dir="${u.dir}"${u.keep ? ' class="nowrap"' : ""}>${t}</bdi>`;
      return u.keep ? `<span class="nowrap">${t}</span>` : t;
    })
    .join("");

/** `[text](/path/)` with a site path only: another scheme, host or a relative path stays as plain text. */
const TOKEN = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/(?!\/)[^\s)"<>]*)\)/g;

export function inlineHtml(text: string, locale: Locale): string {
  let out = "";
  let at = 0;
  for (const m of text.matchAll(TOKEN)) {
    out += run(text.slice(at, m.index), locale);
    out += m[1] !== undefined ? `<strong>${inlineHtml(m[1], locale)}</strong>` : `<a href="${esc(localePath(m[3]!, locale))}">${run(m[2]!, locale)}</a>`;
    at = m.index + m[0].length;
  }
  return out + run(text.slice(at), locale);
}

/** The same text without its markup: for a label, a title or a message. */
export const inlineText = (text: string): string => text.replace(TOKEN, (_, bold: string | undefined, label: string | undefined) => bold ?? label ?? "");
