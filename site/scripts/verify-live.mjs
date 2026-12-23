#!/usr/bin/env node
/**
 * After a deploy: does the live site carry this site's own analytics token? Read-only (two GETs), and it never prints a
 * token: only which page is right or wrong.
 *
 *   npm run verify:live
 *   node site/scripts/verify-live.mjs --origin http://localhost:8787     another origin (e.g. `wrangler dev`)
 */
import { loadAnalytics } from "./lib/content.mjs";

const args = process.argv.slice(2);
const origin = args.includes("--origin") ? args[args.indexOf("--origin") + 1] : "https://mohamedhatem.dev";
const { beaconOf } = await loadAnalytics();
const SAYS = {
  ok: "analytics tag is this site's",
  foreign: "analytics tag has ANOTHER SITE'S token",
  several: "more than one analytics tag",
  missing: "no analytics tag",
};

let failed = false;
for (const path of ["/", "/ar/"]) {
  let line;
  try {
    // A query string skips copies kept between here and the Worker.
    const res = await fetch(new URL(`${path}?verify=${Date.now()}`, origin), {
      headers: { "Cache-Control": "no-cache", Accept: "text/html" },
      signal: AbortSignal.timeout(20_000),
    });
    const state = res.ok ? beaconOf(await res.text()) : undefined;
    if (state !== "ok") failed = true;
    line = state ? SAYS[state] : `HTTP ${res.status}`;
  } catch (e) {
    failed = true;
    line = `not reachable (${e instanceof Error ? e.name : "error"})`;
  }
  console.log(`verify-live: ${origin}${path} ${line}`);
}
if (failed) {
  console.error("verify-live: the live site is not right; rebuild in a clean shell with this repo's own .env and deploy again.");
  process.exit(1);
}
