/** Guide 8: one agent or several. What he built is from ../profile.ts; what LangChain, LangGraph and the papers say is linked. */
import type { L10n } from "../profile.ts";
import type { Guide } from "../guides.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });
const CHECKED = "2026-12-24";

const SOURCES = [
  { en: "LangChain: multi-agent patterns, with calls and tokens for each", ar: "LangChain: أنماط تعدد الوكلاء، وعدد الاستدعاءات والوحدات النصية في كل نمط (بالإنجليزية)", href: "https://docs.langchain.com/oss/python/langchain/multi-agent" },
  { en: "LangGraph: Command, conditional edges, reducers and the step limit", ar: "LangGraph: ‏Command والحواف الشرطية ودوال الدمج وحد الخطوات (بالإنجليزية)", href: "https://docs.langchain.com/oss/python/langgraph/graph-api" },
  { en: "LangGraph: retries, timeouts and error handlers", ar: "LangGraph: إعادة المحاولة والمهلة ومعالجة الأخطاء (بالإنجليزية)", href: "https://docs.langchain.com/oss/python/langgraph/fault-tolerance" },
  { en: "LangGraph: checkpointers and stores", ar: "LangGraph: نقاط الحفظ والمخازن (بالإنجليزية)", href: "https://docs.langchain.com/oss/python/langgraph/persistence" },
  { en: "OpenAI: function calling and how many functions to offer", ar: "OpenAI: استدعاء الدوال وعدد ما يُعرض منها (بالإنجليزية)", href: "https://developers.openai.com/api/docs/guides/function-calling" },
  { en: "Anthropic: how its multi-agent research system works, and what it uses", ar: "Anthropic: كيف يعمل نظامها البحثي متعدد الوكلاء وما يستهلكه (بالإنجليزية)", href: "https://www.anthropic.com/research/multi-agent-research-system" },
  { en: "Paper: 260 agent configurations compared (arXiv 2512.08296)", ar: "ورقة علمية: مقارنة 260 تركيبة من الوكلاء (arXiv 2512.08296، بالإنجليزية)", href: "https://arxiv.org/abs/2512.08296" },
  { en: "Paper: automatically designed agent teams against one agent (arXiv 2606.13003)", ar: "ورقة علمية: فرق وكلاء صُممت آليًا في مقابل وكيل واحد (arXiv 2606.13003، بالإنجليزية)", href: "https://arxiv.org/abs/2606.13003" },
] as const;
const sources = (loc: "en" | "ar") => ({ type: "sources" as const, items: SOURCES.map((s) => ({ label: s[loc], href: s.href, checked: CHECKED })) });

export const multiAgentDesign: Guide = {
  slug: "multi-agent-design",
  service: "ai-agents",
  relatedGuide: "llm-release-tests",
  order: 8,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  name: l("One agent or many?", "وكيل واحد أم عدة وكلاء؟"),
  meta: {
    title: l("One AI Agent or Many? When to Split, and What It Costs", "وكيل ذكاء اصطناعي واحد أم عدة وكلاء؟ متى تقسّم"),
    description: l(
      "When one agent with tools is enough, when to split it, and which pattern fits. With four real systems: one agent with 96 tools, and 6, 9 and 14 agents.",
      "متى يكفي وكيل واحد بأدواته ومتى تقسّمه، والفرق بين الموجّه والمشرف والمخطط، مع أربعة أنظمة فعلية: وكيل واحد بـ96 أداة، وأنظمة من 6 و9 و14 وكيلًا.",
    ),
  },
  h1: l("One agent or many?", "وكيل ذكاء اصطناعي واحد أم عدة وكلاء؟"),
  answer: l(
    "Start with one agent and well-made tools. Split it when subjects need different knowledge, different permissions or different teams, or when parts of the work can run side by side. A long list of tools is not a reason by itself: I lead the engineering of one agent with 96. Every split adds calls, waiting time and tests.",
    "ابدأ بوكيل واحد وأدوات متقنة. وقسّمه حين تحتاج الموضوعات إلى معارف أو صلاحيات أو فرق عمل مختلفة، أو حين يمكن تنفيذ أجزاء من العمل بالتوازي. أما كثرة الأدوات فليست سببًا وحدها، فأنا أقود هندسة وكيل واحد لديه 96 أداة. وكل تقسيم يضيف استدعاءات للنموذج ووقت انتظار وشيئًا آخر يُختبر.",
  ),
  card: l("Four systems, from one agent with 96 tools to 14 agents, and what decided the shape of each.", "أربعة أنظمة، من وكيل واحد بـ96 أداة إلى 14 وكيلًا، وما الذي حدّد شكل كل منها."),
  body: {
    en: [
      { type: "h2", id: "four-systems", text: "Four systems, four shapes" },
      { type: "p", text: "I have worked on all of these. The one with 96 tools is a single agent." },
      {
        type: "table",
        caption: "What decided the shape",
        head: ["System", "Shape", "What decided it"],
        rows: [
          ["[Saudi Tourism Authority](/work/sta-tourism-assistants/), at Globant", "One agent, 96 tools, 27 of them for visitors", "Two audiences, visitors and staff. What differs is who may use which tool, and that is a rule, not a second agent"],
          ["[Wakeb Data chatbot](/work/wakeb-bilingual-chatbot/)", "6 agents, each a subgraph of its own", "Specialised jobs, and a next step that is chosen while the request runs instead of being fixed in advance"],
          ["[Al Majed Oud](/work/almajed-sales-assistant/)", "A router, a planner and 9 specialists", "Each specialist may read only the tables on its own list"],
          ["[ArabsStock](/work/arabsstock-assistant/)", "One orchestrator, 14 agents", "The jobs have little in common: search, image generation, database work, moderation"],
        ],
      },
      { type: "h2", id: "one-is-enough", text: "When one agent is enough" },
      { type: "p", text: "One agent keeps the whole conversation in one place. Nothing is lost in a handover, there is one set of instructions to correct, and a failure has one address. It stays the better choice while the same person could do every task with the same manual." },
      { type: "p", text: "The usual objection is the number of tools. OpenAI's advice is to show a model fewer than 20 functions at the start of a turn, and it calls that a soft suggestion. The answer is to show fewer, not to hire more agents:" },
      {
        type: "list",
        items: [
          "**Filter before the model sees anything.** Plain code reads who is asking and removes the tools they may not use. That is how 96 becomes 27 for a visitor.",
          "**Give each tool a narrow job** and typed inputs, so a wrong call fails at the door with a message the model can act on.",
          "**Load rare tools when they're needed.** A search over tool descriptions can stand in for dozens nobody uses in most conversations.",
        ],
      },
      { type: "h2", id: "when-to-split", text: "Four reasons to split, and two that sound good" },
      {
        type: "table",
        caption: "Ask what gets better for the user",
        head: ["Reason", "Split?", "Why"],
        rows: [
          ["The same word means different things in two subjects", "Yes", "\"Customer\" in a loyalty table is not \"customer\" in a sales table. Separate instructions keep both right"],
          ["Different permissions", "Yes", "A specialist that can only open its own tables can't leak the others, whatever it is told"],
          ["Different owners", "Yes", "Two teams can release on different days without breaking each other"],
          ["Parts that don't wait for each other", "Yes", "Three searches at once take as long as the slowest one"],
          ["The prompt has grown long", "Not yet", "Cut it first. Half of it is often there to patch cases nobody has tested"],
          ["It mirrors our departments", "No", "The user has one question. They shouldn't need to know who owns it"],
        ],
      },
      { type: "p", text: "Research points the same way. A comparison of 260 configurations found results from 80.8% better than one agent, on financial analysis that breaks into independent parts, to 70% worse, on planning where each step depends on the one before. Another study let software design the agent teams: they did worse than one agent answering several times and taking the majority, at up to ten times the cost. Teams designed by experts beat the automatic ones in its tests." },
      { type: "h2", id: "patterns", text: "Router, supervisor, handoff or graph?" },
      {
        type: "table",
        caption: "Who decides what happens next",
        head: ["Pattern", "Who decides", "Good for", "Watch for"],
        rows: [
          ["Router", "One quick call at the start", "Subjects that are easy to tell apart", "It has no memory: \"and last month?\" needs the conversation passed to it"],
          ["Supervisor", "A main agent that calls the others like tools", "Questions that touch several subjects", "Every result travels back through it, which adds a call"],
          ["Handoff", "The agent that is speaking", "Long conversations that change stage, such as sales and then support", "Agents work one after another, and the history grows"],
          ["Fixed graph", "Your code", "Steps you can draw in advance", "New kinds of question need a new drawing"],
        ],
      },
      { type: "p", text: "Real systems mix them. At Al Majed Oud a router picks the specialist, and a planner splits a compound question such as \"sales this month and the best seller in each store\". At Wakeb Data the agents are subgraphs, and LangGraph's Command moves the request between them." },
      { type: "p", text: "Command deserves a word, because it is easy to misuse. It changes the shared state and chooses the next node in one step. If you only need to choose, LangGraph's documentation recommends a conditional edge. And a fixed edge drawn from the same node still runs, so a node with both sends the request two ways." },
      { type: "h2", id: "state", text: "What agents share, and what they shouldn't" },
      {
        type: "list",
        items: [
          "**Give every field one owner.** Two agents writing to the same field is the bug you'll find last. Where both must write, say how the values combine: LangGraph calls that a reducer.",
          "**Pass results, not conversations.** A specialist needs the question, the filters and the language. It doesn't need twenty earlier messages.",
          "**Separate this conversation from the next one.** A checkpointer keeps the state of one thread. What should last between conversations goes in a store.",
          "**Don't keep it in memory.** LangGraph's in-memory saver is for development: a restart wipes it, and half-finished approvals go with it.",
        ],
      },
      { type: "h2", id: "failure", text: "When one of them fails" },
      { type: "p", text: "With several agents, some part will be down while the rest work. Decide what the user sees then, before it happens. In LangGraph the time limit applies to each attempt. A failed or timed-out attempt goes to the retry policy, and the error handler runs only when the retries are used up." },
      {
        type: "list",
        items: [
          "**Retry what is worth retrying.** LangGraph retries a node only if you give it a policy. By default that policy makes three attempts, the first included, and skips errors that would only repeat, such as a wrong type. A retry runs the whole node again from its first line.",
          "**Protect actions.** A payment or a booking needs a key made from something already saved, such as the order number, so a second attempt can't create a second booking.",
          "**Set your own step limit.** Since version 1.1.4 LangGraph stops a run after 10,007 steps by default. Two agents passing a question back and forth can spend a lot before that. A limit nearer to 25 is a safer start.",
          "**Say what is missing.** \"Here are the sales. The loyalty figures aren't available right now\" is a good answer. Half an answer that looks whole is not.",
        ],
      },
      { type: "h2", id: "cost", text: "What each shape costs" },
      { type: "p", text: "LangChain counted model calls for the same small tasks in each pattern:" },
      {
        type: "table",
        caption: "Model calls for the same jobs",
        head: ["Pattern", "One task", "The same twice", "Three subjects", "Tokens for the three"],
        rows: [
          ["Supervisor with subagents", "4", "8", "5", "9,000"],
          ["Router", "3", "6", "5", "9,000"],
          ["Handoffs", "3", "5", "7+", "14,000+"],
          ["One agent that loads skills", "3", "5", "3", "15,000"],
        ],
        numeric: [1, 2, 3, 4],
        note: "The last two columns are one question that touches three subjects. Tokens are rounded.",
      },
      { type: "p", text: "Neither number decides alone. One agent makes the fewest calls and carries the most text in each. Specialists carry little and call more often. For waiting time, count only the calls that stand in line: at 1.5 seconds each, three take 4.5 seconds and four take 6, while three specialists working at once count as one." },
      { type: "p", text: "At the far end, Anthropic reports that its agents use about four times the tokens of a chat, and its multi-agent research system about fifteen times. It also says the approach fits poorly where agents need the same context or depend on each other." },
      { type: "h2", id: "test-the-route", text: "Test the route as well as the answer" },
      { type: "p", text: "A wrong route rarely looks like an error. The wrong specialist answers fluently, from the wrong table. So the expected agent belongs in the test case, next to the expected answer. At ArabsStock, routing was measured in production alongside accuracy. At Al Majed Oud, 64 of 399 cases check only that the assistant asks for a missing detail or declines, which is one specialist's whole job." },
      { type: "h2", id: "order", text: "The order I'd build it in" },
      {
        type: "list",
        ordered: true,
        items: [
          "One agent, five tools and 30 real questions with their answers.",
          "Read the failures and sort them: instructions, search, tool or data.",
          "Filter the tools by user and by task before the model sees them.",
          "Split off one specialist, the subject with the most confused answers, and run the same questions again.",
          "Keep the split only if the numbers improved. If they didn't, put it back.",
        ],
      },
      sources("en"),
    ],
    ar: [
      { type: "h2", id: "four-systems", text: "أربعة أنظمة بأربعة أشكال" },
      { type: "p", text: "عملتُ على هذه الأنظمة كلها. وصاحب الأدوات الـ96 وكيل واحد." },
      {
        type: "table",
        caption: "ما الذي حدّد الشكل؟",
        head: ["النظام", "الشكل", "ما الذي حدّده"],
        rows: [
          ["[الهيئة السعودية للسياحة](/work/sta-tourism-assistants/)، ضمن عملي في Globant", "وكيل واحد و96 أداة، منها 27 للزوار", "جمهوران: زوار وموظفون. والاختلاف في من يحق له استخدام أي أداة، وهذه قاعدة لا وكيل ثانٍ"],
          ["[شات بوت Wakeb Data](/work/wakeb-bilingual-chatbot/)", "6 وكلاء، لكل منهم مخطط فرعي", "مهام متخصصة، وخطوة تالية تُختار أثناء تنفيذ الطلب بدل أن تكون ثابتة مسبقًا"],
          ["[الماجد للعود](/work/almajed-sales-assistant/)", "موجّه ومخطِّط و9 وكلاء متخصصين", "لا يقرأ كل متخصص إلا الجداول المدرجة في قائمته"],
          ["[ArabsStock](/work/arabsstock-assistant/)", "منسّق واحد و14 وكيلًا", "لا يجمع بين المهام الكثير: بحث، وتوليد صور، وعمليات قاعدة بيانات، ومراجعة محتوى"],
        ],
      },
      { type: "h2", id: "one-is-enough", text: "متى يكفي وكيل واحد؟" },
      { type: "p", text: "الوكيل الواحد يحتفظ بالمحادثة كلها في مكان واحد، فلا يضيع شيء عند التسليم، ولديك تعليمات واحدة تصححها، ومكان واحد تبحث فيه عن الخطأ. ويبقى الخيار الأفضل ما دام شخص واحد يستطيع أداء المهام كلها بالدليل نفسه." },
      { type: "p", text: "والاعتراض المعتاد هو كثرة الأدوات. تنصح OpenAI بأن يُعرض على النموذج أقل من 20 دالة في بداية كل دور، وتصف ذلك بأنه اقتراح غير ملزم. والحل أن تعرض عليه أدوات أقل، لا أن تزيد الوكلاء:" },
      {
        type: "list",
        items: [
          "**صفِّ الأدوات قبل أن يراها النموذج.** تعرف الشيفرة من المستخدم، فتحذف ما لا يحق له استخدامه. وبهذا تصبح الأدوات الـ96 سبعًا وعشرين أمام الزائر.",
          "**اجعل لكل أداة عملًا ضيقًا** ومدخلات محددة النوع، فيُرفض الاستدعاء الخاطئ من البداية مع رسالة يستطيع النموذج أن يتصرف بناءً عليها.",
          "**حمّل الأدوات النادرة عند الحاجة.** البحث في أوصاف الأدوات يغني عن عرض عشرات لا تُستخدم في معظم المحادثات.",
        ],
      },
      { type: "h2", id: "when-to-split", text: "أربعة أسباب للتقسيم، وسببان يبدوان مقنعين" },
      {
        type: "table",
        caption: "اسأل: ما الذي سيتحسن عند المستخدم؟",
        head: ["السبب", "هل تقسّم؟", "لماذا؟"],
        rows: [
          ["الكلمة نفسها تعني شيئين في موضوعين", "نعم", "«العميل» في جدول الولاء غير «العميل» في جدول المبيعات، والتعليمات المنفصلة تحفظ المعنيين"],
          ["صلاحيات مختلفة", "نعم", "الوكيل الذي لا يفتح إلا جداوله لا يستطيع تسريب غيرها مهما قيل له"],
          ["فرق عمل مختلفة", "نعم", "يُصدر كل فريق تعديلاته في يومه دون أن يعطّل الآخر"],
          ["أجزاء لا ينتظر بعضها بعضًا", "نعم", "ثلاث عمليات بحث معًا تستغرق وقت أبطئها فقط"],
          ["طالت التعليمات", "ليس بعد", "اختصرها أولًا، فكثير منها أُضيف لترقيع حالات لم يختبرها أحد"],
          ["ليشبه أقسام الشركة", "لا", "لدى المستخدم سؤال واحد، ولا ينبغي أن يعرف أي قسم يملك إجابته"],
        ],
      },
      { type: "p", text: "والأبحاث تشير إلى الاتجاه نفسه. قارنت دراسة 260 تركيبة، فتراوحت النتائج بين أفضل من الوكيل الواحد بنسبة 80.8% في تحليل مالي ينقسم إلى أجزاء مستقلة، وأسوأ منه بنسبة 70% في تخطيط تعتمد كل خطوة فيه على ما قبلها. وفي دراسة أخرى تولّى برنامج تصميم فرق الوكلاء، فجاءت نتائجها أقل من وكيل واحد يجيب عدة مرات ويؤخذ برأي الأغلبية، بتكلفة تصل إلى عشرة أضعاف. أما الفرق التي صممها خبراء فتفوقت في تجاربها على المصممة آليًا." },
      { type: "h2", id: "patterns", text: "موجّه أم مشرف أم تسليم أم مخطط ثابت؟" },
      {
        type: "table",
        caption: "من يقرر الخطوة التالية؟",
        head: ["النمط", "صاحب القرار", "يناسب", "انتبه إلى"],
        rows: [
          ["الموجّه (router)", "استدعاء سريع واحد في البداية", "موضوعات يسهل التمييز بينها", "لا ذاكرة له، فسؤال مثل «والشهر الماضي؟» يحتاج إلى أن تمرَّر إليه المحادثة"],
          ["المشرف (supervisor)", "وكيل رئيسي يستدعي الآخرين كأنهم أدوات", "أسئلة تمس أكثر من موضوع", "تعود كل نتيجة عبره، وهذا استدعاء إضافي"],
          ["التسليم (handoff)", "الوكيل الذي يتحدث الآن", "محادثات طويلة تنتقل من مرحلة إلى أخرى، كالبيع ثم الدعم", "يعمل الوكلاء واحدًا بعد الآخر، ويطول السجل"],
          ["المخطط الثابت", "الشيفرة", "خطوات تستطيع رسمها مسبقًا", "كل نوع جديد من الأسئلة يحتاج إلى رسم جديد"],
        ],
      },
      { type: "p", text: "والأنظمة الفعلية تمزج بينها. ففي الماجد للعود يختار الموجّه الوكيل المتخصص، ويفكك مخطِّط السؤال المركّب، مثل «مبيعات هذا الشهر وأكثر المنتجات مبيعًا في كل فرع». وفي Wakeb Data الوكلاء مخططات فرعية، وتنقل Command في LangGraph الطلب بينها." },
      { type: "p", text: "وتستحق Command وقفة لأن إساءة استخدامها سهلة. فهي تعدّل الحالة المشتركة وتختار العقدة التالية في خطوة واحدة. فإن كنت تحتاج إلى الاختيار وحده فتوثيق LangGraph ينصح بحافة شرطية. وإذا رسمتَ من العقدة نفسها حافة ثابتة فستُنفَّذ أيضًا، ويذهب الطلب في اتجاهين." },
      { type: "h2", id: "state", text: "ما يتشاركه الوكلاء، وما لا ينبغي أن يتشاركوه" },
      {
        type: "list",
        items: [
          "**لكل حقل مالك واحد.** حين يكتب وكيلان في الحقل نفسه ينشأ خطأ لن تكتشفه إلا متأخرًا. وإن كان لا بد من ذلك فحدّد كيف تُدمج القيمتان، وهو ما يسميه LangGraph ‏reducer.",
          "**مرّر النتائج لا المحادثات.** يحتاج المتخصص إلى السؤال وعوامل التصفية واللغة، لا إلى عشرين رسالة سابقة.",
          "**افصل بين هذه المحادثة وما يليها.** تحفظ نقاط الحفظ (checkpointer) حالة محادثة واحدة، أما ما يجب أن يبقى بين المحادثات فمكانه المخزن (store).",
          "**لا تترك الحالة في ذاكرة البرنامج.** الحفظ في الذاكرة في LangGraph مخصص للتطوير، وتمحوه إعادة التشغيل، ومعه الموافقات التي لم تكتمل.",
        ],
      },
      { type: "h2", id: "failure", text: "حين يتعطل أحدهم" },
      { type: "p", text: "مع تعدد الوكلاء سيأتي وقت يتعطل فيه جزء ويعمل الباقي. فقرّر مسبقًا ما الذي سيراه المستخدم حينها. وفي LangGraph تنطبق المهلة على كل محاولة، فإذا فشلت محاولة أو انتهت مهلتها قررت سياسة إعادة المحاولة هل تُعاد، ولا يعمل معالج الخطأ إلا بعد نفاد المحاولات." },
      {
        type: "list",
        items: [
          "**أعد المحاولة حين تفيد.** لا يعيد LangGraph تشغيل العقدة إلا إذا أضفتَ إليها سياسة إعادة. وهي افتراضيًا ثلاث محاولات مع الأولى، وتتجاوز أخطاءً ستتكرر حتمًا مثل نوع بيانات خاطئ. وإعادة المحاولة تشغّل العقدة كلها من سطرها الأول.",
          "**احمِ الإجراءات.** يحتاج الدفع أو الحجز إلى مفتاح مشتق من شيء محفوظ مسبقًا، كرقم الطلب، حتى لا تُنشئ المحاولة الثانية حجزًا ثانيًا.",
          "**ضع حدًا للخطوات بنفسك.** منذ الإصدار 1.1.4 يوقف LangGraph التشغيل افتراضيًا بعد 10,007 خطوات، وقد يستهلك وكيلان يتبادلان السؤال كثيرًا قبل بلوغها. والبدء بحد قريب من 25 أسلم.",
          "**صرّح بما ينقص.** «هذه أرقام المبيعات، أما أرقام الولاء فغير متاحة الآن» إجابة جيدة. ونصف إجابة تبدو كاملة ليست كذلك.",
        ],
      },
      { type: "h2", id: "cost", text: "تكلفة كل شكل" },
      { type: "p", text: "أحصت LangChain استدعاءات النموذج للمهام الصغيرة نفسها في كل نمط:" },
      {
        type: "table",
        caption: "عدد استدعاءات النموذج للمهام نفسها",
        head: ["النمط", "مهمة واحدة", "المهمة مرتين", "ثلاثة موضوعات", "وحداتها النصية"],
        rows: [
          ["مشرف ووكلاء فرعيون", "4", "8", "5", "9,000"],
          ["موجّه", "3", "6", "5", "9,000"],
          ["تسليم", "3", "5", "7+", "14,000+"],
          ["وكيل واحد يحمّل المهارات عند الحاجة", "3", "5", "3", "15,000"],
        ],
        numeric: [1, 2, 3, 4],
        note: "العمودان الأخيران لسؤال واحد يمس ثلاثة موضوعات، وأعداد الوحدات النصية (tokens) مقرّبة.",
      },
      { type: "p", text: "ولا يكفي أن تنظر إلى رقم واحد. فالوكيل الواحد أقل استدعاءً وأثقل نصًا في كل مرة، والمتخصصون أخف نصًا وأكثر استدعاءً. أما زمن الانتظار فاحسب له الاستدعاءات المتتابعة وحدها: إن استغرق كل منها 1.5 ثانية فالثلاثة 4.5 ثوانٍ والأربعة 6، بينما يُحسب ثلاثة متخصصين يعملون معًا استدعاءً واحدًا." },
      { type: "p", text: "وفي الطرف الأبعد تذكر Anthropic أن وكلاءها يستهلكون نحو أربعة أضعاف وحدات المحادثة العادية، وأن نظامها البحثي متعدد الوكلاء يستهلك نحو خمسة عشر ضعفًا. وتقول أيضًا إن هذا الأسلوب لا يناسب العمل الذي يحتاج فيه الوكلاء إلى السياق نفسه أو يعتمد بعضهم على بعض." },
      { type: "h2", id: "test-the-route", text: "اختبر المسار كما تختبر الإجابة" },
      { type: "p", text: "نادرًا ما يبدو التوجيه الخاطئ خطأً، فالوكيل غير المناسب يجيب بطلاقة من الجدول غير المناسب. لذلك اكتب في حالة الاختبار اسم الوكيل المتوقع بجانب الإجابة المتوقعة. في ArabsStock كان التوجيه يُقاس في بيئة الإنتاج إلى جانب الدقة. وفي الماجد للعود تتحقق 64 حالة من 399 من أمر واحد: أن يسأل المساعد عن التفصيل الناقص أو يعتذر، وهذا هو العمل الكامل لأحد المتخصصين." },
      { type: "h2", id: "order", text: "بأي ترتيب أبنيه؟" },
      {
        type: "list",
        ordered: true,
        items: [
          "وكيل واحد وخمس أدوات و30 سؤالًا حقيقيًا مع إجاباتها.",
          "اقرأ الإخفاقات وصنّفها: تعليمات أو بحث أو أداة أو بيانات.",
          "صفِّ الأدوات بحسب المستخدم والمهمة قبل أن يراها النموذج.",
          "افصل متخصصًا واحدًا، للموضوع الأكثر خلطًا في إجاباته، وأعد الأسئلة نفسها.",
          "أبقِ التقسيم إن تحسنت الأرقام، وإلا فأعد الأمر كما كان.",
        ],
      },
      sources("ar"),
    ],
  },
  faqs: [
    {
      id: "how-many-tools",
      q: l("How many tools can one agent handle?", "كم أداة يستطيع وكيل واحد التعامل معها؟"),
      a: l(
        "There is no fixed number, because what matters is how many it sees at once and how alike they are. Ten tools with overlapping names confuse a model more than forty that are clearly different. Measure it: write cases that name the right tool for each question, add tools in groups, and watch when the choice starts to slip.",
        "لا يوجد رقم ثابت، فالمهم كم أداة يراها في المرة الواحدة ومدى تشابهها. وعشر أدوات متقاربة الأسماء تربك النموذج أكثر من أربعين مختلفة بوضوح. قِس ذلك بنفسك: اكتب حالات تحدد الأداة الصحيحة لكل سؤال، وأضف الأدوات على دفعات، وراقب متى يبدأ الاختيار في التراجع.",
      ),
    },
    {
      id: "langgraph-needed",
      q: l("Do I need LangGraph for this?", "هل أحتاج إلى LangGraph لهذا؟"),
      a: l(
        "Not for one agent with a few tools: a loop in plain code does that. It earns its place when a run has to pause for a person's approval and continue the next day, when a failed step should resume instead of starting again, or when several paths run at once. Those are hard to write well by hand, and easy to get almost right.",
        "ليس لوكيل واحد وأدوات قليلة، فحلقة في شيفرة عادية تكفي. وتظهر فائدته حين يجب أن يتوقف التشغيل لموافقة إنسان ثم يُستأنف في اليوم التالي، أو حين ينبغي أن تُستأنف خطوة فاشلة بدل البدء من جديد، أو حين تعمل عدة مسارات معًا. فهذه أمور تصعب كتابتها يدويًا بإتقان، ويسهل أن تخرج شبه صحيحة.",
      ),
    },
    {
      id: "different-models",
      q: l("Can each agent use a different model?", "هل يمكن أن يستخدم كل وكيل نموذجًا مختلفًا؟"),
      a: l(
        "Yes, and it is one of the better reasons to split. Al Majed Oud's assistant used Azure OpenAI models in tiers, so a simple step didn't pay for the strongest model. Start with one good model everywhere, get the tests passing, then move one agent at a time to a cheaper model and keep the change only if its cases still pass.",
        "نعم، وهذا من أفضل أسباب التقسيم. فقد استخدم مساعد الماجد للعود نماذج Azure OpenAI على مستويات، فلم تدفع الخطوة البسيطة ثمن أقوى نموذج. ابدأ بنموذج جيد واحد في كل مكان حتى تنجح الاختبارات، ثم انقل وكيلًا واحدًا في كل مرة إلى نموذج أرخص، ولا تُبقِ التغيير إلا إذا ظلت حالاته ناجحة.",
      ),
    },
    {
      id: "merge-back",
      q: l("When should several agents become one again?", "متى تعيد دمج عدة وكلاء في وكيل واحد؟"),
      a: l(
        "When most questions pass through the same two agents in the same order, they are one agent with a delay in the middle. Two other signs: the instructions of both have grown nearly identical, or most failures happen at the handover between them. Merge them, run the whole test set again, and compare the time as well as the answers.",
        "حين تمر معظم الأسئلة بالوكيلين نفسيهما وبالترتيب نفسه، فهما في الحقيقة وكيل واحد يتوسطه تأخير. وهناك علامتان أخريان: أن تصبح تعليماتهما شبه متطابقة، أو أن تقع معظم الأخطاء عند التسليم بينهما. ادمجهما، وشغّل مجموعة الاختبار كلها من جديد، وقارن الزمن كما تقارن الإجابات.",
      ),
    },
  ],
};
