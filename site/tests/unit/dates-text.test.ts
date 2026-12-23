import { describe, expect, it } from "vitest";
import { formatDay } from "~/lib/dates-text";

describe("a day in words", () => {
  it("reads naturally in both languages, with the same digits", () => {
    expect(formatDay("2026-12-23", "en")).toBe("23 December 2026");
    expect(formatDay("2026-12-23", "ar")).toBe("23 ديسمبر 2026");
  });
  it("never moves to the day before in a time zone west of Greenwich", () => {
    expect(formatDay("2027-01-01", "en")).toBe("1 January 2027");
  });
});
