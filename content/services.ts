/**
 * The service pages (/services/<slug>/ and /ar/services/<slug>/): one entry per service, both languages in one place.
 *
 * - Every claim is a fact from ./profile.ts, this repository or a cited source. No prices, reply times or support terms.
 * - Inline text may contain only `**bold**` and `[text](/english/path/)`; the renderer adds /ar and escapes the rest.
 * - `published: false` keeps a service out of the menu, the sitemap, the llms files and the build (./routes.ts).
 */
import type { CaseStudySlug, Fact, L10n } from "./profile.ts";

export type ServiceSlug = "ai-chatbots" | "company-data-assistants" | "ai-agents" | "private-arabic-ai" | "web-products";
export type GuideSlug = "whatsapp-ai-chatbot-cost" | "ai-chatbot-cost" | "rag-or-text-to-sql" | "test-arabic-chatbot";
/** What a visitor needs: the first question of the project brief (/start/?need=<id>). */
export type NeedId = "chatbot" | "data" | "agent" | "private" | "web" | "unsure";
/** The seven stages of a project, in order. */
export type StageId = "discover" | "design" | "build" | "connect" | "test" | "launch" | "handover";
/** Interactive pieces a body can place between its blocks. */
export type WidgetId = "ask-assistant" | "grounded-demo" | "whatsapp-calculator" | "delivery-ledger" | "agent-graph";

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
  readonly costFactors: readonly { readonly name: L10n; readonly text: L10n }[];
  readonly related: { readonly services: readonly ServiceSlug[]; readonly guides: readonly GuideSlug[] };
}

const l = (en: string, ar: string): L10n => ({ en, ar });

/** Contract placeholders: short, true, and replaced by the full copy (same names, same types). */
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
      "I build AI chatbots that answer your customers from your own content, in Arabic and English, and pass the conversation to a person when one is needed. The assistant on this site is one of them: you can ask it a question now.",
      "أبني شات بوت يجيب عملاءك من محتوى شركتك بالعربية والإنجليزية، ويحوّل المحادثة إلى موظف عند الحاجة. والمساعد الموجود في هذا الموقع واحد مما بنيته، ويمكنك أن تسأله الآن.",
    ),
    card: l("Answers your customers from your own content, in Arabic and English, and hands over to a person when needed.", "يجيب عملاءك من محتوى شركتك بالعربية والإنجليزية، ويحوّل المحادثة إلى موظف عند الحاجة."),
    serviceType: l("AI chatbot development", "تطوير شات بوت بالذكاء الاصطناعي"),
    fits: [l("Customers ask the same questions every day.", "عملاؤك يسألون الأسئلة نفسها كل يوم.")],
    doesNotFit: [l("A short FAQ page would answer them.", "تكفي صفحة أسئلة شائعة قصيرة للإجابة عنها.")],
    deliverables: [
      { name: l("The chatbot", "الشات بوت"), text: l("On your site, in Arabic and English, right-to-left included.", "على موقعك، بالعربية والإنجليزية، مع دعم الكتابة من اليمين إلى اليسار.") },
    ],
    proofs: [
      {
        case: "wakeb-bilingual-chatbot",
        fact: {
          text: l("A 6-agent chatbot in Arabic and English at Wakeb Data.", "شات بوت من 6 وكلاء بالعربية والإنجليزية في Wakeb Data."),
          source: ["github", "cv"],
        },
      },
    ],
    needFromYou: { discover: l("The questions your customers ask.", "الأسئلة التي يطرحها عملاؤك.") },
    costFactors: [{ name: l("Your content", "المحتوى"), text: l("How complete and up to date it is.", "مدى اكتماله وحداثته.") }],
    body: {
      en: [
        { type: "h2", id: "how-it-answers", text: "How it answers" },
        { type: "p", text: "It answers **from your content** and says so when the content has no answer." },
        { type: "widget", id: "ask-assistant" },
      ],
      ar: [
        { type: "h2", id: "how-it-answers", text: "كيف يجيب؟" },
        { type: "p", text: "يجيب **من محتوى شركتك**، ويصرّح بأنه لا يعرف حين لا يجد الإجابة فيه." },
        { type: "widget", id: "ask-assistant" },
      ],
    },
    faqs: [
      {
        id: "languages",
        q: l("Does it work in Arabic and English?", "هل يعمل بالعربية والإنجليزية؟"),
        a: l("Yes. It answers in the language of the question, and the interface reads right to left in Arabic.", "نعم. يجيب بلغة السؤال، وتُعرض واجهته من اليمين إلى اليسار بالعربية."),
      },
    ],
    related: { services: ["company-data-assistants", "ai-agents"], guides: ["whatsapp-ai-chatbot-cost", "ai-chatbot-cost"] },
  },
  {
    slug: "company-data-assistants",
    need: "data",
    order: 2,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("Assistants for company data", "مساعد يجيب من بيانات شركتك"),
    meta: {
      title: l("AI Assistants for Company Data (RAG) · Mohamed Hatem", "مساعد ذكاء اصطناعي يجيب من بيانات شركتك · محمد حاتم"),
      description: l(
        "An internal assistant that answers from your documents and databases in Arabic and English, respects permissions, and says so when it does not know.",
        "مساعد داخلي يجيب موظفيك من مستندات الشركة وقواعد بياناتها بالعربية والإنجليزية، ويلتزم بالصلاحيات، ويصرّح بأنه لا يعرف حين لا يجد الإجابة.",
      ),
    },
    h1: l("An AI assistant that answers from your company's documents and data", "مساعد ذكي يجيب من مستندات شركتك وبياناتها"),
    answer: l(
      "I build assistants that answer your staff from the company's own documents (RAG) and databases (text-to-SQL), in Arabic and English. Al Majed Oud's sales assistant is one: it answers from the company's sales data, and asks when a question is unclear.",
      "أبني مساعدات تجيب موظفيك من مستندات الشركة (RAG) ومن قواعد بياناتها (SQL)، بالعربية والإنجليزية. ومنها مساعد المبيعات لدى الماجد للعود: يجيب من بيانات مبيعات الشركة، ويستوضح حين يكون السؤال غير واضح.",
    ),
    card: l("Answers your staff from the company's documents and databases, in Arabic and English.", "يجيب موظفيك من مستندات الشركة وقواعد بياناتها، بالعربية والإنجليزية."),
    serviceType: l("AI assistant and RAG development", "تطوير مساعدات ذكية تجيب من بيانات الشركة (RAG)"),
    fits: [],
    doesNotFit: [],
    deliverables: [],
    proofs: [],
    needFromYou: {},
    costFactors: [],
    body: { en: [], ar: [] },
    faqs: [],
    related: { services: ["ai-chatbots", "private-arabic-ai"], guides: ["rag-or-text-to-sql"] },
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
      "I build AI agents that take steps in your systems: they look things up, prepare the action and wait for a person to approve it before anything changes. They work in Arabic and English, with clear limits on what they may touch.",
      "أبني وكلاء ذكاء اصطناعي ينفّذون خطوات في أنظمتك: يبحثون عن المعلومة، ويجهّزون الإجراء، وينتظرون موافقة شخص قبل أي تغيير. ويعملون بالعربية والإنجليزية ضمن حدود واضحة لما يُسمح لهم به.",
    ),
    card: l("Take steps in your systems within clear limits, and wait for approval before any change.", "ينفّذون خطوات في أنظمتك بحدود واضحة، وينتظرون الموافقة قبل أي تغيير."),
    serviceType: l("AI agent development", "تطوير وكلاء الذكاء الاصطناعي"),
    fits: [],
    doesNotFit: [],
    deliverables: [],
    proofs: [],
    needFromYou: {},
    costFactors: [],
    body: { en: [{ type: "widget", id: "agent-graph" }], ar: [{ type: "widget", id: "agent-graph" }] },
    faqs: [],
    related: { services: ["ai-chatbots", "company-data-assistants"], guides: ["test-arabic-chatbot"] },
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
      "I build bilingual Arabic and English AI agents that run on-premise, on models your team hosts, for GCC and Egyptian companies whose data must stay under their control. At Wakeb Data I served Qwen models with vLLM on A100 GPUs behind a bilingual chatbot.",
      "أبني وكلاء ذكاء اصطناعي بالعربية والإنجليزية يعملون على خوادم الشركة وعلى نماذج تستضيفها بنفسها، لشركات الخليج ومصر التي يجب أن تبقى بياناتها تحت سيطرتها. وفي Wakeb Data شغّلت نماذج Qwen عبر vLLM على وحدات A100 لشات بوت ثنائي اللغة.",
    ),
    card: l("Bilingual agents on models you host, on your own servers or cloud account.", "وكلاء بالعربية والإنجليزية على نماذج تستضيفها، على خوادمك أو حسابك السحابي."),
    serviceType: l("Private and on-premise AI development", "تطوير الذكاء الاصطناعي على خوادم الشركة"),
    fits: [],
    doesNotFit: [],
    deliverables: [],
    proofs: [],
    needFromYou: {},
    costFactors: [],
    body: { en: [], ar: [] },
    faqs: [],
    related: { services: ["company-data-assistants", "ai-agents"], guides: ["test-arabic-chatbot"] },
  },
  {
    slug: "web-products",
    need: "web",
    order: 5,
    published: true,
    publishedOn: "2026-12-23",
    updated: "2026-12-23",
    name: l("Complete web products", "منتجات ويب كاملة"),
    meta: {
      title: l("Full-Cycle Web Products, Arabic & English · Mohamed Hatem", "مواقع ومتاجر ولوحات تحكم من الفكرة للإطلاق · محمد حاتم"),
      description: l(
        "Websites, shops and dashboards designed, built, tested and launched by one engineer, in Arabic and English, with AI where it helps. Two live examples.",
        "تصميم وبرمجة واختبار وإطلاق مواقع ومتاجر ولوحات تحكم بالعربية والإنجليزية، يتولاها مهندس واحد، مع الذكاء الاصطناعي حيث يفيد. ومثالان منشوران.",
      ),
    },
    h1: l("From idea to live product, with one engineer responsible", "من الفكرة إلى منتج يعمل، ومهندس واحد مسؤول عن كل خطوة"),
    answer: l(
      "I design, build, test and launch the web product around the AI: company websites, online shops and dashboards, in Arabic and English. Two are live: the Logic Controls company site in four languages, and the Bloom Store online shop.",
      "أصمّم منتج الويب المحيط بالذكاء الاصطناعي وأبنيه وأختبره وأطلقه: مواقع شركات ومتاجر إلكترونية ولوحات تحكم، بالعربية والإنجليزية. ومنها اثنان منشوران: موقع شركة Logic Controls بأربع لغات، ومتجر Bloom Store الإلكتروني.",
    ),
    card: l("Company sites, online shops and dashboards: the product around the AI, end to end.", "مواقع شركات ومتاجر ولوحات تحكم: المنتج المحيط بالذكاء الاصطناعي، من الفكرة إلى الإطلاق."),
    serviceType: l("Web product design and development", "تصميم منتجات الويب وتطويرها"),
    fits: [],
    doesNotFit: [],
    deliverables: [],
    proofs: [],
    needFromYou: {},
    costFactors: [],
    body: { en: [{ type: "widget", id: "delivery-ledger" }], ar: [{ type: "widget", id: "delivery-ledger" }] },
    faqs: [],
    related: { services: ["ai-chatbots"], guides: ["ai-chatbot-cost"] },
  },
];
