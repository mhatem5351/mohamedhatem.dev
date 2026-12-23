/**
 * This site's Cloudflare Web Analytics token. It is public by design (it is in every page), so it is a constant, like
 * TURNSTILE_SITE_KEY (./site.ts), and never read from the environment: a build once went live with another site's value,
 * so this site's visits were counted on that site's dashboard.
 *
 * Only MH_DISABLE_ANALYTICS=1 turns the tag off (local tests). A CF_WEB_ANALYTICS_TOKEN in the shell or in ../.env that
 * isn't this one stops the build: it means the build runs with another site's credentials loaded.
 *
 * Pure on purpose: ./env.ts, scripts/check-dist.mjs and scripts/verify-live.mjs share it. No message contains a token.
 */
export const ANALYTICS_TOKEN = "1fbd15ba54bc4747be2f58a3a57b8380";

type Env = Readonly<Record<string, string | undefined>>;

/** The value of `key` in the text of a .env file (no other key is looked at). */
export function dotEnvValue(text: string, key: string): string | undefined {
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (m && m[1] === key) return m[2]!.trim().replace(/^["']|["']$/g, "").trim() || undefined;
  }
  return undefined;
}

/** What is wrong with the environment's analytics token, or undefined when it is this site's (or not set). */
export function analyticsProblem(env: Env, dotEnv = ""): string | undefined {
  const found: [string, string | undefined][] = [
    ["the shell", env.CF_WEB_ANALYTICS_TOKEN?.trim() || undefined],
    ["../.env", dotEnvValue(dotEnv, "CF_WEB_ANALYTICS_TOKEN")],
  ];
  const foreign = found.filter(([, value]) => value !== undefined && value !== ANALYTICS_TOKEN).map(([where]) => where);
  if (!foreign.length) return undefined;
  return `CF_WEB_ANALYTICS_TOKEN in ${foreign.join(" and ")} is not mohamedhatem.dev's (site/src/lib/analytics.ts). Another site's credentials are loaded: open a clean shell and use only this repo's own .env.`;
}

/** The token every page of this build carries, or undefined with MH_DISABLE_ANALYTICS=1. Throws on a foreign token. */
export function analyticsTokenFor(env: Env, dotEnv = ""): string | undefined {
  const problem = analyticsProblem(env, dotEnv);
  if (problem) throw new Error(problem);
  return env.MH_DISABLE_ANALYTICS === "1" ? undefined : ANALYTICS_TOKEN;
}

/** How a page's analytics tag reads: this site's, another's, more than one, or none. */
export function beaconOf(html: string): "ok" | "foreign" | "several" | "missing" {
  const tags = html.match(/<script\b[^>]*static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*>/g) ?? [];
  if (!tags.length) return "missing";
  if (tags.length > 1) return "several";
  const token = /token(?:&quot;|&#34;|")\s*:\s*(?:&quot;|&#34;|")([^&"]*)/.exec(tags[0]!)?.[1];
  return token === ANALYTICS_TOKEN ? "ok" : "foreign";
}
