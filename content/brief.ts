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

/** The words are short on purpose: they sit beside the draft message on a phone. The long version is on each service page. */
export const briefNeeds: readonly BriefNeed[] = [
  {
    id: "chatbot",
    label: l("A chatbot for customers", "شات بوت للعملاء"),
    closest: "wakeb-bilingual-chatbot",
    needFromYou: [
      l("The 20 or 30 questions customers ask most", "أكثر 20 أو 30 سؤالًا يطرحها عملاؤك"),
      l("The pages or files that hold the right answers", "الصفحات أو الملفات التي فيها الإجابات الصحيحة"),
      l("Who takes over when it can't answer", "من يتولى المحادثة حين لا يجد إجابة"),
    ],
    costFactors: [
      l("How complete and consistent your content is", "مدى اكتمال المحتوى واتساقه"),
      l("Answers only, or orders and bookings too", "إجابات فقط، أو طلبات وحجوزات أيضًا"),
      l("Website, WhatsApp or both", "الموقع أو واتساب أو كلاهما"),
    ],
  },
  {
    id: "data",
    label: l("Answers from our documents or data", "إجابات من مستنداتنا أو بياناتنا"),
    closest: "almajed-sales-assistant",
    needFromYou: [
      l("A few sample documents or tables, with private details removed", "نماذج من المستندات أو الجداول بعد حذف البيانات الخاصة"),
      l("Questions your staff ask today, with their right answers", "أسئلة يطرحها موظفوك اليوم، مع إجاباتها الصحيحة"),
      l("Who may see what", "من يحق له الاطلاع على ماذا"),
    ],
    costFactors: [
      l("How clean the data is", "مدى نظافة البيانات"),
      l("How many subjects it must cover", "عدد الموضوعات التي يغطيها"),
      l("Sign-in and permissions", "تسجيل الدخول والصلاحيات"),
    ],
  },
  {
    id: "agent",
    label: l("An agent that takes actions", "وكيل ينفّذ المهام"),
    closest: "arabsstock-assistant",
    needFromYou: [
      l("One task written down step by step", "مهمة واحدة مكتوبة خطوة بخطوة"),
      l("The systems it should work with, and a test account", "الأنظمة التي سيعمل معها، وحساب للاختبار"),
      l("Which steps a person must approve", "الخطوات التي يجب أن يوافق عليها شخص"),
    ],
    costFactors: [
      l("The number of systems, and whether they have an API", "عدد الأنظمة، وهل لها API"),
      l("How many actions it can take", "عدد الإجراءات التي ينفّذها"),
      l("Whether a mistake can be undone", "هل يمكن التراجع عن الخطأ"),
    ],
  },
  {
    id: "private",
    label: l("AI on our own servers", "ذكاء اصطناعي على خوادمنا"),
    closest: "wakeb-bilingual-chatbot",
    needFromYou: [
      l("Where the data must stay, and who decided it", "أين يجب أن تبقى البيانات، ومن قرر ذلك"),
      l("The servers or cloud account you have", "الخوادم أو الحساب السحابي المتاح لديك"),
      l("How many people will use it at the same time", "عدد من سيستخدمونه في الوقت نفسه"),
    ],
    costFactors: [
      l("The GPUs the model needs", "معالجات الرسوميات التي يحتاجها النموذج"),
      l("The model that passes your own questions", "النموذج الذي ينجح في أسئلتك"),
      l("Who runs it after launch", "من يشغّله بعد الإطلاق"),
    ],
  },
  {
    id: "web",
    label: l("A website, shop or dashboard", "موقع أو متجر أو لوحة تحكم"),
    closest: "bloom-store",
    needFromYou: [
      l("The one thing a visitor should do there", "الشيء الواحد الذي تريد أن يفعله الزائر"),
      l("Your texts and photos, or who will prepare them", "نصوصك وصورك، أو من سيجهّزها"),
      l("Two or three sites you like, and why", "موقعان أو ثلاثة تعجبك، ولماذا"),
    ],
    costFactors: [
      l("How many different kinds of page it has", "عدد أنواع الصفحات المختلفة"),
      l("The number of languages", "عدد اللغات"),
      l("Selling online: stock, delivery, offers, refunds", "البيع عبر الموقع: المخزون والتوصيل والعروض والاسترجاع"),
    ],
  },
  {
    id: "unsure",
    label: l("Not sure yet", "لم أحدد بعد"),
    closest: null,
    needFromYou: [
      l("The problem in one sentence", "المشكلة في جملة واحدة"),
      l("Who has it, and how often", "من يواجهها، وكم مرة تتكرر"),
      l("How you deal with it today", "كيف تتعامل معها اليوم"),
    ],
    costFactors: [
      l("Whether a ready-made tool is enough", "هل تكفي أداة جاهزة"),
      l("What a wrong answer would cost you", "ما الذي تخسره عند إجابة خاطئة"),
    ],
  },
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
