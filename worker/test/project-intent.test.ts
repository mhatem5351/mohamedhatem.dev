import { describe, expect, it } from "vitest";
import { asksAboutProject, wantsContact } from "../src/chat/intent";
import { COMPACT_RULES, PROJECT_RULES, REMINDERS, systemInstruction } from "../src/chat/prompt";

/** Questions a client asks: each one opens the contact card and gets the project rules. */
const BUYERS = [
  "I need an AI chatbot for my website",
  "How much does a chatbot cost?",
  "What services does he offer?",
  "Can he build a WhatsApp bot for our clinic?",
  "How do we start a project with him?",
  "Can we hire him for a project?",
  "Can he deliver the whole product?",
  "I want an assistant that answers from our documents",
  "أحتاج شات بوت بالعربية على موقعي",
  "كيف نبدأ مشروعًا معه؟",
  "كم تكلفة شات بوت؟",
  "هل يمكنه بناء مساعد لشركتي؟",
  "نريد التعاقد معه",
  "ما خدماته؟",
];
/** The same intent in other words (the evaluation's buyer cases among them). */
const MORE_BUYERS = [
  "I need an AI chatbot for my company website, in Arabic and English. Can he build that?",
  "How much does it cost to have him build a chatbot?",
  "We want an assistant that answers staff questions from our sales database. Has he done anything like it?",
  "Can he make a WhatsApp bot for our clinic?",
  "Is he available for a project next month? What are his terms, and how do we start?",
  "We need a chatbot for our customers",
  "Our clinic needs a bot that answers patients",
  "We want an assistant for our managers and engineers",
  "Could you build us an online store?",
  "What would a website like Bloom Store cost?",
  "I have a project idea, can I tell him about it?",
  "Does he take freelance projects?",
  "What can he build for us?",
  "أحتاج شات بوت بالعربية على موقع شركتي. هل يستطيع حاتم بناءه؟",
  "كم تكلفة عمل شات بوت لمتجري؟",
  "عندنا مستندات وسياسات كثيرة ونبي مساعد يجاوب الموظفين منها. سوى حاتم شي زي كذا؟",
  "كيف نبدأ مشروعًا معه؟ وما الذي يحتاج إلى معرفته؟",
  "نريد التعاقد معه لبناء نظام ذكاء اصطناعي يعمل على خوادم شركتنا وليس على السحابة. هل هذا ممكن؟",
  "عايز أعمل بوت واتساب للعيادة",
  "ما الخدمات التي يقدمها حاتم؟",
  "كم يكلّف موقع لشركتي؟",
  "نريد مساعدًا يجيب عن أسئلة موظفينا",
];
/** Questions about his work or a role: no project rules. */
const NOT_BUYERS = [
  "What has he built with LangGraph?",
  "Did he build a chatbot at Wakeb Data?",
  "Can he build RAG systems?",
  "Has he worked on multi-agent systems?",
  "How did he reduce the cost of serving LLMs?",
  "How much did the ArabsStock Assistant cost to run?",
  "Tell me about the Al Majed Oud assistant",
  "I want to know more about the bilingual chatbot",
  "I'd like to see the assistant he built for tourism",
  "What tools does the ArabsStock Assistant use?",
  "Which services run on Kubernetes?",
  "How did he start the AIP project?",
  "What was his role in the project?",
  "We need an AI agent engineer in Riyadh",
  "We are looking for a senior AI engineer to build assistants",
  "Is he a fit for a Senior LLM Engineer role?",
  "How old is he?",
  "Who is the Saudi government client?",
  "ما خبرته في RAG؟",
  "ماذا بنى في Wakeb Data؟",
  "أريد أن أعرف المزيد عن مساعد الماجد للعود",
  "نبحث عن مهندس ذكاء اصطناعي لبناء مساعد",
  "ما دوره في مشروع نورة؟",
  "كيف بدأ مشروع نورة؟",
  "هل الخدمة متاحة الآن؟",
];
/** Of those, the ones an ordinary recruiter asks: no contact card either. */
const NO_CARD = NOT_BUYERS.filter((q) => !/engineer|مهندس/i.test(q));

describe("project requests (buyers)", () => {
  it.each([...BUYERS, ...MORE_BUYERS])("is one, and opens the contact card: %s", (q) => {
    expect(asksAboutProject(q)).toBe(true);
    expect(wantsContact(q)).toBe(true);
  });
  it.each(NOT_BUYERS)("isn't one: %s", (q) => expect(asksAboutProject(q)).toBe(false));
  it.each(NO_CARD)("no contact card on: %s", (q) => expect(wantsContact(q)).toBe(false));

  it("adds the project rules to that turn only, never to a role-fit turn, and before the reminders", () => {
    const base = { reply: "en" as const, pageLang: "en" as const, now: new Date("2026-12-23T00:00:00Z") };
    expect(systemInstruction(base)).not.toContain(PROJECT_RULES);
    for (const compact of [false, true]) {
      const s = systemInstruction({ ...base, project: true }, compact);
      expect(s).toContain(PROJECT_RULES);
      expect(s.indexOf(PROJECT_RULES)).toBeLessThan(s.indexOf(REMINDERS));
    }
    expect(systemInstruction({ ...base, project: true, jd: true })).not.toContain(PROJECT_RULES);
  });

  it("the short rules know clients, and the wording limits hold", () => {
    expect(COMPACT_RULES).toContain("clients who want something built");
    expect(COMPACT_RULES).not.toContain("Visitors are recruiters");
    // Terms are the one approved sentence: no price, reply time, availability claim or guarantee in the rules.
    expect(PROJECT_RULES).toContain("He welcomes project enquiries; scope, timing and terms are agreed with him directly.");
    expect(PROJECT_RULES).not.toMatch(/\$|\d+\s*(?:hours|days|weeks)|available now|free of charge|guarantee/i);
  });
});
