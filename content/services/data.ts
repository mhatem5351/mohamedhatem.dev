/**
 * Service pages: machine learning, data engineering, Arabic language work, media and automation. Same rules as ../services.ts.
 *
 * How the five differ, so none repeats another: rows about customers (machine-learning), getting the rows into one place
 * and onto a map (data-engineering), text people wrote (arabic-nlp), files (media-ai), and routine work that needs no
 * agent (business-automation). Example data is invented and says so where it stands. Figures from his public projects
 * come from the repositories' READMEs (source "github").
 */
import type { Fact, L10n } from "../profile.ts";
import type { Service } from "../services.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });
const fact = (en: string, ar: string, ...source: Fact["source"]): Fact => ({ text: { en, ar }, source });

const READ = "2026-12-24";

const machineLearning: Service = {
  slug: "machine-learning",
  need: "ml",
  order: 10,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  name: l("Machine learning models", "نماذج تعلّم الآلة"),
  meta: {
    title: l("Machine Learning: Churn & Lead Scoring · Mohamed Hatem", "تعلّم الآلة لشركتك: توقّع تسرّب العملاء · محمد حاتم"),
    description: l(
      "Models trained on your own records that show which customers may leave and which leads to call first, and that must beat a simple rule before you use them.",
      "نماذج تتعلم من سجلات شركتك، فتبيّن من قد يتركك من العملاء وبمن تبدأ الاتصال، ولا تعتمد عليها إلا بعد أن تتفوق على قاعدة بسيطة.",
    ),
  },
  h1: l("Machine learning that shows who may leave, and whom to call first", "تعلّم الآلة: من قد يتركك من عملائك، وبمن تبدأ الاتصال"),
  answer: l(
    "Machine learning can put your customers in order: who may leave, and which lead deserves the next call. I build these models on records you already keep. At Empoweromics, a real-estate platform, they sorted clients into 7 stages so brokers knew where to start. For AestheticsPro, a US healthcare software company, they flagged patients likely to leave.",
    "يستطيع تعلّم الآلة أن يرتّب لك عملاءك: من قد يتركك، ومن يستحق المكالمة التالية. أبني هذه النماذج على سجلات تحتفظ بها شركتك أصلًا. في منصة Empoweromics العقارية وزّعت النماذج العملاء على 7 مراحل ليعرف الوسيط بمن يبدأ. ولشركة AestheticsPro الأمريكية لبرمجيات الرعاية الصحية رصدت المرضى المرجَّح انقطاعهم.",
  ),
  card: l(
    "Shows which customers may leave and which leads to call first, learned from your own records.",
    "يبيّن من قد يتركك من العملاء وبمن تبدأ الاتصال، بالتعلّم من سجلات شركتك.",
  ),
  serviceType: l("Predictive machine learning models", "نماذج تعلّم آلة تنبؤية"),
  fits: [
    l("You have more leads than your team can call.", "العملاء المحتملون لديك أكثر ممن يستطيع فريقك الاتصال بهم."),
    l("Customers leave without a word, and you learn it from next quarter's report.", "يتركك عملاء دون أن يقولوا شيئًا، فلا تعرف إلا من تقرير الربع التالي."),
    l("You know how past cases ended: who bought, who left, and when.", "تعرف كيف انتهت الحالات السابقة: من اشترى، ومن ترك، ومتى."),
  ],
  doesNotFit: [
    l("Your team can call everyone this week. Sort the sheet by last purchase and start.", "يستطيع فريقك الاتصال بالجميع هذا الأسبوع. رتّب الجدول بحسب آخر شراء وابدأ."),
    l("Nobody recorded how past cases ended. Start recording now; the model can wait.", "لم يسجّل أحد كيف انتهت الحالات السابقة. ابدأ التسجيل من اليوم، والنموذج يأتي لاحقًا."),
  ],
  deliverables: [
    {
      name: l("A definition everyone signs", "تعريف يتفق عليه الجميع"),
      text: l("What \"left\" or \"won\" means in your company, with a date, before any training.", "ما معنى «ترك» أو «اشترى» في شركتك، وبأي تاريخ، قبل تدريب النموذج."),
    },
    {
      name: l("A simple rule to beat", "قاعدة بسيطة نقارن بها"),
      text: l("For example: no purchase in 90 days. If the model can't beat it, you keep the rule.", "مثل: لا شراء منذ 90 يومًا. وإن لم يتفوق عليها النموذج، فالقاعدة تكفيك."),
    },
    {
      name: l("A ranked list with reasons", "قائمة مرتّبة ومعها الأسباب"),
      text: l("Each customer, a score, and the two or three things behind it, in a dashboard or a file your team opens.", "كل عميل ودرجته وسببان أو ثلاثة لها، في لوحة معلومات أو ملف يفتحه فريقك."),
    },
    {
      name: l("A test on later months", "اختبار على أشهر لاحقة"),
      text: l("The model learns from the past and is judged on months it never saw.", "يتعلم النموذج من الماضي، ويُختبر على أشهر لم يرها."),
    },
    {
      name: l("A way to check it yourself", "طريقة لمراجعته بنفسك"),
      text: l("A short monthly comparison between its list and what really happened, and a rule for when to train again.", "مقارنة شهرية قصيرة بين قائمته وما حدث فعلًا، وقاعدة تحدد متى يُعاد تدريبه."),
    },
  ],
  proofs: [
    {
      case: "empoweromics-ml",
      fact: fact(
        "The stage models were one part of the work at Empoweromics, beside unified data from more than 3,008 developers and the routing of WhatsApp messages. The company named me Best Engineer of the Year.",
        "كانت نماذج المراحل جزءًا من عملي في Empoweromics، ومعها توحيد بيانات أكثر من 3,008 من المطوّرين العقاريين وتوجيه رسائل واتساب. ومنحتني الشركة جائزة أفضل مهندس للعام.",
        "cv",
        "linkedin",
        "github",
      ),
    },
    {
      case: "arabsstock-assistant",
      fact: fact(
        "A model has to leave the notebook. At ArabsStock, image search, sound generation, instrument classification, BPM detection and watermarking each ran as a service in its own container.",
        "لا قيمة لنموذج يبقى في ملف التجارب. في ArabsStock كان البحث بالصور وتوليد الأصوات وتصنيف الآلات الموسيقية واكتشاف سرعة الإيقاع ووضع العلامات المائية خدمات مستقلة، تعمل كلٌّ منها في حاوية خاصة بها.",
        "cv",
        "linkedin",
      ),
    },
  ],
  needFromYou: {
    discover: l("The decision you want to make better, and who makes it now.", "القرار الذي تريد تحسينه، ومن يتخذه اليوم."),
    design: l("One agreed meaning for \"customer\", \"left\" and \"won\".", "معنى واحد متفق عليه لكلمات «عميل» و«ترك» و«اشترى»."),
    build: l("An export of past records with dates, and a number in place of each name.", "نسخة من السجلات السابقة بتواريخها، وفيها رقم بدل كل اسم."),
    connect: l("Where the list should appear, and who can grant access.", "أين تظهر القائمة، ومن يملك صلاحية الربط."),
    test: l("Someone who knows the customers and can call a result nonsense.", "شخص يعرف العملاء ويستطيع أن يقول إن النتيجة غير منطقية."),
    launch: l("A few weeks of calls from the list, with the outcome written down.", "بضعة أسابيع من الاتصال وفق القائمة، مع تسجيل النتيجة."),
    handover: l("The person who will run the monthly comparison.", "من سيُجري المقارنة الشهرية."),
  },
  costFactors: [
    { name: l("Your history", "سجلك السابق"), text: l("Outcomes recorded with dates are quick to use. Outcomes buried in notes must be dug out first.", "النتائج المسجّلة بتواريخها جاهزة للاستخدام، أما المدفونة في الملاحظات فتُستخرج أولًا.") },
    { name: l("Number of systems", "عدد الأنظمة"), text: l("Sales in one place and complaints in another must be joined before anything can learn from them.", "المبيعات في نظام والشكاوى في آخر، ولا بد من جمعهما قبل أن يتعلم منهما نموذج.") },
    { name: l("Where the score appears", "أين تظهر الدرجة"), text: l("A weekly file is simple. A field inside your CRM needs access and testing.", "الملف الأسبوعي بسيط، أما خانة داخل نظام إدارة العملاء فتحتاج إلى صلاحيات واختبار.") },
    { name: l("How often it changes", "معدل التحديث"), text: l("Once a week, or within minutes of each new event.", "مرة في الأسبوع، أو خلال دقائق من كل حدث جديد.") },
  ],
  related: { services: ["data-engineering", "arabic-nlp"], guides: ["ai-data-law-saudi-egypt"] },
  body: {
    en: [
      { type: "h2", id: "what-for", text: "What can a model tell you from your own records?" },
      {
        type: "table",
        caption: "The question, the records behind it, and what you do with the answer",
        head: ["The question", "It learns from", "You then"],
        rows: [
          ["Which lead do we call first?", "Past leads, each contact, and how each one ended", "Work down the list from the top"],
          ["Which customers may leave?", "Visits or purchases with dates, and who stopped", "Call or make an offer before they go"],
          ["What stage is this client really in?", "Everything that has happened with the client so far", "Choose the follow-up that fits"],
        ],
      },
      { type: "p", text: "All three start from rows in a table. If the answer is hidden in what people write, you need [Arabic text analysis](/services/arabic-nlp/). If it is in pictures or sound, see [AI for media libraries](/services/media-ai/)." },
      { type: "h2", id: "accuracy", text: "Is a model that is right 82% of the time any good?" },
      { type: "p", text: "The number alone can't tell you. Take a student project of mine from 2021, on IBM's public sample data about an invented telecom company. Of the 7,032 customers I used, about 27 in every 100 had left." },
      {
        type: "table",
        caption: "Two predictions on the same data",
        head: ["The prediction", "Right overall", "Leavers it finds"],
        rows: [
          ["\"Nobody will leave\"", "73%", "None"],
          ["The best of the 6 models I compared", "81.8%", "About half"],
        ],
        numeric: [1],
      },
      { type: "p", text: "A sentence with no intelligence in it scores 73%. The real model adds about eight points and still misses roughly half of the people you wanted to keep. So don't ask how accurate a model is. Ask how many real leavers are in the list your team will act on. The usual name for this kind of model is churn prediction." },
      { type: "h2", id: "call-list", text: "From a score to fifty phone calls" },
      { type: "p", text: "Say you have 1,000 customers, 80 of them will leave this quarter, and your team has time for 50 calls. The numbers here are invented to show the arithmetic." },
      {
        type: "table",
        caption: "Example: the same 50 calls, chosen three ways",
        head: ["How the 50 are chosen", "Leavers reached"],
        rows: [
          ["At random", "4"],
          ["A rule: no purchase in 90 days", "10"],
          ["A trained model", "16"],
        ],
        numeric: [1],
      },
      { type: "p", text: "The middle row decides the project. Had the rule reached 15, I would tell you to keep the rule and spend the money elsewhere. Google's published rules for machine learning open the same way: \"Don't be afraid to launch a product without machine learning.\"" },
      { type: "h2", id: "delivered", text: "Two projects of this kind" },
      {
        type: "list",
        items: [
          "**Empoweromics, real estate, Cairo.** The models placed each client in one of 7 stages: Inactive, Assigned, In Progress, Lost, Won, Void or Active. Brokers used the predicted stage to choose whom to follow first. The rest of that work is in [the case study](/work/empoweromics-ml/).",
          "**AestheticsPro, healthcare software, US.** I collected and cleaned the data, loaded it into SQL Server and built a dashboard for the people who decide. Then came models that flag patients likely to leave, used to choose who receives a retention offer.",
        ],
      },
      { type: "p", text: "My M.Sc. in Data Science at Cairo University is in progress (expected 2027), and I earned the AWS Certified Machine Learning – Specialty in 2022. That year I also lectured master's students on machine learning at The British University in Dubai." },
      { type: "h2", id: "go-wrong", text: "Four ways a prediction project fails" },
      {
        type: "list",
        items: [
          "**The answer leaks into the data.** A \"reason for leaving\" column is filled in after the customer has gone. Train on it and the test looks perfect, while the real list is useless.",
          "**The world moves.** Prices change, a competitor opens, and last year's model gets worse without showing an error.",
          "**A field that should not count.** Decide early, with your lawyer if needed, which personal details must never affect who gets an offer.",
          "**No owner.** A score nobody acts on changes nothing. Name the person before the model is built.",
        ],
      },
      {
        type: "sources",
        items: [
          { label: "Google: Rules of Machine Learning, rules 1 and 10", href: "https://developers.google.com/machine-learning/guides/rules-of-ml", checked: READ },
          { label: "My student project on GitHub: telecom churn, six models compared", href: "https://github.com/mhatem5351/Telco-Customer-Churn", checked: READ },
        ],
      },
    ],
    ar: [
      { type: "h2", id: "what-for", text: "ماذا تكشف سجلات شركتك حين يتعلم منها نموذج؟" },
      {
        type: "table",
        caption: "السؤال، والسجلات التي وراءه، وما تفعله بالإجابة",
        head: ["السؤال", "يتعلم من", "ثم أنت"],
        rows: [
          ["بأي عميل محتمل نبدأ؟", "العملاء المحتملين السابقين، وكل تواصل معهم، وكيف انتهى أمر كل منهم", "تتصل بهم من أعلى القائمة إلى أسفلها"],
          ["من قد يتركنا من العملاء؟", "الزيارات أو المشتريات بتواريخها، ومن توقف عنها", "تتصل أو تقدّم عرضًا قبل أن يغادر"],
          ["في أي مرحلة هذا العميل فعلًا؟", "كل ما جرى معه حتى الآن", "تختار المتابعة المناسبة لمرحلته"],
        ],
      },
      { type: "p", text: "تبدأ الأسئلة الثلاثة من صفوف في جدول. فإن كانت الإجابة مخفية فيما يكتبه الناس، فأنت تحتاج إلى [تحليل النصوص العربية](/services/arabic-nlp/). وإن كانت في الصور أو الأصوات، فانظر [الذكاء الاصطناعي لمكتبات الوسائط](/services/media-ai/)." },
      { type: "h2", id: "accuracy", text: "نموذج يصيب في 82% من الحالات: هل هو جيد؟" },
      { type: "p", text: "لا يكفي الرقم وحده للحكم. خذ مثلًا مشروعًا أنجزته أيام الدراسة عام 2021 على بيانات تجريبية منشورة من IBM عن شركة اتصالات متخيَّلة. استخدمتُ منها سجلات 7,032 عميلًا، ترك الشركة نحو 27 من كل 100 منهم." },
      {
        type: "table",
        caption: "توقّعان على البيانات نفسها",
        head: ["التوقّع", "نسبة الصواب", "كم وجد ممن غادروا؟"],
        rows: [
          ["«لن يغادر أحد»", "73%", "لا أحد"],
          ["أفضل النماذج الستة التي قارنتها", "81.8%", "نحو نصفهم"],
        ],
        numeric: [1],
      },
      { type: "p", text: "جملة لا ذكاء فيها تصيب في 73% من الحالات. أما النموذج الحقيقي فيزيد عليها نحو ثماني نقاط، ويفوته مع ذلك نحو نصف من أردتَ الاحتفاظ بهم. فلا تسأل عن دقة النموذج، بل اسأل: كم عميلًا سيغادر فعلًا في القائمة التي سيعمل عليها فريقي؟ ويُسمّى هذا النوع من النماذج توقّع تسرّب العملاء (churn)." },
      { type: "h2", id: "call-list", text: "من درجة على الشاشة إلى خمسين مكالمة" },
      { type: "p", text: "لنفترض أن لديك 1,000 عميل، سيتركك 80 منهم هذا الربع، ووقت فريقك يتسع لخمسين مكالمة. والأرقام هنا مفترضة لتوضيح الحساب فقط." },
      {
        type: "table",
        caption: "مثال: خمسون مكالمة تُختار بثلاث طرق",
        head: ["طريقة الاختيار", "كم بينهم ممن سيغادرون؟"],
        rows: [
          ["عشوائيًا", "4"],
          ["بقاعدة: لا شراء منذ 90 يومًا", "10"],
          ["بنموذج مدرَّب", "16"],
        ],
        numeric: [1],
      },
      { type: "p", text: "الصف الأوسط هو الذي يحسم المشروع. فلو وصلت القاعدة إلى 15 لنصحتك بالاكتفاء بها وإنفاق المال في غير ذلك. وأول قاعدة في دليل Google المنشور لتعلّم الآلة بهذا المعنى: لا تتردد في إطلاق منتجك من دون تعلّم آلة." },
      { type: "h2", id: "delivered", text: "مشروعان سابقان من هذا النوع" },
      {
        type: "list",
        items: [
          "**Empoweromics، عقارات، القاهرة.** كانت النماذج تضع كل عميل في واحدة من 7 مراحل: غير نشط، أو مُسنَد، أو قيد المتابعة، أو مفقود، أو مكسوب، أو ملغى، أو نشط. وبها كان الوسيط يقرر بمن يبدأ. وبقية العمل في [دراسة الحالة](/work/empoweromics-ml/).",
          "**AestheticsPro، برمجيات رعاية صحية، الولايات المتحدة.** جمعتُ البيانات ونظّفتها وحمّلتها إلى SQL Server وبنيتُ لوحة معلومات لأصحاب القرار، ثم نماذج ترصد المرضى المرجَّح انقطاعهم ليُختار منهم من يتلقى عرضًا يشجعه على البقاء.",
        ],
      },
      { type: "p", text: "أدرس حاليًا ماجستير علم البيانات في جامعة القاهرة (والتخرج متوقع عام 2027)، وحصلتُ عام 2022 على شهادة AWS Certified Machine Learning – Specialty. وفي العام نفسه حاضرتُ في تعلّم الآلة لطلاب الماجستير في الجامعة البريطانية في دبي." },
      { type: "h2", id: "go-wrong", text: "كيف تفشل مشاريع التوقّع؟" },
      {
        type: "list",
        items: [
          "**الإجابة تتسرب إلى البيانات.** عمود مثل «سبب المغادرة» لا يُملأ إلا بعد مغادرة العميل. فإن تعلّم منه النموذج بدا الاختبار مثاليًا، ولم تنفعك القائمة في الواقع.",
          "**الواقع يتغير.** تتبدل الأسعار ويظهر منافس، فيضعف نموذج العام الماضي من غير أن تظهر أي رسالة خطأ.",
          "**بيانات لا يصح أن تؤثر.** قرّر مبكرًا، ومع محاميك إن لزم، أي البيانات الشخصية لا يجوز أن يتوقف عليها من يحصل على عرض.",
          "**قائمة بلا مسؤول.** الدرجة التي لا يتصرف أحد بناءً عليها لا تغيّر شيئًا. سمِّ الشخص المسؤول قبل بناء النموذج.",
        ],
      },
      {
        type: "sources",
        items: [
          { label: "Google: قواعد تعلّم الآلة، القاعدتان 1 و10 (بالإنجليزية)", href: "https://developers.google.com/machine-learning/guides/rules-of-ml", checked: READ },
          { label: "مشروعي الدراسي على GitHub: توقّع تسرّب عملاء الاتصالات بستة نماذج (بالإنجليزية)", href: "https://github.com/mhatem5351/Telco-Customer-Churn", checked: READ },
        ],
      },
    ],
  },
  faqs: [
    {
      id: "how-much-data",
      q: l("How much data do we need?", "كم نحتاج من البيانات؟"),
      a: l(
        "Count known outcomes, not rows. A model learns from past cases whose result is known, and the rarer result sets the limit. With 50,000 customers and only 40 recorded departures, it has 40 examples of the thing you want to predict, and a simple rule is safer. Dates matter as much: without them nobody can tell what was known before the customer left.",
        "العبرة بعدد النتائج المعروفة لا بعدد الصفوف. يتعلم النموذج من حالات سابقة عُرفت نتيجتها، والنتيجة الأندر هي التي تضع الحد. فإن كان لديك 50,000 عميل ولم يُسجَّل إلا مغادرة 40 منهم، فليس أمامه سوى 40 مثالًا على ما تريد توقعه، والقاعدة البسيطة عندها أسلم. وللتواريخ الأهمية نفسها، فمن دونها لا يُعرف ما الذي كان معلومًا قبل أن يغادر العميل.",
      ),
    },
    {
      id: "reasons",
      q: l("Can we see why a customer is on the list?", "هل نعرف لماذا ظهر عميل بعينه في القائمة؟"),
      a: l(
        "Yes, and the list is weak without it. Beside each score stand the few things that raised it, such as a longer gap between visits or a complaint last month, so the caller knows how to open the conversation. Reasons also catch mistakes. When the first one makes no sense to the person who knows that customer, something in the data is often wrong.",
        "نعم، والقائمة ضعيفة من دون ذلك. فبجوار كل درجة الأسباب القليلة التي رفعتها، كتباعد الزيارات أو شكوى في الشهر الماضي، فيعرف المتصل كيف يبدأ الحديث. والأسباب تكشف الأخطاء أيضًا: إن بدا أولها غير منطقي لمن يعرف العميل، فالغالب أن في البيانات خللًا.",
      ),
    },
    {
      id: "sales-forecast",
      q: l("Can you forecast next month's sales?", "هل يمكن التنبؤ بمبيعات الشهر القادم؟"),
      a: l(
        "That is a different kind of model: it learns from a series of totals over time, not from customers. It needs at least two full years, so that each season appears twice, and the first thing to beat is \"the same as this month last year\". My delivered work is about customers; time-series forecasting is part of my M.Sc. If forecasting is all you need, say so in the first message.",
        "هذا نوع آخر من النماذج، يتعلم من تسلسل الأرقام عبر الزمن لا من العملاء. ويحتاج إلى عامين كاملين على الأقل ليتكرر كل موسم مرتين، وأول ما ينبغي أن يتفوق عليه هو «مبيعات الشهر نفسه من العام الماضي». وما سلّمته من أعمال يخص العملاء، أما التنبؤ بالسلاسل الزمنية فمن مقررات الماجستير. فإن كان التنبؤ كل ما تحتاجه، فاذكر ذلك في أول رسالة.",
      ),
    },
    {
      id: "retrain",
      q: l("How often must the model be trained again?", "كم مرة يُعاد تدريب النموذج؟"),
      a: l(
        "When its list stops matching reality, not on a fixed date. Once a month, put last month's list beside the customers who really left. If the share it caught is falling, train it on newer records. For one business that comes after a few weeks, for another after a year. The comparison is a small table, and your own team can do it.",
        "حين تبتعد قائمته عن الواقع، لا في موعد ثابت. ضع مرة كل شهر قائمة الشهر الماضي بجوار من غادر فعلًا، فإن تراجعت نسبة من رصدهم فأعد تدريبه على سجلات أحدث. قد يحدث ذلك في شركة بعد أسابيع، وفي أخرى بعد عام. والمقارنة جدول صغير يستطيع فريقك إعداده بنفسه.",
      ),
    },
    {
      id: "spreadsheet-chat",
      q: l("Can't we just give the spreadsheet to ChatGPT?", "ألا يكفي أن نعطي الجدول لتطبيق ChatGPT؟"),
      a: l(
        "For a first look, yes. Remove names and phone numbers, then ask what stands out. It takes minutes and may show that you need nothing more. It is the wrong tool for a score that must be worked out the same way every Monday, for every customer, and compared later with what happened. That takes a model trained and tested on your own history.",
        "يكفي لنظرة أولى: احذف الأسماء وأرقام الهواتف، ثم اسأله عما يلفت النظر. لن يأخذ منك سوى دقائق، وقد يتبيّن أنك لا تحتاج إلى أكثر من ذلك. لكنه لا يصلح لدرجة تُحسب بالطريقة نفسها كل أسبوع ولكل عميل، ثم تُقارن بما حدث. فهذه تحتاج إلى نموذج مدرَّب ومختبَر على سجلاتك.",
      ),
    },
    {
      id: "names",
      q: l("Do you need our customers' names and phone numbers?", "هل تحتاج إلى أسماء عملائنا وأرقام هواتفهم؟"),
      a: l(
        "No. A customer number is enough, and the list that connects the number to a person stays with you. The model needs events: a purchase, a visit, a complaint, a cancelled contract, each with its date. When a result comes back, your system puts the name beside it again. If a free-text column holds names or numbers, we clean it before it leaves your side.",
        "لا، يكفي رقم لكل عميل، وتبقى لديك وحدك القائمة التي تربط الرقم بصاحبه. فما يحتاجه النموذج هو الأحداث: شراء، أو زيارة، أو شكوى، أو إلغاء عقد، ومع كل منها تاريخه. وحين تعود النتيجة يضع نظامك الاسم بجوارها. وإن كان في الملاحظات الحرة أسماء أو أرقام، نظّفناها قبل أن تخرج من عندك.",
      ),
    },
  ],
};

const dataEngineering: Service = {
  slug: "data-engineering",
  need: "ml",
  order: 11,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  name: l("Data engineering and maps", "هندسة البيانات والخرائط"),
  meta: {
    title: l("Data Pipelines, Integration & GIS Data · Mohamed Hatem", "هندسة البيانات وربط المصادر والخرائط · محمد حاتم"),
    description: l(
      "Pipelines that bring sales, partner and map data from many systems into one format, on schedule, with checks. From my work at Empoweromics and Tabaqat.",
      "خطوط بيانات تجمع المبيعات وبيانات الشركاء والخرائط من أنظمة متعددة في صيغة واحدة وفي موعدها، مع فحوص. من أعمالي في Empoweromics وTabaqat.",
    ),
  },
  h1: l("Data engineering: many sources, one format, on time", "هندسة البيانات: مصادر كثيرة تصل في موعدها بصيغة واحدة"),
  answer: l(
    "Data engineering brings records from many systems into one place, in one format, on schedule. I do it for business data and for maps. At Empoweromics I unified the data of more than 3,008 real-estate developers, each with its own schema. At Tabaqat I designed and ran every data pipeline, including map data from Saudi government sources.",
    "هندسة البيانات هي أن تصل السجلات من أنظمة كثيرة إلى مكان واحد، بصيغة واحدة وفي موعد معلوم. أعمل على بيانات الأعمال وعلى بيانات الخرائط. في Empoweromics وحّدتُ بيانات أكثر من 3,008 من المطوّرين العقاريين، لكلٍّ منهم صيغة بيانات مختلفة. وفي Tabaqat صمّمتُ جميع خطوط البيانات وأدرتها، ومنها بيانات خرائط من مصادر حكومية سعودية.",
  ),
  card: l(
    "Brings data from many systems into one format, on schedule and checked, map and location data included.",
    "يجمع البيانات من أنظمة كثيرة في صيغة واحدة، في موعدها وبعد فحصها، ومنها بيانات الخرائط والمواقع.",
  ),
  serviceType: l("Data engineering, integration and geospatial data pipelines", "هندسة البيانات وتكاملها وخطوط البيانات المكانية"),
  fits: [
    l("Two reports give two totals for the same month.", "تقريران يعطيان رقمين مختلفين للشهر نفسه."),
    l("Partners or branches send files, and every file has its own columns.", "يرسل إليك الشركاء أو الفروع ملفات، ولكل ملف أعمدته."),
    l("You have addresses, coordinates or areas, and nobody can put them on a map.", "لديك عناوين أو إحداثيات أو مناطق، ولا أحد يستطيع عرضها على خريطة."),
  ],
  doesNotFit: [
    l("One person reads one export a month. A spreadsheet does that.", "شخص واحد يقرأ ملفًا واحدًا كل شهر. جدول Excel يكفي."),
    l("Your two systems already offer a connector to each other. Switch it on.", "بين نظاميك أداة ربط جاهزة. فعّلها."),
  ],
  deliverables: [
    {
      name: l("A list of your sources", "قائمة بمصادر بياناتك"),
      text: l("Each system, who owns it, what it holds, how often it changes and what is wrong with it.", "كل نظام، ومن المسؤول عنه، وما فيه، وكم مرة يتغير، وما عيوبه."),
    },
    {
      name: l("One agreed format", "صيغة واحدة متفق عليها"),
      text: l("Names, units, currencies and dates written down, so \"area\" means one thing everywhere.", "تعريف مكتوب للأسماء والوحدات والعملات والتواريخ، فتعني «المساحة» شيئًا واحدًا في كل مكان."),
    },
    {
      name: l("The pipeline", "خط البيانات"),
      text: l("Scheduled jobs that collect, clean, check and publish, in your own cloud account.", "مهام مجدولة تجمع البيانات وتنظّفها وتفحصها وتنشرها، في حسابك السحابي."),
    },
    {
      name: l("Alarms that make sense", "تنبيهات مفهومة"),
      text: l("A message that says which source failed and why, before anyone opens a wrong report.", "رسالة تذكر أي مصدر تعطّل ولماذا، قبل أن يفتح أحد تقريرًا خاطئًا."),
    },
    {
      name: l("A runbook", "دليل تشغيل"),
      text: l("How to add a source, run a day again and read the log, written for your team.", "كيف تضيف مصدرًا، وتعيد معالجة بيانات يوم بعينه، وتقرأ السجل، مكتوب لفريقك."),
    },
  ],
  proofs: [
    {
      case: "empoweromics-ml",
      fact: fact(
        "At Empoweromics I designed the system that merged data from more than 3,008 real-estate developers, each with its own schema, to scale the company's real-time map of properties.",
        "في Empoweromics صمّمتُ النظام الذي دمج بيانات أكثر من 3,008 من المطوّرين العقاريين، لكلٍّ منهم صيغة بيانات مختلفة، ليتسع نطاق خريطة العقارات المحدّثة لحظيًا.",
        "linkedin",
        "github",
      ),
    },
    {
      case: "tabaqat-gis",
      fact: fact(
        "At Tabaqat I designed and managed all data pipelines in Prefect, including map data from Saudi government sources, and deployed the servers that draw the maps.",
        "في Tabaqat صمّمتُ جميع خطوط البيانات وأدرتها في Prefect، ومنها بيانات خرائط من مصادر حكومية سعودية، ونشرتُ الخوادم التي ترسم الخرائط.",
        "cv",
      ),
    },
  ],
  needFromYou: {
    discover: l("The report people argue about, and both versions of it.", "التقرير الذي يختلف الناس حوله، بنسختيه."),
    design: l("The person who can say which definition is the right one.", "الشخص الذي يحسم أي التعريفات هو الصحيح."),
    build: l("A sample file from each source, the ugly ones included.", "عيّنة من ملفات كل مصدر، ومنها أسوؤها."),
    connect: l("Read access, and the name of whoever looks after each system.", "صلاحية قراءة، واسم المسؤول عن كل نظام."),
    test: l("Three totals you already trust, for us to match.", "ثلاثة مجاميع تثق بها، لنقارن بها النتائج."),
    launch: l("A month when the old report and the new one run side by side.", "شهر يعمل فيه التقرير القديم والجديد جنبًا إلى جنب."),
    handover: l("Whoever will receive the alarms.", "من سيتلقى التنبيهات."),
  },
  costFactors: [
    { name: l("Number of sources", "عدد المصادر"), text: l("The tenth source with a known format is quick. The first of each kind takes the time.", "المصدر العاشر بصيغة معروفة سريع، أما أول مصدر من كل نوع فيأخذ معظم الوقت.") },
    { name: l("How you can reach them", "طريقة الوصول إليها"), text: l("An API, a database, a file by email or a page with no export: from easiest to hardest.", "من الأسهل إلى الأصعب: API، ثم قاعدة بيانات، ثم ملف بالبريد، ثم صفحة لا تتيح تصدير بياناتها.") },
    { name: l("Freshness", "حداثة البيانات"), text: l("Every night costs little. Every minute needs another design.", "التحديث كل ليلة قليل التكلفة، والتحديث كل دقيقة يحتاج إلى تصميم آخر.") },
    { name: l("Past records", "السجلات القديمة"), text: l("Bringing in ten past years often means three old formats.", "إدخال عشر سنوات سابقة يعني غالبًا ثلاث صيغ قديمة.") },
    { name: l("Maps", "الخرائط"), text: l("Showing points is simple. Areas, routes and a map your customers use take more.", "عرض النقاط بسيط، أما المناطق والمسارات وخريطة يستخدمها عملاؤك فتحتاج إلى عمل أكثر.") },
  ],
  related: { services: ["machine-learning", "company-data-assistants"], guides: ["rag-or-text-to-sql"] },
  body: {
    en: [
      { type: "h2", id: "enough", text: "Do you need a pipeline at all?" },
      {
        type: "table",
        caption: "What is enough for each situation",
        head: ["Your situation", "What is enough"],
        rows: [
          ["One export a month, read by one person", "A spreadsheet"],
          ["Staff copy from one system to another every morning", "One scheduled job"],
          ["Three reports show three sales totals", "An agreed definition first, then one shared table"],
          ["Dozens of partners, each with its own file format", "A pipeline, with a written mapping for each source"],
          ["Places, areas or addresses that must appear on a map", "The same pipeline, plus the map steps below"],
        ],
      },
      { type: "h2", id: "one-format", text: "How do different formats become one table?" },
      { type: "p", text: "The idea is easier to see with made-up data. Three property developers describe the same kind of flat:" },
      {
        type: "table",
        caption: "Example: three sources, one format",
        head: ["Field", "A sends", "B sends", "C sends", "Stored as"],
        rows: [
          ["Area", "120", "1,292 sq ft", "120 sqm", "120 m²"],
          ["Price", "3.5M", "EGP 3,500,000", "3,500 (thousands)", "EGP 3,500,000"],
          ["Handover", "Q4 2027", "12/2027", "2027", "A and B: Q4 2027. C: 2027"],
        ],
      },
      {
        type: "list",
        items: [
          "**Missing stays missing.** C gave only a year, so the quarter is left empty. Nobody guesses it.",
          "**The original is kept** beside the clean value, so any figure can be traced to the file it came from.",
          "**Each source has its own mapping**, which also records the unit or currency that source leaves out. When one partner changes its file, one mapping changes.",
          "**A row that fits no rule waits** in a list for a person. It is not forced in.",
        ],
      },
      { type: "p", text: "Multiply this by the number of sources and you have the job at [Empoweromics](/work/empoweromics-ml/): more than 3,008 developers, each with its own schema, behind one live map of properties." },
      { type: "h2", id: "at-night", text: "What if a source fails at 3 a.m.?" },
      { type: "p", text: "Sooner or later one will. A careful pipeline then keeps yesterday's good version in place, sends a message that names the source and the reason, and can run again without creating duplicates. Before it publishes anything, it checks the row count, the totals and the empty fields." },
      {
        type: "table",
        caption: "Data work I have done, and the tools",
        head: ["Company", "The job", "Tools"],
        rows: [
          ["Empoweromics", "Move data on a schedule from a NoSQL store to a relational database", "Azure Functions, Cosmos DB, SQL Server"],
          ["Tabaqat", "Design and run all the company's pipelines", "Prefect"],
          ["Al Majed Oud", "Keep a fast copy of the data warehouse, with today's sales every 15 minutes", "Microsoft Fabric, PostgreSQL"],
          ["MDP, digital payments", "Shorten slow queries on production payment systems", "SQL stored procedures and views"],
        ],
      },
      { type: "p", text: "The tool follows the cloud account you already have. The habits stay the same." },
      { type: "h2", id: "maps", text: "Map and location data" },
      { type: "p", text: "Location data is any record that has a place: a branch, a delivery, a piece of land, the edge of a district. It answers questions a sales table can't. How many customers live within 3 km of each branch? Which districts have none? Where do two delivery areas overlap?" },
      { type: "p", text: "At [Tabaqat](/work/tabaqat-gis/), a spatial-analytics company in Saudi Arabia, I collected map data, queried it and put maps on the web:" },
      {
        type: "table",
        caption: "How map data reaches a browser",
        head: ["Step", "What happens", "Tools used at Tabaqat"],
        rows: [
          ["Collect", "Map data from Saudi government sources is fetched, cleaned and loaded", "Prefect"],
          ["Ask", "Questions about places run over open map data", "Overture Maps, AWS Athena, DuckDB"],
          ["Serve", "The map is cut into small tiles, so a phone loads only what it shows", "MapProxy, MBTileServer"],
          ["Show", "People move, zoom and filter", "MapLibre, Kepler.gl"],
        ],
      },
      { type: "h3", id: "map-mistakes", text: "Three mistakes you only see on the map" },
      {
        type: "list",
        items: [
          "**Latitude and longitude swapped.** A shop in Riyadh turns up in Romania.",
          "**Two coordinate systems mixed.** Every point sits a little to one side, and it looks like bad luck.",
          "**One district, two scripts.** العليا and Al Olaya are the same place, and a join by name misses it.",
        ],
      },
      { type: "p", text: "Before you pay for map data, look at Overture Maps. It is open, has had a new release every month since October 2023, and covers buildings, places, boundaries and roads. Its address layer spans 41 countries, with no Arab country among them yet. Licences differ from one theme to another and several ask you to credit the source, so that belongs in the design as well." },
      {
        type: "sources",
        items: [
          { label: "Overture Maps: release calendar", href: "https://docs.overturemaps.org/release-calendar/", checked: READ },
          { label: "Overture Maps: licences and attribution by theme", href: "https://docs.overturemaps.org/attribution/", checked: READ },
        ],
      },
    ],
    ar: [
      { type: "h2", id: "enough", text: "هل تحتاج إلى خط بيانات أصلًا؟" },
      {
        type: "table",
        caption: "ما الذي يكفي في كل حالة",
        head: ["وضعك الآن", "ما يكفيك"],
        rows: [
          ["ملف واحد كل شهر يقرؤه شخص واحد", "جدول Excel"],
          ["ينسخ الموظفون من نظام إلى آخر كل صباح", "مهمة مجدولة واحدة"],
          ["ثلاثة تقارير فيها ثلاثة مجاميع للمبيعات", "تعريف متفق عليه أولًا، ثم جدول مشترك واحد"],
          ["عشرات الشركاء، ولكل منهم صيغة ملفاته", "خط بيانات، ومعه جدول تحويل مكتوب لكل مصدر"],
          ["أماكن أو مناطق أو عناوين يجب أن تظهر على خريطة", "خط البيانات نفسه، مع خطوات الخرائط أدناه"],
        ],
      },
      { type: "h2", id: "one-format", text: "كيف تصبح الصيغ المختلفة جدولًا واحدًا؟" },
      { type: "p", text: "تتضح الفكرة ببيانات متخيَّلة: ثلاثة مطوّرين عقاريين يصفون النوع نفسه من الشقق." },
      {
        type: "table",
        caption: "مثال: ثلاثة مصادر وصيغة واحدة",
        head: ["الحقل", "المطوّر الأول", "المطوّر الثاني", "المطوّر الثالث", "ما يُحفظ"],
        rows: [
          ["المساحة", "120", "1,292 قدمًا مربعة", "120 م²", "120 م²"],
          ["السعر", "3.5 مليون", "3,500,000 جنيه", "3500 ألف", "3,500,000 جنيه"],
          ["التسليم", "الربع الرابع 2027", "12/2027", "2027", "الربع الرابع 2027 للأول والثاني، و2027 للثالث"],
        ],
      },
      {
        type: "list",
        items: [
          "**الناقص يبقى ناقصًا.** ذكر الثالث السنة وحدها، فيُترك الربع فارغًا ولا يخمّنه أحد.",
          "**تُحفظ القيمة الأصلية** بجوار القيمة المنظّفة، فيمكن إرجاع أي رقم إلى الملف الذي جاء منه.",
          "**لكل مصدر جدول تحويل خاص به**، ويُسجَّل فيه ما يغفله المصدر من وحدة أو عملة. إن غيّر شريك صيغة ملفه، عدّلنا جدوله وحده.",
          "**الصف الذي لا تنطبق عليه قاعدة ينتظر** مراجعة إنسان، ولا يُحشر في الجدول.",
        ],
      },
      { type: "p", text: "اضرب هذا المثال في عدد المصادر تعرف ما كان عليه العمل في [Empoweromics](/work/empoweromics-ml/): أكثر من 3,008 من المطوّرين العقاريين، لكلٍّ منهم صيغة بياناته، وخريطة عقارات واحدة تُحدَّث لحظيًا." },
      { type: "h2", id: "at-night", text: "ماذا لو تعطّل مصدر في الثالثة فجرًا؟" },
      { type: "p", text: "سيحدث ذلك عاجلًا أو آجلًا. وعندها يُبقي خط البيانات المتقن نسخة الأمس السليمة في مكانها، ويرسل رسالة تذكر المصدر والسبب، ويمكن تشغيله من جديد دون أن تتكرر السجلات. وقبل أن ينشر شيئًا يفحص عدد الصفوف والمجاميع والخانات الفارغة." },
      {
        type: "table",
        caption: "أعمال بيانات أنجزتُها، وأدواتها",
        head: ["الشركة", "العمل", "الأدوات"],
        rows: [
          ["Empoweromics", "نقل مجدول للبيانات من قاعدة NoSQL إلى قاعدة علائقية", "Azure Functions وCosmos DB وSQL Server"],
          ["Tabaqat", "تصميم جميع خطوط بيانات الشركة وتشغيلها", "Prefect"],
          ["الماجد للعود", "نسخة سريعة من مستودع البيانات، تُحدَّث فيها مبيعات اليوم كل 15 دقيقة", "Microsoft Fabric وPostgreSQL"],
          ["MDP للمدفوعات الرقمية", "تسريع الاستعلامات البطيئة في أنظمة مدفوعات ببيئة الإنتاج", "إجراءات SQL المخزّنة وطرق العرض"],
        ],
      },
      { type: "p", text: "تُختار الأداة بحسب الحساب السحابي الموجود لديك، أما أسلوب العمل فلا يتغير." },
      { type: "h2", id: "maps", text: "بيانات الخرائط والمواقع" },
      { type: "p", text: "البيانات المكانية هي كل سجل له موقع: فرع، أو توصيلة، أو قطعة أرض، أو حدود حي. وهي تجيب عن أسئلة لا يجيب عنها جدول المبيعات: كم عميلًا يسكن على بعد 3 كيلومترات أو أقل من كل فرع؟ وأي الأحياء لا فرع لنا فيها؟ وأين تتداخل منطقتا توصيل؟" },
      { type: "p", text: "في [Tabaqat](/work/tabaqat-gis/)، وهي شركة تحليلات مكانية في السعودية، جمعتُ بيانات الخرائط، واستعلمتُ عنها، ونشرتُ الخرائط على الويب:" },
      {
        type: "table",
        caption: "كيف تصل بيانات الخرائط إلى المتصفح",
        head: ["الخطوة", "ما الذي يحدث", "ما استخدمناه في Tabaqat"],
        rows: [
          ["الجمع", "تُجلب بيانات الخرائط من مصادر حكومية سعودية وتُنظَّف وتُحمَّل", "Prefect"],
          ["السؤال", "استعلامات عن الأماكن في بيانات خرائط مفتوحة", "Overture Maps وAWS Athena وDuckDB"],
          ["تجهيز الخريطة", "تُقسَّم الخريطة إلى مربعات صغيرة، فلا يحمّل الجوال إلا ما يعرضه", "MapProxy وMBTileServer"],
          ["العرض", "يتنقل المستخدم ويكبّر ويصفّي", "MapLibre وKepler.gl"],
        ],
      },
      { type: "h3", id: "map-mistakes", text: "ثلاثة أخطاء لا تراها إلا على الخريطة" },
      {
        type: "list",
        items: [
          "**تبديل خط العرض بخط الطول.** يظهر متجر من الرياض في رومانيا.",
          "**خلط نظامين للإحداثيات.** تنزاح النقاط كلها قليلًا إلى جهة واحدة، فيبدو الأمر مصادفة.",
          "**حي واحد بكتابتين.** «العليا» وAl Olaya مكان واحد، والربط بالاسم وحده لا ينتبه إليه.",
        ],
      },
      { type: "p", text: "وقبل أن تدفع ثمن بيانات خرائط، انظر في Overture Maps. فهي بيانات مفتوحة، يصدر منها إصدار جديد كل شهر منذ أكتوبر 2023، وتغطي المباني والأماكن والحدود والطرق. أما طبقة العناوين فتشمل 41 دولة، ليس بينها حتى الآن أي دولة عربية. وتختلف تراخيصها من قسم إلى آخر، ويشترط بعضها ذكر المصدر، فلا بد من مراعاة ذلك في التصميم." },
      {
        type: "sources",
        items: [
          { label: "Overture Maps: مواعيد الإصدارات (بالإنجليزية)", href: "https://docs.overturemaps.org/release-calendar/", checked: READ },
          { label: "Overture Maps: التراخيص وذكر المصدر لكل قسم (بالإنجليزية)", href: "https://docs.overturemaps.org/attribution/", checked: READ },
        ],
      },
    ],
  },
  faqs: [
    {
      id: "what-is",
      q: l("What is a data pipeline, in plain words?", "ما هو خط البيانات؟"),
      a: l(
        "A data pipeline is a set of scheduled steps that collects data from its sources, cleans it, checks it and puts it where people use it, without anyone copying by hand. You may also hear \"ETL\": extract, transform, load. The part you pay for is less the copying than the checking: knowing that what arrived this morning is complete.",
        "خط البيانات خطوات مجدولة تجمع البيانات من مصادرها وتنظّفها وتفحصها وتضعها حيث يستخدمها الناس، من غير نسخ يدوي. وقد تسمع عنه باسم ETL، أي الاستخراج والتحويل والتحميل، والمقصود الخطوات نفسها. وقيمته في الفحص أكثر منها في النقل: أن تعرف أن ما وصل هذا الصباح كامل.",
      ),
    },
    {
      id: "two-totals",
      q: l("Why do two of our reports show different totals?", "لماذا يختلف المجموع بين تقريرين عندنا؟"),
      a: l(
        "Usually both are right, and each counts something else. One includes tax and the other doesn't. One dates an order by the day it was placed, the other by the day it was paid. Returns sit in a third file. The cure is a page of definitions approved by whoever owns the number. After that, building the shared table is the easy part.",
        "في الغالب كلاهما صحيح، لكن كلًّا منهما يحسب شيئًا مختلفًا. أحدهما يشمل الضريبة والآخر لا يشملها، وأحدهما يؤرّخ الطلب بيوم تقديمه والآخر بيوم دفعه، والمرتجعات في ملف ثالث. والعلاج صفحة تعريفات يعتمدها المسؤول عن الرقم، وبعدها يصبح بناء الجدول المشترك هو الجزء السهل.",
      ),
    },
    {
      id: "how-fresh",
      q: l("Do we need live data, or is once a night enough?", "هل نحتاج إلى بيانات لحظية أم يكفي التحديث كل ليلة؟"),
      a: l(
        "Ask what you would do differently with a fresher number. If the decision is made in a Sunday meeting, a nightly copy is enough and much simpler to look after. Stock in a shop or a delivery on the road is another matter. There is a middle way too: in the system I delivered to Al Majed Oud, today's sales were refreshed every 15 minutes.",
        "اسأل نفسك: ما الذي سأفعله بطريقة مختلفة لو كان الرقم أحدث؟ إن كان القرار يُتخذ في اجتماع أسبوعي فالنسخة الليلية تكفي، وهي أسهل كثيرًا في المتابعة. أما مخزون المتجر أو شحنة في الطريق فأمر آخر. وبينهما حل وسط: في النظام الذي سلّمته للماجد للعود كانت مبيعات اليوم تُحدَّث كل 15 دقيقة.",
      ),
    },
    {
      id: "excel-files",
      q: l("Our partners only send Excel files. Is that a problem?", "شركاؤنا لا يرسلون إلا ملفات Excel. هل هذه مشكلة؟"),
      a: l(
        "No, as long as somebody expects them to change. A renamed column, a merged cell or a total row in the middle is normal. Each partner's file is read by its own mapping, compared with what that partner usually sends, and stopped if it looks different. You then get a question with the file name in it, not a broken report at the end of the month.",
        "لا، ما دمنا نتوقع أن يتغير شكلها. فالعمود الذي تغيّر اسمه، والخلايا المدموجة، وصف المجموع في منتصف الجدول، كلها أمور معتادة. يُقرأ ملف كل شريك بجدول تحويل خاص به، ويُقارن بما يرسله عادةً، وتتوقف قراءته إن بدا مختلفًا. فيصلك سؤال فيه اسم الملف، لا تقرير معطوب في آخر الشهر.",
      ),
    },
    {
      id: "live-systems",
      q: l("Will this slow down the systems we work on?", "هل يُبطئ ذلك الأنظمة التي نعمل عليها؟"),
      a: l(
        "It shouldn't. The pipeline reads and never writes to the original system, takes only what changed since the last run, and does the heavy part at a quiet hour or on a copy. My first job in data was on payment systems, tuning large queries and stored procedures to cut their run time, so I look at what a query costs before I schedule it.",
        "لا، إذا صُمّم بعناية. فخط البيانات يقرأ من النظام الأصلي ولا يكتب فيه، ويأخذ ما تغيّر منذ آخر مرة فقط، ويؤجل العمل الثقيل إلى ساعة هادئة أو يجريه على نسخة. وكان أول عمل لي في البيانات على أنظمة مدفوعات، أحسّن استعلاماتها الكبيرة وإجراءاتها المخزّنة لتقليل زمن تنفيذها، ولهذا أنظر في تكلفة الاستعلام قبل أن أجدوله.",
      ),
    },
    {
      id: "before-ai",
      q: l("We want AI. Do we have to do this first?", "نريد ذكاءً اصطناعيًا. هل يجب أن نبدأ بهذا؟"),
      a: l(
        "Only for the part the AI will read. An [assistant over company data](/services/company-data-assistants/) for sales questions needs one clean sales table, not a perfect warehouse. A [prediction](/services/machine-learning/) needs dated history. If two managers still argue about last month's total, settle that first, because an assistant can't know which of the two numbers you trust.",
        "نعم، لكن للجزء الذي سيقرؤه الذكاء الاصطناعي فقط. [فالمساعد الذي يجيب من بيانات الشركة](/services/company-data-assistants/) عن أسئلة المبيعات يحتاج إلى جدول مبيعات نظيف واحد، لا إلى مستودع كامل. و[نموذج التوقّع](/services/machine-learning/) يحتاج إلى سجل سابق بتواريخه. أما إن كان مديران يختلفان حتى الآن على مجموع الشهر الماضي، فابدأ بحسم ذلك، لأن المساعد لن يعرف أي الرقمين تعتمد.",
      ),
    },
  ],
};

const arabicNlp: Service = {
  slug: "arabic-nlp",
  need: "ml",
  order: 12,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  name: l("Arabic text analysis (NLP)", "تحليل النصوص العربية"),
  meta: {
    title: l("Arabic NLP Services & Sentiment Analysis · Mohamed Hatem", "تحليل المشاعر وتصنيف النصوص العربية · محمد حاتم"),
    description: l(
      "Software that sorts Arabic messages, judges sentiment, extracts names and numbers, and matches one name in many spellings, tested on your own texts.",
      "برمجيات تصنّف الرسائل العربية وتحلل المشاعر وتستخرج الأسماء والأرقام وتطابق الاسم الواحد بكتاباته المختلفة، وتُختبر على نصوص شركتك.",
    ),
  },
  h1: l("Arabic NLP: read thousands of messages without reading them all", "تحليل النصوص العربية: اعرف ما في آلاف الرسائل دون أن تقرأها كلها"),
  answer: l(
    "Arabic NLP is software that reads Arabic text at scale: it sorts messages, judges sentiment, and pulls out names and numbers. I build it for companies whose customers write more than staff can read. At Empoweromics my classifier read WhatsApp messages, text and images, and sent each to the right department, while staff found clients by misspelled names.",
    "تحليل النصوص العربية يعني أن تقرأ البرمجيات آلاف الرسائل بدلًا منك: تصنّفها، وتحلل ما فيها من مشاعر، وتستخرج الأسماء والأرقام. أبنيها لشركات يكتب إليها عملاؤها أكثر مما يستطيع موظفوها قراءته. في Empoweromics كان المصنّف الذي بنيته يقرأ رسائل واتساب، نصوصًا وصورًا، ويوجّه كلًّا منها إلى قسمه، وكان الموظفون يجدون العميل ولو كُتب اسمه خطأً.",
  ),
  card: l(
    "Sorts Arabic messages, judges sentiment, extracts names and numbers, and matches names spelled differently.",
    "يصنّف الرسائل العربية ويحلل المشاعر ويستخرج الأسماء والأرقام ويطابق الأسماء على اختلاف كتابتها.",
  ),
  serviceType: l("Arabic natural language processing (NLP)", "معالجة اللغة العربية آليًا (NLP)"),
  fits: [
    l("Hundreds of Arabic messages, reviews or tickets arrive every day.", "تصلك كل يوم مئات الرسائل أو التعليقات أو الطلبات بالعربية."),
    l("One client appears three times in your system because the name was typed three ways.", "يظهر العميل الواحد ثلاث مرات في نظامك لأن اسمه كُتب بثلاث طرق."),
    l("You tried an English tool, and its Arabic results looked random.", "جرّبت أداة إنجليزية، وبدت نتائجها بالعربية عشوائية."),
  ],
  doesNotFit: [
    l("You get twenty comments a week. Read them; you will learn more.", "تصلك عشرون ملاحظة في الأسبوع. اقرأها بنفسك، ففي قراءتها فائدة أكبر."),
    l("You want answers to customers, not labels on their messages. That is a [chatbot](/services/ai-chatbots/).", "تريد الرد على العملاء لا تصنيف رسائلهم. ما تحتاجه هو [شات بوت](/services/ai-chatbots/)."),
  ],
  deliverables: [
    {
      name: l("A list of categories that works", "قائمة تصنيفات تناسب عملك"),
      text: l("Written with your team, with a definition and three examples for each one.", "نكتبها مع فريقك، ولكل تصنيف تعريف وثلاثة أمثلة."),
    },
    {
      name: l("The analysis tool", "أداة التحليل"),
      text: l("Text goes in; a label, names, numbers and a confidence level come out, by API or in a table.", "يدخل النص، فيخرج التصنيف والأسماء والأرقام ودرجة الثقة، عبر API أو في جدول."),
    },
    {
      name: l("A test set from your messages", "مجموعة اختبار من رسائلك"),
      text: l("Labelled by your people and kept for every later change.", "يصنّفها موظفوك، وتبقى لاختبار كل تعديل لاحق."),
    },
    {
      name: l("A pile for doubtful cases", "مكان للحالات المشكوك فيها"),
      text: l("What the software isn't sure about goes to a person, not into the statistics.", "ما لا تثق فيه الأداة يذهب إلى موظف، ولا يدخل في الإحصاءات."),
    },
    {
      name: l("Results per category", "نتائج لكل تصنيف"),
      text: l("Where it is right and where it is weak, one line for each category, instead of one flattering average.", "أين تصيب وأين تضعف، سطر لكل تصنيف، بدل متوسط واحد يُجمّل الصورة."),
    },
  ],
  proofs: [
    {
      case: "empoweromics-ml",
      fact: fact(
        "At Empoweromics I built automatic classification of WhatsApp messages, text and images, for 5 departments, and Smart Search, which finds a client from a misspelled or partial name in Arabic or English.",
        "في Empoweromics بنيتُ مصنّفًا آليًا يوزّع رسائل واتساب، نصوصًا وصورًا، على 5 أقسام، وبحثًا يصل إلى العميل باسم ناقص أو مكتوب خطأً، بالعربية أو الإنجليزية.",
        "cv",
        "linkedin",
      ),
    },
    {
      case: "wakeb-bilingual-chatbot",
      fact: fact(
        "At Wakeb Data I built the search behind a bilingual chatbot: it looks for meaning and for exact words together, then a language model puts the best passages first.",
        "في Wakeb Data بنيتُ البحث الذي يعتمد عليه شات بوت ثنائي اللغة: يبحث بالمعنى وبالكلمات نفسها معًا، ثم يرتّب نموذج لغوي المقاطع فيضع أنسبها أولًا.",
        "cv",
        "linkedin",
        "github",
      ),
    },
  ],
  needFromYou: {
    discover: l("What you will do differently once the messages are sorted.", "ما الذي ستغيّره حين تصبح الرسائل مصنّفة."),
    design: l("Two people who know the messages, to agree on the categories.", "شخصان يعرفان الرسائل جيدًا ليتفقا على التصنيفات."),
    build: l("A few hundred real messages, with names and numbers removed.", "بضع مئات من الرسائل الحقيقية بعد حذف الأسماء والأرقام."),
    connect: l("Where the messages arrive, and where the label should go.", "أين تصل الرسائل، وإلى أين يذهب التصنيف."),
    test: l("The right label for each test message, from your own staff.", "التصنيف الصحيح لكل رسالة اختبار، من موظفيك."),
    launch: l("Someone to read the doubtful pile in the first weeks.", "من يقرأ الحالات المشكوك فيها في الأسابيع الأولى."),
    handover: l("Who may add or rename a category later.", "من يحق له إضافة تصنيف أو تغيير اسمه لاحقًا."),
  },
  costFactors: [
    { name: l("Number of categories", "عدد التصنيفات"), text: l("Five clear ones are quick. Forty that overlap are a project of their own.", "خمسة تصنيفات واضحة عمل سريع، وأربعون متداخلة مشروع قائم بذاته.") },
    { name: l("Labelled examples", "الأمثلة المصنّفة"), text: l("If your staff already tag tickets, half of the preparation is done.", "إن كان موظفوك يصنّفون الطلبات أصلًا، فنصف التحضير جاهز.") },
    { name: l("The kind of text", "نوع النص"), text: l("Typed messages are easiest. Scanned pages and voice notes need a step before.", "الرسائل المكتوبة هي الأسهل، أما الصفحات الممسوحة والرسائل الصوتية فتحتاج إلى خطوة تسبقها.") },
    { name: l("Volume", "الكمية"), text: l("At a hundred messages a day the model's price hardly matters. At a hundred thousand it decides the design.", "مع مئة رسالة في اليوم لا يهم سعر النموذج كثيرًا، أما مع مئة ألف فالسعر هو الذي يحدد التصميم.") },
    { name: l("Where the text may go", "إلى أين يجوز أن يذهب النص"), text: l("Staying on your own servers is possible, and it is more work.", "إبقاؤه على خوادمك ممكن، وفيه عمل أكثر.") },
  ],
  related: { services: ["company-data-assistants", "business-automation"], guides: ["arabic-embedding-models", "test-arabic-chatbot"] },
  body: {
    en: [
      { type: "h2", id: "jobs", text: "What can software read in an Arabic message?" },
      {
        type: "table",
        caption: "Five jobs, each on an invented message",
        head: ["The job", "The text", "What you get"],
        rows: [
          ["Classification", "لا أستطيع الدخول إلى حسابي (I can't log in to my account)", "Technical support"],
          ["Sentiment", "المنتج ممتاز لكن التوصيل تأخر (great product, late delivery)", "Product: positive. Delivery: negative"],
          ["Extraction", "أريد إلغاء طلبي قبل الخميس (cancel my order before Thursday)", "Request: cancel. Deadline: Thursday"],
          ["Name matching", "محمد عبدالرحمن, Mohamed Abdel Rahman", "Probably one client: check the phone number"],
          ["Summary", "Forty comments on one product", "Three points, and how many people made each"],
        ],
      },
      { type: "p", text: "Finding an answer inside your documents is a different job, covered on the page about [assistants for company data](/services/company-data-assistants/) and in [the guide to RAG in Arabic](/guides/arabic-rag/)." },
      { type: "h2", id: "sentiment", text: "How far can you trust Arabic sentiment analysis?" },
      { type: "p", text: "I measured it once. In 2022 I compared several models on about 455,000 Arabic tweets and reviews, each marked positive or negative. The notebook is public." },
      {
        type: "table",
        caption: "Share of held-out texts labelled correctly",
        head: ["Method", "Correct"],
        rows: [
          ["Always answer \"positive\"", "59.5%"],
          ["Random forest on averaged word vectors", "71%"],
          ["CNN on Arabic word vectors (AraVec)", "79.4%"],
          ["BiGRU network, two layers: the best", "81.6%"],
        ],
        numeric: [1],
        note: "The random forest was tested on a different split, so compare its figure loosely.",
      },
      { type: "p", text: "The best of them was still wrong on almost one text in five. That is good enough to see that negative comments doubled in March. It is not good enough to decide how to treat one customer. Newer language models may do better on your texts, and the way to find out is the same: a test on your own messages, against the simplest possible answer." },
      { type: "h2", id: "spelling", text: "Why does one person appear three times?" },
      {
        type: "table",
        caption: "What changes in an Arabic name or word, and the usual remedy",
        head: ["What changes", "Example", "Remedy"],
        rows: [
          ["The hamza on the alef", "أحمد, احمد", "Compare the forms of alef as one letter"],
          ["The space in a compound name", "عبد الرحمن, عبدالرحمن", "Compare without the space"],
          ["Latin letters", "Mohamed, Muhammad, Mohammed", "Compare by sound as well as by letter"],
          ["Stretched words", "رااااائع", "Shorten to رائع"],
        ],
      },
      { type: "p", text: "Too much cleaning does damage. Turn every ى into ي and the word على (on) becomes علي (Ali): a preposition is now a client. So the original text is always kept, and every rule has to prove itself on real names. At [Empoweromics](/work/empoweromics-ml/) I built Smart Search for this problem. Staff typed half a name, or misspelled it, and reached the right record." },
      { type: "h2", id: "which-tool", text: "Written rules, a trained model or a large language model?" },
      {
        type: "table",
        caption: "Three ways to label a text",
        head: ["", "Written rules", "A trained classifier", "A large language model"],
        rows: [
          ["Needs", "Someone who knows the patterns", "Several hundred labelled messages or more", "Clear instructions and a test set"],
          ["Best at", "Order numbers, dates, fixed phrases", "One narrow choice, many times a day", "Messages that have to be understood"],
          ["Weak at", "Anything said in a new way", "A category it never saw", "Giving exactly the same answer twice"],
          ["Cost per message", "Almost nothing", "Very low", "The highest of the three"],
        ],
      },
      { type: "p", text: "Good systems mix them: a rule takes the order number, a model picks the department. All three can run inside your network; the third needs an open model and a GPU, as described under [private Arabic AI](/services/private-arabic-ai/)." },
      { type: "h2", id: "labels", text: "Who decides which label is right?" },
      { type: "p", text: "Your people do, and they will disagree. Suppose two colleagues label the same 200 messages and agree on 170 of them. That is 85%, and no software can honestly claim more until the other 30 have been discussed and the categories rewritten. That conversation is often the cheapest improvement in the project. It also tells you which two categories should become one." },
      { type: "p", text: "An assistant needs the same agreed answers before it can be tested: [how to build that set](/guides/llm-release-tests/)." },
      {
        type: "sources",
        items: [
          { label: "My project on GitHub: Arabic sentiment analysis with several models", href: "https://github.com/mhatem5351/Arabic-Sentiment-Analysis-With-Multiple-Models", checked: READ },
          { label: "Shi and Agrawal, 2025: a survey of contemporary Arabic sentiment analysis (arXiv)", href: "https://arxiv.org/html/2502.03827v1", checked: READ },
        ],
      },
    ],
    ar: [
      { type: "h2", id: "jobs", text: "ما الذي تقرؤه البرمجيات في رسالة عربية؟" },
      {
        type: "table",
        caption: "خمس مهام، لكل منها رسالة متخيَّلة",
        head: ["المهمة", "النص", "ما تحصل عليه"],
        rows: [
          ["التصنيف", "«لا أستطيع الدخول إلى حسابي»", "الدعم الفني"],
          ["تحليل المشاعر", "«المنتج ممتاز لكن التوصيل تأخر»", "المنتج: إيجابي. التوصيل: سلبي"],
          ["الاستخراج", "«أريد إلغاء طلبي قبل الخميس»", "المطلوب: إلغاء. الموعد: الخميس"],
          ["مطابقة الأسماء", "«محمد عبدالرحمن» وMohamed Abdel Rahman", "عميل واحد على الأرجح، ويؤكده رقم الهاتف"],
          ["التلخيص", "أربعون تعليقًا على منتج واحد", "ثلاث نقاط، وعدد من ذكر كلًّا منها"],
        ],
      },
      { type: "p", text: "أما العثور على إجابة داخل مستنداتك فمهمة مختلفة، تجدها في صفحة [مساعد بيانات الشركة](/services/company-data-assistants/)." },
      { type: "h2", id: "sentiment", text: "إلى أي حد تثق في تحليل المشاعر بالعربية؟" },
      { type: "p", text: "قستُ ذلك بنفسي مرة. ففي عام 2022 قارنتُ عدة نماذج على نحو 455 ألف تغريدة ومراجعة عربية، كل منها موسومة بأنها إيجابية أو سلبية، والتجربة منشورة." },
      {
        type: "table",
        caption: "نسبة النصوص المصنّفة تصنيفًا صحيحًا من نصوص الاختبار",
        head: ["الطريقة", "الصواب"],
        rows: [
          ["الإجابة دائمًا بكلمة «إيجابي»", "59.5%"],
          ["غابة عشوائية على متوسط متجهات الكلمات", "71%"],
          ["شبكة CNN على متجهات AraVec العربية", "79.4%"],
          ["شبكة BiGRU من طبقتين، وهي الأفضل", "81.6%"],
        ],
        numeric: [1],
        note: "اختُبرت الغابة العشوائية على تقسيم آخر للبيانات، فقارن نتيجتها على وجه التقريب.",
      },
      { type: "p", text: "حتى أفضلها أخطأ في نص من كل خمسة تقريبًا. يكفيك هذا لتلاحظ أن التعليقات السلبية تضاعفت في مارس، ولا يكفي لتقرر كيف تعامل عميلًا بعينه. وقد تكون النماذج اللغوية الأحدث أدق على نصوصك، والسبيل إلى معرفة ذلك واحد: اختبار على رسائلك أنت، تُقارن نتيجته بأبسط إجابة ممكنة." },
      { type: "h2", id: "spelling", text: "لماذا يظهر الشخص الواحد ثلاث مرات؟" },
      {
        type: "table",
        caption: "ما الذي يتغير في كتابة الاسم أو الكلمة، والعلاج المعتاد",
        head: ["ما يتغير", "مثال", "العلاج"],
        rows: [
          ["همزة الألف", "أحمد، احمد", "تُعامل صور الألف حرفًا واحدًا عند المقارنة"],
          ["المسافة في الاسم المركب", "عبد الرحمن، عبدالرحمن", "تُهمل المسافة عند المقارنة"],
          ["الكتابة بحروف لاتينية", "Mohamed وMuhammad وMohammed", "تُقارن الأسماء بنطقها كما تُقارن بحروفها"],
          ["مدّ الحروف", "رااااائع", "تُختصر إلى «رائع»"],
        ],
      },
      { type: "p", text: "والإفراط في التنظيف يفسد النتائج. لو حوّلت كل «ى» إلى «ي» لصار حرف الجر «على» اسمًا هو «علي»، ولظهر لديك عميل لا وجود له. لذلك يُحفظ النص الأصلي دائمًا، ولا تُعتمد قاعدة قبل تجربتها على أسماء حقيقية. ولهذه المشكلة بنيتُ في [Empoweromics](/work/empoweromics-ml/) بحثًا للموظفين: يكتب أحدهم نصف الاسم، أو يخطئ فيه، فيصل إلى السجل الصحيح." },
      { type: "h2", id: "which-tool", text: "قواعد مكتوبة أم نموذج مدرَّب أم نموذج لغوي كبير؟" },
      {
        type: "table",
        caption: "ثلاث طرق لتصنيف نص",
        head: ["", "قواعد مكتوبة", "مصنّف مدرَّب", "نموذج لغوي كبير"],
        rows: [
          ["يحتاج إلى", "شخص يعرف الأنماط المتكررة", "عدة مئات من الرسائل المصنّفة أو أكثر", "تعليمات واضحة ومجموعة اختبار"],
          ["يتقن", "أرقام الطلبات والتواريخ والعبارات الثابتة", "اختيارًا محددًا يتكرر كثيرًا كل يوم", "الرسائل التي لا بد من فهمها"],
          ["يضعف في", "كل ما يُقال بصيغة جديدة", "تصنيف لم يره من قبل", "إعطاء الإجابة نفسها حرفيًا كل مرة"],
          ["تكلفة الرسالة", "تكاد لا تُذكر", "قليلة جدًا", "الأعلى بين الثلاثة"],
        ],
      },
      { type: "p", text: "والأنظمة الجيدة تمزج بينها: قاعدة تلتقط رقم الطلب، ونموذج يختار القسم. ويمكن أن تعمل الثلاثة داخل شبكتك، على أن الثالث يحتاج إلى نموذج مفتوح ووحدة GPU، كما تشرح صفحة [الذكاء الاصطناعي على خوادمك](/services/private-arabic-ai/)." },
      { type: "h2", id: "labels", text: "من الذي يقرر أي التصنيفات صحيح؟" },
      { type: "p", text: "موظفوك، وسيختلفون. لنفترض أن زميلين صنّفا الرسائل المئتين نفسها واتفقا على 170 منها. هذه 85%، ولا يصح أن يدّعي أي برنامج نسبة أعلى قبل مناقشة الثلاثين الباقية وإعادة صياغة التصنيفات. وهذا النقاش في الغالب أرخص تحسين في المشروع كله، ومنه تعرف أيضًا أي تصنيفين ينبغي دمجهما في واحد." },
      { type: "p", text: "ويحتاج المساعد إلى إجابات متفق عليها كذلك قبل أن يُختبر: [كيف تُبنى هذه المجموعة](/guides/llm-release-tests/)." },
      {
        type: "sources",
        items: [
          { label: "مشروعي على GitHub: تحليل المشاعر بالعربية بعدة نماذج (بالإنجليزية)", href: "https://github.com/mhatem5351/Arabic-Sentiment-Analysis-With-Multiple-Models", checked: READ },
          { label: "Shi وAgrawal، 2025: دراسة استعراضية لتحليل المشاعر بالعربية على arXiv (بالإنجليزية)", href: "https://arxiv.org/html/2502.03827v1", checked: READ },
        ],
      },
    ],
  },
  faqs: [
    {
      id: "what-is",
      q: l("What is Arabic NLP?", "ماذا تعني معالجة اللغة العربية (NLP)؟"),
      a: l(
        "Arabic natural language processing is the branch of AI that turns written Arabic into something a computer can count, sort or search: a category, a feeling, a name, a date, a summary. It needs its own care because Arabic joins several words into one, usually drops the short vowels, and spells the same name in several accepted ways. A tool built for English skips all of that.",
        "معالجة اللغة العربية فرع من الذكاء الاصطناعي يحوّل النص العربي إلى شيء يستطيع الحاسوب أن يعدّه أو يصنّفه أو يبحث فيه: تصنيف، أو شعور، أو اسم، أو تاريخ، أو ملخص. وتحتاج إلى عناية خاصة، لأن العربية تصل عدة كلمات في كلمة واحدة، وتُكتب غالبًا بلا تشكيل، وللاسم فيها أكثر من كتابة مقبولة. والأداة المبنية للإنجليزية لا تلتفت إلى ذلك.",
      ),
    },
    {
      id: "everyday-arabic",
      q: l("Our customers write the way they speak and mix in English. Will it work?", "عملاؤنا يكتبون كما يتكلمون ويخلطون العربية بالإنجليزية. هل تفهمهم الأداة؟"),
      a: l(
        "Your own messages will tell. The test set is taken from them as they are, with spelling mistakes and English words left in, never from textbook Arabic. Public scores say little here: a 2025 survey notes how scarce large labelled Arabic datasets still are for everyday writing. The results per category then show what can run alone and what a person should still read.",
        "رسائلك هي التي تجيب. فمجموعة الاختبار تُؤخذ منها كما هي، بأخطائها الإملائية وكلماتها الإنجليزية، لا من عربية الكتب. ولا تفيدك الأرقام المنشورة كثيرًا هنا، إذ تشير دراسة استعراضية من عام 2025 إلى ندرة البيانات المصنّفة الكبيرة لما يكتبه الناس في حياتهم اليومية. ثم تبيّن النتائج، تصنيفًا بعد تصنيف، ما يمكن تركه للأداة وما ينبغي أن يقرأه موظف.",
      ),
    },
    {
      id: "how-many-labels",
      q: l("How many messages do we have to label by hand?", "كم رسالة يجب أن نصنّفها يدويًا؟"),
      a: l(
        "Two or three hundred are enough to begin, if every category is among them. They show whether the categories make sense, and they test a language model that needs no training. A classifier trained on your own labels wants more, often a few hundred for each category. Before labelling anything, look for old tickets your staff have already sorted: they may hold most of what you need.",
        "تكفي مئتان أو ثلاثمئة للبداية، إن كانت فيها كل التصنيفات. فهي تبيّن هل التصنيفات منطقية، ويُختبر بها نموذج لغوي لا يحتاج إلى تدريب. أما المصنّف المدرَّب على تصنيفاتك فيحتاج إلى أكثر، وغالبًا إلى بضع مئات لكل تصنيف. وقبل أن تبدأ ابحث في الطلبات القديمة التي صنّفها موظفوك، فقد تجد فيها معظم ما تحتاجه.",
      ),
    },
    {
      id: "photos-and-scans",
      q: l("Can it read photos, screenshots and scanned pages?", "هل يقرأ الصور ولقطات الشاشة والصفحات الممسوحة؟"),
      a: l(
        "Photos can be sorted like text: at Empoweromics the images that customers sent on WhatsApp were classified with computer vision, beside the written messages. Reading every word on a scanned Arabic page is another step, called OCR, and its quality depends on the scan. Send ten of your worst pages first. If those come out readable, the rest will be easy.",
        "يمكن تصنيف الصور كما تُصنَّف النصوص: في Empoweromics كانت الصور الواردة على واتساب تُصنَّف بالرؤية الحاسوبية بجوار الرسائل المكتوبة. أما قراءة كل كلمة في صفحة عربية ممسوحة فخطوة أخرى اسمها OCR، وتتوقف جودتها على جودة المسح. أرسل عشرًا من أسوأ صفحاتك أولًا، فإن خرجت مقروءة هان ما بعدها.",
      ),
    },
    {
      id: "social-media",
      q: l("Can it follow what people say about us on social media?", "هل يتابع ما يُقال عنا على وسائل التواصل الاجتماعي؟"),
      a: l(
        "It can read whatever you may lawfully collect: comments on your own pages, app reviews, survey answers, messages to your accounts. Collecting is the harder half, because each platform decides who may take its data and how. I start from exports and official access, not from scraping. Often the inbox you already own says more than the public posts do.",
        "يقرأ كل ما يحق لك جمعه: التعليقات على صفحاتك، ومراجعات تطبيقك، وإجابات الاستبيانات، والرسائل الواردة إلى حساباتك. والجمع هو النصف الأصعب، لأن كل منصة تحدد من يحصل على بياناتها وكيف. وأنا أبدأ بالملفات المصدَّرة والوصول الرسمي، لا بجمع المحتوى آليًا دون إذن. وكثيرًا ما يخبرك صندوق رسائلك بأكثر مما تخبرك به المنشورات العامة.",
      ),
    },
  ],
};

const mediaAi: Service = {
  slug: "media-ai",
  need: "search",
  order: 13,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  name: l("AI for image, video and sound", "ذكاء اصطناعي للصور والفيديو والصوت"),
  meta: {
    title: l("AI for Image, Video & Audio Libraries · Mohamed Hatem", "ذكاء اصطناعي لمكتبات الصور والفيديو والصوت · محمد حاتم"),
    description: l(
      "Visual similarity search, search by meaning in Arabic and English, metadata, audio tools and moderation for media libraries. Built for millions of files.",
      "بحث بصورة مشابهة، وبحث بالمعنى بالعربية والإنجليزية، ووصف للملفات، وأدوات للصوت، ومراجعة للمحتوى. خبرة من العمل على مكتبة تضم ملايين الملفات.",
    ),
  },
  h1: l("AI for libraries of images, video and sound", "الذكاء الاصطناعي لمكتبات الصور والفيديو والصوت"),
  answer: l(
    "A media library becomes useful when people can find a file by describing it or by showing a similar picture. I build that search, and the processing around it: metadata, video and sound pipelines, moderation. At ArabsStock, an Arab stock-media platform, my search covered millions of photos, videos and vector graphics, and I extended the platform into sound.",
    "تنفعك مكتبة الوسائط حين تجد الملف إذا وصفته أو عرضت صورة تشبهه. أبني هذا البحث وما يحيط به: وصف الملفات، ومعالجة الفيديو والصوت، ومراجعة المحتوى. وفي ArabsStock، وهي منصة عربية للصور ومقاطع الفيديو المرخّصة، شمل البحث الذي بنيته ملايين الصور ومقاطع الفيديو والرسوم المتجهة، ثم وسّعتُ المنصة لتشمل الصوت.",
  ),
  card: l(
    "Finds an image, video or sound by description or by similarity, and prepares files for search.",
    "يعثر على الصورة أو الفيديو أو الصوت بالوصف أو بالتشابه، ويجهّز الملفات للبحث.",
  ),
  serviceType: l("AI search and processing for media libraries", "بحث ذكي ومعالجة لمكتبات الوسائط"),
  fits: [
    l("You know the photo exists, and finding it takes twenty minutes.", "تعرف أن الصورة موجودة، ويستغرق العثور عليها عشرين دقيقة."),
    l("Customers search your catalogue in Arabic, and the tags are in English.", "يبحث عملاؤك بالعربية، ووسوم مكتبتك (كلماتها المفتاحية) بالإنجليزية."),
    l("Years of video or recordings sit on a disk that nobody opens.", "لديك تسجيلات ومقاطع من سنوات على قرص لا يفتحه أحد."),
  ],
  doesNotFit: [
    l("A few thousand files used by one team. Clear folder names will take you far.", "بضعة آلاف من الملفات يستخدمها فريق واحد. تكفيك مجلدات بأسماء واضحة."),
    l("You only need a few pictures made. Use a ready image tool, or a photographer.", "تحتاج إلى بضع صور فقط. استخدم أداة جاهزة لتوليد الصور، أو استعن بمصوّر."),
  ],
  deliverables: [
    {
      name: l("Search by description", "بحث بالوصف"),
      text: l("People type what they imagine, in Arabic or English, and get files that fit.", "يكتب المستخدم ما في ذهنه، بالعربية أو الإنجليزية، فتظهر الملفات المناسبة."),
    },
    {
      name: l("Search by picture", "بحث بالصورة"),
      text: l("Upload or click a picture and see the ones that look like it.", "يرفع صورة أو ينقر على واحدة، فيرى ما يشبهها."),
    },
    {
      name: l("Complete file details", "بيانات مكتملة لكل ملف"),
      text: l("Descriptions, subjects and technical details filled in for old files and for every new one.", "الوصف والموضوع والبيانات التقنية، للملفات القديمة ولكل ملف جديد."),
    },
    {
      name: l("A pipeline for new uploads", "مسار للملفات الجديدة"),
      text: l("Each upload is checked, improved where needed, described and indexed without anyone starting it.", "يُفحص كل ملف يُرفع، ويُحسَّن عند الحاجة، ويوصف ويُفهرس دون أن يبدأه أحد."),
    },
    {
      name: l("A search test", "اختبار للبحث"),
      text: l("Your own searches with the files they should find, scored before and after.", "عمليات بحث من عندك مع الملفات التي ينبغي أن تظهر، تُقاس قبل العمل وبعده."),
    },
  ],
  proofs: [
    {
      case: "arabsstock-assistant",
      fact: fact(
        "At ArabsStock I built search by meaning over millions of photos, videos and vector graphics, visual-similarity search across the library, and production pipelines for raw video and audio.",
        "في ArabsStock بنيتُ بحثًا بالمعنى في ملايين الصور ومقاطع الفيديو والرسوم المتجهة، وبحثًا بالتشابه البصري في المكتبة كلها، وخطوط معالجة للفيديو والصوت الخام تعمل في بيئة الإنتاج.",
        "cv",
        "linkedin",
      ),
    },
    {
      case: "aip-semantic-search",
      fact: fact(
        "At Wakeb Data I designed the second version of the search for the AIP project: more accurate results, faster answers and better image search than the first.",
        "في Wakeb Data صمّمتُ الإصدار الثاني من البحث في مشروع AIP: نتائج أدق، واستجابة أسرع، وبحث أفضل بالصور مقارنةً بالإصدار الأول.",
        "cv",
        "linkedin",
      ),
    },
  ],
  needFromYou: {
    discover: l("Fifty things people searched for last month, found or not.", "خمسون شيئًا بحث عنه الناس الشهر الماضي، وجدوه أو لم يجدوه."),
    design: l("Who may see which files, and what must never be shown.", "من يحق له أن يرى أي ملفات، وما الذي لا يجوز عرضه أبدًا."),
    build: l("A few thousand files picked at random, not only the tidy ones.", "بضعة آلاف ملف تُختار عشوائيًا، لا المرتّب منها فقط."),
    connect: l("Where the files are stored, and how your site or tool reads them.", "أين تُحفظ الملفات، وكيف يقرؤها موقعك أو نظامك."),
    test: l("For each test search, the files you would have chosen.", "لكل عملية بحث في الاختبار، الملفات التي كنت ستختارها أنت."),
    launch: l("The old search kept beside the new one for a while.", "إبقاء البحث القديم بجوار الجديد لفترة."),
    handover: l("Whoever adds files every day.", "من يضيف الملفات كل يوم."),
  },
  costFactors: [
    { name: l("Files and their size", "عدد الملفات وحجمها"), text: l("Images are light. Video is many images plus sound, and costs the most to process.", "الصور خفيفة، أما الفيديو فصور كثيرة ومعها صوت، ومعالجته هي الأغلى.") },
    { name: l("Once or every day", "مرة واحدة أم كل يوم"), text: l("The archive is processed once. New uploads need a pipeline that never stops.", "يُعالج الأرشيف مرة واحدة، أما الملفات الجديدة فتحتاج إلى مسار لا يتوقف.") },
    { name: l("Kinds of file", "أنواع الملفات"), text: l("Each kind needs its own model and its own test.", "لكل نوع نموذجه واختباره.") },
    { name: l("The details you have", "البيانات الموجودة"), text: l("Good captions and dates shorten the work. Empty fields lengthen it.", "الأوصاف والتواريخ الجيدة تختصر العمل، والخانات الفارغة تطيله.") },
    { name: l("Where files may go", "إلى أين يجوز أن تذهب الملفات"), text: l("Outside services are quick to start. Models on your own machines take more setup.", "الخدمات الخارجية أسرع في البداية، والنماذج على أجهزتك تحتاج إلى إعداد أكثر.") },
  ],
  related: { services: ["ai-agents", "private-arabic-ai"], guides: ["ai-data-law-saudi-egypt"] },
  body: {
    en: [
      { type: "h2", id: "by-type", text: "What can AI do with each kind of file?" },
      {
        type: "table",
        caption: "By file type, with what I built at ArabsStock",
        head: ["File", "Useful work", "At ArabsStock"],
        rows: [
          ["Images", "Describe, find by meaning, find similar ones, create, moderate", "Search by meaning and by similar picture, image generation, moderation"],
          ["Video", "Improve quality, fill in details, find by description", "Pipelines for raw footage, some of it from the company's own studios"],
          ["Sound", "Name the instrument, measure the tempo, generate, find, mark", "All five, for a beta sound library"],
          ["Vector graphics", "Find by meaning", "Indexed beside photos and videos"],
        ],
      },
      { type: "h2", id: "three-searches", text: "Search by word, by meaning or by picture?" },
      { type: "p", text: "Someone wants \"a family eating iftar in Ramadan\". The three kinds of search behave very differently:" },
      {
        type: "table",
        caption: "What each kind of search finds and misses",
        head: ["Search by", "It finds", "It misses"],
        rows: [
          ["Word", "Files where somebody typed \"iftar\"", "The same scene tagged \"dinner\", and every file without tags"],
          ["Meaning", "Scenes that fit the sentence, even if nobody typed that word", "Exact facts: a product code, a photographer, a date"],
          ["Picture", "Photos that look like the one you show", "The same subject shot in another style"],
        ],
      },
      { type: "p", text: "That is why ordinary filters stay beside the two newer kinds. In the [ArabsStock work](/work/arabsstock-assistant/) both of them ran over the platform's own library, kept up to date by an automated batch job." },
      { type: "p", text: "If finding things is the whole job, start with [AI search](/services/ai-search/)." },
      { type: "h2", id: "arabic-tags", text: "Why do many tagging tools answer in English?" },
      { type: "p", text: "Because many were built that way. Google says of its Vision API that \"labels are returned in English only\". Adobe says the same of its Smart Tags: \"generated in English only\". The usual fix is to translate the tags afterwards, and a single word out of context translates badly:" },
      {
        type: "table",
        caption: "One English tag, two Arabic words",
        head: ["The tag", "It can mean", "In Arabic"],
        rows: [
          ["date", "A day, or the fruit", "تاريخ (day), تمر (fruit)"],
          ["crane", "A machine, or a bird", "رافعة (machine), كركي (bird)"],
          ["palm", "A tree, or part of the hand", "نخلة (tree), راحة اليد (hand)"],
        ],
      },
      { type: "p", text: "Arabic has its own traps: عود is a musical instrument and also a perfumed wood. Two routes avoid the problem. Either a model describes the picture in Arabic by looking at the picture, or people search in Arabic by meaning with no tags in between. Which one wins depends on the library, so I compare them on your own searches before choosing." },
      { type: "h2", id: "sound", text: "What can be done with sound?" },
      {
        type: "list",
        items: [
          "**Generation:** a described sound (\"rain on a tin roof\") is created as a new file.",
          "**Instrument classification** says which instrument is playing, so nobody has to listen and type.",
          "**BPM detection** counts the beats in a minute. Editors use it to fit music to a cut.",
          "**Watermarking** hides a mark in the audio that people don't notice and software can read, to show where a file came from.",
        ],
      },
      { type: "h2", id: "create-and-check", text: "Who checks what the AI creates?" },
      { type: "p", text: "Creating and approving should be two separate jobs. Image generation and content moderation were both among the jobs of the 14 agents in the ArabsStock Assistant. Before switching generation on, settle four things: which subjects are refused, who looks at the doubtful cases, whether a generated file is labelled as generated, and what your licence terms say about it. The last one is a question for your lawyer." },
      { type: "h2", id: "ready-made", text: "When is a ready-made tool enough?" },
      {
        type: "table",
        caption: "Switch it on, buy it or build it",
        head: ["Your library", "My suggestion"],
        rows: [
          ["Files already in a digital asset management system", "Turn on its own tagging and try twenty Arabic searches"],
          ["A shop with product photos", "Look for a \"similar products\" app in your shop platform first"],
          ["A large library that customers search in Arabic", "Your own search, tested on their words"],
          ["Files that may not leave your network", "Models on [your own servers](/services/private-arabic-ai/)"],
        ],
      },
      {
        type: "sources",
        items: [
          { label: "Google Cloud Vision: detect labels", href: "https://docs.cloud.google.com/vision/docs/labels", checked: READ },
          { label: "Adobe Experience Manager Assets: Smart Tags", href: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/assets/manage/smart-tags", checked: READ },
        ],
      },
    ],
    ar: [
      { type: "h2", id: "by-type", text: "ماذا يفعل الذكاء الاصطناعي بكل نوع من الملفات؟" },
      {
        type: "table",
        caption: "بحسب نوع الملف، مع ما بنيته في ArabsStock",
        head: ["الملف", "ما يمكن عمله", "في ArabsStock"],
        rows: [
          ["الصور", "الوصف، والبحث بالمعنى، والعثور على المشابه، والتوليد، والمراجعة", "بحث بالمعنى وبصورة مشابهة، وتوليد الصور، ومراجعة المحتوى"],
          ["الفيديو", "تحسين الجودة، واستكمال البيانات، والعثور عليه بالوصف", "خطوط معالجة للمقاطع الخام، ومنها ما صُوّر في استوديوهات المنصة"],
          ["الصوت", "تمييز الآلة الموسيقية، وقياس سرعة الإيقاع، والتوليد، والبحث، ووضع علامة", "المهام الخمس كلها، لمكتبة صوتية تجريبية"],
          ["الرسوم المتجهة", "البحث بالمعنى", "فُهرست مع الصور ومقاطع الفيديو"],
        ],
      },
      { type: "h2", id: "three-searches", text: "البحث بالكلمة أم بالمعنى أم بالصورة؟" },
      { type: "p", text: "يريد أحدهم «عائلة تتناول الإفطار في رمضان». فكيف يتصرف كل نوع من البحث؟" },
      {
        type: "table",
        caption: "ما يجده كل نوع من البحث وما يفوته",
        head: ["البحث", "ما يجده", "ما يفوته"],
        rows: [
          ["بالكلمة", "الملفات التي كتب فيها أحد كلمة «إفطار»", "المشهد نفسه إن وُصف بأنه «عشاء»، وكل ملف بلا وصف"],
          ["بالمعنى", "المشاهد التي تناسب الجملة، ولو لم يكتب أحد الكلمة نفسها", "المعلومات الدقيقة: رمز منتج أو اسم مصوّر أو تاريخ"],
          ["بالصورة", "صورًا تشبه الصورة التي تعرضها", "الموضوع نفسه إن صُوّر بأسلوب آخر"],
        ],
      },
      { type: "p", text: "لهذا تبقى عوامل التصفية المعتادة بجوار النوعين الأحدث. وقد عمل النوعان معًا في [مشروع ArabsStock](/work/arabsstock-assistant/) على مكتبة المنصة نفسها، وكان الفهرس يُحدَّث آليًا على دفعات." },
      { type: "p", text: "وإن كان العثور على الملفات هو كل ما تريد، فابدأ من [صفحة البحث الذكي](/services/ai-search/)." },
      { type: "h2", id: "arabic-tags", text: "لماذا تعمل أدوات وسم كثيرة بالإنجليزية فقط؟" },
      { type: "p", text: "لأن كثيرًا منها بُني كذلك. تذكر Google أن خدمة Vision لا تُرجع الوسوم إلا بالإنجليزية، وتقول Adobe الأمر نفسه عن وسومها الذكية. والحل الشائع ترجمة الوسوم بعد ذلك، لكن ترجمة كلمة مفردة بلا سياق كثيرًا ما تخطئ:" },
      {
        type: "table",
        caption: "وسم إنجليزي واحد وكلمتان بالعربية",
        head: ["الوسم", "المقصود", "وقد يُترجم إلى"],
        rows: [
          ["date", "تمر في طبق", "تاريخ"],
          ["crane", "طائر الكركي", "رافعة"],
          ["palm", "راحة اليد", "نخلة"],
        ],
      },
      { type: "p", text: "وللعربية مزالقها أيضًا: فالعود آلة موسيقية، وهو كذلك خشب عطري يُتبخَّر به. وهناك طريقان لتجنب المشكلة: أن ينظر نموذج إلى الصورة ويصفها بالعربية مباشرة، أو أن يبحث الناس بالعربية وبالمعنى من غير وسوم بينهما. ويختلف الأفضل من مكتبة إلى أخرى، ولذلك أقارن بينهما بعمليات بحث من عندك قبل الاختيار." },
      { type: "h2", id: "sound", text: "ماذا يمكن أن نفعل بالصوت؟" },
      {
        type: "list",
        items: [
          "**التوليد:** يُكتب وصف مثل «مطر على سقف من الصفيح»، فيُنشأ ملف صوتي جديد.",
          "**تصنيف الآلات** يحدد الآلة التي يُعزف عليها، فلا يحتاج أحد إلى الاستماع والكتابة.",
          "**اكتشاف سرعة الإيقاع (BPM)** يعدّ النبضات في الدقيقة، ويستفيد منه من يركّب الموسيقى على المشاهد.",
          "**العلامة المائية الصوتية** أثر مخفي في الصوت لا ينتبه إليه السامع وتقرؤه البرمجيات، فيُعرف به مصدر الملف.",
        ],
      },
      { type: "h2", id: "create-and-check", text: "من يراجع ما يولّده الذكاء الاصطناعي؟" },
      { type: "p", text: "ينبغي أن يكون التوليد عملًا والموافقة عملًا آخر. وكان توليد الصور ومراجعة المحتوى كلاهما من مهام الوكلاء الأربعة عشر في مساعد ArabsStock. وقبل أن تتيح التوليد احسم أربعة أمور: الموضوعات المرفوضة، ومن ينظر في الحالات المشكوك فيها، وهل يُكتب على الملف أنه مولَّد، وماذا تقول شروط الترخيص لديك عنه. والأمر الأخير سؤال لمحاميك." },
      { type: "h2", id: "ready-made", text: "متى تكفيك أداة جاهزة؟" },
      {
        type: "table",
        caption: "تفعّل أم تشتري أم تبني؟",
        head: ["مكتبتك", "ما أقترحه"],
        rows: [
          ["ملفاتك في نظام لإدارة الأصول الرقمية", "فعّل الوسم الآلي فيه، وجرّب عشرين عملية بحث بالعربية"],
          ["متجر فيه صور منتجات", "ابحث أولًا في منصة متجرك عن تطبيق «منتجات مشابهة»"],
          ["مكتبة كبيرة يبحث فيها العملاء بالعربية", "بحث خاص بك، يُختبر بكلماتهم"],
          ["ملفات لا يجوز أن تخرج من شبكتك", "نماذج تعمل على [خوادمك](/services/private-arabic-ai/)"],
        ],
      },
      {
        type: "sources",
        items: [
          { label: "Google Cloud Vision: التعرّف على محتوى الصور (بالإنجليزية)", href: "https://docs.cloud.google.com/vision/docs/labels", checked: READ },
          { label: "Adobe Experience Manager Assets: الوسوم الذكية (بالإنجليزية)", href: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/assets/manage/smart-tags", checked: READ },
        ],
      },
    ],
  },
  faqs: [
    {
      id: "retag",
      q: l("Do we have to tag everything again first?", "هل يجب أن نعيد وصف كل الملفات أولًا؟"),
      a: l(
        "No. Search by picture works from the file itself. Search by meaning can too, with a model that reads images; otherwise a model first writes a description of each file. The tags you have stay useful for exact filters: a place, a project, a photographer. A person approves new ones in batches, starting with the files people open most.",
        "لا. البحث بالصورة يعتمد على الملف نفسه، وكذلك البحث بالمعنى إن كان النموذج يقرأ الصور، وإلا كتب نموذج وصفًا لكل ملف أولًا. وتبقى الأوصاف الموجودة مفيدة في التصفية الدقيقة: مكان أو مشروع أو مصوّر. أما الجديدة فيعتمدها شخص دفعةً بعد دفعة، بدءًا بأكثر الملفات استخدامًا.",
      ),
    },
    {
      id: "search-better",
      q: l("How will we know the new search is better?", "كيف نعرف أن البحث الجديد أفضل؟"),
      a: l(
        "By counting. Before any work starts, we take about fifty real searches and note which files should appear for each one. The old search is scored on them, then the new one: how many of the right files were in the first ten? You also see the searches that got worse, because there are always some, and you decide whether they matter.",
        "بالعدّ. قبل أي عمل نأخذ نحو خمسين عملية بحث حقيقية، ونكتب الملفات التي ينبغي أن تظهر لكل منها. ثم نقيس البحث القديم عليها، وبعده الجديد: كم من الملفات الصحيحة جاء بين أول عشر نتائج؟ وسترى أيضًا عمليات البحث التي ساءت نتائجها، ولا يخلو الأمر منها، وتقرر أنت هل تهمك.",
      ),
    },
    {
      id: "inside-video",
      q: l("Can it find a moment inside a long video?", "هل يعثر على لحظة بعينها داخل فيديو طويل؟"),
      a: l(
        "Yes, if the video is indexed in pieces. Frames are taken every few seconds, speech is turned into text, and both are stored with their time, so a search can open the video at the right minute. It costs more than indexing one description for each file, so start with the videos people really search, and leave the rest with a title and a summary.",
        "نعم، إذا قُسّم الفيديو إلى مقاطع قبل فهرسته. تُؤخذ لقطة كل بضع ثوانٍ، ويُحوَّل الكلام إلى نص، ويُحفظ كلاهما مع توقيته، فيفتح البحث الفيديو عند الدقيقة المطلوبة. وتكلفة ذلك أعلى من فهرسة وصف واحد لكل ملف، فابدأ بالفيديوهات التي يبحث الناس فيها فعلًا، واكتفِ للبقية بعنوان وملخص.",
      ),
    },
    {
      id: "originals",
      q: l("Are our original files changed or sent away?", "هل تتغير ملفاتنا الأصلية أو تُرسل إلى جهة أخرى؟"),
      a: l(
        "The originals are read and never changed. Descriptions and the search index are kept apart, and an improved video is saved as a new file. Whether a copy travels depends on the models we choose. A hosted model receives the image or a smaller version of it; with a model on your own machines, nothing leaves. You decide before the first file is processed. If people appear in the files, read [what the law asks](/guides/ai-data-law-saudi-egypt/).",
        "تُقرأ الملفات الأصلية ولا تُعدَّل. أما الأوصاف وفهرس البحث فتُحفظ منفصلة عنها، والنسخة المحسّنة من الفيديو تُحفظ ملفًا جديدًا. وخروج نسخة منها يتوقف على النماذج المختارة: النموذج المستضاف يستقبل الصورة أو نسخة مصغّرة منها، ومع نموذج يعمل على أجهزتك لا يغادر شيء شبكتك. وهذا قرار تتخذه أنت قبل معالجة أول ملف، وإن ظهر أشخاص في الملفات فاقرأ [ما يشترطه القانون](/guides/ai-data-law-saudi-egypt/).",
      ),
    },
    {
      id: "running-cost",
      q: l("What does it cost to run after launch?", "ما تكلفة التشغيل بعد الإطلاق؟"),
      a: l(
        "Three things, and they behave differently. Each file is processed once, so that cost follows your uploads. The search index is paid for every month and grows with the library. Each search costs a little, usually the smallest part. Video is the expensive kind, because one minute holds many frames. I estimate all three from your real numbers before you decide.",
        "ثلاثة بنود، ولكل منها حسابه. يُعالج كل ملف مرة واحدة، فتتبع هذه التكلفة عدد ما ترفعه. وفهرس البحث يُدفع ثمنه كل شهر ويكبر مع المكتبة. ولكل عملية بحث تكلفة صغيرة هي الأقل غالبًا. والفيديو هو الأغلى، لأن الدقيقة الواحدة فيها لقطات كثيرة. وأحسب لك البنود الثلاثة من أرقامك الحقيقية قبل أن تقرر.",
      ),
    },
  ],
};

const businessAutomation: Service = {
  slug: "business-automation",
  need: "agent",
  order: 14,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  name: l("Business automation", "أتمتة الأعمال بالذكاء الاصطناعي"),
  meta: {
    title: l("AI Automation for Business, Kept Simple · Mohamed Hatem", "أتمتة الأعمال بالذكاء الاصطناعي ببساطة · محمد حاتم"),
    description: l(
      "Sort messages, move data and send reports with schedules, rules and one small AI step. How to choose the first job, and when you don't need an AI agent.",
      "فرز الرسائل ونقل البيانات وإرسال التقارير بمواعيد وقواعد وخطوة ذكاء اصطناعي واحدة. كيف تختار أول عمل تؤتمته، ومتى لا تحتاج إلى وكيل ذكاء اصطناعي.",
    ),
  },
  h1: l("AI automation for business: you may not need an agent", "أتمتة الأعمال بالذكاء الاصطناعي: قد لا تحتاج إلى وكيل"),
  answer: l(
    "Most repetitive work needs no AI agent. A schedule, a few written rules and one model that reads and sorts are easier to run, and they follow the same path every time. At Empoweromics I built two such pieces: a model that sent incoming WhatsApp messages to one of five departments, and a scheduled job that carried data between databases.",
    "معظم الأعمال المتكررة لا يحتاج إلى وكيل ذكاء اصطناعي. يكفيه موعد ثابت وقواعد مكتوبة ونموذج واحد يقرأ ويفرز، وهذا أسهل تشغيلًا ويسلك الطريق نفسه كل مرة. وفي Empoweromics بنيتُ اثنين من هذا النوع: نموذجًا كان يوجّه رسائل واتساب الواردة إلى واحد من خمسة أقسام، ومهمة مجدولة كانت تنقل البيانات من قاعدة إلى أخرى.",
  ),
  card: l(
    "Messages sorted, data moved and reports sent on time, with rules first and AI only where text must be read.",
    "رسائل تُفرز وبيانات تُنقل وتقارير تصل في موعدها: القواعد أولًا، والذكاء الاصطناعي حين يكون هناك نص يُقرأ.",
  ),
  serviceType: l("Business process automation with AI", "أتمتة العمليات بالذكاء الاصطناعي"),
  fits: [
    l("Someone spends the morning forwarding messages to the right people.", "يقضي موظف صباحه في تحويل الرسائل إلى أصحابها."),
    l("The same report is put together by hand every week.", "يُجمَّع التقرير نفسه يدويًا كل أسبوع."),
    l("You can write the steps on one page, and they rarely change.", "تستطيع كتابة الخطوات في صفحة واحدة، ونادرًا ما تتغير."),
  ],
  doesNotFit: [
    l("Each case needs its own judgement. Look at [AI agents](/services/ai-agents/), or leave it with a person.", "تحتاج كل حالة إلى حكم خاص. انظر [وكلاء الذكاء الاصطناعي](/services/ai-agents/)، أو اترك العمل لإنسان."),
    l("The job takes ten minutes a month. Building anything would cost more than doing it.", "يأخذ العمل عشر دقائق كل شهر. وأي حل نبنيه له سيكلّف أكثر من إنجازه يدويًا."),
  ],
  deliverables: [
    {
      name: l("The process on one page", "العملية في صفحة واحدة"),
      text: l("Each step, who does it today, and what happens to the odd cases.", "كل خطوة، ومن يؤديها اليوم، وما مصير الحالات غير المعتادة."),
    },
    {
      name: l("The automation", "الأتمتة نفسها"),
      text: l("Schedules and rules in code, with an AI step only where something has to be read.", "مواعيد وقواعد مكتوبة بالشيفرة، ولا خطوة ذكاء اصطناعي إلا حيث يوجد نص أو صورة."),
    },
    {
      name: l("A tray for exceptions", "قائمة انتظار للاستثناءات"),
      text: l("Cases it isn't sure about wait for a person, with the reason written beside them.", "ما لا يُحسم آليًا ينتظر موظفًا، والسبب مكتوب بجواره."),
    },
    {
      name: l("A daily count", "حصيلة يومية"),
      text: l("How many came in, how many went through, how many were corrected.", "كم وصل، وكم مرّ، وكم صُحّح."),
    },
    {
      name: l("An off switch", "زر إيقاف"),
      text: l("One setting returns the work to the way it was done before.", "إعداد واحد يعيد العمل إلى طريقته السابقة."),
    },
  ],
  proofs: [
    {
      case: "empoweromics-ml",
      fact: fact(
        "At Empoweromics, incoming WhatsApp messages were classified and routed to Tech, HR, Accounting, Operations or Marketing, and an ETL job on Azure Functions moved data from Cosmos DB to SQL Server on a schedule.",
        "في Empoweromics كانت رسائل واتساب الواردة تُصنَّف وتُوجَّه إلى التقنية أو الموارد البشرية أو المحاسبة أو العمليات أو التسويق، وتنقل مهمة على Azure Functions البيانات من Cosmos DB إلى SQL Server في مواعيد محددة.",
        "cv",
        "linkedin",
      ),
    },
    {
      case: "arabsstock-assistant",
      fact: fact(
        "At ArabsStock an automated batch job fed millions of photos, videos and vector graphics into the search index.",
        "في ArabsStock كانت مهمة آلية تُدخل ملايين الصور ومقاطع الفيديو والرسوم المتجهة إلى فهرس البحث على دفعات.",
        "cv",
        "linkedin",
      ),
    },
  ],
  needFromYou: {
    discover: l("An hour beside the person who does the job now.", "ساعة بجوار من يؤدي العمل اليوم."),
    design: l("The list of possible outcomes, and who handles each.", "قائمة النتائج الممكنة، ومن يتولى كلًّا منها."),
    build: l("All of last month's real cases, not a selection.", "حالات الشهر الماضي الحقيقية كلها، لا مختارات منها."),
    connect: l("Accounts on the systems it reads from and writes to.", "حسابات على الأنظمة التي يقرأ منها ويكتب فيها."),
    test: l("Two weeks in which people and the automation do the same work.", "أسبوعان يؤدي فيهما الموظفون والأتمتة العمل نفسه."),
    launch: l("One team or one inbox first.", "فريق واحد أو صندوق وارد واحد أولًا."),
    handover: l("Someone who looks at the daily count.", "شخص يراجع الحصيلة اليومية."),
  },
  costFactors: [
    { name: l("Access to your systems", "الوصول إلى أنظمتك"), text: l("An API or a shared database makes it short. A program with neither makes it long.", "وجود API أو قاعدة بيانات مشتركة يختصر العمل، وغيابهما يطيله.") },
    { name: l("Exceptions", "الاستثناءات"), text: l("The normal case is easy. The odd ones take most of the time.", "الحالة المعتادة سهلة، والحالات الغريبة تأخذ معظم الوقت.") },
    { name: l("Reading or only moving", "قراءة أم نقل فقط"), text: l("Moving data needs no AI. Reading free text needs a model and a test set.", "نقل البيانات لا يحتاج إلى ذكاء اصطناعي، وقراءة النص الحر تحتاج إلى نموذج ومجموعة اختبار.") },
    { name: l("What a mistake costs", "ثمن الخطأ"), text: l("A message in the wrong queue is a small delay. A payment to the wrong person is not.", "رسالة في القسم الخطأ تأخير بسيط، ودفعة إلى الشخص الخطأ أمر آخر.") },
  ],
  related: { services: ["ai-agents", "data-engineering"], guides: ["multi-agent-design", "whatsapp-ai-chatbot-cost"] },
  body: {
    en: [
      { type: "h2", id: "three-steps", text: "A rule, a sorter or an agent?" },
      {
        type: "table",
        caption: "Take the first column that does the job",
        head: ["", "A rule or a schedule", "A sorter", "An agent"],
        rows: [
          ["What it does", "The same steps every time", "Reads a text and picks from a fixed list", "Chooses its own steps towards a goal"],
          ["For example", "Sends the sales report on Sunday at 8", "Puts each message in one of five queues", "Finds the order, checks the policy, drafts a reply"],
          ["AI in it", "None", "One model, one decision", "A model at every step"],
          ["When it fails", "The same way each time, so it is easy to find", "A message lands in the wrong queue", "Differently each time, so it needs records and approvals"],
        ],
      },
      { type: "p", text: "Even companies that sell the models say so. Anthropic recommends \"finding the simplest solution possible\" and adds: \"This might mean not building agentic systems at all.\" If you do need the last column, the page on [AI agents](/services/ai-agents/) explains how to keep one under control." },
      { type: "p", text: "Thinking of several agents working together? Read [one agent or many](/guides/multi-agent-design/) first." },
      { type: "h2", id: "one-message", text: "One message, from arrival to the right team" },
      { type: "p", text: "An invented case: a customer sends a photo of an invoice and writes \"I was charged twice\"." },
      {
        type: "table",
        caption: "Five steps, and only one of them is AI",
        head: ["Step", "Done by", "What happens"],
        rows: [
          ["Arrive", "A rule", "The message gets a number and a time"],
          ["Read", "AI", "It picks one department from your list: Accounting"],
          ["Check", "A rule", "If the model was unsure, the message goes to a person instead"],
          ["Send", "A rule", "It enters Accounting's queue with the photo attached"],
          ["Correct", "A person", "A wrong choice is moved, and the correction becomes a new test"],
        ],
      },
      { type: "p", text: "A sixth department can't get through, because the software accepts only the names on the list. At [Empoweromics](/work/empoweromics-ml/) the list was Tech, HR, Accounting, Operations and Marketing, and the messages were text and images from WhatsApp." },
      { type: "h2", id: "what-first", text: "Which job should you automate first?" },
      { type: "p", text: "Multiply before you choose. These figures are an example, for a month of 22 working days:" },
      {
        type: "table",
        caption: "Example: three jobs, by the hours they take",
        head: ["The job", "How often", "Hours a month"],
        rows: [
          ["Sorting messages", "120 a day, 1 minute each", "44"],
          ["Copying orders by hand", "15 a day, 4 minutes each", "22"],
          ["The monthly report", "Once, 5 hours", "5"],
        ],
        numeric: [2],
      },
      { type: "p", text: "Everyone complains about the report, because it hurts for a whole afternoon. The sorting costs almost nine times as much, one minute at a time. Then subtract the exceptions: if one message in ten still needs a person, the 44 hours become about four and a half, not zero." },
      { type: "p", text: "If the list is long, choosing from it is a job for [AI consulting](/services/ai-consulting/)." },
      { type: "h2", id: "reports", text: "Reports that arrive before the meeting" },
      { type: "p", text: "Plenty of weekly work has no text to read at all. A scheduled job collects the numbers, a query adds them up, and the table is in your inbox on Sunday morning. AI may write the two sentences above the table. It should never work out the numbers." },
      { type: "p", text: "Two neighbours of this page go further. If the numbers sit in many systems that disagree, start with [data engineering](/services/data-engineering/). If the list should be ordered by who is likely to buy or leave, that is a [machine learning model](/services/machine-learning/)." },
      {
        type: "sources",
        items: [{ label: "Anthropic (an AI company): Building effective agents, December 2024", href: "https://www.anthropic.com/engineering/building-effective-agents", checked: READ }],
      },
    ],
    ar: [
      { type: "h2", id: "three-steps", text: "قاعدة أم أداة فرز أم وكيل؟" },
      {
        type: "table",
        caption: "خذ أول عمود يؤدي الغرض",
        head: ["", "قاعدة أو موعد", "أداة فرز", "وكيل"],
        rows: [
          ["ماذا يفعل", "الخطوات نفسها كل مرة", "يقرأ نصًا ويختار من قائمة ثابتة", "يختار خطواته بنفسه للوصول إلى هدف"],
          ["مثال", "يرسل تقرير المبيعات كل أحد في الثامنة", "يضع كل رسالة في واحد من خمسة أقسام", "يعثر على الطلب ويراجع السياسة ويصوغ الرد"],
          ["نصيبه من الذكاء الاصطناعي", "لا شيء", "نموذج واحد وقرار واحد", "نموذج في كل خطوة"],
          ["حين يخطئ", "يخطئ بالطريقة نفسها، فيسهل العثور على السبب", "تصل رسالة إلى قسم غير قسمها", "يخطئ كل مرة بشكل مختلف، فيحتاج إلى سجلات وموافقات"],
        ],
      },
      { type: "p", text: "حتى الشركات التي تبيع النماذج تقول ذلك. توصي Anthropic بالبحث عن أبسط حل ممكن، وتضيف أن هذا قد يعني ألا تبني وكيلًا من الأساس. فإن كنت تحتاج فعلًا إلى العمود الأخير، فصفحة [وكلاء الذكاء الاصطناعي](/services/ai-agents/) تشرح كيف يبقى الوكيل تحت السيطرة." },
      { type: "p", text: "وإن كنت تفكر في عدة وكلاء يعملون معًا، فاقرأ أولًا [وكيل واحد أم عدة وكلاء](/guides/multi-agent-design/)." },
      { type: "h2", id: "one-message", text: "رحلة رسالة واحدة إلى القسم المختص" },
      { type: "p", text: "حالة متخيَّلة: يرسل عميل صورة فاتورة ويكتب «خُصم المبلغ مني مرتين»." },
      {
        type: "table",
        caption: "خمس خطوات، واحدة منها فقط ذكاء اصطناعي",
        head: ["الخطوة", "من يؤديها", "ما الذي يحدث"],
        rows: [
          ["الوصول", "قاعدة", "تأخذ الرسالة رقمًا ووقتًا"],
          ["القراءة", "ذكاء اصطناعي", "يختار قسمًا واحدًا من قائمتك: المحاسبة"],
          ["التحقق", "قاعدة", "إن لم يكن النموذج واثقًا ذهبت الرسالة إلى موظف"],
          ["الإرسال", "قاعدة", "تدخل قائمة المحاسبة ومعها الصورة"],
          ["التصحيح", "موظف", "ينقل الرسالة إن أخطأت طريقها، ويصبح تصحيحه اختبارًا جديدًا"],
        ],
      },
      { type: "p", text: "ولا يمرّ قسم سادس، لأن البرنامج لا يقبل إلا الأسماء الموجودة في القائمة. وكانت القائمة في [Empoweromics](/work/empoweromics-ml/): التقنية والموارد البشرية والمحاسبة والعمليات والتسويق، والرسائل نصوصًا وصورًا من واتساب." },
      { type: "h2", id: "what-first", text: "بأي عمل تبدأ الأتمتة؟" },
      { type: "p", text: "احسب قبل أن تختار. الأرقام التالية مثال لشهر فيه 22 يوم عمل:" },
      {
        type: "table",
        caption: "مثال: ثلاثة أعمال بحسب ما تستهلكه من ساعات",
        head: ["العمل", "كم يتكرر", "ساعات الشهر"],
        rows: [
          ["فرز الرسائل", "120 مرة في اليوم، دقيقة لكل منها", "44"],
          ["نسخ الطلبات يدويًا", "15 مرة في اليوم، 4 دقائق لكل منها", "22"],
          ["التقرير الشهري", "مرة واحدة، 5 ساعات", "5"],
        ],
        numeric: [2],
      },
      { type: "p", text: "يشكو الجميع من التقرير لأنه يلتهم نصف يوم دفعة واحدة، أما الفرز فيكلّف نحو تسعة أضعافه، دقيقةً بعد دقيقة. ثم اطرح الاستثناءات: إن بقيت رسالة من كل عشر تحتاج إلى موظف، صارت الساعات الأربع والأربعون نحو أربع ساعات ونصف، لا صفرًا." },
      { type: "p", text: "وإن طالت القائمة، فالاختيار منها من عمل [استشارات الذكاء الاصطناعي](/services/ai-consulting/)." },
      { type: "h2", id: "reports", text: "تقرير يصل قبل الاجتماع" },
      { type: "p", text: "كثير من عمل الأسبوع لا نص فيه يُقرأ أصلًا. تجمع مهمة مجدولة الأرقام، ويحسب استعلام مجموعها، ويصل الجدول إلى بريدك صباح الأحد. وقد يكتب الذكاء الاصطناعي الجملتين اللتين فوق الجدول، لكن لا يصح أبدًا أن يتولى هو حساب الأرقام." },
      { type: "p", text: "وهناك صفحتان تكملان هذه. فإن كانت الأرقام موزعة على أنظمة لا تتفق، فابدأ [بهندسة البيانات](/services/data-engineering/). وإن أردت قائمة مرتبة بحسب من يُرجَّح أن يشتري أو يغادر، فذلك عمل [نموذج تعلّم آلة](/services/machine-learning/)." },
      {
        type: "sources",
        items: [{ label: "Anthropic (شركة ذكاء اصطناعي): بناء وكلاء فعّالين، ديسمبر 2024 (بالإنجليزية)", href: "https://www.anthropic.com/engineering/building-effective-agents", checked: READ }],
      },
    ],
  },
  faqs: [
    {
      id: "what-is",
      q: l("What is AI automation for a business?", "ما المقصود بأتمتة الأعمال بالذكاء الاصطناعي؟"),
      a: l(
        "It is routine work done by software, where an AI model handles the part that rules can't: reading a message, a form or a photo and saying what it is. Everything around that step stays ordinary automation, such as saving, sending, counting and reminding. If your process has nothing to read, you want automation without the AI, and it will be simpler to build and to look after.",
        "هي أن تؤدي البرمجيات العمل المتكرر، ويتولى نموذج ذكاء اصطناعي الجزء الذي تعجز عنه القواعد: قراءة رسالة أو استمارة أو صورة ومعرفة ما فيها. وما حول هذه الخطوة أتمتة عادية: حفظ وإرسال وعدّ وتذكير. فإن لم يكن في عملك ما يُقرأ، فأنت تحتاج إلى أتمتة بلا ذكاء اصطناعي، وهي أبسط في البناء والمتابعة.",
      ),
    },
    {
      id: "ready-tools",
      q: l("Do you build with n8n, Make or Zapier?", "هل تبني بأدوات مثل n8n أو Make أو Zapier؟"),
      a: l(
        "The automations I have delivered are code: scheduled functions, SQL and trained models. For joining two well-known apps with a simple \"when this, then that\", those tools are a good choice, and someone who uses them every day will be quicker than I am. Code starts to pay when the volume is high, the data may not pass through another company, or the reading step needs its own tests.",
        "ما سلّمته من أتمتة مكتوب بالشيفرة: مهام مجدولة وSQL ونماذج مدرَّبة. أما ربط تطبيقين معروفين بقاعدة بسيطة فتلك الأدوات خيار جيد له، ومن يستخدمها كل يوم أسرع مني فيه. وتستحق الشيفرة تكلفتها حين تكبر الكمية، أو حين لا يجوز أن تمر البيانات بشركة أخرى، أو حين تحتاج خطوة القراءة إلى اختبارات خاصة بها.",
      ),
    },
    {
      id: "try-safely",
      q: l("How do we try it without risking real customers?", "كيف نجرّبها دون أن نغامر بعملائنا؟"),
      a: l(
        "Run it in silence first. For two weeks your people sort the messages as usual while the automation makes its own choice and tells nobody. Then the two sets of choices are put side by side. You see how often they differ, and who was right, which isn't always the person. Only after that does it move a real message, for one inbox, with the off switch in reach.",
        "شغّلها في صمت أولًا. يفرز موظفوك الرسائل أسبوعين كعادتهم، وتسجّل الأتمتة اختيارها دون أن يصل إلى أحد. ثم يوضع الاختياران جنبًا إلى جنب، فترى كم مرة اختلفا، ومن كان على صواب، وليس الموظف دائمًا. وبعد ذلك فقط تنقل رسالة حقيقية، في صندوق وارد واحد، وزر الإيقاف في متناولك.",
      ),
    },
    {
      id: "no-api",
      q: l("Our main program has no API. Is that the end of it?", "برنامجنا الأساسي بلا API. هل تتوقف الفكرة هنا؟"),
      a: l(
        "Not always. Many old programs can export a file on a schedule, send an email or let us read their database, and one of those is usually enough. Clicking through screens by robot is the last resort, because it breaks when a button moves. If none of them is possible, I would say so early, and the money is better spent on replacing the program.",
        "ليس دائمًا. كثير من البرامج القديمة يصدّر ملفًا في موعد محدد، أو يرسل بريدًا، أو يسمح بقراءة قاعدة بياناته، ويكفي واحد من هذه في العادة. أما روبوت ينقر على الشاشات فآخر الحلول، لأنه يتعطل إذا تغيّر مكان زر. وإن لم يتيسر شيء من ذلك فسأخبرك مبكرًا، والأولى حينها أن تنفق المال على استبدال البرنامج.",
      ),
    },
    {
      id: "whatsapp",
      q: l("Can it sort the messages that reach us on WhatsApp?", "هل تفرز الرسائل التي تصلنا على واتساب؟"),
      a: l(
        "Yes, that is the work I did at Empoweromics: text and images, sorted and sent to five departments. You need a business account that lets software read the messages. Sorting alone sends nothing to the customer. If you also want replies to go out, Meta has rules and rates for them, explained in the [WhatsApp cost guide](/guides/whatsapp-ai-chatbot-cost/).",
        "نعم، وهذا ما أنجزته في Empoweromics: نصوص وصور تُفرز وتُرسل إلى خمسة أقسام. ويلزمك حساب أعمال يسمح للبرمجيات بقراءة الرسائل. والفرز وحده لا يرسل إلى العميل شيئًا. فإن أردت إرسال ردود أيضًا، فلدى Meta قواعد وأسعار لها، يشرحها [دليل تكلفة شات بوت واتساب](/guides/whatsapp-ai-chatbot-cost/).",
      ),
    },
    {
      id: "jobs",
      q: l("Will it replace the people who do this now?", "هل تحل محل من يؤدون هذا العمل الآن؟"),
      a: l(
        "It takes the sorting and copying, and it leaves the exceptions, which are the harder part and need someone who knows the business. Plan for that person from the start: they write the list of outcomes, read the tray of doubtful cases and correct mistakes. Projects that skip this conversation tend to be fed bad examples by the people they surprised.",
        "تأخذ الفرز والنسخ وتترك الاستثناءات، وهي الجزء الأصعب الذي يحتاج إلى من يعرف العمل. فخطّط لدور هذا الشخص من البداية: هو من يكتب قائمة النتائج، ويراجع الحالات المشكوك فيها، ويصحح الأخطاء. أما المشروع الذي يفاجئ الموظفين فقلّما يحصل منهم على العون الذي يحتاجه.",
      ),
    },
  ],
};

export const dataServices: readonly Service[] = [machineLearning, dataEngineering, arabicNlp, mediaAi, businessAutomation];
