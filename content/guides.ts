/**
 * The guides (/guides/<slug>/ and /ar/guides/<slug>/). Same rules as ./services.ts; every figure from outside this
 * repository is on the page with its source and the day it was checked (a `sources` block).
 */
import type { L10n } from "./profile.ts";
import type { GuideSlug, PageBase, ServiceSlug } from "./services.ts";

export type { GuideSlug } from "./services.ts";

export interface Guide extends PageBase {
  readonly slug: GuideSlug;
  /** The service this guide leads to. */
  readonly service: ServiceSlug;
  readonly relatedGuide?: GuideSlug;
  /** Day the rates on the page were last checked (YYYY-MM-DD). */
  readonly ratesChecked?: string;
}

const l = (en: string, ar: string): L10n => ({ en, ar });

/** Contract placeholders: short, true, and replaced by the full copy (same names, same types). */
export const guides: readonly Guide[] = [
  {
    slug: "whatsapp-ai-chatbot-cost",
    service: "ai-chatbots",
    relatedGuide: "ai-chatbot-cost",
    order: 1,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    ratesChecked: "2026-12-23",
    name: l("WhatsApp chatbot cost", "تكلفة شات بوت واتساب"),
    meta: {
      title: l("WhatsApp AI Chatbot Cost in Egypt, Saudi Arabia & UAE", "تكلفة شات بوت واتساب وأسعار API في مصر والخليج"),
      description: l(
        "What a WhatsApp AI chatbot costs to run since Meta's October 2026 change: official rates per reply for Egypt and the Gulf, with a worked example.",
        "أسعار واتساب API الرسمية لكل رد في مصر والسعودية والإمارات والكويت وقطر بعد تغيير أكتوبر 2026، مع مثال محسوب وبقية تكاليف التشغيل.",
      ),
    },
    h1: l("What a WhatsApp AI chatbot costs to run in Egypt and the Gulf", "كم يكلّف تشغيل شات بوت واتساب في مصر والخليج؟"),
    answer: l(
      "Since 1 October 2026 Meta charges for each WhatsApp reply after the first 1,000 a month: $0.0036 for a customer in Egypt, $0.0107 in Saudi Arabia and $0.0157 in the UAE. The AI model and any provider fee come on top.",
      "منذ 1 أكتوبر 2026 تحتسب Meta رسومًا على كل رد في واتساب بعد أول 1,000 رد في الشهر: $0.0036 لعميل في مصر، و$0.0107 في السعودية، و$0.0157 في الإمارات. ويضاف إليها نموذج الذكاء الاصطناعي ورسوم مزوّد الخدمة إن وُجد.",
    ),
    card: l("Meta's official rates per reply in Egypt and the Gulf, with a worked example.", "أسعار Meta الرسمية لكل رد في مصر والخليج، مع مثال محسوب."),
    body: {
      en: [
        { type: "h2", id: "rates", text: "The rates" },
        {
          type: "table",
          caption: "WhatsApp fee per reply, by the customer's country",
          head: ["Customer in", "Reply", "5,000 replies a month"],
          rows: [
            ["Egypt", "$0.0036", "$14.40"],
            ["Saudi Arabia", "$0.0107", "$42.80"],
            ["UAE", "$0.0157", "$62.80"],
            ["Qatar", "$0.0120", "$48.00"],
            ["Kuwait", "$0.0440", "$176.00"],
          ],
          numeric: [1, 2],
          note: "One number: the first 1,000 replies each month are free, so 4,000 are charged.",
        },
        { type: "widget", id: "whatsapp-calculator" },
        { type: "callout", title: "One reply, not two", text: "Two short messages cost twice as much as one, so write **one complete reply**." },
        { type: "sources", items: [{ label: "Meta: pricing on the WhatsApp Business Platform", href: "https://developers.facebook.com/docs/whatsapp/pricing", checked: "2026-12-23" }] },
      ],
      ar: [
        { type: "h2", id: "rates", text: "الأسعار" },
        {
          type: "table",
          caption: "رسوم واتساب لكل رد بحسب بلد العميل",
          head: ["بلد العميل", "الرد", "5,000 رد في الشهر"],
          rows: [
            ["مصر", "$0.0036", "$14.40"],
            ["السعودية", "$0.0107", "$42.80"],
            ["الإمارات", "$0.0157", "$62.80"],
            ["قطر", "$0.0120", "$48.00"],
            ["الكويت", "$0.0440", "$176.00"],
          ],
          numeric: [1, 2],
          note: "لرقم واحد: أول 1,000 رد في كل شهر مجانية، فتُحتسب الرسوم على 4,000.",
        },
        { type: "widget", id: "whatsapp-calculator" },
        { type: "callout", title: "رد واحد لا ردّان", text: "رسالتان قصيرتان تكلفان ضعف رسالة واحدة، فاكتب **ردًا واحدًا مكتملًا**." },
        { type: "sources", items: [{ label: "Meta: أسعار منصة واتساب للأعمال", href: "https://developers.facebook.com/docs/whatsapp/pricing", checked: "2026-12-23" }] },
      ],
    },
    faqs: [],
  },
  {
    slug: "ai-chatbot-cost",
    service: "ai-chatbots",
    relatedGuide: "whatsapp-ai-chatbot-cost",
    order: 2,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("AI chatbot cost", "تكلفة شات بوت بالذكاء الاصطناعي"),
    meta: {
      title: l("How Much Does an AI Chatbot Cost? What Sets the Price", "كم تكلفة عمل شات بوت بالذكاء الاصطناعي؟ وما الذي يحددها"),
      description: l(
        "The six things that set the price of an AI chatbot, what it costs to run each month, and the questions to ask before you sign.",
        "العوامل الستة التي تحدد تكلفة الشات بوت، وتكلفة تشغيله الشهرية، وما ينبغي أن تسأل عنه قبل التوقيع.",
      ),
    },
    h1: l("How much does an AI chatbot cost?", "كم تكلفة عمل شات بوت بالذكاء الاصطناعي؟"),
    answer: l(
      "An AI chatbot has two costs: building it once, and running it every month. What moves the first is the systems it connects to, the state of your content, the languages it is tested in, permissions, channels and care after launch.",
      "للشات بوت تكلفتان: بناؤه مرة واحدة، وتشغيله كل شهر. ويحدد الأولى عدد الأنظمة التي يتصل بها، وحالة المحتوى، واللغات التي يُختبر بها، والصلاحيات، والقنوات، والعناية به بعد الإطلاق.",
    ),
    card: l("Build cost and monthly cost, and the six things that move them.", "تكلفة البناء والتكلفة الشهرية، والعوامل الستة التي تحددهما."),
    body: { en: [], ar: [] },
    faqs: [],
  },
  {
    slug: "rag-or-text-to-sql",
    service: "company-data-assistants",
    relatedGuide: "test-arabic-chatbot",
    order: 3,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("RAG or text-to-SQL", "RAG أم SQL"),
    meta: {
      title: l("RAG or Text-to-SQL? How to Choose for Business Data", "مستنداتك أم قاعدة بياناتك؟ الاختيار بين RAG وSQL"),
      description: l(
        "If the answer is a paragraph, use RAG. If it is a number, query the database. How I chose for an Arabic sales assistant, and how it was tested.",
        "إن كانت الإجابة نصًا فاستخدم RAG، وإن كانت رقمًا فاسأل قاعدة البيانات. كيف اخترت لمساعد مبيعات بالعربية، وكيف اختُبر قبل كل إصدار.",
      ),
    },
    h1: l("RAG or text-to-SQL: which one answers your business questions?", "RAG أم SQL: أيهما يجيب عن أسئلة شركتك؟"),
    answer: l(
      "If the answer is written in a document, use RAG: search the text and answer from it. If the answer is a number in a database, use text-to-SQL: turn the question into a query. For Al Majed Oud's sales assistant I chose text-to-SQL.",
      "إن كانت الإجابة مكتوبة في مستند فاستخدم RAG: ابحث في النصوص وأجب منها. وإن كانت رقمًا في قاعدة بيانات فاستخدم SQL: حوّل السؤال إلى استعلام. ولمساعد المبيعات لدى الماجد للعود اخترت SQL.",
    ),
    card: l("Paragraph or number? The rule, and how I chose for an Arabic sales assistant.", "نص أم رقم؟ القاعدة، وكيف اخترت لمساعد مبيعات بالعربية."),
    body: { en: [], ar: [] },
    faqs: [],
  },
  {
    slug: "test-arabic-chatbot",
    service: "ai-agents",
    relatedGuide: "rag-or-text-to-sql",
    order: 4,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("Testing an Arabic chatbot", "اختبار شات بوت بالعربية"),
    meta: {
      title: l("How to Test an Arabic AI Chatbot Before Launch", "كيف تختبر شات بوت بالعربية قبل إطلاقه"),
      description: l(
        "What to ask an Arabic chatbot before your customers do: right answers, questions it should decline, spelling and mixed languages, with real test sizes.",
        "ما الذي تسأل عنه الشات بوت العربي قبل عملائك: الإجابات الصحيحة، وما يجب أن يعتذر عنه، والأخطاء الإملائية واختلاط اللغتين، مع أحجام اختبار حقيقية.",
      ),
    },
    h1: l("How to test an Arabic chatbot before launch", "كيف تختبر شات بوت بالعربية قبل إطلاقه؟"),
    answer: l(
      "Write the questions your customers really ask, in the Arabic they write, with the right answer beside each. Add questions it must decline. Run the whole set before every release. Al Majed Oud's assistant had 399 such cases, 248 of them in Arabic.",
      "اكتب الأسئلة التي يطرحها عملاؤك فعلًا بالعربية التي يكتبون بها، ومع كل سؤال إجابته الصحيحة. وأضف أسئلة يجب أن يعتذر عنها. وشغّل المجموعة كلها قبل كل إصدار. كان لمساعد الماجد للعود 399 حالة اختبار، منها 248 بالعربية.",
    ),
    card: l("The questions to ask before your customers do, and when a chatbot should decline.", "الأسئلة التي تطرحها قبل عملائك، ومتى يجب أن يعتذر الشات بوت."),
    body: { en: [], ar: [] },
    faqs: [],
  },
];
