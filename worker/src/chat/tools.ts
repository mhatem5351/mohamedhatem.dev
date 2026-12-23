import { sanitizeText } from "./parse";
import { BRIEF_FIELDS, BRIEF_FIELD_MAX, SECTION_IDS, type ChatBrief, type SectionId, type ToolEvent } from "./protocol";

/**
 * UI tools: the model asks for them in its closing `<ui>{…}</ui>` directive (directive.ts), the Worker validates
 * the arguments here and forwards them to the widget as `event: tool`, and the widget renders them (contact card,
 * jump link, follow-up chips). Nothing runs server-side and nothing flows back to the model, so a hostile or
 * malformed request can at worst render a harmless card. Contact details always come from the widget's config,
 * never from the model.
 */
const REASONS = ["hiring", "project", "general"] as const;

/** One line of plain text: no markdown, links or HTML-ish brackets. */
const plainLine = (s: string) => sanitizeText(s).replace(/\s+/g, " ").replace(/[*_`#<>[\]]/g, "").trim();

const LINK = /https?:|www\.|\b[a-z0-9-]+\.(?:com|net|org|io|dev|co|me|app|ai|shop|store|site|online|info|biz|link|ly|gl|gg|sa|ae|eg|qa|kw|bh|om|jo|uk)\b/i;
const EMAIL = /@\s*\S+|\S+\s*(?:\(at\)|\[at\])\s*\S+/i;
const ISO_DATE = /\b20\d\d-\d\d-\d\d\b/g;
/** Eight digits or more with the usual separators (Western or Eastern Arabic digits): a phone number. */
const PHONE = /[\d\u0660-\u0669\u06F0-\u06F9](?:[\s().\-–\/]*[\d\u0660-\u0669\u06F0-\u06F9]){7,}/;

/**
 * The project summary's fields worth showing, or undefined. A field with a link, an email address or a phone number is
 * dropped whole: the model has no reason to write one, and the summary goes into a message the visitor sends.
 */
export function validateBrief(value: unknown): ChatBrief | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const brief: ChatBrief = {};
  for (const field of BRIEF_FIELDS) {
    const raw = (value as Record<string, unknown>)[field];
    if (typeof raw !== "string") continue;
    const text = plainLine(raw);
    if (text.length < 2 || LINK.test(raw) || EMAIL.test(raw) || PHONE.test(text.replace(ISO_DATE, ""))) continue;
    // Long text ends at a word, with an ellipsis, inside the limit.
    brief[field] = text.length <= BRIEF_FIELD_MAX ? text : `${text.slice(0, BRIEF_FIELD_MAX - 1).replace(/\s+\S*$/, "")}…`;
  }
  return Object.keys(brief).length ? brief : undefined;
}

/** A validated, normalised tool event, or null for unknown tools / unusable arguments. */
export function validateToolCall(name: unknown, args: unknown): ToolEvent | null {
  const a = args && typeof args === "object" && !Array.isArray(args) ? (args as Record<string, unknown>) : {};
  switch (name) {
    case "show_contact_card": {
      const reason = REASONS.includes(a.reason as (typeof REASONS)[number]) ? (a.reason as (typeof REASONS)[number]) : "general";
      const brief = reason === "project" ? validateBrief(a.brief) : undefined;
      return { name, args: brief ? { reason, brief } : { reason } };
    }
    case "open_section": {
      const id = typeof a.id === "string" ? a.id.trim().toLowerCase().replace(/^#/, "") : "";
      return (SECTION_IDS as readonly string[]).includes(id) ? { name, args: { id: id as SectionId } } : null;
    }
    case "suggest_followups": {
      if (!Array.isArray(a.questions)) return null;
      const seen = new Set<string>();
      const questions: string[] = [];
      for (const q of a.questions) {
        if (typeof q !== "string") continue;
        const text = plainLine(q);
        if (text.length < 3 || text.length > 120 || seen.has(text.toLowerCase())) continue;
        seen.add(text.toLowerCase());
        questions.push(text);
        if (questions.length === 3) break;
      }
      return questions.length ? { name, args: { questions } } : null;
    }
    default:
      return null;
  }
}
