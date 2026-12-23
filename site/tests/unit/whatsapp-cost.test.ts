import { describe, expect, it } from "vitest";
import { FREE_REPLIES, MAX_REPLIES, formatDollars, monthlyCost, parseRate, parseReplies, ratesFromTable } from "~/lib/whatsapp-cost";

/** Meta's US dollar rate card as read on 2026-12-23, with the guide's worked example (5,000 replies in a month). */
const ROWS = [
  ["Egypt", "$0.0036", "$0.0036", "$0.0644", "$14.40"],
  ["Saudi Arabia", "$0.0107", "$0.0107", "$0.0576", "$42.80"],
  ["UAE", "$0.0157", "$0.0157", "$0.0576", "$62.80"],
  ["Qatar", "$0.0120", "$0.0120", "$0.0341", "$48.00"],
  ["Kuwait", "$0.0440", "$0.0440", "$0.0792", "$176.00"],
];

describe("WhatsApp cost calculator", () => {
  it("reproduces the five totals of the worked example, to the cent", () => {
    const rates = ratesFromTable(ROWS);
    expect(rates).toHaveLength(5);
    rates.forEach((r, i) => expect(formatDollars(monthlyCost(r.perReply, 5000).total), r.country).toBe(ROWS[i]![4]));
  });

  it("charges nothing up to the free replies, then only what is above them", () => {
    expect(monthlyCost(107, 0)).toEqual({ replies: 0, free: 0, charged: 0, total: 0 });
    expect(monthlyCost(107, FREE_REPLIES).total).toBe(0);
    expect(monthlyCost(107, FREE_REPLIES + 1)).toEqual({ replies: 1001, free: 1000, charged: 1, total: 107 });
  });

  it("reads rates only where the cell is a four-decimal dollar price", () => {
    expect(parseRate("$0.0107")).toBe(107);
    expect(parseRate("0.0440 $")).toBe(440);
    for (const bad of ["", "free", "$42.80", "0.01"]) expect(parseRate(bad), bad).toBeUndefined();
    expect(ratesFromTable([["Note", "varies"]])).toEqual([]);
  });

  it("accepts what people type: separators, Arabic digits, a cap; refuses the rest", () => {
    expect(parseReplies("5,000")).toBe(5000);
    expect(parseReplies(" ٥٬٠٠٠ ")).toBe(5000);
    expect(parseReplies("99999999")).toBe(MAX_REPLIES);
    for (const bad of ["", "-5", "1.5", "many"]) expect(parseReplies(bad), bad).toBeUndefined();
  });

  it("writes money in dollars and cents", () => {
    expect(formatDollars(0)).toBe("$0.00");
    expect(formatDollars(107)).toBe("$0.01");
    expect(formatDollars(439_956_000)).toBe("$43,995.60");
  });
});
