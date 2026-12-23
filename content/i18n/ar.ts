/**
 * Arabic UI and section copy for mohamedhatem.dev (served under `/ar/`, `dir="rtl"`).
 *
 * Written as Modern Standard Arabic for a professional Gulf / Egyptian tech reader, not translated word for word.
 * - Technical terms, product and brand names stay in Latin script (LangGraph, RAG, vLLM, A100, WhatsApp...).
 * - Digits are Western (0-9). Format dates with `ar-EG-u-nu-latn` ("سبتمبر 2024").
 * - Count-dependent strings use all six CLDR plural categories.
 * - Messages that interpolate a character limit avoid a counted noun ("عدد الأحرف ... {max}"), so they stay
 *   grammatical for any number.
 * - Site copy speaks in the first person; the chat widget refers to him as "حاتم".
 * - Button voice (Arabic round, 2026-10-28): calls to action addressed to the visitor are imperatives («اسأل مساعدي
 *   الذكي»، «تواصل معي»، «نزّل سيرتي الذاتية»، «اقرأ دراسة الحالة»); utility controls, toggles and their labels are
 *   verbal nouns («نسخ»، «طباعة»، «إغلاق»، «عرض المزيد»). Download is always «تنزيل / نزّل», never «تحميل».
 *   Confirmations are short verbal sentences («نُسخ الرابط»، «أُرسلت رسالتك»), not «تم + مصدر».
 * - Glossary: "agentic LLM systems" = «أنظمة وكيلية قائمة على النماذج اللغوية الكبيرة» («الأنظمة الوكيلية» in tight
 *   slots); evaluation «التقييم»، guardrails «حواجز الحماية»، retrieval «الاسترجاع»، production «بيئة الإنتاج»، code
 *   «الشيفرة». The full list is in content/chat/knowledge.md (Arabic glossary).
 */
import { plural } from "./types.ts";
import type { Messages } from "./en.ts";

export const ar: Messages = {
  locale: {
    code: "ar",
    dir: "rtl",
    ogLocale: "ar_AR",
    intl: "ar-EG-u-nu-latn",
    name: "العربية",
  },

  meta: {
    siteName: "محمد حاتم",
    titleSeparator: " · ",
    home: {
      title: "محمد حاتم · قائد فريق ذكاء اصطناعي، الأنظمة الوكيلية",
      description:
        "قائد فريق ذكاء اصطناعي في Globant، يقود فريقًا من 7 أعضاء يعمل على مساعدَي الهيئة السعودية للسياحة. خبرة 7 سنوات: أنظمة وكيلية، وRAG، وخدمة النماذج.",
    },
    caseStudy: {
      title: "{title} · محمد حاتم",
    },
    cv: {
      title: "السيرة الذاتية · محمد حاتم، قائد فريق ذكاء اصطناعي",
      description:
        "السيرة الذاتية لمحمد حاتم، قائد فريق ذكاء اصطناعي في Globant: 7 سنوات في البيانات والذكاء الاصطناعي، وأنظمة وكيلية وRAG. اقرأها أو نزّلها بصيغة PDF.",
    },
    notFound: {
      title: "الصفحة غير موجودة · محمد حاتم",
      description: "هذه الصفحة غير موجودة. عُد إلى موقع محمد حاتم، أو اسأل مساعده الذكي.",
    },
    services: {
      title: "خدمات الذكاء الاصطناعي للشركات · محمد حاتم",
      description:
        "شات بوت، ومساعد يجيب من مستندات شركتك وبياناتها، ووكلاء ذكاء اصطناعي، وذكاء اصطناعي على خوادمك، ومنتجات ويب كاملة. اختر ما يناسب مشكلتك.",
    },
    guides: {
      title: "أدلة الشات بوت والمساعدات الذكية · محمد حاتم",
      description: "كم يكلّف بناء شات بوت وتشغيله، ومتى تستخدم RAG أو SQL، وكيف تختبر شات بوت بالعربية. أدلة قصيرة مع مصادرها.",
    },
    work: {
      title: "الأعمال ودراسات الحالة · محمد حاتم",
      description: "عشر دراسات حالة لمحمد حاتم: مساعدات ذكية بالعربية والإنجليزية، وأنظمة بحث وبيانات، ومنتجا ويب منشوران، مع ما قدّمه كل عمل.",
    },
    about: {
      title: "نبذة عن محمد حاتم، مهندس ذكاء اصطناعي في القاهرة",
      description: "محمد حاتم يبني وكلاء ذكاء اصطناعي وشات بوت ومساعدات RAG بالعربية والإنجليزية. قائد فريق ذكاء اصطناعي في Globant: خبراته ومهاراته وتعليمه.",
    },
    start: {
      title: "ابدأ مشروعك في خمسة أسئلة · محمد حاتم",
      description: "أجب عن خمسة أسئلة قصيرة عن الشات بوت أو المساعد أو المنتج الذي تحتاجه، ثم أرسل الملخص عبر واتساب أو البريد. لا يُرسل شيء قبل ضغطك على زر الإرسال.",
    },
    privacy: {
      title: "الخصوصية · محمد حاتم",
      description:
        "ما يجمعه موقع mohamedhatem.dev وما لا يجمعه: المساعد الذكي، ونموذج التواصل، وإحصاءات بلا ملفات تعريف ارتباط، وملف واحد اختياري للجلسة.",
    },
    ogImageAlt: "محمد حاتم، قائد فريق ذكاء اصطناعي في Globant: أنظمة وكيلية قائمة على النماذج اللغوية الكبيرة، وRAG، وخدمة النماذج، بالعربية والإنجليزية",
    ogImageAltCase: "بطاقة دراسة حالة: {title}. {role}، {company}، {years}.",
    ogImageAltCv: "بطاقة السيرة الذاتية: محمد حاتم، قائد فريق ذكاء اصطناعي في Globant، القاهرة. {summary}",
    ogImageAltPrivacy: "بطاقة الخصوصية: ما يجمعه موقع mohamedhatem.dev وما لا يجمعه، وأين تذهب رسائلك.",
    ogImageAltPage: "بطاقة {label}: {title}. محمد حاتم، mohamedhatem.dev.",
  },

  a11y: {
    skipToContent: "الانتقال إلى المحتوى",
    mainNav: "القائمة الرئيسية",
    footerNav: "روابط التذييل",
    breadcrumb: "مسار التنقل",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    opensInNewTab: "(يفتح في علامة تبويب جديدة)",
    heroGraph:
      "رسم توضيحي: وكيل منسّق يوزّع العمل على وكلاء الاسترجاع وإعادة الترتيب والحماية والتقييم والتوليد، وتنتقل الإشارات على الروابط بينها.",
    caseDiagram: "مخطط بنية «{title}». وترد المكوّنات نفسها في القائمة أدناه.",
    profilePhoto: "صورة شخصية لمحمد حاتم",
    logo: "شعار {name}",
    skillsTable: "جدول المهارات، ويمكن تمريره أفقيًا",
    quickActions: "إجراءات سريعة",
  },

  nav: {
    home: "الرئيسية",
    work: "الأعمال",
    experience: "الخبرات",
    projects: "المشروعات",
    skills: "المهارات",
    education: "التعليم",
    about: "نبذة",
    assistant: "اسأل المساعد",
    contact: "التواصل",
    cv: "السيرة الذاتية",
    services: "الخدمات",
    guides: "الأدلة",
    start: "صِف مشروعك",
  },

  dock: {
    cv: "السيرة الذاتية",
    whatsapp: "WhatsApp",
    email: "البريد",
  },

  language: {
    label: "اللغة",
    switchTo: "English",
    switchToLabel: "اقرأ هذه الصفحة بالإنجليزية",
    otherVersion: "English version",
  },

  theme: {
    label: "المظهر",
    light: "فاتح",
    dark: "داكن",
  },

  motion: {
    pause: "إيقاف الحركة مؤقتًا",
    play: "تشغيل الحركة",
  },

  hero: {
    greeting: "مرحبًا، أنا",
    availability: "أرحّب بفرص عمل جديدة",
    availabilityShort: "أرحّب بأدوار قيادة فرق الذكاء الاصطناعي",
    arrangements: "قائد فريق ذكاء اصطناعي أو مهندس LLM أول · عن بُعد أو بالانتقال إلى الخليج أو أوروبا",
    arrangementsShort: "عن بُعد أو في الخليج أو أوروبا",
    localTime: "{time} بتوقيت القاهرة",
    ctaAsk: "اسأل مساعدي الذكي",
    ctaContact: "تواصل معي",
    ctaWork: "تصفّح أعمالي",
    ctaCv: "نزّل سيرتي الذاتية",
    ctaCvView: "اقرأ سيرتي الذاتية",
    scrollCue: "مرّر لمعرفة المزيد",
    ask: {
      label: "اسأل مساعدي الذكي عن أعمالي",
      placeholder: "اسأل مساعدي الذكي عن أعمالي",
      submit: "اسأل",
      otherLanguage: "Ask in English",
    },
    graphCaption: "النمط الذي تقوم عليه أنظمة الوكلاء التي أبنيها. اختر عقدةً لعرض تفاصيلها.",
    graph: {
      orchestrator: "منسّق",
      retrieve: "استرجاع",
      rerank: "إعادة ترتيب",
      guard: "حماية",
      evaluate: "تقييم",
      generate: "توليد",
      tools: "الأدوات · MCP",
      query: "السؤال",
      answer: "الإجابة",
    },
  },

  metrics: {
    eyebrow: "لمحة سريعة",
    title: "حجم العمل بالأرقام",
    lead: "لكل رقم هنا مصدر: سيرتي الذاتية، أو ملفي على LinkedIn، أو شيفرتي المنشورة. وحين لا ينشر العميل رقمًا، أصف ما يفعله النظام بدلًا منه.",
    logosLabel: "عملت في",
  },

  capabilities: {
    eyebrow: "ما أبنيه",
    title: "ذكاء اصطناعي لبيئة الإنتاج: الوكلاء والاسترجاع وخدمة النماذج والتقييم.",
    lead: "أتولّى المسار كله: كيف تُوزَّع المهام على الوكلاء، وما الذي يسترجعونه، وأين يعمل النموذج، وكيف نتحقق من صحة الإجابات.",
    agents: {
      title: "الأنظمة الوكيلية",
      body: "وكلاء على LangGraph بأدوات محددة الأنواع، وصلاحيات، ونقاط موافقة بشرية: وكيل واحد يستدعي 96 أداة للهيئة السعودية للسياحة في Globant؛ وقبل ذلك روبوت محادثة ثنائي اللغة من 6 وكلاء في Wakeb Data، يتنقّل فيه التحكم عبر Command بين مخططات فرعية مستقلة، ومساعد من 14 وكيلًا في ArabsStock.",
      // A product name, not "async Python" (an English phrase on /ar/, R7-30) nor «Python غير المتزامن», whose two
      // scripts the bidi algorithm sets apart on a right-to-left line.
      stack: "LangGraph · MCP · OpenAI API · Qwen · asyncio",
    },
    retrieval: {
      title: "الاسترجاع والبحث",
      body: "استرجاع هجين يجمع البحث المتجهي وBM25 ثم يعيد نموذج لغوي ترتيب نتائجه، وبحث دلالي وبصري في ملايين الصور ومقاطع الفيديو.",
      stack: "Pinecone · تضمينات OpenAI · BM25 · إعادة الترتيب بنموذج لغوي",
    },
    serving: {
      title: "خدمة النماذج وMLOps",
      body: "تشغيل Qwen عبر vLLM على وحدات A100: إدارة إصدارات النماذج، وتخصيص وحدات GPU، وفحص الحالة، وإعادة التشغيل التلقائي؛ وخدمات FastAPI وgRPC في حاويات Docker مع CI/CD.",
      stack: "vLLM · Docker · Nginx · gRPC · CI/CD",
    },
    evaluation: {
      title: "التقييم والمراقبة",
      body: "تقييم النماذج اللغوية وتتبّعها ومراقبتها، حتى نكتشف خطأ النموذج قبل أن يكتشفه المستخدمون.",
      stack: "staged-llm-evaluator · prompt-reliability-harness · المراقبة والتتبّع",
    },
    bilingual: {
      title: "العربية والإنجليزية",
      body: "معظم ما أطلقته ثنائي اللغة: العربية والإنجليزية في المنتج نفسه، من الاسترجاع والبحث حتى واجهة تُقرأ من اليمين إلى اليسار.",
      stack: "معالجة العربية · واجهات من اليمين إلى اليسار · بحث بلغتين",
    },
    frontend: {
      title: "والواجهات أيضًا",
      body: "مواقع سريعة متعددة اللغات تلتزم معايير إتاحة الوصول، مبنية بـAstro وTypeScript وTailwind CSS، مع دعم كامل للعربية. اطّلع على دراسة حالة موقع logic-controls.com.",
      stack: "Astro · TypeScript · Tailwind CSS · Cloudflare Workers",
    },
  },

  showcase: {
    devicesLabel: "موقع logic-controls.com على حاسوب محمول وهاتف",
  },

  work: {
    eyebrow: "أعمال مختارة",
    title: "أنظمة بنيتها أو قدت هندستها",
    lead: "أعمالي منذ عام 2020، من المساعدات الذكية القائمة على الوكلاء إلى خطوط البيانات. وأعرض تفاصيل العملاء في حدود ما تسمح به كل جهة عملت لديها.",
    moreTitle: "أعمال أخرى",
    moreToggle: "عرض المزيد من الأعمال ({count})",
    labels: {
      problem: "المشكلة",
      approach: "النهج",
      architecture: "البنية",
      outcome: "النتيجة",
      figures: "أرقام رئيسية",
      stack: "التقنيات",
      context: "السياق",
      contribution: "دوري",
      period: "الفترة",
      screens: "الشاشات",
    },
    readCase: "اقرأ دراسة الحالة",
    readBrief: "اقرأ الملخص",
    allWork: "جميع الأعمال",
    nextCase: "دراسة الحالة التالية",
    prevCase: "دراسة الحالة السابقة",
    viewLive: "زُر الموقع",
    viewCode: "اطّلع على الشيفرة",
    freelance: "عمل حر",
    architectureNote:
      "لا تعرض المخططات إلا المكوّنات المذكورة في الأوصاف المنشورة لكل عمل، وهي مبسّطة وليست خرائط كاملة للأنظمة.",
    architectureNoteApproved: "مخطط مبسّط للأجزاء المعتمدة للنشر، وليس خريطة كاملة للنظام.",
    briefNote: "لم تُنشر تفاصيل تنفيذ هذا النظام، ويقتصر هذا الملخص على ما يمكن مشاركته.",
    noPublicFigure: "لا يوجد رقم منشور",
    legend: {
      user: "المستخدمون والواجهات",
      orchestrator: "التنسيق",
      agent: "الوكلاء",
      model: "النماذج",
      retrieval: "الاسترجاع",
      data: "البيانات",
      service: "الخدمات",
      pipeline: "خطوط المعالجة",
      quality: "الجودة",
      infra: "البنية التحتية",
    },
    page: {
      ask: "اسأل مساعدي الذكي عن هذا المشروع",
      askQuestion: "حدّثني عن «{title}»: ماذا بُني، وما الدور الذي تولّاه حاتم؟",
      seeArchitecture: "اطّلع على البنية",
      backToWork: "العودة إلى كل الأعمال",
      keepReading: "تابع القراءة",
      decision: "قرار هندسي",
      decisionSource: "المصدر: {sources}",
      capabilityView: "منظور القدرات",
      componentView: "منظور المكوّنات",
      onThisPage: "في هذه الصفحة",
      role: "الدور",
      company: "الجهة",
      location: "المكان",
      links: "روابط",
      figure: "الشكل {n}",
      textDescription: "وصف نصي للمخطط",
      components: "المكوّنات",
      connections: "الروابط بين المكوّنات",
      // «…» around the names: they are read as names, so no case ending applies (round 7, R7-29).
      connection: "من «{from}» إلى «{to}»",
      sourcesTitle: "مصادر هذه المعلومات",
      sourcesBody: "ليس في هذه الصفحة رقم تقديري؛ وحين لا ينشر العميل رقمًا، تصف الصفحة ما يفعله النظام. المصادر: {sources}.",
      sources: {
        cv: "سيرتي الذاتية",
        linkedin: "LinkedIn",
        github: "GitHub",
        "logic-controls": "الموقع المنشور",
        mohamed: "تفاصيل المشروع المعتمدة للنشر",
      },
      ctaEyebrow: "ألديك سؤال عن هذا العمل؟",
      ctaTitle: "اسأل مساعدي الذكي عن «{title}».",
      ctaBody: "يجيب من سيرتي الذاتية وملفاتي المنشورة، بالعربية أو الإنجليزية.",
      ctaContact: "تواصل معي",
      ctaCv: "نزّل سيرتي الذاتية (PDF)",
      ctaWrite: "أو راسلني على",
      duringRole: "خلال عملي في {company}",
      atRole: "{years}",
      briefTag: "ملخص",
      briefTitle: "دراسة حالة مختصرة",
      briefSources: "المصدر: {sources}.",
      whatIDid: "ما أنجزته",
      screensCredit: "لقطات من التطبيقين تُعرض بموافقة العميل، بعد حذف البيانات الشخصية منها.",
      enlarge: "تكبير: {alt}",
      closeScreen: "إغلاق",
      enlargeFigure: "تكبير الشكل {n}",
      showFullDiagram: "عرض المخطط كاملًا",
      zoomHint: "اسحب للتنقّل، وباعِد بين إصبعين للتكبير.",
    },
  },

  experience: {
    eyebrow: "المسيرة المهنية",
    title: "الخبرات",
    lead: "7 سنوات، من كتابة SQL في شركة مدفوعات إلى قيادة هندسة الذكاء الاصطناعي في Globant.",
    present: "حتى الآن",
    dateRange: "{start} – {end}",
    earlierTitle: "أدوار سابقة",
    showEarlier: "عرض الأدوار السابقة",
    hideEarlier: "إخفاء الأدوار السابقة",
    employmentType: {
      "full-time": "دوام كامل",
      "part-time": "دوام جزئي",
      freelance: "عمل حر",
    },
    workMode: {
      remote: "عن بُعد",
      hybrid: "هجين",
      "on-site": "حضوري",
    },
    duration: {
      years: plural({
        zero: "{count} سنة",
        one: "سنة",
        two: "سنتان",
        few: "{count} سنوات",
        many: "{count} سنة",
        other: "{count} سنة",
      }),
      months: plural({
        zero: "{count} شهر",
        one: "شهر",
        two: "شهران",
        few: "{count} أشهر",
        many: "{count} شهرًا",
        other: "{count} شهر",
      }),
      join: "{years} و{months}",
    },
    tech: "التقنيات",
    caseStudy: "دراسة حالة",
    award: "جائزة",
    trace: {
      roleColumn: "الدور",
      now: "الآن",
      fullTime: "دوام كامل",
      partTime: "دوام جزئي أو عمل حر",
      study: "دراسة",
      keyboardHint: "استخدم ↑ و↓ للتنقّل بين الأدوار، وEnter لفتح الدور.",
      type: "النوع",
      location: "المكان",
      courses: "المقررات",
      notes: "ملاحظات",
    },
  },

  projects: {
    eyebrow: "الشيفرة",
    title: "مشروعات مفتوحة المصدر وأعمال للعملاء",
    lead: "أدوات صغيرة ومركّزة للعمل مع النماذج اللغوية: تقييم المخرجات، واختبار ثبات الموجّهات، وخدمات الاسترجاع. ويوضّح ملف README في كل مستودع ما تفعله الشيفرة وما لا تفعله.",
    kinds: {
      llm: "أدوات النماذج اللغوية",
      ml: "تعلّم الآلة وNLP",
      web: "موقع لعميل",
      coursework: "مشروع دراسي",
    },
    viewRepo: "الشيفرة",
    viewLive: "الموقع",
    license: "رخصة {license}",
    teamProject: "مشروع جماعي",
    moreToggle: "عرض مستودعات أخرى ({count})",
    archiveTitle: "من حيث بدأت",
    archiveToggle: "عرض المشروعات الدراسية ({count})",
    archiveLead: "مشروعات دراسية من دبلوم الذكاء الاصطناعي (2021–2022)، أبقيتها متاحة توثيقًا للبداية.",
    allRepos: "جميع مستودعاتي على GitHub",
  },

  skills: {
    eyebrow: "أدوات العمل",
    title: "ما أعمل به",
    lead: "صنّفت الأدوات بحسب المهمة التي تؤديها، وأعداد التزكيات مأخوذة من LinkedIn.",
    endorsements: plural({
      zero: "لا توجد تزكيات على LinkedIn",
      one: "تزكية واحدة على LinkedIn",
      two: "تزكيتان على LinkedIn",
      few: "{count} تزكيات على LinkedIn",
      many: "{count} تزكية على LinkedIn",
      other: "{count} تزكية على LinkedIn",
    }),
    assessmentPassed: "اجتزت اختبار المهارة على LinkedIn",
    usedIn: "استُخدمت في",
    alsoWorkedWith: "استخدمت أيضًا",
    matrix: {
      title: "المهارات وأدلّتها",
      lead: "كل نقطة تشير إلى مكان استخدمتُ فيه المهارة فعليًا: في وظيفة، أو عمل حر، أو مستودع عام.",
      caption: "المهارات بحسب أماكن استخدامها. والنقطة الممتلئة تعني أن المهارة استُخدمت في هذا الدور أو المشروع.",
      skill: "المهارة",
      yes: "نعم",
      no: "لا",
      columns: {
        globant: "Globant",
        wakeb: "Wakeb",
        arabsstock: "ArabsStock",
        tabaqat: "Tabaqat",
        empoweromics: "Empoweromics",
        earlier: "عمل حر وأدوار سابقة",
        oss: "مفتوح المصدر",
      },
      groups: {
        agents: "الوكلاء والنماذج اللغوية",
        retrieval: "الاسترجاع",
        serving: "خدمة النماذج وMLOps",
        quality: "الجودة",
        data: "البيانات وتعلّم الآلة",
      },
      rows: {
        multiAgent: "تنسيق الأنظمة متعددة الوكلاء",
        langgraph: "LangGraph",
        mcp: "تكامل الأدوات عبر MCP",
        openai: "OpenAI API",
        rag: "خطوط RAG",
        hybrid: "بحث هجين (BM25 ومتجهي) وإعادة ترتيب بنموذج لغوي",
        semantic: "البحث الدلالي والبصري",
        serving: "خدمة النماذج (vLLM ووحدات GPU)",
        fastapi: "خدمات FastAPI المصغّرة",
        docker: "Docker وCI/CD",
        prefect: "تنسيق سير العمل (Prefect)",
        evaluation: "تقييم النماذج اللغوية ومراقبتها",
        frontendQa: "إتاحة الواجهات واختبارها",
        nlp: "معالجة اللغة الطبيعية (العربية والإنجليزية)",
        vision: "الرؤية الحاسوبية وتعلّم الآلة للصوت",
        etl: "ETL وSQL",
        cloud: "الحوسبة السحابية (AWS وAzure وCloudflare)",
      },
      earlierNote: "العمل الحر والأدوار السابقة: Logic Controls (واجهات)، وAestheticsPro، وMisria Digital Payments.",
      allTitle: "الأدوات كاملة",
      allToggle: "عرض جميع الأدوات ({count})",
    },
  },

  education: {
    eyebrow: "التعلّم",
    title: "التعليم والشهادات",
    degrees: "التعليم",
    certifications: "الشهادات",
    honors: "الجوائز",
    languages: "اللغات",
    coursework: "المقررات",
    earned: "حصلت عليها في {date}",
    expected: "{year} (متوقع)",
    inProgress: "قيد الدراسة",
  },

  about: {
    eyebrow: "نبذة",
    title: "نبذة عني",
    basedIn: "مكان الإقامة",
    timeZone: "المنطقة الزمنية",
    openTo: "الأدوار المستهدفة",
    workArrangements: "أنماط العمل",
    noticePeriod: "فترة الإشعار",
    languages: "اللغات",
  },

  cv: {
    title: "السيرة الذاتية",
    lead: "خبرتي باختصار، مبنية على البيانات نفسها التي يعرضها هذا الموقع.",
    download: "تنزيل السيرة الذاتية",
    downloadPdf: "تنزيل PDF",
    downloadLabel: "تنزيل السيرة الذاتية لمحمد حاتم بصيغة PDF",
    otherLanguagePdf: "النسخة الإنجليزية (PDF)",
    print: "طباعة",
    copyLink: "نسخ الرابط",
    linkCopied: "نُسخ الرابط",
    updated: "آخر تحديث: {date}",
    fileInfo: "PDF، {size}",
    sections: {
      summary: "نبذة",
      experience: "الخبرات",
      skills: "المهارات",
      education: "التعليم",
      certifications: "الشهادات",
      awards: "الجوائز",
      languages: "اللغات",
      openTo: "الأدوار المستهدفة",
      contact: "التواصل",
    },
    earlierRoles: "أدوار سابقة",
    openSource: "مشروعات مفتوحة المصدر",
    contractWork: "عمل بعقد",
    alsoUsed: "واستخدمت أيضًا",
    noticePeriod: "فترة الإشعار: {period}",
    atsNote: "لأنظمة تتبّع المتقدّمين للوظائف، استخدم النسخة الإنجليزية (PDF).",
    client: "العميل",
    backToSite: "العودة إلى الموقع",
    focus: "الأنظمة الوكيلية، وRAG، وخدمة النماذج اللغوية",
    arrangements: "عن بُعد، أو بالانتقال إلى الخليج أو أوروبا",
    pdfShort: "PDF",
    openPdf: "فتح PDF",
    savePdf: "حفظ ملف PDF",
    share: "مشاركة",
    shareLabel: "مشاركة هذه السيرة الذاتية",
    addContact: "إضافة إلى جهات الاتصال",
    footer: "دراسات حالة، وشيفرة مصدرية، ومساعد ذكي يجيب عن أسئلتك عن عملي: mohamedhatem.dev",
  },

  assistant: {
    eyebrow: "المساعد الذكي",
    title: "اسأل عن عملي",
    lead: "قرأ مساعدي سيرتي الذاتية وملفيّ على LinkedIn وGitHub. اسأله عن خبرتي، أو الصق إعلان وظيفة لتعرف مدى ملاءمتي لها. ويجيب بالعربية أو الإنجليزية.",
    howItWorks:
      "كيف يعمل: ملف معرفة واحد، وCloudflare Worker، وGoogle Gemini. ولا حاجة إلى قاعدة بيانات متجهية، فسياق النموذج يتّسع للملف الشخصي كاملًا. ويُختبر على مجموعة تقييم آلية من 146 حالة تغطي الحقائق والسرية والعربية وأسئلة المشاريع.",
    open: "ابدأ المحادثة",
    howBuilt: "كيف بُني",
    flowLabel: "كيف يعمل المساعد",
    flow: {
      question: { title: "سؤالك", detail: "أداة المحادثة، بالعربية أو الإنجليزية" },
      worker: { title: "Worker", detail: "Cloudflare، ونقطة ⁦/api/chat⁩، مع حدّ لعدد الطلبات" },
      model: { title: "Gemini", detail: "الملف الشخصي كاملًا في السياق، بلا قاعدة بيانات متجهية" },
      answer: { title: "الإجابة", detail: "تصلك تباعًا أثناء كتابتها" },
    },
  },

  chat: {
    launcher: "اسأل المساعد",
    launcherLabel: "افتح مساعد حاتم الذكي",
    avatar: {
      name: "اسأل مساعد حاتم الذكي",
      hi: "أهلًا!",
      text: "اسأل مساعدي الذكي عن خبرتي.",
      hide: "إخفاء الرسالة",
    },
    title: "مساعد حاتم الذكي",
    subtitle: "من سيرته الذاتية وLinkedIn وGitHub",
    greeting:
      "مرحبًا! أنا مساعد حاتم الذكي. اسألني عن أعماله وأدواته، أو عن مدى ملاءمته لوظيفة ما، أو الصق وصفًا وظيفيًا.",
    suggestionsTitle: "جرّب أن تسأل",
    inputLabel: "سؤالك",
    placeholder: "اسأل عن خبرة حاتم…",
    jdHint: "نصيحة: الصق إعلان وظيفة واسأل: «هل يناسب هذا الدور؟»",
    send: "إرسال",
    stop: "إيقاف",
    retry: "أعد المحاولة",
    newChat: "محادثة جديدة",
    close: "إغلاق المساعد",
    minimize: "تصغير",
    copy: "نسخ الإجابة",
    copied: "نُسخت",
    you: "أنت",
    assistant: "المساعد",
    thinking: "يفكّر…",
    charCount: "{count} من {max}",
    disclaimer: "قد تخطئ إجابات الذكاء الاصطناعي، فتحقّق من أي معلومة مهمة مع حاتم مباشرة.",
    privacy: "تُرسَل رسائلك إلى Gemini API من Google، وقد تستخدمها Google لتحسين خدماتها، فلا تشارك أي معلومات شخصية أو سرية.",
    contactPrompt: "هل تفضّل التحدث مع حاتم مباشرة؟",
    contactEmail: "راسله بالبريد",
    contactWhatsApp: "WhatsApp",
    feedback: {
      helpful: "مفيدة",
      notHelpful: "غير مفيدة",
      thanks: "شكرًا على ملاحظتك",
    },
    srNewReply: "ردّ جديد من المساعد",
    noscript: "يحتاج المساعد إلى JavaScript. ويمكنك التواصل مع حاتم عبر البريد الإلكتروني أو WhatsApp.",
    errors: {
      empty: "اكتب سؤالك أولًا.",
      tooLong: "الرسالة طويلة جدًا؛ يُرجى ألا يزيد عدد الأحرف على {max}.",
      network: "يبدو أنك غير متصل بالإنترنت. تحقّق من الاتصال وأعد المحاولة.",
      rateLimited: "أرسلت أسئلة كثيرة في وقت قصير. انتظر دقيقة ثم أعد المحاولة.",
      timeout: "استغرقت الإجابة وقتًا أطول مما ينبغي. أعد المحاولة.",
      server: "واجه المساعد مشكلة ولم يتمكن من الإجابة. أعد المحاولة، أو تواصل مع حاتم مباشرة.",
      unavailable: "المساعد غير متاح الآن، ويمكنك التواصل مع حاتم عبر البريد الإلكتروني أو WhatsApp.",
    },
  },

  contact: {
    eyebrow: "التواصل",
    title: "لنتحدث",
    lead: "هل تبحث عن قائد فريق ذكاء اصطناعي أو مهندس LLM أول، أو تخطط لمشروع؟ أسرع وسيلة للتواصل معي WhatsApp أو البريد الإلكتروني، ورسائل النموذج أدناه تصل إلى بريدي مباشرة.",
    localTime: "الساعة الآن {time} في القاهرة.",
    askFirst: { before: "أو", action: "اسأل مساعدي الذكي", after: "أولًا." },
    channels: {
      email: { title: "البريد الإلكتروني", action: "أرسل رسالة", or: "أو" },
      whatsapp: { title: "WhatsApp", action: "راسلني على WhatsApp" },
      linkedin: { title: "LinkedIn", action: "تواصل معي على LinkedIn" },
      github: { title: "GitHub", action: "اطّلع على شيفرتي" },
      vcard: { title: "أضف إلى جهات الاتصال", value: "احفظ بياناتي في هاتفك" },
      cv: { title: "السيرة الذاتية", action: "نزّل سيرتي الذاتية (PDF)" },
    },
    copyEmail: "نسخ عنوان البريد",
    emailCopied: "نُسخ عنوان البريد",
    // Round 7 (R7-32): no name in the visitor's mouth («حاتم» alone reads as a father's name), and an idiomatic verb.
    whatsappPrefill: "مرحبًا، تعرّفت عليك عبر موقع mohamedhatem.dev. ",
    whatsappAbout: "مرحبًا حاتم، أودّ الحديث معك عن {about}. (من mohamedhatem.dev)",
    emailAbout: "بخصوص {about} (mohamedhatem.dev)",
    emailSubject: "رسالة عبر موقع mohamedhatem.dev",
    form: {
      title: "أو أرسل رسالة",
      lead: "سأردّ عليك من {email}.",
      required: "مطلوب",
      optional: "اختياري",
      name: { label: "اسمك", placeholder: "" },
      email: { label: "البريد الإلكتروني", placeholder: "you@company.com", hint: "سأردّ على هذا العنوان." },
      company: { label: "الشركة", placeholder: "" },
      topic: {
        label: "موضوع الرسالة",
        placeholder: "اختر موضوعًا",
        options: {
          role: "فرصة عمل",
          project: "مشروع أو استشارة",
          collaboration: "محاضرة أو تعاون",
          other: "موضوع آخر",
        },
      },
      message: {
        label: "الرسالة",
        placeholder: "بضعة أسطر عن الدور أو المشروع…",
        hint: "عدد الأحرف: من {min} إلى {max}.",
      },
      honeypot: "اترك هذا الحقل فارغًا",
      turnstile: "هذا النموذج محمي بخدمة Cloudflare Turnstile.",
      noJs: "يحتاج النموذج إلى JavaScript للتحقق من الرسائل المزعجة؛ ومن دونه، راسلني على {email} أو عبر WhatsApp.",
      submit: "إرسال الرسالة",
      sending: "جارٍ الإرسال…",
    },
    errors: {
      summary: plural({
        zero: "لا توجد حقول تحتاج إلى تصحيح.",
        one: "يُرجى تصحيح حقل واحد أدناه.",
        two: "يُرجى تصحيح حقلين أدناه.",
        few: "يُرجى تصحيح {count} حقول أدناه.",
        many: "يُرجى تصحيح {count} حقلًا أدناه.",
        other: "يُرجى تصحيح {count} حقل أدناه.",
      }),
      nameRequired: "يُرجى كتابة اسمك.",
      nameTooLong: "يُرجى ألا يزيد عدد أحرف الاسم على {max}.",
      emailRequired: "يُرجى كتابة بريدك الإلكتروني.",
      emailInvalid: "يبدو أن عنوان البريد الإلكتروني غير صحيح. يُرجى التحقق منه، على غرار name@company.com.",
      companyTooLong: "يُرجى ألا يزيد عدد أحرف اسم الشركة على {max}.",
      topicRequired: "يُرجى اختيار موضوع.",
      messageRequired: "يُرجى كتابة رسالتك.",
      messageTooShort: "الرسالة قصيرة؛ يُرجى ألا يقل عدد الأحرف عن {min}.",
      messageTooLong: "الرسالة طويلة؛ يُرجى ألا يزيد عدد الأحرف على {max}.",
      turnstile: "لم يكتمل التحقق من الرسائل المزعجة. يُرجى الانتظار حتى يكتمل، ثم إعادة الإرسال.",
      rateLimited: "أُرسلت رسائل كثيرة في وقت قصير. يُرجى المحاولة بعد بضع دقائق.",
      server: "حدث خطأ ولم تُرسَل رسالتك. يمكنك مراسلتي على {email} أو عبر WhatsApp.",
      unavailable: "النموذج غير متاح الآن، ولم تُرسَل رسالتك. يمكنك مراسلتي بالبريد الإلكتروني أو عبر WhatsApp بدلًا منه:",
      network: "يبدو أنك غير متصل بالإنترنت، ولم تُرسَل رسالتك. يُرجى إعادة المحاولة.",
    },
    success: {
      title: "أُرسلت رسالتك",
      body: "شكرًا يا {name}، وصلت رسالتك إلى بريدي، وسأراسلك على {email}.",
      reference: "الرقم المرجعي: {ref}",
      again: "إرسال رسالة أخرى",
    },
  },

  cta: {
    whatsapp: "راسلني على واتساب",
    describe: "صِف مشروعك",
    cv: "اطّلع على سيرتي الذاتية",
    hiring: "تبحث عن قائد لفريقك؟ اطّلع على سيرتي الذاتية والأدوار التي أرحّب بها",
  },

  stages: {
    discover: { name: "الاستكشاف", text: "ما المشكلة، ومن يواجهها، وكيف تبدو الإجابة الصحيحة." },
    design: { name: "التصميم", text: "الشاشات والمحادثات، بالعربية والإنجليزية من البداية." },
    build: { name: "البناء", text: "الواجهة والخلفية والذكاء الاصطناعي وراءهما." },
    connect: { name: "الربط", text: "مستنداتك وقواعد بياناتك وتسجيل الدخول." },
    test: { name: "الاختبار", text: "أسئلة حقيقية إجاباتها معروفة، تُشغَّل قبل كل إصدار." },
    launch: { name: "الإطلاق", text: "النشر والمراقبة وإمكانية الرجوع." },
    handover: { name: "التسليم", text: "الشيفرة والتوثيق وجولة شرح." },
  },

  home: {
    proof: { label: "باختصار", years: "7 سنوات في البيانات والذكاء الاصطناعي", arabic: "العربية أولًا", tests: "399 حالة اختبار بلغتين، منها 248 بالعربية", delivery: "من التصميم إلى التسليم" },
    services: { eyebrow: "الخدمات", title: "ما الذي أبنيه لك؟", all: "كل الخدمات" },
    work: { eyebrow: "الأعمال", title: "منتجات مكتملة يمكنك الاطلاع عليها", all: "كل الأعمال", atGlobant: "بصفتي قائد فريق ذكاء اصطناعي في Globant" },
    thread: { eyebrow: "كيف أسلّم العمل", title: "شخص واحد يتولى العمل كله" },
    ask: { title: "جرّب مساعدًا الآن", lead: "هذا المساعد مما بنيته. اسأله ما قد يسأله عميل." },
    faq: { title: "أسئلة يطرحها العملاء" },
    guides: { title: "الأدلة", all: "كل الأدلة" },
    hiring: {
      title: "تبحث عن قائد لفريقك؟",
      lead: "خبراتي ومشاريعي المفتوحة ومهاراتي وتعليمي في صفحة واحدة.",
      experience: "الخبرات",
      projects: "المشاريع المفتوحة المصدر",
      skills: "المهارات",
      education: "التعليم والشهادات",
      openTo: "الأدوار التي أرحّب بها",
    },
  },

  servicePage: {
    fits: "يناسبك إذا",
    doesNotFit: "لا يناسبك إذا",
    deliverables: "ما الذي تحصل عليه",
    proof: "العمل الذي يستند إليه",
    steps: "كيف يسير العمل",
    needFromYou: "ما أحتاجه منك",
    costFactors: "ما الذي يغيّر المدة والتكلفة",
    faqs: "أسئلة",
    related: "ذات صلة",
    readCase: "اقرأ دراسة الحالة",
  },

  guidePage: {
    contents: "في هذا الدليل",
    updated: "حُدّث في {date}",
    ratesChecked: "رُوجعت الأسعار في {date}",
    sources: "المصادر",
    checked: "رُوجع في {date}",
    service: "الخدمة المرتبطة بهذا الدليل",
    next: "اقرأ بعد ذلك",
  },

  servicesHub: {
    title: "شات بوت ومساعدات ووكلاء ذكاء اصطناعي، من الفكرة إلى التسليم",
    lead: "الشات بوت يجيب عملاءك، والمساعد يجيب موظفيك من مستندات الشركة وبياناتها، والوكيل ينفّذ خطوات في أنظمتك. ابدأ من المشكلة التي لديك.",
  },

  guidesHub: {
    title: "أدلة عن الشات بوت والمساعدات الذكية",
    lead: "إجابات قصيرة بمصادرها عمّا تسأل عنه الشركات قبل البناء: كم التكلفة، وأي أسلوب يناسبها، وكيف يُختبر بالعربية.",
  },

  workIndex: {
    title: "أعمال محمد حاتم",
    lead: "عشر دراسات حالة: مساعدات ذكية، وأنظمة بحث وبيانات، ومنتجات ويب. تذكر كل منها ما كان مطلوبًا وما بُني ومصدر الحقائق.",
    groups: { ai: "المساعدات الذكية", data: "البحث والبيانات", web: "منتجات الويب" },
  },

  aboutPage: {
    title: "نبذة عن محمد حاتم",
    globant: "وهو قائد فريق ذكاء اصطناعي في Globant.",
    team: "الفريق المكوّن من 7 أعضاء هو فريق Globant، أما مشاريع العملاء فأنفّذها بنفسي.",
  },

  start: {
    title: "أخبرني بما تحتاجه في خمسة أسئلة",
    lead: "اختر خمس إجابات قصيرة فيصبح لديك ملخص ترسله عبر واتساب أو البريد. لا يُحفظ شيء، ولا يُرسل شيء قبل أن تضغط زر الإرسال.",
    questions: {
      need: "ماذا تحتاج؟",
      channel: "أين سيستخدمه الناس؟",
      source: "ما الذي ينبغي أن يعرفه؟",
      language: "بأي لغات؟",
      timing: "متى تحتاجه؟",
      critical: "سؤال لا يجوز أن يخطئ فيه (اختياري)",
    },
    draft: { title: "ملخص مشروعك", hint: "عدّل ما تشاء قبل الإرسال.", closest: "أقرب عمل", needFromYou: "ما سأحتاجه منك", costFactors: "ما الذي يغيّر المدة والتكلفة" },
    send: { whatsapp: "تابع على واتساب", email: "أرسله بالبريد", form: "استخدم نموذج التواصل" },
    noJs: "انسخ هذه الأسئلة إلى واتساب أو إلى رسالة بريد، وأجب عنها بكلماتك.",
  },

  demo: {
    title: "غيّر البيانات وشاهد الإجابة",
    label: "عرض ببيانات مُختلَقة وقواعد بسيطة في متصفحك، وليس نموذج ذكاء اصطناعي حيًا.",
  },

  calculator: {
    title: "حاسبة تكلفة واتساب",
    country: "عملاؤك في",
    replies: "عدد الردود في الشهر",
    result: "رسوم واتساب في الشهر",
    note: "رسوم واتساب وحدها، قبل نموذج الذكاء الاصطناعي ورسوم مزوّد الخدمة والضرائب.",
  },

  ledger: {
    title: "التسليم بالأدلة",
    lead: "سبع مراحل وثلاثة مشاريع. الخانة الفارغة تعني أنه لا يوجد دليل منشور عليها.",
    stage: "المرحلة",
    empty: "لا يوجد دليل منشور",
  },

  footer: {
    builtWith: "بُني الموقع بـAstro وTailwind CSS ويعمل على Cloudflare Workers، ويعتمد المساعد على Google Gemini.",
    sourceCode: "الشيفرة المصدرية",
    copyright: "© {year} محمد حاتم",
    lastUpdated: "آخر تحديث: {date}",
    backToTop: "العودة إلى الأعلى",
    summary: "قائد فريق ذكاء اصطناعي في Globant. أبني أنظمة وكيلية قائمة على النماذج اللغوية الكبيرة، وRAG، وخدمة النماذج، بالعربية والإنجليزية. أعمل عن بُعد من القاهرة.",
    columns: {
      site: "الموقع",
      elsewhere: "في مواقع أخرى",
      thisSite: "عن هذا الموقع",
    },
    changeTheme: "تغيير المظهر",
    privacy: "الخصوصية",
  },

  notFound: {
    code: "404",
    title: "هذه الصفحة غير موجودة",
    body: "ربما يكون الرابط قديمًا أو فيه خطأ. عُد إلى الصفحة الرئيسية، أو اسأل المساعد عمّا تبحث عنه.",
    home: "العودة إلى الرئيسية",
    ask: "اسأل المساعد",
    pathLabel: "المسار المطلوب",
  },

  privacy: {
    title: "الخصوصية",
    lead: "ما يجمعه هذا الموقع، وما لا يجمعه، وأين تذهب رسائلك. باختصار: لا ملفات تعريف ارتباط للتتبّع، ولا إعلانات، ولا ملفات شخصية عنك.",
    updated: "آخر تحديث: {date}",
    sections: {
      assistant: {
        title: "المساعد الذكي",
        body: [
          "تُرسَل أسئلتك من متصفحك إلى Cloudflare Worker الخاص بهذا الموقع، فيمرّر المحادثة (آخر بضع رسائل) إلى Gemini API من Google لكتابة الإجابة.",
          "يستخدم الموقع الخطة المجانية من Gemini API، وفي هذه الخطة قد تستخدم Google الرسائل التي تصلها لتحسين خدماتها، فيُرجى عدم مشاركة أي معلومات شخصية أو سرية في المحادثة.",
          "لا يسجّل الـWorker ما تكتبه ولا يحفظه، بل يسجّل إحصاءات مجهولة الهوية لتخطيط السعة: عدد الإجابات، ومدتها، وطول الرسائل، والنموذج الذي أجاب، ولغة الرد، والبلد؛ ولا يسجّل عنوان IP الخاص بك ولا نص رسالتك أبدًا.",
          "تُحفظ محادثتك في ذاكرة الجلسة في متصفحك حتى تبقى عند الانتقال بين الصفحات، وتُحذف حين تغلق علامة التبويب.",
        ],
      },
      contact: {
        title: "نموذج التواصل",
        body: [
          "عند إرسال النموذج، يصلني اسمك وبريدك الإلكتروني والشركة (إن كتبتها) والموضوع والرسالة عبر Cloudflare Email Routing، ويكون عنوانك هو عنوان الرد. ولا يحتفظ الموقع بنسخة منها، بل يكتفي بإحصاء أن رسالة أُرسلت.",
          "تفتح روابط WhatsApp والبريد الإلكتروني تطبيقاتك أنت، وما ترسله عبرها يخضع لسياسات تلك الخدمات.",
        ],
      },
      spam: {
        title: "الحماية من الرسائل المزعجة",
        body: [
          "يستخدم نموذج التواصل والمساعد خدمة Cloudflare Turnstile، التي تتحقق من أنك تستخدم متصفحًا حقيقيًا، وغالبًا دون أي اختبار ظاهر. وتعالج Cloudflare الإشارات اللازمة لهذا التحقق ولا تستخدمها للإعلانات. وتخضع الطلبات أيضًا لحدٍّ أقصى لكل عنوان IP، ولا يستخدم الموقع العنوان إلا لهذا العدّ ولا يسجّله.",
        ],
      },
      cookies: {
        title: "ملفات تعريف الارتباط والتخزين",
        body: [
          "لا توجد ملفات تعريف ارتباط للتتبّع أو الإعلانات. ولا يضع الموقع إلا ملفًا واحدًا، وذلك إن استخدمت المساعد: رمز جلسة قصير العمر يُنشأ بعد التحقق من الرسائل المزعجة (يدوم 30 دقيقة، وساعة واحدة على الأكثر، ولا يُرسَل إلا إلى نقطة المحادثة)، حتى لا يتكرر التحقق مع كل سؤال.",
          "يحمل هذا الملف بصمة رقمية تُحسب بمفتاح سري من نطاق شبكتك ومن متصفحك، ولا يحمل عنوان IP نفسه أبدًا؛ وتربط هذه البصمة الجلسة بهذا المتصفح، وتنتهي صلاحية الملف خلال ساعة.",
          "ويحفظ متصفحك أيضًا، في التخزين المحلي على جهازك، المظهر الذي اخترته، وما إذا أوقفت الحركة، وما إذا رأيت رسالة الترحيب من المساعد.",
        ],
      },
      analytics: {
        title: "الإحصاءات",
        body: [
          "تُحصى الزيارات عبر Cloudflare Web Analytics، التي لا تستخدم ملفات تعريف الارتباط، ولا تبني ملفًا شخصيًا عنك، ولا تتعقّبك من موقع إلى آخر.",
          "إذا حظر متصفحك شيئًا في صفحة ما بسبب سياسة الأمان في الموقع، فقد يرسل تقريرًا تلقائيًا، ولا يحتفظ الموقع منه إلا بعدد يبيّن القاعدة والصفحة، دون أي معلومة عنك.",
        ],
      },
      questions: {
        title: "أسئلة",
        body: ["راسلني على {email} لأي سؤال عن هذه الصفحة، أو لطلب حذف أي رسالة أرسلتها من بريدي."],
      },
    },
  },

  common: {
    copy: "نسخ",
    copied: "نُسخ",
    copyFailed: "تعذّر النسخ. حدّد النص وانسخه يدويًا.",
    close: "إغلاق",
    loading: "جارٍ التحميل…",
    showMore: "عرض المزيد",
    showLess: "عرض أقل",
  },

  seo: {
    ogFocus: ["الأنظمة الوكيلية", "RAG", "خدمة النماذج اللغوية"],
    ogClient: "مساعدا الهيئة السعودية للسياحة",
    ogCvSummary: "7\u00a0سنوات في البيانات والذكاء الاصطناعي: أنظمة وكيلية، وRAG، وخدمة النماذج ذاتية الاستضافة.",
  },

  pwa: {
    shortName: "محمد حاتم",
    description: "{name}، {headline}: أنظمة وكيلية قائمة على النماذج اللغوية الكبيرة، وRAG، وخدمة النماذج.",
    shortcuts: {
      ask: { name: "اسأل مساعدي الذكي", shortName: "اسأل المساعد" },
      cv: { name: "السيرة الذاتية" },
      contact: { name: "تواصل معي" },
    },
  },
};

export default ar;
