import { describe, expect, it } from "vitest";
import { ANALYTICS_TOKEN, analyticsProblem, analyticsTokenFor, beaconOf } from "../../src/lib/analytics";

const FOREIGN = "0123456789abcdef0123456789abcdef";
const page = (token: string) =>
  `<head><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon="{&quot;token&quot;:&quot;${token}&quot;}"></script></head>`;

describe("analytics token", () => {
  it("is the site's own constant, whatever is or isn't configured", () => {
    expect(ANALYTICS_TOKEN).toMatch(/^[a-f0-9]{32}$/);
    expect(analyticsTokenFor({})).toBe(ANALYTICS_TOKEN);
    expect(analyticsTokenFor({ CF_WEB_ANALYTICS_TOKEN: ANALYTICS_TOKEN }, `CF_WEB_ANALYTICS_TOKEN="${ANALYTICS_TOKEN}"\n`)).toBe(ANALYTICS_TOKEN);
    expect(analyticsTokenFor({ CF_WEB_ANALYTICS_TOKEN: "" }, "CF_WEB_ANALYTICS_TOKEN=\n")).toBe(ANALYTICS_TOKEN);
  });

  it("refuses to build with another site's token, from the shell or from .env, and never prints one", () => {
    for (const [env, dotEnv] of [
      [{ CF_WEB_ANALYTICS_TOKEN: FOREIGN }, ""],
      [{}, `OTHER=1\nexport CF_WEB_ANALYTICS_TOKEN='${FOREIGN}'\n`],
      // Turning the tag off doesn't make another site's credentials right.
      [{ CF_WEB_ANALYTICS_TOKEN: FOREIGN, MH_DISABLE_ANALYTICS: "1" }, ""],
    ] as const) {
      let message = "";
      try {
        analyticsTokenFor(env, dotEnv);
      } catch (e) {
        message = (e as Error).message;
      }
      expect(message).toContain("CF_WEB_ANALYTICS_TOKEN");
      expect(message).not.toMatch(/[a-f0-9]{32}/);
    }
    expect(analyticsProblem({ CF_WEB_ANALYTICS_TOKEN: FOREIGN }, `CF_WEB_ANALYTICS_TOKEN=${FOREIGN}`)).toContain("the shell and ../.env");
  });

  it("is off only with MH_DISABLE_ANALYTICS=1", () => {
    expect(analyticsTokenFor({ MH_DISABLE_ANALYTICS: "1" })).toBeUndefined();
    expect(analyticsTokenFor({ MH_DISABLE_ANALYTICS: "0" })).toBe(ANALYTICS_TOKEN);
  });

  it("reads a built page's tag by its exact token", () => {
    expect(beaconOf(page(ANALYTICS_TOKEN))).toBe("ok");
    expect(beaconOf(page(FOREIGN))).toBe("foreign");
    expect(beaconOf("<head></head>")).toBe("missing");
    expect(beaconOf(page(ANALYTICS_TOKEN) + page(FOREIGN))).toBe("several");
  });
});
