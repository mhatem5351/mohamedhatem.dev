/**
 * Words the design needed that ./en.ts and ./ar.ts don't have yet: `{ en, ar }` pairs, edited together. The copy rules
 * of content/README.md apply here too.
 */
import type { L10n } from "../profile.ts";

export const extra = {
  /* ---- the project brief: one short sentence per answer, joined by site/src/lib/brief.ts ---- */
  briefHello: { en: "Hi Hatem, ", ar: "مرحبًا حاتم، " },
  briefNeedChatbot: { en: "I'd like a chatbot for our customers", ar: "أريد شات بوت لعملائنا" },
  briefNeedData: { en: "I'd like an assistant that answers from our documents or data", ar: "أريد مساعدًا يجيب من مستنداتنا أو بياناتنا" },
  briefNeedAgent: { en: "I'd like an AI agent that takes actions in our systems", ar: "أريد وكيل ذكاء اصطناعي ينفّذ المهام في أنظمتنا" },
  briefNeedPrivate: { en: "I'd like an AI assistant on our own servers", ar: "أريد مساعدًا ذكيًا يعمل على خوادمنا" },
  briefNeedSearch: { en: "I'd like a search that understands what people mean", ar: "أريد بحثًا يفهم ما يقصده المستخدمون" },
  briefNeedMl: { en: "I'd like predictions or a data pipeline built on our data", ar: "أريد نموذج توقّع أو خط بيانات مبنيًا على بياناتنا" },
  briefNeedQuality: { en: "I'd like you to test or fix an AI system we already have", ar: "أريد اختبار نظام ذكاء اصطناعي لدينا أو إصلاحه" },
  briefNeedAdvice: { en: "I'd like AI advice or training for our team", ar: "أريد استشارة أو تدريبًا لفريقنا في الذكاء الاصطناعي" },
  briefNeedWeb: { en: "I'd like a website, shop or dashboard", ar: "أريد موقعًا أو متجرًا أو لوحة تحكم" },
  briefNeedUnsure: { en: "I have a project in mind and I'd like your advice on what to build", ar: "لديّ مشروع وأودّ رأيك في الحل المناسب له" },
  briefLangAr: { en: ", in Arabic", ar: "، بالعربية" },
  briefLangEn: { en: ", in English", ar: "، بالإنجليزية" },
  briefLangBoth: { en: ", in Arabic and English", ar: "، بالعربية والإنجليزية" },
  briefLangOther: { en: ", in other languages as well", ar: "، وبلغات أخرى أيضًا" },
  briefChannelWebsite: { en: "People will use it on our website.", ar: "سيُستخدم على موقعنا الإلكتروني." },
  briefChannelWhatsapp: { en: "People will use it on WhatsApp.", ar: "سيُستخدم على واتساب." },
  briefChannelStaff: { en: "Our staff will use it.", ar: "سيستخدمه موظفونا." },
  briefChannelMobile: { en: "People will use it in a mobile app.", ar: "سيُستخدم في تطبيق جوال." },
  briefChannelUndecided: { en: "We haven't decided where people will use it.", ar: "لم نحدد بعد أين سيُستخدم." },
  briefSourceDocuments: { en: "It should know our documents.", ar: "مصدر معلوماته مستنداتنا." },
  briefSourceDatabase: { en: "It should know our database.", ar: "مصدر معلوماته قاعدة بياناتنا." },
  briefSourceCatalogue: { en: "It should know our product catalogue or website.", ar: "مصدر معلوماته قائمة منتجاتنا أو موقعنا." },
  briefSourceNone: { en: "We have no content ready yet.", ar: "لا يوجد محتوى جاهز لدينا بعد." },
  briefTimingSoon: { en: "Timing: soon.", ar: "الموعد: قريبًا." },
  briefTimingMonths: { en: "Timing: in the next few months.", ar: "الموعد: خلال الأشهر المقبلة." },
  briefTimingExploring: { en: "We're just exploring for now.", ar: "نحن في مرحلة الاستكشاف حاليًا." },
  briefCritical: { en: "It must never get this wrong:", ar: "سؤال لا يجوز أن يخطئ فيه:" },
  briefCopy: { en: "Copy the text", ar: "انسخ النص" },
  briefCopied: { en: "Brief copied", ar: "نُسخ الملخص" },
  briefRewrite: { en: "Write it again from my answers", ar: "أعد كتابته من إجاباتي" },
  briefCut: {
    en: "Your text is longer than a link can carry, so WhatsApp and email get a shortened one. Copy the text and paste it there instead.",
    ar: "النص أطول مما يتسع له الرابط، فسيصل إلى واتساب والبريد مختصرًا. انسخ النص والصقه هناك بدلًا من ذلك.",
  },
  briefFrom: { en: "(From mohamedhatem.dev/start)", ar: "(من mohamedhatem.dev/start)" },

  /* ---- the change-the-data demo (site/src/lib/grounded-demo.ts decides, these are its sentences) ---- */
  demoTable: { en: "The shop's data. Change any number.", ar: "بيانات المتجر. غيّر أي رقم." },
  demoProduct: { en: "Product", ar: "المنتج" },
  demoPrice: { en: "Price", ar: "السعر" },
  demoStock: { en: "In stock", ar: "المخزون" },
  demoAsk: { en: "Ask about it", ar: "اسأل عنها" },
  demoOwn: { en: "Your own question", ar: "سؤالك" },
  demoSend: { en: "Ask", ar: "اسأل" },
  demoReset: { en: "Restore the data", ar: "أعد البيانات الأصلية" },
  demoQ1: { en: "How much is the brass lamp?", ar: "بكم المصباح النحاسي؟" },
  demoQ2: { en: "What is our stock worth?", ar: "ما قيمة المخزون لدينا؟" },
  demoQ3: { en: "How much is the linnen towl?", ar: "بكم المصباخ النحاسى؟" },
  demoQ4: { en: "How much did we sell?", ar: "كم بعنا؟" },
  demoQ5: { en: "Who is our best customer?", ar: "من أفضل عميل لدينا؟" },
  demoPriceA: { en: "{name}: {price}.", ar: "{name}: {price}." },
  demoStockA: { en: "{name}: {stock} in stock.", ar: "{name}: بقي في المخزون {stock}." },
  demoLowestA: { en: "Lowest in stock: {names}, at {stock}.", ar: "الأقل في المخزون: {names}، والمتبقي {stock}." },
  demoValueA: { en: "The stock is worth {total}: each price times its quantity, added up.", ar: "قيمة المخزون {total}: كل سعر مضروبًا في كميته، ثم المجموع." },
  demoCorrected: { en: "I read your question as \u201c{name}\u201d.", ar: "فهمتُ أنك تقصد «{name}»." },
  demoPeriod: { en: "Which period do you mean: today, this month or this year? I won't guess.", ar: "أي فترة تقصد: اليوم أم هذا الشهر أم هذه السنة؟ لن أخمّن." },
  demoMissing: { en: "The table can't answer that. It only has products, prices and stock.", ar: "لا تكفي البيانات للإجابة عن هذا السؤال، ففي الجدول منتجات وأسعار ومخزون فقط." },
  demoNoProduct: { en: "I can't find that product in the table, so I won't guess.", ar: "لم أجد هذا المنتج في الجدول، ولن أخمّن." },
  demoNoRule: { en: "This small demo has only a few rules, and none fits that question. Try a product's price or stock.", ar: "قواعد هذا العرض الصغير قليلة، ولا تشمل هذا السؤال. اسأله عن سعر منتج أو مخزونه." },
  demoChecked: { en: "Every figure checked against the rows", ar: "كل رقم مطابق للجدول" },
  demoSource: { en: "From: {names}", ar: "المصدر: {names}" },
  demoAnswered: { en: "Answered", ar: "أجاب" },
  demoAsked: { en: "Asked back", ar: "سأل قبل أن يجيب" },
  demoDeclined: { en: "Declined", ar: "اعتذر" },
  demoNoJs: { en: "The demo needs JavaScript.", ar: "يحتاج هذا العرض إلى JavaScript." },

  /* ---- the WhatsApp calculator ---- */
  calcFree: { en: "The first 1,000 replies are free.", ar: "أول 1,000 رد مجانية." },
  /** Arabic: the rate is isolated, or its dollar sign lands on the wrong side. */
  calcSum: { en: "{charged} replies × {rate}", ar: "{charged} رد × \u2066{rate}\u2069" },

  /* ---- page furniture ---- */
  whatNext: { en: "What happens next", ar: "ما الخطوة التالية؟" },
  whatNextText: {
    en: "I read it myself and reply to you directly. We agree the scope, the timing and the terms together before any work starts.",
    ar: "أقرأ رسالتك بنفسي وأرد عليك مباشرة، ونتفق على نطاق العمل والمدة والشروط قبل أن نبدأ أي عمل.",
  },
  caseGot: { en: "What they got", ar: "ما الذي حصلوا عليه" },
  caseDelivered: { en: "How it was delivered and checked", ar: "كيف سُلِّم وكيف اختُبر" },
  caseBuilt: { en: "How it was built", ar: "كيف بُني" },
  caseHood: { en: "Under the hood", ar: "التفاصيل التقنية" },
  caseLike: { en: "Need something like this?", ar: "هل تحتاج إلى شيء مشابه؟" },
  aboutMore: { en: "More about me", ar: "المزيد عني" },
  enlarge: { en: "Enlarge", ar: "تكبير" },
} as const satisfies Readonly<Record<string, L10n>>;
