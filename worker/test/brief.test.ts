import { describe, expect, it } from "vitest";
import { streamAnswer } from "../src/chat/answer";
import { ConfidentialMatcher } from "../src/chat/confidential";
import { BRIEF_FIELD_MAX } from "../src/chat/protocol";
import { validateBrief, validateToolCall } from "../src/chat/tools";
import { createHash } from "node:crypto";
import { finalChunk, geminiSse, memorySink, textChunk } from "./helpers";

describe("project summary (show_contact_card.brief)", () => {
  it("keeps the known fields as one plain line each and ignores everything else", () => {
    expect(
      validateBrief({ need: "  A **chatbot**\nfor our <b>shop</b> ", users: "customers", languages: "العربية والإنجليزية", data: 5, budget: "100", timing: "" }),
    ).toEqual({ need: "A chatbot for our bshop/b", users: "customers", languages: "العربية والإنجليزية" });
    for (const v of [undefined, null, "x", [], {}, { need: "" }, { other: "x" }]) expect(validateBrief(v)).toBeUndefined();
  });

  it("cuts a field at 200 characters, at a word", () => {
    const need = validateBrief({ need: "word ".repeat(100) })!.need!;
    expect(need.length).toBeLessThanOrEqual(BRIEF_FIELD_MAX);
    expect(need).toMatch(/word…$/);
    expect(validateBrief({ need: "x".repeat(200) })!.need).toHaveLength(200);
    expect(validateBrief({ need: "x".repeat(500) })!.need!.length).toBeLessThanOrEqual(200);
  });

  it("drops a field with a link, an email address or a phone number, and only that field", () => {
    for (const bad of [
      "like https://example.com",
      "like www.example.org/page",
      "our site mystore.com",
      "write to me@example.com",
      "me (at) example",
      "call +20 100 000 0000",
      "call 01000000000",
      "call 5555-0100 22",
      "اتصل على ٠١٠٠٠٠٠٠٠٠٠",
      "[site](https://example.com)",
    ])
      expect(validateBrief({ need: "A chatbot", data: bad }), bad).toEqual({ need: "A chatbot" });
    for (const ok of ["10,000 documents in PDF", "a Node.js API and Postgres 16", "by 2027-03-01", "3 branches, 24 hours a day", "نحو 5000 سؤال شهريًا"])
      expect(validateBrief({ data: ok }), ok).toEqual({ data: ok });
  });

  it("belongs to project requests only, and the event is unchanged without one", () => {
    const brief = { need: "A chatbot" };
    expect(validateToolCall("show_contact_card", { reason: "project", brief })).toEqual({ name: "show_contact_card", args: { reason: "project", brief } });
    expect(validateToolCall("show_contact_card", { reason: "hiring", brief })).toEqual({ name: "show_contact_card", args: { reason: "hiring" } });
    expect(validateToolCall("show_contact_card", { reason: "project" })).toEqual({ name: "show_contact_card", args: { reason: "project" } });
  });

  it("a listed name never reaches the summary", async () => {
    // Dummy name only: the real ones never appear in the repository.
    const names = new ConfidentialMatcher([createHash("sha256").update("zebracorp").digest("hex")]);
    const sink = memorySink();
    const ui = '<ui>{"contact":"project","brief":{"need":"A chatbot like the one for Zebracorp","users":"staff"},"followups":[]}</ui>';
    await streamAnswer(
      "SYS",
      [{ role: "user", parts: [{ text: "hi" }] }],
      {
        apiKey: "k",
        primary: "primary",
        fallbacks: [],
        hedgeMs: 200,
        fetcher: (async () => geminiSse([textChunk(`Yes.${ui}`), finalChunk()])) as unknown as typeof fetch,
        confidential: names,
        contactAllowed: true,
      },
      sink,
      new AbortController().signal,
    );
    expect(sink.events.find((e) => e.event === "tool")?.data).toEqual({ name: "show_contact_card", args: { reason: "project", brief: { users: "staff" } } });
  });
});
