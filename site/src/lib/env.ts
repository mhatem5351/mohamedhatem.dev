/**
 * Build-time configuration read on the server only (never shipped as a module to the browser).
 *
 * The only thing read here is whether the environment and the repo's .env agree with the site's own analytics token
 * (./analytics.ts). The file also holds real secrets, which this never touches.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { analyticsTokenFor } from "./analytics";

/**
 * The repo's .env. Resolved from the working directory (the build runs in site/), not from import.meta.url: this
 * module is bundled into a chunk somewhere else at build time.
 */
const ENV_FILE = [join(process.cwd(), "..", ".env"), join(process.cwd(), ".env")].find((f) => existsSync(f));

/** Web Analytics token for every page; undefined only with MH_DISABLE_ANALYTICS=1. A foreign token stops the build. */
export function analyticsToken(): string | undefined {
  return analyticsTokenFor(process.env, ENV_FILE ? readFileSync(ENV_FILE, "utf8") : "");
}
