/**
 * The hiring page (/hire/): one page with two doors, a project of the visitor's own or a role on their team.
 *
 * It answers what the other pages don't: has he done this before, how the work runs, when a freelancer, an agency or an
 * employee fits, and what is received at the end. The project form is /start/, the career is /about/, the table of one
 * engineer against an agency is on /services/; none of them is repeated here.
 *
 * Never written, because he hasn't said it (content/README.md, "Client pages"): prices or a minimum, hours, a start
 * date, a reply time, the kind of contract, support terms, who owns the code, payment, testimonials. Where a visitor
 * would ask, the page says that it is agreed before any work starts, and to ask. Text format and lengths are the ones of
 * ./services.ts; both languages have the same facts and the same ids, and the Arabic is written, not translated.
 */
import type { L10n, RoleId } from "./profile.ts";
import type { Faq, GuideSlug, NeedId, ServiceSlug } from "./services.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });

/** Work he did, as the answer to "can you do mine?": the page shows the logo, the company and the case behind it. */
export interface HireProof {
  /** The case study. */
  readonly case: string;
  /** The role it belongs to; null for the contract project. */
  readonly role: RoleId | null;
  /** What the reader is looking for, in their words. */
  readonly need: L10n;
  /** What he did there: facts of ./profile.ts only. */
  readonly did: L10n;
}

export interface HireWay {
  readonly id: "build" | "rescue" | "advise";
  readonly name: L10n;
  readonly text: L10n;
  /** Answers the first question of the project brief. */
  readonly need: NeedId;
  /** Shown once the service page is published. */
  readonly service?: ServiceSlug;
}

export interface HireStep {
  readonly id: "message" | "agree" | "first" | "tests" | "handover";
  readonly name: L10n;
  readonly you: L10n;
  readonly me: L10n;
}

export interface HireFit {
  readonly id: string;
  readonly when: L10n;
  readonly best: L10n;
  readonly why: L10n;
}

export interface HireItem {
  readonly id: string;
  readonly name: L10n;
  readonly text: L10n;
  readonly guide?: GuideSlug;
}

export const hire = {
  published: "2026-12-24",
  updated: "2026-12-24",
  meta: {
    title: l("Hire a Freelance AI Engineer in Egypt · Mohamed Hatem", "مهندس ذكاء اصطناعي مستقل لمشروعك · محمد حاتم"),
    description: l(
      "An AI engineer in Cairo for your project or your team: Arabic and English chatbots and agents, how we work, what you receive, and when an agency fits.",
      "وظّف مهندس ذكاء اصطناعي لمشروعك أو فريقك: شات بوت ووكلاء بالعربية والإنجليزية، وكيف نعمل معًا، وما الذي تستلمه، ومتى تكون الشركة أنسب لك.",
    ),
  },
  h1: l("A freelance AI engineer for your project, or a lead for your team", "مهندس ذكاء اصطناعي مستقل لمشروعك، أو قائد لفريقك"),
  answer: l(
    "I'm Mohamed Hatem, an AI engineer in Cairo and AI Team Lead at Globant. Alongside that job I take client projects: chatbots, agents and assistants in Arabic and English, from the first question to the handover. I work remotely, and have done so with teams in the Gulf and the US. Hiring for your own team? Start here too.",
    "أنا محمد حاتم، مهندس ذكاء اصطناعي في القاهرة وقائد فريق في Globant. وإلى جانب وظيفتي أنفّذ مشاريع للعملاء: شات بوت ووكلاء ومساعدات ذكية بالعربية والإنجليزية، من أول سؤال إلى التسليم. أعمل عن بُعد، وسبق أن عملت هكذا مع فرق في الخليج والولايات المتحدة. وإن كنت توظّف لفريقك، فهذه الصفحة لك أيضًا.",
  ),

  doors: {
    title: l("A project, or a role on your team?", "مشروع أم وظيفة في فريقك؟"),
    project: {
      name: l("I have a project", "لديّ مشروع"),
      text: l(
        "You need an AI product built, repaired or reviewed. Send two lines on WhatsApp, or answer five short questions and send the brief that the page writes from them.",
        "تريد بناء منتج يعمل بالذكاء الاصطناعي، أو إصلاح منتج قائم أو مراجعته. أرسل سطرين على واتساب، أو أجب عن خمسة أسئلة قصيرة، وأرسل الملخص الذي تكتبه الصفحة من إجاباتك.",
      ),
    },
    /** Its text is profile.basics.openTo.line: the roles, the arrangements and the notice period live there. */
    role: {
      name: l("I'm hiring for my team", "أوظّف لفريقي"),
      cv: l("Read my CV", "اقرأ سيرتي الذاتية"),
      email: l("Email me about the role", "راسلني بشأن الوظيفة"),
      /** What the email's subject says it is about. */
      subject: l("a role on our team", "وظيفة في فريقنا"),
      about: l("My career in full", "مسيرتي المهنية كاملة"),
    },
  },

  proof: {
    title: l("Have I done something like yours?", "هل سبق لي أن نفّذتُ مشروعًا مثل مشروعك؟"),
    lead: l("Find the line closest to your need. Each one opens its case study.", "ابحث عن السطر الأقرب إلى ما تحتاجه، ففي كل سطر رابط إلى دراسة الحالة."),
    items: [
      {
        case: "sta-tourism-assistants",
        role: "globant",
        need: l("Someone to lead the AI work and the team", "من يقود الفريق وهندسة الذكاء الاصطناعي"),
        did: l(
          "I lead a team of 7 and the AI engineering for the Saudi Tourism Authority's two assistants. Noura, the one for visitors, was accepted in the client's testing in September 2026.",
          "أقود فريقًا من 7 أعضاء وهندسة الذكاء الاصطناعي لمساعدَي الهيئة السعودية للسياحة. وقد اجتازت «نورة»، مساعدة الزوار، اختبار القبول لدى العميل في سبتمبر 2026.",
        ),
      },
      {
        case: "wakeb-bilingual-chatbot",
        role: "wakeb",
        need: l("A chatbot on models you host yourself", "شات بوت على نماذج تستضيفها بنفسك"),
        did: l(
          "I built a 6-agent chatbot in Arabic and English and ran it in production, on Qwen models served from A100 GPU servers that are monitored and restart by themselves.",
          "بنيت شات بوت من 6 وكلاء بالعربية والإنجليزية وشغّلته في بيئة الإنتاج، على نماذج Qwen تعمل على خوادم A100 مراقَبة تعيد تشغيل نفسها عند العطل.",
        ),
      },
      {
        case: "arabsstock-assistant",
        role: "arabsstock",
        need: l("One assistant for many jobs, or a search over a large library", "مساعد واحد لمهام كثيرة، أو بحث في مكتبة ضخمة"),
        did: l(
          "I built an assistant of 14 agents, and a search by meaning or by a similar picture across millions of photos, videos and graphics.",
          "بنيت مساعدًا من 14 وكيلًا، وبحثًا بالمعنى أو بصورة مشابهة في ملايين الصور ومقاطع الفيديو والرسومات.",
        ),
      },
      {
        case: "empoweromics-ml",
        role: "empoweromics",
        need: l("Predictions and sorting from your own records", "توقّعات وتصنيف من سجلاتك"),
        did: l(
          "I merged data from 3,008+ real-estate developers, then built models that place clients in 7 stages and send each WhatsApp message to the right one of 5 departments.",
          "دمجت بيانات أكثر من 3,008 من المطوّرين العقاريين، ثم بنيت نماذج تصنّف العملاء في 7 مراحل، وتوجّه كل رسالة واتساب إلى القسم الصحيح من 5 أقسام.",
        ),
      },
      {
        case: "tabaqat-gis",
        role: "tabaqat",
        need: l("Dependable data before any AI", "بيانات يُعتمد عليها قبل أي ذكاء اصطناعي"),
        did: l(
          "I designed and ran all of the company's data pipelines, including map data from Saudi government sources.",
          "صمّمت جميع خطوط البيانات في الشركة وأدرتها، ومنها بيانات خرائط من مصادر حكومية سعودية.",
        ),
      },
      {
        case: "almajed-sales-assistant",
        role: null,
        need: l("One engineer for a whole product, on contract", "مهندس واحد لمنتج كامل، بعقد"),
        did: l(
          "For Al Majed Oud, a Saudi house of oud and perfume, I was the only AI engineer: data, 9 agents, server, interface and cloud. It was tested on 399 questions, 248 of them in Arabic, and handed over in August 2026.",
          "في مشروع الماجد للعود، وهي دار سعودية للعود والعطور، كنت مهندس الذكاء الاصطناعي الوحيد: البيانات، و9 وكلاء، والخادم، والواجهة، والسحابة. واختُبر المساعد بـ399 سؤالًا، منها 248 بالعربية، وسُلِّم في أغسطس 2026.",
        ),
      },
    ] satisfies readonly HireProof[],
    more: l(
      "Need the website, shop or dashboard around it as well? I [build those too](/services/web-products/).",
      "تحتاج أيضًا إلى الموقع أو المتجر أو لوحة التحكم؟ [أبنيها كذلك](/services/web-products/).",
    ),
  },

  ways: {
    title: l("How do we work together?", "كيف نعمل معًا؟"),
    lead: l("A project starts in one of three ways.", "يبدأ المشروع بواحدة من ثلاث طرق."),
    items: [
      {
        id: "build",
        name: l("I build it", "أبنيه لك"),
        text: l(
          "You have a problem and no product yet. We agree on the first useful version, and I build it end to end.",
          "لديك مشكلة ولا يوجد منتج بعد. نتفق على أول نسخة نافعة، ثم أبنيها من البداية إلى النهاية.",
        ),
        need: "unsure",
      },
      {
        id: "rescue",
        name: l("I repair it", "أصلحه لك"),
        text: l(
          "You have a chatbot that shines in the demo and fails with real people. I read the conversations that went wrong, turn them into tests, and fix the causes in order.",
          "لديك شات بوت يبهر في العرض ويتعثر مع الناس. أقرأ المحادثات التي أخطأ فيها، وأحوّلها إلى اختبارات، ثم أعالج الأسباب بحسب أهميتها.",
        ),
        need: "quality",
        service: "llm-evaluation",
      },
      {
        id: "advise",
        name: l("I advise your team", "أساعد فريقك"),
        text: l(
          "Your developers build. I help with the parts that are easy to get wrong: search in your documents, permissions, tests in Arabic, and what to measure.",
          "يبني مبرمجوك المنتج، وأساعدهم في ما يسهل الخطأ فيه: البحث في المستندات، والصلاحيات، والاختبار بالعربية، وما ينبغي قياسه.",
        ),
        need: "advice",
        service: "ai-consulting",
      },
    ] satisfies readonly HireWay[],
    stepsTitle: l("From the first message to the handover", "من أول رسالة إلى التسليم"),
    you: l("You", "أنت"),
    me: l("Me", "أنا"),
    steps: [
      {
        id: "message",
        name: l("First message", "أول رسالة"),
        you: l("Two lines about the problem, and the one question it must never get wrong.", "سطران عن المشكلة، والسؤال الذي لا يجوز أن يخطئ فيه."),
        me: l("I read it myself. You hear what to build first, what I would need, and what would change the cost.", "أقرؤها بنفسي، وأخبرك بما نبنيه أولًا، وما أحتاجه منك، وما الذي يغيّر التكلفة."),
      },
      {
        id: "agree",
        name: l("Agreement", "الاتفاق"),
        you: l("One person who can decide.", "شخص واحد يملك القرار."),
        me: l("We settle the scope, the timing and the terms before any work starts.", "نحسم النطاق والمدة والشروط قبل أن يبدأ أي عمل."),
      },
      {
        id: "first",
        name: l("First version", "النسخة الأولى"),
        you: l("Access to the text or data, and real questions with their right answers.", "الوصول إلى النصوص أو البيانات، وأسئلة حقيقية مع إجاباتها الصحيحة."),
        me: l("One kind of question or one task, working on your own data, before the rest is built.", "نوع واحد من الأسئلة أو مهمة واحدة، تعمل على بياناتك أنت، قبل بناء البقية."),
      },
      {
        id: "tests",
        name: l("Tests", "الاختبار"),
        you: l("Read the answers and mark the wrong ones.", "تقرأ الإجابات وتحدد الخاطئ منها."),
        me: l("Every mistake becomes a test case, and a release goes out only after it passes its tests.", "أحوّل كل خطأ إلى حالة اختبار، ولا يُنشر إصدار قبل أن يجتاز اختباراته."),
      },
      {
        id: "handover",
        name: l("Handover", "التسليم"),
        you: l("One person who will look after it.", "شخص يتولى متابعة المنتج."),
        me: l("The product, its tests and its documentation, and a walkthrough with your people.", "المنتج واختباراته وتوثيقه، وجولة شرح مع فريقك."),
      },
    ] satisfies readonly HireStep[],
  },

  fit: {
    title: l("Freelancer, agency or employee?", "مهندس مستقل أم شركة أم موظف؟"),
    lead: l(
      "Sometimes the honest answer is someone else. The [services page](/services/#engineer-or-agency) compares one engineer with an agency, line by line.",
      "قد تكون الإجابة الصادقة: اختر غيري. وفي [صفحة الخدمات](/services/#engineer-or-agency) مقارنة بين مهندس واحد وشركة، بندًا بندًا.",
    ),
    caption: l("Your situation, and who fits it", "وضعك، ومن يناسبه"),
    head: [l("Your situation", "وضعك"), l("Who fits", "من يناسبك"), l("Why", "السبب")],
    rows: [
      {
        id: "one-product",
        when: l("One product with one owner, and AI at its centre", "منتج واحد له مسؤول واحد، والذكاء الاصطناعي في صميمه"),
        best: l("A freelancer", "مهندس مستقل"),
        why: l("You talk to the person who builds it, so nothing is lost on the way.", "تتحدث مع من يبنيه، فلا يضيع شيء في الطريق."),
      },
      {
        id: "unproven",
        when: l("An idea nobody has tested yet", "فكرة لم يجربها أحد بعد"),
        best: l("A freelancer, for a small first version", "مهندس مستقل، لنسخة أولى صغيرة"),
        why: l("You learn whether it works before you hire anyone or sign anything large.", "تعرف هل تنجح الفكرة قبل أن توظّف أحدًا أو توقّع عقدًا كبيرًا."),
      },
      {
        id: "many-parts",
        when: l("App, branding, campaign and content together", "تطبيق وهوية وحملة ومحتوى في وقت واحد"),
        best: l("An agency", "شركة"),
        why: l("Several people work at the same time, under one contract.", "يعمل عدة أشخاص معًا، بعقد واحد."),
      },
      {
        id: "on-call",
        when: l("Someone must answer the phone day and night", "لا بد من شخص يستجيب ليلًا ونهارًا"),
        best: l("An agency, or your own team", "شركة، أو فريقك أنت"),
        why: l("One person sleeps, travels and falls ill.", "الشخص الواحد ينام ويسافر ويمرض."),
      },
      {
        id: "core",
        when: l("AI is what your company sells, and it changes every week", "الذكاء الاصطناعي هو ما تبيعه شركتك، ويتغير كل أسبوع"),
        best: l("An employee", "موظف"),
        why: l("The knowledge should stay in the company. I am open to the right role: see \"I'm hiring for my team\" above.", "ينبغي أن تبقى المعرفة داخل شركتك. وأنا أرحّب بالوظيفة المناسبة، ولها قسم «أوظّف لفريقي» في أعلى الصفحة."),
      },
      {
        id: "ready-made",
        when: l("A ready-made tool already answers your customers well", "أداة جاهزة تجيب عملاءك إجابات جيدة"),
        best: l("Nobody", "لا أحد"),
        why: l("Keep the tool, and spend the money on something else.", "احتفظ بالأداة، وأنفق المال في غيرها."),
      },
    ] satisfies readonly HireFit[],
  },

  handover: {
    title: l("What do you receive at handover?", "ما الذي تستلمه عند التسليم؟"),
    lead: l(
      "The aim is simple: another engineer should be able to take over without calling me.",
      "الهدف بسيط: أن يستطيع مهندس آخر أن يكمل العمل من دون أن يتصل بي.",
    ),
    items: [
      {
        id: "product",
        name: l("The product and its code", "المنتج وشيفرته"),
        text: l("Running in the place we agreed on, whether that is a cloud account or a server in your building.", "يعمل في المكان الذي اتفقنا عليه، سواء كان حسابًا سحابيًا أو خادمًا في مقر شركتك."),
      },
      {
        id: "tests",
        name: l("The test set", "مجموعة الاختبار"),
        text: l(
          "Your questions with their right answers, and how to run them. Whoever changes the product next can check their work the same way.",
          "أسئلتك مع إجاباتها الصحيحة وطريقة تشغيلها، فيتحقق من عمله بها كل من يغيّر المنتج بعدي.",
        ),
      },
      {
        id: "runbook",
        name: l("The runbook", "دليل التشغيل"),
        text: l(
          "How to update the content, read the records and bring the service back after a failure, written for the person who will do it.",
          "كيف يُحدَّث المحتوى، وتُقرأ السجلات، وتعود الخدمة بعد العطل، مكتوبًا لمن سيقوم بذلك فعلًا.",
        ),
      },
      {
        id: "walkthrough",
        name: l("A walkthrough", "جولة شرح"),
        text: l("We go through all of it with your people, and they ask what the pages didn't answer.", "نمر على كل ما سبق مع فريقك، ويسألون عمّا لم تُجب عنه الصفحات."),
      },
    ] satisfies readonly HireItem[],
    example: l(
      "For Al Majed Oud, the handover also included a kit for the company's app team and a restore after failure that we had rehearsed: it took about 2 minutes. [Read that case](/work/almajed-sales-assistant/).",
      "وفي مشروع الماجد للعود شمل التسليم أيضًا حزمة ربط لفريق التطبيق في الشركة، واستعادة للخدمة بعد العطل جُرِّبت مسبقًا واستغرقت نحو دقيقتين. [اقرأ دراسة الحالة](/work/almajed-sales-assistant/).",
    ),
  },

  /** The ten questions of the testing guide ("Ask me the same ten"), answered in the same order. */
  ten: {
    title: l("Ten questions to ask any developer, and my answers", "عشرة أسئلة تطرحها على أي مطوّر، وإجاباتي عنها"),
    lead: l(
      "They come from the [guide to testing an Arabic chatbot](/guides/test-arabic-chatbot/#before-you-sign). Put them to everyone you are considering, and compare.",
      "هذه أسئلة [دليل اختبار الشات بوت العربي](/guides/test-arabic-chatbot/#before-you-sign). اطرحها على كل من تفكر في العمل معه، وقارن بين الإجابات.",
    ),
    items: [
      {
        id: "who",
        name: l("Who will build it, and can I talk to them?", "من سيبنيه؟ وهل أستطيع التحدث إليه؟"),
        text: l("I will. The person who answers your message is the person who writes the code.", "أنا. من يجيب عن رسالتك هو من يكتب الشيفرة."),
      },
      {
        id: "similar",
        name: l("Can I try something similar?", "هل أستطيع أن أجرب عملًا مشابهًا؟"),
        text: l(
          "Yes: the assistant on this website is one I built, so ask it something hard. The [Al Majed Oud case study](/work/almajed-sales-assistant/) shows how another one was tested.",
          "نعم. مساعد هذا الموقع من عملي، فاسأله سؤالًا صعبًا. وتجد في [دراسة حالة الماجد للعود](/work/almajed-sales-assistant/) كيف اختُبر مساعد آخر.",
        ),
      },
      {
        id: "data",
        name: l("Where do our texts and messages go?", "أين تذهب نصوصنا ورسائل عملائنا؟"),
        text: l(
          "Where your policy allows: a hosted model, your own cloud account or [your own servers](/services/private-arabic-ai/). We decide this first, because the design depends on it.",
          "إلى حيث تسمح سياسة شركتك: نموذج مستضاف، أو حسابك السحابي، أو [خوادمك أنت](/services/private-arabic-ai/). ونحسم هذا أولًا لأن التصميم كله يتوقف عليه.",
        ),
      },
      {
        id: "unknown",
        name: l("What does it do when it doesn't know?", "ماذا يفعل حين لا يعرف؟"),
        text: l("It says so, or it asks you what you meant. 64 of Al Majed Oud's test cases check exactly that.", "يصرّح بأنه لا يعرف، أو يسألك عمّا تقصد. و64 من حالات الاختبار لدى الماجد للعود تتحقق من هذا بالذات."),
      },
      {
        id: "arabic",
        name: l("How is Arabic tested, and by whom?", "كيف تُختبر العربية؟ ومن يختبرها؟"),
        text: l(
          "With questions written in Arabic, by me and by the people who answer your customers today. They know how your customers really write.",
          "بأسئلة مكتوبة بالعربية، أكتب بعضها ويكتب بعضها من يردّون على عملائك اليوم، فهم أعرف بطريقتهم في الكتابة.",
        ),
      },
      {
        id: "model",
        name: l("Which model, and can we change it?", "أي نموذج؟ وهل نستطيع تغييره؟"),
        text: l(
          "The one that passes your tests at a cost you accept. I have built on hosted models, and on Qwen models that we ran ourselves at Wakeb Data. To change it later, run the same tests on the new one first.",
          "النموذج الذي يجتاز اختباراتك بتكلفة تقبلها. وقد بنيت على نماذج مستضافة، وعلى نماذج Qwen شغّلناها بأنفسنا في Wakeb Data. ولتغييره لاحقًا، شغّل الاختبارات نفسها على النموذج الجديد أولًا.",
        ),
      },
      {
        id: "update",
        name: l("How do we update an answer?", "كيف نحدّث إجابة؟"),
        text: l(
          "You change the document or the record behind it, not the chatbot. How soon it shows is set with you: in Al Majed Oud's assistant, the day's sales arrived every 15 minutes.",
          "تغيّر المستند أو السجل الذي وراءها، لا الشات بوت نفسه. ونحدد معًا متى يظهر التغيير: ففي مساعد الماجد للعود كانت مبيعات اليوم تصل كل 15 دقيقة.",
        ),
      },
      {
        id: "own",
        name: l("Who owns the code, the accounts and the tests?", "من يملك الشيفرة والحسابات والاختبارات؟"),
        text: l("This belongs in our agreement, and we settle it before any work starts. Ask me in your first message.", "هذا مما نكتبه في اتفاقنا، ونحسمه قبل أن يبدأ أي عمل. اسألني عنه في رسالتك الأولى."),
      },
      {
        id: "receive",
        name: l("What do we receive at the end?", "ما الذي نستلمه في النهاية؟"),
        text: l("The four things [listed above](/hire/#handover).", "الأمور الأربعة [المذكورة أعلاه](/hire/#handover)."),
      },
      {
        id: "after",
        name: l("Who helps us after launch?", "من يساعدنا بعد الإطلاق؟"),
        text: l(
          "Ask me before we start, and we will agree on it with the other terms. Name one person on your side in any case: content goes out of date, and someone has to notice.",
          "اسألني قبل أن نبدأ، ونتفق على ذلك مع بقية الشروط. وحدّد على أي حال شخصًا من فريقك، فالمحتوى يتقادم ولا بد أن ينتبه إليه أحد.",
        ),
      },
    ] satisfies readonly HireItem[],
  },

  faqsTitle: l("More questions", "أسئلة أخرى"),
  faqs: [
    {
      id: "globant",
      q: l("You have a job at Globant. Can you take my project?", "تعمل في Globant، فهل تستطيع أن تأخذ مشروعي؟"),
      a: l(
        "Yes. I take client projects alongside my work at Globant, and they are separate from it: you work with me, not with Globant. The fair question is time. Put your date in the first message and ask me about it directly. If I can't meet it, I will say so then, because a late project costs you more than a different engineer does.",
        "نعم. أنفّذ مشاريع للعملاء إلى جانب عملي في Globant، وهي منفصلة عنه: تتعامل معي أنا لا مع Globant. ومن حقك أن تسأل عن الوقت، فاكتب موعدك في أول رسالة واسألني عنه صراحةً. وإن لم أستطع الالتزام به قلت لك ذلك قبل أن نبدأ، فالمشروع المتأخر يكلّفك أكثر مما يكلّفك اختيار مهندس آخر.",
      ),
    },
    {
      id: "countries",
      q: l("Can you work with companies in Dubai, Saudi Arabia or Europe?", "هل تستطيع العمل مع شركات في السعودية أو الإمارات أو أوروبا؟"),
      a: l(
        "Yes, remotely from Cairo. I have worked with teams in the Gulf and the US, in Arabic and English. In summer Cairo keeps the same time as Riyadh and is one hour behind Dubai; in winter add an hour to each. Berlin and Paris are one hour behind Cairo for nearly all of the year. So a time that suits us both is easy to find.",
        "نعم، عن بُعد من القاهرة. عملت مع فرق في الخليج والولايات المتحدة بالعربية والإنجليزية. وتوقيت القاهرة في الصيف هو توقيت الرياض، ويتأخر عن دبي ساعة واحدة، ويزيد الفرق ساعة في الشتاء. أما برلين وباريس فتتأخران عن القاهرة ساعة واحدة معظم السنة. ولذلك يسهل أن نجد وقتًا يناسبنا معًا.",
      ),
    },
    {
      id: "cost",
      q: l("What does it cost to hire you?", "كم تكلفة العمل معك؟"),
      a: l(
        "I publish no price, because the scope decides it: the systems to connect, the state of your content, the languages, who may see what, the channels and the care after launch. The [cost guide](/guides/ai-chatbot-cost/) explains these with public figures, and separates building from running. Send the brief and ask. The price is part of the terms, and we agree them before any work starts.",
        "لا أنشر سعرًا لأن النطاق هو الذي يحدده: الأنظمة المطلوب ربطها، وحالة المحتوى، واللغات، والصلاحيات، والقنوات، والعناية بعد الإطلاق. ويشرح [دليل التكلفة](/guides/ai-chatbot-cost/) هذه العوامل بأرقام منشورة، ويفصل بين تكلفة البناء وتكلفة التشغيل. أرسل الملخص واسألني، فالسعر جزء من الشروط التي نتفق عليها قبل أن يبدأ أي عمل.",
      ),
    },
    {
      id: "confidential",
      q: l("How do you treat confidential work?", "كيف تتعامل مع المشاريع السرية؟"),
      a: l(
        "My case studies show how: one of them shows its screens with demo data only. Please keep confidential details out of your first message and out of the chat on this site: a general description is enough to begin. If your company needs a signed confidentiality agreement, say so at the start, and we settle it with the other terms.",
        "دراسات الحالة هنا تبيّن ذلك، فواحدة منها تعرض شاشاتها ببيانات تجريبية فقط. ويُرجى ألا تكتب تفاصيل سرية في رسالتك الأولى ولا في محادثة هذا الموقع، فالوصف العام يكفي للبداية. وإن كانت شركتك تشترط اتفاقية سرية، فاذكر ذلك من البداية لنحسمه مع بقية الشروط.",
      ),
    },
  ] satisfies readonly Faq[],
} as const;
