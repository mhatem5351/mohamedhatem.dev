/**
 * POST /api/event: one action by a visitor who may get in touch (a WhatsApp click, a sent form, a finished brief…) → one
 * more in a daily total in D1 (LEADS_DB, table `daily`, worker/migrations/). site/src/scripts/track.ts sends it.
 *
 * Nothing personal is read or kept: no IP, no user agent, no referrer, no visitor or session id, no time of day, no text.
 * Every value comes from a closed list (names.ts) or is a page of this site; anything else is refused or becomes "other".
 *
 * Sent with navigator.sendBeacon as a string, so the body arrives as text/plain, and nobody reads the answer: 204 once
 * the event is valid, also when it is dropped (over a limit, or no database), because the site must work the same then.
 *
 * Budget: D1 on Workers Free writes 100,000 rows a day for the whole account. One event is one row; at most 12 a minute
 * per visitor (RL_EVENT) and 20 a minute per Cloudflare location (RL_EVENT_GLOBAL), and one isolate stops after
 * EVENT_ISOLATE_DAILY (2,000) a UTC day.
 */
import type { Env } from "../env";
import { SITE_PATHS } from "../generated/content";
import { allowedOrigin, clientKey, parseJsonBytes, readCapped, SECURITY_HEADERS } from "../http";
import { checkLimits, dailyAllowance } from "../ratelimit";
import { EVENT_MAX_BODY, EVENT_NAMES, PLACEMENTS, SOURCES, type EventBody } from "./names";

/** Rows one isolate may write per UTC day (a soft cap under the per-location limit). */
export const EVENT_ISOLATE_DAILY = 2_000;
export const eventAllowance = dailyAllowance(EVENT_ISOLATE_DAILY);

const ENGLISH_PAGES = new Set((SITE_PATHS ?? []).filter((p) => !p.startsWith("/ar/")));

const oneOf = <T extends string>(list: readonly T[], v: unknown): v is T => (list as readonly unknown[]).includes(v);

/** The event, or null when any field is missing or not on its list. An unknown page is "other" (a 404 page, a typo). */
export function readEvent(data: unknown): EventBody | null {
  if (!data || typeof data !== "object") return null;
  const { e, at, p, l, s } = data as Record<string, unknown>;
  if (!oneOf(EVENT_NAMES, e) || !oneOf(PLACEMENTS, at) || !oneOf(SOURCES, s) || (l !== "en" && l !== "ar") || typeof p !== "string") return null;
  return { e, at, p: ENGLISH_PAGES.has(p) ? p : "other", l, s };
}

const COUNT = `INSERT INTO daily (day, event, page, placement, language, source, count) VALUES (?1, ?2, ?3, ?4, ?5, ?6, 1)
ON CONFLICT (day, event, page, placement, language, source) DO UPDATE SET count = count + 1`;

const done = (status = 204) => new Response(null, { status, headers: SECURITY_HEADERS });

export async function handleEvent(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  // Browsers send Origin on every POST, beacons included: without this site's, it is another site or a script.
  if (allowedOrigin(req, env) === null) return done(403);
  const body = await readCapped(req, EVENT_MAX_BODY);
  if (!body.ok) return done(body.code === "too_large" ? 413 : 400);
  const event = readEvent(parseJsonBytes(body.bytes));
  if (!event) return done(400);

  const db = env.LEADS_DB;
  if (!db) return done();
  const limited = await checkLimits([
    { binding: env.RL_EVENT, key: `event:${clientKey(req)}`, retryAfter: 60 },
    { binding: env.RL_EVENT_GLOBAL, key: "event:all", retryAfter: 60 },
  ]);
  if (!limited.ok || !eventAllowance.take()) return done();

  const day = new Date().toISOString().slice(0, 10);
  ctx.waitUntil(
    db
      .prepare(COUNT)
      .bind(day, event.e, event.p, event.at, event.l, event.s)
      .run()
      // No table yet, or the account's daily writes are used up: the count is lost, the visitor notices nothing.
      .catch((err: unknown) => console.error("event not counted:", err instanceof Error ? err.message.slice(0, 120) : "unknown")),
  );
  return done();
}
