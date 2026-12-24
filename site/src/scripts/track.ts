/**
 * Counts what visitors do to get in touch (WhatsApp, email, the form, the brief, the chat) and how far the career video
 * was watched (scripts/film.ts): one small anonymous request per action to POST /api/event (worker/src/event/handler.ts).
 * Nothing about scrolling or reading. No IP, no visitor id, no text:
 * the action, where on the page it was, the page, its language and the kind of site the visit came from.
 *
 *   <a data-track="whatsapp" data-at="hero" …>   counted by the one click listener below
 *   track("form_sent", "contact")                 from other scripts
 *
 * It never throws and never delays a link (navigator.sendBeacon). A contact link without data-track still counts, with
 * the placement "other" ("chat" inside the assistant's panel), so a new link can't be forgotten.
 */
import type { EventBody, EventName, Placement, SourceName } from "../../../worker/src/event/names.ts";

export type { EventName, Placement, SourceName };

const ENDPOINT = "/api/event";
const SOURCE_KEY = "mh-src";

/** Referrer hosts and utm_source values → a source. The order matters: gemini.google.com is Gemini, not Google. */
const SOURCE_RULES: readonly (readonly [RegExp, SourceName])[] = [
  [/chatgpt|openai/, "chatgpt"],
  [/perplexity/, "perplexity"],
  [/gemini|bard\.google/, "gemini"],
  [/copilot/, "copilot"],
  [/linkedin|lnkd\.in/, "linkedin"],
  [/github/, "github"],
  [/(^|\.)bing\.|^bing$/, "bing"],
  [/(^|\.)google\.|^google$|googlequicksearchbox/, "google"],
];

/** The kind of site a visit came from: utm_source first, then the referrer's host. */
export function sourceOf(referrer: string, search: string, ownHost: string): SourceName {
  const match = (value: string): SourceName => SOURCE_RULES.find(([re]) => re.test(value))?.[1] ?? "other";
  const utm = new URLSearchParams(search).get("utm_source");
  if (utm) return match(utm.toLowerCase());
  let host = "";
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    /* no referrer */
  }
  return !host || host === ownHost ? "direct" : match(host);
}

/** This visit's source: read on the first page, then kept for the tab (its later pages have this site as referrer). */
function visitSource(): SourceName {
  const now = sourceOf(document.referrer, location.search, location.hostname);
  try {
    const kept = sessionStorage.getItem(SOURCE_KEY) as SourceName | null;
    if (kept && now === "direct") return kept;
    sessionStorage.setItem(SOURCE_KEY, now);
  } catch {
    /* storage blocked: this page's own source */
  }
  return now;
}

let last = "";
let lastAt = 0;

/** Counts one action. Safe to call anywhere: it never throws and never waits. */
export function track(event: EventName, at: Placement = "other"): void {
  try {
    // A double click is one action.
    const key = `${event} ${at}`;
    const now = Date.now();
    if (key === last && now - lastAt < 1000) return;
    last = key;
    lastAt = now;
    const body: EventBody = {
      e: event,
      at,
      p: location.pathname.replace(/^\/ar(?=\/)/, ""),
      l: document.documentElement.lang === "ar" ? "ar" : "en",
      s: visitSource(),
    };
    navigator.sendBeacon(ENDPOINT, JSON.stringify(body));
  } catch {
    /* counting must never get in the visitor's way */
  }
}

/** The action a link stands for when nobody labelled it. */
export function eventOfHref(href: string): EventName | undefined {
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "whatsapp";
  if (href.startsWith("mailto:")) return "email";
  if (/^https:\/\/([a-z]+\.)?linkedin\.com\/in\//.test(href)) return "linkedin";
  if (/\/cv\/[^/]+\.pdf([?#]|$)/.test(href)) return "cv_pdf";
  if (/\.vcf([?#]|$)/.test(href)) return "vcard";
  return undefined;
}

/** What a click counts as: the nearest [data-track], else a contact link's own meaning. */
export function actionOf(path: readonly EventTarget[]): { event: EventName; at: Placement } | undefined {
  const elements = path.filter((n): n is Element => n instanceof Element);
  const labelled = elements.find((el) => el.hasAttribute("data-track"));
  if (labelled) return { event: labelled.getAttribute("data-track") as EventName, at: (labelled.getAttribute("data-at") ?? "other") as Placement };
  const href = elements.find((el) => el.matches("a[href]"))?.getAttribute("href");
  const event = href ? eventOfHref(href) : undefined;
  if (!event) return undefined;
  return { event, at: elements.some((el) => el.shadowRoot) ? "chat" : "other" };
}

/** Starts the click listener (components/Head.astro, once per page) and remembers where the visit came from. */
export function startTracking(): void {
  visitSource();
  // composedPath: the assistant's panel is in a shadow root, where event.target is only its host.
  addEventListener(
    "click",
    (e) => {
      const action = actionOf(e.composedPath());
      if (action) track(action.event, action.at);
    },
    { capture: true, passive: true },
  );
}
