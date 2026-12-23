import { describe, expect, it } from "vitest";
import { inlineHtml, inlineText } from "~/lib/inline";

describe("inlineHtml (service and guide texts)", () => {
  it("knows bold and site links, and gives Arabic pages the Arabic address", () => {
    expect(inlineHtml("Read the **cost** guide: [what sets the price](/guides/ai-chatbot-cost/).", "en")).toBe(
      'Read the <strong>cost</strong> guide: <a href="/guides/ai-chatbot-cost/">what sets the price</a>.',
    );
    expect(inlineHtml("اقرأ [دليل التكلفة](/guides/ai-chatbot-cost/)", "ar")).toBe('اقرأ <a href="/ar/guides/ai-chatbot-cost/">دليل التكلفة</a>');
  });

  it("escapes everything else, inside a link or bold text too", () => {
    expect(inlineHtml('<img src=x onerror="a()"> & co', "en")).toBe("&lt;img src=x onerror=&quot;a()&quot;&gt; &amp; co");
    expect(inlineHtml("**<b>** [<i>](/x/)", "en")).toBe('<strong>&lt;b&gt;</strong> <a href="/x/">&lt;i&gt;</a>');
  });

  it("links only to this site: another scheme, host or a relative path stays text", () => {
    for (const bad of ["[a](javascript:alert(1))", "[a](https://example.com/)", "[a](//example.com/)", "[a](page/)", '[a](/x"y/)']) expect(inlineHtml(bad, "en")).not.toContain("<a ");
  });

  it("isolates Latin words in Arabic text and keeps number ranges whole", () => {
    expect(inlineHtml("بحث عبر RAG", "ar")).toBe('بحث عبر <bdi dir="ltr">RAG</bdi>');
    expect(inlineHtml("scores of 98–100", "en")).toBe('scores of <span class="nowrap">98–100</span>');
  });

  it("gives the plain text for labels", () => {
    expect(inlineText("Use **RAG** or [SQL](/guides/x/)")).toBe("Use RAG or SQL");
  });
});
