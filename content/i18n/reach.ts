/**
 * Words of the pages and parts that help people find the site: the career video and its page, the names of the glossary
 * and hiring pages, the grouped hubs and footer, the feeds. `{ en, ar }` pairs, edited together, like ./extra.ts; the copy
 * rules of content/README.md apply here too.
 */
import type { L10n } from "../profile.ts";

export const reach = {
  /* ---- names of the pages: breadcrumbs, footer, sharing cards ---- */
  nameStory: { en: "Career video", ar: "فيديو المسيرة" },
  nameGlossary: { en: "AI glossary", ar: "معجم الذكاء الاصطناعي" },
  nameHire: { en: "Hire me", ar: "تعاقد معي" },

  /* ---- the career video: the player ---- */
  filmName: { en: "Mohamed Hatem's career, job by job", ar: "مسيرة محمد حاتم، وظيفةً بعد وظيفة" },
  filmPlay: { en: "Play", ar: "تشغيل" },
  filmPause: { en: "Pause", ar: "إيقاف مؤقت" },
  filmSound: { en: "Play with sound", ar: "شغّله بالصوت" },
  filmMute: { en: "Turn sound off", ar: "كتم الصوت" },
  filmUnmute: { en: "Turn sound on", ar: "تشغيل الصوت" },
  filmFull: { en: "Full screen", ar: "ملء الشاشة" },
  filmExitFull: { en: "Leave full screen", ar: "الخروج من ملء الشاشة" },
  filmSeek: { en: "Position in the video", ar: "موضع الفيديو" },
  /** Read by screen readers on the position slider. */
  filmAt: { en: "{now} of {total}: {chapter}", ar: "{now} من {total}: {chapter}" },
  filmAgain: { en: "Watch again", ar: "شاهده مرة أخرى" },
  filmChapters: { en: "Parts of the video", ar: "أجزاء الفيديو" },
  filmRead: { en: "Read the video as text", ar: "اقرأ الفيديو نصًا" },
  filmFailed: { en: "The video didn't load. Everything it says is written on its page.", ar: "لم يُحمَّل الفيديو. كل ما يقوله مكتوب في صفحته." },

  /* ---- the career video: its page, /story/ ---- */
  storyMetaTitle: { en: "Career video: SQL developer to AI team lead · Mohamed Hatem", ar: "فيديو: من مطوّر SQL إلى قائد فريق ذكاء اصطناعي · محمد حاتم" },
  storyMetaDescription: {
    en: "A short film about Mohamed Hatem's work in data and AI, from MDP in 2020 to Globant today, with its parts, the full text and the case studies behind it.",
    ar: "فيديو قصير عن عمل محمد حاتم في البيانات والذكاء الاصطناعي، من MDP عام 2020 إلى Globant اليوم، مع أجزائه ونصه الكامل ودراسات الحالة.",
  },
  storyTitle: { en: "My career, job by job", ar: "مسيرتي، وظيفةً بعد وظيفة" },
  storyLead: {
    en: "What each job added, from writing SQL at MDP in 2020 to leading an AI team at Globant today.",
    ar: "ما أضافته كل وظيفة، من كتابة SQL في MDP عام 2020 إلى قيادة فريق ذكاء اصطناعي في Globant اليوم.",
  },
  storyText: { en: "The video as text", ar: "الفيديو مكتوبًا" },
  storyTextLead: { en: "Press a time to see that part.", ar: "اضغط على الوقت لترى ذلك الجزء." },
  /** The link beside a part of the text: "Case study: ArabsStock Assistant: 14 agents". */
  storyCase: { en: "Case study", ar: "دراسة حالة" },
  storyMore: { en: "After the video", ar: "بعد الفيديو" },

  /* ---- the services hub and the footer: services by what the visitor needs ---- */
  groupAssistants: { en: "Assistants and agents", ar: "المساعدات والوكلاء" },
  groupAssistantsLead: {
    en: "Customers or staff keep asking the same things, or a routine task takes hours every week.",
    ar: "العملاء أو الموظفون يكررون الأسئلة نفسها، أو تأخذ مهمة متكررة ساعات كل أسبوع.",
  },
  groupSearch: { en: "Search and Arabic language", ar: "البحث واللغة العربية" },
  groupSearchLead: {
    en: "The answer is somewhere in your documents, the text is in Arabic, or it may not leave your servers.",
    ar: "الإجابة موجودة في مستنداتك لكن لا أحد يجدها، أو النصوص بالعربية، أو لا يجوز أن تغادر خوادمك.",
  },
  groupData: { en: "Models and data", ar: "النماذج والبيانات" },
  groupDataLead: {
    en: "You want predictions from your data, meaning out of images or sound, or a model that runs reliably.",
    ar: "تريد توقعات من بياناتك، أو استخراج المعنى من الصور والصوت، أو تشغيل نموذج يمكن الاعتماد عليه.",
  },
  groupQuality: { en: "Quality and advice", ar: "الجودة والاستشارة" },
  groupQualityLead: {
    en: "You are deciding what to build, or you want to know how good what you have really is.",
    ar: "تحتاج إلى قرار فيما تبنيه، أو تريد أن تعرف مدى جودة ما لديك فعلًا.",
  },
  groupWeb: { en: "The product around it", ar: "المنتج من حوله" },
  groupWebLead: { en: "You need the website, shop or dashboard as well.", ar: "تحتاج أيضًا إلى الموقع أو المتجر أو لوحة التحكم." },
  hubGroups: { en: "Service groups", ar: "مجموعات الخدمات" },

  /* ---- the guides hub ---- */
  guidesCost: { en: "Cost and buying", ar: "التكلفة والشراء" },
  guidesCostLead: { en: "Before you ask for a quote, or when you have one in hand.", ar: "قبل أن تطلب عرض سعر، أو حين يكون العرض بين يديك." },
  guidesBuild: { en: "How to build it", ar: "كيف يُبنى" },
  guidesBuildLead: { en: "Which approach fits, and what works in Arabic.", ar: "أي أسلوب يناسبك، وما الذي ينجح مع العربية." },
  guidesTest: { en: "How to test it", ar: "كيف يُختبر" },
  guidesTestLead: { en: "Is it right, and will it still be right after the next change?", ar: "هل إجاباته صحيحة، وهل تبقى صحيحة بعد التعديل القادم؟" },
  hubGuideGroups: { en: "Guide groups", ar: "مجموعات الأدلة" },
  allGuides: { en: "All guides", ar: "كل الأدلة" },

  /* ---- related pages ---- */
  allServices: { en: "All services", ar: "كل الخدمات" },
  /** On the case studies of companies the career video speaks about: opens it at that part. */
  caseFilm: { en: "This job in my career video", ar: "هذه الوظيفة في فيديو مسيرتي" },
  alsoGlossary: { en: "AI terms explained, in Arabic and English", ar: "مصطلحات الذكاء الاصطناعي بالعربية والإنجليزية" },
  alsoHire: { en: "Hire me for a project or a role", ar: "تعاقد معي لمشروع أو وظيفة" },
  caseServices: { en: "Services this work shows", ar: "الخدمات التي يوضحها هذا العمل" },
  caseGuides: { en: "Guides on the same subject", ar: "أدلة في الموضوع نفسه" },
  guideMore: { en: "Related pages", ar: "صفحات ذات صلة" },
  guideCases: { en: "Seen in real work", ar: "من عمل حقيقي" },
  serviceGuides: { en: "Guides", ar: "أدلة" },

  /* ---- the Markdown copies (/services/ai-chatbots.md), llms.txt and the feeds ---- */
  mdPage: { en: "Web page", ar: "صفحة الموقع" },
  mdAuthor: { en: "By", ar: "الكاتب" },
  mdDates: { en: "Published {published}, updated {updated}", ar: "نُشرت في {published}، وحُدّثت في {updated}" },
  mdOther: { en: "In Arabic", ar: "بالإنجليزية" },
  /** Privacy page, after the paragraph on what the site counts. */
  privacyVideo: {
    en: "The career video is counted in the same way: that it started, that its sound was turned on and that it reached the end.",
    ar: "ويُحصى فيديو المسيرة بالطريقة نفسها: أنه بدأ، وأن صوته شُغّل، وأنه وصل إلى نهايته.",
  },
  feedName: { en: "Guides by Mohamed Hatem", ar: "أدلة محمد حاتم" },
  mdInteractive: { en: "This part is interactive: open {url}", ar: "هذا الجزء تفاعلي: افتح {url}" },
} as const satisfies Readonly<Record<string, L10n>>;
