/**
 * The request for proposals a buyer can copy (guide `chatbot-rfp-checklist`). Shown and copied from the same data
 * (site/src/components/demo/RfpTemplate.astro), so what is on the page is what lands in the document. `[…]` marks a
 * blank to fill in.
 */
import type { L10n } from "../profile.ts";

export interface RfpSection {
  readonly title: string;
  readonly lines: readonly string[];
}

export const rfpTemplate: { readonly en: readonly RfpSection[]; readonly ar: readonly RfpSection[] } = {
  en: [
    {
      title: "The job",
      lines: [
        "We are [company], and we want an assistant that helps [customers / staff] to [answer questions about orders / find a policy / file a request].",
        "Today this work is done by [who], and takes about [hours a week].",
        "The project succeeds if, three months after launch, [one number you can measure].",
        "Out of scope for this phase: [list].",
      ],
    },
    {
      title: "Users, channels and volume",
      lines: [
        "Channels: [website / WhatsApp / internal portal].",
        "Conversations a month: about [number], and [number] in the busiest hour.",
        "Languages: Arabic and English. The assistant answers in the language of the question, and understands the Arabic our customers write, including [dialects].",
      ],
    },
    {
      title: "Content and systems",
      lines: [
        "It answers from: [number] documents, [number] pages and [names of systems]. Samples are in Annex 2.",
        "Owner of the content on our side: [name, role]. Updates happen about [how often].",
        "Systems it reads from: [list, and whether each has an API].",
        "Actions it may take, each only after the user confirms: [list, or \"none\"].",
      ],
    },
    {
      title: "What it must never do",
      lines: [
        "Give a price, date or rule that isn't in our content or systems.",
        "Show one person's data to another.",
        "Answer about [subjects]. It gives the contact of [department] instead.",
        "Keep a person from reaching our staff when they ask to.",
      ],
    },
    {
      title: "Acceptance tests",
      lines: [
        "Annex 1 has [30] real questions with the answers we expect, in Arabic and English. Bidders run them on a demonstration built from the samples in Annex 2, and show us the results.",
        "Before launch the supplier runs a full set of at least [150] questions, agreed with us in writing. At least [95]% pass, and no answer about money, orders or personal data is wrong.",
        "The same set runs again before every later release. We receive the results and the set itself.",
      ],
    },
    {
      title: "Data",
      lines: [
        "Personal data involved: [none / names and phone numbers / other].",
        "State every service our text passes through, with the company, the country and how long it keeps the text.",
        "Our content and conversations are not used to train any model.",
        "Conversations are deleted after [period]. We can export and delete them ourselves.",
        "Our lawyer's conditions are in Annex 3.",
      ],
    },
    {
      title: "Ownership and handover",
      lines: [
        "Code written for this project, prompts, test cases and configuration belong to [company] once paid for. List anything that doesn't, with its licence.",
        "Cloud, model and messaging accounts are opened in our name.",
        "Handover includes: the source code, a guide to running it, a tested way to restore a backup, and [two] sessions with our team.",
      ],
    },
    {
      title: "Price: fill in every line",
      lines: [
        "Design, building and testing, one time: [amount].",
        "Each connected system, one time: [amount per system].",
        "AI model, a month, at [number] conversations: [amount], with the model's name and the tokens you assumed.",
        "Hosting, a month: [amount].",
        "Messaging fees, a month: [amount].",
        "Maintenance and support, a month: [amount], and what it includes.",
        "Licences, a year: [amount].",
        "The same table at three times the volume.",
      ],
    },
    {
      title: "What your offer must contain",
      lines: [
        "The names of the people who will do the work, and what each has built.",
        "One similar system we can try, or whose test results we can see.",
        "The results of the questions in Annex 1.",
        "A plan with dates, and what you need from us at each stage.",
        "What you would leave out of this request, and why.",
      ],
    },
    {
      title: "Dates",
      lines: ["Questions until [date]. All bidders receive every answer.", "Offers until [date]. Demonstrations [dates]. Decision [date].", "Contact: [name, email]."],
    },
  ],
  ar: [
    {
      title: "المهمة",
      lines: [
        "نحن [اسم الجهة]، ونريد مساعدًا يعين [العملاء / الموظفين] على [السؤال عن الطلبات / العثور على سياسة / تقديم طلب].",
        "يؤدي هذا العمل اليوم [من؟]، ويستغرق نحو [عدد] ساعة في الأسبوع.",
        "يُعدّ المشروع ناجحًا إذا تحقق بعد ثلاثة أشهر من الإطلاق [رقم واحد يمكن قياسه].",
        "خارج نطاق هذه المرحلة: [قائمة].",
      ],
    },
    {
      title: "المستخدمون والقنوات وحجم الاستخدام",
      lines: [
        "القنوات: [الموقع / واتساب / البوابة الداخلية].",
        "عدد المحادثات في الشهر نحو [عدد]، وفي أكثر الساعات ازدحامًا [عدد].",
        "اللغتان: العربية والإنجليزية. يجيب المساعد بلغة السؤال، ويفهم العربية كما يكتبها عملاؤنا، ومنها [اللهجات].",
      ],
    },
    {
      title: "المحتوى والأنظمة",
      lines: [
        "يجيب من: [عدد] مستندًا و[عدد] صفحة و[أسماء الأنظمة]. والعيّنات في الملحق 2.",
        "المسؤول عن المحتوى لدينا: [الاسم والوظيفة]. ويُحدَّث المحتوى [كم مرة؟].",
        "الأنظمة التي يقرأ منها: [قائمة، مع بيان هل لكل منها API].",
        "الإجراءات التي يجوز له تنفيذها، ولا يُنفَّذ أي منها إلا بعد تأكيد المستخدم: [قائمة، أو «لا شيء»].",
      ],
    },
    {
      title: "ما لا يجوز له أبدًا",
      lines: [
        "أن يذكر سعرًا أو موعدًا أو قاعدة ليست في محتوانا أو أنظمتنا.",
        "أن يعرض بيانات شخص على شخص آخر.",
        "أن يجيب عن [موضوعات]، بل يعطي وسيلة التواصل مع [الإدارة].",
        "أن يمنع أحدًا من الوصول إلى موظفينا حين يطلب ذلك.",
      ],
    },
    {
      title: "اختبارات القبول",
      lines: [
        "في الملحق 1 [30] سؤالًا حقيقيًا بالعربية والإنجليزية مع الإجابات التي نتوقعها. يشغّلها المتنافس على نموذج تجريبي مبني من عيّنات الملحق 2، ويعرض علينا النتائج.",
        "قبل الإطلاق يشغّل المورّد مجموعة كاملة لا تقل عن [150] سؤالًا نتفق عليها كتابةً. ويجب أن ينجح منها [95]% على الأقل، وألا تخطئ أي إجابة عن المال أو الطلبات أو البيانات الشخصية.",
        "تُشغَّل المجموعة نفسها قبل كل إصدار لاحق، ونتسلّم النتائج والمجموعة ذاتها.",
      ],
    },
    {
      title: "البيانات",
      lines: [
        "البيانات الشخصية التي يشملها المشروع: [لا شيء / أسماء وأرقام هواتف / غير ذلك].",
        "اذكروا كل خدمة يمر بها النص، مع اسم الشركة والدولة ومدة احتفاظها به.",
        "لا يُستخدم محتوانا ولا محادثاتنا في تدريب أي نموذج.",
        "تُحذف المحادثات بعد [مدة]، ونستطيع تصديرها وحذفها بأنفسنا.",
        "شروط مستشارنا القانوني في الملحق 3.",
      ],
    },
    {
      title: "الملكية والتسليم",
      lines: [
        "الشيفرة المكتوبة لهذا المشروع والتعليمات وحالات الاختبار والإعدادات ملك [اسم الجهة] بعد سداد قيمتها. واذكروا كل ما يُستثنى من ذلك مع رخصته.",
        "تُفتح حسابات السحابة والنموذج والرسائل باسمنا.",
        "يشمل التسليم: الشيفرة المصدرية، ودليل تشغيل، وطريقة مجرَّبة لاستعادة النسخة الاحتياطية، و[جلستين] مع فريقنا.",
      ],
    },
    {
      title: "السعر: املؤوا كل بند",
      lines: [
        "التصميم والبناء والاختبار، مرة واحدة: [المبلغ].",
        "ربط كل نظام، مرة واحدة: [المبلغ للنظام].",
        "نموذج الذكاء الاصطناعي شهريًا عند [عدد] محادثة: [المبلغ]، مع اسم النموذج وعدد الوحدات النصية (tokens) المفترض.",
        "الاستضافة شهريًا: [المبلغ].",
        "رسوم الرسائل شهريًا: [المبلغ].",
        "الصيانة والدعم شهريًا: [المبلغ]، وما الذي يشمله.",
        "التراخيص سنويًا: [المبلغ].",
        "الجدول نفسه عند ثلاثة أضعاف حجم الاستخدام.",
      ],
    },
    {
      title: "ما يجب أن يحتويه عرضكم",
      lines: [
        "أسماء من سينفذون العمل، وما بناه كل منهم.",
        "نظام مشابه نستطيع تجربته، أو نتائج اختباراته.",
        "نتائج أسئلة الملحق 1.",
        "خطة بتواريخ، وما تحتاجون إليه منا في كل مرحلة.",
        "ما الذي تحذفونه من هذا الطلب، ولماذا.",
      ],
    },
    {
      title: "المواعيد",
      lines: ["تُستقبل الأسئلة حتى [تاريخ]، وتصل كل إجابة إلى جميع المتنافسين.", "تُستقبل العروض حتى [تاريخ]. العروض التجريبية [تواريخ]. القرار [تاريخ].", "جهة الاتصال: [الاسم والبريد الإلكتروني]."],
    },
  ],
};

const l = (en: string, ar: string): L10n => ({ en, ar });
export const rfpWords = {
  title: l("Request for proposals: AI assistant for [company]", "كراسة شروط ومواصفات: مساعد ذكاء اصطناعي لصالح [اسم الجهة]"),
  copy: l("Copy the template", "نسخ النموذج"),
  copied: l("Template copied", "نُسخ النموذج"),
} as const;

/** The template as plain text: numbered sections, one line for each requirement (2.1, 2.2 …). */
export const rfpText = (loc: "en" | "ar"): string =>
  [rfpWords.title[loc], ...rfpTemplate[loc].map((s, i) => [`${i + 1}. ${s.title}`, ...s.lines.map((line, j) => `${i + 1}.${j + 1} ${line}`)].join("\n"))].join("\n\n") + "\n";
