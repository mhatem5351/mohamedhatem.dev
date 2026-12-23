/**
 * The project brief (/start/): the options of its five questions and, per need, the closest work and what it takes.
 * Factors only, never a price. The message is written by site/src/lib/brief.ts; nothing is stored or sent by the page.
 */
import type { CaseStudySlug, L10n } from "./profile.ts";
import type { NeedId } from "./services.ts";

export type ChannelId = "website" | "whatsapp" | "staff" | "mobile" | "undecided";
export type DataSourceId = "documents" | "database" | "catalogue" | "none";
export type BriefLanguageId = "ar" | "en" | "both" | "other";
export type TimingId = "soon" | "months" | "exploring";

export interface BriefOption<Id extends string> {
  readonly id: Id;
  readonly label: L10n;
}

/** The closest case study for a need, what he would need from the client, and what moves cost and time. */
export interface BriefNeed extends BriefOption<NeedId> {
  readonly closest: CaseStudySlug | null;
  readonly needFromYou: readonly L10n[];
  readonly costFactors: readonly L10n[];
}

const l = (en: string, ar: string): L10n => ({ en, ar });

export const briefNeeds: readonly BriefNeed[] = [
  {
    id: "chatbot",
    label: l("A chatbot for customers", "شات بوت للعملاء"),
    closest: "wakeb-bilingual-chatbot",
    needFromYou: [l("The questions customers ask most", "أكثر الأسئلة التي يطرحها العملاء")],
    costFactors: [l("How complete your content is", "مدى اكتمال المحتوى"), l("Handing over to a person", "تحويل المحادثة إلى موظف")],
  },
  {
    id: "data",
    label: l("Answers from our documents or data", "إجابات من مستنداتنا أو بياناتنا"),
    closest: "almajed-sales-assistant",
    needFromYou: [l("Sample documents or tables", "نماذج من المستندات أو الجداول")],
    costFactors: [l("How clean the data is", "مدى نظافة البيانات"), l("Sign-in and permissions", "تسجيل الدخول والصلاحيات")],
  },
  {
    id: "agent",
    label: l("An agent that takes actions", "وكيل ينفّذ المهام"),
    closest: "arabsstock-assistant",
    needFromYou: [l("The systems it should work with", "الأنظمة التي سيعمل معها")],
    costFactors: [l("The number of systems to connect", "عدد الأنظمة المطلوب ربطها"), l("Who approves what", "من يوافق على ماذا")],
  },
  {
    id: "private",
    label: l("AI on our own servers", "ذكاء اصطناعي على خوادمنا"),
    closest: "wakeb-bilingual-chatbot",
    needFromYou: [l("Where the data must stay", "أين يجب أن تبقى البيانات")],
    costFactors: [l("The servers you have", "الخوادم المتاحة لديك"), l("The model the task needs", "النموذج الذي تحتاجه المهمة")],
  },
  {
    id: "web",
    label: l("A website, shop or dashboard", "موقع أو متجر أو لوحة تحكم"),
    closest: "logic-controls-website",
    needFromYou: [l("Your content and languages", "المحتوى واللغات المطلوبة")],
    costFactors: [l("Languages and content", "اللغات والمحتوى"), l("Who edits it later", "من سيحدّثه لاحقًا")],
  },
  { id: "unsure", label: l("Not sure yet", "لم أحدد بعد"), closest: null, needFromYou: [l("The problem in one sentence", "المشكلة في جملة واحدة")], costFactors: [] },
];

export const briefChannels: readonly BriefOption<ChannelId>[] = [
  { id: "website", label: l("Website", "الموقع الإلكتروني") },
  { id: "whatsapp", label: l("WhatsApp", "واتساب") },
  { id: "staff", label: l("A staff tool", "أداة للموظفين") },
  { id: "mobile", label: l("A mobile app", "تطبيق جوال") },
  { id: "undecided", label: l("Not decided", "لم يُحدَّد بعد") },
];

export const briefSources: readonly BriefOption<DataSourceId>[] = [
  { id: "documents", label: l("Documents", "مستندات") },
  { id: "database", label: l("A database", "قاعدة بيانات") },
  { id: "catalogue", label: l("A product catalogue or website", "قائمة منتجات أو موقع") },
  { id: "none", label: l("Nothing ready yet", "لا شيء جاهز بعد") },
];

export const briefLanguages: readonly BriefOption<BriefLanguageId>[] = [
  { id: "ar", label: l("Arabic", "العربية") },
  { id: "en", label: l("English", "الإنجليزية") },
  { id: "both", label: l("Arabic and English", "العربية والإنجليزية") },
  { id: "other", label: l("Other languages", "لغات أخرى") },
];

export const briefTimings: readonly BriefOption<TimingId>[] = [
  { id: "soon", label: l("Soon", "قريبًا") },
  { id: "months", label: l("In the next few months", "خلال الأشهر المقبلة") },
  { id: "exploring", label: l("Just exploring", "أستكشف فقط") },
];
