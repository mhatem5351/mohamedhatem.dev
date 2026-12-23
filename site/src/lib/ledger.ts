/**
 * "Delivery, with receipts" (/work/ and the web-products service): the seven stages of a project down, finished projects
 * across, a sourced sentence in each cell. A stage a project has no public evidence for stays empty, and is shown empty:
 * that is what makes the other cells believable. Data: `delivery` of each case study in content/profile.ts.
 */
import type { CaseStudy, Fact } from "@content/profile.ts";
import { STAGES, type StageId } from "@content/services.ts";

/** Few enough to compare side by side on a desktop, one at a time on a phone. */
export const LEDGER_PROJECTS = 3;

export interface LedgerRow {
  stage: StageId;
  /** One entry per project, in the projects' order. */
  cells: readonly (Fact | undefined)[];
}
export interface Ledger {
  projects: readonly CaseStudy[];
  rows: readonly LedgerRow[];
}

/** The ledger of the case studies with the most stages on record (ties keep the display order), or undefined under two. */
export function ledgerOf(all: readonly CaseStudy[]): Ledger | undefined {
  const count = (c: CaseStudy) => STAGES.filter((s) => c.delivery?.[s]).length;
  const chosen = all
    .filter((c) => count(c) > 0)
    .sort((a, b) => count(b) - count(a) || a.order - b.order)
    .slice(0, LEDGER_PROJECTS)
    .sort((a, b) => a.order - b.order);
  if (chosen.length < 2) return undefined;
  return { projects: chosen, rows: STAGES.map((stage) => ({ stage, cells: chosen.map((c) => c.delivery?.[stage]) })) };
}
