import { describe, expect, it, vi } from "vitest";
import { briefCard, briefMessage } from "../../src/brief";
import { h, icon } from "../../src/dom";

const BRIEF = { need: "Chatbot for the clinic's website", users: "patients", languages: "Arabic and English" };
const AR = { need: "شات بوت لموقع العيادة", data: "ملف PDF فيه الأسئلة الشائعة" };

describe("project summary message", () => {
  it("is a greeting and one line per thing the visitor said, nothing else", () => {
    expect(briefMessage(BRIEF, "en")).toBe(
      "Hi Hatem, I'd like to talk about a project. (from mohamedhatem.dev)\n\nWhat I need: Chatbot for the clinic's website\nWho will use it: patients\nLanguages: Arabic and English",
    );
  });
  it("in Arabic", () => {
    const message = briefMessage(AR, "ar");
    expect(message).toContain("مرحبًا حاتم");
    expect(message).toContain("ما أحتاجه: شات بوت لموقع العيادة");
    expect(message).toContain("مصدر الإجابات: ملف PDF فيه الأسئلة الشائعة");
    expect(message).not.toMatch(/Who|users|undefined/);
  });
});

describe("project summary card", () => {
  const make = (draft?: string, lang: "en" | "ar" = "en") => {
    const onEdit = vi.fn();
    const onForm = vi.fn();
    const card = briefCard({ h, icon }, BRIEF, lang, "en", "+20 100 000 0000", draft, onEdit, onForm);
    const [wa, form] = Array.from(card.querySelectorAll("a")) as [HTMLAnchorElement, HTMLAnchorElement];
    return { card, onEdit, onForm, wa, form, text: card.querySelector("textarea")! };
  };
  const waText = (a: HTMLAnchorElement) => new URL(a.href).searchParams.get("text");

  it("sends what is in the box, edits included", () => {
    const { wa, text, onEdit } = make();
    expect(wa.href).toMatch(/^https:\/\/wa\.me\/201000000000\?text=/);
    expect(waText(wa)).toBe(briefMessage(BRIEF, "en"));
    text.value = "Hello, only this & that?";
    text.dispatchEvent(new Event("input"));
    expect(waText(wa)).toBe("Hello, only this & that?");
    expect(onEdit).toHaveBeenLastCalledWith("Hello, only this & that?");
  });
  it("keeps the visitor's version when the card is drawn again", () => {
    const { wa, text } = make("My own words");
    expect(text.value).toBe("My own words");
    expect(waText(wa)).toBe("My own words");
  });
  it("hands the text to the contact form of the page's language", () => {
    const { form, onForm } = make("My own words");
    expect(form.getAttribute("href")).toBe("/#contact");
    form.dispatchEvent(new Event("click"));
    expect(onForm).toHaveBeenCalledWith("My own words", expect.any(Boolean));
    expect(make(undefined, "ar").form.getAttribute("href")).toBe("/ar/#contact");
  });
  it("keeps the message in the visitor's language on a page in the other one", () => {
    const { card, text } = make(undefined, "ar");
    expect(card.textContent).toContain("أرسله عبر واتساب");
    expect(text.value).toContain("Who will use it: patients");
  });
  it("counts as the brief being sent, not as a plain WhatsApp click", () => {
    expect(make().wa.dataset).toMatchObject({ track: "brief_send", at: "chat" });
  });
});
