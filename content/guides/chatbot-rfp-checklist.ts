/** Guide 11: a request for proposals for an AI assistant. The template itself is in ./rfp-template.ts. */
import type { L10n } from "../profile.ts";
import type { Guide } from "../guides.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });
const CHECKED = "2026-12-24";
const KSU = "https://ps.ksu.edu.sa/sites/ps.ksu.edu.sa/files/users/user219/2025/%D9%86%D9%85%D9%88%D8%B0%D8%AC%20%D9%83%D8%B1%D8%A7%D8%B3%D8%A9%20(%D8%AE%D8%AF%D9%85%D8%A7%D8%AA).docx";

export const chatbotRfpChecklist: Guide = {
  slug: "chatbot-rfp-checklist",
  service: "ai-chatbots",
  relatedGuide: "test-arabic-chatbot",
  order: 11,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  name: l("Request for proposals: AI assistant", "كراسة شروط شات بوت"),
  meta: {
    title: l("AI Chatbot RFP Template: What to Ask Every Bidder", "نموذج كراسة شروط شات بوت بالذكاء الاصطناعي"),
    description: l(
      "A request for proposals for an AI assistant that you can copy: scope, acceptance tests, data, ownership and running costs, with a scoring sheet.",
      "كراسة شروط ومواصفات لشات بوت أو مساعد ذكاء اصطناعي، جاهزة للنسخ: النطاق واختبارات القبول والبيانات والملكية وتكلفة التشغيل، مع جدول تقييم العروض.",
    ),
  },
  h1: l("What to write in a request for proposals for an AI assistant", "ماذا تكتب في كراسة شروط شات بوت بالذكاء الاصطناعي؟"),
  answer: l(
    "Describe the job, not the technology: who asks, in which languages, from which content, and what the assistant must never do. Attach 30 real questions and make them the acceptance test. Ask every bidder to fill in the same price table, running costs included, and to say who owns the code, accounts and data. The template below covers it all.",
    "صِف المهمة لا التقنية: من يسأل، وبأي لغة، ومن أي محتوى، وما لا يجوز للمساعد أن يفعله. وأرفق 30 سؤالًا حقيقيًا واجعلها اختبار القبول. واطلب من كل متنافس ملء جدول السعر نفسه شاملًا تكلفة التشغيل، وأن يحدد لمن تكون الشيفرة والحسابات والبيانات. والنموذج أدناه يغطي ذلك كله.",
  ),
  card: l("A template to copy, a scoring sheet, and eight lines that make offers impossible to compare.", "نموذج جاهز للنسخ، وجدول لتقييم العروض، وثماني عبارات تجعل المقارنة بينها مستحيلة."),
  body: {
    en: [
      { type: "h2", id: "template", text: "The template" },
      { type: "p", text: "Copy it, fill in the brackets and delete what doesn't apply. It is written for a customer or staff assistant in Arabic and English, and fits on about three pages." },
      { type: "widget", id: "rfp-template" },
      { type: "h2", id: "before-sending", text: "Five answers to have before you send it" },
      { type: "p", text: "Every bidder will need these. If they aren't in the document, each one guesses differently, and the prices differ because the guesses do." },
      {
        type: "list",
        ordered: true,
        items: [
          "**How many conversations a month.** Count last month's emails, calls or tickets. A rough number beats \"many\".",
          "**The 30 questions, with answers.** Ask the people who reply today. [This list of Arabic test questions](/guides/test-arabic-chatbot/) shows which kinds to include.",
          "**Where the right answers live,** and who corrects them when they are wrong.",
          "**Which personal data is involved,** and what your lawyer says about where it may go.",
          "**One person who decides.** Bidders can plan around a slow decision, but not around five people who each hold a veto.",
        ],
      },
      { type: "h2", id: "eight-mistakes", text: "Eight lines that ruin the comparison" },
      {
        type: "table",
        caption: "What gets written, what comes back, and what to write instead",
        head: ["The line", "What you get", "Write this"],
        rows: [
          ["\"Uses the latest AI technologies\"", "Ten pages of logos", "The job, and the questions it has to answer"],
          ["\"Accuracy of 99%\"", "Everyone agrees, since nobody said 99% of what", "95% of a named set of questions, and no errors on money"],
          ["\"Supports Arabic\"", "A translated menu", "Ten of your questions in Arabic, as customers type them"],
          ["\"Integrates with our systems\"", "One bidder prices an API, another prices a file sent by email", "The name of each system, and whether it has an API"],
          ["\"Unlimited conversations\"", "A limit in the small print", "The price at your volume, and at three times that"],
          ["\"Complies with all regulations\"", "A yes from every bidder", "Which services see the text, in which country, for how long"],
          ["\"Trained on our data\"", "Some hear search, others hear months of model training", "\"Answers from our documents and shows the source\""],
          ["\"Total price: ____\"", "A low number with no running costs in it", "The price table in section 8"],
        ],
      },
      { type: "h2", id: "scoring", text: "A scoring sheet you can defend" },
      {
        type: "table",
        caption: "A starting point out of 100. Set your own weights before you open the offers",
        head: ["What", "Points", "How to score it"],
        rows: [
          ["Your 30 questions, on their demonstration", "35", "Points for the share answered correctly. One invented price or rule caps it at 10"],
          ["Cost over 24 months", "20", "Lowest total gets all 20, the rest in proportion"],
          ["Data", "15", "Every service named, with country and retention"],
          ["The people", "15", "Names, and something similar you could try"],
          ["Ownership and handover", "15", "Code, accounts and tests in your name, and a guide your team can follow"],
        ],
        numeric: [1],
      },
      { type: "p", text: "Compare the cost over 24 months, not the price of building. Say one offer is 100 to build and 10 a month, and another is 60 and 14 a month. The second looks 40% cheaper. After two years the first has cost 340 and the second 396. The monthly part also grows with use, which is why the template asks for the table twice. [What sits inside those monthly costs](/guides/ai-chatbot-cost/) has a page of its own." },
      { type: "h2", id: "government-form", text: "When you have to use a government form" },
      { type: "p", text: "Public bodies in Saudi Arabia often start from a fixed booklet of terms and specifications. King Saud University publishes one for services, approved by its board in 1445 AH. It has eleven sections, and nothing in it is about AI. This is where the template goes:" },
      {
        type: "table",
        caption: "From this template to that form",
        head: ["Template section", "Place in the form"],
        rows: [
          ["1 to 4: job, users, content, limits", "Section 7, scope of work (clause 60)"],
          ["5: acceptance tests", "Section 5, evaluation criteria (clause 52), and section 8, quality (clause 66)"],
          ["6: data", "Section 10, special conditions. The confidentiality clause (13) covers the tender only"],
          ["7: ownership and handover", "Section 10, special conditions"],
          ["8: price", "Section 7, table of quantities and prices (clause 63)"],
          ["9: the people", "Section 8, team (clause 64)"],
        ],
      },
      { type: "p", text: "Two of its lines deserve attention. As printed, the award goes to the lowest price among the offers that passed the technical evaluation, so your 30 questions have to be part of passing. A note in the same clause asks for technical criteria to weigh most in consulting work that needs high technical skill: ask which applies to you. And its intellectual property clause covers the contents of the winning offer. The code, the prompts and the test cases aren't mentioned, so name them yourself, and read the contract form in Annex 3 too. Your own body's form may differ: ask your procurement department." },
      { type: "h2", id: "reading-offers", text: "What a good offer looks like" },
      {
        type: "list",
        items: [
          "It asks you questions before the deadline.",
          "It shows the wrong answers from your 30 questions, and says why they happened.",
          "It names the model, and says what changing it would involve.",
          "It advises you to drop something, or to start with one department.",
          "It says what it needs from you, with dates.",
        ],
      },
      { type: "p", text: "Be careful with an offer that says yes to every line. Some of your lines contradict each other, as they do in everyone's first draft, and somebody should have told you." },
      {
        type: "sources",
        items: [{ label: "King Saud University: booklet of terms and specifications for services (Word file, in Arabic)", href: KSU, checked: CHECKED }],
      },
    ],
    ar: [
      { type: "h2", id: "template", text: "النموذج" },
      { type: "p", text: "انسخه واملأ ما بين الأقواس واحذف ما لا ينطبق عليك. كُتب لمساعد يخدم العملاء أو الموظفين بالعربية والإنجليزية، ويقع في نحو ثلاث صفحات." },
      { type: "widget", id: "rfp-template" },
      { type: "h2", id: "before-sending", text: "خمس إجابات جهّزها قبل طرح الكراسة" },
      { type: "p", text: "سيحتاج إليها كل متنافس. فإن غابت خمّن كل منهم تخمينًا مختلفًا، واختلفت الأسعار لاختلاف التخمين." },
      {
        type: "list",
        ordered: true,
        items: [
          "**عدد المحادثات في الشهر.** عُدّ رسائل الشهر الماضي أو مكالماته أو تذاكره. ورقم تقريبي خير من كلمة «كثير».",
          "**الأسئلة الثلاثون وإجاباتها.** اطلبها ممن يردّون اليوم. وفي [قائمة أسئلة الاختبار بالعربية](/guides/test-arabic-chatbot/) الأنواع التي ينبغي أن تشملها.",
          "**أين توجد الإجابات الصحيحة،** ومن يصحّحها إن أخطأت.",
          "**ما البيانات الشخصية التي يشملها المشروع،** وما رأي مستشارك القانوني في الأماكن التي يجوز أن تصل إليها.",
          "**صاحب قرار واحد.** يستطيع المتنافس أن يخطط لقرار بطيء، لا لخمسة أشخاص يملك كل منهم حق الرفض.",
        ],
      },
      { type: "h2", id: "eight-mistakes", text: "ثماني عبارات تفسد المقارنة بين العروض" },
      {
        type: "table",
        caption: "ما يُكتب عادةً، وما يصلك، وما الأفضل أن تكتبه",
        head: ["العبارة", "ما يصلك", "اكتب بدلًا منها"],
        rows: [
          ["«يستخدم أحدث تقنيات الذكاء الاصطناعي»", "عشر صفحات من الشعارات", "المهمة، والأسئلة التي يجب أن يجيب عنها"],
          ["«دقة 99%»", "موافقة من الجميع، فلم يسأل أحد: 99% من ماذا؟", "‏95% من مجموعة أسئلة محددة، وبلا أي خطأ في المال"],
          ["«يدعم اللغة العربية»", "قائمة مترجمة", "عشرة من أسئلتك بالعربية كما يكتبها العملاء"],
          ["«يتكامل مع أنظمتنا»", "متنافس يسعّر API، وآخر يسعّر ملفًا يُرسل بالبريد", "اسم كل نظام، وهل له API"],
          ["«محادثات غير محدودة»", "حد مكتوب بخط صغير", "السعر عند حجم استخدامك، وعند ثلاثة أضعافه"],
          ["«يلتزم بجميع الأنظمة واللوائح»", "«نعم» من كل متنافس", "أي الخدمات يصل إليها النص، وفي أي دولة، ولأي مدة"],
          ["«مدرَّب على بياناتنا»", "يفهمها بعضهم بحثًا في المستندات، وبعضهم تدريبًا يستغرق شهورًا", "«يجيب من مستنداتنا ويذكر المصدر»"],
          ["«السعر الإجمالي: ____»", "رقم منخفض لا يشمل التشغيل", "جدول الأسعار في القسم 8"],
        ],
      },
      { type: "h2", id: "scoring", text: "جدول تقييم تستطيع الدفاع عنه" },
      {
        type: "table",
        caption: "توزيع مبدئي من 100. وحدّد أوزانك قبل فتح العروض",
        head: ["المعيار", "النقاط", "كيف تُحتسب؟"],
        rows: [
          ["أسئلتك الثلاثون على نموذجهم التجريبي", "35", "بحسب نسبة الإجابات الصحيحة. وسعر أو قاعدة مخترَعة واحدة تجعل الحد الأقصى 10"],
          ["التكلفة خلال 24 شهرًا", "20", "الأقل إجمالًا يأخذ العشرين كاملة، والباقون بالتناسب"],
          ["البيانات", "15", "ذكر كل خدمة، مع الدولة ومدة الاحتفاظ"],
          ["فريق العمل", "15", "الأسماء، وعمل مشابه تستطيع تجربته"],
          ["الملكية والتسليم", "15", "الشيفرة والحسابات والاختبارات باسمك، ودليل يستطيع فريقك اتباعه"],
        ],
        numeric: [1],
      },
      { type: "p", text: "قارن التكلفة خلال 24 شهرًا، لا سعر البناء وحده. لنفترض عرضًا بناؤه 100 وتشغيله 10 شهريًا، وآخر بناؤه 60 وتشغيله 14. يبدو الثاني أرخص بنسبة 40%. لكن بعد سنتين يكون الأول قد كلّف 340 والثاني 396. والجزء الشهري يزيد مع الاستخدام، ولهذا يطلب النموذج الجدول مرتين. أما [مكونات التكلفة الشهرية](/guides/ai-chatbot-cost/) فلها صفحة مستقلة." },
      { type: "h2", id: "government-form", text: "إن كنت ملزمًا بنموذج حكومي" },
      { type: "p", text: "كثيرًا ما تبدأ الجهات الحكومية في السعودية من كراسة شروط ومواصفات ثابتة. ومنها الكراسة التي تنشرها جامعة الملك سعود للخدمات، وقد اعتمدها مجلس إدارتها عام 1445هـ. فيها أحد عشر قسمًا، وليس فيها شيء عن الذكاء الاصطناعي. وهذه مواضع بنود النموذج أعلاه فيه:" },
      {
        type: "table",
        caption: "من هذا النموذج إلى تلك الكراسة",
        head: ["قسم النموذج", "موضعه في الكراسة"],
        rows: [
          ["1 إلى 4: المهمة والمستخدمون والمحتوى والحدود", "القسم السابع: نطاق عمل المشروع (البند 60)"],
          ["5: اختبارات القبول", "القسم الخامس: معايير تقييم العروض (البند 52)، والقسم الثامن: مواصفات الجودة (البند 66)"],
          ["6: البيانات", "القسم العاشر: الشروط الخاصة. أما بند السرية (13) فيخص المنافسة وحدها"],
          ["7: الملكية والتسليم", "القسم العاشر: الشروط الخاصة"],
          ["8: السعر", "القسم السابع: جدول الكميات والأسعار (البند 63)"],
          ["9: فريق العمل", "القسم الثامن: فريق العمل (البند 64)"],
        ],
      },
      { type: "p", text: "وفيها أمران يستحقان الانتباه. الأول أن الترسية في النص المطبوع على العرض الأقل سعرًا من بين العروض التي اجتازت التقييم الفني، ولذلك يجب أن تكون أسئلتك الثلاثون شرطًا للاجتياز. وفي البند نفسه ملاحظة تطلب أن يكون الوزن الأعلى للمعايير الفنية في الخدمات الاستشارية التي تحتاج إلى قدرات فنية عالية، فاسأل أيهما ينطبق عليك. والثاني أن بند الملكية الفكرية يتحدث عن محتويات العرض الفائز، ولا يذكر الشيفرة ولا التعليمات ولا حالات الاختبار، فاذكرها بنفسك، واقرأ كذلك نموذج العقد في الملحق (3). وقد يختلف نموذج جهتك، فاسأل إدارة المشتريات." },
      { type: "h2", id: "reading-offers", text: "كيف تعرف العرض الجيد؟" },
      {
        type: "list",
        items: [
          "يطرح عليك أسئلة قبل انتهاء الموعد.",
          "يعرض الإجابات الخاطئة من أسئلتك الثلاثين، ويشرح سببها.",
          "يسمّي النموذج، ويوضح ما يتطلبه تغييره.",
          "ينصحك بحذف شيء، أو بالبدء بإدارة واحدة.",
          "يحدد ما يحتاج إليه منك، بتواريخ.",
        ],
      },
      { type: "p", text: "واحذر عرضًا يجيب بنعم عن كل بند. فبعض بنودك يناقض بعضًا، كما يحدث في كل مسودة أولى، وكان ينبغي أن ينبّهك أحد إلى ذلك." },
      {
        type: "sources",
        items: [{ label: "جامعة الملك سعود: نموذج كراسة الشروط والمواصفات للخدمات (ملف Word)", href: KSU, checked: CHECKED }],
      },
    ],
  },
  faqs: [
    {
      id: "how-long",
      q: l("How long should the document be?", "كم صفحة ينبغي أن تكون الكراسة؟"),
      a: l(
        "Three or four pages, plus the annexes. The annexes do the real work: your questions with their answers, and samples of your content. A forty-page document mostly repeats general conditions, and small, capable teams often won't bid on it because answering takes a week. If your rules require the long form, put these pages first.",
        "ثلاث صفحات أو أربع إضافة إلى الملاحق. فالملاحق هي الأهم: أسئلتك وإجاباتها، وعيّنات من محتواك. أما الكراسة ذات الأربعين صفحة فيتكرر معظمها في شروط عامة، وكثيرًا ما تعزف عنها الفرق الصغيرة المتمكنة لأن الرد عليها يستغرق أسبوعًا. وإن ألزمتك اللوائح بالنموذج الطويل فضع هذه الصفحات في أوله.",
      ),
    },
    {
      id: "name-the-model",
      q: l("Should we say which AI model to use?", "هل نحدد نموذج الذكاء الاصطناعي المطلوب؟"),
      a: l(
        "Only if a policy forces you to, for example a model hosted inside the country. Otherwise state the limits, such as where the text may go and what a month may cost, and let the bidder choose and justify it. Models change several times a year. What you want in the contract is the right to change the model, and a test set that shows whether the new one is better.",
        "فقط إن ألزمتك سياسة بذلك، كأن يكون النموذج مستضافًا داخل الدولة. وفي غير ذلك حدّد القيود، مثل الأماكن التي يجوز أن يصل إليها النص وحد التكلفة الشهرية، ودع المتنافس يختار ويعلّل. فالنماذج تتغير عدة مرات في السنة. وما تحتاج إليه في العقد هو حق تغيير النموذج، ومجموعة اختبار تبيّن هل الجديد أفضل.",
      ),
    },
    {
      id: "show-budget",
      q: l("Should we tell bidders our budget?", "هل نعلن الميزانية للمتنافسين؟"),
      a: l(
        "A range helps you more than it helps them. Without one, you receive a small chatbot from one bidder and a two-year programme from another, and can't compare them. Say what the range covers, building only or the first year of running too. If your rules forbid it, describe the first phase tightly enough that every offer has to be about the same size.",
        "نطاق تقريبي يفيدك أكثر مما يفيدهم. فمن دونه يعرض عليك أحدهم شات بوت صغيرًا ويعرض آخر برنامجًا مدته سنتان، ولا سبيل إلى المقارنة. ووضّح ما يشمله النطاق: البناء وحده أم السنة الأولى من التشغيل أيضًا. وإن منعت اللوائح ذلك فصِف المرحلة الأولى بدقة تجعل العروض كلها متقاربة الحجم.",
      ),
    },
    {
      id: "pilot-first",
      q: l("Can we ask for a pilot before the full contract?", "هل نطلب مرحلة تجريبية قبل العقد الكامل؟"),
      a: l(
        "Yes, and pay for it. Two to four weeks on one subject, with your content and your questions, tells you more than any presentation. Agree beforehand on the pass mark, on who keeps the test set, and on what happens if you stop there. An unpaid pilot gets whoever happens to be free that week, and you learn little about the team you'd work with.",
        "نعم، وادفع مقابلها. فأسبوعان إلى أربعة في موضوع واحد، بمحتواك وأسئلتك، تخبرك أكثر من أي عرض تقديمي. واتفقوا مسبقًا على درجة النجاح، وعلى من يحتفظ بمجموعة الاختبار، وعلى ما يحدث إن توقفتم عندها. أما التجربة المجانية فيتولاها من كان متفرغًا ذلك الأسبوع، ولن تعرف منها الكثير عن الفريق الذي ستعمل معه.",
      ),
    },
  ],
};
