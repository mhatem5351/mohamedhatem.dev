/**
 * Link guard: the answer may only link to URLs that appear in the knowledge base or the instructions, and on the site
 * itself only to real pages (the paths written in the sources plus the site's page list, `SITE_PATHS`, generated
 * from content/profile.ts). Runs on the streamed text; a markdown link or bare URL is held back until it is complete,
 * then
 *   allowed      → passed through unchanged;
 *   not allowed  → `[text](bad-url)` becomes `text`, a bare bad URL is dropped.
 * Catches the model "remembering" a URL slightly wrong (measured: `https://wa.co/201142070946` instead of wa.me),
 * guessing a page of the site (a case-study slug that may not exist, audit R6-10), adding a query or a deeper path to
 * a written link (a pre-filled WhatsApp message `?text=…`, which the instructions forbid, or a guessed globant.com
 * page; audit R7-12) or repeating a link a visitor tried to plant.
 */
const URL_IN_TEXT = /\b(?:https?:\/\/[^\s<>()[\]"'`]+|mailto:[^\s<>()[\]"'`]+)/gi;
const TRAILING_PUNCT = /[.,;:!?]+$/;

export type LinkCheck = (url: string) => boolean;

/** The site's own pages that are always linkable (home, CV), in both languages. */
export const BASE_SITE_PATHS = ["/", "/ar/", "/cv/", "/ar/cv/"];

/**
 * The one third-party origin where a link may go deeper than a written URL: a file or folder of one of his own
 * repositories (`…/staged-llm-evaluator/blob/main/README.md`), and only inside his account (R7-12).
 */
const GITHUB = "https://github.com";
const GITHUB_OWNER = "/mhatem5351/";

/**
 * Repositories of his that are private: the code of logic-controls.com belongs to a client's site. The model could guess
 * the address from the case study's own (the same name), and it would open a 404.
 */
const PRIVATE_REPOS = ["/mhatem5351/logic-controls-website"];

/**
 * Builds the allow-list from texts that contain the trusted URLs (knowledge base, system prompt).
 *   Other origins (R7-12): exactly the written URLs. The path is compared in full (trailing slash aside), and a query
 *     or fragment only when that exact "?query#fragment" is written with that path: neither
 *     `https://www.globant.com/careers` (only the home page is written) nor `https://wa.me/…?text=…` passes. On GitHub
 *     a sub-path of a written path is allowed too, inside {@link GITHUB_OWNER} only and without a query or fragment;
 *     never one of the {@link PRIVATE_REPOS}.
 *   The site (`siteOrigins`): exactly the pages written in the sources, the {@link BASE_SITE_PATHS} and `sitePaths`
 *     (with any #anchor or query), never a guessed path.
 *   mailto: the written addresses, never with a query (`?subject=`, `?body=`, `?cc=` pre-fill a message or add
 *     recipients; R7-12). tel: the numbers written as wa.me links.
 */
export function buildLinkCheck(
  sources: string[],
  siteOrigins: string[] = ["https://mohamedhatem.dev", "https://www.mohamedhatem.dev"],
  sitePaths: readonly string[] = [],
): LinkCheck {
  const written = new Map<string, Map<string, Set<string>>>(); // origin → path → the "?query#fragment" written with it
  const mails = new Set<string>();
  const phones = new Set<string>();
  const pages = new Set<string>([...BASE_SITE_PATHS, ...sitePaths].map(pagePath));
  const add = (u: URL) => {
    if (siteOrigins.includes(u.origin)) {
      pages.add(pagePath(u.pathname));
      return;
    }
    const paths = written.get(u.origin) ?? written.set(u.origin, new Map()).get(u.origin)!;
    const path = trimSlash(u.pathname);
    // The bare path is always allowed (""); a written query and fragment only together, exactly as written.
    const suffixes = paths.get(path) ?? paths.set(path, new Set([""])).get(path)!;
    suffixes.add(u.search + u.hash);
  };
  for (const text of sources) {
    for (const m of text.matchAll(URL_IN_TEXT)) {
      const raw = m[0].replace(TRAILING_PUNCT, "");
      if (/^mailto:/i.test(raw)) {
        mails.add(raw.slice(7).split("?")[0]!.toLowerCase());
        continue;
      }
      try {
        const u = new URL(raw);
        add(u);
        if (u.hostname === "wa.me") phones.add(u.pathname.replace(/\D/g, ""));
      } catch {
        /* not a URL */
      }
    }
  }
  const site = siteOrigins[0] ?? "https://mohamedhatem.dev";
  return (url: string) => {
    const link = url.trim();
    // Browsers treat "\" like "/" and drop tabs and newlines, so "/\evil.example" or "/<TAB>/evil.example" would open
    // another site: any backslash, whitespace or control character inside a link refuses it outright.
    if (!link || /[\\\s\u0000-\u001F\u007F-\u009F\u2028\u2029]/.test(link)) return false;
    if (/^#[\w-]*$/.test(link)) return true; // in-page anchor
    if (/^mailto:/i.test(link)) return !link.includes("?") && mails.has(link.slice(7).toLowerCase());
    if (/^tel:/i.test(link)) return phones.has(link.replace(/\D/g, ""));
    let u: URL;
    try {
      // Relative links ("/cv/", "cv/") resolve against the site, exactly as the widget resolves them.
      u = new URL(link, `${site}/`);
    } catch {
      return false;
    }
    if (!/^[a-z][a-z0-9+.-]*:/i.test(link)) return siteOrigins.includes(u.origin) && pages.has(pagePath(u.pathname));
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    if (siteOrigins.includes(u.origin)) return pages.has(pagePath(u.pathname));
    // Third parties: exactly as written (R7-12). No written URL carries a user name or password.
    const paths = written.get(u.origin);
    if (!paths || u.username || u.password) return false;
    // The URL parser has already resolved "..", "%2e%2e" and the like: `path` is where the link really goes.
    const path = trimSlash(u.pathname);
    if (u.origin === GITHUB && PRIVATE_REPOS.some((r) => `${path.toLowerCase()}/`.startsWith(`${r}/`))) return false;
    if (paths.get(path)?.has(u.search + u.hash)) return true;
    // GitHub: a file or folder of one of his repositories. An encoded "/", "\" or "." left in the path is refused,
    // whatever GitHub would make of it.
    if (u.origin !== GITHUB || u.search || u.hash || !path.startsWith(GITHUB_OWNER) || /%(?:2f|5c|2e)/i.test(path)) return false;
    for (const p of paths.keys()) if (path.startsWith(`${p}/`)) return true;
    return false;
  };
}

/** A path without its trailing slashes ("/" is ""), so "https://www.globant.com" and ".../" are the same link. */
function trimSlash(path: string): string {
  return path.replace(/\/+$/, "");
}

/** A site path compared without its trailing slash and case ("/cv" and "/CV/" are the page "/cv/"). */
function pagePath(path: string): string {
  return path.replace(/\/+$/, "").toLowerCase() || "/";
}

/** Longest a markdown link may take to complete before "[" is treated as plain text. */
const MAX_LINK = 400;

export class LinkFilter {
  private buf = "";

  constructor(private readonly allowed: LinkCheck) {}

  /** Adds text; returns the part that is safe to pass on now. */
  push(text: string): string {
    this.buf += text;
    return this.drain(false);
  }

  /** End of the answer: resolves whatever is still held. */
  flush(): string {
    return this.drain(true);
  }

  private drain(final: boolean): string {
    let out = "";
    for (;;) {
      const b = this.buf;
      const bracket = b.indexOf("[");
      URL_IN_TEXT.lastIndex = 0;
      const bare = URL_IN_TEXT.exec(b);
      const bareAt = bare ? bare.index : -1;
      // A bare URL might still be starting at the very end ("htt", "mail"): hold that tail back.
      const partialAt = final ? -1 : partialSchemeAt(b);
      const starts = [bracket, bareAt, partialAt].filter((i) => i >= 0);
      if (!starts.length) {
        out += b;
        this.buf = "";
        return out;
      }
      const at = Math.min(...starts);
      out += b.slice(0, at);
      this.buf = b.slice(at);

      if (at === bracket) {
        // Anything up to ")" counts as the target, whitespace included: the widget's renderer would still make a
        // link of "[x](/<TAB>/host)", so it must be judged here, not passed on as plain text.
        const link = /^\[([^\]\n]*)\]\(([^)\n]*)\)/.exec(this.buf);
        if (link) {
          const target = /^\s*(\S+)(?:\s+"[^"\n]*")?\s*$/.exec(link[2]!)?.[1];
          out += target && this.allowed(target) ? link[0] : link[1];
          this.buf = this.buf.slice(link[0].length);
          continue;
        }
        // Not (yet) a link: incomplete at the end of the stream so far → wait; otherwise "[" is just text.
        const couldGrow = !final && this.buf.length < MAX_LINK && /^\[[^\]\n]*(\](\([^)\n]*)?)?$/.test(this.buf);
        if (couldGrow) return out;
        // The answer ended inside a link ("[text](https://…" cut off): keep the text, drop the half URL.
        const cut = final ? /^\[([^\]\n]*)\]\([^)]*$/.exec(this.buf) : null;
        if (cut) {
          out += cut[1];
          this.buf = "";
          continue;
        }
        out += "[";
        this.buf = this.buf.slice(1);
        continue;
      }

      if (at === bareAt && bare) {
        // The bare URL now starts at 0; if it reaches the end of what we have, it may continue in the next chunk.
        if (!final && bare[0].length >= this.buf.length) return out;
        const url = bare[0].replace(TRAILING_PUNCT, "");
        out += this.allowed(url) ? url : "";
        this.buf = this.buf.slice(url.length);
        continue;
      }

      // Partial scheme at the end: wait for more text.
      return out;
    }
  }
}

/** Index where a URL scheme ("http", "https://", "mailt"…) may be starting at the end of the text, else -1. */
function partialSchemeAt(text: string): number {
  const m = /(?:^|[^\w])((?:h(?:t(?:t(?:p(?:s?(?::\/{0,2})?)?)?)?)?|m(?:a(?:i(?:l(?:t(?:o:?)?)?)?)?)?))$/i.exec(text);
  if (!m || !m[1]) return -1;
  return text.length - m[1].length;
}

/* ------------------------------------------------------------------ phone numbers */

const DISPLAY_PHONE = /\+\d[\d ]{6,}\d/g;

/**
 * digits → how the knowledge base writes the number ("201142070946" → "+20 114 207 0946"), for every number that is
 * also a wa.me link in the sources; the Egyptian local form (0 + national number) maps to the same display.
 */
export function buildPhoneFormats(sources: string[]): Map<string, string> {
  const formats = new Map<string, string>();
  const known = new Set<string>();
  for (const text of sources) for (const m of text.matchAll(/https:\/\/wa\.me\/(\d{8,15})/g)) known.add(m[1]!);
  for (const text of sources)
    for (const m of text.matchAll(DISPLAY_PHONE)) {
      const digits = m[0].replace(/\D/g, "");
      if (!known.has(digits)) continue;
      formats.set(digits, m[0]);
      if (digits.startsWith("20")) formats.set(`0${digits.slice(2)}`, m[0]);
    }
  return formats;
}

/** A run that may be a phone number: optional +, then 8+ digits/spaces/dashes/brackets, optional trailing + (RTL slip). */
const PHONE_RUN = /(?<![\p{L}\p{N}_/=.%@#-])\+?[0-9٠-٩][0-9٠-٩  ()-]{6,}[0-9٠-٩]\+?(?![\p{L}\p{N}_/])/gu;
const PHONE_TAIL = /\+?[0-9٠-٩][0-9٠-٩  ()-]*\+?$|\+$/u;

/**
 * Rewrites the site owner's phone number to its canonical display wherever the model wrote it differently (measured
 * in an Arabic answer: "201142070946+", the plus last in logical order, which renders and copies as a wrong number).
 * URLs and link targets are left alone (the run must not follow "/", "=", "." and the like). Streaming-safe: a
 * trailing run of digits is held back until the next chunk shows where it ends.
 */
export class PhoneFilter {
  private buf = "";
  /** The last character already passed on: context for the run's look-behind (a held run may follow "wa.me/"). */
  private last = "";

  constructor(private readonly formats: Map<string, string>) {}

  push(text: string): string {
    this.buf += text;
    if (!this.formats.size) return this.take(this.buf.length);
    const tail = PHONE_TAIL.exec(this.buf);
    return this.take(tail ? tail.index : this.buf.length);
  }

  flush(): string {
    return this.take(this.buf.length);
  }

  private take(end: number): string {
    const ready = this.buf.slice(0, end);
    this.buf = this.buf.slice(end);
    if (!ready || !this.formats.size) return ready;
    // The context character is never part of a run (a held run starts after a non-run character), so it survives
    // the replacement unchanged and is cut off again.
    const out = (this.last + ready)
      .replace(PHONE_RUN, (run) => {
        const digits = run.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/\D/g, "");
        return this.formats.get(digits) ?? run;
      })
      .slice(this.last.length);
    this.last = ready.slice(-1);
    return out;
  }
}
