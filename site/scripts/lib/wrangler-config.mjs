/** Checks on ../../../wrangler.jsonc that must hold before a deploy (scripts/check-dist.mjs --deploy). */
import ts from "typescript";

/** Names of the D1 bindings without a real database id. Wrangler creates a new, empty database for each of these. */
export function missingDatabaseIds(source) {
  const { config, error } = ts.parseConfigFileTextToJson("wrangler.jsonc", source);
  if (error || !config) throw new Error("wrangler.jsonc could not be read");
  return (config.d1_databases ?? []).filter((d) => !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(d.database_id ?? "")).map((d) => d.binding);
}
