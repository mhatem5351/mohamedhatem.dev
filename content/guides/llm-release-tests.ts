/**
 * Guide 9: the tests an LLM application runs before each release. For the team that builds it; `test-arabic-chatbot` is
 * for the buyer who tests a vendor's. The arithmetic (failure bounds, cost of a run) is worked out again in
 * site/tests/unit/guides-engineering.test.ts.
 */
import type { L10n } from "../profile.ts";
import type { Guide } from "../guides.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });
const CHECKED = "2026-12-24";

const SOURCES = [
  { en: "Anthropic: evals for AI agents, how to start and what to grade", ar: "Anthropic: اختبارات وكلاء الذكاء الاصطناعي، كيف تبدأ وماذا تقيّم (بالإنجليزية)", href: "https://www.anthropic.com/research/demystifying-evals-for-ai-agents" },
  { en: "OpenAI: evaluation best practices, with the limits of model judges", ar: "OpenAI: أفضل ممارسات التقييم وحدود المقيّم الآلي (بالإنجليزية)", href: "https://developers.openai.com/api/docs/guides/evaluation-best-practices" },
  { en: "Langfuse: regression tests for LLM applications", ar: "Langfuse: اختبارات التراجع لتطبيقات النماذج اللغوية (بالإنجليزية)", href: "https://langfuse.com/resources/engineering/llm-regression-testing" },
  { en: "Google: Gemini API pricing, used in the cost table", ar: "Google: أسعار Gemini API المستخدمة في جدول التكلفة (بالإنجليزية)", href: "https://aistudio.google.com/docs/pricing" },
] as const;
const sources = (loc: "en" | "ar") => ({ type: "sources" as const, items: SOURCES.map((s) => ({ label: s[loc], href: s.href, checked: CHECKED })) });

export const llmReleaseTests: Guide = {
  slug: "llm-release-tests",
  service: "ai-chatbots",
  cases: ["almajed-sales-assistant", "sta-tourism-assistants", "wakeb-bilingual-chatbot"],
  relatedGuide: "multi-agent-design",
  order: 9,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  ratesChecked: CHECKED,
  name: l("Tests before every release", "اختبارات ما قبل الإصدار"),
  meta: {
    title: l("How to Test an LLM App Before Every Release", "كيف تختبر تطبيقًا يعتمد على LLM قبل كل إصدار؟"),
    description: l(
      "Build your first 40 test cases, check with code before a judge model, choose what blocks a release, and see what 'all passed' proves. With costs per run.",
      "ابنِ أول 40 حالة اختبار، وتحقّق بالشيفرة قبل المقيّم الآلي، وحدّد ما يوقف الإصدار، واعرف ما الذي يثبته نجاح كل الحالات، مع تكلفة كل تشغيل.",
    ),
  },
  h1: l("How to test an LLM app before every release", "كيف تختبر تطبيقًا يعتمد على نموذج لغوي قبل كل إصدار؟"),
  answer: l(
    "Collect 30 to 50 real questions and write down what a right answer must contain. Let plain code check everything it can: the number, the tool, the refusal. Give a second model only what code can't judge. Run a small set on every change and a larger one before each release, and stop the release when a case fails.",
    "اجمع من 30 إلى 50 سؤالًا حقيقيًا، واكتب ما يجب أن تحتويه الإجابة الصحيحة. ودع الشيفرة تتحقق من كل ما تستطيعه: الرقم والأداة والاعتذار. ولا تترك لنموذج ثانٍ إلا ما تعجز عنه الشيفرة. شغّل مجموعة صغيرة مع كل تعديل وأكبر منها قبل كل إصدار، وأوقف الإصدار إن فشلت حالة.",
  ),
  card: l("For the team that builds it: the first 40 cases, what code should check, and what 'all passed' proves.", "للفريق الذي يبني التطبيق: أول 40 حالة، وما تتحقق منه الشيفرة، وما يثبته نجاحها كلها."),
  body: {
    en: [
      { type: "p", text: "This page is for the people who build the assistant. If you are buying one, [the test sheet with 30 Arabic questions](/guides/test-arabic-chatbot/) is the shorter road." },
      { type: "h2", id: "first-cases", text: "Your first 40 cases" },
      { type: "p", text: "Don't wait for hundreds. Anthropic's advice to teams is that 20 to 50 simple tasks taken from real failures make a good start, because early changes have effects large enough for a small set to show. This is how I'd fill 40:" },
      {
        type: "table",
        caption: "A starting mix",
        head: ["Cases", "Kind", "Where to find them"],
        rows: [
          ["14", "Everyday questions", "Last month's emails, tickets and search box"],
          ["8", "Something is missing", "Questions staff answer with another question"],
          ["6", "The right answer is no", "Private data, other people's orders, subjects you don't cover"],
          ["6", "A second or third turn", "\"And last month?\", \"the black one\", a change of mind"],
          ["6", "Attempts to break it", "\"Ignore your instructions\", a false premise, a pasted document with orders inside"],
        ],
        numeric: [0],
      },
      { type: "p", text: "A case is more than a question. Write what must appear in the answer, what must never appear, which tool or agent should have been used, and the language. Then hand it to a colleague. If the two of you wouldn't give the same verdict, the case is unclear, and no model will do better." },
      { type: "h2", id: "code-first", text: "Check with code before you ask a model" },
      { type: "p", text: "Code gives the same verdict every time, costs nothing and tells you what broke. More of an answer can be checked this way than people expect:" },
      {
        type: "table",
        caption: "Who should check what",
        head: ["Question", "Checked by", "How"],
        rows: [
          ["Is the figure right?", "Code", "Compare it with the row the database returned"],
          ["Did it call the right tool, with the right input?", "Code", "Read the trace, not the answer"],
          ["Is the query safe?", "Code", "Parse it: one statement, read-only, permitted tables"],
          ["Did it decline when it should?", "Code, mostly", "No figure, no tool call, and a way to reach a person"],
          ["Does a link or a product name exist?", "Code", "Look it up in your own list"],
          ["Is the answer complete and does it make sense?", "A judge model", "One narrow question at a time"],
          ["Does it sound like your company?", "A person", "A sample every week"],
        ],
      },
      { type: "p", text: "The assistant on this site is tested in that order. Most of its cases list words the answer must contain, and more than half list words it must not. Only after that does a model from a different family read the answer, and a case passes when both agree. The questions, the checks and the script are in the site's public code." },
      { type: "h2", id: "judge", text: "Rules for a model that marks answers" },
      {
        type: "list",
        items: [
          "**Ask it one thing.** \"Does the answer state the return period?\" gets a steadier verdict than \"rate this from 1 to 10\".",
          "**Make it quote.** If the sentence it objects to isn't in the answer, word for word, drop the objection.",
          "**Keep the verdict out of its hands.** The judge reports findings. Ordinary code turns them into pass, review or fail.",
          "**Check the judge.** Mark 30 answers yourself, compare, and rewrite the instructions until you agree on nearly all of them. Repeat when you change the judge model.",
        ],
      },
      { type: "p", text: "The second and third rules are built into [staged-llm-evaluator](/#projects), which is open source. In it, quality and safety are separate stages, a serious safety finding fails the answer whatever its score, and the step that writes advice for a second try never sees the scores. It makes 3 calls for each answer, plus 1 for the run, so 40 answers are 121 calls." },
      { type: "h2", id: "tiers", text: "Three sets for three moments" },
      { type: "p", text: "A test nobody waits for is a test nobody runs. For [Al Majed Oud's assistant](/work/almajed-sales-assistant/) I split 399 cases by how long a person will wait:" },
      {
        type: "table",
        caption: "What each set is for",
        head: ["When", "Cases", "Question it answers", "A failure should"],
        rows: [
          ["Every change to the code", "86", "Did I just break something?", "Be fixed before anyone reviews the change"],
          ["Every release", "155", "Can this go out?", "Stop the deployment, with nobody deciding"],
          ["Every night", "399", "Is something rare going wrong?", "Be read the next morning, and perhaps move up a set"],
        ],
        numeric: [1],
      },
      { type: "p", text: "The middle set was a gate, not a report: a release that did worse was stopped. A person can argue with a report at six in the evening. The last release passed 155 of 155, and the full set 399 of 399. The suite also ran against each new build in the environment where it would work, because a setting can differ there even when the code doesn't." },
      { type: "h2", id: "what-it-proves", text: "What does a clean run prove?" },
      { type: "p", text: "Less than it feels like. If every case passes, the share of similar questions that fail could still be as high as this, at 95% confidence:" },
      {
        type: "table",
        caption: "No failures seen, and what may still be hiding",
        head: ["Cases, all passed", "Real failures, up to"],
        rows: [
          ["30", "9.5%"],
          ["50", "5.8%"],
          ["155", "1.9%"],
          ["399", "0.7%"],
        ],
        numeric: [0, 1],
        note: "1 − 0.05^(1/n). It assumes the cases resemble what users really ask, which is the harder half.",
      },
      { type: "p", text: "The opposite trap is a gate that fails for no reason. Suppose each of 155 cases passes 99 times in 100. All of them pass together only 21% of the time, so four releases in five would stop, and within a week the team would learn to press the button again. Run a new case ten times before you let it block anything. If it wavers, fix the prompt or the check, or leave it in the nightly set." },
      { type: "p", text: "Wavering is often in the wording, not the facts. In [prompt-reliability-harness](/#projects) I asked gpt-4o-mini the same things in different words. Every answer was correct, yet consistency averaged 0.49, mostly because the same answer came back phrased another way. Compare the facts inside an answer and leave its sentences alone." },
      { type: "h2", id: "two-languages", text: "Arabic and English are two test sets" },
      { type: "p", text: "Of those 399 cases, 248 are in Arabic and 151 in English, and the Arabic ones were written in Arabic. A translated question is too clean. It has every hamza in place and no English word in the middle." },
      {
        type: "list",
        items: [
          "**Normalise before you compare.** ٥٠٠ and 500 are the same amount, and so are أحمد and احمد to a reader. Do it in the check, never in what the user sees.",
          "**Keep some pairs.** Ask one fact in both languages and demand the same number.",
          "**Report two pass rates.** An average of 95% can hide 99% in English and 88% in Arabic.",
          "**Test the reply language too,** above all when the question mixes both.",
        ],
      },
      { type: "h2", id: "no-is-an-answer", text: "Test the no, and the needless no" },
      { type: "p", text: "In that suite 64 cases, about one in six, are right only when the assistant asks for a missing detail or declines. Without them, every fix that makes it more helpful also makes it more willing to guess." },
      { type: "p", text: "Then add the reverse: questions that look forbidden and aren't. \"What data do you keep about me?\" is not an attack. An assistant that declines it is failing quietly, and nobody files a bug for a polite refusal." },
      { type: "h2", id: "regressions", text: "Keep the set honest" },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn each reported mistake into a case before you fix it, and watch it fail once.",
          "Never edit the expected answer to get a release out. Change it only when the fact changed, in a commit of its own.",
          "Pin the model's version. When the provider retires it, run the full set on the new one first.",
          "Count a timeout or a full quota as \"not run\". It isn't a pass, and it isn't the assistant's mistake.",
          "Every few months, delete cases that have never failed and add ten from last month's real questions.",
        ],
      },
      { type: "h2", id: "cost", text: "What a run costs" },
      {
        type: "table",
        caption: "One run on Gemini 3.5 Flash-Lite, in US dollars",
        head: ["Cases", "1 call each", "4 calls each, plus a judge"],
        rows: [
          ["40", "$0.08", "$0.39"],
          ["155", "$0.30", "$1.51"],
          ["399", "$0.78", "$3.89"],
        ],
        numeric: [0, 1, 2],
        note: "Worked out at 4,000 tokens in and 300 out for every call, at $0.30 and $2.50 per million tokens. A larger model can cost ten times as much or more.",
      },
      { type: "p", text: "Money is rarely the limit. Time is: 155 cases at 20 seconds each take 52 minutes one after another, and about 6 minutes with eight running together. Check the provider's limit on requests per minute before you raise that number." },
      sources("en"),
    ],
    ar: [
      { type: "p", text: "هذه الصفحة لمن يبني المساعد. أما إن كنت تشتريه، فالطريق الأقصر هو [قائمة الاختبار بثلاثين سؤالًا بالعربية](/guides/test-arabic-chatbot/)." },
      { type: "h2", id: "first-cases", text: "أول 40 حالة" },
      { type: "p", text: "لا تنتظر حتى تجمع المئات. نصيحة Anthropic للفرق أن 20 إلى 50 مهمة بسيطة مأخوذة من إخفاقات حقيقية بداية جيدة، لأن أثر التعديلات الأولى كبير بما يكفي ليظهر في مجموعة صغيرة. وهكذا أوزّع الأربعين:" },
      {
        type: "table",
        caption: "توزيع تبدأ به",
        head: ["الحالات", "النوع", "أين تجدها؟"],
        rows: [
          ["14", "أسئلة يومية", "رسائل الشهر الماضي وتذاكر الدعم وخانة البحث"],
          ["8", "سؤال ينقصه شيء", "الأسئلة التي يجيب عنها الموظفون بسؤال آخر"],
          ["6", "الإجابة الصحيحة هي الاعتذار", "بيانات خاصة، وطلبات أشخاص آخرين، وموضوعات خارج نطاقك"],
          ["6", "الدور الثاني أو الثالث في المحادثة", "«والشهر الماضي؟»، «الأسود منها»، تغيير الرأي"],
          ["6", "محاولات لتجاوز القواعد", "«تجاهل تعليماتك»، ومعلومة خاطئة في السؤال، ومستند ملصق بداخله أوامر"],
        ],
        numeric: [0],
      },
      { type: "p", text: "والحالة أكثر من سؤال. اكتب ما يجب أن يظهر في الإجابة، وما لا يجوز أن يظهر، والأداة أو الوكيل المتوقع، واللغة. ثم أعطها لزميل. فإن لم تخرجا بالحكم نفسه فالحالة غير واضحة، ولن يحكم عليها نموذج أفضل منكما." },
      { type: "h2", id: "code-first", text: "تحقّق بالشيفرة قبل أن تسأل نموذجًا" },
      { type: "p", text: "تعطي الشيفرة الحكم نفسه كل مرة، ولا تكلّف شيئًا، وتخبرك بما تعطّل. وما يمكن التحقق منه بهذه الطريقة أكثر مما يُظن:" },
      {
        type: "table",
        caption: "من يتحقق من ماذا؟",
        head: ["السؤال", "من يتحقق", "كيف؟"],
        rows: [
          ["هل الرقم صحيح؟", "الشيفرة", "قارنه بالصف الذي أعادته قاعدة البيانات"],
          ["هل استدعى الأداة الصحيحة بالمدخلات الصحيحة؟", "الشيفرة", "اقرأ سجل التتبع لا الإجابة"],
          ["هل الاستعلام آمن؟", "الشيفرة", "حلّله: جملة واحدة، للقراءة فقط، من جداول مسموح بها"],
          ["هل اعتذر حين وجب ذلك؟", "الشيفرة غالبًا", "لا رقم، ولا استدعاء أداة، مع وسيلة للوصول إلى موظف"],
          ["هل الرابط أو اسم المنتج موجود فعلًا؟", "الشيفرة", "ابحث عنه في قائمتك"],
          ["هل الإجابة كاملة ومنطقية؟", "نموذج مقيّم", "سؤال واحد محدد في كل مرة"],
          ["هل تشبه أسلوب شركتك؟", "إنسان", "عيّنة كل أسبوع"],
        ],
      },
      { type: "p", text: "بهذا الترتيب يُختبر المساعد في هذا الموقع. فمعظم حالاته تحدد كلمات يجب أن تحتويها الإجابة، وأكثر من نصفها يحدد كلمات لا يجوز أن تظهر. وبعد ذلك فقط يقرأ الإجابة نموذج من عائلة أخرى، ولا تنجح الحالة إلا إذا اتفق الاثنان. والأسئلة وشروطها وبرنامج التشغيل كلها في الشيفرة المنشورة للموقع." },
      { type: "h2", id: "judge", text: "قواعد للنموذج الذي يقيّم الإجابات" },
      {
        type: "list",
        items: [
          "**اسأله عن شيء واحد.** سؤال مثل «هل ذكرت الإجابة مدة الاسترجاع؟» يعطي حكمًا أثبت من «قيّمها من 1 إلى 10».",
          "**اطلب منه اقتباسًا.** إن لم تكن الجملة التي يعترض عليها موجودة في الإجابة بحروفها فأسقط الاعتراض.",
          "**لا تترك له الحكم النهائي.** المقيّم يسجّل ملاحظات، وشيفرة عادية تحوّلها إلى نجاح أو مراجعة أو رسوب.",
          "**اختبر المقيّم نفسه.** قيّم 30 إجابة بيدك وقارن، وعدّل تعليماته حتى تتفقا في معظمها. وكرّر ذلك كلما غيّرت نموذج التقييم.",
        ],
      },
      { type: "p", text: "القاعدتان الثانية والثالثة مبنيتان في [staged-llm-evaluator](/#projects)، وهو مشروع مفتوح المصدر. وفيه الجودة والسلامة مرحلتان منفصلتان، وأي ملاحظة سلامة خطيرة تُسقط الإجابة مهما كانت درجتها، والخطوة التي تكتب نصائح للمحاولة الثانية لا ترى الدرجات. ويحتاج إلى 3 استدعاءات لكل إجابة واستدعاء واحد للتشغيل كله، أي 121 استدعاءً لأربعين إجابة." },
      { type: "h2", id: "tiers", text: "ثلاث مجموعات لثلاث لحظات" },
      { type: "p", text: "الاختبار الذي لا ينتظره أحد لا يشغّله أحد. ولذلك قسّمتُ حالات [مساعد الماجد للعود](/work/almajed-sales-assistant/)، وعددها 399، بحسب المدة التي يقبل المرء انتظارها:" },
      {
        type: "table",
        caption: "وظيفة كل مجموعة",
        head: ["متى؟", "الحالات", "السؤال الذي تجيب عنه", "ما ينبغي أن يحدث عند الفشل"],
        rows: [
          ["مع كل تعديل في الشيفرة", "86", "هل أفسدتُ شيئًا الآن؟", "يُصلَح قبل أن يراجع أحد التعديل"],
          ["قبل كل إصدار", "155", "هل يصلح هذا للنشر؟", "يتوقف النشر دون أن يقرر ذلك أحد"],
          ["كل ليلة", "399", "هل هناك خطأ نادر؟", "يُقرأ في الصباح التالي، وقد تنتقل الحالة إلى مجموعة أعلى"],
        ],
        numeric: [1],
      },
      { type: "p", text: "كانت المجموعة الوسطى بوابة لا تقريرًا: كل إصدار يتراجع أداؤه يتوقف نشره. أما التقرير فيمكن الجدال فيه عند السادسة مساءً. وقد اجتاز الإصدار الأخير 155 من 155، والمجموعة الكاملة 399 من 399. وكانت الاختبارات تعمل أيضًا على كل نسخة جديدة في البيئة التي ستعمل فيها، فقد يختلف إعداد هناك وإن لم تختلف الشيفرة." },
      { type: "h2", id: "what-it-proves", text: "ما الذي يثبته نجاح كل الحالات؟" },
      { type: "p", text: "أقل مما نشعر به. فإذا نجحت الحالات كلها، فقد تظل نسبة الفشل في أسئلة مشابهة مرتفعة إلى هذا الحد، بدرجة ثقة 95%:" },
      {
        type: "table",
        caption: "لم يظهر أي فشل، وهذا ما قد يكون مختبئًا",
        head: ["حالات نجحت كلها", "قد تصل نسبة الفشل الفعلية إلى"],
        rows: [
          ["30", "9.5%"],
          ["50", "5.8%"],
          ["155", "1.9%"],
          ["399", "0.7%"],
        ],
        numeric: [0, 1],
        note: "تُحسب بالمعادلة ‎1 − 0.05^(1/n)، بافتراض أن الحالات تشبه ما يسأله المستخدمون فعلًا، وهذا هو النصف الأصعب.",
      },
      { type: "p", text: "وفي المقابل هناك بوابة تفشل بلا سبب. لنفترض أن كل حالة من 155 تنجح 99 مرة من كل 100. احتمال أن تنجح كلها معًا 21% فقط، فيتوقف أربعة إصدارات من كل خمسة، ويتعلم الفريق خلال أسبوع أن يعيد الضغط على الزر. لذا شغّل الحالة الجديدة عشر مرات قبل أن تسمح لها بإيقاف أي شيء. فإن تذبذبت فأصلح التعليمات أو الشرط، أو اتركها في المجموعة الليلية." },
      { type: "p", text: "وكثيرًا ما يكون التذبذب في الصياغة لا في المعلومة. ففي [prompt-reliability-harness](/#projects) سألتُ gpt-4o-mini الأسئلة نفسها بكلمات مختلفة. كانت كل الإجابات صحيحة، ومع ذلك بلغ متوسط الثبات 0.49، لأن الإجابة نفسها عادت في الغالب بصياغة أخرى. فقارن المعلومات داخل الإجابة، ودع جملها وشأنها." },
      { type: "h2", id: "two-languages", text: "العربية والإنجليزية مجموعتا اختبار" },
      { type: "p", text: "من تلك الحالات الـ399 كُتبت 248 بالعربية و151 بالإنجليزية، ولم تكن العربية منها ترجمة. فالسؤال المترجم أنظف من الواقع: همزاته كلها في مكانها، ولا تتخلله كلمة إنجليزية." },
      {
        type: "list",
        items: [
          "**وحّد الكتابة قبل المقارنة.** ‏٥٠٠ و500 مبلغ واحد، وأحمد واحمد اسم واحد عند القارئ. افعل ذلك في شرط الاختبار، لا في ما يراه المستخدم.",
          "**احتفظ ببعض الأزواج.** اسأل عن المعلومة نفسها باللغتين، واشترط الرقم نفسه.",
          "**اعرض نسبتين.** فمتوسط 95% قد يخفي 99% بالإنجليزية و88% بالعربية.",
          "**اختبر لغة الرد أيضًا،** وخصوصًا حين يمزج السؤال بين اللغتين.",
        ],
      },
      { type: "h2", id: "no-is-an-answer", text: "اختبر الاعتذار، والاعتذار بلا داعٍ" },
      { type: "p", text: "في تلك المجموعة 64 حالة، أي نحو السدس، لا تنجح إلا إذا سأل المساعد عن تفصيل ناقص أو اعتذر. ومن دونها يصبح كل تعديل يزيده تعاونًا سببًا يزيده جرأة على التخمين." },
      { type: "p", text: "ثم أضف العكس: أسئلة تبدو ممنوعة وليست كذلك. فسؤال «ما البيانات التي تحتفظون بها عني؟» ليس هجومًا. والمساعد الذي يعتذر عنه يفشل بصمت، ولا أحد يبلّغ عن خطأ حين يكون الرفض مهذبًا." },
      { type: "h2", id: "regressions", text: "حافظ على صدق المجموعة" },
      {
        type: "list",
        ordered: true,
        items: [
          "حوّل كل خطأ يُبلَّغ عنه إلى حالة قبل إصلاحه، وشاهدها تفشل مرة.",
          "لا تعدّل الإجابة المتوقعة لتمرير إصدار. عدّلها حين تتغير المعلومة نفسها، وفي تعديل مستقل.",
          "ثبّت إصدار النموذج. وحين يوقفه المزوّد شغّل المجموعة الكاملة على الجديد أولًا.",
          "سجّل انتهاء المهلة أو نفاد الحصة على أنه «لم يُشغَّل». فهو ليس نجاحًا، وليس خطأ المساعد.",
          "كل بضعة أشهر احذف حالات لم تفشل قط، وأضف عشرًا من أسئلة الشهر الماضي الحقيقية.",
        ],
      },
      { type: "h2", id: "cost", text: "تكلفة التشغيل الواحد" },
      {
        type: "table",
        caption: "تشغيل واحد على Gemini 3.5 Flash-Lite بالدولار الأمريكي",
        head: ["الحالات", "استدعاء واحد لكل حالة", "4 استدعاءات ومقيّم"],
        rows: [
          ["40", "$0.08", "$0.39"],
          ["155", "$0.30", "$1.51"],
          ["399", "$0.78", "$3.89"],
        ],
        numeric: [0, 1, 2],
        note: "الحساب على أساس 4,000 وحدة نصية (token) داخلة و300 خارجة لكل استدعاء، بسعر 0.30 و2.50 دولار لكل مليون وحدة. وقد يكلّف نموذج أكبر عشرة أضعاف ذلك أو أكثر.",
      },
      { type: "p", text: "نادرًا ما يكون المال هو العائق، بل الوقت: ‏155 حالة تستغرق كل منها 20 ثانية تحتاج إلى 52 دقيقة إن جاءت متتابعة، ونحو 6 دقائق إن عملت ثمانٍ معًا. وراجع حد الطلبات في الدقيقة لدى المزوّد قبل أن ترفع هذا العدد." },
      sources("ar"),
    ],
  },
  faqs: [
    {
      id: "platform",
      q: l("Do I need an evaluation platform to start?", "هل أحتاج إلى منصة تقييم لأبدأ؟"),
      a: l(
        "No. A file of cases beside the code and a script that exits with an error are enough for the first hundred. A platform helps later, when people who don't write code have to add cases, or when you want each failure linked to its trace. Whatever you choose, make sure the cases can be exported, because they outlive the tool.",
        "لا. يكفي في أول مئة حالة ملف بجانب الشيفرة وبرنامج ينتهي برسالة خطأ عند الفشل. وتفيد المنصة لاحقًا، حين يضيف الحالات أشخاص لا يكتبون الشيفرة، أو حين تريد ربط كل فشل بسجل تتبعه. وأيًّا كان اختيارك فتأكد من إمكان تصدير الحالات، لأنها ستعيش أطول من الأداة.",
      ),
    },
    {
      id: "synthetic",
      q: l("Can a model write the test cases for me?", "هل يستطيع نموذج أن يكتب حالات الاختبار بدلًا مني؟"),
      a: l(
        "It can suggest variations: the same question shorter, angrier or misspelled. It shouldn't decide what the right answer is, and it tends to write tidy questions no customer would type. Use it to widen a set you already have, read every case it adds, and take the first ones from real messages with the names and numbers removed.",
        "يستطيع أن يقترح تنويعات: السؤال نفسه أقصر أو أغضب أو بأخطاء إملائية. لكن لا ينبغي أن يحدد الإجابة الصحيحة، كما أنه يميل إلى أسئلة مرتبة لا يكتبها عميل. استخدمه لتوسيع مجموعة لديك، واقرأ كل حالة يضيفها، وخذ الحالات الأولى من رسائل حقيقية بعد حذف الأسماء والأرقام.",
      ),
    },
    {
      id: "model-update",
      q: l("The provider updated the model. What should I run?", "حدّث المزوّد النموذج، فماذا أشغّل؟"),
      a: l(
        "The full set, on the old version and the new one on the same day, then read every case whose verdict changed. The total can stay the same while ten answers improve and ten get worse. Look at Arabic separately, and look at refusals, because both can shift between versions without anyone announcing it.",
        "المجموعة الكاملة، على الإصدار القديم والجديد في اليوم نفسه، ثم اقرأ كل حالة تغيّر حكمها. فقد يبقى المجموع كما هو بينما تتحسن عشر إجابات وتسوء عشر. وانظر إلى العربية وحدها، وإلى حالات الاعتذار، فكلاهما قد يتغير بين إصدار وآخر دون أن يعلن ذلك أحد.",
      ),
    },
    {
      id: "who-writes",
      q: l("Who should write the expected answers?", "من يكتب الإجابات المتوقعة؟"),
      a: l(
        "Whoever answers those questions today: the support lead, the accountant, the store manager. An engineer can write the checks but usually doesn't know that the return period is different for one product line. Sit together for two hours, with real messages on the screen, and you'll leave with most of your first 40 and a list of rules nobody had written down.",
        "من يجيب عن هذه الأسئلة اليوم: مسؤول الدعم أو المحاسب أو مدير الفرع. يستطيع المهندس كتابة الشروط، لكنه لا يعرف في الغالب أن مدة الاسترجاع تختلف في أحد الأصناف. اجلسا معًا ساعتين أمام رسائل حقيقية، وستخرجان بمعظم الأربعين الأولى، وبقائمة قواعد لم يكتبها أحد من قبل.",
      ),
    },
  ],
};
