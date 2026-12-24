// Every word on screen, in both languages. Facts: content/profile.ts. *word* = gold.
export const COPY = {
  en: {
    intro: { kicker: "Mohamed Hatem  |  AI Team Lead at Globant", head: "Every job added *a node.*", sub: "7 years in data and AI, in one drawing." },
    mdp: { when: "2020", role: "SQL Developer", head: "It started with *data.*", sub: "SQL behind live payment systems." },
    emp: { when: "2022 to 2023", role: "Data Scientist", head: "*3,008+* sources, made one.", sub: "Data from real-estate developers, each in its own shape.", head2: "Then a search that *forgives typos.*", sub2: "It finds the right client, even when the name is misspelled." },
    tab: { when: "2023 to 2024", role: "Software Engineer", head: "The pipelines *behind the maps.*", sub: "Location data, from Saudi government sources to the screen." },
    ars: { when: "2023 to 2024", role: "AI Engineer", head: "*14 agents,* one assistant.", sub: "Millions of photos, videos and vectors, searchable by meaning." },
    wak: { when: "2024 to 2026", role: "Senior AI & MLOps Engineer", head: "6 agents, in *Arabic and English.*", sub: "A bilingual chatbot, running in production.", head2: "On models we *hosted ourselves.*", sub2: "Qwen, served with vLLM on A100 GPUs." },
    glo: { when: "2026 to today", role: "AI Team Lead", head: "One agent, *96 tools.*", sub: "Saudi Tourism Authority assistants. Nothing is booked until you say yes.", head2: "Today I lead *a team of 7.*", sub2: "With human approval and testing built in." },
    run: { head: "Put together, it *answers.*", sub: "Your question goes in. An answer comes out, with its sources." },
    can: { kicker: "What I can build for you", items: ["AI agents", "Chatbots in Arabic and English", "Answers from your own data", "Search that understands", "Private models on your servers", "Tested before every release"] },
    cta: { head: "What should we *build?*", url: "mohamedhatem.dev", sub: "WhatsApp  +20 114 207 0946" },
    node: { data: "data", retrieve: "retrieve", orchestrator: "orchestrator", guard: "guard", generate: "generate", rerank: "rerank", gpu: "GPU serving", tools: "tools", evaluate: "evaluate", query: "query", answer: "answer" },
    typo: ["Mohmad Hatim", "Mohamed Hatem"], ask: "Book this tour?", yes: "Yes", q: "Your question", a: "The answer", words: ["question", "answer", "search", "client", "report", "order"],
  },
  ar: {
    intro: { kicker: "محمد حاتم  |  قائد فريق ذكاء اصطناعي في Globant", head: "كل محطة أضافت *قطعة.*", sub: "7 سنوات في البيانات والذكاء الاصطناعي، في رسم واحد." },
    mdp: { when: "2020", role: "مطوّر SQL", head: "البداية كانت *البيانات.*", sub: "استعلامات SQL وراء أنظمة مدفوعات فعلية." },
    emp: { when: "2022 - 2023", role: "عالِم بيانات", head: "أكثر من *3,008* من المصادر في مكان واحد.", sub: "بيانات مطوّرين عقاريين، لكل منهم طريقته في كتابتها.", head2: "ثم بحث *يتسامح مع الأخطاء.*", sub2: "يجد العميل الصحيح حتى لو كُتب اسمه خطأً." },
    tab: { when: "2023 - 2024", role: "مهندس برمجيات", head: "خطوط البيانات *وراء الخرائط.*", sub: "بيانات مكانية، من جهات حكومية سعودية إلى الشاشة." },
    ars: { when: "2023 - 2024", role: "مهندس ذكاء اصطناعي", head: "*14 وكيلًا* في مساعد واحد.", sub: "ملايين الصور والفيديوهات والرسوم، تجدها بالمعنى." },
    wak: { when: "2024 - 2026", role: "مهندس أول ذكاء اصطناعي وMLOps", head: "6 وكلاء، *بالعربية والإنجليزية.*", sub: "شات بوت ثنائي اللغة يعمل في بيئة الإنتاج.", head2: "على نماذج *استضفناها بأنفسنا.*", sub2: "نماذج Qwen على وحدات A100 عبر vLLM." },
    glo: { when: "2026 - اليوم", role: "قائد فريق ذكاء اصطناعي", head: "وكيل واحد و*96 أداة.*", sub: "لمساعدَي الهيئة السعودية للسياحة. ولا يُنفَّذ حجز قبل موافقتك.", head2: "واليوم أقود *فريقًا من 7.*", sub2: "والموافقة البشرية والتقييم في صلب النظام." },
    run: { head: "وحين تجتمع القطع، *تجيب.*", sub: "يدخل سؤالك، وتخرج الإجابة ومعها مصادرها." },
    can: { kicker: "ما الذي أبنيه لك", items: ["وكلاء ذكاء اصطناعي", "شات بوت بالعربية والإنجليزية", "إجابات من بيانات شركتك", "بحث يفهم المعنى", "نماذج خاصة على خوادمك", "اختبار قبل كل إصدار"] },
    cta: { head: "ماذا *نبني معًا؟*", url: "mohamedhatem.dev", sub: "واتساب  \u2066+20 114 207 0946\u2069" },
    node: { data: "البيانات", retrieve: "استرجاع", orchestrator: "منسّق", guard: "حماية", generate: "توليد", rerank: "إعادة ترتيب", gpu: "تشغيل النماذج", tools: "الأدوات", evaluate: "تقييم", query: "السؤال", answer: "الإجابة" },
    typo: ["محمد خاتم", "محمد حاتم"], ask: "أحجز هذه الجولة؟", yes: "نعم", q: "سؤالك", a: "الإجابة", words: ["question", "answer", "search", "client", "report", "order"],
  },
};
// Pairs that float around the bilingual agents.
export const PAIRS = [["سؤال", "question"], ["إجابة", "answer"], ["بحث", "search"], ["عميل", "client"], ["تقرير", "report"], ["طلب", "order"]];
