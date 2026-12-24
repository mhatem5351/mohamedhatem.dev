/**
 * The project brief (/start/): five taps become a message a client can send as it is. Pure functions, no DOM: the page's
 * script (scripts/brief.ts) calls them, and nothing here stores or sends anything.
 *
 * One short sentence per answer, so any combination reads right in both languages; an unanswered question simply leaves
 * its sentence out.
 */
import type { BriefLanguageId, ChannelId, DataSourceId, TimingId } from "@content/brief.ts";
import { extra } from "@content/i18n/extra.ts";
import type { NeedId } from "@content/services.ts";
import type { Locale } from "./i18n";

export interface BriefAnswers {
  need?: NeedId;
  channel?: ChannelId;
  source?: DataSourceId;
  language?: BriefLanguageId;
  timing?: TimingId;
  /** "One question it must never get wrong", in the visitor's words. */
  critical?: string;
}

const NEED: Record<NeedId, keyof typeof extra> = { chatbot: "briefNeedChatbot", data: "briefNeedData", agent: "briefNeedAgent", private: "briefNeedPrivate", search: "briefNeedSearch", ml: "briefNeedMl", quality: "briefNeedQuality", advice: "briefNeedAdvice", web: "briefNeedWeb", unsure: "briefNeedUnsure" };
const LANGUAGE: Record<BriefLanguageId, keyof typeof extra> = { ar: "briefLangAr", en: "briefLangEn", both: "briefLangBoth", other: "briefLangOther" };
const CHANNEL: Record<ChannelId, keyof typeof extra> = { website: "briefChannelWebsite", whatsapp: "briefChannelWhatsapp", staff: "briefChannelStaff", mobile: "briefChannelMobile", undecided: "briefChannelUndecided" };
const SOURCE: Record<DataSourceId, keyof typeof extra> = { documents: "briefSourceDocuments", database: "briefSourceDatabase", catalogue: "briefSourceCatalogue", none: "briefSourceNone" };
const TIMING: Record<TimingId, keyof typeof extra> = { soon: "briefTimingSoon", months: "briefTimingMonths", exploring: "briefTimingExploring" };

export const NEEDS = Object.keys(NEED) as readonly NeedId[];
/** Longest "never get wrong" question taken into the message (also the field's maxlength). */
export const CRITICAL_MAX = 160;
/** Longest link a message is put in: some phones and mail apps cut or refuse longer ones. */
export const LINK_MAX = 1990;

export function briefMessage(answers: BriefAnswers, locale: Locale): string {
  const t = (key: keyof typeof extra) => extra[key][locale];
  const critical = answers.critical?.replace(/\s+/g, " ").trim().slice(0, CRITICAL_MAX);
  const first = `${t("briefHello")}${t(NEED[answers.need ?? "unsure"])}${answers.language ? t(LANGUAGE[answers.language]) : ""}.`;
  return [
    first,
    answers.channel && t(CHANNEL[answers.channel]),
    answers.source && t(SOURCE[answers.source]),
    answers.timing && t(TIMING[answers.timing]),
    critical && `${t("briefCritical")} ${critical}${/[.?!؟…]$/.test(critical) ? "" : "."}`,
    t("briefFrom"),
  ]
    .filter(Boolean)
    .join(" ");
}

/** The need a link chose ("/start/?need=data"), or undefined for anything else. */
export function needFromUrl(url: string): NeedId | undefined {
  let need: string | null = null;
  try {
    need = new URL(url, "https://mohamedhatem.dev").searchParams.get("need");
  } catch {
    /* not a URL */
  }
  return NEEDS.find((n) => n === need);
}

/**
 * `prefix` + the message, encoded, never longer than LINK_MAX. An Arabic letter takes six characters in a link, so a
 * long edited message may not fit: it is then cut at a word and `cut` says so (the page offers to copy the whole text).
 */
export function messageLink(prefix: string, message: string, max = LINK_MAX): { href: string; cut: boolean } {
  // A lone surrogate (half of a cut emoji) would make encodeURIComponent throw.
  const enc = (s: string) => encodeURIComponent(s.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, ""));
  if (prefix.length + enc(message).length <= max) return { href: prefix + enc(message), cut: false };
  let words = message.split(/(?<=\s)/);
  if (words.length === 1) words = [...message];
  let lo = 0;
  let hi = words.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (prefix.length + enc(`${words.slice(0, mid).join("").trimEnd()}…`).length <= max) lo = mid;
    else hi = mid - 1;
  }
  return { href: prefix + enc(`${words.slice(0, lo).join("").trimEnd()}…`), cut: true };
}
