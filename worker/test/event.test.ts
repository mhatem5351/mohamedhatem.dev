/**
 * POST /api/event: closed lists, limits, and the real SQL of worker/migrations/ on SQLite (node:sqlite behind the few D1
 * methods the handler uses).
 */
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { report, totals } from "../scripts/leads.mjs";
import { EVENT_ISOLATE_DAILY, eventAllowance, readEvent } from "../src/event/handler";
import { EVENT_MAX_BODY, EVENT_NAMES, PLACEMENTS, SOURCES } from "../src/event/names";
import worker from "../src/index";
import { fakeLimiter, makeCtx, makeEnv, ORIGIN } from "./helpers";

const GOOD = { e: "whatsapp", at: "hero", p: "/services/ai-chatbots/", l: "ar", s: "google" };

function database(migrate = true) {
  const db = new DatabaseSync(":memory:");
  if (migrate) db.exec(readFileSync(`${import.meta.dirname}/../migrations/0001_daily.sql`, "utf8"));
  const d1 = { prepare: (sql: string) => ({ bind: (...values: string[]) => ({ run: async () => db.prepare(sql).run(...values) }) }) };
  return { d1: d1 as unknown as D1Database, rows: () => db.prepare("SELECT * FROM daily ORDER BY event, language").all() as Record<string, unknown>[] };
}

/** Sends a body the way sendBeacon does (a string: text/plain) and waits for the write. */
async function send(body: unknown, env = makeEnv(), headers: Record<string, string> = {}) {
  const ctx = makeCtx();
  const res = await worker.fetch(
    new Request(`${ORIGIN}/api/event`, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8", Origin: ORIGIN, "CF-Connecting-IP": "203.0.113.7", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    env,
    ctx,
  );
  await Promise.all(ctx.pending);
  return res.status;
}

beforeEach(() => eventAllowance.reset());
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("POST /api/event", () => {
  it("adds one to the day's total: one row per combination, nothing about the visitor", async () => {
    vi.useFakeTimers({ now: new Date("2026-12-23T23:30:00Z"), toFake: ["Date"] });
    const { d1, rows } = database();
    const env = makeEnv({ LEADS_DB: d1 });
    expect(await send(GOOD, env, { "User-Agent": "Secret/1.0", Referer: "https://mohamedhatem.dev/?q=private" })).toBe(204);
    expect(await send(GOOD, env)).toBe(204);
    expect(await send({ ...GOOD, l: "en" }, env)).toBe(204);
    const base = { day: "2026-12-23", event: "whatsapp", page: "/services/ai-chatbots/", placement: "hero", source: "google" };
    expect(rows()).toEqual([
      { ...base, language: "ar", count: 2 },
      { ...base, language: "en", count: 1 },
    ]);
    expect(JSON.stringify(rows())).not.toMatch(/203\.0\.113|Secret|private/);
  });

  it("refuses anything off the lists, and counts none of it", async () => {
    const { d1, rows } = database();
    const env = makeEnv({ LEADS_DB: d1 });
    for (const bad of [{ e: "purchase" }, { e: "toString" }, { at: "sidebar" }, { l: "fr" }, { s: "https://example.com/?email=a@b.c" }, { p: 5 }, { p: undefined }])
      expect(await send({ ...GOOD, ...bad }, env), JSON.stringify(bad)).toBe(400);
    for (const bad of ["", "{", "[]", "null", '"whatsapp"']) expect(await send(bad, env), bad).toBe(400);
    expect(rows()).toEqual([]);
  });

  it("an unknown page is counted as \"other\": what someone typed in the address bar is never stored", () => {
    expect(readEvent({ ...GOOD, p: "/" })!.p).toBe("/");
    for (const p of ["/someone@example.com/", "/ar/", "/services/ai-chatbots", "/services/ai-chatbots/?x=1"]) expect(readEvent({ ...GOOD, p })!.p, p).toBe("other");
    // An extra field is dropped, not stored.
    expect(readEvent({ ...GOOD, note: "call me" })).toEqual(GOOD);
  });

  it("refuses a foreign or missing Origin, a big body and other methods", async () => {
    const { d1, rows } = database();
    const env = makeEnv({ LEADS_DB: d1 });
    expect(await send(GOOD, env, { Origin: "https://evil.example" })).toBe(403);
    expect(await send(GOOD, env, { Origin: "null" })).toBe(403);
    const anonymous = await worker.fetch(new Request(`${ORIGIN}/api/event`, { method: "POST", body: JSON.stringify(GOOD) }), env, makeCtx());
    expect(anonymous.status).toBe(403);
    expect(await send({ ...GOOD, note: "x".repeat(EVENT_MAX_BODY) }, env)).toBe(413);
    const get = await worker.fetch(new Request(`${ORIGIN}/api/event`), env, makeCtx());
    expect([get.status, get.headers.get("Allow")]).toEqual([405, "POST, OPTIONS"]);
    expect(rows()).toEqual([]);
    // The longest real event fits several times over.
    const longest = (list: readonly string[]) => [...list].sort((a, b) => b.length - a.length)[0]!;
    expect(JSON.stringify({ e: longest(EVENT_NAMES), at: longest(PLACEMENTS), p: `/${"x".repeat(120)}/`, l: "en", s: longest(SOURCES) }).length).toBeLessThan(EVENT_MAX_BODY / 2);
  });

  it("answers 204 without a database, without its table, and over a limit", async () => {
    expect(await send(GOOD, makeEnv())).toBe(204);
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await send(GOOD, makeEnv({ LEADS_DB: database(false).d1 }))).toBe(204);
    expect(log).toHaveBeenCalledOnce();

    const perVisitor = fakeLimiter(1);
    const one = database();
    const limited = makeEnv({ LEADS_DB: one.d1, RL_EVENT: perVisitor as unknown as RateLimit });
    expect([await send(GOOD, limited), await send(GOOD, limited)]).toEqual([204, 204]);
    expect(one.rows()[0]!.count).toBe(1);
    expect(perVisitor.keys[0]).toBe("event:203.0.113.7");
    // Junk doesn't use up a visitor's allowance.
    await send({ ...GOOD, e: "nope" }, limited);
    expect(perVisitor.keys).toHaveLength(2);

    const all = database();
    expect(await send(GOOD, makeEnv({ LEADS_DB: all.d1, RL_EVENT_GLOBAL: fakeLimiter(0) as unknown as RateLimit }))).toBe(204);
    expect(all.rows()).toEqual([]);
  });

  it("one isolate stops after its daily allowance and starts again the next day", () => {
    const now = Date.parse("2026-12-23T10:00:00Z");
    for (let i = 0; i < EVENT_ISOLATE_DAILY; i++) expect(eventAllowance.take(now)).toBe(true);
    expect(eventAllowance.take(now)).toBe(false);
    expect(eventAllowance.take(now + 86_400_000)).toBe(true);
  });
});

describe("npm run leads", () => {
  const row = (event: string, count: number, page = "/", source = "direct") => ({ day: "2026-12-23", event, page, placement: "hero", language: "en", source, count });
  const rows = [row("whatsapp", 3, "/services/ai-chatbots/", "google"), row("form_sent", 1), row("email", 2), row("chat_open", 9, "/cv/")];

  it("keeps sent forms apart from clicks, and leaves the rest out of where contact came from", () => {
    const text = report(rows, { days: 30, remote: false });
    expect(text).toContain("Enquiries sent through the site: 1");
    expect(text).toContain("Clicks that may have become a message: 5");
    expect(text).toContain("Started or read, not contact yet: 9");
    const pages = text.slice(text.indexOf("by page"));
    expect(pages).toContain("/services/ai-chatbots/");
    expect(pages).not.toContain("/cv/");
    expect(totals(rows, "source")).toEqual([["direct", 12], ["google", 3]]);
    expect(report([], { days: 7, remote: true })).toContain("Nothing counted");
  });

  it("knows every event the site can send", () => {
    const text = report(EVENT_NAMES.map((e) => row(e, 1)), { days: 1, remote: false });
    expect(text).not.toContain("Other:");
  });
});
