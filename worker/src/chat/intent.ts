/**
 * Cheap, deterministic reading of the visitor's latest message and of the model's UI requests. The model decides
 * what to say; these rules decide what the Worker lets through, because the smaller fallback models over-use the
 * contact card and suggest follow-ups the knowledge base can't answer (audit AST-10).
 */

const JD_WORDS =
  /\b(requirements?|responsibilities|qualifications|nice[- ]to[- ]have|what you(?:'|’)ll do|about the role|job description|we are looking for|you will|must have|years of experience)\b|المتطلبات|المسؤوليات|المؤهلات|الوصف الوظيفي|سنوات من الخبرة|نبحث عن/i;

/** True when the message is (or contains) a pasted job description. */
export function isJobDescription(text: string): boolean {
  const lines = text.split("\n").filter((l) => l.trim()).length;
  return text.length > 500 || (JD_WORDS.test(text) && (lines >= 3 || text.length > 200));
}

const FIT =
  /\b(?:is|would|could)\s+(?:he|hatem|mohamed)\b[^?\n]{0,60}\b(?:fit|suitable|good match|right for|qualified)\b|\bfit for\b[^?\n]{0,40}\b(?:role|job|position)\b|\b(?:strengths|gaps)\b[^?\n]{0,40}\b(?:role|job|position)\b|\b(?:would|could|does|do|will)\s+(?:he|hatem|mohamed)\s+suit\b|\bsuit(?:s|ed)?\s+(?:an?|the|our|this|that)\b[^?\n]{0,40}\b(?:role|job|position|opening)\b|\bmatch(?:es)?\s+(?:our|the|this)\b[^?\n]{0,40}\b(?:role|job|position|opening|requirements?|team)\b|\bgood hire\b|\bright (?:person|candidate|fit)\b|يناسب|مناسب(?:ًا)? ل|هل (?:هو|حاتم) مناسب|ملاءمت|ملائم|مؤهل ل|يصلح(?!\s+(?:لنا\s+|لي\s+)?(?:ال)?(?:شات|بوت|مساعد|وكيل|نظام|بحث|موقع|خطأ|أخطاء))/i;

/** True when the visitor asks how well he fits a role (with or without a pasted job description). */
export function asksAboutFit(text: string): boolean {
  return isJobDescription(text) || FIT.test(text);
}

/**
 * Reach, hire or availability. Fit questions are {@link asksAboutFit}'s ("fit" alone also matched "Did the model fit
 * on one GPU?", audit R6-13); Arabic availability needs a person ("متاحة" also matched "Is Noura available now?").
 */
const CONTACT_EN =
  /\b(contact|reach|get in touch|touch base|hire|hiring|recruit\w*|e-?mail|mail him|phone|whats\s?app|call him|linkedin|github|cv|r[ée]sum[ée]|interview|job offer|an offer|(?:is|are|when is|when's)\s+(?:he|hatem|mohamed)\s+(?:\w+\s+)?available|his availability|availability for|notice period|start date|relocat\w*|move to|visa|salary|compensation|(?:his|hourly|daily|day) rates?|freelanc\w*|contract|work with (?:him|hatem)|talk to (?:him|hatem)|speak (?:to|with) (?:him|hatem)|meet (?:him|hatem)|message him|dm|book|schedule|calendly|telegram)\b/i;
const CONTACT_AR =
  /تواصل|أتواصل|اتواصل|التواصل|للتواصل|أكلم|اكلم|أكلّم|كلمه|رقم(?:ه| الهاتف| الواتساب| واتساب| جواله| جوال| تليفونه| موبايله)|واتس|بريد|إيميل|ايميل|توظيف|أوظف|اوظف|نوظف|مقابلة|السيرة الذاتية|(?<!م)سيرته|الراتب|راتب|الانتقال|ينتقل|متاح(?:ًا)? للعمل|متاح(?:ًا)? للتوظيف|هل (?:هو|حاتم) متاح|التعاقد|العمل الحر|عرض عمل|أتصل|اتصل|لينكد/;

/* ------------------------------------------------------------------ project requests (buyers) */

/** What a client asks for, in their words. Engineers' words (pipeline, retrieval, framework) are left out on purpose. */
const THING_EN = String.raw`(?:chat\s?bots?|bots?|(?:ai|virtual|digital|voice|smart)\s+(?:assistants?|agents?|system|solution|tool|product)|assistants?|agents?|web\s?sites?|web\s?apps?|landing page|(?:mobile\s+)?apps?|(?:online\s+)?(?:shop|store)|dashboards?|automation|portal|product|solution|system|software)`;
/** A person to employ, not a thing to build: "We need an AI agent engineer" is a role, "a bot for our managers" isn't. */
const PERSON_EN =
  /\b(?:need|want|like|require|looking for|look for)\s+(?:(?!\b(?:for|to|that|which|who|so)\b)[^?.!\n]){0,60}\b(?:engineer|developer|scientist|architect|lead|leader|manager|candidate|employee|intern|role|position|vacancy)s?\b/i;
const WANTS_EN = new RegExp(
  // "I need / we want / we're looking for / our clinic needs … a chatbot"; not "I want to know about the assistant".
  String.raw`\b(?:(?:i|we)(?:\s+(?:also|really|just|would|will|do|might|may|are|am)|['’](?:d|m|re|ll))*\s+(?:need|want|like|require|looking for|look for|thinking (?:of|about)|planning)|(?:our|my)\s+(?:\w+\s+){1,3}(?:needs?|wants?))\b(?!\s+to\s+(?:know|learn|see|understand|hear|read|ask|check|review|compare|find out|discuss his))[^?\n]{0,80}\b${THING_EN}\b`,
  "i",
);
const BUILD_EN = new RegExp(
  // "Can he build a WhatsApp bot…", "Could you make us an app", "someone to build a chatbot"; never "Did he build a chatbot?".
  String.raw`\b(?:(?:can|could|would|will|does|do)\s+(?:he|hatem|mohamed(?:\s+hatem)?|you)|(?:someone|somebody|a (?:person|freelancer))\s+(?:to|who can))\s+(?:\w+\s+){0,2}?(?:build|make|create|develop|design|deliver|set up|add|do|offer)\b[^?\n]{0,50}\b${THING_EN}\b`,
  "i",
);
/** The same with an engineer's object: "Can he build RAG systems?" asks what he can do, not for one. */
const SKILL_EN = /\b(?:rag|retrieval|ml|etl|recommend\w*|distributed|scalable|production(?:-grade)?|multi-agent|real-time|backend|inference)\s+(?:\w+\s+)?(?:systems?|agents?|apps?|products?|software|solutions?)\b/i;
const FOR_US_EN = /\b(?:us|our|my|me|we|i)\b/i;
const COST_EN = new RegExp(
  // "How much does / would a chatbot cost?", "What's the price of a website?", "a quote for an app"; not "how much did it cost".
  String.raw`\bhow much\b(?!\s+did)[^?\n]{0,60}\b(?:cost|costs|charge|charges|pay|price|budget|for)\b|\b(?:cost|price|quote|quotation|estimate|budget)s?\s+(?:of|for|to (?:build|make|create|develop))\s+(?:(?:an?|the|our|my|building|making|having)\s+)?(?:\w+\s+){0,3}(?:${THING_EN}|project)\b|\bwhat (?:does|would|will|do)\b[^?\n]{0,60}\bcost\b`,
  "i",
);
const THING_OR_WORK_EN = new RegExp(String.raw`\b(?:${THING_EN}|project|build|built|building|work|it|one|this)\b`, "i");
const PROJECT_EN = new RegExp(
  [
    String.raw`\b(?:what|which)\s+(?:\w+\s+)?services?\s+(?:does|do|can|would)\s+(?:he|hatem|mohamed|you)\b`,
    String.raw`\b(?:his|hatem['’]s|your)\s+services\b`,
    String.raw`\bservices\s+(?:he|hatem|you)\s+(?:offers?|provides?)\b`,
    String.raw`\bwhat\s+(?:can|could|would)\s+(?:he|hatem|you)\s+(?:build|make|do|create|deliver)\s+for\s+(?:us|me|my|our)\b`,
    // Starting, discussing or having a project of the visitor's own.
    String.raw`\b(?:i|we)\b[^?\n]{0,30}\b(?:start|begin|discuss|kick off|scope|have|got)\b[^?\n]{0,30}\bprojects?\b`,
    String.raw`\bprojects?\s+(?:with|for)\s+(?:him|hatem|us|me|my|our)\b`,
    String.raw`\b(?:hire|engage|contract|commission|book|available|open|availability)\b[^?\n]{0,30}\b(?:for|to)\s+(?:an?\s+|our\s+|my\s+|new\s+|client\s+)*(?:\w+\s+)?projects?\b`,
    String.raw`\b(?:take|takes|accept|accepts|taking|do|does|open to|available for)\b[^?\n]{0,20}\b(?:freelance|consulting|contract)\b[^?\n]{0,12}\b(?:work|projects?|jobs?|gigs?|clients?)\b`,
  ].join("|"),
  "i",
);

/** Arabic: tested on text without tashkeel and with one spelling of alef. */
const THING_AR = "(?:شات\\s?بوت|شاتبوت|تشات\\s?بوت|بوت|روبوت|مساعد|وكيل|وكلاء|موقع|متجر|تطبيق|نظام|منصه|منصة|منتج|برنامج|لوحة|لوحه|اتمتة|اتمته|ذكاء اصطناعي)";
const PERSON_AR = /(?:^|\s)(?:مهندس|مهندسة|مطور|مطورة|موظف|موظفة|مرشح|قائد|مدير)(?:\s|$)|وظيفة|وظيفه/;
const WANTS_AR = new RegExp(
  `(?:^|[\\s،.!؟])(?:و?(?:احتاج|نحتاج|اريد|نريد|ابغى|نبغى|ابغي|نبغي|ابي|نبي|عايز|عايزين|عاوز|عاوزين|محتاج|محتاجين|نبحث عن|ابحث عن|اود|نود|ارغب|نرغب|نفكر في|افكر في))(?!\\s+(?:ان\\s+)?(?:اعرف|نعرف|معرفة|معرفه|افهم|نفهم|فهم|اسال|نسال|ارى|نرى|اقرا|رؤية|الاطلاع))[^؟?\\n]{0,60}${THING_AR}`,
);
const BUILD_AR = new RegExp(
  `(?:يمكنه|يمكن لحاتم|يستطيع|يقدر|بامكانه|بيقدر|ممكن)(?:\\s+حاتم)?(?:\\s+(?:ان|انه))?\\s+(?:بناء|يبني|انشاء|ينشئ|عمل|يعمل|تطوير|يطور|تصميم|يصمم|تنفيذ|ينفذ|تسليم|يسلم|اضافة|يضيف|ربط|يربط|يسوي|صنع|يصنع)[^؟?\\n]{0,40}${THING_AR}`,
);
const COST_AR = new RegExp(`(?:تكلفة|تكلفه|سعر|اسعار|يكلف|تكلف|بكم|عرض سعر)[^؟?\\n]{0,40}(?:${THING_AR}|مشروع|بناء)|(?:كم|ماذا)\\s+(?:س)?(?:يكلف|تكلف)`);
const PROJECT_AR =
  /(?:^|\s)(?:ما|ماذا|ايش|وش)\s+(?:هي\s+)?خدمات(?:ه|\s+حاتم)|خدمات(?:ه|\s+حاتم)\s*[؟?]|(?:يقدم|يقدمها|تقدم|تقدمون)[^؟?\n]{0,15}خدمات|الخدمات\s+التي\s+يقدم|(?:^|\s)و?(?:كيف\s+)?(?:نبدا|ابدا|نبدء)\s[^؟?\n]{0,20}مشروع|(?:لدي|لدينا|عندي|عندنا)\s+(?:فكرة\s+)?مشروع|مشروع(?:ا|نا|ي)?\s+(?:مع حاتم|معه|لشركت\S*|لنا)|(?:التعاقد|نتعاقد|اتعاقد)\s+مع|(?:متاح|متفرغ)[^؟?\n]{0,15}(?:لمشروع|لمشاريع|للمشاريع)|(?:يبني|يعمل|يسوي)\s+(?:لنا|لي|لشركتي|لشركتنا)/;

/**
 * The services beside building a product: testing and repair, advice, training, search, predictions, data. Either the
 * service by name ("Does he do AI consulting?"), or something of the visitor's own with a question whether he can help
 * ("Our chatbot gives wrong answers. Can he fix it?"). "Has he taught?" and "How does he test?" ask about his work.
 */
const SERVICE_EN = String.raw`(?:consult\w*|advi[cs]e|advisory|audits?|workshops?|training|courses?|penetration test\w*|pen\s?test\w*|automations?)`;
const CAN_HE_EN = String.raw`(?:can|could|would|will|does|do)\s+(?:he|hatem|mohamed(?:\s+hatem)?|you)\b`;
const OFFER_EN = new RegExp(
  [
    String.raw`\b${CAN_HE_EN}\s+(?:also\s+)?(?:do|offer|provide|give|run|sell)\b[^?\n]{0,40}\b${SERVICE_EN}\b`,
    String.raw`\bhow much\b[^?\n]{0,40}\b(?:consult\w*|audits?|workshops?|training|courses?)\b`,
    String.raw`\bwho\s+(?:will\s+|would\s+)?owns?\s+the\s+(?:code|accounts?|product)\b[^?\n]{0,40}\b(?:we|us|our|builds?|project|end)\b`,
    String.raw`\bwhat\s+(?:do|will|would)\s+(?:we|i)\s+(?:get|receive)\b[^?\n]{0,40}\b(?:end|handover|project|him|hatem)\b`,
  ].join("|"),
  "i",
);
const OURS_EN = /\b(?:our|my)\s+(?!(?:role|job|position|opening|vacancy|office)\b)[\w'’-]+|\b(?:we|i)\s+(?:have|got|host|run|use|get|receive|own|keep)\b/i;
const HELP_US_EN = new RegExp(
  String.raw`\b${CAN_HE_EN}\s+(?:\w+\s+){0,2}?(?:help|fix|repair|review|audit|test|check|improve|train|teach|advise|sort|clean|connect|automate|tell us (?:which|what|whether|if))\b|\bis (?:that|this) something (?:he|hatem|you)\b`,
  "i",
);
/** "Can he build a model that tells us who may leave?": a thing engineers name too, so it counts only with "us". */
const FOR_US_THING_EN = new RegExp(String.raw`\b${CAN_HE_EN}\s+(?:build|make|create|develop|set up)\b[^?\n]{0,30}\b(?:models?|search|pipelines?|workflows?)\b[^?\n]{0,60}\b(?:us|our|my|we)\b`, "i");

const OFFER_AR =
  /(?:يقدم|تقدم|يقدمون|يعطي|ينفذ)\s+(?:حاتم\s+)?[^؟?\n]{0,20}(?:استشار|تدريب|دور(?:ة|ات)|ورش|تدقيق)|(?:كم|سعر|تكلفة|بكم)[^؟?\n]{0,25}(?:تدريب|الدورة|دورة|ورشة|استشار)|من\s+(?:س)?يملك\s+(?:الشيفرة|الكود|المنتج|الحسابات)|ماذا\s+(?:س)?(?:نستلم|استلم|نتسلم)|(?:يصلح|يدرب|يراجع|يختبر|يحسن)\s+(?:لنا|لي)(?:\s|$)/;
const OURS_AR =
  /(?:^|[\s،.؟!])(?:و|ف|ل|ب)?(?:لدينا|عندنا|لدي|عندي|تصلنا|تصلني|يصلنا|شركتنا|شركتي|موظفونا|موظفينا|بياناتنا|عملاؤنا|عملائنا|متجرنا|متجري|موقعنا|موقعي|خوادمنا|رسائلنا|مستنداتنا|فريقنا)(?=$|[\s،.؟!])/;
const HELP_US_AR =
  /(?:يستطيع|يقدر|يمكنه|يمكن|ممكن|بامكانه|بامكان)\s+(?:ل?حاتم\s+)?(?:ان\s+)?(?:يساعد|يصلح|يدرب|يراجع|يختبر|يحسن|اصلاح|(?:ال)?مساعد[ةت]|تدريب|مراجعة|اختبار|تحسين)|(?:لدى|عند)\s+حاتم\s+حل/;
/** The same words from someone filling a role or asking about his own work: not a project. */
const ABOUT_HIM = /\binterview\b|\bhis\s+\w+|\bas\s+(?:an?|our|the)\b[^?.\n]{0,30}\b(?:lead|engineer|developer|scientist|manager|architect)\b|مقابلة|خبرته|اعماله|مشاريعه/i;

/** One of the services that aren't "build us a thing" (content/services.ts), asked for by a possible client. */
function asksForService(text: string, ar: string): boolean {
  if (OFFER_EN.test(text) || OFFER_AR.test(ar)) return true;
  if (ABOUT_HIM.test(ar)) return false;
  if (!PERSON_EN.test(text) && ((OURS_EN.test(text) && HELP_US_EN.test(text)) || FOR_US_THING_EN.test(text))) return true;
  return !PERSON_AR.test(ar) && OURS_AR.test(ar) && HELP_US_AR.test(ar);
}

const plainArabic = (s: string) => s.replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا");

/**
 * The visitor wants something built, or asks what he offers, what it costs or how a project starts: a possible client.
 * Opens the contact card and adds {@link PROJECT_RULES} (prompt.ts). A role to fill is {@link asksAboutFit}'s, and "Did
 * he build a chatbot?" or "Can he build RAG systems?" stay ordinary questions about his work.
 */
export function asksAboutProject(text: string): boolean {
  if (asksAboutFit(text)) return false;
  if (PROJECT_EN.test(text)) return true;
  if (!PERSON_EN.test(text)) {
    if (WANTS_EN.test(text)) return true;
    if (BUILD_EN.test(text) && (!SKILL_EN.test(text) || FOR_US_EN.test(text))) return true;
  }
  if (COST_EN.test(text) && THING_OR_WORK_EN.test(text)) return true;
  const ar = plainArabic(text);
  if (asksForService(text, ar)) return true;
  if (PROJECT_AR.test(ar) || COST_AR.test(ar)) return true;
  return !PERSON_AR.test(ar) && (WANTS_AR.test(ar) || BUILD_AR.test(ar));
}

const QUESTION_MARK = /[?؟]/;
/** A short thank-you or goodbye. */
const CLOSING = /^\W*(?:no,?\s+)?(?:thanks?|thank you|thx|ok(?:ay)?|great|perfect|bye)\b|^\s*(?:لا[،,]?\s+)?(?:شكر|مشكور|تمام|حسن|مع السلامة)/i;

/**
 * The visitor answers the assistant's own question about their project ("Patients, in Arabic. The answers are in a
 * PDF."): still the same request, so the project rules, the contact card and the summary go on. Looks at the last
 * three visitor messages; a new question or a thank-you is read on its own.
 */
export function continuesProject(messages: readonly { role: string; content: string }[]): boolean {
  const latest = messages.at(-1)?.content ?? "";
  const before = messages.at(-2);
  if (before?.role !== "assistant" || !QUESTION_MARK.test(before.content)) return false;
  if (QUESTION_MARK.test(latest) || (latest.length < 40 && CLOSING.test(latest)) || asksAboutFit(latest)) return false;
  return messages.filter((m) => m.role === "user").slice(-4, -1).some((m) => asksAboutProject(m.content));
}

/** True when the visitor wants to reach or hire him, has a project, or is assessing him for a role (the card helps then). */
export function wantsContact(text: string): boolean {
  return CONTACT_EN.test(text) || CONTACT_AR.test(text) || asksAboutFit(text) || asksAboutProject(text);
}

const UNANSWERABLE =
  /start date|when can he start|salary|compensation|\brates?\b|\bpay\b|\bvisa\b|work permit|how many (?:engineers|reports)|direct reports|thesis|\bgpa\b|\bgrades?\b|\bage\b|how old|married|religio|nationality|listed (?:only|without)|without (?:a |any )?projects?|knowledge (?:base|file)|reasons? for leaving|why did he leave|references|stand for|percentage|how many users|daily users|\btraffic\b|\buptime\b|who (?:is|was) the client|client'?s name|name of the client|which (?:ministry|government|agency|authority|entity|sector)|still active|current status|initials?|first letter|same (?:client|organi[sz]ation|entity)|\bnoura\b[^?]{0,30}\b(?:live|launch\w*|production|available|users?|try)\b|\bwhen (?:will|does|did)\b[^?]{0,40}\b(?:launch|go live|release)\w*|التقنيات المستخدمة في (?:المشروع|المساعد)|ما النموذج|ما النماذج|متى (?:ستطلق|سيطلق|تطلق|يطلق)|من هو العميل|ما (?:هي )?الجهة|موعد البدء|متى يمكنه البدء|الراتب|راتب|التأشيرة|تأشيرة|أطروحة|المعدل|عمره|متزوج|ديانته|جنسيته|بدون مشروع|قاعدة المعرفة|ماذا يعني اختصار|إلى ماذا يرمز|نسبة|عدد المستخدمين|اسم العميل|اسم الجهة|من هي الجهة/i;
/**
 * Topics the knowledge base says are not public (audit R7-07): the government client, where to try Noura, UAT
 * results, the team's roles or how he runs it, the STA tools' names (their count is public) and evaluation tools.
 */
const NOT_PUBLIC =
  /\bgovernment client\b|\bwhere can i (?:try|use|test|see)\b|\b(?:uat|acceptance)\b[^?]{0,30}\b(?:results?|measure\w*|scores?|metrics?|pass\w*)\b|\b(?:results?|scores?|metrics?)\b[^?]{0,30}\b(?:uat|acceptance)\b|\bteam\b[^?]{0,30}\b(?:roles?|members?|manag\w*|run|runs|do|does|structure\w*|hir\w*)\b|\b(?:manag\w*|run|runs|structure\w*)\b[^?]{0,20}\bteam\b|\b(?:which|what)\s+tools?\b[^?]{0,30}\b(?:noura|sta|staff assistant|the agent)\b|\b(?:noura|sta|staff assistant)\b[^?]{0,30}\b(?:which|what)\s+tools?\b|\b(?:names? of|named) (?:the |its |his )?tools\b|\btool names?\b|\b(?:which|what)\s+(?:llm\s+)?evaluation\s+tools?\b|الأدوات المستخدمة|أسماء الأدوات|أدوات (?:نورة|المساعد|الوكيل)|أعضاء الفريق|أدوار (?:أعضاء )?الفريق|يدير فريق|إدارة الفريق|الجهة الحكومية|نتائج (?:اختبار|UAT)|أين يمكنني (?:تجربة|استخدام)/i;

/** What a system runs on: not public for the STA project or the government assistant. */
const RUNS_ON =
  /\b(?:which|what)\s+(?:llms?|models?|providers?|cloud|vector (?:db|database|store)|infrastructure|architecture|hosting|gpus?)\b|\b(?:hosted|deployed|runs?) on\b|ما (?:هي )?(?:النماذج|البنية)/i;
/** Its stack or tools: public for STA (the case-study page lists it), not for the government assistant. */
const STACK = /\b(?:which|what)\s+(?:stack|tech(?:nolog\w+)?|tools?|frameworks?)\b|ما (?:هي )?التقنيات/i;
const STA_SYSTEM = /\bnoura\b|\bsta\b|tourism|staff assistant|نورة|السياحة/i;
const GOV_SYSTEM = /\bgovernment\b|حكومي/i;
/** "the assistant" / "the project" with no name usually means one of those two (seen after STA and GADD answers). */
const VAGUE_SYSTEM = /\b(?:the|that|this) (?:assistant|project)\b|المساعد|المشروع/i;
const NAMED_SYSTEM = /arabs\s?stock|wakeb|\baip\b|empoweromics|tabaqat|logic controls|chatbot|evaluator|harness|rag-answering/i;

/**
 * Follow-up chips must lead to an answer: no topic the knowledge base says is not stated (start date, salary,
 * visa, reports, thesis, metrics, private details), nothing about the knowledge base itself, nothing about who the
 * unnamed client is, and nothing about what the STA project or the government assistant run on (audit R6-14).
 */
export function answerableFollowup(question: string): boolean {
  if (UNANSWERABLE.test(question) || NOT_PUBLIC.test(question)) return false;
  const vague = VAGUE_SYSTEM.test(question) && !NAMED_SYSTEM.test(question);
  if (RUNS_ON.test(question) && (STA_SYSTEM.test(question) || GOV_SYSTEM.test(question) || vague)) return false;
  if (STACK.test(question) && (GOV_SYSTEM.test(question) || (vague && !STA_SYSTEM.test(question)))) return false;
  return true;
}

/**
 * GADD (a client of the Wakeb role as a whole) and the bilingual assistant for the unnamed Saudi government client
 * never meet in one answer, list or chip (audit R6-01, R6-02): a chip about one is dropped under an answer that
 * mentions the other.
 */
export const MENTIONS_GADD =
  /\bGADD\b|Ministry of Defen[cs]e|Defen[cs]e Ministry|\bMoD\b|General Authority for Defen[cs]e Development|وزارة الدفاع|الهيئة العامة للتطوير الدفاعي|التطوير الدفاعي/i;
/**
 * The government assistant or its client, in the wordings the models use for it (audit R7-05): "a Saudi government
 * client", "the bilingual (Arabic/English) enterprise assistant" (the fixed reply's own words), "the confidential
 * client", «جهة حكومية», «المساعد المؤسسي».
 */
export const MENTIONS_GOV_ASSISTANT =
  /\bgovernment (?:client|assistant|entity|body|project|chatbot)s?\b|\bbilingual (?:\([^)]{0,24}\) )?(?:enterprise |government )?assistant\b|\benterprise assistant\b|\b(?:unnamed|confidential|undisclosed) (?:client|customer|organi[sz]ation|entity)\b|جهة (?:ال)?حكومي|الجهة الحكومية|المساعد المؤسسي|مساعد(?:ًا)? مؤسسي|المساعد الحكومي|المساعد ثنائي اللغة|مساعد(?:ًا)? ثنائي اللغة/i;
/** Looser paraphrases ("a public-sector organisation", "a second Saudi public body", "a government agency"). */
const GOV_PARAPHRASE =
  /\bgovernment (?:agenc(?:y|ies)|organi[sz]ations?|departments?|sector|ministr(?:y|ies))\b|\bpublic[- ]sector (?:client|organi[sz]ation|body|entity|agency)\b|\b(?:second|another|other|separate)\s+(?:Saudi\s+)?(?:public|government)\s+(?:body|agency|entity|organi[sz]ation|client)\b|جهة عامة|جهة حكومية أخرى/i;
/** Public organisations a paraphrase may describe (the Saudi Tourism Authority is a government body too). */
const NAMED_PUBLIC_ORG = /tourism|\bsta\b|noura|GADD|defen[cs]e|military|universit|college|السياحة|نورة|الدفاع|جامعة|الكلية/i;

/** True when the text mentions the government assistant or its client, in any of the wordings above. */
export function mentionsGovAssistant(text: string): boolean {
  return MENTIONS_GOV_ASSISTANT.test(text) || (GOV_PARAPHRASE.test(text) && !NAMED_PUBLIC_ORG.test(text));
}

export function keepsClientsApart(answer: string, question: string): boolean {
  if (MENTIONS_GADD.test(answer) && mentionsGovAssistant(question)) return false;
  if (mentionsGovAssistant(answer) && MENTIONS_GADD.test(question)) return false;
  return true;
}

/** The assistant itself ("the bilingual assistant", "the Wakeb assistant"), not bilingual work in general. */
export const ITS_ASSISTANT =
  /\b(?:bilingual (?:\([^)]{0,24}\) )?(?:enterprise |government )?(?:assistant|chatbot|bot)|enterprise assistant|government (?:assistant|chatbot|bot|project)|wakeb(?: data)?(?:'s|’s)? (?:enterprise |bilingual |government )?assistant)\b|المساعد المؤسسي|مساعد(?:ًا)? مؤسسي(?:ًا)?|المساعد ثنائي اللغة|مساعد(?:ًا)? ثنائي اللغة|المساعد الحكومي/iu;
/** Another employer, client or project by name: the question is about that one. */
export const OTHER_WORK =
  /globant|\bsta\b|touris|noura|arabs\s?stock|empoweromics|tabaqat|aestheticspro|logic controls|\baip\b|misria|\bmdp\b|military technical|british university|\bbuid\b|umm al|\b(?:6|six|14|fourteen)[- ]agents?\b|papers research|staged-llm|prompt-reliability|rag-answering|\bcurrent (?:client|role|job|employer|project)|سياح|نورة|جلوبانت|غلوبانت|آرابز|طبقات|لوجيك|(?:6|٦) وكلاء|(?:14|١٤) وكيل/iu;


/**
 * The visitor asks about the bilingual assistant for the unnamed Saudi government client (or its client), not about
 * another project that a "government client" phrase sits beside (R7-01: "Was it a government client or a private
 * company that he built the 6-agent chatbot for?" got the government-assistant hint, and the model brought it up).
 */
export function asksAboutGovAssistant(text: string): boolean {
  const gov = MENTIONS_GOV_ASSISTANT.test(text) || /\bgovernment\b[^?\n]{0,40}\b(?:client|assistant|chatbot|bot)\b|حكومي[^؟\n]{0,30}(?:مساعد|روبوت)|مساعد[^؟\n]{0,30}حكومي/i.test(text);
  return gov && (ITS_ASSISTANT.test(text) || !OTHER_WORK.test(text));
}

const CLIENTS =
  /\bclients?\b|\bcustomers?\b|who (?:did|does|has) he (?:work|worked|build|built) (?:for|with)|for whom|\b(?:organi[sz]ations?|companies|employers|entities|institutions|ministries|agencies)\b[^?\n]{0,40}\b(?:work\w*|serve\w*|with)\b|\bwork(?:ed)? (?:with|for)\b[^?\n]{0,40}\b(?:organi[sz]ations?|compan\w+|government\w*|ministr\w+|defen[cs]e|military|entit\w+)|\bwho (?:was|is) (?:the work|it) for\b|\bwho (?:the work|it) (?:was|is) for\b|عملاء|عملائه|عميل|لصالح من|لمن (?:بنى|عمل)|الجهات (?:التي|السعودية|الحكومية)|جهات (?:عمل|تعامل)/i;

/** The visitor asks who his clients are, or names GADD: GADD may be named, the government assistant may not appear. */
export function asksAboutClients(text: string): boolean {
  return CLIENTS.test(text) || MENTIONS_GADD.test(text);
}
