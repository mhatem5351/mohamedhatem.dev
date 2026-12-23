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
  briefFrom: { en: "(From mohamedhatem.dev/start)", ar: "(من mohamedhatem.dev/start)" },
} as const satisfies Readonly<Record<string, L10n>>;
