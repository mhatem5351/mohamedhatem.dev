/**
 * What POST /api/event may count: closed lists, shared by the Worker (event/handler.ts) and the page script
 * (site/src/scripts/track.ts, types only). Anything else is refused, so nothing a visitor types can reach the table.
 */

/** Actions. WhatsApp and email clicks are intent, not enquiries: the results script reports them that way. */
export const EVENT_NAMES = [
  "whatsapp",
  "email",
  "email_copy",
  "linkedin",
  "cv_pdf",
  "vcard",
  "form_start",
  "form_sent",
  "form_failed",
  "chat_open",
  "chat_first",
  "brief_start",
  "brief_done",
  "brief_send",
  "demo_use",
  // The career video, each at most once a page view: it began to run (often by itself, without sound), its sound was
  // turned on, it reached the end.
  "video_play",
  "video_sound",
  "video_end",
] as const;
export type EventName = (typeof EVENT_NAMES)[number];

/** Where on the page the action was. */
export const PLACEMENTS = ["header", "menu", "hero", "dock", "card", "service", "guide", "case", "brief", "contact", "footer", "chat", "cv", "about", "story", "other"] as const;
export type Placement = (typeof PLACEMENTS)[number];

/** Where the visit came from, worked out in the page (never the referrer itself). */
export const SOURCES = ["google", "bing", "chatgpt", "perplexity", "gemini", "copilot", "linkedin", "github", "other", "direct"] as const;
export type SourceName = (typeof SOURCES)[number];

/** The request body: at most EVENT_MAX_BODY bytes. */
export interface EventBody {
  /** Action. */
  e: EventName;
  /** Placement. */
  at: Placement;
  /** English path of the page ("/services/ai-chatbots/"). */
  p: string;
  /** Page language. */
  l: "en" | "ar";
  /** Source. */
  s: SourceName;
}
export const EVENT_MAX_BODY = 512;
