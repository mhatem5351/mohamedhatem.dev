/**
 * Guide 10: what the Saudi and Egyptian data protection laws change in the design of an assistant. Written from the
 * laws, regulations and regulators' guidelines themselves (linked in SOURCES), read on 2026-12-24. It is an engineer's
 * reading: never "compliant", and every draft is called a draft. The Saudi sensitive-data list follows the Arabic text
 * of the law, which is wider than its English translation ("security and criminal data"). Check it again when Saudi
 * Arabia publishes the result of the October 2026 consultation.
 */
import type { L10n } from "../profile.ts";
import type { Guide } from "../guides.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });
const CHECKED = "2026-12-24";

const SOURCES = [
  { en: "SDAIA: Saudi Personal Data Protection Law", ar: "سدايا: نظام حماية البيانات الشخصية (النص الإنجليزي)", href: "https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf" },
  { en: "SDAIA: Implementing Regulation of the law", ar: "سدايا: اللائحة التنفيذية للنظام (النص الإنجليزي)", href: "https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf" },
  { en: "SDAIA: Regulation on transferring personal data outside the Kingdom (August 2024)", ar: "سدايا: لائحة نقل البيانات الشخصية إلى خارج المملكة، أغسطس 2024 (النص الإنجليزي)", href: "https://sdaia.gov.sa/en/Research/Documents/RegulationonPersonalData.pdf" },
  { en: "SDAIA: guides on standard clauses, transfer risk and anonymisation (in Arabic)", ar: "سدايا: أدلة البنود القياسية وتقييم مخاطر النقل وإخفاء الهوية", href: "https://dgp.sdaia.gov.sa/wps/portal/pdp/knowledgecenter" },
  { en: "SDAIA: generative AI guidelines for the public (2025)", ar: "سدايا: دليل الذكاء الاصطناعي التوليدي للعموم، 2025 (النص الإنجليزي)", href: "https://sdaia.gov.sa/en/SDAIA/about/Files/GenerativeAIPublicEN.pdf" },
  { en: "SDAIA: generative AI guidelines for government (2025)", ar: "سدايا: دليل الذكاء الاصطناعي التوليدي للجهات الحكومية، 2025 (النص الإنجليزي)", href: "https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf" },
  { en: "Istitlaa: the draft amendments of October 2026", ar: "منصة استطلاع: مشروع تعديل اللائحة، أكتوبر 2026 (بالإنجليزية)", href: "https://istitlaa.scbc.gov.sa/en/Transportation/NDMO/IRofPDPLAmendments2/Pages/default.aspx" },
  { en: "Egypt's Personal Data Protection Centre: Law 151 of 2020, its regulations and the Centre's guidelines", ar: "مركز حماية البيانات الشخصية في مصر: القانون\u00a0151 لسنة 2020 ولائحته التنفيذية وأدلة المركز", href: "https://pdpc.gov.eg/guidelines" },
  { en: "Egypt's Personal Data Protection Centre: questions and answers", ar: "مركز حماية البيانات الشخصية في مصر: الأسئلة الشائعة", href: "https://pdpc.gov.eg/faq" },
] as const;
const sources = (loc: "en" | "ar") => ({ type: "sources" as const, items: SOURCES.map((s) => ({ label: s[loc], href: s.href, checked: CHECKED })) });

export const aiDataLaw: Guide = {
  slug: "ai-data-law-saudi-egypt",
  service: "private-arabic-ai",
  relatedGuide: "llm-gpu-calculator",
  order: 10,
  published: true,
  publishedOn: "2026-12-24",
  updated: "2026-12-24",
  name: l("Customer data, AI and the law", "بيانات العملاء والذكاء الاصطناعي"),
  meta: {
    title: l("Can You Send Customer Data to AI? Saudi Arabia and Egypt", "هل يجوز إرسال بيانات العملاء إلى الذكاء الاصطناعي؟"),
    description: l(
      "What the Saudi PDPL and Egypt's Law 151 change in an AI assistant's design: transfer abroad, licences, sensitive data and breach notice, with a checklist.",
      "ما الذي يغيّره نظام حماية البيانات السعودي والقانون المصري 151 في تصميم المساعد: النقل إلى الخارج والتراخيص والبيانات الحساسة، مع قائمة تصميم.",
    ),
  },
  h1: l("Can we send customer data to an AI model? Saudi Arabia and Egypt", "هل نستطيع إرسال بيانات العملاء إلى نموذج ذكاء اصطناعي؟ السعودية ومصر"),
  answer: l(
    "Sometimes, with conditions. Egypt requires a licence or permit to process personal data, and another to send it to a server abroad. Saudi Arabia allows a transfer for listed purposes, with adequate protection or set safeguards, and with as little data as possible. Removing names and numbers first settles much of it. This is an engineering view, not legal advice.",
    "أحيانًا، وبشروط. تشترط مصر ترخيصًا أو تصريحًا لمعالجة البيانات الشخصية، وآخر لإرسالها إلى خادم في الخارج. وتسمح السعودية بالنقل لأغراض محددة، مع حماية مناسبة أو ضمانات معيّنة، وبأقل قدر من البيانات. وحذف الأسماء والأرقام أولًا يحل جزءًا كبيرًا من المسألة. هذا رأي هندسي وليس استشارة قانونية.",
  ),
  card: l("What two laws change in the design of an assistant, a checklist for each case, and what to ask your lawyer.", "ما الذي يغيّره القانونان في تصميم المساعد، وتصميم لكل حالة، وما تسأل عنه محاميك."),
  body: {
    en: [
      {
        type: "callout",
        title: "Read this first",
        text: "This is an engineer's page, not a lawyer's. It follows the laws, regulations and official guides linked below as they stood on 24 December 2026, and asks what they change in a design. Your lawyer decides what they mean for you. Banks, health, telecoms and government often have rules of their own, which this page doesn't cover. In Egypt, Law\u00a0151 doesn't apply at all to personal data held by the Central Bank and the bodies it supervises, banks among them. Only money-transfer and exchange companies stay under it.",
      },
      { type: "h2", id: "side-by-side", text: "The two laws side by side" },
      {
        type: "table",
        caption: "In force on 24 December 2026. Article numbers in brackets",
        head: ["", "Saudi Arabia", "Egypt"],
        rows: [
          ["Status", "Law in force since 14 September 2023, with its implementing and transfer regulations", "Law\u00a0151 of 2020. Its regulations took effect on 2 November 2025, and the year given to adjust has ended"],
          ["What makes processing lawful", "Consent, the person's actual interests when reaching them is impossible or difficult, a contract with them, another law, or a legitimate interest if no sensitive data is involved (Law\u00a05, 6)", "Explicit consent, a contract, a legal duty or a legitimate right (Law\u00a06), **and** a licence or permit from the Centre (Law\u00a04)"],
          ["Sending data abroad", "For listed purposes, to a place whose protection the authority finds adequate, with the minimum data (Law\u00a029, Transfer\u00a03), or with safeguards in listed cases (Transfer\u00a04)", "With a licence or permit and the person's consent, only to the countries named in it, and where protection is no weaker than Egypt's (Law\u00a014, Regulations\u00a016)"],
          ["Sensitive data", "Ethnic origin, beliefs, security and criminal data, biometrics, genetics, health, unknown parentage (Law\u00a01)", "Health, biometrics, genetics, **financial data**, beliefs, political opinions, security status, and everything about children (Law\u00a01). It needs a licence or permit, and usually written consent (Law\u00a012, Regulations\u00a014)"],
          ["After a breach", "The authority within 72 hours if it may cause harm, and the people affected without undue delay (Regulation\u00a024)", "The Centre within 72 hours, and the people affected within 3 working days after that (Law\u00a07)"],
          ["When a person asks about their data", "30 days, which can be extended by 30 (Regulation\u00a03)", "6 working days (Law\u00a032)"],
          ["Data protection officer", "In three cases, such as core work on sensitive data (Regulation\u00a032)", "Every company that decides on processing or carries it out (Law\u00a08)"],
        ],
      },
      { type: "h2", id: "about-ai", text: "What they say about AI" },
      { type: "p", text: "Very little by name. Neither text says that you may, or may not, send a customer's message to a language model. A few articles come close:" },
      {
        type: "list",
        items: [
          "**Saudi Arabia, automated decisions.** If a decision is made only by automated processing, consent has to be explicit, and people must be told (Regulation\u00a04, 11).",
          "**Saudi Arabia, impact assessment.** Write one first for sensitive data, for joining data sets from different sources, and for some repeated, large-scale work, such as using new technology, constant monitoring or automated decisions (Regulation\u00a025).",
          "**Egypt, AI training and emerging technology.** Whoever processes personal data for either must follow recognised principles, so that no harm comes to the person (Regulations\u00a04). The article doesn't name asking a model a question, so ask your lawyer whether an assistant falls under it.",
        ],
      },
      { type: "p", text: "SDAIA has also published two sets of guidelines on generative AI, one for the public and one for government. The government one limits these tools to data classified as public, and bars employees from entering anything classified as restricted or higher. If you work with a public body, start there." },
      { type: "h2", id: "is-it-a-transfer", text: "Does calling an AI service count as sending data abroad?" },
      { type: "p", text: "If the server is in another country, I would design as if the answer is yes. In Egypt the law's definition covers sending, storing, processing and making data available across the border, and the Centre's licensing guide names cloud servers outside Egypt. The Saudi law defines a transfer as moving data from one place to another for processing, and the official contract clauses include giving someone access from outside." },
      { type: "p", text: "So \"our data is stored in Riyadh\" is half an answer. Ask the provider three things: where the text is **processed**, where logs are kept, and from which country its support staff can read them." },
      { type: "p", text: "One point deserves a lawyer's time. The Saudi transfer regulation accepts standard contract clauses as a safeguard, but only in a list of cases, each with its own conditions (Transfer\u00a04). The one nearest to a customer assistant, a service given directly to the person, asks for a recipient with an accreditation certificate and rules out sensitive data. A risk assessment comes first (Transfer\u00a07). So signing the clauses may not be the end of the matter." },
      { type: "h2", id: "draft", text: "What may change in Saudi Arabia" },
      { type: "p", text: "A draft amendment to the implementing regulation was open for comment from 6 October to 5 November 2026. It received 256 comments, and on 24 December the results had not been published. **It is a draft, not the law.** Four of its changes would matter here:" },
      {
        type: "list",
        items: [
          "Personal data would be stored inside the Kingdom, with transfers still possible under the law's conditions.",
          "Whoever sends personal data abroad would have to register as a controller under the regulation itself.",
          "Any use of emerging technologies would need an impact assessment.",
          "Breaches would be reported within 72 hours whether or not they may cause harm.",
        ],
      },
      { type: "p", text: "It would take effect 60 days after publication. That is short notice for moving a database, so choose a design today in which storage can move without rebuilding the assistant." },
      { type: "h2", id: "designs", text: "Five cases, from the least data to the most" },
      {
        type: "table",
        caption: "How I'd start each design, before the lawyer's answers",
        head: ["Case", "Design", "Still open"],
        rows: [
          ["Public questions: hours, products, policies", "A hosted model. Mask phone, card and ID numbers before the text leaves your server", "People type personal details anyway, so the logs still hold them"],
          ["\"Where is my order?\"", "Your code looks up the order. The model sees the question and the status, and your code adds the name at the end", "An order number still points to a person"],
          ["Staff searching contracts or HR files", "A model on your own servers, or in a region your lawyer accepts. Search only what this employee may open", "Who can read the questions staff ask"],
          ["Health, finance or children's data", "Nothing leaves your network. Written consent where the law asks for it", "Lawyer first, code second"],
          ["A decision about a person: credit, hiring, a claim", "The model prepares the file. A person decides, and the record shows who", "Whether that person really decides, or only clicks"],
        ],
      },
      { type: "p", text: "I have worked both ways. At [Wakeb Data](/work/wakeb-bilingual-chatbot/) the models ran on GPU servers whose operation I was responsible for. [Al Majed Oud's assistant](/work/almajed-sales-assistant/) used Azure OpenAI models behind the company's own sign-in. Let the kind of data decide, not a taste for one or the other. If yours has to stay inside, [the GPU calculator](/guides/llm-gpu-calculator/) shows what that takes." },
      { type: "h2", id: "checklist", text: "The engineer's checklist" },
      {
        type: "list",
        ordered: true,
        items: [
          "**List every field** the assistant can see, and strike out those it doesn't need. Saudi law asks for the minimum, Egyptian law for processing that suits its stated purpose, and no step here is cheaper.",
          "**Mask before sending.** Replace names and numbers with labels, and keep the key on your side. In Saudi guidance, data masked this way is still personal data, so masking lowers the risk without taking you outside the law.",
          "**Write down the route:** each service the text passes through, its country, and how long it keeps a copy. Include the provider's own suppliers.",
          "**Get it in the contract:** no training on your text, a retention period, notice of a breach, and deletion at the end.",
          "**Treat the side copies as personal data.** Traces, evaluation cases, search indexes and backups all hold customers' words. They are the copies people forget.",
          "**Test deletion.** Pick one customer and remove them from everywhere on that list. Time it, because Egypt gives you six working days to answer a request.",
          "**Rehearse a breach.** Who notices, who calls, who writes to the authority? Seventy-two hours includes the weekend.",
          "**Keep a record of processing,** and add the assistant to it before launch.",
        ],
      },
      { type: "h2", id: "ask-your-lawyer", text: "Eight questions for your lawyer" },
      {
        type: "list",
        items: [
          "What is our legal basis for each use: answering, analysing, improving the assistant?",
          "Does our provider's region, and its support staff's access, count as a transfer?",
          "In Saudi Arabia, has the authority found our provider's country adequate? If not, which case in Article\u00a04 of the transfer regulation covers us?",
          "In Egypt, which licences or permits do we need, and does our supplier need its own?",
          "Is masked text still personal data in our case?",
          "Does our sector's regulator add anything?",
          "We serve customers in both countries. Do we need two sets of rules, or the stricter of each?",
          "What do we tell users on the first screen, and in which words?",
        ],
      },
      sources("en"),
    ],
    ar: [
      {
        type: "callout",
        title: "قبل أن تقرأ",
        text: "هذه صفحة مهندس لا محامٍ. تستند إلى الأنظمة واللوائح والأدلة الرسمية المذكورة أدناه كما كانت في 24 ديسمبر 2026، وتسأل عما تغيّره في التصميم. أما معناها في حالتك فيحدده محاميك. وللبنوك والصحة والاتصالات والجهات الحكومية قواعد خاصة في كثير من الأحيان، ولا تغطيها هذه الصفحة. وفي مصر لا يسري القانون\u00a0151 أصلًا على البيانات الشخصية لدى البنك المركزي والجهات الخاضعة لرقابته، ومنها البنوك، ويُستثنى من ذلك شركات تحويل الأموال وشركات الصرافة، فهي خاضعة له.",
      },
      { type: "h2", id: "side-by-side", text: "القانونان جنبًا إلى جنب" },
      {
        type: "table",
        caption: "الساري في 24 ديسمبر 2026، وأرقام المواد بين قوسين",
        head: ["", "السعودية", "مصر"],
        rows: [
          ["الوضع الحالي", "النظام نافذ منذ 14 سبتمبر 2023، ومعه اللائحة التنفيذية ولائحة النقل", "القانون\u00a0151 لسنة 2020. بدأ العمل بلائحته في 2 نوفمبر 2025، وانتهت سنة توفيق الأوضاع"],
          ["ما الذي يجيز المعالجة؟", "الموافقة، أو مصلحة متحققة لصاحب البيانات إذا تعذّر الاتصال به أو صعب، أو اتفاق هو طرف فيه، أو نظام آخر، أو مصلحة مشروعة بشرط خلوّها من البيانات الحساسة (النظام\u00a05 و6)", "الموافقة الصريحة، أو العقد، أو الالتزام القانوني، أو الحق المشروع (القانون\u00a06)، **ومعها** ترخيص أو تصريح من المركز (القانون\u00a04)"],
          ["إرسال البيانات إلى الخارج", "لأغراض محددة، إلى جهة ترى الجهة المختصة أن حمايتها مناسبة، وبالحد الأدنى من البيانات (النظام\u00a029، لائحة النقل\u00a03)، أو بضمانات في حالات محددة (لائحة النقل\u00a04)", "بترخيص أو تصريح، وموافقة الشخص، وإلى الدول المذكورة فيه وحدها، وبشرط ألا تقل الحماية هناك عنها في مصر (القانون\u00a014، اللائحة\u00a016)"],
          ["البيانات الحساسة", "الأصل العرقي، والمعتقدات، والبيانات الأمنية والجنائية، والسمات الحيوية، والبيانات الوراثية والصحية، ومجهولو الأبوين (النظام\u00a01)", "الصحة، والقياسات الحيوية، والبيانات الجينية، و**البيانات المالية**، والمعتقدات، والآراء السياسية، والحالة الأمنية، وكل بيانات الأطفال (القانون\u00a01). ويلزم لها ترخيص أو تصريح، وموافقة كتابية في الغالب (القانون\u00a012، اللائحة\u00a014)"],
          ["عند تسرّب البيانات", "إبلاغ الجهة المختصة خلال 72 ساعة إن كان قد يسبب ضررًا، وإبلاغ المتضررين دون تأخير (اللائحة\u00a024)", "إبلاغ المركز خلال 72 ساعة، ثم إبلاغ المتضررين خلال 3 أيام عمل (القانون\u00a07)"],
          ["حين يسأل شخص عن بياناته", "‏30 يومًا، يمكن تمديدها 30 أخرى (اللائحة\u00a03)", "‏6 أيام عمل (القانون\u00a032)"],
          ["مسؤول حماية البيانات", "في ثلاث حالات، منها أن يقوم النشاط الأساسي على بيانات حساسة (اللائحة\u00a032)", "كل شركة تتحكم في المعالجة أو تنفّذها (القانون\u00a08)"],
        ],
      },
      { type: "h2", id: "about-ai", text: "ماذا يقولان عن الذكاء الاصطناعي؟" },
      { type: "p", text: "القليل جدًا بالاسم. فلا يقول أي من النصين إن لك أن ترسل رسالة عميل إلى نموذج لغوي، ولا إنه ليس لك ذلك. وأقرب المواد إلى الموضوع:" },
      {
        type: "list",
        items: [
          "**السعودية، القرارات الآلية.** إذا بُني القرار على المعالجة الآلية وحدها وجب أن تكون الموافقة صريحة وأن يُبلَّغ الناس بذلك (اللائحة\u00a04 و11).",
          "**السعودية، تقييم الأثر.** اكتبه مسبقًا إذا عالجت بيانات حساسة، أو ربطت بيانات من مصادر مختلفة، وفي بعض الأعمال المتكررة على نطاق واسع، مثل استخدام تقنيات حديثة أو المراقبة المستمرة أو القرارات الآلية (اللائحة\u00a025).",
          "**مصر، تدريب الذكاء الاصطناعي والتقنيات الناشئة.** من يعالج بيانات شخصية لأي منهما يلتزم بالمبادئ المتعارف عليها بما لا يضر صاحبها (اللائحة\u00a04). ولا تذكر المادة توجيه سؤال إلى نموذج، فاسأل محاميك هل يدخل المساعد فيها.",
        ],
      },
      { type: "p", text: "ولدى سدايا كذلك دليلان للذكاء الاصطناعي التوليدي، أحدهما للعموم والآخر للجهات الحكومية. ويقصر الدليل الحكومي هذه الأدوات على البيانات المصنفة «عامة»، ويمنع الموظفين من إدخال أي بيانات مصنفة «مقيّدة» أو أعلى. فإن كنت تعمل مع جهة حكومية فابدأ به." },
      { type: "h2", id: "is-it-a-transfer", text: "هل يُعدّ استدعاء خدمة ذكاء اصطناعي نقلًا إلى الخارج؟" },
      { type: "p", text: "إن كان الخادم في دولة أخرى فسأصمم على أساس أن الجواب نعم. ففي مصر يشمل تعريف القانون إرسال البيانات وتخزينها ومعالجتها وإتاحتها عبر الحدود، ويذكر دليل التراخيص الصادر عن المركز الخوادم السحابية خارج مصر بالاسم. ويعرّف النظام السعودي النقل بأنه نقل البيانات من مكان إلى آخر لمعالجتها، وتشمل البنود القياسية الرسمية منح حق الوصول إليها من الخارج." },
      { type: "p", text: "ولذلك فعبارة «بياناتنا مخزنة في الرياض» نصف إجابة. اسأل المزوّد عن ثلاثة أمور: أين **يُعالَج** النص، وأين تُحفظ السجلات، ومن أي دولة يستطيع موظفو الدعم لديه قراءتها." },
      { type: "p", text: "وهنا نقطة تستحق وقت المحامي. تقبل لائحة النقل السعودية البنود القياسية ضمانةً، لكن في حالات محددة، لكل منها شروطها (لائحة النقل\u00a04). وأقربها إلى مساعد يخدم العملاء هي تقديم خدمة للشخص مباشرة، وتشترط أن تحمل الجهة المستقبِلة شهادة اعتماد وألا تكون البيانات حساسة. ويسبق ذلك تقييم لمخاطر النقل (لائحة النقل\u00a07). فقد لا يكفي توقيع البنود وحده." },
      { type: "h2", id: "draft", text: "ما الذي قد يتغير في السعودية؟" },
      { type: "p", text: "طُرح مشروع تعديل للائحة التنفيذية لاستطلاع الآراء من 6 أكتوبر إلى 5 نوفمبر 2026، وتلقى 256 تعليقًا، ولم تكن نتائجه قد نُشرت في 24 ديسمبر. **وهو مشروع، وليس نظامًا نافذًا.** ومن تعديلاته أربعة تهمنا هنا:" },
      {
        type: "list",
        items: [
          "تُخزَّن البيانات الشخصية داخل المملكة، ويبقى النقل ممكنًا بشروط النظام.",
          "يلزم من ينقل بيانات شخصية إلى الخارج، بنص اللائحة نفسها، أن يسجّل في السجل الوطني لجهات التحكم.",
          "يستلزم أي استخدام للتقنيات الناشئة تقييم أثر.",
          "يُبلَّغ عن التسرّب خلال 72 ساعة سواء احتمل الضرر أم لا.",
        ],
      },
      { type: "p", text: "ويبدأ العمل به بعد 60 يومًا من نشره. وهي مهلة قصيرة لنقل قاعدة بيانات، فاختر اليوم تصميمًا يمكن أن ينتقل فيه التخزين دون إعادة بناء المساعد." },
      { type: "h2", id: "designs", text: "خمس حالات، من الأقل بيانات إلى الأكثر" },
      {
        type: "table",
        caption: "من أين أبدأ التصميم في كل حالة، قبل أن يجيب المحامي",
        head: ["الحالة", "التصميم", "ما يبقى مفتوحًا"],
        rows: [
          ["أسئلة عامة: المواعيد والمنتجات والسياسات", "نموذج مستضاف، مع إخفاء أرقام الهواتف والبطاقات والهويات قبل أن يغادر النص خادمك", "سيكتب الناس بياناتهم على أي حال، فتبقى في السجلات"],
          ["«أين طلبي؟»", "تبحث الشيفرة عن الطلب، ويرى النموذج السؤال والحالة فقط، ثم تضيف الشيفرة الاسم في النهاية", "رقم الطلب ما زال يدل على شخص"],
          ["بحث الموظفين في العقود أو ملفات الموارد البشرية", "نموذج على خوادمك، أو في منطقة يقبلها محاميك، ولا يبحث إلا في ما يحق لهذا الموظف فتحه", "من يستطيع قراءة أسئلة الموظفين؟"],
          ["بيانات صحية أو مالية أو بيانات أطفال", "لا شيء يغادر شبكتك، مع موافقة مكتوبة حيث يشترطها القانون", "المحامي أولًا، ثم الشيفرة"],
          ["قرار بشأن شخص: ائتمان أو توظيف أو مطالبة", "يجهّز النموذج الملف، ويقرر إنسان، ويبيّن السجل من هو", "هل يقرر فعلًا أم يضغط الزر فقط؟"],
        ],
      },
      { type: "p", text: "وقد عملتُ بالطريقتين. ففي [Wakeb Data](/work/wakeb-bilingual-chatbot/) كانت النماذج على خوادم GPU كنتُ مسؤولًا عن تشغيلها، واستخدم [مساعد الماجد للعود](/work/almajed-sales-assistant/) نماذج Azure OpenAI خلف الدخول بحساب الشركة. فدع نوع البيانات يحدد الطريقة، لا تفضيلك لإحداهما. وإن كان لا بد أن تبقى بياناتك في الداخل ففي [حاسبة ذاكرة GPU](/guides/llm-gpu-calculator/) ما يتطلبه ذلك." },
      { type: "h2", id: "checklist", text: "قائمة المهندس" },
      {
        type: "list",
        ordered: true,
        items: [
          "**اكتب كل حقل** يستطيع المساعد رؤيته، واشطب ما لا يحتاج إليه. فالنظام السعودي يطلب الحد الأدنى، والقانون المصري يطلب معالجة تلائم الغرض المعلن، ولا خطوة هنا أرخص من هذه.",
          "**أخفِ البيانات قبل إرسالها.** استبدل بالأسماء والأرقام رموزًا، واحتفظ بالمفتاح لديك. وبحسب دليل سدايا تبقى البيانات المرمّزة بيانات شخصية، فالترميز يقلل الخطر ولا يخرجك من نطاق النظام.",
          "**ارسم مسار النص:** كل خدمة يمر بها، ودولتها، ومدة احتفاظها بنسخة منه، ومن ذلك مورّدو المزوّد نفسه.",
          "**ثبّت ذلك في العقد:** لا تدريب على نصوصك، ومدة احتفاظ محددة، وإبلاغ عند التسرّب، وحذف عند الانتهاء.",
          "**عامِل النسخ الجانبية كبيانات شخصية.** سجلات التتبع وحالات الاختبار وفهارس البحث والنسخ الاحتياطية تحمل كلها كلام العملاء، وهي النسخ التي تُنسى.",
          "**جرّب الحذف.** اختر عميلًا واحدًا واحذفه من كل مكان في تلك القائمة، وقِس الوقت، فالقانون المصري يمنحك ستة أيام عمل للرد على الطلب.",
          "**تدرّب على حالة تسرّب.** من يلاحظ، ومن يتصل، ومن يكتب إلى الجهة المختصة؟ والساعات الـ72 تشمل عطلة نهاية الأسبوع.",
          "**احتفظ بسجل لأنشطة المعالجة،** وأضف إليه المساعد قبل إطلاقه.",
        ],
      },
      { type: "h2", id: "ask-your-lawyer", text: "ثمانية أسئلة لمحاميك" },
      {
        type: "list",
        items: [
          "ما الأساس النظامي لكل استخدام: الإجابة، والتحليل، وتحسين المساعد؟",
          "هل تُعدّ منطقة المزوّد، ووصول موظفي الدعم لديه، نقلًا إلى الخارج؟",
          "في السعودية: هل رأت الجهة المختصة أن حماية دولة المزوّد مناسبة؟ وإن لم ترَ ذلك، فأي حالة من المادة\u00a04 في لائحة النقل تنطبق علينا؟",
          "في مصر: ما التراخيص أو التصاريح التي نحتاج إليها، وهل يحتاج المورّد إلى ترخيص خاص به؟",
          "هل يبقى النص بعد إخفاء الأسماء بيانات شخصية في حالتنا؟",
          "هل تضيف الجهة المنظمة لقطاعنا شيئًا؟",
          "لدينا عملاء في البلدين. هل نضع مجموعتي قواعد أم نأخذ بالأشد في كل بند؟",
          "ماذا نقول للمستخدم في الشاشة الأولى، وبأي عبارة؟",
        ],
      },
      sources("ar"),
    ],
  },
  faqs: [
    {
      id: "egypt-licence",
      q: l("What does the Egyptian licence cost, and how long does it take?", "كم تكلفة الترخيص المصري، وكم يستغرق؟"),
      a: l(
        "Yearly fees follow the number of people's records you hold. Up to 100,000 the licence is free, but still required. A million costs 1,000 Egyptian pounds, two million 50,000, above five million 666,666. A company that only controls the data, or only processes it, pays half. Permits have their own table, and sending data abroad adds half. The Centre has 90 working days to decide on a complete transfer file, and silence means refusal, so apply before you build.",
        "تحدد اللائحة رسومًا سنوية بحسب عدد سجلات الأشخاص لديك. فحتى 100 ألف سجل يكون الترخيص بلا رسوم، لكنه يبقى مطلوبًا. والمليون 1,000 جنيه في السنة، والمليونان 50 ألفًا، وما فوق خمسة ملايين 666,666 جنيهًا. ومن يتحكم في البيانات فقط أو يعالجها فقط يدفع النصف، وللتصاريح جدول خاص بها. ويضيف ترخيص النقل إلى الخارج نصف الرسم. وللمركز حتى 90 يوم عمل للبت فيه بعد اكتمال الملف، ويُعدّ عدم الرد رفضًا، فقدّم الطلب قبل أن تبدأ البناء.",
      ),
    },
    {
      id: "anonymous-data",
      q: l("If we remove the names, does the law stop applying?", "إذا حذفنا الأسماء، فهل يبقى القانون منطبقًا؟"),
      a: l(
        "Only if nobody can work out who it was. In Saudi Arabia anonymised data is no longer personal, but finding the person again must be impossible. Egypt's law has no such article. It covers anyone who can be identified by linking data, and what you keep after its purpose ends must no longer identify them (Law\u00a04). \"The customer from Aswan who ordered on the third\" has no name in it, and may still point to one person.",
        "لا يسقط إلا إذا تعذّر على أي أحد معرفة صاحبها. فاللائحة السعودية تنص على أن البيانات التي أُخفيت هويتها لا تُعدّ شخصية، وتضع شرطًا صعبًا: أن تستحيل معرفة الشخص من جديد. وليس في القانون المصري مادة مماثلة، ويشمل تعريفه كل من يمكن تحديده بربط البيانات، ويشترط في ما تحتفظ به بعد انتهاء الغرض ألا يدل على صاحبه (القانون\u00a04). فعبارة «عميل أسوان الذي طلب يوم الثالث» بلا اسم، وقد تدل على شخص واحد.",
      ),
    },
    {
      id: "own-servers",
      q: l("Does running the model on our own servers solve it?", "هل يحل تشغيل النموذج على خوادمنا المسألة؟"),
      a: l(
        "It removes one question, the transfer abroad, provided the logs, backups and remote support stay inside too. The rest remains: a legal basis, a licence in Egypt, sensitive data, answering people's requests and reporting a breach. It also adds work of its own, because you now look after the machine that holds everything. Choose it for the data, not to skip the paperwork.",
        "يزيل سؤالًا واحدًا هو النقل إلى الخارج، بشرط أن تبقى السجلات والنسخ الاحتياطية والدعم عن بُعد في الداخل أيضًا. ويبقى ما عداه: الأساس النظامي، والترخيص في مصر، والبيانات الحساسة، والرد على طلبات الأشخاص، والإبلاغ عن التسرّب. كما يضيف عملًا جديدًا، فأنت الآن مسؤول عن الجهاز الذي يحوي كل شيء. اختره من أجل البيانات، لا هربًا من الإجراءات.",
      ),
    },
    {
      id: "employees-chatgpt",
      q: l("Our staff already paste customer data into public chatbots. What now?", "موظفونا يلصقون بيانات العملاء في أدوات عامة. ماذا نفعل؟"),
      a: l(
        "Assume it happens, and give them something better before you forbid it. Set up an approved tool under a company account with a contract behind it, write one page on what may be pasted with real examples, and mask numbers automatically where you can. Then tell your data protection officer about the past use: whether it has to be reported is a legal question, and it has a deadline.",
        "افترض أن ذلك يحدث، ووفّر لهم بديلًا أفضل قبل أن تمنعه. جهّز أداة معتمدة بحساب للشركة يستند إلى عقد، واكتب صفحة واحدة بأمثلة حقيقية لما يجوز لصقه، وأخفِ الأرقام آليًا حيث أمكن. ثم أبلغ مسؤول حماية البيانات بما حدث سابقًا، فوجوب الإبلاغ عنه سؤال قانوني وله مهلة محددة.",
      ),
    },
  ],
};
