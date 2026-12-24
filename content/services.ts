/**
 * The service pages (/services/<slug>/ and /ar/services/<slug>/): one entry per service, both languages in one place.
 *
 * - Every claim is a fact from ./profile.ts, this repository or a cited source. No prices, reply times or support terms.
 * - Inline text may contain only `**bold**` and `[text](/english/path/)`; the renderer adds /ar and escapes the rest.
 * - `published: false` keeps a service out of the menu, the sitemap, the llms files and the build (./routes.ts).
 */
import type { CaseStudySlug, Fact, L10n } from "./profile.ts";
import { adviceServices } from "./services/advice.ts";
import { dataServices } from "./services/data.ts";

export type ServiceSlug =
  | "ai-chatbots"
  | "company-data-assistants"
  | "ai-agents"
  | "private-arabic-ai"
  | "web-products"
  // ./services/advice.ts
  | "ai-consulting"
  | "llm-evaluation"
  | "ai-search"
  | "mlops-llm-serving"
  | "ai-training"
  // ./services/data.ts
  | "machine-learning"
  | "data-engineering"
  | "arabic-nlp"
  | "media-ai"
  | "business-automation";
export type GuideSlug =
  | "whatsapp-ai-chatbot-cost"
  | "ai-chatbot-cost"
  | "rag-or-text-to-sql"
  | "test-arabic-chatbot"
  // ./guides/arabic-retrieval.ts
  | "arabic-embedding-models"
  | "arabic-rag"
  // ./guides/engineering.ts
  | "multi-agent-design"
  | "llm-release-tests"
  | "llm-gpu-calculator"
  | "ai-data-law-saudi-egypt"
  | "chatbot-rfp-checklist";
/** What a visitor needs: the first question of the project brief (/start/?need=<id>). */
export type NeedId = "chatbot" | "data" | "agent" | "private" | "search" | "ml" | "quality" | "advice" | "web" | "unsure";
/** The seven stages of a project, in order. */
export type StageId = "discover" | "design" | "build" | "connect" | "test" | "launch" | "handover";
/** Interactive pieces a body can place between its blocks. */
export type WidgetId = "ask-assistant" | "grounded-demo" | "whatsapp-calculator" | "delivery-ledger" | "agent-graph" | "embedding-benchmark" | "gpu-calculator" | "rfp-template";

export const STAGES: readonly StageId[] = ["discover", "design", "build", "connect", "test", "launch", "handover"];

/** A question a buyer asks, answered in 40-80 words. Visible text only: no FAQ markup. */
export interface Faq {
  readonly id: string;
  readonly q: L10n;
  readonly a: L10n;
}

/** One block of a page body (plain strings: each language has its own body). */
export type Block =
  | { readonly type: "h2" | "h3"; readonly id: string; readonly text: string }
  | { readonly type: "p"; readonly text: string }
  | { readonly type: "list"; readonly ordered?: boolean; readonly items: readonly string[] }
  | {
      readonly type: "table";
      readonly caption: string;
      readonly head: readonly string[];
      readonly rows: readonly (readonly string[])[];
      /** Indexes of the numeric columns (set in figures, end-aligned). */
      readonly numeric?: readonly number[];
      readonly note?: string;
    }
  | { readonly type: "callout"; readonly title?: string; readonly text: string }
  /** Where the facts come from; `checked` is the day the source was read (YYYY-MM-DD). */
  | { readonly type: "sources"; readonly items: readonly { readonly label: string; readonly href: string; readonly checked: string }[] }
  | { readonly type: "widget"; readonly id: WidgetId };

/** What service pages and guides share. */
export interface PageBase {
  /** Display order (1 = first). */
  readonly order: number;
  readonly published: boolean;
  /** First publication and last content change (YYYY-MM-DD); `updatedAr` when the Arabic page changed on another day. */
  readonly publishedOn: string;
  readonly updated: string;
  readonly updatedAr?: string;
  /** At most 40 characters: cards, breadcrumbs, the WhatsApp text. */
  readonly name: L10n;
  /** At most 60 and 155 characters, unique on the site. */
  readonly meta: { readonly title: L10n; readonly description: L10n };
  readonly h1: L10n;
  /** The first 60 words of the page: they answer the search on their own. */
  readonly answer: L10n;
  /** At most 140 characters: the page's card on the hub and the home page. */
  readonly card: L10n;
  readonly body: Readonly<Record<"en" | "ar", readonly Block[]>>;
  readonly faqs: readonly Faq[];
}

export interface Service extends PageBase {
  readonly slug: ServiceSlug;
  readonly need: NeedId;
  /** schema.org `Service.serviceType`. */
  readonly serviceType: L10n;
  readonly fits: readonly L10n[];
  readonly doesNotFit: readonly L10n[];
  readonly deliverables: readonly { readonly name: L10n; readonly text: L10n }[];
  readonly proofs: readonly { readonly case: CaseStudySlug; readonly fact: Fact }[];
  readonly needFromYou: Partial<Record<StageId, L10n>>;
  /** Other names for stages that aren't software stages on this page (a workshop has a day, not a launch). */
  readonly stageNames?: Partial<Record<StageId, L10n>>;
  readonly costFactors: readonly { readonly name: L10n; readonly text: L10n }[];
  readonly related: { readonly services: readonly ServiceSlug[]; readonly guides: readonly GuideSlug[] };
}

const l = (en: string, ar: string): L10n => ({ en, ar });
const fact = (en: string, ar: string, ...source: Fact["source"]): Fact => ({ text: { en, ar }, source });

export const services: readonly Service[] = [
  {
    slug: "ai-chatbots",
    need: "chatbot",
    order: 1,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("AI chatbots", "شات بوت بالذكاء الاصطناعي"),
    meta: {
      title: l("AI Chatbot Development, Arabic & English · Mohamed Hatem", "برمجة شات بوت بالذكاء الاصطناعي لشركتك · محمد حاتم"),
      description: l(
        "A custom AI chatbot for your website or WhatsApp that answers from your own content in Arabic and English, hands over to people, and is tested first.",
        "شات بوت مخصص لموقعك أو واتساب، يجيب من محتوى شركتك بالعربية والإنجليزية، ويحوّل المحادثة إلى موظف عند الحاجة، ويُختبر قبل إطلاقه.",
      ),
    },
    h1: l("AI chatbots for your website or WhatsApp, in Arabic and English", "شات بوت بالذكاء الاصطناعي لموقعك أو واتساب، بالعربية والإنجليزية"),
    answer: l(
      "I build AI chatbots that answer your customers from your own content, in Arabic and English, on your website or WhatsApp. When the content has no answer, the chatbot says so and points to a person. Before launch it is tested on questions your customers really ask. The assistant on this site is one I built: ask it something.",
      "أبني شات بوت يجيب عملاءك من محتوى شركتك، بالعربية والإنجليزية، على موقعك أو على واتساب. وإذا لم يجد الإجابة في المحتوى صرّح بذلك ودلّ العميل على موظف. ويُختبر قبل إطلاقه على أسئلة يطرحها عملاؤك فعلًا. والمساعد الموجود في هذا الموقع واحد مما بنيته، فاسأله ما تشاء.",
    ),
    card: l(
      "Answers your customers from your own content, on your website or WhatsApp, and points to a person when it should.",
      "يجيب عملاءك من محتوى شركتك على موقعك أو واتساب، ويدلّهم على موظف حين يلزم.",
    ),
    serviceType: l("AI chatbot development", "تطوير شات بوت بالذكاء الاصطناعي"),
    fits: [
      l("The same questions reach you every day, in Arabic, English or a mix of both.", "تصلك الأسئلة نفسها كل يوم، بالعربية أو الإنجليزية أو بمزيج منهما."),
      l("The answers already exist somewhere: your pages, policies, price list or product data.", "الإجابات موجودة لديك أصلًا: في صفحاتك أو سياساتك أو قائمة أسعارك أو بيانات منتجاتك."),
      l("A wrong answer would cost you a customer, so you want it tested before launch.", "الإجابة الخاطئة قد تكلّفك عميلًا، ولذلك تريد اختباره قبل الإطلاق."),
    ],
    doesNotFit: [
      l("You get a few questions a week. A clear FAQ page will do the job.", "تصلك أسئلة قليلة في الأسبوع. تكفيك صفحة أسئلة شائعة واضحة."),
      l("The app that comes with your shop platform already answers well. Keep it.", "التطبيق المتاح في منصة متجرك يجيب إجابات جيدة. احتفظ به."),
    ],
    deliverables: [
      {
        name: l("The chat itself", "نافذة المحادثة"),
        text: l(
          "On your site, readable on a phone, right to left in Arabic, and usable with a keyboard or a screen reader.",
          "على موقعك، سهلة القراءة على الجوال، من اليمين إلى اليسار بالعربية، وتعمل بلوحة المفاتيح وقارئ الشاشة.",
        ),
      },
      {
        name: l("Answers from your content", "إجابات من محتواك"),
        text: l(
          "A source it answers from, and written rules for what it must not say or promise.",
          "مصدر واحد معتمد يجيب منه، وقواعد مكتوبة لما لا يجوز أن يقوله أو يَعِد به.",
        ),
      },
      {
        name: l("A way to a person", "طريق إلى موظف"),
        text: l(
          "When it can't help, or the customer asks, it shows how to reach your team instead of going round in circles.",
          "حين لا يستطيع المساعدة، أو حين يطلب العميل ذلك، يعرض وسيلة التواصل مع فريقك بدل الدوران في الحلقة نفسها.",
        ),
      },
      {
        name: l("A test set in both languages", "مجموعة اختبار باللغتين"),
        text: l(
          "Your customers' questions with the right answers beside them, run again before every change goes live.",
          "أسئلة عملائك وبجوارها الإجابات الصحيحة، تُعاد كلها قبل نشر أي تعديل.",
        ),
      },
      {
        name: l("A proper handover", "تسليم مرتّب"),
        text: l("Documentation, the test set and a walkthrough for whoever will look after it.", "التوثيق ومجموعة الاختبار وجولة شرح لمن سيتولى متابعته."),
      },
    ],
    proofs: [
      {
        case: "wakeb-bilingual-chatbot",
        fact: fact(
          "At Wakeb Data I built a chatbot of 6 agents that answers in Arabic and English from documents and live web results, and guides people through setting up a service step by step.",
          "في Wakeb Data بنيتُ شات بوت من 6 وكلاء يجيب بالعربية والإنجليزية من المستندات ومن نتائج الويب الحيّة، ويرشد المستخدم خطوة بخطوة في إعداد الخدمة.",
          "github",
          "cv",
        ),
      },
      {
        case: "sta-tourism-assistants",
        fact: fact(
          "As AI Team Lead at Globant, I lead the AI engineering behind Noura, the Saudi Tourism Authority's assistant for visitors, in Arabic and English.",
          "بصفتي قائد فريق ذكاء اصطناعي في Globant، أقود هندسة الذكاء الاصطناعي وراء «نورة»، مساعد الهيئة السعودية للسياحة للزوار، بالعربية والإنجليزية.",
          "mohamed",
        ),
      },
    ],
    needFromYou: {
      discover: l("Real questions from your customers: chats, emails or calls.", "أسئلة حقيقية من عملائك: محادثات أو رسائل أو مكالمات."),
      design: l("Your tone of voice, and who answers when the chatbot can't.", "أسلوب شركتك في الكلام، ومن يجيب حين لا يستطيع الشات بوت."),
      build: l("The pages, policies and prices it may answer from.", "الصفحات والسياسات والأسعار التي يجوز أن يجيب منها."),
      connect: l("Access to your website. For WhatsApp, a business account and a number.", "الوصول إلى موقعك، ولواتساب: حساب أعمال ورقم."),
      test: l("Someone who can say which answers are right.", "شخص يستطيع أن يحكم أي الإجابات صحيح."),
      launch: l("A look at the first real conversations together.", "مراجعة أولى المحادثات الحقيقية معًا."),
      handover: l("The person who will keep the content up to date.", "الشخص الذي سيُبقي المحتوى محدّثًا."),
    },
    costFactors: [
      { name: l("Your content", "المحتوى"), text: l("Ready and consistent, or spread over old pages that disagree with each other.", "جاهز ومتّسق، أو موزّع على صفحات قديمة يناقض بعضها بعضًا.") },
      { name: l("Connections", "الربط"), text: l("Answers only, or also order status, bookings and your customer records.", "إجابات فقط، أو حالة الطلبات والحجوزات وسجلات العملاء أيضًا.") },
      { name: l("Channels", "القنوات"), text: l("A website is one job. WhatsApp adds Meta's setup, rules and fees.", "الموقع عمل واحد، وواتساب يضيف إعدادات Meta وقواعدها ورسومها.") },
      { name: l("Languages", "اللغات"), text: l("Each language adds its own test questions, and its own content where the source isn't translated.", "لكل لغة أسئلة اختبارها، ولها محتواها إن لم يكن المصدر مترجمًا.") },
      { name: l("What a mistake costs", "ثمن الخطأ"), text: l("Opening hours are easy. Prices, health and law need stricter rules and more tests.", "مواعيد العمل سهلة، أما الأسعار والصحة والقانون فتحتاج إلى قواعد أشد واختبارات أكثر.") },
    ],
    related: { services: ["company-data-assistants", "ai-agents"], guides: ["ai-chatbot-cost", "whatsapp-ai-chatbot-cost"] },
    body: {
      en: [
        { type: "h2", id: "try-it", text: "Try one before you talk to me" },
        { type: "p", text: "The assistant on this site answers questions about my work, in Arabic and English. Ask it something hard, or something it should refuse. That tells you more than a sales page." },
        { type: "widget", id: "ask-assistant" },
        { type: "p", text: "It is a small build on purpose: Google Gemini, one written source, a server function that checks every answer, and 167 test cases on facts, confidentiality, Arabic and project questions. Its code is public." },
        { type: "h2", id: "website-or-whatsapp", text: "Website or WhatsApp?" },
        {
          type: "table",
          caption: "The same chatbot, two places",
          head: ["", "Your website", "WhatsApp"],
          rows: [
            ["Good for", "Visitors comparing you with others", "Customers who already have your number"],
            ["You need", "Access to add it to your pages", "A business account, a number and approved message templates"],
            ["Fees per message", "None from the channel", "Meta's rates, by the customer's country"],
            ["Limits", "Yours to set", "Meta's rules, and a 24-hour window to reply freely"],
          ],
        },
        { type: "p", text: "Rates and rules are in the [WhatsApp cost guide](/guides/whatsapp-ai-chatbot-cost/). My own delivered work on WhatsApp is a classifier, not a chatbot: at Empoweromics it read incoming messages, text and images, and [sent each one to the right department](/work/empoweromics-ml/)." },
        { type: "h2", id: "arabic", text: "Arabic that is more than a translation" },
        {
          type: "list",
          items: [
            "**The question comes as people write it.** Missing hamzas, English product names in the middle, one name spelled three ways.",
            "**The answer goes out in clear, correct Arabic,** with the numbers readable and the punctuation on the right side.",
            "**The window is built right to left,** not mirrored at the end.",
            "**The test questions are written in Arabic by hand.** Translated tests miss what real people type.",
          ],
        },
        { type: "h2", id: "wrong-answers", text: "How wrong answers are prevented" },
        {
          type: "list",
          ordered: true,
          items: [
            "It answers from your content only, not from what the model happens to remember.",
            "It has written rules on prices, promises and private details.",
            "\"I don't know\" is a correct answer, and it is tested like one.",
            "Every change runs the full test set before customers see it.",
          ],
        },
        { type: "p", text: "The list to test against, in Arabic, is in the guide on [testing an Arabic chatbot](/guides/test-arabic-chatbot/)." },
      ],
      ar: [
        { type: "h2", id: "try-it", text: "جرّب واحدًا قبل أن تراسلني" },
        { type: "p", text: "مساعد هذا الموقع يجيب عن أسئلة تخص عملي بالعربية والإنجليزية. اسأله سؤالًا صعبًا، أو سؤالًا ينبغي أن يعتذر عنه، فالتجربة أصدق من أي وصف." },
        { type: "widget", id: "ask-assistant" },
        { type: "p", text: "بنيته صغيرًا عن قصد: نموذج Google Gemini، ومصدر واحد مكتوب، وخادم يراجع كل إجابة قبل عرضها، و167 حالة اختبار تغطي الحقائق والسرية والعربية وأسئلة المشاريع. وشيفرته منشورة." },
        { type: "h2", id: "website-or-whatsapp", text: "على الموقع أم على واتساب؟" },
        {
          type: "table",
          caption: "الشات بوت نفسه في مكانين",
          head: ["", "موقعك", "واتساب"],
          rows: [
            ["يناسب", "زائرًا يقارن بينك وبين غيرك", "عميلًا لديه رقمك"],
            ["يحتاج إلى", "إضافته إلى صفحاتك", "حساب أعمال ورقم وقوالب رسائل معتمدة"],
            ["رسوم الرسائل", "لا رسوم من القناة نفسها", "أسعار Meta بحسب دولة العميل"],
            ["القيود", "أنت من يضعها", "قواعد Meta، ونافذة 24 ساعة للرد الحر"],
          ],
        },
        { type: "p", text: "تجد الأسعار والقواعد في [دليل تكلفة شات بوت واتساب](/guides/whatsapp-ai-chatbot-cost/). أما ما سلّمته على واتساب فهو مصنّف رسائل وليس شات بوت: كان في Empoweromics يقرأ الرسائل الواردة، نصوصًا وصورًا، [ويوجّه كلًّا منها إلى القسم المختص](/work/empoweromics-ml/)." },
        { type: "h2", id: "arabic", text: "عربية مكتوبة، لا مترجمة" },
        {
          type: "list",
          items: [
            "**يفهم السؤال كما يكتبه الناس:** همزات ناقصة، وأسماء منتجات بالإنجليزية وسط الجملة، واسم واحد بثلاث كتابات.",
            "**يجيب بعربية واضحة سليمة،** أرقامها مقروءة وعلامات ترقيمها في مواضعها.",
            "**نافذة المحادثة مبنية من اليمين إلى اليسار** منذ البداية، لا معكوسة في آخر المشروع.",
            "**أسئلة الاختبار مكتوبة بالعربية يدويًا،** لأن الأسئلة المترجمة لا تشبه ما يكتبه الناس.",
          ],
        },
        { type: "h2", id: "wrong-answers", text: "كيف نمنع الإجابات الخاطئة؟" },
        {
          type: "list",
          ordered: true,
          items: [
            "يجيب من محتواك وحده، لا مما يتذكره النموذج.",
            "له قواعد مكتوبة بشأن الأسعار والوعود والبيانات الخاصة.",
            "«لا أعرف» إجابة صحيحة، وتُختبر كغيرها من الإجابات.",
            "كل تعديل يمرّ بمجموعة الاختبار كاملة قبل أن يراه عملاؤك.",
          ],
        },
        { type: "p", text: "ورقة الأسئلة التي تختبره بها موجودة في دليل [اختبار الشات بوت بالعربية](/guides/test-arabic-chatbot/)." },
      ],
    },
    faqs: [
      {
        id: "invented-answers",
        q: l("How do you stop it from inventing answers?", "كيف تمنع الشات بوت من اختلاق الإجابات؟"),
        a: l(
          "It gets the relevant part of your content with each question and is told to use nothing else. Sensitive topics have fixed rules. Then a test set checks it: questions with a known answer, and questions it must refuse. No method brings the risk to zero, so I also agree with you which topics it should always pass to a person.",
          "يتلقى مع كل سؤال الجزء المناسب من محتواك، ولا يُسمح له باستخدام غيره، وللموضوعات الحساسة قواعد ثابتة. ثم تأتي مجموعة الاختبار: أسئلة إجاباتها معروفة، وأسئلة يجب أن يعتذر عنها. ولا توجد طريقة تلغي الخطر تمامًا، ولذلك نتفق أيضًا على الموضوعات التي تذهب إلى موظف في كل الأحوال.",
        ),
      },
      {
        id: "no-answer",
        q: l("What happens when it doesn't know the answer?", "ماذا يفعل حين لا يعرف الإجابة؟"),
        a: l(
          "It says so in one plain sentence and shows how to reach your team. It doesn't guess and it doesn't repeat the same paragraph. The questions it could not answer are the most useful thing it gives you in the first weeks: they show what is missing from your content, and each one can become a new line in the source and a new test.",
          "يقول ذلك في جملة واحدة واضحة ويعرض وسيلة التواصل مع فريقك، فلا يخمّن ولا يكرر الفقرة نفسها. والأسئلة التي لم يجد لها إجابة هي أنفع ما يقدمه لك في الأسابيع الأولى، لأنها تكشف ما ينقص محتواك، ويمكن أن يصبح كل سؤال منها سطرًا جديدًا في المصدر واختبارًا جديدًا.",
        ),
      },
      {
        id: "whatsapp-fees",
        q: l("Does WhatsApp charge for the chatbot's replies?", "هل يحاسبني واتساب على ردود الشات بوت؟"),
        a: l(
          "Yes, since 1 October 2026. Each business number gets 1,000 free replies a month, then Meta charges for every delivered reply, at a rate set by the customer's country: $0.0036 for Egypt and $0.0107 for Saudi Arabia when I checked on 23 December 2026. A chatbot on your own website has no such fee. The [cost guide](/guides/whatsapp-ai-chatbot-cost/) has the full table and a calculator.",
          "نعم، منذ 1 أكتوبر 2026. لكل رقم أعمال 1,000 رد مجاني في الشهر، ثم تحتسب Meta رسمًا على كل رد يصل، بحسب دولة العميل: 0.0036 دولار لمصر و0.0107 دولار للسعودية حين راجعت الأسعار في 23 ديسمبر 2026. ولا رسوم كهذه على شات بوت في موقعك. والجدول الكامل مع حاسبة في [دليل التكلفة](/guides/whatsapp-ai-chatbot-cost/).",
        ),
      },
      {
        id: "what-to-prepare",
        q: l("What do I need to have ready before we start?", "ما الذي ينبغي أن أجهّزه قبل أن نبدأ؟"),
        a: l(
          "Less than most people expect. Bring twenty or thirty real questions from customers, the pages or files that hold the answers, and one question the chatbot must never get wrong. If the content is thin or contradicts itself, we find that in the first days, and it is better to find it then. You can send all of this through the [short brief](/start/?need=chatbot).",
          "أقل مما تتوقع: عشرون أو ثلاثون سؤالًا حقيقيًا من عملائك، والصفحات أو الملفات التي فيها الإجابات، وسؤال واحد لا يجوز أن يخطئ فيه الشات بوت. وإن كان المحتوى ناقصًا أو متناقضًا فسيظهر ذلك في الأيام الأولى، وهذا أفضل وقت لاكتشافه. ويمكنك إرسال ذلك كله عبر [ملخص المشروع القصير](/start/?need=chatbot).",
        ),
      },
      {
        id: "two-languages",
        q: l("Can one chatbot handle both Arabic and English?", "هل يكفي شات بوت واحد للعربية والإنجليزية؟"),
        a: l(
          "Yes. One chatbot answers in the language of the question, from the same source, so the two versions can't drift apart. What doubles is the checking: a chatbot that is right in English can still be wrong in Arabic. That is why I write a separate set of Arabic questions. In my largest test suite, 248 of the 399 cases are in Arabic.",
          "نعم. يجيب شات بوت واحد بلغة السؤال ومن المصدر نفسه، فلا تختلف النسختان مع الوقت. لكن الاختبار هو الذي يتضاعف، فقد يصيب بالإنجليزية ويخطئ بالعربية، ولذلك أكتب أسئلة عربية مستقلة. وفي أكبر مجموعة اختبار بنيتها 248 حالة بالعربية من أصل 399.",
        ),
      },
    ],
  },
  {
    slug: "company-data-assistants",
    need: "data",
    order: 2,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("Company data assistants", "مساعد لبيانات الشركة"),
    meta: {
      title: l("AI Assistants for Company Data (RAG) · Mohamed Hatem", "مساعد ذكاء اصطناعي يجيب من بيانات شركتك · محمد حاتم"),
      description: l(
        "An internal assistant that answers from your documents and databases in Arabic and English, respects permissions, and says so when it does not know.",
        "مساعد داخلي يجيب موظفيك من مستندات الشركة وقواعد بياناتها بالعربية والإنجليزية، ويلتزم بالصلاحيات، ويصرّح بأنه لا يعرف حين لا يجد الإجابة.",
      ),
    },
    h1: l("An AI assistant that answers from your company's documents and data", "مساعد ذكي يجيب من مستندات شركتك وبياناتها"),
    answer: l(
      "I build internal assistants that answer your staff from the company's own documents and databases, in Arabic and English, show where each answer came from and say so when they don't know. For Al Majed Oud I built one, from the data pipeline to the interface: every figure came from the company's data, and 399 test cases checked it.",
      "أبني مساعدات داخلية تجيب موظفيك من مستندات الشركة وقواعد بياناتها بالعربية والإنجليزية، وتعرض مصدر كل إجابة، وتصرّح بأنها لا تعرف حين لا تعرف. وقد بنيتُ مساعدًا كهذا لشركة الماجد للعود، من خط البيانات إلى الواجهة: كان كل رقم فيه من بيانات الشركة، وتختبره 399 حالة.",
    ),
    card: l(
      "Your staff ask in Arabic or English. The answer comes from your documents or database, with its source.",
      "يسأل موظفوك بالعربية أو الإنجليزية، وتأتي الإجابة من مستنداتك أو قاعدة بياناتك مع مصدرها.",
    ),
    serviceType: l("Internal AI assistant development (RAG and text-to-SQL)", "تطوير مساعدات ذكاء اصطناعي داخلية (RAG وتحويل السؤال إلى SQL)"),
    fits: [
      l("Staff wait for an analyst, or open five reports, to get one number.", "ينتظر موظفوك محلل بيانات، أو يفتحون خمسة تقارير، للوصول إلى رقم واحد."),
      l("Policies and procedures exist, but nobody finds the right page.", "السياسات والإجراءات مكتوبة، لكن لا أحد يصل إلى الصفحة الصحيحة."),
      l("Your team works in Arabic while the systems and reports are in English.", "يعمل فريقك بالعربية، والأنظمة والتقارير بالإنجليزية."),
    ],
    doesNotFit: [
      l("One report, read by three people, answers it. Improve the report.", "تقرير واحد يقرؤه ثلاثة أشخاص يكفي. حسّن التقرير."),
      l("The data itself is disputed. Agree on the numbers first ([data engineering](/services/data-engineering/) can help); an assistant would only repeat the dispute faster.", "الأرقام نفسها محل خلاف. اتفقوا عليها أولًا ([هندسة البيانات](/services/data-engineering/) تساعد في ذلك)، فالمساعد سيكرر الخلاف أسرع فقط."),
    ],
    deliverables: [
      {
        name: l("Answers with their source", "إجابات مع مصادرها"),
        text: l("The figure or the paragraph, and the table or document it came from.", "الرقم أو الفقرة، ومعهما الجدول أو المستند الذي أُخذا منه."),
      },
      {
        name: l("A safe path to your data", "مسار آمن إلى بياناتك"),
        text: l(
          "Read-only access, usually to a copy, so a question can never change a record or slow a live system.",
          "قراءة فقط، ومن نسخة من البيانات غالبًا، فلا يغيّر سؤالٌ سجلًا ولا يُبطئ نظامًا يعمل.",
        ),
      },
      {
        name: l("Company sign-in", "الدخول بحساب الشركة"),
        text: l("Staff use the account they already have, and see only what they are allowed to see.", "يدخل الموظف بحسابه الحالي، ولا يرى إلا ما هو مسموح له به."),
      },
      {
        name: l("An interface your staff will use", "واجهة يستخدمها موظفوك"),
        text: l("A right-to-left chat with charts and follow-up questions, on a computer and a phone.", "محادثة من اليمين إلى اليسار، فيها رسوم بيانية وأسئلة متابعة، على الحاسوب والجوال."),
      },
      {
        name: l("A view for whoever runs it", "لوحة لمن يديره"),
        text: l("Tests before each release, a trace of every answer, and the ones users marked as wrong.", "اختبارات قبل كل إصدار، وتتبّع لكل إجابة، وقائمة بما علّم عليه المستخدمون بأنه خطأ."),
      },
    ],
    proofs: [
      {
        case: "almajed-sales-assistant",
        fact: fact(
          "For Al Majed Oud, a Saudi oud and fragrance house, I was the only AI engineer of an Arabic-first assistant for its staff. It went into production in June 2026 and was delivered and handed over in August 2026, passing its 155-case release gate at 155/155.",
          "لشركة الماجد للعود، وهي دار سعودية للعود والعطور، كنتُ مهندس الذكاء الاصطناعي الوحيد لمساعد داخلي بالعربية أولًا. دخل بيئة الإنتاج في يونيو 2026، وسُلِّم في أغسطس 2026 بعد أن اجتاز بوابة الإصدار بنتيجة 155/155.",
          "mohamed",
        ),
      },
      {
        case: "arabsstock-assistant",
        fact: fact(
          "At ArabsStock I built search by meaning and by visual similarity over millions of photos, videos and vector graphics.",
          "في ArabsStock بنيتُ بحثًا بالمعنى وبالتشابه البصري في ملايين الصور ومقاطع الفيديو والرسوم المتجهية.",
          "cv",
          "linkedin",
        ),
      },
    ],
    needFromYou: {
      discover: l("Thirty questions your staff ask today, and who answers them now.", "ثلاثون سؤالًا يطرحها موظفوك اليوم، ومن يجيب عنها الآن."),
      design: l("Who may see what, by role or by branch.", "من يحق له أن يرى ماذا، بحسب الدور أو الفرع."),
      build: l("Sample documents, or a description of the tables and what each column means.", "نماذج من المستندات، أو وصف للجداول ومعنى كل عمود فيها."),
      connect: l("Read access to the data and someone from IT for sign-in.", "صلاحية قراءة للبيانات، وشخص من تقنية المعلومات لإعداد الدخول."),
      test: l("The correct answer to each test question, from someone who owns the number.", "الإجابة الصحيحة عن كل سؤال اختبار، من الشخص المسؤول عن الرقم."),
      launch: l("A first group of users, before everyone else.", "مجموعة أولى من المستخدمين قبل الجميع."),
      handover: l("The team that will look after it.", "الفريق الذي سيتولى متابعته."),
    },
    costFactors: [
      { name: l("The state of the data", "حالة البيانات"), text: l("Clean tables and typed documents are quick. Scans, duplicates and unnamed columns are not.", "الجداول النظيفة والمستندات النصية سريعة، بخلاف الصور الممسوحة والتكرار والأعمدة بلا وصف.") },
      { name: l("Kinds of question", "أنواع الأسئلة"), text: l("Sales alone is one subject. Stock, staff, customers and loyalty are four more.", "المبيعات موضوع واحد، والمخزون والموظفون والعملاء والولاء أربعة أخرى.") },
      { name: l("Permissions", "الصلاحيات"), text: l("One rule for everyone, or different answers for each role and branch.", "قاعدة واحدة للجميع، أو إجابات تختلف بحسب الدور والفرع.") },
      { name: l("How fresh it must be", "حداثة البيانات"), text: l("A nightly copy is simpler than one that follows sales through the day.", "النسخة الليلية أبسط من نسخة تتابع المبيعات خلال اليوم.") },
      { name: l("Where it lives", "مكان استخدامه"), text: l("Its own page, or inside an app your staff already use.", "صفحة مستقلة، أو داخل تطبيق يستخدمه موظفوك.") },
    ],
    related: { services: ["private-arabic-ai", "ai-chatbots"], guides: ["rag-or-text-to-sql", "arabic-rag"] },
    body: {
      en: [
        { type: "h2", id: "two-kinds", text: "Two kinds of question, two ways to answer" },
        {
          type: "table",
          caption: "What the answer looks like decides how it is found",
          head: ["The question", "The answer is", "How it is found"],
          rows: [
            ["How much did the Riyadh branch sell in Ramadan?", "A number", "A query on the database"],
            ["How many days' notice does a supplier contract need?", "A paragraph", "A search in the documents (RAG)"],
            ["Did last month's discount follow our discount policy?", "Both", "The query, then the policy"],
          ],
        },
        { type: "p", text: "**RAG in three sentences.** The documents are cut into passages and indexed. A question first finds the few passages that match it. The model then writes an answer from those passages and names them, so a reader can check." },
        { type: "p", text: "How to choose between the two, with ten example questions, is in the guide [RAG or text-to-SQL](/guides/rag-or-text-to-sql/)." },
        { type: "h2", id: "see-it", text: "Change the data, watch the answer" },
        { type: "p", text: "Edit a price in the table and ask again. Then ask something the table can't answer. This is the behaviour your staff should get." },
        { type: "widget", id: "grounded-demo" },
        { type: "h2", id: "safe-numbers", text: "What stands between a question and a wrong number" },
        { type: "p", text: "A wrong number that looks right is worse than no answer. In the Al Majed Oud assistant, these limits applied to every query:" },
        {
          type: "list",
          items: [
            "**Read only, one statement at a time.** Nothing it writes can change data.",
            "**A list of allowed tables** for each subject.",
            "**A limit on rows and on time,** so one question can't block the rest.",
            "**No figure the query did not return.** The model writes the sentence. It never supplies the number.",
            "**A question back when something is missing.** With no period given, it asks for one.",
          ],
        },
        { type: "h2", id: "arabic-data", text: "Arabic names and dates" },
        { type: "p", text: "This is where imported tools break. One Arabic name has several correct spellings, and the same person may appear in Latin letters in another system. At Al Majed Oud names were found by meaning and by letters together, in both scripts. Hijri dates were understood, so \"Ramadan 2026\" or \"last Eid\" needed no conversion, and the week followed the local weekend." },
        { type: "h2", id: "catalogue-search", text: "When people search instead of asking" },
        { type: "p", text: "Sometimes the right product is better search, not a chat: a catalogue, an archive or a photo library where people describe what they want in their own words. That is the ArabsStock work: [search by meaning and by picture](/work/arabsstock-assistant/) over millions of files. Finding items has [a page of its own](/services/ai-search/)." },
      ],
      ar: [
        { type: "h2", id: "two-kinds", text: "نوعان من الأسئلة، وطريقتان للإجابة" },
        {
          type: "table",
          caption: "شكل الإجابة هو الذي يحدد طريقة الوصول إليها",
          head: ["السؤال", "الإجابة", "طريقة الوصول إليها"],
          rows: [
            ["كم باع فرع الرياض في رمضان؟", "رقم", "استعلام في قاعدة البيانات"],
            ["كم مدة الإشعار في عقد المورّد؟", "فقرة", "بحث في المستندات (RAG)"],
            ["هل التزم خصم الشهر الماضي بسياسة الخصومات؟", "كلاهما", "الاستعلام، ثم السياسة"],
          ],
        },
        { type: "p", text: "**ما RAG؟** تُقسَّم المستندات إلى مقاطع وتُفهرَس. ثم يُبحث لكل سؤال عن المقاطع الأقرب إليه. وبعدها يكتب النموذج الإجابة من هذه المقاطع ويسمّيها، فيستطيع القارئ التحقق منها." },
        { type: "p", text: "وتجد طريقة الاختيار بينهما، مع عشرة أسئلة مصنّفة، في دليل [RAG أم SQL](/guides/rag-or-text-to-sql/)." },
        { type: "h2", id: "see-it", text: "غيّر البيانات وشاهد الإجابة" },
        { type: "p", text: "عدّل سعرًا في الجدول ثم أعد السؤال، واسأل بعدها عن شيء لا يوجد في الجدول. هذا هو السلوك الذي ينبغي أن يجده موظفوك." },
        { type: "widget", id: "grounded-demo" },
        { type: "h2", id: "safe-numbers", text: "ما الذي يحول بين السؤال والرقم الخاطئ؟" },
        { type: "p", text: "الرقم الخاطئ الذي يبدو صحيحًا أسوأ من غياب الإجابة. وفي مساعد الماجد للعود كان كل استعلام يخضع لهذه القيود:" },
        {
          type: "list",
          items: [
            "**قراءة فقط، وجملة واحدة في كل مرة،** فلا يستطيع تغيير البيانات.",
            "**قائمة بالجداول المسموح بها** لكل موضوع.",
            "**حد لعدد الصفوف وللوقت،** فلا يعطّل سؤالٌ واحد بقية الأسئلة.",
            "**لا رقم لم يُرجعه الاستعلام.** يكتب النموذج الجملة، ولا يأتي بالرقم من عنده.",
            "**يسأل حين ينقصه شيء.** إن خلا السؤال من الفترة الزمنية طلب تحديدها.",
          ],
        },
        { type: "h2", id: "arabic-data", text: "الأسماء العربية والتواريخ الهجرية" },
        { type: "p", text: "هنا تتعثر الأدوات الجاهزة. فللاسم العربي الواحد أكثر من كتابة صحيحة، وقد يظهر صاحبه بحروف لاتينية في نظام آخر. وفي مساعد الماجد للعود كان البحث عن الاسم بالمعنى وبالحروف معًا، وبالكتابتين. وكان يفهم التاريخ الهجري، فلا يحتاج سؤال عن «رمضان 2026» أو «العيد الماضي» إلى تحويل، ويراعي عطلة نهاية الأسبوع المحلية." },
        { type: "h2", id: "catalogue-search", text: "حين يبحث الناس ولا يسألون" },
        { type: "p", text: "قد يكون الحل بحثًا أفضل لا محادثة: قائمة منتجات أو أرشيفًا أو مكتبة صور يصف فيها المستخدم ما يريده بكلماته. وهذا ما بنيته في ArabsStock: [بحث بالمعنى وبالصورة](/work/arabsstock-assistant/) في ملايين الملفات. وللبحث [صفحة مستقلة](/services/ai-search/)." },
      ],
    },
    faqs: [
      {
        id: "sales-figures",
        q: l("Can it read our sales figures correctly?", "هل يقرأ أرقام مبيعاتنا قراءة صحيحة؟"),
        a: l(
          "Yes, when the figure comes from a query and not from the model. The work is in the definitions: does \"sales\" include returns, tax and online orders? We write those down with the person who owns the report, then test the assistant against figures already verified. Al Majed Oud's assistant has 399 such cases, and a failed release gate stops the release.",
          "نعم، ما دام الرقم يأتي من استعلام لا من النموذج. والعمل الحقيقي في التعريفات: هل تشمل «المبيعات» المرتجعات والضريبة وطلبات المتجر الإلكتروني؟ نكتب ذلك مع المسؤول عن التقرير، ثم نختبر المساعد على أرقام سبق التحقق منها. ولمساعد الماجد للعود 399 حالة من هذا النوع، ولم يُنشر إصدار لم يجتز بوابته.",
        ),
      },
      {
        id: "chatgpt-enough",
        q: l("Do we need a custom assistant, or is a ChatGPT business plan enough?", "هل نحتاج إلى مساعد مخصص أم يكفي اشتراك ChatGPT للشركات؟"),
        a: l(
          "If staff mostly need help with writing, or with files they can already open, and your rules allow an outside service, a ready-made plan is probably enough. Try it first. A custom assistant earns its cost when the answer must be one exact figure from your database, when each role may see different things, or when it has to live inside your own system.",
          "إن كان موظفوك يحتاجون غالبًا إلى مساعدة في الكتابة، أو في ملفات يستطيعون فتحها أصلًا، وكانت قواعد شركتك تسمح بخدمة خارجية، فالاشتراك الجاهز يكفي على الأرجح، فجرّبه أولًا. أما المساعد المخصص فيستحق تكلفته حين تكون الإجابة رقمًا واحدًا دقيقًا من قاعدة بياناتك، أو حين تختلف الصلاحيات من دور إلى آخر، أو حين يجب أن يعمل داخل نظامك.",
        ),
      },
      {
        id: "power-bi",
        q: l("Does it replace Power BI?", "هل يغني عن Power BI؟"),
        a: l(
          "No, they do different jobs. A dashboard is for the numbers you look at every morning. An assistant is for the question nobody built a report for. At Al Majed Oud, staff depended on analysts and Power BI reports for everyday numbers, so the assistant answers those questions directly, and its sales figures are built to match the company's financial reports.",
          "لا، فلكل منهما عمل مختلف. لوحة المعلومات للأرقام التي تنظر إليها كل صباح، والمساعد للسؤال الذي لم يُبنَ له تقرير. وفي الماجد للعود كان الموظفون يعتمدون على المحللين وتقارير Power BI في أرقامهم اليومية، فصار المساعد يجيب عن هذه الأسئلة مباشرة، وأرقام المبيعات فيه مبنية لتطابق التقارير المالية للشركة.",
        ),
      },
      {
        id: "prepare",
        q: l("What does our team have to prepare?", "ما الذي ينبغي لفريقنا أن يجهّزه؟"),
        a: l(
          "Three things. Read access to the data, or a sample of the documents. One person who knows what the columns or policies really mean. And a list of questions with answers you already trust. The list matters most: it becomes the test set, and it settles early what the assistant is for and what it is not for.",
          "ثلاثة أشياء: صلاحية قراءة للبيانات أو نموذج من المستندات، وشخص يعرف المعنى الحقيقي للأعمدة أو السياسات، وقائمة أسئلة إجاباتها موثوقة لديكم. والقائمة أهم الثلاثة، لأنها تصبح فيما بعد مجموعة الاختبار، وتحسم منذ البداية ما الذي يجيب عنه المساعد وما الذي يعتذر عنه.",
        ),
      },
      {
        id: "see-other-data",
        q: l("Can one employee see another department's data through it?", "هل يستطيع موظف أن يرى بيانات قسم آخر من خلاله؟"),
        a: l(
          "Only if your own rules allow it. Permissions are checked before the data is read, not left to the model to remember. Each person signs in with a company account, and conversations belong to that person alone. If you need different answers for each branch or role, we write that rule down at the start, because it shapes the whole design.",
          "لا، إلا إذا سمحت قواعدكم بذلك. فالصلاحيات تُراجَع قبل قراءة البيانات، ولا يُترك أمرها لذاكرة النموذج. ويدخل كل موظف بحساب الشركة، ومحادثاته له وحده. وإن أردتم إجابات تختلف بحسب الفرع أو الدور، نكتب هذه القاعدة من البداية لأنها تؤثر في التصميم كله.",
        ),
      },
    ],
  },
  {
    slug: "ai-agents",
    need: "agent",
    order: 3,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("AI agents", "وكلاء الذكاء الاصطناعي"),
    meta: {
      title: l("AI Agent Development with Human Approval · Mohamed Hatem", "تطوير وكلاء الذكاء الاصطناعي للشركات · محمد حاتم"),
      description: l(
        "AI agents that look things up, book, file and update in your systems, with clear limits, human approval and tests. In Arabic and English.",
        "وكلاء ذكاء اصطناعي يبحثون ويحجزون ويسجّلون الطلبات في أنظمتك، بحدود واضحة وموافقة بشرية واختبارات، بالعربية والإنجليزية.",
      ),
    },
    h1: l("AI agents that do the work, and ask before they change anything", "وكيل ذكاء اصطناعي ينفّذ المهام، ولا يغيّر شيئًا قبل موافقتك"),
    answer: l(
      "An AI agent takes steps in your systems: it looks up an order, files a request, books a room. I build agents with clear limits, in Arabic and English. Each one has a fixed list of tools, asks before it changes anything, and is tested on real cases before release. At ArabsStock I built an assistant with 14 of them.",
      "وكيل الذكاء الاصطناعي ينفّذ خطوات في أنظمتك: يبحث عن طلب، ويسجّل معاملة، ويحجز قاعة. أبني وكلاء بحدود واضحة، بالعربية والإنجليزية: لكل وكيل قائمة أدوات محددة، ويستأذن قبل أن يغيّر شيئًا، ويُختبر على حالات حقيقية قبل إطلاقه. وقد بنيتُ في ArabsStock مساعدًا يضم 14 وكيلًا.",
    ),
    card: l(
      "Looks things up, books and files in your systems, and asks for approval before it changes anything.",
      "يبحثون ويحجزون ويسجّلون الطلبات في أنظمتك، ويطلبون الموافقة قبل أن يغيّروا شيئًا.",
    ),
    serviceType: l("AI agent development", "تطوير وكلاء الذكاء الاصطناعي"),
    fits: [
      l("Staff copy the same information between systems all day.", "ينقل موظفوك المعلومات نفسها بين الأنظمة طوال اليوم."),
      l("Requests arrive as free text, and someone has to read each one before acting.", "تصلك الطلبات نصوصًا حرة، ولا بد أن يقرأ أحدٌ كلًّا منها قبل التصرف."),
      l("You already have an agent that shines in a demo and fails with real users.", "لديك وكيل يبهر في العرض ويتعثّر مع المستخدمين الحقيقيين."),
    ],
    doesNotFit: [
      l("The steps never change. A plain automation is cheaper and easier to predict.", "الخطوات ثابتة لا تتغير. الأتمتة العادية أرخص وأسهل توقعًا."),
      l("Nobody can say what a correct result looks like. Settle that first.", "لا أحد يستطيع وصف النتيجة الصحيحة. احسموا ذلك أولًا."),
    ],
    deliverables: [
      {
        name: l("A written job description", "وصف وظيفي مكتوب للوكيل"),
        text: l("What the agent may do, what it may not, and when it must stop and ask.", "ما يجوز له أن يفعله، وما لا يجوز، ومتى يجب أن يتوقف ويسأل."),
      },
      {
        name: l("Tools with limits", "أدوات لها حدود"),
        text: l("One small tool for each action, with its own checks. No open door into your systems.", "أداة صغيرة لكل إجراء، لها ضوابطها، بلا باب مفتوح على أنظمتك."),
      },
      {
        name: l("An approval step", "خطوة موافقة"),
        text: l("The agent shows what it is about to do. A person confirms, edits or cancels.", "يعرض الوكيل ما ينوي فعله، ثم يؤكده شخص أو يعدّله أو يلغيه."),
      },
      {
        name: l("A record of every step", "سجل لكل خطوة"),
        text: l("What it read, which tool it called and what came back, so a mistake can be traced to its cause.", "ما قرأه، والأداة التي استدعاها، وما عاد منها، فيمكن تتبّع أي خطأ إلى سببه."),
      },
      {
        name: l("Tests that block a bad release", "اختبارات توقف الإصدار السيئ"),
        text: l("Real cases, run before every change. If they fail, the change does not go out.", "حالات حقيقية تُشغَّل قبل كل تعديل، فإن فشلت لم يُنشر التعديل."),
      },
    ],
    proofs: [
      {
        case: "arabsstock-assistant",
        fact: fact(
          "The ArabsStock Assistant: 14 specialised agents for search, image generation, database operations and content moderation, with evaluation of accuracy and routing in production.",
          "مساعد ArabsStock: 14 وكيلًا متخصصًا للبحث وتوليد الصور وعمليات قاعدة البيانات ومراجعة المحتوى، مع تقييم الدقة والتوجيه في بيئة الإنتاج.",
          "cv",
          "linkedin",
        ),
      },
      {
        case: "sta-tourism-assistants",
        fact: fact(
          "As AI Team Lead at Globant, I lead the AI engineering of one agent for the Saudi Tourism Authority: 96 tools, 27 of them visible to visitors, and every booking or order waits for the user's confirmation.",
          "بصفتي قائد فريق ذكاء اصطناعي في Globant، أقود هندسة الذكاء الاصطناعي لوكيل واحد للهيئة السعودية للسياحة: 96 أداة، منها 27 متاحة للزوار، ولا يُنفَّذ أي حجز أو طلب إلا بعد تأكيد المستخدم.",
          "mohamed",
        ),
      },
      {
        case: "almajed-sales-assistant",
        fact: fact(
          "In the Al Majed Oud assistant a router sent each question to one of 9 agents, and each agent wrote its SQL through a layer of guardrails.",
          "في مساعد الماجد للعود كان موجّه يحيل كل سؤال إلى واحد من 9 وكلاء، ويكتب كل وكيل استعلامات SQL عبر حواجز حماية.",
          "mohamed",
        ),
      },
    ],
    needFromYou: {
      discover: l("Someone who does the job today, to show me the odd cases.", "شخص يؤدي هذا العمل اليوم، ليريني الحالات غير المعتادة."),
      design: l("Who approves which action, and what needs no approval.", "من يوافق على أي إجراء، وما الذي لا يحتاج إلى موافقة."),
      build: l("The rules people follow now, including the unwritten ones.", "القواعد المتبعة الآن، ومنها غير المكتوبة."),
      connect: l("Access to each system, in a test copy where there is one.", "الوصول إلى كل نظام، وفي نسخة تجريبية إن وُجدت."),
      test: l("Past cases with the right outcome, easy and awkward.", "حالات سابقة مع نتيجتها الصحيحة، السهل منها والمربك."),
      launch: l("A small group to use it first.", "مجموعة صغيرة تستخدمه أولًا."),
      handover: l("An owner who reads the records now and then.", "مسؤول يراجع السجلات من حين إلى آخر."),
    },
    costFactors: [
      { name: l("Systems to connect", "الأنظمة المطلوب ربطها"), text: l("One with a good API is quick. An old one without an API can be most of the work.", "نظام واحد له API جيدة عمل سريع، ونظام قديم بلا API قد يكون معظم العمل.") },
      { name: l("Number of actions", "عدد الإجراءات"), text: l("Three actions done well beat thirty that nobody trusts.", "ثلاثة إجراءات متقنة خير من ثلاثين لا يثق بها أحد.") },
      { name: l("Approvals", "الموافقات"), text: l("One person confirming, or several levels with different rights.", "شخص واحد يؤكد، أو مستويات متعددة بصلاحيات مختلفة.") },
      { name: l("What can go wrong", "ما قد يحدث من خطأ"), text: l("An action you can undo needs less protection than one you can't.", "الإجراء الذي يمكن التراجع عنه يحتاج إلى حماية أقل من غيره.") },
    ],
    related: { services: ["company-data-assistants", "ai-chatbots"], guides: ["multi-agent-design", "test-arabic-chatbot"] },
    body: {
      en: [
        { type: "h2", id: "good-job", text: "A good job for an agent, and a bad one" },
        {
          type: "table",
          caption: "Where an agent helps and where something simpler wins",
          head: ["The job", "Better with", "Why"],
          rows: [
            ["Read a supplier's email, find the order, draft the reply", "An agent", "The text is different every time"],
            ["Answer \"where is my order?\"", "An agent or a chatbot", "One lookup, no change to any record"],
            ["Send an invoice on the first of the month", "[Plain automation](/services/business-automation/)", "The steps never change"],
            ["Approve a refund above your limit", "A person", "The judgement is the job. The agent can prepare the file"],
          ],
        },
        { type: "h2", id: "approval", text: "It asks before it changes anything" },
        { type: "p", text: "Reading is free. Changing needs a yes. In the [Saudi Tourism Authority assistants](/work/sta-tourism-assistants/), whose AI engineering I lead at Globant, no booking or order goes through until the user confirms it. A visitor can also never reach the tools or data meant for staff." },
        { type: "p", text: "The same rule fits an invoice, a leave request or a price change: the agent fills in the form, and a person sends it." },
        { type: "h2", id: "one-or-many", text: "One agent or several?" },
        { type: "p", text: "Several agents are not better by themselves. I have worked on both kinds, and the job decided:" },
        {
          type: "table",
          caption: "Three systems, three shapes",
          head: ["System", "Shape", "Reason"],
          rows: [
            ["Saudi Tourism Authority, at Globant", "One agent, 96 tools", "Two audiences, one set of rules on who may use what"],
            ["Al Majed Oud", "A router and 9 specialists", "Each subject has its own tables and its own definitions"],
            ["ArabsStock", "14 agents", "Very different jobs: search, images, data, moderation"],
          ],
        },
        { type: "widget", id: "agent-graph" },
        { type: "h2", id: "rescue", text: "When an agent works in the demo and fails with real users" },
        {
          type: "list",
          ordered: true,
          items: [
            "Read the conversations that failed, not the ones that were shown.",
            "Turn them into test cases with a known right outcome.",
            "Find the layer at fault: the instructions, the search, a tool or the data.",
            "Fix one layer at a time and run every case again.",
            "Keep the cases as a gate, so the same failure can't come back.",
          ],
        },
        { type: "p", text: "I published a small tool for the judging step: [staged-llm-evaluator](/#projects) grades answers in stages, and plain code, not the model, computes the verdict. If your agent is already in use, start with [an audit](/services/llm-evaluation/)." },
      ],
      ar: [
        { type: "h2", id: "good-job", text: "عمل يناسب الوكيل، وعمل لا يناسبه" },
        {
          type: "table",
          caption: "أين يفيد الوكيل، وأين يكفي ما هو أبسط",
          head: ["العمل", "الأنسب", "السبب"],
          rows: [
            ["قراءة رسالة مورّد والعثور على الطلب وصياغة الرد", "وكيل", "النص يختلف كل مرة"],
            ["الإجابة عن «أين طلبي؟»", "وكيل أو شات بوت", "بحث واحد لا يغيّر أي سجل"],
            ["إرسال فاتورة في أول كل شهر", "[أتمتة عادية](/services/business-automation/)", "الخطوات ثابتة"],
            ["الموافقة على استرداد يتجاوز الحد المسموح", "إنسان", "القرار هو العمل نفسه، وللوكيل أن يجهّز الملف"],
          ],
        },
        { type: "h2", id: "approval", text: "يستأذن قبل أن يغيّر شيئًا" },
        { type: "p", text: "القراءة متاحة، والتغيير يحتاج إلى موافقة. وفي [مساعدَي الهيئة السعودية للسياحة](/work/sta-tourism-assistants/)، وأنا أقود هندسة الذكاء الاصطناعي فيهما ضمن عملي في Globant، لا يُنفَّذ حجز ولا طلب إلا بعد تأكيد المستخدم، ولا يصل الزائر أبدًا إلى أدوات الموظفين أو بياناتهم." },
        { type: "p", text: "وتصلح القاعدة نفسها لفاتورة أو طلب إجازة أو تعديل سعر: يملأ الوكيل النموذج، ويرسله إنسان." },
        { type: "h2", id: "one-or-many", text: "وكيل واحد أم عدة وكلاء؟" },
        { type: "p", text: "كثرة الوكلاء ليست ميزة في ذاتها. عملتُ على النوعين، وكانت طبيعة العمل هي التي تحسم:" },
        {
          type: "table",
          caption: "ثلاثة أنظمة بثلاثة أشكال",
          head: ["النظام", "الشكل", "السبب"],
          rows: [
            ["الهيئة السعودية للسياحة، ضمن عملي في Globant", "وكيل واحد و96 أداة", "جمهوران، وقواعد واحدة لمن يستخدم ماذا"],
            ["الماجد للعود", "موجّه و9 وكلاء متخصصين", "لكل موضوع جداوله وتعريفاته"],
            ["ArabsStock", "14 وكيلًا", "أعمال شديدة الاختلاف: بحث وصور وبيانات ومراجعة محتوى"],
          ],
        },
        { type: "widget", id: "agent-graph" },
        { type: "h2", id: "rescue", text: "حين ينجح الوكيل في العرض ويفشل مع المستخدمين" },
        {
          type: "list",
          ordered: true,
          items: [
            "نقرأ المحادثات التي فشلت، لا تلك التي عُرضت.",
            "نحوّلها إلى حالات اختبار نعرف نتيجتها الصحيحة.",
            "نحدد موضع الخلل: التعليمات أم البحث أم إحدى الأدوات أم البيانات.",
            "نصلح موضعًا واحدًا في كل مرة، ثم نعيد الحالات كلها.",
            "نُبقي هذه الحالات بوابةً قبل كل إصدار، فلا يعود الخلل نفسه.",
          ],
        },
        { type: "p", text: "ونشرتُ أداة صغيرة لخطوة الحكم على الإجابات: [staged-llm-evaluator](/#projects)، تقيّم الإجابات على مراحل، ثم تحسب شيفرة عادية الحكم النهائي، لا النموذج. وإن كان وكيلك يعمل اليوم، فابدأ [باختباره وإصلاحه](/services/llm-evaluation/)." },
      ],
    },
    faqs: [
      {
        id: "chatbot-or-agent",
        q: l("What is the difference between a chatbot and an AI agent?", "ما الفرق بين الشات بوت ووكيل الذكاء الاصطناعي؟"),
        a: l(
          "A chatbot talks: it finds an answer and writes it. An agent also acts: it can look up an order, fill in a request or change a booking through the tools you give it. Many products are both, a chat window with a few safe actions behind it. The more an agent can change, the more limits, approvals and tests it needs.",
          "الشات بوت يتحدث: يجد الإجابة ويكتبها. والوكيل يتصرف أيضًا: يبحث عن طلب، أو يملأ نموذجًا، أو يغيّر حجزًا عبر الأدوات التي تمنحه إياها. وكثير من المنتجات يجمع بينهما: نافذة محادثة خلفها إجراءات قليلة آمنة. وكلما زاد ما يستطيع الوكيل تغييره، زادت حاجته إلى الحدود والموافقات والاختبارات.",
        ),
      },
      {
        id: "acts-alone",
        q: l("Can an agent act by itself, or does someone approve first?", "هل ينفّذ الوكيل بنفسه أم يوافق أحد أولًا؟"),
        a: l(
          "You decide, action by action. I suggest starting with approval on everything that changes a record, sends a message or costs money, and no approval for reading. After some weeks the records show which actions were never corrected, and those can run alone if you want. It is easy to remove an approval later. It is hard to win back trust after a wrong booking.",
          "القرار لك في كل إجراء على حدة. وأقترح أن نبدأ بالموافقة على كل ما يغيّر سجلًا أو يرسل رسالة أو يكلّف مالًا، مع ترك القراءة حرة. وبعد أسابيع تُظهر السجلات أي الإجراءات لم يحتج إلى تصحيح قط، فيمكن أن يعمل وحده إن أردت. فإلغاء الموافقة لاحقًا سهل، أما استعادة الثقة بعد حجز خاطئ فصعبة.",
        ),
      },
      {
        id: "fix-existing",
        q: l("Our agent works in demos but fails with real users. Can you fix it?", "وكيلنا ينجح في العرض ويفشل مع المستخدمين. هل يمكنك إصلاحه؟"),
        a: l(
          "That is often a better place to start than a new build. I need the failed conversations, access to the code and one person who knows what the right result was. The first thing you get is a list of causes in plain words, ordered by how often they happen. Sometimes the honest finding is that the data or the scope is the problem, not the model.",
          "هذه في الغالب بداية أفضل من البناء من الصفر. أحتاج إلى المحادثات التي فشلت، والوصول إلى الشيفرة، وشخص يعرف النتيجة الصحيحة. وأول ما تستلمه قائمة بالأسباب بلغة واضحة، مرتبة بحسب تكرارها. وقد تكون الخلاصة الصادقة أن المشكلة في البيانات أو في نطاق العمل، لا في النموذج.",
        ),
      },
      {
        id: "what-it-did",
        q: l("How will we know what the agent did?", "كيف نعرف ما الذي فعله الوكيل؟"),
        a: l(
          "Every request leaves a trace: the question, the steps, each tool called, what came back, how long it took and what it cost. For Al Majed Oud I set this up with Langfuse, beside a dashboard for request volume, speed, quality scores and answers that users disliked. When someone says \"it did something strange on Tuesday\", you can open that conversation and see why.",
          "يترك كل طلب أثرًا: السؤال، والخطوات، وكل أداة استُدعيت، وما عاد منها، والوقت والتكلفة. وقد أعددتُ ذلك للماجد للعود بأداة Langfuse، ومعها لوحة تعرض حجم الطلبات والسرعة ودرجات الجودة والإجابات التي لم تعجب المستخدمين. فإذا قال أحدهم: «تصرّف تصرفًا غريبًا يوم الثلاثاء»، فتحتَ المحادثة وعرفتَ السبب.",
        ),
      },
    ],
  },
  {
    slug: "private-arabic-ai",
    need: "private",
    order: 4,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("Private Arabic AI", "ذكاء اصطناعي على خوادمك"),
    meta: {
      title: l("On-Premise Arabic & English AI Agents · Mohamed Hatem", "ذكاء اصطناعي على خوادم شركتك بالعربية · محمد حاتم"),
      description: l(
        "Bilingual AI agents on models you host, on your own servers or cloud account. For GCC and Egyptian teams whose data must stay under their control.",
        "وكلاء ذكاء اصطناعي بالعربية والإنجليزية على نماذج تستضيفها شركتك، على خوادمها أو حسابها السحابي، لمن يجب أن تبقى بياناته تحت سيطرته.",
      ),
    },
    h1: l("Arabic and English AI agents on your own servers", "وكلاء ذكاء اصطناعي بالعربية والإنجليزية على خوادمك"),
    answer: l(
      "I build bilingual Arabic and English AI agents that run on-premise, on models your own team hosts, for companies in the GCC and Egypt whose data must stay under their control. At Wakeb Data I did this in production: Qwen models served with vLLM on NVIDIA A100 GPUs, behind a chatbot of 6 agents in both languages.",
      "أبني وكلاء ذكاء اصطناعي بالعربية والإنجليزية يعملون على خوادم شركتك، بنماذج يستضيفها فريقك، للشركات في الخليج ومصر التي يجب أن تبقى بياناتها تحت سيطرتها. وقد فعلتُ ذلك في بيئة الإنتاج في Wakeb Data: نماذج Qwen تعمل بمحرك vLLM على وحدات NVIDIA A100، ويعتمد عليها شات بوت من 6 وكلاء باللغتين.",
    ),
    card: l(
      "Arabic and English assistants on models you host, for data that has to stay under your control.",
      "مساعدات بالعربية والإنجليزية على نماذج تستضيفها أنت، لبيانات يجب أن تبقى تحت سيطرتك.",
    ),
    serviceType: l("Self-hosted (on-premise) AI agent development", "تطوير وكلاء ذكاء اصطناعي ذاتية الاستضافة"),
    fits: [
      l("Policy or a contract says the text must not reach an outside AI service.", "تنص سياسة أو عقد على ألا يصل النص إلى خدمة ذكاء اصطناعي خارجية."),
      l("You already run servers, or have a cloud account in the region you need.", "لديك خوادم تديرها، أو حساب سحابي في المنطقة التي تحتاجها."),
      l("Usage is steady enough to keep a GPU busy.", "الاستخدام منتظم بما يكفي لتشغيل وحدة GPU دون هدر."),
    ],
    doesNotFit: [
      l("You only want to spend less. For light use, a hosted model costs less than a GPU that waits.", "هدفك خفض التكلفة فقط. في الاستخدام الخفيف يكون النموذج المستضاف أرخص من وحدة GPU تنتظر."),
      l("Nobody can look after a server. Hosted in your own cloud account is the safer middle way.", "لا يوجد من يتابع خادمًا. الاستضافة في حسابك السحابي حل وسط أكثر أمانًا."),
    ],
    deliverables: [
      {
        name: l("A model chosen on your questions", "نموذج يُختار بأسئلتك"),
        text: l("Two or three open models, tested in Arabic and English on your own content. You see the results.", "نموذجان أو ثلاثة من النماذج المفتوحة تُختبر بالعربية والإنجليزية على محتواك، وترى النتائج."),
      },
      {
        name: l("The serving setup", "إعداد التشغيل"),
        text: l("The model on your GPUs, with versions, limits and a way back to the previous one.", "النموذج على وحدات GPU لديك، بإصدارات محددة وحدود واضحة وإمكانية الرجوع إلى الإصدار السابق."),
      },
      {
        name: l("The assistant or agents on top", "المساعد أو الوكلاء فوقه"),
        text: l("Search in your documents, tools and a right-to-left interface, on the same network.", "بحث في مستنداتك وأدوات وواجهة من اليمين إلى اليسار، على الشبكة نفسها."),
      },
      {
        name: l("Monitoring", "المراقبة"),
        text: l("Health checks, automatic restarts and an alert when answers slow down.", "فحوص دورية وإعادة تشغيل آلية وتنبيه حين تبطؤ الإجابات."),
      },
      {
        name: l("A runbook for your team", "دليل تشغيل لفريقك"),
        text: l("How to update a model, move a GPU, restore a backup and read the logs.", "كيف يُحدَّث النموذج، وتُنقل وحدة GPU، وتُستعاد النسخة الاحتياطية، وتُقرأ السجلات."),
      },
    ],
    proofs: [
      {
        case: "wakeb-bilingual-chatbot",
        fact: fact(
          "At Wakeb Data I owned the whole life of the models: vLLM setup, GPU allocation, versions, health checks and automated restarts across several production GPU servers.",
          "في Wakeb Data توليتُ دورة حياة النماذج كاملة: إعداد vLLM، وتوزيع وحدات GPU، والإصدارات، وفحوص السلامة، وإعادة التشغيل الآلية على عدة خوادم GPU في بيئة الإنتاج.",
          "cv",
          "linkedin",
        ),
      },
    ],
    needFromYou: {
      discover: l("Which data may leave the building, and which may not, in writing.", "أي البيانات يجوز أن يخرج وأيها لا يجوز، كتابةً."),
      design: l("Your network rules and who approves new software.", "قواعد الشبكة لديكم، ومن يوافق على البرامج الجديدة."),
      build: l("The GPU you have, or the limits for renting one.", "وحدة GPU المتاحة لديكم، أو حدود استئجار واحدة."),
      connect: l("An engineer from your side who can open ports and accounts.", "مهندس من طرفكم يستطيع فتح المنافذ والحسابات."),
      test: l("Real questions in Arabic, with answers you trust.", "أسئلة حقيقية بالعربية، إجاباتها موثوقة."),
      launch: l("A date when support staff are around, not a weekend.", "موعد يكون فيه فريق الدعم حاضرًا، لا في عطلة نهاية الأسبوع."),
      handover: l("The people who will run it, in the room from the first week.", "من سيتولى تشغيله، حاضرًا منذ الأسبوع الأول."),
    },
    costFactors: [
      { name: l("Hardware", "العتاد"), text: l("Owned, rented by the month, or still to be bought.", "مملوك، أو مستأجر بالشهر، أو لم يُشترَ بعد.") },
      { name: l("Size of the model", "حجم النموذج"), text: l("A smaller model that passes your tests is cheaper every day after.", "النموذج الأصغر الذي يجتاز اختباراتك يوفّر عليك كل يوم بعد ذلك.") },
      { name: l("People at the same moment", "المستخدمون في اللحظة نفسها"), text: l("Ten people and a thousand need very different machines.", "عشرة مستخدمين وألف يحتاجون إلى أجهزة مختلفة تمامًا.") },
      { name: l("How closed the network is", "مدى انغلاق الشبكة"), text: l("With no internet at all, every update has to be carried in.", "بلا إنترنت مطلقًا يجب نقل كل تحديث إلى الداخل يدويًا.") },
      { name: l("Who runs it later", "من يشغّله لاحقًا"), text: l("Training your engineers is part of the work.", "تدريب مهندسيك جزء من العمل.") },
    ],
    related: { services: ["company-data-assistants", "ai-agents"], guides: ["llm-gpu-calculator", "ai-data-law-saudi-egypt"] },
    body: {
      en: [
        { type: "h2", id: "three-places", text: "Three places a model can run" },
        {
          type: "table",
          caption: "From the least work to the most control",
          head: ["", "Outside service (API)", "Your cloud account", "Your own servers"],
          rows: [
            ["Your text goes to", "The provider", "A region you choose, under your account", "Nowhere outside your network"],
            ["You look after", "Nothing but the bill", "Access and settings", "GPUs, updates and monitoring"],
            ["You pay for", "Each request", "Each request, or reserved capacity", "The machine, busy or idle"],
            ["Choose it when", "Policy allows it", "Location matters, staff is short", "Nothing may leave"],
          ],
        },
        { type: "p", text: "Many teams end up with a mix: private documents on their own servers, and public questions on a hosted model. The assistant can choose by subject, and your rules decide which subject goes where." },
        { type: "h2", id: "on-the-server", text: "What runs on the server" },
        {
          type: "list",
          items: [
            "**An open model,** such as Qwen, chosen by test.",
            "**A serving engine.** I use vLLM, which lets many people share one GPU.",
            "**The assistant:** the agents, the search index over your documents, and the interface.",
            "**The records:** logs, traces and test results, which are company data too and stay with the rest.",
          ],
        },
        { type: "h2", id: "choose-model", text: "Choosing an open model for Arabic" },
        { type: "p", text: "Public rankings are mostly about English and exam questions. Your work is contracts, complaints and product names. So the choice is a small test: the same hundred questions from your content, asked in Arabic and English, and scored by someone who knows the answers. The smallest model that passes wins, because you pay for its size every hour." },
        { type: "h2", id: "keep-running", text: "What it takes to keep it running" },
        { type: "p", text: "The first answer is the easy part. A self-hosted model needs a plan for the night the server restarts, the week a new version is better in English and worse in Arabic, and the morning everyone logs in at nine. At [Wakeb Data](/work/wakeb-bilingual-chatbot/) that meant health checks, automated restarts, versioned models and GPU shares per service. The same list goes into your runbook. Already running models? See [LLM serving and MLOps](/services/mlops-llm-serving/)." },
        { type: "h2", id: "legal-questions", text: "Questions to take to your lawyer" },
        { type: "p", text: "I am an engineer, not a lawyer, and I don't call any setup compliant. These are the questions whose answers change the design:" },
        {
          type: "list",
          items: [
            "Does our text contain personal data, and whose?",
            "May it be processed outside the country, and under which conditions?",
            "Do we need a licence, a permit or a registration for that?",
            "How long may we keep conversations, and who may read them?",
            "What do our contracts with customers say about outside services?",
          ],
        },
        { type: "p", text: "Two dates are useful when you ask. Egypt's Personal Data Protection Law has been fully enforceable since 1 November 2026. In Saudi Arabia, draft changes opened for consultation on 6 October 2026 would require storage inside the Kingdom. They were not in force when the article below was written." },
        {
          type: "sources",
          items: [
            { label: "A&O Shearman: Egypt's data protection law, end of the grace period", href: "https://www.aoshearman.com/en/insights/ao-shearman-on-data/egypt-personal-data-protection-law-grace-period-ends-and-full-compliance-is-required", checked: "2026-12-23" },
            { label: "Securiti (a vendor): Saudi PDPL and the October 2026 draft", href: "https://securiti.ai/blog/ksa-pdpl-what-organizations-need-to-know/", checked: "2026-12-23" },
          ],
        },
      ],
      ar: [
        { type: "h2", id: "three-places", text: "أين يمكن أن يعمل النموذج؟" },
        {
          type: "table",
          caption: "من الأقل جهدًا إلى الأكثر تحكمًا",
          head: ["", "خدمة خارجية (API)", "حسابك السحابي", "خوادمك"],
          rows: [
            ["يذهب النص إلى", "مزوّد الخدمة", "منطقة تختارها ضمن حسابك", "لا يخرج من شبكتك"],
            ["أنت مسؤول عن", "الفاتورة فقط", "الصلاحيات والإعدادات", "وحدات GPU والتحديثات والمراقبة"],
            ["تدفع مقابل", "كل طلب", "كل طلب أو سعة محجوزة", "الجهاز، عمل أو لم يعمل"],
            ["اختره حين", "تسمح السياسة", "يهم الموقع ويقل الفريق", "لا يجوز أن يخرج شيء"],
          ],
        },
        { type: "p", text: "وتنتهي فرق كثيرة إلى مزيج منها: المستندات الخاصة على خوادمها، والأسئلة العامة على نموذج مستضاف. ويستطيع المساعد أن يختار بحسب الموضوع، وقواعدك هي التي تحدد أين يذهب كل موضوع." },
        { type: "h2", id: "on-the-server", text: "ما الذي يعمل على الخادم؟" },
        {
          type: "list",
          items: [
            "**نموذج مفتوح** مثل Qwen، يُختار بالاختبار.",
            "**محرك تشغيل.** أستخدم vLLM، وهو يتيح لعدد كبير من المستخدمين أن يتشاركوا وحدة GPU واحدة.",
            "**المساعد نفسه:** الوكلاء، وفهرس البحث في مستنداتك، والواجهة.",
            "**السجلات:** سجلات التشغيل والتتبّع ونتائج الاختبار، وهي بيانات شركتك أيضًا وتبقى مع غيرها.",
          ],
        },
        { type: "h2", id: "choose-model", text: "كيف تختار نموذجًا مفتوحًا يجيد العربية؟" },
        { type: "p", text: "معظم التصنيفات المنشورة عن الإنجليزية وأسئلة الامتحانات، أما عملك فعقود وشكاوى وأسماء منتجات. ولذلك يكون الاختيار باختبار صغير: مئة سؤال من محتواك، بالعربية والإنجليزية، يحكم على إجاباتها شخص يعرف الصواب. ويفوز أصغر نموذج يجتاز الاختبار، لأنك تدفع ثمن حجمه في كل ساعة." },
        { type: "h2", id: "keep-running", text: "ما الذي يحتاجه ليبقى يعمل؟" },
        { type: "p", text: "الإجابة الأولى هي الجزء السهل. أما النموذج الذي تستضيفه فيحتاج إلى خطة لليلة يُعاد فيها تشغيل الخادم، ولأسبوع يصدر فيه إصدار أفضل بالإنجليزية وأضعف بالعربية، ولصباح يدخل فيه الجميع في التاسعة. وفي [Wakeb Data](/work/wakeb-bilingual-chatbot/) كان ذلك يعني فحوص سلامة، وإعادة تشغيل آلية، وإصدارات مضبوطة للنماذج، وحصة من GPU لكل خدمة. والقائمة نفسها تدخل في دليل التشغيل الذي تستلمه. وإن كانت لديك نماذج تعمل، فانظر [تشغيل النماذج اللغوية](/services/mlops-llm-serving/)." },
        { type: "h2", id: "legal-questions", text: "أسئلة تطرحها على محاميك" },
        { type: "p", text: "أنا مهندس ولست محاميًا، ولا أصف أي نظام بأنه «متوافق مع القانون». لكن إجابات هذه الأسئلة تغيّر التصميم:" },
        {
          type: "list",
          items: [
            "هل في نصوصنا بيانات شخصية؟ ولمن؟",
            "هل تجوز معالجتها خارج البلد؟ وبأي شروط؟",
            "هل نحتاج إلى ترخيص أو تصريح أو تسجيل؟",
            "كم يجوز أن نحتفظ بالمحادثات؟ ومن يحق له قراءتها؟",
            "ماذا تقول عقودنا مع العملاء عن الخدمات الخارجية؟",
          ],
        },
        { type: "p", text: "ويفيدك تاريخان حين تسأل: أصبح قانون حماية البيانات الشخصية المصري واجب التطبيق بالكامل منذ 1 نوفمبر 2026. وفي السعودية طُرح في 6 أكتوبر 2026 مشروع تعديلات يشترط حفظ البيانات داخل المملكة، ولم يكن نافذًا حين كُتب المقال المذكور أدناه." },
        {
          type: "sources",
          items: [
            { label: "A&O Shearman: انتهاء المهلة الانتقالية لقانون حماية البيانات في مصر (بالإنجليزية)", href: "https://www.aoshearman.com/en/insights/ao-shearman-on-data/egypt-personal-data-protection-law-grace-period-ends-and-full-compliance-is-required", checked: "2026-12-23" },
            { label: "Securiti (شركة برمجيات): نظام حماية البيانات السعودي ومشروع أكتوبر 2026 (بالإنجليزية)", href: "https://securiti.ai/blog/ksa-pdpl-what-organizations-need-to-know/", checked: "2026-12-23" },
          ],
        },
      ],
    },
    faqs: [
      {
        id: "without-openai",
        q: l("Can it run on our servers without OpenAI?", "هل يعمل على خوادمنا دون OpenAI؟"),
        a: l(
          "Yes. An open model runs on your GPU, and the assistant, its search index and its logs run beside it, so no question leaves your network. At Wakeb Data the models behind the chatbot were hosted this way: Qwen on A100 servers. The trade is responsibility: updates, monitoring and capacity become your team's job, and the runbook has to be good enough for them to do it.",
          "نعم. يعمل نموذج مفتوح على وحدة GPU لديك، وبجواره المساعد وفهرس البحث والسجلات، فلا يخرج أي سؤال من شبكتك. وهكذا استُضيفت النماذج التي اعتمد عليها شات بوت Wakeb Data: نماذج Qwen على خوادم A100. والمقابل هو المسؤولية: التحديث والمراقبة والسعة تصبح من عمل فريقك، ولا بد من دليل تشغيل جيد يعتمد عليه.",
        ),
      },
      {
        id: "where-data",
        q: l("Where is our data stored, and can it stay in the country?", "أين تُحفظ بياناتنا؟ وهل يمكن أن تبقى داخل البلد؟"),
        a: l(
          "It is stored where you decide: on your own servers, or in a cloud region you pick, under your account. If it must stay in the country, that rule comes first and the rest of the design follows it: the model, the search index, the backups and the logs. Backups and logs are the parts people forget. Your lawyer confirms the rule, and I build to it.",
          "تُحفظ حيث تقرر أنت: على خوادمك، أو في منطقة سحابية تختارها ضمن حسابك. وإن وجب أن تبقى داخل البلد، فهذه القاعدة تأتي أولًا ويتبعها بقية التصميم: النموذج وفهرس البحث والنسخ الاحتياطية والسجلات. والنسخ والسجلات هما أكثر ما يُنسى. يؤكد محاميك القاعدة، وأبني أنا وفقها.",
        ),
      },
      {
        id: "good-enough",
        q: l("Are open models good enough in Arabic?", "هل النماذج المفتوحة جيدة بما يكفي بالعربية؟"),
        a: l(
          "For answering from your own documents, often yes, because the facts come from the documents and the model only has to read and write well. For open-ended writing or rare dialects, the best hosted models can still be ahead. I would not decide it from an opinion, mine included. A short test on your own questions shows it, and that is the first step of the work.",
          "في الإجابة من مستنداتك تكفي غالبًا، لأن الحقائق تأتي من المستندات، وما على النموذج إلا أن يحسن القراءة والكتابة. أما في الكتابة الحرة أو اللهجات النادرة فقد تتقدم عليها أفضل النماذج المستضافة. ولا أحسم ذلك برأي، ولو كان رأيي، بل باختبار قصير على أسئلتك، وهو أول خطوة في العمل.",
        ),
      },
      {
        id: "need-gpu",
        q: l("Do we have to buy GPUs?", "هل يجب أن نشتري وحدات GPU؟"),
        a: l(
          "Not at the start. A rented GPU in a region you approve is enough to choose the model and prove the assistant with a small group. Buy when two things are known: which model passed your tests, and how many people use it at the same time. Buying first usually means a machine that is too big for the first year or too small for the second.",
          "ليس في البداية. تكفي وحدة GPU مستأجرة في منطقة توافق عليها لاختيار النموذج وتجربة المساعد مع مجموعة صغيرة. واشترِ حين تعرف أمرين: أي نموذج اجتاز اختباراتك، وكم شخصًا يستخدمه في الوقت نفسه. فالشراء أولًا يعني غالبًا جهازًا أكبر من حاجتك في السنة الأولى، أو أصغر منها في الثانية.",
        ),
      },
    ],
  },
  {
    slug: "web-products",
    need: "web",
    order: 15,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("Web products, end to end", "منتجات ويب متكاملة"),
    meta: {
      title: l("Full-Cycle Web Products, Arabic & English · Mohamed Hatem", "مواقع ومتاجر ولوحات تحكم من الفكرة للإطلاق · محمد حاتم"),
      description: l(
        "Websites, shops and dashboards designed, built, tested and launched by one engineer, in Arabic and English, with AI where it helps. Two live examples.",
        "تصميم وبرمجة واختبار وإطلاق مواقع ومتاجر ولوحات تحكم بالعربية والإنجليزية، يتولاها مهندس واحد، مع الذكاء الاصطناعي حيث يفيد. ومثالان منشوران.",
      ),
    },
    h1: l("From idea to live product, with one engineer responsible", "من الفكرة إلى منتج يعمل، ومهندس واحد مسؤول عن كل خطوة"),
    answer: l(
      "An AI assistant needs a product around it: a website, a shop, a dashboard, and the server behind them. I design, build, test and launch that too, in Arabic and English. Two examples are live and open to anyone: a company website in four languages, and an Arabic-first online shop with its own dashboard.",
      "يحتاج المساعد الذكي إلى منتج حوله: موقع أو متجر أو لوحة تحكم، والخادم الذي وراءها. وأنا أصمم ذلك وأبنيه وأختبره وأطلقه أيضًا، بالعربية والإنجليزية. وأمامك مثالان منشوران يمكن لأي أحد زيارتهما: موقع شركة بأربع لغات، ومتجر إلكتروني بالعربية أولًا له لوحة تحكم خاصة.",
    ),
    card: l(
      "The product around the AI: a website, shop or dashboard in Arabic and English, from first idea to launch.",
      "المنتج المحيط بالذكاء الاصطناعي: موقع أو متجر أو لوحة تحكم بالعربية والإنجليزية، من الفكرة إلى الإطلاق.",
    ),
    serviceType: l("Full-cycle web product development", "تطوير منتجات الويب من الفكرة إلى الإطلاق"),
    fits: [
      l("You need Arabic and English, and Arabic has to look designed, not mirrored.", "تحتاج إلى العربية والإنجليزية، وأن تبدو العربية مصمَّمة لا معكوسة."),
      l("You want one person who answers for the design, the code and the launch.", "تريد شخصًا واحدًا يُسأل عن التصميم والشيفرة والإطلاق."),
      l("An assistant, a search or a dashboard is part of the plan, now or later.", "المساعد الذكي أو البحث أو لوحة التحكم جزء من الخطة، الآن أو لاحقًا."),
    ],
    doesNotFit: [
      l("A ready-made shop platform already covers what you sell. Start there.", "منصة متاجر جاهزة تغطي ما تبيعه. ابدأ بها."),
      l("You need a large team working in parallel. An agency suits that better.", "تحتاج إلى فريق كبير يعمل على التوازي. الشركة أنسب لذلك."),
    ],
    deliverables: [
      {
        name: l("Design in both directions", "تصميم بالاتجاهين"),
        text: l("Every screen drawn in Arabic and in English, on a phone first.", "كل شاشة مرسومة بالعربية وبالإنجليزية، والجوال أولًا."),
      },
      {
        name: l("The site or shop", "الموقع أو المتجر"),
        text: l("Fast pages, a light and a dark theme if you want them, and buttons that are easy to press on a phone.", "صفحات سريعة، ومظهر فاتح وداكن إن أردت، وأزرار يسهل الضغط عليها على الجوال."),
      },
      {
        name: l("A dashboard you can use", "لوحة تحكم سهلة"),
        text: l("Products, prices, orders or requests, managed from a phone.", "المنتجات والأسعار والطلبات، وتُدار من الجوال."),
      },
      {
        name: l("Checks before every release", "فحوص قبل كل إصدار"),
        text: l("Automated tests, accessibility checks and speed limits the pages may not exceed.", "اختبارات آلية، وفحوص لإتاحة الوصول، وحدود سرعة لا تتجاوزها الصفحات."),
      },
      {
        name: l("Ready for search", "جاهز للبحث"),
        text: l("Titles, language links, a sitemap and product data that Google can read.", "عناوين وروابط لغات وخريطة موقع وبيانات منتجات يستطيع Google قراءتها."),
      },
    ],
    proofs: [
      {
        case: "bloom-store",
        fact: fact(
          "Bloom Store is an online shop I designed, built and launched: Arabic first, English beside it, with sizes, cash on delivery, order tracking, a scent finder and a dashboard.",
          "Bloom Store متجر إلكتروني صمّمته وبنيته وأطلقته: بالعربية أولًا وبجوارها الإنجليزية، وفيه مقاسات ودفع عند الاستلام وتتبّع للطلبات ومساعد لاختيار العطر ولوحة تحكم.",
          "mohamed",
        ),
      },
      {
        case: "logic-controls-website",
        fact: fact(
          "logic-controls.com serves factories in Egypt and foreign manufacturers in four languages, with a working machine panel visitors can operate and a quote form.",
          "يخدم logic-controls.com المصانع في مصر والمصنّعين الأجانب بأربع لغات، وفيه لوحة تشغيل آلة يجربها الزائر بنفسه ونموذج لطلب عرض سعر.",
          "logic-controls",
        ),
      },
    ],
    needFromYou: {
      discover: l("Who the visitors are, and the one thing you want them to do.", "من زوارك، وما الشيء الوحيد الذي تريدهم أن يفعلوه."),
      design: l("Your logo, colours and any real photos you have.", "الشعار والألوان وما لديك من صور حقيقية."),
      build: l("Texts, prices and product details, even as rough notes.", "النصوص والأسعار وتفاصيل المنتجات، ولو كانت ملاحظات أولية."),
      connect: l("Your domain, email and payment or delivery rules.", "اسم النطاق والبريد وقواعد الدفع والتوصيل."),
      test: l("Two or three people from your audience, on their own phones.", "شخصان أو ثلاثة من جمهورك، على هواتفهم."),
      launch: l("The final yes, page by page.", "الموافقة الأخيرة، صفحة صفحة."),
      handover: l("Who will add products or edit pages.", "من سيضيف المنتجات أو يعدّل الصفحات."),
    },
    costFactors: [
      { name: l("Kinds of page", "أنواع الصفحات"), text: l("Ten pages that share one template are one design. Ten different pages are ten.", "عشر صفحات بقالب واحد تصميم واحد، وعشر صفحات مختلفة عشرة تصاميم.") },
      { name: l("Languages", "اللغات"), text: l("Each one adds writing and checking, not only translation.", "كل لغة تضيف كتابة ومراجعة، لا ترجمة فقط.") },
      { name: l("Selling online", "البيع عبر الموقع"), text: l("Stock, delivery rules, offers and refunds are the real work in a shop.", "المخزون وقواعد التوصيل والعروض والاسترجاع هي العمل الحقيقي في المتجر.") },
      { name: l("Your content", "المحتوى"), text: l("Photos and texts that aren't ready hold the launch back.", "تأخر الصور والنصوص يؤخر الإطلاق.") },
      { name: l("AI inside", "الذكاء الاصطناعي داخله"), text: l("An assistant or a smart search is priced as its own part, so you can add it later.", "المساعد أو البحث الذكي جزء مستقل بتكلفته، فيمكن إضافته لاحقًا.") },
    ],
    related: { services: ["ai-chatbots", "company-data-assistants"], guides: ["ai-chatbot-cost"] },
    body: {
      en: [
        { type: "h2", id: "ledger", text: "Every stage, with its evidence" },
        { type: "p", text: "\"End to end\" is easy to write. The table shows what I did at each stage in three projects. Where nothing is public, the cell stays empty." },
        { type: "widget", id: "delivery-ledger" },
        { type: "h2", id: "arabic-first", text: "What designing for Arabic changes" },
        {
          type: "list",
          items: [
            "**The reading order.** The first thing on the right is what an Arabic reader sees first, so the page is composed again, not flipped.",
            "**The type.** Arabic needs its own font, a larger size and more space between lines.",
            "**The mixed lines.** Prices, sizes and brand names in Latin letters must sit in the right place in an Arabic sentence.",
            "**The words.** A shop in Egypt speaks to its customers differently from a factory supplier. Bloom Store uses warm, simple Arabic, and Logic Controls a technical, formal one.",
          ],
        },
        { type: "h2", id: "ai-where-it-helps", text: "AI where it helps, and not elsewhere" },
        { type: "p", text: "Bloom Store's scent finder asks three questions and suggests perfumes by their notes. It uses plain rules, because rules are instant, free and never invent a perfume. A model earns its place when people ask in their own words, as in the [assistant for Al Majed Oud](/work/almajed-sales-assistant/)." },
        { type: "h2", id: "running-cost", text: "What it costs to keep online" },
        { type: "p", text: "It depends on the build. [Logic Controls](/work/logic-controls-website/) is made of fixed pages with one small server function, so it fits a free hosting plan and the domain is the only thing the company pays for. Heavy traffic, large files or a hosted AI model cost more, and I say how much before you choose." },
      ],
      ar: [
        { type: "h2", id: "ledger", text: "كل مرحلة ومعها دليلها" },
        { type: "p", text: "عبارة «من البداية إلى النهاية» سهلة الكتابة. ولذلك يعرض هذا الجدول ما فعلته في كل مرحلة من ثلاثة مشاريع، وتبقى الخانة فارغة حيث لا يوجد شيء منشور." },
        { type: "widget", id: "delivery-ledger" },
        { type: "h2", id: "arabic-first", text: "ما الذي يتغيّر حين نصمم للعربية؟" },
        {
          type: "list",
          items: [
            "**ترتيب القراءة.** أول ما يراه القارئ العربي هو ما على اليمين، فتُركَّب الصفحة من جديد ولا تُعكس.",
            "**الخط.** للعربية خطها، وحجم أكبر، ومسافة أوسع بين الأسطر.",
            "**الأسطر المختلطة.** للأسعار والمقاسات وأسماء العلامات اللاتينية مواضع صحيحة داخل الجملة العربية.",
            "**الكلمات.** يخاطب المتجر زبائنه بغير ما يخاطب به مورّد المصانع عملاءه. لذلك يخاطب Bloom Store زبائنه بعربية بسيطة ودودة، ويتحدث Logic Controls بلغة فنية رسمية.",
          ],
        },
        { type: "h2", id: "ai-where-it-helps", text: "الذكاء الاصطناعي حيث يفيد فقط" },
        { type: "p", text: "يطرح مساعد اختيار العطر في Bloom Store ثلاثة أسئلة، ثم يقترح عطورًا بحسب نوتاتها. وهو يعمل بقواعد بسيطة، لأن القواعد فورية ومجانية ولا تخترع عطرًا غير موجود. أما النموذج اللغوي فيستحق مكانه حين يسأل الناس بكلماتهم، كما في [مساعد الماجد للعود](/work/almajed-sales-assistant/)." },
        { type: "h2", id: "running-cost", text: "كم يكلّف بقاؤه على الإنترنت؟" },
        { type: "p", text: "يتوقف ذلك على طريقة البناء. فموقع [Logic Controls](/work/logic-controls-website/) صفحات ثابتة مع وظيفة خادم صغيرة واحدة، ولذلك تكفيه خطة استضافة مجانية، ولا تدفع الشركة إلا ثمن اسم النطاق. أما الزيارات الكثيرة والملفات الكبيرة ونماذج الذكاء الاصطناعي المستضافة فتكلفتها أعلى، وأوضح لك مقدارها قبل أن تختار." },
      ],
    },
    faqs: [
      {
        id: "manage-products",
        q: l("Can I manage products and prices myself?", "هل أستطيع إدارة المنتجات والأسعار بنفسي؟"),
        a: l(
          "Yes, if we plan a dashboard. Bloom Store has one: products, photos, prices, stock, orders and offers are managed from a phone, and a change shows in the shop at once. A company website that changes twice a year may not need a dashboard at all. In that case the texts live in simple files and the site costs less to run.",
          "نعم، إذا كانت لوحة التحكم ضمن الخطة. ففي Bloom Store لوحة تُدار منها المنتجات والصور والأسعار والمخزون والطلبات والعروض من الجوال، ويظهر التعديل في المتجر فورًا. أما موقع شركة يتغير مرتين في السنة فقد لا يحتاج إلى لوحة أصلًا، وتبقى نصوصه في ملفات بسيطة وتقل تكلفة تشغيله.",
        ),
      },
      {
        id: "around-the-ai",
        q: l("Can you build the AI and the website around it together?", "هل تبني الذكاء الاصطناعي والموقع المحيط به معًا؟"),
        a: l(
          "Yes, and it is easier when one person does both. For Al Majed Oud I built the data pipeline, the agents, the server, the chat interface and the cloud setup. The interface knew what the agents could answer, and the agents returned what the interface could draw, such as a chart beside the figure. If you already have a website, the assistant can be added to it instead.",
          "نعم، والأمر أسهل حين يتولى الجزأين شخص واحد. فقد بنيتُ للماجد للعود خط البيانات والوكلاء والخادم وواجهة المحادثة والبنية السحابية، فكانت الواجهة تعرف ما يستطيع الوكلاء الإجابة عنه، وكان الوكلاء يعيدون ما تستطيع الواجهة رسمه، كرسم بياني بجوار الرقم. وإن كان لديك موقع بالفعل، فيمكن إضافة المساعد إليه.",
        ),
      },
      {
        id: "more-languages",
        q: l("Can the site have more than two languages?", "هل يمكن أن يكون الموقع بأكثر من لغتين؟"),
        a: l(
          "Yes. Logic Controls has four: English, Arabic, Chinese and Turkish. The build refuses to publish if a text is missing in any of them, and even the contact buttons change with the language. The Arabic home page leads with WhatsApp, the Chinese one with a quote request. A native speaker should still read the final texts, and I recommend it for any language I don't speak.",
          "نعم. لموقع Logic Controls أربع لغات: الإنجليزية والعربية والصينية والتركية. ولا يُنشر الموقع إن نقص نص في أي منها، بل تتغير أزرار التواصل بحسب اللغة: فالصفحة العربية تبدأ بواتساب، والصينية بطلب عرض سعر. ويبقى من الأفضل أن يراجع النصوص الأخيرة متحدث أصلي، وأنصح بذلك في كل لغة لا أتحدثها.",
        ),
      },
      {
        id: "without-ai",
        q: l("Will you build a website with no AI in it?", "هل تبني موقعًا بلا ذكاء اصطناعي؟"),
        a: l(
          "Yes. Both live examples do their main job without a language model. My main work is AI, so I am most useful when an assistant, a search or a dashboard over your data is part of the plan, or will be next year. For a simple site that will never need one, a ready-made template is a fair choice, and I will tell you so.",
          "نعم. فالمثالان المنشوران يؤديان عملهما الأساسي دون نموذج لغوي. ومجالي الأول هو الذكاء الاصطناعي، ولذلك تستفيد مني أكثر حين يكون المساعد أو البحث أو لوحة البيانات جزءًا من الخطة، الآن أو في العام المقبل. أما الموقع البسيط الذي لن يحتاج إلى ذلك فالقالب الجاهز خيار معقول له، وسأقول لك ذلك صراحة.",
        ),
      },
    ],
  },
  ...adviceServices,
  ...dataServices,
];

/** What the services hub (/services/) says below its cards. */
export const servicesHubBody: Readonly<Record<"en" | "ar", readonly Block[]>> = {
  en: [
    { type: "h2", id: "problem", text: "Start from the problem" },
    {
      type: "table",
      caption: "What is happening, and what to build",
      head: ["What is happening", "What to build"],
      rows: [
        ["Customers ask the same questions all day", "[An AI chatbot](/services/ai-chatbots/) on your website or WhatsApp"],
        ["Staff wait for a number, or dig through old files", "[An assistant for company data](/services/company-data-assistants/)"],
        ["People copy information from one system to another", "[An AI agent](/services/ai-agents/) that asks before it changes anything"],
        ["The text may not leave our servers", "[Private AI](/services/private-arabic-ai/) on models you host"],
        ["Two suppliers say opposite things", "[AI consulting](/services/ai-consulting/): an independent second opinion"],
        ["The assistant we have gives wrong answers", "[AI testing and audit](/services/llm-evaluation/)"],
        ["People search and find nothing", "[A search that understands meaning](/services/ai-search/)"],
        ["Our own model is slow or keeps stopping", "[LLM serving and MLOps](/services/mlops-llm-serving/)"],
        ["Staff use AI tools with no rules", "[AI training](/services/ai-training/) on your own tasks"],
        ["We want to know who may leave, or whom to call first", "[A machine learning model](/services/machine-learning/)"],
        ["The same record looks different in every system", "[Data engineering](/services/data-engineering/)"],
        ["Thousands of Arabic messages nobody has time to read", "[Arabic text analysis](/services/arabic-nlp/)"],
        ["Images, video or audio that nobody can find", "[Media AI](/services/media-ai/)"],
        ["The same routine task, every day, with fixed rules", "[Automation](/services/business-automation/), often with no agent at all"],
        ["We need the site, shop or dashboard as well", "[A complete web product](/services/web-products/)"],
      ],
    },
    { type: "h2", id: "three-words", text: "Chatbot, assistant, agent" },
    {
      type: "list",
      items: [
        "**A chatbot** faces your customers. It answers in your name, so it has to be careful.",
        "**An assistant** faces your staff. It knows the company's documents and numbers, and who may see them.",
        "**An agent** does something. It fills in, books or updates, and waits for a yes.",
      ],
    },
    { type: "p", text: "One product can be all three. The names matter less than two questions: who uses it, and what is it allowed to change?" },
    { type: "h2", id: "ready-made", text: "When a ready-made tool is enough" },
    {
      type: "list",
      items: [
        "Your shop platform has an app that answers \"where is my order?\", and that is most of what people ask.",
        "Your team mainly wants help with writing and summaries. A general AI subscription does that well.",
        "You want short automatic replies on WhatsApp and nothing else. Try Meta's own business agent first. Its price is in the [WhatsApp cost guide](/guides/whatsapp-ai-chatbot-cost/).",
      ],
    },
    { type: "p", text: "Custom work starts to make sense when the answers live in your own data, when a wrong one is expensive, or when Arabic matters as much as English." },
    { type: "h2", id: "engineer-or-agency", text: "One engineer or an agency?" },
    {
      type: "table",
      caption: "A fair comparison",
      head: ["", "One engineer", "An agency"],
      rows: [
        ["You talk to", "The person who builds it", "A project manager, then a team"],
        ["Work in parallel", "Limited", "Several people at once"],
        ["If someone is away", "Work waits, so notes and tests must be good", "Someone else steps in"],
        ["Range", "AI and the product around it", "Also branding, campaigns and media"],
        ["Fits best", "One product with a clear owner", "A large programme with many owners"],
      ],
    },
    { type: "p", text: "[How I work, and when I am the wrong choice](/hire/#fit)." },
  ],
  ar: [
    { type: "h2", id: "problem", text: "ابدأ من المشكلة" },
    {
      type: "table",
      caption: "ما الذي يحدث لديك؟ وما الذي نبنيه؟",
      head: ["ما يحدث الآن", "ما نبنيه"],
      rows: [
        ["العملاء يطرحون الأسئلة نفسها طوال اليوم", "[شات بوت](/services/ai-chatbots/) على موقعك أو واتساب"],
        ["الموظفون ينتظرون رقمًا أو يبحثون في ملفات قديمة", "[مساعد لبيانات الشركة](/services/company-data-assistants/)"],
        ["هناك من ينقل المعلومات من نظام إلى آخر", "[وكيل ذكاء اصطناعي](/services/ai-agents/) يستأذن قبل أن يغيّر شيئًا"],
        ["لا يجوز أن تغادر النصوص خوادمنا", "[ذكاء اصطناعي خاص](/services/private-arabic-ai/) على نماذج تستضيفها"],
        ["مورّدان يقترحان حلّين متعارضين", "[استشارة ذكاء اصطناعي](/services/ai-consulting/): رأي ثانٍ مستقل"],
        ["مساعدنا الحالي يعطي إجابات خاطئة", "[اختبار النظام وإصلاحه](/services/llm-evaluation/)"],
        ["يبحث الناس ولا يجدون شيئًا", "[بحث يفهم المعنى](/services/ai-search/)"],
        ["نموذجنا بطيء أو يتوقف كثيرًا", "[تشغيل النماذج](/services/mlops-llm-serving/)"],
        ["الموظفون يستخدمون أدوات الذكاء الاصطناعي بلا قواعد", "[تدريب](/services/ai-training/) على مهامكم أنتم"],
        ["نريد أن نعرف من قد يتركنا، وبمن نتصل أولًا", "[نموذج تعلّم آلة](/services/machine-learning/)"],
        ["السجل نفسه يختلف من نظام إلى آخر", "[هندسة البيانات](/services/data-engineering/)"],
        ["آلاف الرسائل العربية ولا أحد لديه وقت لقراءتها", "[تحليل النصوص العربية](/services/arabic-nlp/)"],
        ["صور أو فيديوهات أو أصوات لا يعثر عليها أحد", "[ذكاء اصطناعي للوسائط](/services/media-ai/)"],
        ["مهمة روتينية تتكرر كل يوم بقواعد ثابتة", "[أتمتة](/services/business-automation/)، وكثيرًا ما تكفي دون وكيل"],
        ["نحتاج إلى الموقع أو المتجر أو لوحة التحكم أيضًا", "[منتج ويب متكامل](/services/web-products/)"],
      ],
    },
    { type: "h2", id: "three-words", text: "ما الفرق بين الشات بوت والمساعد والوكيل؟" },
    {
      type: "list",
      items: [
        "**الشات بوت** يخاطب عملاءك. يجيب باسم شركتك، ولذلك يجب أن يكون حذرًا.",
        "**المساعد** يخاطب موظفيك. يعرف مستندات الشركة وأرقامها، ومن يحق له الاطلاع عليها.",
        "**الوكيل** ينفّذ. يملأ نموذجًا أو يحجز أو يحدّث سجلًا، وينتظر الموافقة.",
      ],
    },
    { type: "p", text: "وقد يجمع منتج واحد بين الثلاثة. والتسمية أقل أهمية من سؤالين: من سيستخدمه؟ وما الذي يُسمح له بتغييره؟" },
    { type: "h2", id: "ready-made", text: "متى تكفيك أداة جاهزة؟" },
    {
      type: "list",
      items: [
        "حين يجيب تطبيق في منصة متجرك عن «أين طلبي؟»، ويكون هذا معظم ما يسأل عنه الناس.",
        "حين يحتاج فريقك أساسًا إلى المساعدة في الكتابة والتلخيص، فالاشتراك في أداة عامة يكفي.",
        "حين تريد ردودًا آلية قصيرة على واتساب لا أكثر. جرّب أولًا وكيل Meta للأعمال، وسعره في [دليل تكلفة واتساب](/guides/whatsapp-ai-chatbot-cost/).",
      ],
    },
    { type: "p", text: "ويصبح البناء المخصص منطقيًا حين تكون الإجابات في بياناتك أنت، أو حين يكون الخطأ مكلفًا، أو حين تكون العربية بأهمية الإنجليزية." },
    { type: "h2", id: "engineer-or-agency", text: "مهندس واحد أم شركة؟" },
    {
      type: "table",
      caption: "مقارنة منصفة",
      head: ["", "مهندس واحد", "شركة"],
      rows: [
        ["تتحدث مع", "من يبني المنتج نفسه", "مدير مشروع، ثم فريق"],
        ["العمل على التوازي", "محدود", "عدة أشخاص معًا"],
        ["إن غاب أحد", "ينتظر العمل، فلا بد من توثيق واختبارات جيدة", "يحل غيره محله"],
        ["المجال", "الذكاء الاصطناعي والمنتج المحيط به", "الهوية والحملات والإعلام أيضًا"],
        ["الأنسب لـ", "منتج واحد له مسؤول واضح", "برنامج كبير تتعدد فيه الأطراف"],
      ],
    },
    { type: "p", text: "[كيف أعمل، ومتى لا أكون الخيار المناسب](/hire/#fit)." },
  ],
};

/** Questions on the services hub. */
export const servicesHubFaqs: readonly Faq[] = [
  {
    id: "not-sure",
    q: l("I know the problem but not which service I need. Where do I start?", "أعرف المشكلة ولا أعرف أي خدمة أحتاج إليها. من أين أبدأ؟"),
    a: l(
      "Describe the problem, not the solution. Choose \"Not sure yet\" in the [five-question brief](/start/?need=unsure) and write one thing that wastes time or money today. I will say which service fits, and whether you need custom work at all. Quite often the first useful step is smaller than the idea that started it.",
      "صف المشكلة لا الحل. اختر «لم أحدد بعد» في [الملخص ذي الأسئلة الخمسة](/start/?need=unsure)، واكتب شيئًا واحدًا يضيّع الوقت أو المال اليوم. وسأخبرك أي خدمة أنسب، وهل تحتاج إلى بناء مخصص أصلًا. وكثيرًا ما تكون الخطوة الأولى النافعة أصغر من الفكرة التي بدأت بها.",
    ),
  },
  {
    id: "with-our-team",
    q: l("Can you work with our own IT team or developers?", "هل تستطيع العمل مع فريق تقنية المعلومات أو المبرمجين لدينا؟"),
    a: l(
      "Yes, and for company data it is usually necessary. At Al Majed Oud the company's IT team handled sign-in, domain names and access, while I built everything else. Their app team received an integration kit with the interface reference, ready components and a pattern that keeps secrets out of the app. Clear borders like these save both sides a lot of waiting.",
      "نعم، وهو ضروري غالبًا حين يتعلق الأمر ببيانات الشركة. ففي الماجد للعود تولى فريق تقنية المعلومات تسجيل الدخول وأسماء النطاقات والصلاحيات، وبنيتُ أنا كل ما عدا ذلك. وتسلّم فريق التطبيق حزمة ربط فيها مرجع الواجهة البرمجية ومكوّنات جاهزة وطريقة تُبقي المفاتيح السرية خارج التطبيق. وهذه الحدود الواضحة توفر على الطرفين انتظارًا طويلًا.",
    ),
  },
  {
    id: "start-small",
    q: l("Can we start with something small?", "هل يمكن أن نبدأ بشيء صغير؟"),
    a: l(
      "I recommend it. Choose one kind of question or one task, with a small group of users and a test set you agree on. You see real answers on your own data before you decide on the rest. A small start also shows the true state of your content or data, which is the thing most likely to change the plan.",
      "وهذا ما أنصح به. اختر نوعًا واحدًا من الأسئلة أو مهمة واحدة، ومجموعة صغيرة من المستخدمين، ومجموعة اختبار نتفق عليها. فترى إجابات حقيقية على بياناتك قبل أن تقرر البقية. كما تكشف البداية الصغيرة الحالة الفعلية للمحتوى أو البيانات، وهي أكثر ما يغيّر الخطط.",
    ),
  },
  {
    id: "cost",
    q: l("How much does an AI chatbot or assistant cost?", "كم تكلفة شات بوت أو مساعد ذكي؟"),
    a: l(
      "It depends on six things more than on the chatbot itself: the systems it must connect to, the state of your content, the languages, who may see what, the channels and the care after launch. Building it and running it are two separate costs. The [cost guide](/guides/ai-chatbot-cost/) explains both with public figures, and a short brief is enough for a real answer about yours.",
      "يتوقف ذلك على ستة أمور أكثر من الشات بوت نفسه: الأنظمة المطلوب ربطها، وحالة المحتوى، واللغات، والصلاحيات، والقنوات، والعناية بعد الإطلاق. والبناء والتشغيل تكلفتان منفصلتان. ويشرحهما [دليل التكلفة](/guides/ai-chatbot-cost/) بأرقام منشورة ومصادرها. ويكفي أن ترسل ملخصًا قصيرًا لأخبرك بما ينطبق على مشروعك أنت.",
    ),
  },
  {
    id: "arabic",
    q: l("How well will it work in Arabic?", "ما مدى إتقانه للعربية؟"),
    a: l(
      "Arabic is where I start, not a translation at the end. The interface is built right to left, names are found in their different spellings, and the tests are written in Arabic: 248 of the 399 cases for Al Majed Oud's assistant. Before launch we test with your own customers' messages, and you see the results.",
      "أبدأ بالعربية، ولا أتركها ترجمةً في آخر المشروع. الواجهة مبنية من اليمين إلى اليسار، والأسماء يُعثر عليها بكتاباتها المختلفة، والاختبارات مكتوبة بالعربية: 248 حالة من أصل 399 في مساعد الماجد للعود. وقبل الإطلاق نختبره برسائل عملائك أنت، وترى النتائج بنفسك.",
    ),
  },
  {
    id: "wrong-answers",
    q: l("What if it gives a wrong answer?", "ماذا لو أعطى إجابة خاطئة؟"),
    a: l(
      "Three things reduce that risk. It answers only from your content or data, it says so when the answer isn't there, and a set of questions with known answers runs before every release. For the subjects where a mistake is serious, we decide together that a person answers. No honest engineer promises zero errors, so the records also show you where one came from.",
      "ثلاثة أمور تقلل هذا الخطر: يجيب من محتواك أو بياناتك فقط، ويصرّح حين لا يجد الإجابة، وتُشغَّل قبل كل إصدار مجموعة أسئلة إجاباتها معروفة. أما الموضوعات التي يكون الخطأ فيها جسيمًا فنتفق على أن يجيب عنها إنسان. ولا يَعِد مهندس صادق بانعدام الأخطاء، ولذلك تُظهر لك السجلات أيضًا مصدر الخطأ إن وقع.",
    ),
  },
  {
    id: "data",
    q: l("Where does our data go?", "أين تذهب بياناتنا؟"),
    a: l(
      "Where your policy allows. The model can be an outside service, run in your own cloud account, or run on your own servers so that nothing leaves your network. I have built with hosted models and with models we hosted ourselves. We settle this first, because it changes the rest of the design. The three options are compared under [private AI](/services/private-arabic-ai/).",
      "إلى حيث تسمح سياسة شركتك. فقد يكون النموذج خدمة خارجية، أو يعمل في حسابك السحابي، أو على خوادمك فلا يغادر شيء شبكتك. وقد عملتُ بنماذج مستضافة لدى مزوّديها، وبنماذج استضفناها بأنفسنا. ونحسم هذا الأمر أولًا لأنه يغيّر بقية التصميم. وتجد مقارنة بين الخيارات الثلاثة في صفحة [الذكاء الاصطناعي على خوادمك](/services/private-arabic-ai/).",
    ),
  },
];
