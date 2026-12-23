import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { missingDatabaseIds } from "../../scripts/lib/wrangler-config.mjs";

describe("wrangler.jsonc before a deploy", () => {
  it("a D1 binding needs its database id: wrangler would create an empty database for one without", () => {
    const config = (d1: string) => `{ // comment\n "d1_databases": [${d1}], }`;
    expect(missingDatabaseIds(config('{ "binding": "LEADS_DB" }'))).toEqual(["LEADS_DB"]);
    expect(missingDatabaseIds(config('{ "binding": "LEADS_DB", "database_id": "<id>" }'))).toEqual(["LEADS_DB"]);
    expect(missingDatabaseIds(config('{ "binding": "LEADS_DB", "database_id": "0b2c1f9e-1111-4222-8333-444455556666" }'))).toEqual([]);
    expect(missingDatabaseIds("{}")).toEqual([]); // no counting: nothing to check
  });
  it("reads the real file", () => {
    expect(() => missingDatabaseIds(readFileSync(new URL("../../../wrangler.jsonc", import.meta.url), "utf8"))).not.toThrow();
  });
});
