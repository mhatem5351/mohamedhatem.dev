/**
 * Words the design needed that ./en.ts and ./ar.ts don't have yet: `{ en, ar }` pairs, edited together. The copy rules
 * of content/README.md apply here too.
 */
import type { L10n } from "../profile.ts";

export const extra = {} as const satisfies Readonly<Record<string, L10n>>;
