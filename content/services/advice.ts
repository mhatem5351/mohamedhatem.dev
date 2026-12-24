/**
 * Service pages: consulting, evaluation, search, model serving and training. Same rules as ../services.ts.
 *
 * What each one is for, so that no two pages answer the same search:
 * - ai-consulting: a decision, a design or a second opinion. No build is assumed.
 * - llm-evaluation: a system exists and its answers are wrong. ("ai-agents" has the short version for agents.)
 * - ai-search: finding things. Answers from documents and figures are "company-data-assistants".
 * - mlops-llm-serving: a team that already runs models. "Where may our data go?" is "private-arabic-ai".
 * - ai-training: people, not software.
 */
import type { Fact, L10n } from "../profile.ts";
import type { Service } from "../services.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });
const fact = (en: string, ar: string, ...source: Fact["source"]): Fact => ({ text: { en, ar }, source });

export const adviceServices: readonly Service[] = [
  {
    slug: "ai-consulting",
    need: "advice",
    order: 5,
    published: true,
    publishedOn: "2026-12-24",
    updated: "2026-12-24",
    name: l("AI consulting", "استشارات الذكاء الاصطناعي"),
    meta: {
      title: l("AI Consulting for Gulf and Egyptian Teams · Mohamed Hatem", "استشارات الذكاء الاصطناعي للشركات · محمد حاتم"),
      description: l(
        "AI consulting for companies in Saudi Arabia, the Gulf and Egypt from an engineer who builds: a decision, a design, or a second opinion on an offer.",
        "استشارات ذكاء اصطناعي للشركات في السعودية والخليج ومصر من مهندس يبني بنفسه: قرار واضح، أو تصميم قابل للتنفيذ، أو رأي ثانٍ في عرض وصلك.",
      ),
    },
    h1: l("AI consulting from an engineer who builds", "استشارات الذكاء الاصطناعي من مهندس يبني بنفسه"),
    answer: l(
      "AI consulting should end with something you can act on. For companies in Saudi Arabia, the Gulf and Egypt I give one of three things: a decision to build, buy or wait; a design your developers can follow; or a review of an offer or system you already have. My day job is leading a team of 7 at Globant.",
      "ينبغي أن تنتهي استشارة الذكاء الاصطناعي بشيء تستطيع تنفيذه. وأقدّم للشركات في السعودية والخليج ومصر واحدًا من ثلاثة: قرارًا بالبناء أو الشراء أو الانتظار، أو تصميمًا يعمل عليه مبرمجوك، أو مراجعة لعرض وصلك أو نظام لديك. وعملي اليومي هو قيادة فريق من 7 أعضاء في Globant.",
    ),
    card: l(
      "Build, buy or wait? A clear decision, a design your developers can follow, or a second opinion on an offer.",
      "نبني أم نشتري أم ننتظر؟ قرار واضح، أو تصميم يعمل عليه مبرمجوك، أو رأي ثانٍ في عرض وصلك.",
    ),
    serviceType: l("AI consulting and technical leadership", "استشارات الذكاء الاصطناعي والقيادة التقنية"),
    fits: [
      l("Two vendors propose opposite things, and nobody on your side can judge between them.", "يقترح عليك مورّدان حلّين متعارضين، ولا أحد لديك يستطيع الحكم بينهما."),
      l("Management has approved a budget for AI, but not yet a first project.", "اعتمدت الإدارة ميزانية للذكاء الاصطناعي، ولم تحدد المشروع الأول بعد."),
      l("Your developers are good, and this is their first system built on a language model.", "مبرمجوك أكفاء، وهذا أول نظام يبنونه على نموذج لغوي."),
    ],
    doesNotFit: [
      l("You need a strategy document for a board or a regulator. A large consulting firm does that better.", "تحتاج إلى وثيقة استراتيجية لمجلس إدارة أو جهة رقابية. شركات الاستشارات الكبرى أقدر على ذلك."),
      l("You know what to build, and you have someone who has built one before. Start building.", "تعرف ما تريد بناءه، ولديك من بنى مثله من قبل. ابدأ العمل."),
    ],
    deliverables: [
      {
        name: l("A written decision", "قرار مكتوب"),
        text: l("One page: what to do, why, what would change my mind, and the first step.", "صفحة واحدة: ماذا تفعل، ولماذا، وما الذي قد يغيّر رأيي، وما الخطوة الأولى."),
      },
      {
        name: l("A design", "تصميم"),
        text: l(
          "The parts of the system, the path your data takes, the kind of model, and what each part must prove before the next one starts.",
          "أجزاء النظام، ومسار بياناتك فيه، ونوع النموذج، وما يجب أن يثبته كل جزء قبل أن يبدأ الذي يليه.",
        ),
      },
      {
        name: l("A review", "مراجعة"),
        text: l(
          "Of an offer, or of a system that already runs: what is sound, what is missing and what to ask next.",
          "لعرض وصلك أو لنظام يعمل لديك: ما السليم فيه، وما الناقص، وما الذي تسأل عنه بعد ذلك.",
        ),
      },
      {
        name: l("A yardstick", "مقياس للنتيجة"),
        text: l(
          "A first list of questions with their right answers. With it you can judge the result yourself.",
          "قائمة أولى بأسئلة وإجاباتها الصحيحة، تحكم بها على النتيجة بنفسك.",
        ),
      },
      {
        name: l("Technical leadership, if you need it", "قيادة تقنية عند الحاجة"),
        text: l("Design reviews and release decisions beside your own developers while they build.", "مراجعة التصميم وقرارات الإصدار مع مبرمجيك وهم يبنون."),
      },
    ],
    proofs: [
      {
        case: "sta-tourism-assistants",
        fact: fact(
          "As AI Team Lead at Globant I lead a team of 7 and the AI engineering on the Saudi Tourism Authority project: one agent serves visitors and staff, and each group sees only its own tools.",
          "بصفتي قائد فريق ذكاء اصطناعي في Globant، أقود فريقًا من 7 أعضاء وهندسة الذكاء الاصطناعي في مشروع الهيئة السعودية للسياحة: وكيل واحد يخدم الزوار والموظفين، ولا ترى كل فئة إلا أدواتها.",
          "mohamed",
        ),
      },
      {
        case: "arabsstock-assistant",
        fact: fact(
          "I was the architect of the ArabsStock assistant, and built it: 14 agents for search, image generation, database work and content moderation.",
          "صمّمتُ مساعد ArabsStock وبنيتُه: 14 وكيلًا للبحث وتوليد الصور والعمل على قواعد البيانات ومراجعة المحتوى.",
          "cv",
          "linkedin",
        ),
      },
      {
        case: "wakeb-bilingual-chatbot",
        fact: fact(
          "At Wakeb Data I designed a chatbot of 6 agents in Arabic and English, running on models hosted on our own GPU servers.",
          "في Wakeb Data صمّمتُ شات بوت من 6 وكلاء بالعربية والإنجليزية، يعمل على نماذج مستضافة على خوادم GPU نديرها بأنفسنا.",
          "cv",
          "linkedin",
        ),
      },
    ],
    stageNames: {
      build: l("Work it out", "بلورة الخطة"),
      connect: l("Your systems", "أنظمتك"),
      test: l("Check it", "المراجعة"),
      launch: l("The decision", "القرار"),
    },
    needFromYou: {
      discover: l("The decision you are stuck on, in one sentence, and who has to agree with it.", "القرار الذي توقفت عنده في جملة واحدة، ومن يجب أن يوافق عليه."),
      design: l("The limits that are real: budget, data rules and the people you have.", "الحدود الفعلية: الميزانية، وسياسة التعامل مع البيانات، ومن يتوفر لديك من الناس."),
      build: l("A person from your side who questions the design as it grows.", "شخص من شركتك يناقش التصميم وهو يتشكّل."),
      connect: l("A look at the systems involved, or an honest description of them.", "نظرة على الأنظمة المعنية، أو وصف صادق لها."),
      test: l("What a good result looks like to the people who will use it.", "كيف تبدو النتيجة الجيدة في نظر من سيستخدمها."),
      launch: l("A seat in the meeting where the decision is taken. Questions there beat slides sent before it.", "مقعد في الاجتماع الذي يُتخذ فيه القرار، فالأسئلة فيه أنفع من شرائح تُرسل قبله."),
      handover: l("The name of whoever carries it on.", "اسم من سيكمل العمل."),
    },
    costFactors: [
      { name: l("The kind of help", "نوع المساعدة"), text: l("One decision is short work. Following a build for months is another arrangement.", "القرار الواحد عمل قصير، ومتابعة البناء شهورًا اتفاق آخر.") },
      { name: l("How much there is to read", "حجم ما يُراجَع"), text: l("An offer of ten pages, or a running system with code, logs and three suppliers.", "عرض من عشر صفحات، أو نظام قائم له شيفرة وسجلات وثلاثة مورّدين.") },
      { name: l("How many people must agree", "عدد من يجب أن يتفقوا"), text: l("Each department with a say adds a conversation, and often a better answer.", "كل إدارة لها رأي تضيف محادثة، وكثيرًا ما تحسّن الإجابة.") },
      { name: l("Proof before the decision", "التجربة قبل القرار"), text: l("Some questions can only be settled by a small experiment on your data.", "بعض الأسئلة لا تحسمها إلا تجربة صغيرة على بياناتك.") },
    ],
    related: { services: ["llm-evaluation", "ai-training"], guides: ["chatbot-rfp-checklist", "multi-agent-design"] },
    body: {
      en: [
        { type: "h2", id: "three-requests", text: "Three things you can ask for" },
        {
          type: "table",
          caption: "Start from what you have today",
          head: ["You have", "Ask for", "You leave with"],
          rows: [
            ["An idea, or pressure to \"do something with AI\"", "Decision", "Build, buy or wait, with the reason and the first step"],
            ["An approved project and a team", "Design", "The parts, the data path, the model, and the test each part must pass"],
            ["An offer on the table, or a system that disappoints", "Review", "What is sound, what is missing and the questions to send back"],
          ],
        },
        { type: "p", text: "\"Wait\" is a real answer. If the data isn't ready, or a ready-made tool covers most of the need, hearing it early saves you a project. And if you already have an assistant whose answers are wrong, skip the advice and start with [an audit](/services/llm-evaluation/)." },
        { type: "h2", id: "real-decisions", text: "Decisions I have worked through, and what settled them" },
        { type: "p", text: "Advice is easier to trust when the adviser has had to live with the result. Four examples:" },
        {
          type: "table",
          caption: "Four questions that come up in most projects",
          head: ["The question", "The choice", "What settled it"],
          rows: [
            ["Search documents, or query the database? [Al Majed Oud](/work/almajed-sales-assistant/)", "Queries on the company's own data", "A sales question has one right answer. A passage that looks similar is not good enough"],
            ["One agent or many? [ArabsStock](/work/arabsstock-assistant/)", "14 specialised agents", "Search, image generation, data work and moderation are different jobs"],
            ["One agent or many? [Saudi Tourism Authority](/work/sta-tourism-assistants/), at Globant", "One agent with a gate for each audience", "Visitors and staff share it, and a visitor must never reach staff tools"],
            ["How should small services talk to each other? Wakeb Data", "gRPC in place of REST for the key ones", "The delay that adds up between them"],
          ],
        },
        { type: "p", text: "Compare the second and third rows: the same question, two opposite answers. Be a little suspicious of advice that opens with the name of a product." },
        { type: "p", text: "One question comes up in almost every project, so it has a guide of its own: [one agent or many?](/guides/multi-agent-design/)" },
        { type: "h2", id: "read-an-offer", text: "How I read an AI offer" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Is the hard part named?** Many offers describe the chat window. The work is in your data, your permissions and your old systems.",
            "**How will anyone know that it works?** Look for a test: questions, right answers and a result. \"High accuracy\" without one says nothing.",
            "**Where does the text go?** The provider, the country, the logs and the backups, in writing.",
            "**What does the thirteenth month cost?** Model use, hosting, licences and the person who looks after it.",
            "**What if you part ways?** Check who holds the code, the accounts, the data and the test questions.",
            "**Who does the work?** Ask for names, and speak to one of them before you sign.",
          ],
        },
        { type: "p", text: "For a chatbot, the guide on [testing one in Arabic](/guides/test-arabic-chatbot/) adds ten questions to send to the developer, and the [cost guide](/guides/ai-chatbot-cost/) shows what usually makes one price higher than another." },
        { type: "p", text: "Asking for offers yourself? [This template](/guides/chatbot-rfp-checklist/) makes the answers easy to compare." },
        { type: "h2", id: "example-decision", text: "What a one-page decision looks like" },
        { type: "p", text: "This one is invented, to show the form. A distributor asks: \"Should we build an AI assistant for our 30 sales representatives?\"" },
        {
          type: "table",
          caption: "The whole page, in six lines",
          head: ["Part", "What it says"],
          rows: [
            ["Answer", "Not yet. Repair the price list first, then build a small assistant"],
            ["Why", "Representatives ask about prices and stock, and the prices live in four spreadsheets that disagree"],
            ["What would change it", "One price list with one person responsible for it"],
            ["First step", "Collect 30 real questions and mark the ones today's data can answer"],
            ["What not to buy", "A general chatbot licence for everyone. It can't see your prices"],
            ["How to judge the result", "Every price is right, and what it can't answer it declines"],
          ],
        },
        { type: "p", text: "A decision that needs forty slides has usually not been made yet." },
        { type: "h2", id: "two-hats", text: "I advise, and I also build" },
        { type: "p", text: "You should know this before you read my advice, because a builder has a reason to recommend building. Two habits keep it fair. The design is written so that another developer can work from it without me. And every recommendation says what would make it wrong, so you can check it instead of trusting it." },
        { type: "p", text: "If you want someone to lead the technical side while your own developers build, that is possible too. The team of 7 is Globant's and stays there. On your project you work with me." },
      ],
      ar: [
        { type: "h2", id: "three-requests", text: "ثلاثة أشياء يمكنك أن تطلبها" },
        {
          type: "table",
          caption: "ابدأ مما لديك اليوم",
          head: ["لديك", "اطلب", "النتيجة"],
          rows: [
            ["فكرة، أو ضغط لعمل «أي شيء بالذكاء الاصطناعي»", "قرارًا", "ابنِ أو اشترِ أو انتظر، مع السبب والخطوة الأولى"],
            ["مشروع معتمد وفريق", "تصميمًا", "الأجزاء ومسار البيانات والنموذج، والاختبار الذي يجتازه كل جزء"],
            ["عرض على الطاولة، أو نظام خيّب التوقعات", "مراجعة", "السليم والناقص، والأسئلة التي تردّ بها"],
          ],
        },
        { type: "p", text: "و«انتظر» إجابة حقيقية. فقد لا تكون البيانات جاهزة، أو قد تغطي أداة موجودة في السوق معظم الحاجة، ومعرفة ذلك مبكرًا توفّر عليك مشروعًا كاملًا. وإن كان لديك مساعد يعطي إجابات خاطئة فلا تبدأ بالاستشارة، بل [بفحص إجاباته](/services/llm-evaluation/)." },
        { type: "h2", id: "real-decisions", text: "قرارات مررتُ بها، وما حسمها" },
        { type: "p", text: "يسهل الوثوق بالنصيحة حين يكون صاحبها قد عاش مع نتائجها. وهذه أربعة أمثلة:" },
        {
          type: "table",
          caption: "أربعة أسئلة تتكرر في معظم المشاريع",
          head: ["السؤال", "الاختيار", "ما حسمه"],
          rows: [
            ["نبحث في المستندات أم نسأل قاعدة البيانات؟ [الماجد للعود](/work/almajed-sales-assistant/)", "استعلامات على بيانات الشركة نفسها", "لسؤال المبيعات إجابة صحيحة واحدة، ولا يكفي نص يشبه المطلوب"],
            ["وكيل واحد أم أكثر؟ [ArabsStock](/work/arabsstock-assistant/)", "14 وكيلًا متخصصًا", "البحث وتوليد الصور والعمل على البيانات ومراجعة المحتوى أعمال مختلفة"],
            ["وكيل واحد أم أكثر؟ [الهيئة السعودية للسياحة](/work/sta-tourism-assistants/)، ضمن عملي في Globant", "وكيل واحد، وصلاحيات لكل فئة", "يخدم الزوار والموظفين معًا، ولا يجوز أن يصل الزائر إلى أدوات الموظفين"],
            ["كيف تتخاطب الخدمات الصغيرة؟ Wakeb Data", "gRPC بدل REST في أهمها", "التأخير الذي يتراكم بينها"],
          ],
        },
        { type: "p", text: "قارن الصفين الثاني والثالث: السؤال واحد والإجابتان متعاكستان. ولهذا تستحق النصيحة التي تبدأ باسم منتج شيئًا من الحذر." },
        { type: "p", text: "وسؤال واحد يتكرر في معظم المشاريع، ولذلك له دليل مستقل: [وكيل واحد أم عدة وكلاء؟](/guides/multi-agent-design/)" },
        { type: "h2", id: "read-an-offer", text: "كيف أقرأ عرضًا لمشروع ذكاء اصطناعي؟" },
        {
          type: "list",
          ordered: true,
          items: [
            "**هل ذُكر الجزء الصعب؟** عروض كثيرة تصف نافذة المحادثة، بينما العمل الحقيقي في بياناتك وصلاحياتك وأنظمتك القديمة.",
            "**كيف سيُعرف أنه يعمل؟** ابحث عن اختبار: أسئلة وإجاباتها الصحيحة ونتيجة. أما عبارة «دقة عالية» وحدها فلا تعني شيئًا.",
            "**إلى أين تذهب النصوص؟** المزوّد والدولة والسجلات والنسخ الاحتياطية، كتابةً.",
            "**كم يكلّف الشهر الثالث عشر؟** استخدام النموذج والاستضافة والتراخيص ومن يتابع النظام.",
            "**ماذا لو انتهى التعاون؟** اعرف من يحتفظ بالشيفرة والحسابات والبيانات وأسئلة الاختبار.",
            "**من سينفّذ؟** اطلب الأسماء، وتحدث إلى واحد منهم قبل التوقيع.",
          ],
        },
        { type: "p", text: "وإن كان العرض لشات بوت، ففي دليل [اختبار الشات بوت بالعربية](/guides/test-arabic-chatbot/) عشرة أسئلة أخرى ترسلها إلى المطوّر، ويشرح [دليل التكلفة](/guides/ai-chatbot-cost/) لماذا تختلف الأسعار من عرض إلى آخر." },
        { type: "p", text: "وإن كنت أنت من يطلب العروض، فاستخدم [هذا النموذج الجاهز](/guides/chatbot-rfp-checklist/) لتسهل المقارنة بينها." },
        { type: "h2", id: "example-decision", text: "كيف يبدو القرار في صفحة واحدة؟" },
        { type: "p", text: "هذا مثال مفترض، غرضه توضيح الشكل. تسأل شركة توزيع: «هل نبني مساعدًا ذكيًا لمندوبي المبيعات الثلاثين؟»" },
        {
          type: "table",
          caption: "الصفحة كلها في ستة أسطر",
          head: ["البند", "ما يقوله"],
          rows: [
            ["الإجابة", "ليس الآن. أصلحوا قائمة الأسعار أولًا، ثم ابنوا مساعدًا صغيرًا"],
            ["السبب", "يسأل المندوبون عن الأسعار والمخزون، والأسعار في أربعة ملفات يناقض بعضها بعضًا"],
            ["ما قد يغيّر الرأي", "قائمة أسعار واحدة لها مسؤول واحد"],
            ["الخطوة الأولى", "اجمعوا 30 سؤالًا حقيقيًا، وحددوا ما تستطيع بيانات اليوم أن تجيب عنه"],
            ["ما لا ينبغي شراؤه", "اشتراك عام في شات بوت للجميع، فهو لا يرى أسعاركم"],
            ["كيف تُقاس النتيجة", "كل سعر صحيح، وما لا يستطيع الإجابة عنه يعتذر عنه"],
          ],
        },
        { type: "p", text: "أما القرار الذي يحتاج إلى أربعين شريحة، فالغالب أنه لم يُتخذ بعد." },
        { type: "h2", id: "two-hats", text: "أنصح، وأبني أيضًا" },
        { type: "p", text: "من حقك أن تعرف ذلك قبل أن تقرأ نصيحتي، فمن يبني له مصلحة في أن يوصي بالبناء. ولذلك ألتزم بأمرين: أكتب التصميم بحيث يستطيع مطوّر آخر أن يعمل عليه من دوني، وأذكر مع كل توصية ما قد يجعلها خاطئة، فتتحقق منها بدل أن تصدّقها." },
        { type: "p", text: "وإن أردت من يقود الجانب التقني بينما يبني مبرمجوك، فهذا ممكن أيضًا. أما الفريق المكوّن من 7 أعضاء فهو فريق Globant ويبقى فيها، وفي مشروعك تعمل معي أنا." },
      ],
    },
    faqs: [
      {
        id: "what-included",
        q: l("What does AI consulting include?", "ماذا تشمل استشارة الذكاء الاصطناعي؟"),
        a: l(
          "It depends on what you ask. A decision takes a few conversations, a look at your data and one written page. A design adds the parts of the system, the path of the data and the tests. A review starts from a document or a running system and ends with findings in order of importance. We agree on which one it is, and where it stops, before anything begins.",
          "يتوقف ذلك على ما تطلبه. فالقرار يحتاج إلى بضع محادثات ونظرة على بياناتك وصفحة مكتوبة. والتصميم يضيف أجزاء النظام ومسار البيانات والاختبارات. والمراجعة تبدأ من مستند أو من نظام يعمل، وتنتهي بملاحظات مرتبة بحسب أهميتها. ونتفق على النوع المطلوب وعلى حدوده قبل أن نبدأ.",
        ),
      },
      {
        id: "saudi-and-gulf",
        q: l("Do you work with companies in Saudi Arabia and the Gulf?", "هل تعمل مع شركات في السعودية والخليج؟"),
        a: l(
          "Yes, remotely from Cairo, in Arabic or English. My work for the region includes the Saudi Tourism Authority project at Globant, the assistant for Al Majed Oud, and earlier roles at ArabsStock in Dubai and Tabaqat in Saudi Arabia. Cairo is never more than an hour behind Riyadh or two behind Dubai. On data-protection rules I prepare the questions, and your lawyer answers them.",
          "نعم، عن بُعد من القاهرة، بالعربية أو الإنجليزية. ومن أعمالي في المنطقة مشروع الهيئة السعودية للسياحة في Globant، ومساعد الماجد للعود، وقبلهما عملي في ArabsStock في دبي وTabaqat في السعودية. ولا يزيد فرق التوقيت على ساعة مع الرياض وساعتين مع دبي. أما أنظمة حماية البيانات فأجهّز لك أسئلتها، ويجيب عنها محاميك.",
        ),
      },
      {
        id: "need-one",
        q: l("Do we need a consultant, or can our own team decide?", "هل نحتاج إلى مستشار أم يستطيع فريقنا أن يقرر؟"),
        a: l(
          "If somebody on your team has taken an AI system from an idea to daily use, ask them first. They know your company, and I don't. Advice from outside helps when nobody has done it before, when two departments disagree, or when every opinion you have comes from somebody who is selling. One conversation is often enough to see which case is yours.",
          "إن كان في فريقك من أوصل نظام ذكاء اصطناعي من الفكرة إلى الاستخدام اليومي، فاسأله أولًا، فهو يعرف شركتك وأنا لا أعرفها. وتفيد الاستشارة الخارجية حين لا يكون أحد قد جرّب ذلك من قبل، أو حين تختلف إدارتان، أو حين تأتي كل الآراء التي لديك ممن يبيع شيئًا. وكثيرًا ما تكفي محادثة واحدة لمعرفة حالتك.",
        ),
      },
      {
        id: "review-offer",
        q: l("Can you review an offer from another company?", "هل تراجع عرضًا قدّمته لنا شركة أخرى؟"),
        a: l(
          "Yes. Send me the offer and one paragraph on what the system should do. Hide the prices and the company's name if they are confidential, because the review doesn't need them. You get back short notes on each part, and the questions to ask before you sign. A fair review sometimes ends with \"this is a good offer, take it\", and then you have lost very little time.",
          "نعم. أرسل العرض ومعه فقرة واحدة عما ينبغي أن يفعله النظام. واحجب الأسعار واسم الشركة إن كانا سريين، فالمراجعة لا تحتاج إليهما. وستصلك ملاحظات قصيرة على كل جزء منه، والأسئلة التي تطرحها قبل التوقيع. وقد تنتهي المراجعة المنصفة بعبارة «هذا عرض جيد، اقبله»، ولن تكون قد خسرت وقتًا يُذكر.",
        ),
      },
      {
        id: "ready-for-ai",
        q: l("How do we know whether our company is ready for AI?", "كيف نعرف أن شركتنا جاهزة للذكاء الاصطناعي؟"),
        a: l(
          "Three signs tell you more than a readiness score. You can name one task that eats time every week. The information behind that task exists in a form a computer can read. And one person is responsible for the result. If the second sign is missing, work on the data first. If the third is missing, don't start yet, whatever the technology promises.",
          "ثلاث علامات أصدق من أي درجة جاهزية: أن تستطيع تسمية مهمة واحدة تستهلك الوقت كل أسبوع، وأن تكون معلومات هذه المهمة موجودة في صورة يقرؤها الحاسوب، وأن يكون هناك شخص واحد مسؤول عن النتيجة. فإن غابت الثانية فابدأ بالبيانات، وإن غابت الثالثة فلا تبدأ بعد، مهما وعدت التقنية.",
        ),
      },
      {
        id: "roadmap",
        q: l("Do you write AI strategies and roadmaps?", "هل تكتب استراتيجية أو خارطة طريق للذكاء الاصطناعي؟"),
        a: l(
          "Not the hundred-page kind. I can put your ideas in order on two or three pages: what each one needs, what it depends on, and which comes first. A first project that works teaches a company more than a five-year plan, because it shows the true state of the data and how people really use the result. The longer plan can then be written from experience.",
          "لا أكتب وثائق من مئة صفحة، لكنني أستطيع أن أرتّب أفكارك في صفحتين أو ثلاث: ما تحتاج إليه كل فكرة، وما تعتمد عليه، وأيها يأتي أولًا. والمشروع الأول الناجح يعلّم الشركة أكثر من خطة خمسية، لأنه يكشف الحالة الفعلية للبيانات وكيف يستخدم الناس النتيجة. وبعده تُكتب الخطة الأطول عن تجربة.",
        ),
      },
    ],
  },
  {
    slug: "llm-evaluation",
    need: "quality",
    order: 6,
    published: true,
    publishedOn: "2026-12-24",
    updated: "2026-12-24",
    name: l("AI testing and audit", "اختبار الشات بوت وإصلاحه"),
    meta: {
      title: l("LLM Evaluation and AI Chatbot Audit · Mohamed Hatem", "اختبار الشات بوت وتقييم إجاباته وإصلاحها · محمد حاتم"),
      description: l(
        "Is your AI assistant giving wrong answers? I test it in Arabic and English, find and fix the cause of each one, and leave a test that stops bad releases.",
        "هل يعطي مساعدك الذكي إجابات خاطئة؟ أختبره بالعربية والإنجليزية، وأحدد سبب كل خطأ وأصلحه، وأترك لك اختبارًا يوقف أي إصدار سيئ.",
      ),
    },
    h1: l("Your AI assistant gives wrong answers. Let's find out why", "مساعدك الذكي يعطي إجابات خاطئة؟ لنعرف السبب أولًا"),
    answer: l(
      "LLM evaluation means asking an AI system questions with known answers and counting what it gets wrong. I do this in Arabic and English, for assistants in use or close to launch. Each wrong answer is traced to its cause and repaired, and the questions stay as a test before every release. My largest set holds 399 cases.",
      "تقييم النماذج اللغوية هو أن تسأل النظام أسئلة تعرف إجاباتها، ثم تحصي ما أخطأ فيه. وهذا ما أفعله لمساعد يعمل بالفعل أو يقترب من الإطلاق، بالعربية والإنجليزية: أردّ كل إجابة خاطئة إلى سببها وأصلحها، ثم تبقى الأسئلة لديك اختبارًا قبل كل إصدار. وأكبر مجموعة بنيتها تضم 399 حالة.",
    ),
    card: l(
      "Finds the wrong answers, traces each to its cause, repairs it, and leaves a test that guards every release.",
      "يكشف الإجابات الخاطئة، ويردّ كلًّا منها إلى سببها، ويصلحها، ويترك اختبارًا يحرس كل إصدار.",
    ),
    serviceType: l("LLM evaluation and AI system audit", "تقييم النماذج اللغوية وفحص أنظمة الذكاء الاصطناعي"),
    fits: [
      l("People have stopped trusting the answers, and nobody can say how often they are wrong.", "لم يعد الناس يثقون بالإجابات، ولا أحد يعرف كم مرة تخطئ."),
      l("Every fix breaks something that worked last week.", "كلما أُصلح شيء تعطّل آخر كان يعمل الأسبوع الماضي."),
      l("A supplier says the assistant is ready, and you want to check before you accept it.", "يقول المورّد إن المساعد جاهز، وتريد أن تتحقق قبل استلامه."),
    ],
    doesNotFit: [
      l("There is no assistant yet. Its tests should be built with it, as part of the chatbot or the agent.", "لا يوجد مساعد بعد. تُبنى اختباراته معه، ضمن خدمة الشات بوت أو الوكيل."),
      l("You need a security certificate or a penetration test. That is another profession.", "تحتاج إلى شهادة أمنية أو اختبار اختراق. هذا تخصص آخر."),
    ],
    deliverables: [
      {
        name: l("The wrong answers, in full", "الإجابات الخاطئة كاملة"),
        text: l("Each one with its question, the right answer and how serious the mistake is.", "كل إجابة مع سؤالها، والإجابة الصحيحة، ومدى خطورة الخطأ."),
      },
      {
        name: l("A cause for each", "سبب لكل خطأ"),
        text: l("The content, the search, the instructions, a tool or the model, with the evidence beside it.", "المحتوى أو البحث أو التعليمات أو إحدى الأدوات أو النموذج، ومعه الدليل."),
      },
      {
        name: l("Questions you keep", "أسئلة تبقى لديك"),
        text: l("In Arabic and English, in plain files that your team can read and add to.", "بالعربية والإنجليزية، في ملفات بسيطة يستطيع فريقك قراءتها والإضافة إليها."),
      },
      {
        name: l("A gate before each release", "بوابة قبل كل إصدار"),
        text: l("The questions run by themselves on a new version. If it fails, users never see it.", "تعمل الأسئلة آليًا على كل نسخة جديدة، فإن فشلت لم تصل إلى المستخدمين."),
      },
      {
        name: l("The repair, if you want it", "الإصلاح إن أردت"),
        text: l("I can repair the causes myself, or write them up for the team that built the system.", "أصلح الأسباب بنفسي، أو أكتبها للفريق الذي بنى النظام."),
      },
    ],
    proofs: [
      {
        case: "arabsstock-assistant",
        fact: fact(
          "At ArabsStock I set up evaluation for an assistant of 14 agents. In production it tracked reliability, correct answers and whether each request reached the right agent.",
          "في ArabsStock أعددتُ تقييم مساعد من 14 وكيلًا، يتابع في بيئة الإنتاج موثوقيته وصحة إجاباته ووصول كل طلب إلى الوكيل المناسب.",
          "cv",
        ),
      },
      {
        case: "gov-bilingual-assistant",
        fact: fact(
          "At Wakeb Data I built an assistant in Arabic and English for a Saudi government client, with evaluation and monitoring of its answers as part of the build.",
          "في Wakeb Data بنيتُ مساعدًا بالعربية والإنجليزية لجهة حكومية سعودية، وكان تقييم إجاباته ومراقبتها جزءًا من البناء.",
          "cv",
          "linkedin",
        ),
      },
      {
        case: "almajed-sales-assistant",
        fact: fact(
          "For Al Majed Oud's assistant I wrote 399 test cases, 248 of them in Arabic. A gate of 155 cases stood before every release, and the final one passed 155/155.",
          "لمساعد الماجد للعود كتبتُ 399 حالة اختبار، منها 248 بالعربية. وكانت بوابة من 155 حالة تسبق كل إصدار، واجتازها الإصدار الأخير بنتيجة 155/155.",
          "mohamed",
        ),
      },
    ],
    needFromYou: {
      discover: l("Ten answers that went wrong. Screenshots will do.", "عشر إجابات خاطئة، وتكفي صور للشاشة."),
      design: l("Which mistakes are serious for you, and which are only untidy.", "أي الأخطاء جسيم في عملك، وأيها يمكن احتماله."),
      build: l("The right answers, from the person who owns each subject.", "الإجابات الصحيحة، من المسؤول عن كل موضوع."),
      connect: l("A test account. To find causes, the logs and the code as well.", "حساب للاختبار. ولمعرفة الأسباب: السجلات والشيفرة أيضًا."),
      test: l("An hour with the people who receive the complaints.", "ساعة مع من تصلهم الشكاوى."),
      launch: l("Agreement that a failed test stops a release, even on a busy day.", "اتفاق على أن فشل الاختبار يوقف الإصدار، ولو في يوم مزدحم."),
      handover: l("Someone who adds a question each time a user finds a mistake.", "شخص يضيف سؤالًا كلما اكتشف مستخدم خطأ."),
    },
    costFactors: [
      { name: l("What I can see", "ما يمكنني رؤيته"), text: l("From outside I can show what is wrong. With logs and code I can also show why.", "من الخارج أستطيع أن أبيّن الخطأ، ومع السجلات والشيفرة أستطيع أن أبيّن سببه.") },
      { name: l("Subjects and languages", "الموضوعات واللغات"), text: l("Every subject needs its own questions, and the Arabic ones are written in Arabic from the start.", "لكل موضوع أسئلته، والأسئلة العربية تُكتب بالعربية من البداية.") },
      { name: l("Who knows the right answers", "من يعرف الإجابات الصحيحة"), text: l("If nobody has written them down, agreeing on them is most of the work.", "إن لم يكتبها أحد من قبل، فالاتفاق عليها هو معظم العمل.") },
      { name: l("Report or repair", "تقرير أم إصلاح"), text: l("A list of causes is one job. Removing them is a second.", "قائمة الأسباب عمل، وإزالتها عمل آخر.") },
      { name: l("Answers or actions", "إجابات أم إجراءات"), text: l("An answer is easy to check. A booking or a refund needs a safe copy of the system.", "الإجابة يسهل فحصها، أما الحجز أو الاسترداد فيحتاج إلى نسخة آمنة من النظام.") },
    ],
    related: { services: ["ai-chatbots", "ai-agents"], guides: ["llm-release-tests", "test-arabic-chatbot"] },
    body: {
      en: [
        { type: "h2", id: "symptoms", text: "Why does it answer wrongly?" },
        {
          type: "table",
          caption: "Six symptoms and where to look first",
          head: ["What people see", "A likely cause", "How to prove it"],
          rows: [
            ["It quotes last year's price", "The content holds two versions", "Search the source for both"],
            ["The answer is in your files, and it says it doesn't know", "The search didn't find the passage", "Look at the passages it was given for that question"],
            ["The passages are right, the sentence is not", "The model filled a gap by itself", "Compare every figure in the answer with the passage"],
            ["Right in English, wrong in Arabic", "Spelling, names, or thinner Arabic content", "Ask the same question in both"],
            ["Right today, different tomorrow", "Only the wording moves, or the facts do", "Ask three times and compare the facts"],
            ["It agrees to something you don't offer", "No rule says when to refuse", "Ask for things it must decline"],
          ],
        },
        { type: "p", text: "The model gets the blame first, and a newer one is the first repair people try. Yet a better model still reads the old price, still misses the passage that the search didn't hand over, and still lacks the rule nobody wrote." },
        { type: "h2", id: "audit-steps", text: "What an audit gives you at each step" },
        {
          type: "table",
          caption: "Every step ends with something you can open and read",
          head: ["The step", "What you receive"],
          rows: [
            ["Collect complaints, logs and real questions", "One list sorted by subject, without names or phone numbers"],
            ["Agree on the right answers, before looking at the assistant's", "A sheet approved by the owner of each subject"],
            ["Ask everything three times", "A result for each subject and language, and every wrong answer in full"],
            ["Trace the causes", "Causes in order of the damage they do, one example for each"],
            ["Repair one cause, then ask everything again", "The same sheet, before and after"],
          ],
        },
        { type: "p", text: "The second row matters most. If you write the right answer after reading the assistant's, you will be kinder to it than your customers are." },
        { type: "h2", id: "misleading-scores", text: "Scores that mislead" },
        { type: "p", text: "**A low score can hide a good assistant.** I published a small tool, [prompt-reliability-harness](/#projects), that asks a model one question in many forms: reworded, misspelled, with noise around it. In the saved run every answer was correct, and the consistency score was still 0.49 out of 1, mostly because the model worded the same answer differently each time. Someone looking only at that number would repair a thing that isn't broken." },
        { type: "p", text: "**A high score can hide a bad one.** Suppose an assistant gets 149 out of 150. It sounds excellent, until you read the one that failed and it is an invented refund rule. So serious subjects are counted apart from the rest, and one failure there is enough to stop a release." },
        { type: "p", text: "**And the judge can be wrong as well.** When a model marks another model's answers, it has to prove its remarks. In [staged-llm-evaluator](/#projects) it must quote the answer word for word. A quote that can't be found doesn't count, and ordinary code, not the model, decides between pass, review and fail." },
        { type: "h2", id: "repair-or-replace", text: "Repair it, narrow it or start again?" },
        {
          type: "table",
          caption: "What the findings usually suggest",
          head: ["The audit shows", "Then", "Because"],
          rows: [
            ["The right content exists and the search misses it", "Repair", "The model and the interface can stay"],
            ["Good on three subjects, poor on two", "Narrow it", "An assistant that declines two subjects is worth more than one nobody trusts"],
            ["Your documents contradict each other", "Repair the documents first", "Any assistant would repeat the contradiction"],
            ["No logs, no tests, and nobody can change the code", "Start again, and keep the questions", "You can't improve what you can neither see nor change"],
          ],
        },
        { type: "h2", id: "after-release", text: "After the release" },
        { type: "p", text: "Your test covers the questions you thought of, and users bring the others. So keep a record of every answer and read three lists each week: what people marked as wrong, what the assistant declined, and what took longest. For [Al Majed Oud](/work/almajed-sales-assistant/) I built a dashboard with speed, quality scores and disliked answers, and a trace behind each request." },
        { type: "p", text: "Would you rather begin alone? The guide on [testing an Arabic chatbot](/guides/test-arabic-chatbot/) has 30 questions and a way to score them. If the result worries you, send it to me and we start from there." },
        { type: "p", text: "To set this up with your own team, follow [tests before every release](/guides/llm-release-tests/)." },
      ],
      ar: [
        { type: "h2", id: "symptoms", text: "لماذا يخطئ في الإجابة؟" },
        {
          type: "table",
          caption: "ستة أعراض، وأين تبحث أولًا",
          head: ["ما يراه الناس", "السبب المرجّح", "كيف تتأكد"],
          rows: [
            ["يذكر سعر العام الماضي", "في المحتوى نسختان مختلفتان", "ابحث عن النسختين في المصدر"],
            ["الإجابة في ملفاتك، ويقول إنه لا يعرف", "البحث لم يعثر على الفقرة", "انظر إلى الفقرات التي وصلته مع هذا السؤال"],
            ["الفقرات صحيحة، والجملة خاطئة", "النموذج أكمل النقص من عنده", "قارن كل رقم في الإجابة بالفقرة"],
            ["يصيب بالإنجليزية ويخطئ بالعربية", "الإملاء أو الأسماء، أو محتوى عربي أقل", "اطرح السؤال نفسه باللغتين"],
            ["إجابة اليوم غير إجابة أمس", "تغيّرت الصياغة فقط، أو تغيّرت الحقائق", "اسأل ثلاث مرات وقارن الحقائق"],
            ["يوافق على ما لا تقدّمه", "لا توجد قاعدة تقول متى يرفض", "اطلب منه ما يجب أن يعتذر عنه"],
          ],
        },
        { type: "p", text: "يُلام النموذج أولًا، ويكون استبداله بأحدث منه أول إصلاح يجرّبه الناس. لكن النموذج الأفضل سيقرأ السعر القديم نفسه، ولن يرى الفقرة التي لم يجدها البحث، ولن يعرف القاعدة التي لم يكتبها أحد." },
        { type: "h2", id: "audit-steps", text: "ماذا تستلم في كل خطوة من الفحص؟" },
        {
          type: "table",
          caption: "تنتهي كل خطوة بشيء تفتحه وتقرؤه",
          head: ["الخطوة", "ما تستلمه"],
          rows: [
            ["جمع الشكاوى والسجلات والأسئلة الحقيقية", "قائمة واحدة مرتبة بحسب الموضوع، بلا أسماء ولا أرقام هواتف"],
            ["الاتفاق على الإجابات الصحيحة قبل النظر إلى إجابات المساعد", "ورقة اعتمدها المسؤول عن كل موضوع"],
            ["طرح الأسئلة كلها ثلاث مرات", "نتيجة لكل موضوع ولكل لغة، وكل إجابة خاطئة كاملة"],
            ["تتبّع الأسباب", "الأسباب مرتبة بحسب ضررها، ومع كل سبب مثال"],
            ["إصلاح سبب واحد، ثم إعادة الأسئلة كلها", "الورقة نفسها قبل الإصلاح وبعده"],
          ],
        },
        { type: "p", text: "والصف الثاني أهمها. فمن يكتب الإجابة الصحيحة بعد أن يقرأ إجابة المساعد يكون أكثر تسامحًا معه من عملائه." },
        { type: "h2", id: "misleading-scores", text: "نتائج قد تخدعك" },
        { type: "p", text: "**نتيجة منخفضة تخفي مساعدًا جيدًا.** نشرتُ أداة صغيرة اسمها [prompt-reliability-harness](/#projects) تطرح على النموذج السؤال الواحد بأشكال كثيرة: بصياغة أخرى، وبأخطاء إملائية، ووسط كلام زائد. وفي التشغيل المحفوظ كانت الإجابات كلها صحيحة، ومع ذلك بلغ مقياس الثبات 0.49 من 1، وأكثر ذلك لأن النموذج صاغ الإجابة نفسها بكلمات مختلفة. ومن ينظر إلى هذا الرقم وحده سيصلح ما ليس معطلًا." },
        { type: "p", text: "**ونتيجة مرتفعة تخفي مساعدًا سيئًا.** لنفترض أن مساعدًا أصاب في 149 من 150. تبدو النتيجة ممتازة، إلى أن تقرأ الإجابة الوحيدة الخاطئة فتجدها سياسة استرجاع اختلقها المساعد. فالموضوعات الحساسة تُحسب وحدها، ويكفي خطأ واحد فيها لإيقاف الإصدار." },
        { type: "p", text: "**والحَكَم نفسه قد يخطئ.** حين يقيّم نموذجٌ إجابات نموذج آخر، يجب أن يثبت ما يقوله. وفي أداتي [staged-llm-evaluator](/#projects) عليه أن يقتبس من الإجابة حرفيًا، فإن لم يوجد الاقتباس لم تُحسب ملاحظته، ثم يصدر الحكم من شيفرة عادية، لا من النموذج: نجاح أو مراجعة أو رسوب." },
        { type: "h2", id: "repair-or-replace", text: "إصلاح أم تضييق للنطاق أم بداية جديدة؟" },
        {
          type: "table",
          caption: "إلى أين تشير النتائج غالبًا",
          head: ["أظهر الفحص", "الأنسب", "لأن"],
          rows: [
            ["المحتوى الصحيح موجود والبحث لا يجده", "الإصلاح", "يمكن الإبقاء على النموذج والواجهة"],
            ["جيد في ثلاثة موضوعات وضعيف في اثنين", "تضييق النطاق", "مساعد يعتذر عن موضوعين أنفع من مساعد لا يثق به أحد"],
            ["مستنداتك تتناقض فيما بينها", "إصلاح المستندات أولًا", "أي مساعد سيكرر التناقض"],
            ["لا سجلات ولا اختبارات، ولا أحد يستطيع تعديل الشيفرة", "البدء من جديد مع الاحتفاظ بالأسئلة", "لا يمكن تحسين ما لا تراه ولا تستطيع تغييره"],
          ],
        },
        { type: "h2", id: "after-release", text: "بعد الإصدار" },
        { type: "p", text: "يغطي الاختبار الأسئلة التي خطرت لك، ويأتي المستخدمون بغيرها. فاحتفظ بسجل لكل إجابة، واقرأ كل أسبوع ثلاث قوائم: ما أشار الناس إلى أنه خطأ، وما اعتذر عنه المساعد، وما تأخر في الإجابة عنه. وقد بنيتُ [للماجد للعود](/work/almajed-sales-assistant/) لوحة تعرض السرعة ودرجات الجودة والإجابات التي لم تعجب المستخدمين، وخلف كل طلب فيها سجل بخطواته." },
        { type: "p", text: "وإن أردت أن تبدأ وحدك، ففي دليل [اختبار الشات بوت بالعربية](/guides/test-arabic-chatbot/) 30 سؤالًا وطريقة لتقييم الإجابات. وإن أقلقتك النتيجة فأرسلها إليّ ونبدأ منها." },
        { type: "p", text: "وإن أردت أن يُعدّه فريقك بنفسه، فهذا دليل [الاختبار قبل كل إصدار](/guides/llm-release-tests/)." },
      ],
    },
    faqs: [
      {
        id: "other-company",
        q: l("Can you audit an assistant that another company built?", "هل تفحص مساعدًا بنته شركة أخرى؟"),
        a: l(
          "Yes. A test account is enough to find the wrong answers, while logs or code are needed to explain them. The evidence on this page comes from systems I worked on myself. The method is the same for yours, and being new to it helps, because I will ask what its builders stopped asking. The findings go to you, and you decide whether the supplier sees them.",
          "نعم. يكفي حساب للاختبار لاكتشاف الإجابات الخاطئة، أما تفسيرها فيحتاج إلى السجلات أو الشيفرة. والأدلة المذكورة في هذه الصفحة من أنظمة عملتُ عليها بنفسي، والطريقة نفسها تصلح لنظامك. وقد يفيد أنني أراه لأول مرة، فسأسأل عما لم يعد من بنوه يسألون عنه. وتصل النتائج إليك أنت، ولك أن تقرر هل يراها المورّد.",
        ),
      },
      {
        id: "how-many",
        q: l("How many test questions are enough?", "كم سؤال اختبار يكفي؟"),
        a: l(
          "Enough to touch every subject and every serious mistake. Thirty good questions will show you whether there is a problem. A gate for a wide assistant needs more: Al Majed Oud's had 155 before each release and 399 every night, because it covered eight business subjects in two languages, plus the cases where the right reaction is to ask back or decline.",
          "ما يكفي ليمرّ على كل موضوع وكل خطأ جسيم. فثلاثون سؤالًا جيدًا تكشف هل لديك مشكلة أصلًا. أما بوابة مساعد واسع النطاق فتحتاج إلى أكثر: كانت لمساعد الماجد للعود 155 حالة قبل كل إصدار و399 كل ليلة، لأنه يغطي ثمانية موضوعات بلغتين، إضافة إلى الحالات التي يكون الصواب فيها أن يستوضح أو يعتذر.",
        ),
      },
      {
        id: "hundred-percent",
        q: l("Can you make it 100% correct?", "هل يمكن أن تصبح إجاباته صحيحة 100%؟"),
        a: l(
          "No, and be careful with anyone who says yes. A perfect score means that it passed the questions in the test, not every question a person can think of. What you can reach is still worth having: no known mistake on prices, orders or private data, an honest \"I don't know\" elsewhere, and a quick way to turn each new mistake into a test.",
          "لا، واحذر ممن يقول نعم. فالنتيجة الكاملة تعني أنه اجتاز أسئلة الاختبار، لا كل سؤال قد يخطر على بال إنسان. لكن ما يمكن بلوغه يستحق العناء: لا خطأ معروفًا في الأسعار والطلبات والبيانات الخاصة، وقول صادق «لا أعرف» فيما عداها، وطريقة سريعة تحوّل كل خطأ جديد إلى سؤال في الاختبار.",
        ),
      },
      {
        id: "accept-supplier",
        q: l("How do we check an assistant before accepting it from a supplier?", "كيف أتحقق من المساعد قبل استلامه من المورّد؟"),
        a: l(
          "Agree on the test before the work ends. Write the questions with the people who will use the assistant, keep a third of them hidden from the supplier, and decide which subjects allow no mistakes at all. Then run the test together and sign on the result. If your contract doesn't mention a test, propose one anyway: a serious supplier gains from a clear finish too.",
          "اتفق مع المورّد على الاختبار قبل أن ينتهي العمل. اكتب الأسئلة مع من سيستخدم المساعد، وأبقِ ثلثها غير معلن للمورّد، وحدد الموضوعات التي لا يُقبل فيها أي خطأ. ثم شغّلا الاختبار معًا، ووقّع بناءً على نتيجته. وإن خلا العقد من ذكر الاختبار فاقترحه على كل حال، فالمورّد الجاد يستفيد أيضًا من نهاية واضحة للعمل.",
        ),
      },
      {
        id: "tricks",
        q: l("Do you test whether people can trick it?", "هل تختبر إمكانية خداعه؟"),
        a: l(
          "Yes. Part of the set tells it to ignore its rules, reveal its instructions, approve a discount or show another customer's data. The assistant on this site has cases like the first two in its own test set, which is public. This is not a penetration test of your servers and network. If you need one, hire a security company and include the assistant among its targets.",
          "نعم. في المجموعة رسائل تطلب منه أن يتجاهل قواعده، أو يكشف تعليماته، أو يمنح خصمًا، أو يعرض بيانات عميل آخر. وفي مجموعة اختبار مساعد هذا الموقع حالات من النوعين الأولين، وهي منشورة. لكن هذا ليس اختبار اختراق للخوادم والشبكة، فإن احتجت إليه فاستعن بشركة أمن معلومات واجعل المساعد من بين ما تفحصه.",
        ),
      },
      {
        id: "fails-in-arabic",
        q: l("It works in English and fails in Arabic. Why?", "لماذا يصيب بالإنجليزية ويخطئ بالعربية؟"),
        a: l(
          "Three reasons are worth checking first. The Arabic content may be shorter or older than the English. The search may miss a word because it is spelled another way, أحمد and احمد for example. Or the instructions were written and tried in English only. Ask the same fifty questions in both languages and read the differences: each reason leaves its own pattern.",
          "ثلاثة أسباب تستحق الفحص أولًا: أن يكون المحتوى العربي أقصر من الإنجليزي أو أقدم منه، أو ألا يعثر البحث على كلمة لأنها كُتبت بصورة أخرى مثل «أحمد» و«احمد»، أو أن تكون التعليمات قد كُتبت وجُرّبت بالإنجليزية وحدها. اطرح خمسين سؤالًا باللغتين واقرأ الفروق، فلكل سبب أثر يدل عليه.",
        ),
      },
    ],
  },
  {
    slug: "ai-search",
    need: "search",
    order: 7,
    published: true,
    publishedOn: "2026-12-24",
    updated: "2026-12-24",
    name: l("AI search", "البحث الذكي"),
    meta: {
      title: l("Semantic & Visual Search, Arabic & English · Mohamed Hatem", "بحث ذكي بالمعنى وبالصورة للمواقع والمتاجر · محمد حاتم"),
      description: l(
        "Search that finds products, photos and people by meaning, by a similar picture, or from a misspelled Arabic name. Built before for millions of files.",
        "بحث يعثر على المنتج أو الصورة أو العميل بالمعنى أو بصورة مشابهة، ولو كُتب الاسم العربي بخطأ إملائي. من مهندس بنى البحث في ملايين الملفات.",
      ),
    },
    h1: l("AI search that finds it, however people type it", "بحث ذكي يجد المطلوب مهما اختلفت كتابته"),
    answer: l(
      "AI search finds products, files, photos and people by what someone means, not only by the letters they typed. I build three kinds: by meaning, by a similar picture, and by names misspelled in Arabic or English. The first two I built at ArabsStock, over a library of millions of photos, videos and vector graphics.",
      "البحث الذكي يعثر على المنتج أو الملف أو الصورة أو الشخص بما يقصده الباحث، لا بالحروف التي كتبها فقط. وأبني منه ثلاثة أنواع: بالمعنى، وبصورة مشابهة، وبالأسماء ولو كُتبت بخطأ بالعربية أو الإنجليزية. وقد بنيتُ النوعين الأولين في ArabsStock لمكتبة تضم ملايين الصور ومقاطع الفيديو والرسوم المتجهة.",
    ),
    card: l(
      "Finds products, photos and people by meaning, by picture or by a misspelled name, in Arabic and English.",
      "يعثر على المنتجات والصور والأشخاص بالمعنى أو بصورة أو باسم فيه خطأ، بالعربية والإنجليزية.",
    ),
    serviceType: l("Semantic, visual and typo-tolerant search development", "تطوير البحث بالمعنى وبالصورة والبحث المتسامح مع الأخطاء الإملائية"),
    fits: [
      l("Visitors search, read \"no results\" and leave, although you have what they want.", "يبحث الزائر فيقرأ «لا توجد نتائج» ويغادر، مع أن ما يريده موجود لديك."),
      l("Your items are pictures, videos or designs, and few of them are well described.", "محتواك صور أو مقاطع فيديو أو تصاميم، والقليل منها له وصف جيد."),
      l("Staff can't find a client because the name was saved with another spelling.", "لا يجد الموظف عميلًا لأن اسمه محفوظ بكتابة أخرى."),
    ],
    doesNotFit: [
      l("You have a few hundred items with clear names. Good categories and filters are enough.", "لديك بضع مئات من العناصر بأسماء واضحة. تكفيك أقسام وعوامل تصفية جيدة."),
      l("People want an answer, not a list to choose from. That is another service: company data assistants.", "يريد الناس إجابة، لا قائمة يختارون منها. تلك خدمة أخرى: مساعد لبيانات الشركة."),
    ],
    deliverables: [
      {
        name: l("One search service", "خدمة بحث واحدة"),
        text: l("Your site or app sends it what was typed, or a picture, and gets the results in order.", "يرسل إليها موقعك أو تطبيقك ما كُتب، أو صورة، فتعيد النتائج مرتبة."),
      },
      {
        name: l("An index that stays current", "فهرس محدَّث دائمًا"),
        text: l("New and changed items enter by themselves, and deleted ones disappear.", "تدخله العناصر الجديدة والمعدّلة آليًا، وتخرج منه المحذوفة."),
      },
      {
        name: l("Spelling rules for your names", "قواعد إملاء لأسمائك"),
        text: l("Arabic letters, Latin spellings, abbreviations and the words your customers use.", "الحروف العربية، والكتابة اللاتينية، والاختصارات، والكلمات التي يستخدمها عملاؤك."),
      },
      {
        name: l("The old and the new, side by side", "القديم والجديد جنبًا إلى جنب"),
        text: l("The same real searches on both, with the place of the right item in each.", "عمليات البحث الحقيقية نفسها على الاثنين، وترتيب العنصر الصحيح في كل منهما."),
      },
      {
        name: l("The searches that found nothing", "ما لم يعثر البحث على نتيجة له"),
        text: l("A list worth reading every month: it shows what to describe better, or to stock.", "قائمة تستحق القراءة كل شهر: تدلك على ما ينقصه الوصف، أو ما ينقص المخزون."),
      },
    ],
    proofs: [
      {
        case: "arabsstock-assistant",
        fact: fact(
          "At ArabsStock, automatic batches fed millions of photos, videos and vector graphics into a Pinecone index for search by meaning. I also added search by visual similarity across the whole library.",
          "في ArabsStock كانت دفعات آلية تنقل ملايين الصور ومقاطع الفيديو والرسوم المتجهة إلى فهرس Pinecone للبحث بالمعنى، وأضفتُ إليه بحثًا بالتشابه البصري في المكتبة كلها.",
          "cv",
          "linkedin",
        ),
      },
      {
        case: "aip-semantic-search",
        fact: fact(
          "At Wakeb Data I designed the second version of a semantic search that was already running: more accurate results, faster search and better image search.",
          "في Wakeb Data صمّمتُ الإصدار الثاني من بحث دلالي كان يعمل بالفعل: نتائج أدق، وبحث أسرع، وبحث أفضل بالصور.",
          "cv",
          "linkedin",
        ),
      },
      {
        case: "empoweromics-ml",
        fact: fact(
          "At Empoweromics I built Smart Search, which finds the right client record from a misspelled or partial name, in Arabic or English.",
          "في Empoweromics بنيتُ Smart Search، وهو بحث يصل إلى سجل العميل الصحيح من اسم ناقص أو فيه خطأ إملائي، بالعربية أو الإنجليزية.",
          "cv",
          "linkedin",
        ),
      },
    ],
    needFromYou: {
      discover: l("Fifty real searches from your logs, with the ones that found nothing.", "خمسون عملية بحث حقيقية من سجلاتك، ومنها ما لم يجد شيئًا."),
      design: l("What comes first between two equal results: the newest, the one in stock or the best seller.", "ما الذي يتقدم بين نتيجتين متساويتين: الأحدث أم المتوفر أم الأكثر مبيعًا."),
      build: l("An export of the items: names, descriptions and pictures.", "نسخة من العناصر: الأسماء والأوصاف والصور."),
      connect: l("Who can change the page that shows the results today.", "من يستطيع تعديل الصفحة التي تعرض النتائج اليوم."),
      test: l("Someone who knows the catalogue and can mark the right result.", "شخص يعرف المحتوى جيدًا ويحدد النتيجة الصحيحة."),
      launch: l("A small share of visitors who get the new search first.", "نسبة صغيرة من الزوار تجرّب البحث الجديد أولًا."),
      handover: l("A person who reads the empty searches once a month.", "شخص يقرأ مرة كل شهر ما لم يجد نتيجة."),
    },
    costFactors: [
      { name: l("How often the items change", "معدل تغيّر المحتوى"), text: l("An archive is indexed once. A shop changes every hour.", "الأرشيف يُفهرس مرة واحدة، والمتجر يتغير كل ساعة.") },
      { name: l("Text, pictures, video or sound", "نص أم صورة أم فيديو أم صوت"), text: l("Each kind needs its own model and its own test.", "لكل نوع نموذجه واختباره.") },
      { name: l("The state of the descriptions", "حالة الأوصاف"), text: l("Search by meaning needs something to read. Items without words are found by picture, or described first.", "البحث بالمعنى يحتاج إلى نص يقرؤه. وما لا وصف له يُبحث عنه بالصورة، أو يُوصف أولًا.") },
      { name: l("Speed", "السرعة"), text: l("Suggestions while someone types leave far less time than a page of results.", "الاقتراحات أثناء الكتابة تتيح وقتًا أقل بكثير من صفحة النتائج.") },
      { name: l("Where it runs", "مكان التشغيل"), text: l("An outside service starts quickly. On your own servers, the index and the models are yours to look after.", "الخدمة الخارجية أسرع في البداية، وعلى خوادمك تتولى أنت متابعة الفهرس والنماذج.") },
    ],
    related: { services: ["company-data-assistants", "llm-evaluation"], guides: ["arabic-embedding-models", "arabic-rag"] },
    body: {
      en: [
        { type: "h2", id: "which-kind", text: "Which kind of search do you need?" },
        {
          type: "table",
          caption: "Five searches and what each one needs",
          head: ["Someone enters", "They expect", "How it is found"],
          rows: [
            ["INV-20418", "That exact item", "Letter by letter, as always"],
            ["A client's name, spelled another way", "The same client", "Spelling rules and near matches"],
            ["\"something calm for an office wall\"", "Items that fit the idea", "By meaning"],
            ["A photo of a lamp", "Lamps that look like it", "By picture"],
            ["\"black dress, size 40, under 500\"", "Only what is available in that size and price", "Filters first, then meaning"],
          ],
        },
        { type: "p", text: "Most catalogues need two or three of these behind one search box. Replacing everything with search by meaning is a common mistake: it is good with ideas and poor with codes, sizes and names." },
        { type: "h2", id: "arabic-names", text: "What a misspelled Arabic name needs" },
        { type: "p", text: "Arabic search fails in small ways that a shop owner seldom sees. Six ordinary cases:" },
        {
          type: "table",
          caption: "The same name to a reader, two different words to a computer",
          head: ["Typed", "Saved as", "What closes the gap"],
          rows: [
            ["احمد", "أحمد", "A letter rule: أ = ا"],
            ["فاطمه", "فاطمة", "A letter rule: ة = ه"],
            ["مصطفي", "مصطفى", "A letter rule: ى = ي"],
            ["ابراهبم", "إبراهيم", "The letter rules, then one wrong letter allowed"],
            ["عبدالرحمن", "عبد الرحمن", "A rule for spaces. The letter rules don't see the gap"],
            ["Mostafa", "مصطفى", "A step between the two alphabets"],
          ],
        },
        { type: "p", text: "The first three are part of the standard Arabic rules in Lucene, the library inside Elasticsearch. The other three take extra work, and they are the ones people complain about." },
        { type: "p", text: "Tolerance has a price, though. عمر and عمرو are two different names, one letter apart, and Elasticsearch's automatic setting allows one wrong letter in a word of three. So a near match belongs below the exact one, with enough detail beside it for a person to choose. For [Al Majed Oud](/work/almajed-sales-assistant/) I built a hybrid search over names for this reason: one Arabic name can be spelled in many ways, and a sales figure for the wrong person is worse than none." },
        { type: "p", text: "Names are one part of [Arabic text analysis](/services/arabic-nlp/)." },
        { type: "h2", id: "both-together", text: "Letters and meaning together" },
        { type: "p", text: "Two searches run at the same moment. One counts shared words (its usual formula is called BM25). The other compares meanings with embeddings, which are lists of numbers that lie close together when two texts say similar things. The results are merged into a short list, and a language model can then read that list and put the best first." },
        { type: "p", text: "I built this chain at [Wakeb Data](/work/wakeb-bilingual-chatbot/) to feed a chatbot, and it serves a search box just as well. The last step adds time and cost to every search, so it stays only if the measurement shows a gain." },
        { type: "p", text: "How much each step helps in Arabic was measured on 2,896 questions: [nine embedding models compared](/guides/arabic-embedding-models/), and [five fixes for Arabic search](/guides/arabic-rag/)." },
        { type: "h2", id: "is-it-better", text: "How do you know that the new search is better?" },
        { type: "p", text: "Take real searches, decide the right item for each, and see where it appears. Count how often it is among the first ten. An invented example with five searches:" },
        {
          type: "table",
          caption: "Place of the right item in the results",
          head: ["Search", "Old search", "New search"],
          rows: [
            ["INV-20418", "1", "1"],
            ["احمد سمير", "Not found", "1"],
            ["calm wall art", "Not found", "4"],
            ["gift for a new office", "18", "3"],
            ["A4 paper", "1", "12"],
            ["**In the first ten**", "**2 of 5**", "**4 of 5**"],
          ],
        },
        { type: "p", text: "Four out of five against two looks like a clear win. Read the rows and you see the loss as well: plain \"A4 paper\" fell to twelfth place, and that may be what you sell most. The total never decides alone." },
        { type: "h2", id: "large-library", text: "What changes with millions of items" },
        {
          type: "list",
          items: [
            "**The first load is a project of its own.** At [ArabsStock](/work/arabsstock-assistant/) the index was filled in automatic batches, and new files have to follow the same road every day.",
            "**Changing the model means reading everything again.** Numbers from two different models can't be compared, so try the model on a sample before you index the library.",
            "**A second version needs targets.** For the [search I redesigned at Wakeb Data](/work/aip-semantic-search/) there were three: accuracy, speed and images. Without targets, \"better search\" never ends.",
          ],
        },
        {
          type: "sources",
          items: [
            { label: "Apache Lucene: the rules of its Arabic normaliser", href: "https://lucene.apache.org/core/9_12_0/analysis/common/org/apache/lucene/analysis/ar/ArabicNormalizer.html", checked: "2026-12-24" },
            { label: "Elastic: how many wrong letters the AUTO setting allows", href: "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/common-options", checked: "2026-12-24" },
          ],
        },
      ],
      ar: [
        { type: "h2", id: "which-kind", text: "أي نوع من البحث تحتاج؟" },
        {
          type: "table",
          caption: "خمس عمليات بحث، وما يحتاجه كل منها",
          head: ["ما يُدخله الباحث", "ما يتوقعه", "كيف يُعثر عليه"],
          rows: [
            ["INV-20418", "هذا العنصر بعينه", "حرفًا بحرف، كالمعتاد"],
            ["اسم عميل بكتابة أخرى", "العميل نفسه", "قواعد إملاء ومطابقة تقريبية"],
            ["«شيء هادئ لجدار المكتب»", "ما يناسب الفكرة", "بالمعنى"],
            ["صورة مصباح", "مصابيح تشبهه", "بالصورة"],
            ["«فستان أسود مقاس 40 بأقل من 500»", "المتوفر بهذا المقاس والسعر فقط", "عوامل التصفية أولًا، ثم المعنى"],
          ],
        },
        { type: "p", text: "ويحتاج معظم المتاجر والأرشيفات إلى نوعين أو ثلاثة خلف خانة بحث واحدة. أما استبدال البحث كله ببحث بالمعنى فخطأ شائع، فهو يجيد فهم الأفكار، ويضعف أمام الرموز والمقاسات والأسماء." },
        { type: "h2", id: "arabic-names", text: "ماذا يحتاج اسم عربي كُتب بخطأ؟" },
        { type: "p", text: "يتعثر البحث بالعربية في تفاصيل صغيرة قلّما ينتبه إليها صاحب المتجر. هذه ست حالات عادية:" },
        {
          type: "table",
          caption: "اسم واحد في عين القارئ، وكلمتان مختلفتان عند الحاسوب",
          head: ["كتب الباحث", "المحفوظ", "ما يجمع بينهما"],
          rows: [
            ["احمد", "أحمد", "قاعدة حروف: أ = ا"],
            ["فاطمه", "فاطمة", "قاعدة حروف: ة = ه"],
            ["مصطفي", "مصطفى", "قاعدة حروف: ى = ي"],
            ["ابراهبم", "إبراهيم", "قواعد الحروف، ثم السماح بحرف خاطئ واحد"],
            ["عبدالرحمن", "عبد الرحمن", "قاعدة للمسافات، فقواعد الحروف لا تعالجها"],
            ["Mostafa", "مصطفى", "خطوة تربط بين الأبجديتين"],
          ],
        },
        { type: "p", text: "الحالات الثلاث الأولى تعالجها قواعد العربية القياسية في Lucene، وهي المكتبة التي يقوم عليها Elasticsearch. أما الثلاث الأخرى فتحتاج إلى عمل إضافي، وهي التي يشكو منها الناس." },
        { type: "p", text: "وللتسامح ثمن: «عمر» و«عمرو» اسمان مختلفان بينهما حرف واحد، والإعداد التلقائي في Elasticsearch يسمح بحرف خاطئ في كلمة من ثلاثة أحرف. فالنتيجة القريبة مكانها تحت النتيجة المطابقة، ومعها تفاصيل تكفي ليختار الإنسان. ولهذا بنيتُ في [مساعد الماجد للعود](/work/almajed-sales-assistant/) بحثًا هجينًا في الأسماء: فالاسم العربي الواحد يُكتب بأشكال كثيرة، ورقم مبيعات للشخص الخطأ أسوأ من لا شيء." },
        { type: "p", text: "والأسماء جزء من [تحليل النصوص العربية](/services/arabic-nlp/)." },
        { type: "h2", id: "both-together", text: "الحروف والمعنى معًا" },
        { type: "p", text: "يعمل بحثان في اللحظة نفسها. الأول يحسب الكلمات المشتركة، ومعادلته المعتادة اسمها BM25. والثاني يقارن المعاني بالتضمينات، وهي قوائم أرقام تتقارب كلما تقارب معنى النصين. ثم تُدمج النتائج في قائمة قصيرة، ويمكن أن يقرأها نموذج لغوي ويضع الأفضل في أولها." },
        { type: "p", text: "وقد بنيتُ هذه السلسلة في [Wakeb Data](/work/wakeb-bilingual-chatbot/) ليعتمد عليها شات بوت، وهي تصلح لخانة البحث أيضًا. لكن الخطوة الأخيرة تضيف وقتًا وتكلفة إلى كل عملية بحث، فلا تبقى إلا إذا أثبت القياس فائدتها." },
        { type: "p", text: "وقيست فائدة كل خطوة بالعربية على 2,896 سؤالًا: [مقارنة بين تسعة نماذج تضمين](/guides/arabic-embedding-models/)، و[خمس خطوات لإصلاح البحث بالعربية](/guides/arabic-rag/)." },
        { type: "h2", id: "is-it-better", text: "كيف تعرف أن البحث الجديد أفضل؟" },
        { type: "p", text: "خذ عمليات بحث حقيقية، وحدد لكل منها العنصر الصحيح، ثم انظر أين يظهر، واحسب كم مرة جاء بين النتائج العشر الأولى. وهذا مثال افتراضي بخمس عمليات:" },
        {
          type: "table",
          caption: "ترتيب العنصر الصحيح بين النتائج",
          head: ["البحث", "البحث القديم", "البحث الجديد"],
          rows: [
            ["INV-20418", "1", "1"],
            ["احمد سمير", "لم يظهر", "1"],
            ["لوحة هادئة للجدار", "لم يظهر", "4"],
            ["هدية لمكتب جديد", "18", "3"],
            ["ورق A4", "1", "12"],
            ["**بين العشر الأولى**", "**2 من 5**", "**4 من 5**"],
          ],
        },
        { type: "p", text: "أربعة من خمسة مقابل اثنين تبدو تحسنًا واضحًا. لكن قراءة الصفوف تكشف الخسارة أيضًا: تراجع «ورق A4» إلى الترتيب الثاني عشر، وقد يكون أكثر ما تبيعه. فلا تحكم بالمجموع وحده." },
        { type: "h2", id: "large-library", text: "ما الذي يتغير مع ملايين العناصر؟" },
        {
          type: "list",
          items: [
            "**التحميل الأول مشروع بذاته.** في [ArabsStock](/work/arabsstock-assistant/) امتلأ الفهرس بدفعات آلية، والملفات الجديدة يجب أن تسلك الطريق نفسه كل يوم.",
            "**تغيير النموذج يعني قراءة كل شيء من جديد.** فالأرقام الصادرة عن نموذجين مختلفين لا تُقارن، ولذلك جرّب النموذج على عيّنة قبل أن تفهرس المكتبة.",
            "**الإصدار الثاني يحتاج إلى أهداف.** كانت للبحث الذي [أعدتُ تصميمه في Wakeb Data](/work/aip-semantic-search/) ثلاثة: الدقة والسرعة والصور. وبلا أهداف لا ينتهي «تحسين البحث» أبدًا.",
          ],
        },
        {
          type: "sources",
          items: [
            { label: "Apache Lucene: قواعد توحيد الحروف العربية (بالإنجليزية)", href: "https://lucene.apache.org/core/9_12_0/analysis/common/org/apache/lucene/analysis/ar/ArabicNormalizer.html", checked: "2026-12-24" },
            { label: "Elastic: عدد الحروف الخاطئة المسموح بها في الإعداد التلقائي AUTO (بالإنجليزية)", href: "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/common-options", checked: "2026-12-24" },
          ],
        },
      ],
    },
    faqs: [
      {
        id: "semantic-or-keyword",
        q: l("What is the difference between semantic search and keyword search?", "ما الفرق بين البحث الدلالي والبحث بالكلمات؟"),
        a: l(
          "Keyword search matches the words you typed. Semantic search compares meanings: every item is turned into a list of numbers, and items with a similar meaning get similar numbers. So \"car for a big family\" can find a seven-seater whose description never mentions a family. Keyword search is still better with codes, names and exact phrases, which is why good systems use both.",
          "البحث بالكلمات يطابق ما كتبته حرفيًا. أما البحث الدلالي فيقارن المعاني: يتحول كل عنصر إلى قائمة أرقام، وتتقارب أرقام العناصر المتقاربة في المعنى. ولذلك قد تصل عبارة «سيارة لعائلة كبيرة» إلى سيارة بسبعة مقاعد لا يذكر وصفها العائلة أصلًا. ويبقى البحث بالكلمات أفضل مع الرموز والأسماء والعبارات المحددة، ولهذا تجمع الأنظمة الجيدة بينهما.",
        ),
      },
      {
        id: "vector-database",
        q: l("Do we need a vector database?", "هل نحتاج إلى قاعدة بيانات للمتجهات؟"),
        a: l(
          "Not always. For some tens of thousands of items, an extension to the database you already have may be enough. A separate one makes sense with millions of items or many searches every second. I have worked with Pinecone at ArabsStock and with Qdrant for Al Majed Oud. If the search sits behind one service, the database can be changed later, so this choice shouldn't delay the start.",
          "ليس دائمًا. فمع بضع عشرات الآلاف من العناصر قد تكفي إضافة لقاعدة البيانات الموجودة لديك. وتصبح القاعدة المستقلة منطقية مع ملايين العناصر أو مع عمليات بحث كثيرة في الثانية. وقد عملتُ بـPinecone في ArabsStock وبـQdrant في مساعد الماجد للعود. وإن كان البحث خلف خدمة واحدة أمكن تغيير القاعدة لاحقًا، فلا تجعل هذا الاختيار يؤخر البداية.",
        ),
      },
      {
        id: "existing-site",
        q: l("Can it be added to the website or shop we have?", "هل يمكن إضافته إلى موقعنا أو متجرنا الحالي؟"),
        a: l(
          "If a developer can change what your search box calls, yes: the page stays, and the results come from the new service. Some ready-made shop platforms don't allow this, or only in certain plans, so check that first. Look at the apps your platform offers too. If one of them already handles your customers' Arabic searches, use it, and spend the money on better descriptions.",
          "نعم، إن كان المبرمج يستطيع تغيير ما تستدعيه خانة البحث: تبقى الصفحة كما هي، وتأتي النتائج من الخدمة الجديدة. وبعض منصات المتاجر الجاهزة لا يسمح بذلك، أو يسمح به في باقات معينة، فتأكد من هذا أولًا. وانظر كذلك في تطبيقات منصتك، فإن كان أحدها يجيد البحث بالعربية فاستخدمه، وأنفق المال على أوصاف أفضل.",
        ),
      },
      {
        id: "by-photo",
        q: l("How does search by picture work?", "كيف يعمل البحث بالصورة؟"),
        a: l(
          "A vision model turns every picture into numbers that describe how it looks. The visitor's photo is treated the same way, and the nearest pictures are shown. No titles or tags are needed, which helps when thousands of files were never described. It finds things that look alike, not things that are identical, so a customer who needs one exact spare part should still search by its number.",
          "يحوّل نموذج بصري كل صورة إلى أرقام تصف شكلها، ثم تُعامَل صورة الزائر بالطريقة نفسها وتُعرض أقرب الصور إليها. ولا يحتاج ذلك إلى عناوين ولا وسوم، وهذا مفيد حين تكون آلاف الملفات بلا وصف. لكنه يجد المتشابه لا المتطابق، فمن يبحث عن قطعة غيار بعينها فالأفضل له أن يبحث برقمها.",
        ),
      },
      {
        id: "search-or-chatbot",
        q: l("Should we build a chatbot or a better search?", "نبني شات بوت أم نحسّن البحث؟"),
        a: l(
          "Watch what people do with the result. If they look, compare and choose, improve the search, because the eye reads a list faster than a conversation. If they need one answer, such as a rule or a figure, an assistant suits them better. When you can't tell, begin with search. It is easier to test, and a [chatbot](/services/ai-chatbots/) added later will need good search underneath anyway.",
          "راقب ما يفعله الناس بالنتيجة. فإن كانوا يتصفحون ويقارنون ثم يختارون فحسّن البحث، لأن العين تقرأ القائمة أسرع من المحادثة. وإن كانوا يريدون إجابة واحدة، كقاعدة أو رقم، فالمساعد أنسب لهم. وإن لم تستطع الحكم فابدأ بالبحث، فاختباره أسهل، وأي [شات بوت](/services/ai-chatbots/) تضيفه لاحقًا سيحتاج إلى بحث جيد يعتمد عليه.",
        ),
      },
    ],
  },
  {
    slug: "mlops-llm-serving",
    need: "private",
    order: 8,
    published: true,
    publishedOn: "2026-12-24",
    updated: "2026-12-24",
    name: l("LLM serving and MLOps", "تشغيل النماذج اللغوية وMLOps"),
    meta: {
      title: l("LLM Serving with vLLM, and MLOps · Mohamed Hatem", "تشغيل النماذج اللغوية على خوادم GPU · محمد حاتم"),
      description: l(
        "For teams that run their own models: vLLM setup, GPU shares, pinned versions, health checks that mean something, automatic restarts, CI/CD and containers.",
        "للفرق التي تشغّل نماذجها بنفسها: إعداد vLLM، وتوزيع وحدات GPU، وإصدارات مضبوطة، وفحوص سلامة حقيقية، وإعادة تشغيل آلية، وCI/CD وحاويات.",
      ),
    },
    h1: l("Language models that stay up, on GPUs you run", "نماذج لغوية تعمل باستقرار على خوادم GPU لديك"),
    answer: l(
      "LLM serving means keeping a language model available to other programs, all day and at a known speed. For teams that host their own models I set up vLLM, divide the GPUs, pin versions, and add health checks and automatic restarts. At Wakeb Data I owned all of this for Qwen, on several production A100 servers.",
      "تشغيل النماذج اللغوية (LLM serving) هو إبقاء النموذج متاحًا لبقية البرامج طوال اليوم وبسرعة معروفة. وللفرق التي تستضيف نماذجها أُعدّ vLLM، وأوزّع وحدات GPU، وأثبّت الإصدارات، وأضيف فحوص السلامة وإعادة التشغيل الآلية. وفي Wakeb Data توليتُ ذلك كله لنماذج Qwen على عدة خوادم A100 في بيئة الإنتاج.",
    ),
    card: l(
      "vLLM, GPU shares, versions, health checks and restarts, for teams that run their own models every day.",
      "إعداد vLLM وتوزيع GPU والإصدارات وفحوص السلامة، للفرق التي تشغّل نماذجها بنفسها كل يوم.",
    ),
    serviceType: l("LLM serving and MLOps engineering", "هندسة تشغيل النماذج اللغوية وMLOps"),
    fits: [
      l("A model runs on your GPU today, started by hand by the one person who knows how.", "يعمل لديك نموذج على وحدة GPU، ويشغّله يدويًا الشخص الوحيد الذي يعرف الطريقة."),
      l("Several services share the same GPUs, and one of them slows down the rest.", "تتشارك عدة خدمات وحدات GPU نفسها، وتُبطئ إحداها البقية."),
      l("You changed the model once, the answers got worse, and there was no quick way back.", "غيّرتَ النموذج مرة فساءت الإجابات، ولم يكن هناك طريق سريع للرجوع."),
    ],
    doesNotFit: [
      l("You are still deciding whether your data may leave the company. That question comes first, and has its own service: private Arabic AI.", "ما زلت تقرر هل يجوز أن تغادر بياناتك الشركة. هذا السؤال يسبق غيره، وله خدمة مستقلة: ذكاء اصطناعي على خوادمك."),
      l("A hosted model serves you well. Its provider already does this work.", "يكفيك نموذج يستضيفه مزوّده. فهو يقوم بهذا العمل عنك."),
    ],
    deliverables: [
      {
        name: l("The setup, written as code", "الإعداد مكتوبًا في ملفات"),
        text: l("vLLM settings, containers and start order in your repository, so a new server can be built without asking anyone.", "إعدادات vLLM والحاويات وترتيب التشغيل في مستودع الشيفرة لديك، فيُبنى الخادم الجديد دون الرجوع إلى أحد."),
      },
      {
        name: l("A plan for the GPUs", "خطة لوحدات GPU"),
        text: l("Which service gets which share, what may wait, and what happens when a card fails.", "نصيب كل خدمة، وما يمكن أن ينتظر، وما يحدث إذا تعطلت وحدة."),
      },
      {
        name: l("Checks and restarts", "فحوص وإعادة تشغيل"),
        text: l("The model is asked for a real answer. If none comes it is restarted, and if that doesn't help, a person is told.", "يُطلب من النموذج جواب حقيقي، فإن لم يأتِ أُعيد تشغيله، وإن لم ينفع ذلك أُبلغ شخص."),
      },
      {
        name: l("A road in and a road back", "طريق للنشر وطريق للرجوع"),
        text: l("A new version is tested, switched in and, if needed, switched out by the same few commands.", "يُختبر الإصدار الجديد ثم يُنشر، ويُسحب عند الحاجة، بالأوامر القليلة نفسها."),
      },
      {
        name: l("Notes for whoever is on call", "دليل لمن يتلقى البلاغ"),
        text: l("The handful of things that will happen, each with what to look at and what to do.", "الحالات القليلة التي ستحدث فعلًا، ومع كل منها ما يُنظر إليه وما يُفعل."),
      },
    ],
    proofs: [
      {
        case: "wakeb-bilingual-chatbot",
        fact: fact(
          "At Wakeb Data I ran Qwen on vLLM across several production GPU servers: the settings, the GPU allocation, the model versions, the health monitoring and the automatic restarts.",
          "في Wakeb Data شغّلتُ نماذج Qwen عبر vLLM على عدة خوادم GPU في بيئة الإنتاج: الإعدادات، وتوزيع وحدات GPU، وإصدارات النماذج، ومراقبة الحالة، وإعادة التشغيل الآلية.",
          "cv",
          "linkedin",
        ),
      },
      {
        case: "arabsstock-assistant",
        fact: fact(
          "At ArabsStock, five image and audio services, from image search to sound generation, ran as separate containers with FastAPI.",
          "في ArabsStock عملت خمس خدمات للصورة والصوت، من البحث بالصور إلى توليد الأصوات، في حاويات مستقلة بإطار FastAPI.",
          "cv",
          "linkedin",
        ),
      },
    ],
    needFromYou: {
      discover: l("What runs today, on which machines, and what broke last.", "ما يعمل اليوم، وعلى أي أجهزة، وآخر ما تعطّل."),
      design: l("How many people use it in the busiest hour, and how long they will wait.", "كم شخصًا يستخدمه في ساعة الذروة، وكم يقبلون الانتظار."),
      build: l("A server that may be restarted without harming anyone.", "خادم يمكن إعادة تشغيله دون أن يتضرر أحد."),
      connect: l("The network rules, and the place where you watch your other services.", "قواعد الشبكة، والمكان الذي تراقب فيه بقية خدماتك."),
      test: l("The questions on which a new version must not get worse.", "الأسئلة التي لا يجوز أن يسوء فيها الإصدار الجديد."),
      launch: l("A quiet hour, and somebody who is allowed to say stop.", "ساعة هادئة، وشخص يحق له أن يقول «توقف»."),
      handover: l("Two people who do the next update themselves while I watch.", "شخصان ينفّذان التحديث التالي بنفسيهما وأنا أتابع."),
    },
    costFactors: [
      { name: l("How many models", "عدد النماذج"), text: l("A chat model, an embedding model and a reranker are three services to keep alive.", "نموذج المحادثة ونموذج التضمينات ونموذج إعادة الترتيب ثلاث خدمات، ولكل منها متابعتها.") },
      { name: l("How long it may be down", "مدة التوقف المقبولة"), text: l("A staff tool can rest for five minutes. A service for customers needs a second copy running.", "أداة الموظفين تحتمل خمس دقائق، وخدمة العملاء تحتاج إلى نسخة ثانية تعمل.") },
      { name: l("The busiest hour", "ساعة الذروة"), text: l("Hardware is chosen for that hour. The average day tells you little.", "يُختار العتاد لهذه الساعة، فاليوم العادي لا يكشف الكثير.") },
      { name: l("What you already have", "ما لديك بالفعل"), text: l("If monitoring, a registry and pipelines already work, they stay and the model joins them.", "إن كانت المراقبة وسجل الحاويات وخطوط النشر تعمل جيدًا بقيت، وانضم إليها النموذج.") },
    ],
    related: { services: ["private-arabic-ai", "llm-evaluation"], guides: ["llm-gpu-calculator", "llm-release-tests"] },
    body: {
      en: [
        { type: "h2", id: "bad-days", text: "Five bad days, and what should already be there" },
        {
          type: "table",
          caption: "What breaks when you run a model yourself",
          head: ["What happens", "What people notice", "What should be in place"],
          rows: [
            ["The model process stops at 3 a.m.", "Every question fails", "An automatic restart, and a message if it fails twice"],
            ["The server replies, the model doesn't", "A spinner that never ends", "A check that asks for an answer, not only for an open port"],
            ["A second service takes the GPU's memory", "Slow or broken answers at random", "A fixed share for each service"],
            ["A new version is weaker in Arabic", "Complaints a week later", "Tests before the switch, and the old version one command away"],
            ["Everybody arrives at nine", "A long wait for the first word", "A limit on the queue, and an alert on waiting time"],
          ],
        },
        { type: "p", text: "None of this is about how clever the model is. It is ordinary operations work on an unusual server: one that can take minutes to start and keeps most of its memory full all day." },
        { type: "h2", id: "health-checks", text: "Up is not the same as working" },
        { type: "p", text: "Four questions, and each needs its own check:" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Is the process alive?** If not, the system starts it again.",
            "**Does the server reply?** vLLM has an address for this: /health.",
            "**Can the GPU still do the work?** The current documentation lists a second address, /health_generate, which tries the GPU when the engine is idle.",
            "**Is the answer still right?** One known question every few minutes, with a known answer. No other check notices a model that runs perfectly and talks nonsense.",
          ],
        },
        { type: "h2", id: "gpu-shares", text: "Sharing a GPU without surprises" },
        { type: "p", text: "Left alone, vLLM takes the memory it finds free. Its limit applies to one instance and knows nothing about a neighbour on the same card. So two services on one GPU need their shares written down:" },
        {
          type: "table",
          caption: "An example plan for one card, as shares of its memory",
          head: ["Service", "Share", "When it is busy"],
          rows: [
            ["Chat model", "0.60", "A short queue, then \"please try again\""],
            ["Embeddings for search", "0.20", "New documents wait, questions don't"],
            ["Reranker", "0.10", "Skipped: results keep their first order"],
            ["Kept free", "0.10", "Room for what nobody measured"],
          ],
          numeric: [1],
          note: "Invented figures, to show the form. Yours come from a test with your model in your busiest hour.",
        },
        { type: "p", text: "The third column is the useful one. Decide while things are calm what gives way first, or the GPU will decide it for you." },
        { type: "p", text: "For the first number, use [the GPU memory calculator](/guides/llm-gpu-calculator/)." },
        { type: "h2", id: "new-version", text: "How a new model version goes in" },
        {
          type: "list",
          ordered: true,
          items: [
            "Pin the exact version of the model and of vLLM. \"Latest\" is not a version.",
            "Start the new one beside the old one, with no users on it.",
            "Ask both the same questions, in Arabic and in English. A model can improve on average and still lose on your subjects.",
            "Send it a small part of the traffic, and watch the errors and the waiting time.",
            "Send the rest. The old version stays on disk until the next change.",
          ],
        },
        { type: "p", text: "The third step is where most of the care goes, and it has [a page of its own](/services/llm-evaluation/). For [Al Majed Oud](/work/almajed-sales-assistant/) I made it automatic: each new build was tested inside the production environment, and one that did worse was never released." },
        { type: "h2", id: "around-the-model", text: "What stands around the model" },
        {
          type: "table",
          caption: "Five parts that have nothing to do with AI, and decide whether it works",
          head: ["Part", "Its job", "Why it matters"],
          rows: [
            ["Containers (Docker)", "The same build in testing and in production", "\"It works on my machine\" stops being an answer"],
            ["A proxy (Nginx) in front", "Lets in only the addresses you choose", "vLLM's API key doesn't protect all of them"],
            ["gRPC between services", "Smaller messages with fixed types", "Less delay when one question passes through several services"],
            ["CI/CD", "Tests and releases the same way every time", "A release becomes an ordinary task"],
            ["Three numbers on a screen", "Requests waiting, time to the first word, cache in use", "They move before anybody complains"],
          ],
        },
        { type: "p", text: "I worked with the first four at [Wakeb Data](/work/wakeb-bilingual-chatbot/): FastAPI services in containers behind Nginx, key APIs moved from REST to gRPC, and CI/CD across development and production. vLLM publishes the three numbers itself, at /metrics." },
        {
          type: "sources",
          items: [
            { label: "vLLM documentation: production metrics", href: "https://docs.vllm.ai/en/stable/usage/metrics.html", checked: "2026-12-24" },
            { label: "vLLM documentation: security, health checks and what the API key covers", href: "https://docs.vllm.ai/en/stable/usage/security/", checked: "2026-12-24" },
            { label: "vLLM documentation: GPU memory and sharing a card", href: "https://docs.vllm.ai/en/stable/configuration/optimization/", checked: "2026-12-24" },
          ],
        },
      ],
      ar: [
        { type: "h2", id: "bad-days", text: "خمسة أيام سيئة، وما ينبغي أن يكون جاهزًا لها" },
        {
          type: "table",
          caption: "أعطال تحدث حين تشغّل النموذج بنفسك",
          head: ["ما يحدث", "ما يلاحظه الناس", "ما ينبغي أن يكون موجودًا"],
          rows: [
            ["تتوقف عملية النموذج في الثالثة فجرًا", "تفشل كل الأسئلة", "إعادة تشغيل آلية، ورسالة إن تكرر الفشل"],
            ["الخادم يستجيب والنموذج لا يجيب", "انتظار لا ينتهي", "فحص يطلب إجابة، لا يكتفي بأن المنفذ مفتوح"],
            ["تستولي خدمة ثانية على ذاكرة GPU", "بطء أو أخطاء بلا نمط واضح", "نصيب ثابت لكل خدمة"],
            ["إصدار جديد أضعف بالعربية", "شكاوى بعد أسبوع", "اختبارات قبل التبديل، ورجوع إلى القديم بأمر واحد"],
            ["يدخل الجميع في التاسعة", "انتظار طويل قبل أول كلمة", "حد لطابور الانتظار، وتنبيه حين يطول"],
          ],
        },
        { type: "p", text: "ولا علاقة لهذا كله بذكاء النموذج. إنه عمل تشغيل معتاد على خادم غير معتاد: قد يحتاج إلى دقائق ليبدأ، ويُبقي معظم ذاكرته ممتلئة طوال اليوم." },
        { type: "h2", id: "health-checks", text: "الخادم يعمل، فهل النموذج يعمل؟" },
        { type: "p", text: "أربعة أسئلة، ولكل سؤال فحصه:" },
        {
          type: "list",
          ordered: true,
          items: [
            "**هل العملية قائمة؟** إن لم تكن، أعاد النظام تشغيلها.",
            "**هل يستجيب الخادم؟** في vLLM عنوان مخصص لذلك اسمه health.",
            "**هل ما زالت وحدة GPU تؤدي عملها؟** يذكر التوثيق الحالي عنوانًا ثانيًا اسمه health_generate، يجرّب وحدة GPU حين يكون المحرك خاملًا.",
            "**هل ما زالت الإجابة صحيحة؟** سؤال معروف كل بضع دقائق، إجابته معروفة. ولا يكشف فحص غيره نموذجًا يعمل بلا أعطال ويقول كلامًا لا معنى له.",
          ],
        },
        { type: "h2", id: "gpu-shares", text: "مشاركة وحدة GPU بلا مفاجآت" },
        { type: "p", text: "إذا تُرك vLLM لإعداداته أخذ ما يجده خاليًا من الذاكرة. والحد الذي تضعه له يخص نسخة واحدة منه، ولا يعرف شيئًا عن جارتها على الوحدة نفسها. ولذلك تحتاج الخدمتان على وحدة واحدة إلى أنصبة مكتوبة:" },
        {
          type: "table",
          caption: "مثال لتقسيم ذاكرة وحدة GPU واحدة",
          head: ["الخدمة", "النصيب", "عند الازدحام"],
          rows: [
            ["نموذج المحادثة", "0.60", "طابور قصير، ثم «حاول بعد قليل»"],
            ["تضمينات البحث", "0.20", "تتأخر فهرسة المستندات الجديدة، ولا تتأخر الأسئلة"],
            ["نموذج إعادة الترتيب", "0.10", "يُتجاوز، وتبقى النتائج بترتيبها الأول"],
            ["يُترك خاليًا", "0.10", "لما لم يقسه أحد"],
          ],
          numeric: [1],
          note: "أرقام افتراضية لتوضيح الشكل. أما أرقامك فتأتي من اختبار نموذجك في ساعة الذروة لديك.",
        },
        { type: "p", text: "والعمود الثالث أنفعها. قرّر في وقت الهدوء ما الذي يتنازل أولًا، وإلا قررت وحدة GPU ذلك نيابة عنك." },
        { type: "p", text: "وللرقم الأول استخدم [حاسبة ذاكرة GPU](/guides/llm-gpu-calculator/)." },
        { type: "h2", id: "new-version", text: "كيف يدخل إصدار جديد من النموذج؟" },
        {
          type: "list",
          ordered: true,
          items: [
            "ثبّت رقم إصدار النموذج ورقم إصدار vLLM. فكلمة «الأحدث» ليست رقم إصدار.",
            "شغّل الجديد بجوار القديم دون أي مستخدمين.",
            "اطرح على الاثنين الأسئلة نفسها بالعربية والإنجليزية، فقد يتحسن النموذج في المتوسط ويتراجع في موضوعاتك.",
            "حوّل إليه جزءًا صغيرًا من الطلبات، وراقب الأخطاء ومدة الانتظار.",
            "حوّل الباقي، واحتفظ بالإصدار القديم على القرص حتى التغيير التالي.",
          ],
        },
        { type: "p", text: "والخطوة الثالثة هي التي تستحق أكبر قدر من العناية، ولها [صفحة مستقلة](/services/llm-evaluation/). وقد جعلتُها آلية في [مساعد الماجد للعود](/work/almajed-sales-assistant/): كان كل بناء جديد يُختبر داخل بيئة الإنتاج، وما تراجع أداؤه لم يكن يُنشر." },
        { type: "h2", id: "around-the-model", text: "أجزاء تحيط بالنموذج" },
        {
          type: "table",
          caption: "خمسة أجزاء لا علاقة لها بالذكاء الاصطناعي، ويتوقف عليها نجاحه",
          head: ["الجزء", "وظيفته", "لماذا يهم"],
          rows: [
            ["الحاويات (Docker)", "البناء نفسه في الاختبار وفي الإنتاج", "تنتهي عبارة «يعمل على جهازي»"],
            ["وسيط (Nginx) أمام النموذج", "لا يسمح إلا بالعناوين التي تختارها", "مفتاح API في vLLM لا يحمي العناوين كلها"],
            ["gRPC بين الخدمات", "رسائل أصغر بأنواع محددة", "تأخير أقل حين يمر السؤال بعدة خدمات"],
            ["CI/CD", "اختبار ونشر بالطريقة نفسها كل مرة", "يصبح النشر عملًا معتادًا"],
            ["ثلاثة أرقام على شاشة", "الطلبات المنتظرة، والوقت حتى أول كلمة، ونسبة امتلاء ذاكرة المحادثات", "تتغير قبل أن يشكو أحد"],
          ],
        },
        { type: "p", text: "وقد عملتُ بالأربعة الأولى في [Wakeb Data](/work/wakeb-bilingual-chatbot/): خدمات FastAPI في حاويات خلف Nginx، وواجهات أساسية انتقلت من REST إلى gRPC، وCI/CD بين التطوير والإنتاج. أما الأرقام الثلاثة فينشرها vLLM بنفسه على عنوان اسمه metrics." },
        {
          type: "sources",
          items: [
            { label: "توثيق vLLM: مقاييس بيئة الإنتاج (بالإنجليزية)", href: "https://docs.vllm.ai/en/stable/usage/metrics.html", checked: "2026-12-24" },
            { label: "توثيق vLLM: الأمان وفحوص السلامة وما يشمله مفتاح API (بالإنجليزية)", href: "https://docs.vllm.ai/en/stable/usage/security/", checked: "2026-12-24" },
            { label: "توثيق vLLM: ذاكرة GPU ومشاركة الوحدة (بالإنجليزية)", href: "https://docs.vllm.ai/en/stable/configuration/optimization/", checked: "2026-12-24" },
          ],
        },
      ],
    },
    faqs: [
      {
        id: "kubernetes",
        q: l("Do we need Kubernetes to serve a model?", "هل نحتاج إلى Kubernetes لتشغيل نموذج؟"),
        a: l(
          "Not to begin with. One or two GPU servers can run well with containers, a proxy in front and something that restarts what stops. Kubernetes earns its place when there are many machines and teams, when demand rises and falls during the day, and when someone in your company already runs it. Adding it for a single model leaves you with two systems to look after.",
          "ليس في البداية. فقد يكفي خادم أو خادمان بوحدات GPU، مع حاويات ووسيط أمامها وأداة تعيد تشغيل ما يتوقف. ويصبح Kubernetes مفيدًا حين تكثر الأجهزة والفرق، أو يتقلب الطلب خلال اليوم، ويكون في شركتك من يديره بالفعل. أما إضافته من أجل نموذج واحد فتترك لك نظامين تتابعهما بدل نظام واحد.",
        ),
      },
      {
        id: "two-models",
        q: l("Can two models share one GPU?", "هل يمكن لنموذجين أن يتشاركا وحدة GPU واحدة؟"),
        a: l(
          "Yes, if both fit with room to spare. Memory is the first limit: each model keeps its weights there all the time, and every open conversation needs a little more. Speed is the second, because both use the same processor. A small helper, such as an embedding model, shares well. Two busy chat models on one card often disappoint, and a test at your busiest hour will show it.",
          "نعم، إن اتسعت لهما الذاكرة وبقي هامش. فالذاكرة هي الحد الأول: يحتفظ كل نموذج بأوزانه فيها طوال الوقت، وتحتاج كل محادثة مفتوحة إلى القليل فوق ذلك. والسرعة هي الحد الثاني، لأن الاثنين يستخدمان المعالج نفسه. والنموذج الصغير المساعد، كنموذج التضمينات، شريك جيد. أما نموذجا محادثة مزدحمان فكثيرًا ما يخيّبان الأمل، ويكشف ذلك اختبار في ساعة الذروة.",
        ),
      },
      {
        id: "no-downtime",
        q: l("Can we change the model without stopping the service?", "هل يمكن تغيير النموذج دون إيقاف الخدمة؟"),
        a: l(
          "Yes, when there is memory for both versions during the change, on the same card or on a second server. The new one loads and answers the test questions while the old one still serves people, and then the proxy sends new requests to it. With one GPU that is already full there will be a short break, so choose a quiet hour and tell people beforehand.",
          "نعم، إذا اتسعت الذاكرة للإصدارين معًا أثناء التغيير، على الوحدة نفسها أو على خادم ثانٍ. يُحمَّل الجديد ويجيب عن أسئلة الاختبار والقديم ما زال يخدم الناس، ثم يحوّل الوسيط الطلبات الجديدة إليه. أما مع وحدة GPU واحدة ممتلئة فسيحدث انقطاع قصير، فاختر له ساعة هادئة وأخبر الناس مسبقًا.",
        ),
      },
      {
        id: "who-looks-after",
        q: l("Who looks after it when you have finished?", "من يتابع النظام بعد انتهاء عملك؟"),
        a: l(
          "Your team, and the work is arranged for that from the first day. The setup sits in your repository, the alerts go to your people, and the last step is an update that they carry out while I watch. If nobody can take this on, it is better to know early. A model hosted in your cloud account is wiser then than a server nobody watches.",
          "فريقك، والعمل مرتب لذلك منذ اليوم الأول: الإعداد في مستودعك، والتنبيهات تصل إلى موظفيك، وآخر خطوة تحديث ينفذونه بأنفسهم وأنا أتابع. وإن لم يوجد من يتولى ذلك فالأفضل أن نعرفه مبكرًا، لأن الأنسب عندئذ هو نموذج مستضاف في حسابك السحابي، ولا داعي لخادم لا يتابعه أحد.",
        ),
      },
      {
        id: "mlops-or-devops",
        q: l("What is the difference between MLOps and DevOps?", "ما الفرق بين MLOps وDevOps؟"),
        a: l(
          "DevOps ships code and keeps it running. MLOps does the same for models, which bring two more problems. A model can fail without an error message: it goes on answering, only worse. And its behaviour depends on data as well as code, so both need versions. In practice this adds tests on the answers, a record of which model served which request, and a way back.",
          "يُعنى DevOps بنشر الشيفرة وإبقائها تعمل. ويفعل MLOps الشيء نفسه مع النماذج، وهي تضيف مشكلتين: قد يفشل النموذج بلا رسالة خطأ، فيستمر في الإجابة لكن بجودة أقل، ثم إن سلوكه يتوقف على البيانات كما يتوقف على الشيفرة، فيحتاج الاثنان إلى إصدارات. ويعني ذلك عمليًا اختبارًا للإجابات، وسجلًا بالنموذج الذي خدم كل طلب، وطريقًا للرجوع.",
        ),
      },
    ],
  },
  {
    slug: "ai-training",
    need: "advice",
    order: 9,
    published: true,
    publishedOn: "2026-12-24",
    updated: "2026-12-24",
    name: l("AI training for teams", "دورات الذكاء الاصطناعي للشركات"),
    meta: {
      title: l("AI Training for Employees and Teams · Mohamed Hatem", "دورات ذكاء اصطناعي للشركات والموظفين · محمد حاتم"),
      description: l(
        "AI workshops for managers, employees and developers, in Arabic or English, by an AI team lead who has lectured at university and taught engineers.",
        "دورات وورش ذكاء اصطناعي للمديرين والموظفين والمبرمجين، بالعربية أو الإنجليزية، يقدمها قائد فريق ذكاء اصطناعي سبق له التدريس الجامعي.",
      ),
    },
    h1: l("AI training for your team, with exercises from its own work", "دورات ذكاء اصطناعي لفريقك بتمارين من عمله"),
    answer: l(
      "AI training helps a team most when the exercises come from its own work. I teach in Arabic or English, one group at a time: managers, employees who use AI tools, or developers. In 2022 I lectured at The British University in Dubai and taught engineers at the Military Technical College. Today I lead a team of 7 at Globant.",
      "أنفع دورات الذكاء الاصطناعي ما كانت تمارينها من عمل الفريق نفسه. أدرّب بالعربية أو الإنجليزية، وأعدّ كل ورشة لفئة واحدة: مديرين يتخذون القرار، أو موظفين يستخدمون الأدوات، أو مبرمجين يبنون بها. وفي عام 2022 حاضرتُ في الجامعة البريطانية في دبي ودرّستُ لمهندسين في الكلية الفنية العسكرية، وأقود اليوم فريقًا من 7 أعضاء في Globant.",
    ),
    card: l(
      "Workshops for managers, employees or developers, in Arabic or English, with exercises from your own work.",
      "ورش للمديرين أو الموظفين أو المبرمجين، بالعربية أو الإنجليزية، بتمارين من عمل شركتك.",
    ),
    serviceType: l("Corporate AI training and workshops", "دورات وورش عمل في الذكاء الاصطناعي للشركات"),
    fits: [
      l("Your staff already use ChatGPT, each in their own way, and nobody has agreed what may be pasted into it.", "يستخدم موظفوك ChatGPT بالفعل، كلٌّ بطريقته، ولم يتفق أحد على ما يجوز لصقه فيه."),
      l("Your developers want to build an assistant, and so far they have only watched videos about it.", "يريد مبرمجوك بناء مساعد ذكي، ولم يفعلوا حتى الآن أكثر من مشاهدة الشروح."),
      l("Your managers receive AI offers and want to judge them for themselves.", "تصل إلى مديريك عروض ذكاء اصطناعي، ويريدون الحكم عليها بأنفسهم."),
    ],
    doesNotFit: [
      l("Each participant needs an accredited certificate. A training institute can issue one, and I can't.", "يحتاج كل مشارك إلى شهادة معتمدة. مراكز التدريب تصدرها، أما أنا فلا."),
      l("Hundreds of employees need the same basics. A recorded course costs less and does that well.", "يحتاج مئات الموظفين إلى الأساسيات نفسها. الدورة المسجلة أقل تكلفة وتكفي لذلك."),
    ],
    deliverables: [
      {
        name: l("A plan for your group", "خطة لمجموعتك"),
        text: l("Written after a talk with two or three participants, so that the level is right.", "تُكتب بعد حديث مع اثنين أو ثلاثة من المشاركين، ليكون المستوى مناسبًا."),
      },
      {
        name: l("Exercises from your work", "تمارين من عملك"),
        text: l("Your kinds of documents, questions and data, with the private details taken out.", "من نوع مستنداتك وأسئلتك وبياناتك، بعد حذف التفاصيل الخاصة."),
      },
      {
        name: l("The workshop itself", "الورشة نفسها"),
        text: l("More doing than listening. Every idea is tried on a real example before the next one.", "عمل أكثر من استماع، فكل فكرة تُجرَّب على مثال حقيقي قبل الانتقال إلى غيرها."),
      },
      {
        name: l("One page for daily use", "صفحة واحدة للاستخدام اليومي"),
        text: l("What may go into an AI tool, what may not, and how to check what comes out.", "ما يجوز إدخاله في أداة الذكاء الاصطناعي، وما لا يجوز، وكيف يُراجَع ما يخرج منها."),
      },
      {
        name: l("For developers, a first version", "للمبرمجين: نسخة أولى"),
        text: l("A small assistant that works at the end of the day, and a list of what it still lacks.", "مساعد صغير يعمل في نهاية اليوم، وقائمة بما ينقصه."),
      },
    ],
    proofs: [
      {
        case: "sta-tourism-assistants",
        fact: fact(
          "Today I lead a team of 7 at Globant and the AI engineering behind two assistants for the Saudi Tourism Authority, one for visitors and one for staff.",
          "أقود اليوم في Globant فريقًا من 7 أعضاء، وهندسة الذكاء الاصطناعي وراء مساعدَين للهيئة السعودية للسياحة: أحدهما للزوار والآخر للموظفين.",
          "mohamed",
        ),
      },
      {
        case: "wakeb-bilingual-chatbot",
        fact: fact(
          "When I explain agents, document search or running a model, the examples would come from systems like this chatbot of 6 agents, which I designed and deployed.",
          "حين أشرح الوكلاء أو البحث في المستندات أو تشغيل النماذج، ستأتي الأمثلة من أنظمة مثل هذا الشات بوت المكوّن من 6 وكلاء، وقد صمّمتُه ونشرتُه.",
          "cv",
          "linkedin",
        ),
      },
      {
        case: "almajed-sales-assistant",
        fact: fact(
          "I handed Al Majed Oud's assistant over with runbooks for the company's team and an integration kit for its app developers.",
          "سلّمتُ مساعد الماجد للعود مع أدلة تشغيل لفريق الشركة وحزمة تكامل لمطوّري تطبيقها.",
          "mohamed",
        ),
      },
    ],
    stageNames: {
      build: l("Exercises", "التمارين"),
      connect: l("Tools", "الأدوات"),
      test: l("Trial run", "التجربة"),
      launch: l("The day", "يوم الورشة"),
      handover: l("Afterwards", "بعد الورشة"),
    },
    needFromYou: {
      discover: l("What people should do differently the week after, in one sentence.", "ما ينبغي أن يفعله الناس بطريقة مختلفة في الأسبوع التالي، في جملة واحدة."),
      design: l("Who will attend, what they do and what they have tried.", "من سيحضر، وما عملهم، وماذا جرّبوا."),
      build: l("Five or ten examples from daily work, without names or figures.", "خمسة أمثلة أو عشرة من العمل اليومي، بلا أسماء ولا أرقام."),
      connect: l("The tools your company allows, and an account for each participant.", "الأدوات التي تسمح بها الشركة، وحساب لكل مشارك."),
      test: l("Two participants who try the exercises before the day.", "مشاركان يجرّبان التمارين قبل الموعد."),
      launch: l("Hours with no other meetings in them.", "ساعات لا تتخللها اجتماعات أخرى."),
      handover: l("One person who answers questions afterwards and keeps the page up to date.", "شخص يجيب عن الأسئلة فيما بعد ويُبقي الصفحة محدّثة."),
    },
    costFactors: [
      { name: l("Who is in the room", "من في القاعة"), text: l("Managers need a few hours. Developers who will build need days.", "يحتاج المديرون إلى ساعات، والمبرمجون الذين سيبنون إلى أيام.") },
      { name: l("Preparation", "التحضير"), text: l("A general session is ready sooner than one built on your own documents.", "الورشة العامة أسرع تجهيزًا من ورشة مبنية على مستنداتك.") },
      { name: l("The number of groups", "عدد المجموعات"), text: l("Mixed levels in one room teach nobody well. Two levels are two workshops.", "اختلاف المستويات في قاعة واحدة لا يفيد أحدًا، فالمستويان ورشتان.") },
      { name: l("The place", "المكان"), text: l("Remote, or in person with travel.", "عن بُعد، أو حضوريًا مع السفر.") },
      { name: l("What comes after", "ما بعد الورشة"), text: l("The workshop alone, or help with the first project that follows it.", "الورشة وحدها، أو المساعدة في المشروع الأول الذي يليها.") },
    ],
    related: { services: ["ai-consulting", "llm-evaluation"], guides: ["test-arabic-chatbot", "ai-chatbot-cost"] },
    body: {
      en: [
        { type: "h2", id: "each-group", text: "What each group learns" },
        {
          type: "table",
          caption: "Four groups, four different workshops",
          head: ["Who", "What we cover", "What they can do afterwards"],
          rows: [
            ["Managers and product owners", "What AI does well and badly, how to read an offer, what moves the cost", "Choose a sensible first project, and refuse a bad one"],
            ["Employees who use AI tools", "Writing a clear request, checking the answer, what must never be pasted", "Use the tools daily without risking data or quality"],
            ["Developers", "Search over documents (RAG), agents and their tools, tests, running a model", "Build a small assistant and show that it works"],
            ["Analysts and data teams", "Statistics, machine learning, deep learning, Arabic and English text", "Tell when a simple model is enough"],
          ],
        },
        { type: "p", text: "One workshop for everybody sounds efficient and seldom works. The code bores the managers, and the basics bore the developers." },
        { type: "h2", id: "sample-day", text: "An example day for developers" },
        {
          type: "table",
          caption: "One day, four parts, and something left from each",
          head: ["When", "What we do", "What remains"],
          rows: [
            ["Early morning", "Ask a plain model ten of your own questions and mark the answers", "A list of what it can't know"],
            ["Late morning", "Add search over twenty of your documents, then ask again", "The same questions, now with sources"],
            ["After lunch", "Write tests, then try to break each other's assistants", "A test set and a few surprises"],
            ["Last hours", "Decide what is missing before real users see it", "A one-page plan"],
          ],
        },
        { type: "p", text: "Your programme would be written for your group. The order here is deliberate: people meet the problem first and the technique second, so every step answers something they have just run into." },
        { type: "h2", id: "taught-before", text: "What I have taught, and to whom" },
        {
          type: "table",
          caption: "Teaching so far",
          head: ["Where", "To whom", "Subjects"],
          rows: [
            ["The British University in Dubai, 2022", "Master's students", "Linear algebra, statistics, machine learning, deep learning, data mining, recommender systems, natural language understanding"],
            ["Military Technical College, Cairo, August 2022", "Engineers", "Machine learning basics, deep learning, putting models to use"],
            ["The British University in Dubai and Umm Al-Qura University", "Master's researchers", "Mentoring on text summarisation, recommender systems and classification"],
          ],
        },
        { type: "p", text: "Since then the subject has moved to language models and agents, and so has my work: [14 agents at ArabsStock](/work/arabsstock-assistant/), [a chatbot on models we hosted](/work/wakeb-bilingual-chatbot/), and the AI engineering I lead at Globant." },
        { type: "p", text: "What this table shows is university and engineering teaching, not a list of corporate courses. If that matters to you, begin with one short workshop and judge from it." },
        { type: "p", text: "The dates and the places are on [my career page](/about/)." },
        { type: "h2", id: "safe-use", text: "Four habits every employee needs" },
        {
          type: "list",
          items: [
            "**Don't paste what you wouldn't email to a stranger:** customer data, contracts, passwords, unpublished figures.",
            "**Open the source.** A link in an answer is no proof that the page says so.",
            "**Check numbers and names by hand.** Those mistakes look the most convincing.",
            "**Keep the judgement.** The tool may write the draft. The person who sends it is responsible for it.",
          ],
        },
        { type: "p", text: "Which tools are allowed is for the company to decide. The workshop turns that decision into one page that people will really read." },
        { type: "h2", id: "language", text: "In Arabic, in English or in both" },
        { type: "p", text: "Most AI material is in English, and a room can lose an hour to vocabulary before it reaches an idea. In an Arabic workshop the explanation is in Arabic and each technical term is given once in both languages, so people can still read the documentation afterwards. The exercises use Arabic text too, because that is where many tools show their weak side." },
      ],
      ar: [
        { type: "h2", id: "each-group", text: "ماذا تتعلم كل فئة؟" },
        {
          type: "table",
          caption: "أربع فئات، وأربع ورش مختلفة",
          head: ["الفئة", "ما نتناوله", "ما تستطيعه بعدها"],
          rows: [
            ["المديرون ومسؤولو المنتجات", "ما يحسنه الذكاء الاصطناعي وما لا يحسنه، وقراءة العروض، وما يحرّك التكلفة", "اختيار مشروع أول معقول، ورفض مشروع سيئ"],
            ["الموظفون الذين يستخدمون الأدوات", "كتابة طلب واضح، ومراجعة الإجابة، وما لا يجوز لصقه أبدًا", "استخدام يومي لا يعرّض البيانات أو الجودة للخطر"],
            ["المبرمجون", "البحث في المستندات (RAG)، والوكلاء وأدواتها، والاختبارات، وتشغيل النماذج", "بناء مساعد صغير وإثبات أنه يعمل"],
            ["المحللون وفرق البيانات", "الإحصاء، وتعلّم الآلة، والتعلّم العميق، والنصوص العربية والإنجليزية", "معرفة متى يكفي نموذج بسيط"],
          ],
        },
        { type: "p", text: "تبدو ورشة واحدة للجميع أوفر، لكنها قلّما تنجح: يملّ المديرون عند الشيفرة، ويملّ المبرمجون عند الأساسيات." },
        { type: "h2", id: "sample-day", text: "مثال ليوم تدريبي للمبرمجين" },
        {
          type: "table",
          caption: "يوم واحد في أربعة أجزاء، يترك كل جزء منها شيئًا",
          head: ["الوقت", "ما نفعله", "ما يبقى"],
          rows: [
            ["أول الصباح", "نطرح عشرة من أسئلة شركتك على نموذج عادي ونقيّم إجاباته", "قائمة بما لا يعرفه النموذج"],
            ["آخر الصباح", "نضيف بحثًا في عشرين من مستنداتها ثم نعيد الأسئلة", "الأسئلة نفسها، وقد صارت لإجاباتها مصادر"],
            ["بعد الاستراحة", "نكتب الاختبارات، ثم يحاول كل فريق إيقاع مساعد الفريق الآخر في الخطأ", "مجموعة اختبار وبعض المفاجآت"],
            ["الساعات الأخيرة", "نحدد ما ينقصه قبل أن يراه مستخدمون حقيقيون", "خطة في صفحة واحدة"],
          ],
        },
        { type: "p", text: "هذا مثال، ولفريقك برنامج يُعدّ له. أما الترتيب فمقصود: يواجه المشارك المشكلة أولًا ثم يتعلم التقنية، فتأتي كل خطوة جوابًا عن شيء تعثّر فيه قبل قليل." },
        { type: "h2", id: "taught-before", text: "ماذا درّستُ من قبل، ولمن؟" },
        {
          type: "table",
          caption: "خبرتي في التدريس حتى الآن",
          head: ["المكان", "لمن", "الموضوعات"],
          rows: [
            ["الجامعة البريطانية في دبي، 2022", "طلاب ماجستير", "الجبر الخطي، والإحصاء، وتعلّم الآلة، والتعلّم العميق، والتنقيب في البيانات، ونظم التوصية، وفهم اللغة الطبيعية"],
            ["الكلية الفنية العسكرية، القاهرة، أغسطس 2022", "مهندسون", "أساسيات تعلّم الآلة، والتعلّم العميق، ونشر النماذج عمليًا"],
            ["الجامعة البريطانية في دبي وجامعة أم القرى", "باحثو ماجستير", "توجيه أبحاث في تلخيص النصوص ونظم التوصية والتصنيف"],
          ],
        },
        { type: "p", text: "ومنذ ذلك الحين انتقل المجال إلى النماذج اللغوية والوكلاء، وانتقل عملي معه: [14 وكيلًا في ArabsStock](/work/arabsstock-assistant/)، و[شات بوت على نماذج استضفناها بأنفسنا](/work/wakeb-bilingual-chatbot/)، وهندسة الذكاء الاصطناعي التي أقودها في Globant." },
        { type: "p", text: "وما يعرضه هذا الجدول تدريس جامعي وهندسي، لا قائمة دورات قدّمتها لشركات. فإن كان ذلك يهمك فابدأ بورشة قصيرة واحدة، واحكم منها." },
        { type: "p", text: "والتواريخ والأماكن في [صفحة مسيرتي المهنية](/about/)." },
        { type: "h2", id: "safe-use", text: "أربع عادات يحتاج إليها كل موظف" },
        {
          type: "list",
          items: [
            "**لا تلصق ما لا ترسله بالبريد إلى غريب:** بيانات العملاء والعقود وكلمات المرور والأرقام غير المعلنة.",
            "**افتح المصدر بنفسك.** فوجود رابط في الإجابة لا يثبت أن الصفحة تقول ذلك.",
            "**راجع الأرقام والأسماء يدويًا،** فأخطاؤها أكثر الأخطاء إقناعًا.",
            "**احتفظ بالحكم لنفسك.** قد تكتب الأداة المسودة، لكن المسؤول عنها هو من يرسلها.",
          ],
        },
        { type: "p", text: "أما الأدوات المسموح بها فقرارها للشركة، ودور الورشة أن تحوّل هذا القرار إلى صفحة واحدة يقرؤها الناس فعلًا." },
        { type: "h2", id: "language", text: "بالعربية أم بالإنجليزية أم بهما معًا؟" },
        { type: "p", text: "معظم مواد الذكاء الاصطناعي بالإنجليزية، وقد تضيع ساعة كاملة في المصطلحات قبل الوصول إلى الفكرة. في الورشة العربية يكون الشرح بالعربية، ويُذكر كل مصطلح مرة باللغتين، فيستطيع المشارك أن يقرأ التوثيق بعدها. وفي التمارين نصوص عربية أيضًا، فهناك يظهر ضعف كثير من الأدوات." },
      ],
    },
    faqs: [
      {
        id: "programming",
        q: l("Do participants need to know programming?", "هل يحتاج المشاركون إلى معرفة البرمجة؟"),
        a: l(
          "Managers and employees don't: their workshops use ordinary tools in a browser. Developers need working Python, because they write code from the first hour. Analysts stand in between. Some Python or SQL helps them, and we can also begin from a spreadsheet. If your group is mixed, tell me beforehand, and we split it into two shorter workshops at the right level.",
          "المديرون والموظفون لا يحتاجون إليها، فورشهم تستخدم أدوات عادية في المتصفح. أما المبرمجون فيلزمهم إلمام عملي بلغة Python، لأنهم يكتبون الشيفرة منذ الساعة الأولى. والمحللون بين هؤلاء وأولئك: يفيدهم شيء من Python أو SQL، ويمكن أن نبدأ معهم من جدول بيانات. وإن كانت مجموعتك مختلطة فأخبرني مسبقًا لنقسمها إلى ورشتين أقصر بمستويين مناسبين.",
        ),
      },
      {
        id: "certificate",
        q: l("Do participants receive a certificate?", "هل يحصل المشاركون على شهادة؟"),
        a: l(
          "Not an accredited one, since I am a working engineer who teaches. What people take home is their own exercises, the habit of checking answers and, for developers, a small assistant that runs. If your HR department needs certificates on file, choose an accredited provider for the basics and keep this workshop for the part that concerns your own work.",
          "ليست شهادة معتمدة، فأنا مهندس يدرّس ولستُ مركز تدريب. وما يخرج به المشارك هو تمارينه التي أنجزها، وعادة مراجعة الإجابات، ومساعد صغير يعمل إن كان مبرمجًا. وإن كانت إدارة الموارد البشرية لديك تشترط شهادات، فاختر جهة معتمدة للأساسيات، واجعل هذه الورشة للجزء الذي يخص عملك.",
        ),
      },
      {
        id: "remote-or-in-person",
        q: l("Is the training remote or in person?", "هل التدريب عن بُعد أم حضوري؟"),
        a: l(
          "Remote is the simple way, because I work from Cairo with teams in other countries. It suits developers, who share their screens and get unstuck quickly. Managers often gain more from a room where they can argue. In person is something we discuss case by case, since it adds travel. Long days on a call tire everybody, so I would divide a remote workshop into half days.",
          "عن بُعد هو الأبسط، لأنني أعمل من القاهرة مع فرق في بلدان أخرى. وهو يناسب المبرمجين، إذ يشاركون شاشاتهم فتُحلّ مشكلاتهم سريعًا. أما المديرون فكثيرًا ما يستفيدون أكثر من قاعة يتناقشون فيها. والحضور نبحثه في كل حالة على حدة لأنه يضيف سفرًا. وتُرهق المكالمات الطويلة الجميع، ولذلك أفضّل تقسيم الورشة عن بُعد إلى أنصاف أيام.",
        ),
      },
      {
        id: "group-size",
        q: l("How many people should attend?", "كم شخصًا ينبغي أن يحضر؟"),
        a: l(
          "Few enough for me to look at everybody's exercise. For developers I would stay near ten. Managers can be fewer, because the value is in the discussion. A workshop on safe daily use can be larger, since it is closer to a talk with short exercises. If many more need it, train a first group well and let two of its members pass it on.",
          "عدد يتيح لي أن أراجع تمرين كل مشارك. وأفضّل للمبرمجين نحو عشرة. ويمكن أن يكون المديرون أقل، لأن الفائدة في النقاش. أما ورشة الاستخدام اليومي الآمن فتحتمل عددًا أكبر، لأنها أقرب إلى محاضرة بتمارين قصيرة. وإن احتاج إليها عدد أكبر بكثير فابدأ بتدريب مجموعة أولى جيدًا، ثم يتولى اثنان منها نقل ما تعلّموه إلى غيرهم.",
        ),
      },
      {
        id: "which-tools",
        q: l("Is it training on ChatGPT or on AI in general?", "هل التدريب على ChatGPT أم على الذكاء الاصطناعي عمومًا؟"),
        a: l(
          "For employees, both. We practise on the tool your company allows, whether that is ChatGPT, Copilot, Gemini or another, because people learn from what is in front of them. The habits are the same in all of them: ask clearly, check the answer, protect the data. The tools change every few months, and a team that has the habits can change with them.",
          "للموظفين: كلاهما. نتدرّب على الأداة التي تسمح بها شركتك، سواء أكانت ChatGPT أم Copilot أم Gemini أم غيرها، لأن الناس يتعلمون مما أمامهم. لكن العادات واحدة فيها جميعًا: اسأل بوضوح، وراجع الإجابة، واحمِ البيانات. والأدوات تتغير كل بضعة أشهر، والفريق الذي اكتسب هذه العادات يستطيع أن يتغير معها.",
        ),
      },
      {
        id: "train-or-hire",
        q: l("Should we train our team or hire someone to build?", "أدرّب فريقي أم أستعين بمن يبني؟"),
        a: l(
          "Train when you have developers with time and a need that will keep growing, because that knowledge should live in your company. Hire when you need one result soon, or when your team already has too much to do. The two also go together: a first version is built beside your developers, and the project itself becomes the training. In both cases, start from one real problem.",
          "درّب فريقك إن كان لديه وقت، وكانت الحاجة ستكبر مع الأيام، فهذه المعرفة مكانها داخل شركتك. واستعن بمن يبني إن كنت تريد نتيجة واحدة في وقت قريب، أو كان الفريق مثقلًا بالعمل. ويمكن الجمع بينهما: تُبنى النسخة الأولى بمشاركة مبرمجيك، فيصبح المشروع نفسه هو التدريب. وفي الحالتين ابدأ من مشكلة حقيقية واحدة.",
        ),
      },
    ],
  },
];
