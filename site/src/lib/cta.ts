/**
 * The two ways to start a project, with the same words and the same order everywhere: a WhatsApp message (the filled
 * button) and the project brief beside it. Swap the lead action for the whole site here.
 */
import type { NeedId } from "@content/services.ts";
import { localePath, messages, type Locale } from "./i18n";
import { PATHS, whatsappHref } from "./site";

export type CtaId = "whatsapp" | "describe";
export const PRIMARY_CTA: CtaId = "whatsapp";

export interface Cta {
  id: CtaId;
  href: string;
  label: string;
  icon: string;
  /** data-track value: opening the brief is counted by the brief itself, when it is started. */
  track?: "whatsapp";
}

/** Both actions, lead first. `about` names the page or project in the message; `need` answers the brief's first question. */
export function ctas(locale: Locale, opts: { about?: string; need?: NeedId } = {}): readonly [Cta, Cta] {
  const m = messages(locale);
  const whatsapp: Cta = { id: "whatsapp", href: whatsappHref(locale, opts.about), label: m.cta.whatsapp, icon: "whatsapp", track: "whatsapp" };
  const describe: Cta = { id: "describe", href: localePath("/start/", locale) + (opts.need ? PATHS.start(opts.need).slice("/start/".length) : ""), label: m.cta.describe, icon: "file-text" };
  return PRIMARY_CTA === "whatsapp" ? [whatsapp, describe] : [describe, whatsapp];
}
