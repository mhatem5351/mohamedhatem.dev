/**
 * What each job added to the agent graph of the home page (content/profile.ts, `Role.graph`): the roles of the "Worked
 * at" logos, newest first as the logos stand.
 */
import type { Role, RoleGraph } from "@content/profile.ts";
import { messages, parseIso, type Locale } from "./i18n";
import { profile } from "./site";

export type GraphRole = Role & { graph: RoleGraph };
export const graphRoles = profile.experience.filter((r): r is GraphRole => r.graph !== undefined);

/** "2024–2026", or "2026 – Present" for the current job. */
export function graphYears(r: Role, locale: Locale): string {
  const from = parseIso(r.period.start).y;
  if (r.period.end === null) return `${from} – ${messages(locale).experience.present}`;
  const to = parseIso(r.period.end).y;
  return from === to ? String(from) : `${from}–${to}`;
}
