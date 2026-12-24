/**
 * The Arabic retrieval guides: which embedding model, and how to repair search in Arabic. Same rules as ../guides.ts.
 * Every figure of the test is read from its published results (./arabic-retrieval-results.ts), never typed here.
 */
import type { Guide } from "../guides.ts";
import type { L10n } from "../profile.ts";
import { MODELS, SYSTEM_NAMES } from "./arabic-retrieval-chart.ts";
import { arabicRetrievalDataset, f3, full, pct, results, score, system, typed, type Habit, type Setup } from "./arabic-retrieval-results.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });
const n = (x: number): string => x.toLocaleString("en-US");

/** The day the test ran and the sources were read. */
const TESTED = "2026-12-24";
const R = results.about.data;
const [WHERE_WITHOUT, WHERE_WITH] = results.natural.ayn!;
/** Share of questions with a right passage among the first five results: as written, and typed in a hurry. */
const found = (id: string, setup: Setup = "none"): string => pct(score(id, "hit5", setup)[0]);
const hurried = (id: string, setup: Setup = "none"): string => pct(typed(id, "phone", setup).found[1]);
const marked = (id: string, setup: Setup = "none"): string => pct(typed(id, "marks", setup).found[1]);
/** How far a model is behind the best one, compared question by question. */
const gap = (id: string): string => f3(Math.abs(results.behind.original[id]![0]));
const size = (id: string): string => `${(system(id).bytes! / 1e9).toFixed(1)} GB`;
/** What a habit takes from the score. */
const lost = (id: string, habit: Habit): string => f3(Math.abs(typed(id, habit).change[0]));
const best = (id: string): string => f3(score(id)[0]);

const reranked = (id: "bm25-stem" | "bge-m3") => {
  const r = results.rerank?.systems[id];
  if (!r) throw new Error("arabic-retrieval: the reranker's results are missing");
  return { before: pct(r.before.hit5[0]), after: pct(r.after.hit5[0]), score: [f3(r.before.ndcg10[0]), f3(r.after.ndcg10[0])] as const };
};
const AFTER_BM25 = reranked("bm25-stem");
const AFTER_BGE = reranked("bge-m3");

/** The table of models, best first, with what a buyer compares. */
const modelRows = (loc: "en" | "ar"): string[][] =>
  MODELS.map((id) => {
    const s = system(id);
    const [mean, low, high] = score(id);
    return [SYSTEM_NAMES[id][loc], f3(mean), `${f3(low)}–${f3(high)}`, found(id), hurried(id), `${(s.bytes! / 1e9).toFixed(1)} GB`, n(s.dimensions!), s.licence!.replace("-", " ")];
  });

/** Keyword search and BGE-M3, on questions as written, typed in a hurry and with vowel marks: as it is, cleaned, unified. */
const cleaningRows = (loc: "en" | "ar"): string[][] => {
  const cases = [
    { name: l("as written", "الأسئلة كما كُتبت"), share: found },
    { name: l("typed in a hurry", "مكتوبة على عجل"), share: hurried },
    { name: l("with vowel marks", "مع التشكيل"), share: marked },
  ];
  const keyword = l("BM25", "BM25");
  return [
    ...cases.map((c) => [`BGE-M3, ${c.name.en}`, `BGE-M3: ${c.name.ar}`, c.share("bge-m3"), c.share("bge-m3", "clean"), c.share("bge-m3", "both")]),
    ...cases.map((c) => [`${keyword.en}, ${c.name.en}`, `${keyword.ar}: ${c.name.ar}`, c.share("bm25-raw"), c.share("bm25-clean"), c.share("bm25-fold")]),
  ].map(([en, ar, ...rest]) => [loc === "en" ? en! : ar!, ...rest]);
};

const sources = (loc: "en" | "ar") =>
  [
    { label: l("The code, the exact versions and all the results of this test", "شيفرة الاختبار وإصداراته ونتائجه كاملة"), href: arabicRetrievalDataset.url },
    { label: l("MIRACL: the questions and the judgements", "MIRACL: الأسئلة والأحكام"), href: "https://huggingface.co/datasets/miracl/miracl" },
    { label: l("Pyserini: the published BM25 score on the full collection", "Pyserini: درجة BM25 المنشورة على المجموعة الكاملة"), href: "https://github.com/castorini/pyserini/blob/master/pyserini/2cr/miracl.yaml" },
    ...MODELS.map((id) => ({ label: l(`${SYSTEM_NAMES[id].en}: model page and licence`, `${SYSTEM_NAMES[id].ar}: صفحة النموذج ورخصته`), href: `https://huggingface.co/${system(id).repo!}` })),
    { label: l("jina-embeddings-v3: model page and licence, not tested", "jina-embeddings-v3: صفحة النموذج ورخصته، ولم يدخل الاختبار"), href: "https://huggingface.co/jinaai/jina-embeddings-v3" },
    { label: l("Sentence Transformers: which models are made for search", "Sentence Transformers: أي النماذج مصنوعة للبحث"), href: "https://www.sbert.net/docs/sentence_transformer/pretrained_models.html" },
    { label: l("The BGE-M3 paper, with the data it learned from", "ورقة BGE-M3 البحثية، وفيها البيانات التي تدرّب عليها"), href: "https://arxiv.org/abs/2402.03216" },
  ].map((s) => ({ label: s.label[loc], href: s.href, checked: TESTED }));
const ragSources = (loc: "en" | "ar") =>
  [
    { label: l("The code, the exact versions and all the results of my test", "شيفرة اختباري وإصداراته ونتائجه كاملة"), href: arabicRetrievalDataset.url },
    { label: l("Optimizing RAG Pipelines for Arabic (2025): ways of cutting documents, embedding models and rerankers", "دراسة Optimizing RAG Pipelines for Arabic من عام 2025: طرق التقسيم ونماذج التضمين وإعادة الترتيب"), href: "https://arxiv.org/abs/2506.06339" },
    { label: l("Elasticsearch: the Arabic analyser", "Elasticsearch: محلل اللغة العربية"), href: "https://www.elastic.co/docs/reference/text-analysis/analysis-lang-analyzer" },
    { label: l("Elasticsearch: reciprocal rank fusion", "Elasticsearch: دمج القوائم بحسب الترتيب"), href: "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion" },
    { label: l("gte-multilingual-reranker-base: model page and licence", "gte-multilingual-reranker-base: صفحة النموذج ورخصته"), href: "https://huggingface.co/Alibaba-NLP/gte-multilingual-reranker-base" },
  ].map((s) => ({ label: s.label[loc], href: s.href, checked: TESTED }));

export const retrievalGuides: readonly Guide[] = [
  {
    slug: "arabic-embedding-models",
    service: "company-data-assistants",
    relatedGuide: "arabic-rag",
    order: 5,
    published: true,
    publishedOn: TESTED,
    updated: TESTED,
    name: l("Arabic embedding models", "نماذج التضمين للعربية"),
    meta: {
      title: l("Best Embedding Model for Arabic: Nine Tested", "أفضل نموذج تضمين للعربية: اختبار تسعة نماذج"),
      description: l(
        "I tested nine open embedding models on 2,896 Arabic questions, then typed the questions the way people type. The scores, the losses, and what to choose.",
        "اختبرتُ تسعة نماذج تضمين مفتوحة على 2,896 سؤالًا عربيًا، ثم كتبتُ الأسئلة كما يكتبها الناس فعلًا. الدرجات، وما يضيع مع الكتابة السريعة، وأيها تختار.",
      ),
    },
    h1: l("Which embedding model works best for Arabic?", "ما أفضل نموذج تضمين للبحث بالعربية؟"),
    answer: l(
      `BGE-M3 came first of the nine open models I tested on ${n(R.questions)} Arabic questions, a little ahead of multilingual-e5-large and Arctic Embed. On a smaller server, multilingual-e5-base gives up little. Whichever you choose, remove vowel marks from the question first: with them, BGE-M3 found a right passage for ${marked("bge-m3")} of the questions instead of ${found("bge-m3")}.`,
      `جاء BGE-M3 أولًا بين تسعة نماذج مفتوحة اختبرتُها على ${n(R.questions)} سؤالًا عربيًا، وتقدّم قليلًا على multilingual-e5-large وArctic Embed. وعلى خادم أصغر يكفيك multilingual-e5-base بخسارة محدودة. وأيًا كان اختيارك فاحذف التشكيل من السؤال أولًا: فمع التشكيل وجد BGE-M3 فقرة صحيحة في ${marked("bge-m3")} من الأسئلة بدل ${found("bge-m3")}.`,
    ),
    card: l("Nine open models on 2,896 Arabic questions, as written and as people type them. Scores, losses, and a choice for each case.", "تسعة نماذج مفتوحة على 2,896 سؤالًا عربيًا، كما كُتبت وكما يكتبها الناس. الدرجات والخسائر، وما يناسب كل حالة."),
    body: {
      en: [
        { type: "h2", id: "result", text: "The result" },
        { type: "p", text: `An embedding model turns a text into a list of numbers, so that texts with the same meaning end up close together. Each model here had to find the answers to ${n(R.questions)} Arabic questions among ${n(R.passages)} passages of Arabic Wikipedia, with no help from keyword search.` },
        {
          type: "table",
          caption: "Nine open models, best first",
          head: ["Model", "Score", "95% interval", "Answer in the first five", "Typed in a hurry", "Size", "Numbers per text", "Licence"],
          numeric: [1, 2, 3, 4, 5, 6],
          rows: modelRows("en"),
          note: `The score is nDCG@10: 1 when every right passage is at the top, 0 when none is among the first ten. The interval shows how far it could move with another set of questions like these. In a hurry means no hamza, ه for ة, ى for ي and one typo in every question. Plain keyword search (BM25) scored ${best("bm25-raw")} on the same questions, and put an answer in the first five for ${found("bm25-raw")} of them.`,
        },
        { type: "p", text: `The gaps at the top are small. Compared question by question, multilingual-e5-large is ${gap("e5-large")} behind BGE-M3 and Arctic Embed ${gap("arctic-l-v2")}. That is more than chance, but your own documents could easily turn the order around. Typing matters more: when the same questions were typed in a hurry, every one of these models lost several times that.` },
        { type: "p", text: `The bottom is clear. The oldest model here, MiniLM, put an answer in the first five for ${found("minilm-l12")} of the questions, worse than plain keyword search. Its makers list it among the models for comparing sentences, not among those for search. If a tutorial gave you that model, replacing it is the largest single gain on this page.` },
        { type: "h2", id: "typing", text: "What everyday typing costs" },
        { type: "p", text: "Test questions are typed carefully. Yours are not. So I typed the same questions again with the habits you see in any Arabic chat, one habit at a time, and then several at once." },
        { type: "widget", id: "embedding-benchmark" },
        {
          type: "list",
          items: [
            `**Vowel marks break every model.** BGE-M3 went from a right passage in the first five for ${found("bge-m3")} of the questions to ${marked("bge-m3")}, and Arabic-Retrieval-v1.0 from ${found("arabic-retrieval")} to ${marked("arabic-retrieval")}.`,
            `**Letter habits cost a good model little.** Without hamza, BGE-M3 lost ${lost("bge-m3", "hamza")} of its score. Keyword search on the raw text lost ${lost("bm25-raw", "hamza")}.`,
            `**Typos and stray spaces cost more.** One typo in a question took ${lost("bge-m3", "typo")} from BGE-M3 and ${lost("arabic-retrieval", "typo")} from Arabic-Retrieval-v1.0. For these models, a space inside a word does more harm than a space missing between two.`,
            `**An English word is nearly free for a multilingual model.** One word in English cost BGE-M3 ${lost("bge-m3", "mixed")}, and the Arabic-only model ${lost("arabic-retrieval", "mixed")}.`,
          ],
        },
        { type: "h2", id: "cleaning", text: "What simple cleaning wins back" },
        {
          type: "table",
          caption: "How often a right passage was among the first five results",
          head: ["Search and questions", "Text as it is", "Marks and digits cleaned", "Letters unified too"],
          numeric: [1, 2, 3],
          rows: cleaningRows("en"),
          note: "Cleaning removes vowel marks and invisible characters and writes digits one way. Unifying also turns أ, إ and آ into ا, ى into ي and ة into ه, in the questions and in the passages.",
        },
        { type: "p", text: `Cleaning costs almost nothing and undoes the worst loss completely, so put it in front of any search. Unifying letters belongs to keyword search, where it turned ${hurried("bm25-raw")} into ${hurried("bm25-fold")} on hurried questions. For an embedding model it is a trade: a little gained on hurried questions, a little lost on careful ones, and every document indexed again.` },
        { type: "h2", id: "choose", text: "Which one to choose" },
        {
          type: "table",
          caption: "A starting point for each case",
          head: ["Your case", "Start with", "Why"],
          rows: [
            ["You want the best results", "BGE-M3", `First on careful questions and on hurried ones. ${size("bge-m3")}, MIT licence`],
            ["The server is small", "multilingual-e5-base", `Half the size of BGE-M3, and ${gap("e5-base")} behind it. MIT licence`],
            ["Your search engine can't use embeddings yet", "BM25 with letters unified, on pieces of words", `${hurried("bm25-pieces")} on hurried questions, against ${hurried("bm25-raw")} for the text as it is`],
            ["Your users mix in English words", "Any of the multilingual models", `One English word took ${lost("arabic-retrieval", "mixed")} from the Arabic-only model`],
          ],
        },
        { type: "p", text: "All nine may be used commercially: their pages give an Apache 2.0 or MIT licence. I left out models whose licence forbids that, such as jina-embeddings-v3." },
        { type: "h2", id: "method", text: "How I ran the test" },
        {
          type: "list",
          items: [
            `**Questions.** The Arabic development set of MIRACL, a public collection: ${n(R.questions)} questions written by native speakers, with passages that people judged right or wrong.`,
            `**Passages.** All ${n(R.judged)} judged passages, and ${n(R.drawn)} drawn at random from the other two million.`,
            "**Models.** Each one used as its own page describes, with the same limit of 512 tokens. MiniLM reads 128 at most.",
            `**Machine and date.** My own laptop, an Apple M5 Pro with 24 GB of memory, on 24 December 2026. It was doing other work at the time, so I publish no speeds.`,
            `**Checks.** My keyword search on the full collection of ${n(R.collection)} passages scored ${f3(full("bm25-stem"))}. The published figure is ${f3(results.checks.fullCollection.published.ndcg10)}.`,
          ],
        },
        { type: "p", text: "It is my own test, published here and not peer-reviewed, and no client's data is in it. The code, the exact model versions and all the results are public; the link is under Sources." },
        { type: "h2", id: "limits", text: "What it can't tell you" },
        {
          type: "list",
          items: [
            `**The scores are higher than on the full collection.** ${n(R.passages)} passages hide an answer less well than two million. The same keyword search scored ${best("bm25-stem")} here and ${f3(full("bm25-stem"))} there. What it lost to typos and spaces was almost the same in both.`,
            "**The questions suit these models.** They are formal questions about facts in Wikipedia, and some of the models, BGE-M3 and multilingual-e5-large among them, learned from other questions of the same collection. Contracts, chats and dialect are different.",
            "**The typing is made by rules.** Real messages mix the habits in their own way, and the program that added the vowel marks gets many of them wrong.",
            "**Only open models.** I didn't measure the paid ones, so I can't place them in this table.",
          ],
        },
        { type: "p", text: "So use the table to choose two candidates, and let your own questions decide between them. How to do that, and what to repair around the model, is in [Arabic RAG: why retrieval fails and how to fix it](/guides/arabic-rag/)." },
        {
          type: "sources",
          items: sources("en"),
        },
      ],
      ar: [
        { type: "h2", id: "result", text: "النتيجة" },
        { type: "p", text: `يحوّل نموذج التضمين النص إلى قائمة من الأرقام، فتتقارب النصوص التي تتشابه معانيها. وكان على كل نموذج هنا أن يجد إجابات ${n(R.questions)} سؤالًا عربيًا بين ${n(R.passages)} فقرة من ويكيبيديا العربية، من دون أي عون من البحث بالكلمات.` },
        {
          type: "table",
          caption: "تسعة نماذج مفتوحة، من الأفضل إلى الأضعف",
          head: ["النموذج", "الدرجة", "مجال الثقة 95%", "الإجابة بين أول خمس نتائج", "مع الكتابة على عجل", "الحجم", "الأرقام لكل نص", "الرخصة"],
          numeric: [1, 2, 3, 4, 5, 6],
          rows: modelRows("ar"),
          note: `الدرجة هي nDCG@10: تساوي 1 حين تتصدر الفقرات الصحيحة النتائج، وتساوي 0 حين لا تظهر أي منها بين أول عشر. ومجال الثقة يبيّن كم قد تتحرك الدرجة مع مجموعة أخرى من أسئلة كهذه. والكتابة على عجل هنا بلا همزات، وبهاء بدل التاء المربوطة، وبألف مقصورة بدل الياء، ومع خطأ مطبعي واحد في كل سؤال. أما البحث بالكلمات وحده، وهو BM25، فدرجته ${best("bm25-raw")} على الأسئلة نفسها، ووضع إجابة بين أول خمس نتائج في ${found("bm25-raw")} منها.`,
        },
        { type: "p", text: `الفروق في القمة صغيرة. فعند المقارنة سؤالًا بسؤال يتأخر multilingual-e5-large عن BGE-M3 بمقدار ${gap("e5-large")}، ويتأخر Arctic Embed بمقدار ${gap("arctic-l-v2")}. وهذا أكبر من أن يكون مصادفة، لكن مستنداتك أنت قد تقلب الترتيب. وطريقة الكتابة أهم من ذلك: فحين كُتبت الأسئلة نفسها على عجل خسر كل نموذج من هذه الثلاثة أضعاف هذا الفرق.` },
        { type: "p", text: `أما المؤخرة فواضحة. وضع MiniLM، وهو أقدم النماذج هنا، إجابة بين أول خمس نتائج في ${found("minilm-l12")} من الأسئلة، أي أقل من البحث بالكلمات وحده. ويضعه صانعوه بين نماذج مقارنة الجمل، لا بين نماذج البحث. فإن كان درس تعليمي قد أوصاك به، فاستبداله أكبر مكسب في هذه الصفحة.` },
        { type: "h2", id: "typing", text: "ماذا تكلّف الكتابة اليومية؟" },
        { type: "p", text: "تُكتب أسئلة الاختبارات بعناية، ولا يكتب عملاؤك بهذه العناية. لذلك كتبتُ الأسئلة نفسها مرة أخرى بالعادات التي تراها في أي محادثة عربية: عادة واحدة في كل مرة، ثم عدة عادات معًا." },
        { type: "widget", id: "embedding-benchmark" },
        {
          type: "list",
          items: [
            `**التشكيل يُربك كل النماذج.** كان BGE-M3 يضع فقرة صحيحة بين أول خمس نتائج في ${found("bge-m3")} من الأسئلة فنزل إلى ${marked("bge-m3")}، ونزل Arabic-Retrieval-v1.0 من ${found("arabic-retrieval")} إلى ${marked("arabic-retrieval")}.`,
            `**عادات الحروف لا تكلّف النموذج الجيد كثيرًا.** خسر BGE-M3 مع حذف الهمزة ${lost("bge-m3", "hamza")} من درجته، وخسر البحث بالكلمات في النص كما هو ${lost("bm25-raw", "hamza")}.`,
            `**الأخطاء المطبعية والمسافات الشاردة أغلى.** خطأ مطبعي واحد في السؤال أخذ ${lost("bge-m3", "typo")} من BGE-M3 و${lost("arabic-retrieval", "typo")} من Arabic-Retrieval-v1.0. والمسافة داخل الكلمة أشد ضررًا على هذه النماذج من مسافة ناقصة بين كلمتين.`,
            `**الكلمة الإنجليزية لا تكاد تؤثر في النموذج متعدد اللغات.** كلمة واحدة بالإنجليزية كلّفت BGE-M3 ${lost("bge-m3", "mixed")}، وكلّفت النموذج المخصص للعربية ${lost("arabic-retrieval", "mixed")}.`,
          ],
        },
        { type: "h2", id: "cleaning", text: "ماذا يستعيد التنظيف البسيط؟" },
        {
          type: "table",
          caption: "نسبة الأسئلة التي ظهرت لها فقرة صحيحة بين أول خمس نتائج",
          head: ["البحث والأسئلة", "النص كما هو", "بعد حذف التشكيل وتوحيد الأرقام", "وبعد توحيد الحروف أيضًا"],
          numeric: [1, 2, 3],
          rows: cleaningRows("ar"),
          note: "التنظيف يحذف التشكيل والمحارف الخفية ويكتب الأرقام بصورة واحدة. وتوحيد الحروف يحوّل أ وإ وآ إلى ا، ويحوّل ى إلى ي، ويحوّل ة إلى ه، في الأسئلة وفي الفقرات معًا.",
        },
        { type: "p", text: `لا يكاد التنظيف يكلّف شيئًا، وهو يمحو أكبر الخسائر كلها، فاجعله أول خطوة قبل أي بحث. أما توحيد الحروف فموضعه البحث بالكلمات، وقد رفع نسبته مع الأسئلة المكتوبة على عجل من ${hurried("bm25-raw")} إلى ${hurried("bm25-fold")}. وهو مع نموذج التضمين أخذ وعطاء: مكسب صغير في الأسئلة المكتوبة على عجل، وخسارة صغيرة في المكتوبة بعناية، وفهرسة كل المستندات من جديد.` },
        { type: "h2", id: "choose", text: "أيها تختار؟" },
        {
          type: "table",
          caption: "نقطة بداية لكل حالة",
          head: ["حالتك", "ابدأ بـ", "السبب"],
          rows: [
            ["تريد أفضل النتائج", "BGE-M3", `الأول مع الأسئلة المكتوبة بعناية ومع المكتوبة على عجل. حجمه ${size("bge-m3")}، ورخصته MIT`],
            ["الخادم صغير", "multilingual-e5-base", `نصف حجم BGE-M3، ويتأخر عنه بمقدار ${gap("e5-base")}. ورخصته MIT`],
            ["محرك البحث لديك لا يدعم التضمين بعد", "BM25 مع توحيد الحروف وتقطيع الكلمات إلى أجزاء", `${hurried("bm25-pieces")} مع الأسئلة المكتوبة على عجل، مقابل ${hurried("bm25-raw")} للنص كما هو`],
            ["مستخدموك يخلطون كلمات إنجليزية", "أي نموذج متعدد اللغات", `كلمة إنجليزية واحدة أخذت ${lost("arabic-retrieval", "mixed")} من درجة النموذج المخصص للعربية`],
          ],
        },
        { type: "p", text: "وكل النماذج التسعة يجوز استخدامها تجاريًا، فرخصها بحسب صفحاتها Apache 2.0 أو MIT. وتركتُ النماذج التي تمنع رخصتها ذلك، مثل jina-embeddings-v3." },
        { type: "h2", id: "method", text: "كيف أجريتُ الاختبار؟" },
        {
          type: "list",
          items: [
            `**الأسئلة.** القسم العربي من MIRACL، وهي مجموعة عامة: ${n(R.questions)} سؤالًا كتبها أهل اللغة، ومع كل سؤال فقرات حكم عليها أشخاص بأنها صحيحة أو خاطئة.`,
            `**الفقرات.** كل الفقرات التي صدر فيها حكم وعددها ${n(R.judged)}، ومعها ${n(R.drawn)} فقرة سُحبت عشوائيًا من المليونين الباقيين.`,
            "**النماذج.** استخدمتُ كل نموذج كما تشرح صفحته، وبحد واحد هو 512 رمزًا للنص. ولا يقرأ MiniLM أكثر من 128.",
            "**الجهاز والتاريخ.** حاسوبي المحمول، وهو Apple M5 Pro بذاكرة 24 GB، في 24 ديسمبر 2026. وكان يؤدي أعمالًا أخرى في الوقت نفسه، فلا أنشر أرقامًا للسرعة.",
            `**التحقق.** بلغت درجة بحثي بالكلمات في المجموعة الكاملة، وهي ${n(R.collection)} فقرة، ${f3(full("bm25-stem"))}، والرقم المنشور لها ${f3(results.checks.fullCollection.published.ndcg10)}.`,
          ],
        },
        { type: "p", text: "هذا اختباري الخاص، منشور هنا ولم يراجعه محكّمون، وليس فيه شيء من بيانات العملاء. والشيفرة وإصدارات النماذج والنتائج كلها منشورة، ورابطها في المصادر." },
        { type: "h2", id: "limits", text: "ما الذي لا يخبرك به هذا الاختبار؟" },
        {
          type: "list",
          items: [
            `**الدرجات أعلى منها في المجموعة الكاملة.** فالعثور على الإجابة بين ${n(R.passages)} فقرة أسهل منه بين مليونين: نال البحث بالكلمات نفسه ${best("bm25-stem")} هنا و${f3(full("bm25-stem"))} هناك. أما ما خسره بسبب الأخطاء المطبعية والمسافات فكان متقاربًا جدًا في الحالتين.`,
            "**الأسئلة في مصلحة هذه النماذج.** فهي أسئلة فصيحة عن معلومات في ويكيبيديا، وبعض النماذج، ومنها BGE-M3 وmultilingual-e5-large، تدرّب على أسئلة أخرى من المجموعة نفسها. والعقود والمحادثات واللهجات شيء آخر.",
            "**طرق الكتابة مصنوعة بقواعد.** فالرسائل الحقيقية تخلط هذه العادات بطريقتها، والبرنامج الذي أضاف التشكيل يخطئ في كثير منه.",
            "**نماذج مفتوحة فقط.** لم أقس النماذج المدفوعة، فلا أستطيع أن أضعها في هذا الجدول.",
          ],
        },
        { type: "p", text: "فاستعن بالجدول على اختيار نموذجين، ودع أسئلتك أنت تحكم بينهما. أما كيف تفعل ذلك، وما الذي تصلحه حول النموذج، ففي دليل [البحث في المستندات العربية](/guides/arabic-rag/)." },
        { type: "sources", items: sources("ar") },
      ],
    },
    faqs: [
      {
        id: "arabic-only",
        q: l("Is an Arabic-only model better than a multilingual one?", "هل النموذج المخصص للعربية أفضل من متعدد اللغات؟"),
        a: l(
          `Not in this test. The Arabic model I included, Arabic-Retrieval-v1.0, scored ${best("arabic-retrieval")}, below every multilingual model except the oldest, and it lost more when the questions had typos. It is one model, so this doesn't show that all Arabic-only models are weaker. It shows that “Arabic” in a model's name is not a reason to choose it. Test it beside a multilingual one.`,
          `ليس في هذا الاختبار. فالنموذج العربي الذي أدخلتُه، وهو Arabic-Retrieval-v1.0، نال ${best("arabic-retrieval")}، أقل من كل النماذج متعددة اللغات ما عدا أقدمها، وخسر أكثر منها حين كثرت الأخطاء المطبعية. وهو نموذج واحد، فلا يثبت ذلك ضعف كل النماذج المخصصة للعربية. لكنه يبيّن أن كلمة «عربي» في اسم النموذج لا تكفي لاختياره. فاختبره إلى جانب نموذج متعدد اللغات.`,
        ),
      },
      {
        id: "paid-services",
        q: l("Should I use a paid embedding service instead?", "هل أستخدم خدمة تضمين مدفوعة بدلًا منها؟"),
        a: l(
          "I haven't measured them, so I can't say how they compare. I can say what changes. With an open model the text stays on your server, and the version stays the same until you change it. With a service you have nothing to run, and your documents travel to another company. For confidential files, settle that question first. Then test both kinds with the same fifty questions.",
          "لم أقسها، فلا أستطيع مقارنتها بهذه النماذج. لكني أعرف ما الذي يتغير: مع النموذج المفتوح يبقى النص على خادمك، ولا يتبدل الإصدار إلا حين تبدّله أنت. ومع الخدمة المدفوعة لا تشغّل شيئًا بنفسك، لكن مستنداتك تنتقل إلى شركة أخرى. فإن كانت ملفاتك سرية فاحسم هذا السؤال أولًا، ثم اختبر النوعين بالأسئلة الخمسين نفسها.",
        ),
      },
      {
        id: "dimensions",
        q: l("What does the number of values per text change?", "ما أثر عدد الأرقام لكل نص؟"),
        a: l(
          "Storage and memory. A model that gives 1,024 numbers needs about 4 KB for each passage, so a million passages take about 4 GB before any index is built. One that gives 384 needs about 1.5 GB. For a few thousand company documents the difference is too small to matter, so choose by quality first. Look at this again when you are heading for a million passages.",
          "أثره في التخزين والذاكرة. فالنموذج الذي يعطي 1,024 رقمًا يحتاج إلى نحو 4 KB لكل فقرة، أي نحو 4 GB لمليون فقرة قبل بناء أي فهرس. والذي يعطي 384 رقمًا يحتاج إلى نحو 1.5 GB. ومع بضعة آلاف من مستندات الشركة لا يكاد الفرق يُذكر، فاختر بحسب الجودة أولًا، ثم عد إلى هذا السؤال حين تقترب من مليون فقرة.",
        ),
      },
      {
        id: "change-later",
        q: l("Can I change the model later?", "هل أستطيع تغيير النموذج لاحقًا؟"),
        a: l(
          "Yes, but every document has to be indexed again, because the numbers of two models can't be compared with each other. So keep the original texts, and write down the exact version of the model next to the index. Build the new index beside the old one, run your test questions on both, and switch only when the new one finds more. Then delete the old one.",
          "نعم، لكن عليك أن تفهرس المستندات كلها من جديد، لأن أرقام نموذجين لا تصح مقارنتها. فاحتفظ بالنصوص الأصلية، وسجّل مع الفهرس إصدار النموذج بالضبط. ابنِ الفهرس الجديد إلى جانب القديم، وشغّل أسئلة اختبارك على الاثنين، ولا تنتقل إلا إن وجد الجديد إجابات أكثر. وبعدها احذف القديم.",
        ),
      },
    ],
  },
  {
    slug: "arabic-rag",
    service: "company-data-assistants",
    relatedGuide: "arabic-embedding-models",
    order: 6,
    published: true,
    publishedOn: TESTED,
    updated: TESTED,
    name: l("Arabic RAG", "RAG بالعربية"),
    meta: {
      title: l("Arabic RAG: Why Retrieval Fails and How to Fix It", "البحث في المستندات العربية: لماذا يفشل وكيف تصلحه؟"),
      description: l(
        "Five fixes for search in Arabic documents, in the order to try them, with what each one changed in my test on 2,896 Arabic questions.",
        "خمس خطوات لإصلاح البحث في المستندات العربية، مرتبة بحسب ما تبدأ به، وما غيّرته كل خطوة في اختباري على 2,896 سؤالًا عربيًا.",
      ),
    },
    h1: l("Why does retrieval work in English and fail in Arabic, and how do you fix it?", "لماذا ينجح البحث في المستندات الإنجليزية ويتعثر في العربية؟ وكيف تصلحه؟"),
    answer: l(
      "Arabic search usually fails because question and document write the same word differently: أحمد or احمد, with or without vowel marks. Repair the text first. Then choose a strong multilingual embedding model: nothing else helped as much in my test. Add keyword search with a small vote, and rerank if the first search is weak. Measure after every step.",
      "يتعثر البحث بالعربية غالبًا لأن السؤال والمستند يكتبان الكلمة نفسها بطريقتين: أحمد واحمد، ومدرسة ومدرسه، وبالتشكيل ومن دونه. ابدأ بإصلاح النص، ثم اختر نموذج تضمين قويًا متعدد اللغات، فلم ينفع شيء في اختباري مثله. ثم أضف البحث بالكلمات بصوت صغير، وأعد ترتيب النتائج إن كان البحث الأول ضعيفًا. وقِس بعد كل خطوة.",
    ),
    card: l("Why search misses in Arabic, and five fixes in the order to try them, with what each one gained.", "لماذا يخطئ البحث بالعربية، وخمس خطوات لإصلاحه بالترتيب، وما أضافته كل خطوة."),
    body: {
      en: [
        { type: "h2", id: "where-it-breaks", text: "Where Arabic search breaks" },
        { type: "p", text: "Search compares a question with a text. In English, two people almost always type a word the same way. In Arabic they often don't, and a reader would hardly notice:" },
        {
          type: "list",
          items: [
            "**Letters that stand in for each other.** أ becomes ا, ة becomes ه, and ي and ى change places, above all on a phone.",
            "**Vowel marks.** To a computer, مَدْرَسَة and مدرسة are two different words.",
            "**Words stuck together.** «والمدرسة» is one written word that holds three: and, the, school.",
            "**Two scripts.** The same person is محمد in one system and Mohamed or Muhammad in another.",
          ],
        },
        { type: "p", text: `These habits are everywhere. Native speakers wrote the ${n(R.questions)} questions I tested with, and “where” appears in them as أين ${WHERE_WITH} times and as اين ${WHERE_WITHOUT} times.` },
        { type: "p", text: `They are also expensive. Keyword search on the text as it is put a right passage among its first five results for ${found("bm25-raw")} of the questions. Then I typed them the way people type in a hurry, with no hamza, ه for ة, ى for ي and one typo in each, and it managed ${hurried("bm25-raw")}. How the test was run, and its limits, are in [Which embedding model works best for Arabic?](/guides/arabic-embedding-models/)` },
        { type: "h2", id: "order", text: "What to try, in order" },
        {
          type: "table",
          caption: "Five steps, and how often a right passage was among the first five results",
          head: ["Step", "What it repairs", "What it changed in my test"],
          rows: [
            ["1. Repair the text", "Letters that stand in for each other, vowel marks, digits", `Hurried questions, keyword search: ${hurried("bm25-raw")} → ${hurried("bm25-fold")}`],
            ["2. Choose a strong embedding model", "The same idea in other words", `Hurried questions, BGE-M3 instead: ${hurried("bge-m3")}`],
            ["3. Add keyword search, with a small vote", "Typos, names, codes", `Hurried questions, BGE-M3 with it: ${hurried("bge-m3+pieces-light")}`],
            ["4. Rerank, if the first search is weak", "The right passage, found but too low", `Careful questions, after keyword search: ${AFTER_BM25.before} → ${AFTER_BM25.after}. After BGE-M3: no gain`],
            ["5. Cut documents at sentence ends", "Answers cut in half", "Not in my test"],
          ],
        },
        { type: "h2", id: "repair", text: "Step 1: repair the text" },
        { type: "p", text: "There are two repairs, and they belong in different places." },
        {
          type: "list",
          items: [
            "**Clean the text, for every search.** Remove vowel marks, the stretching line in «مـدرسة» and invisible characters, and write digits one way.",
            "**Unify the letters, for keyword search.** أ, إ and آ become ا, ى becomes ي, and ة becomes ه, in the questions and the documents alike. Elasticsearch has an Arabic analyser that does this, but you have to select it.",
          ],
        },
        { type: "p", text: `Cleaning is the cheapest gain in this guide. With full vowel marks on the question, BGE-M3 found a right passage for ${marked("bge-m3")} of the questions instead of ${found("bge-m3")}. Cleaning the question brought it back to ${marked("bge-m3", "clean")}.` },
        { type: "p", text: `Unifying letters for an embedding model is a trade. With questions and passages both unified, BGE-M3 went from ${hurried("bge-m3")} to ${hurried("bge-m3", "both")} on hurried questions, but its score on careful ones slipped from ${f3(score("bge-m3")[0])} to ${f3(score("bge-m3", "ndcg10", "both")[0])}. Never do it on one side only: with just the questions unified, every model in my test scored lower.` },
        { type: "h2", id: "two-searches", text: "Steps 2 and 3: a strong model first, then keyword search" },
        { type: "p", text: "An embedding model finds the passage that means the same. Keyword search finds the one with the same name, code or number. At Wakeb I ran both, vectors and BM25 (the usual keyword method), for a [bilingual chatbot](/work/wakeb-bilingual-chatbot/), and a language model put the results in order." },
        { type: "p", text: "The two lists are merged by rank: each passage gets points for its place in each list. In my test, two details decided whether that helped:" },
        {
          type: "list",
          items: [
            `**Give keyword search a small vote.** With equal votes the mix scored ${best("bge-m3+pieces")}, well below BGE-M3 alone at ${best("bge-m3")}. With 0.3 of a vote it scored ${best("bge-m3+pieces-light")}, and it beat the model alone on hurried questions: ${f3(typed("bge-m3+pieces-light", "phone").score)} against ${f3(typed("bge-m3", "phone").score)}.`,
            `**Search pieces of words, not only whole words.** A typo spoils a word, but only a few of its three-letter pieces. On hurried questions, keyword search on pieces found a right passage for ${hurried("bm25-pieces")}, against ${hurried("bm25-fold")} on whole words. The price is a larger index.`,
          ],
        },
        { type: "p", text: `So beside a strong model, keyword search adds little on questions like these. It adds more to a weaker one: multilingual-e5-base improved on careful questions too, from ${best("e5-base")} to ${best("e5-base+pieces-light")}. And encyclopedia questions hold few of the things keyword search is for, such as contract numbers, product codes and names no model has seen. If your users search for those, keep it.` },
        { type: "h2", id: "rerank", text: "Step 4: rerank, if the first search is weak" },
        { type: "p", text: `A reranker is a slower model that reads the question and a passage together, so it only gets a short list. At Wakeb mine was a language model. For this test I gave a small open one, gte-multilingual-reranker-base, the first 20 results for ${n(results.rerank!.questions)} of the questions.` },
        { type: "p", text: `After keyword search it was a great help: a right passage reached the first five for ${AFTER_BM25.after} of the questions instead of ${AFTER_BM25.before}. After BGE-M3 it gained nothing: ${AFTER_BGE.score[1]} against ${AFTER_BGE.score[0]} without it, a difference that could be chance. A 2025 study of Arabic question answering, with another reranker, saw its overall score rise from 71.0 to 74.2. So measure yours before you pay for the extra wait.` },
        { type: "h2", id: "chunks", text: "Step 5: cut documents where sentences end" },
        { type: "p", text: "I didn't measure this one. A 2025 study did, on six Arabic question sets: cutting at the ends of sentences scored 74.8 on average, against 69.4 for pieces of a fixed length and 66.9 for cutting by meaning. Arabic makes it harder than it sounds, because many texts use commas where English would use a full stop, so set a maximum length as well. Keep the document's title and the section heading with every piece: a passage that says “the fee is 200” is useless without them." },
        { type: "h2", id: "names", text: "Names need a search of their own" },
        { type: "p", text: "Models know how Cairo is written in both scripts. They don't know your customers. For [Al Majed Oud's sales assistant](/work/almajed-sales-assistant/) I indexed names in Arabic and in Latin spelling, and searched them with BGE-M3's vectors and with sparse vectors, merged by rank. That search settles who is meant, and only then does the assistant ask the database. Don't mix names with your documents: a name is short, and in a long passage it hardly moves the vector." },
        { type: "h2", id: "measure", text: "Test the search before you test the answers" },
        { type: "p", text: "If the right passage isn't among the results, no language model can answer from it. So give the search a test of its own:" },
        {
          type: "list",
          ordered: true,
          items: [
            "Take 50 questions from your real messages. Don't correct their spelling.",
            "For each one, note the passage that answers it.",
            "Count how often that passage is among the first five results.",
            "Change one thing, and count again.",
            "Keep the list, and run it before every release.",
          ],
        },
        { type: "p", text: "The answers need their own test after that: [how to test an Arabic chatbot](/guides/test-arabic-chatbot/) has a sheet you can copy." },
        { type: "sources", items: ragSources("en") },
      ],
      ar: [
        { type: "h2", id: "where-it-breaks", text: "أين يتعثر البحث بالعربية؟" },
        { type: "p", text: "البحث مقارنة بين سؤال ونص. وفي الإنجليزية يكتب شخصان الكلمة نفسها بالطريقة نفسها في أغلب الأحوال. أما في العربية فكثيرًا ما يختلفان، ولا يكاد القارئ يلاحظ:" },
        {
          type: "list",
          items: [
            "**حروف يحل بعضها محل بعض.** تصير أ ألفًا بلا همزة، وتصير ة هاءً، وتتبادل ي وى موقعيهما، ولا سيما في الكتابة على الهاتف.",
            "**التشكيل.** مَدْرَسَة ومدرسة كلمتان مختلفتان عند الحاسوب.",
            "**كلمات متصلة.** «والمدرسة» كلمة واحدة في الكتابة، وفيها ثلاث: واو العطف وأل التعريف والمدرسة.",
            "**كتابتان للاسم.** الشخص نفسه محمد في نظام، وMohamed أو Muhammad في نظام آخر.",
          ],
        },
        { type: "p", text: `وهذه العادات في كل مكان. فالأسئلة التي اختبرتُ بها، وعددها ${n(R.questions)}، كتبها أهل اللغة أنفسهم، ومع ذلك وردت فيها «أين» ${WHERE_WITH} مرة و«اين» بلا همزة ${WHERE_WITHOUT} مرة.` },
        { type: "p", text: `وثمنها كبير. فقد وضع البحث بالكلمات، والنص كما هو، فقرة صحيحة بين أول خمس نتائج في ${found("bm25-raw")} من الأسئلة. ثم كتبتُ الأسئلة نفسها كما يكتب المستعجل: بلا همزات، وبهاء بدل التاء المربوطة، وبألف مقصورة بدل الياء، ومع خطأ مطبعي واحد، فنزلت النسبة إلى ${hurried("bm25-raw")}. وتجد طريقة الاختبار وحدوده في دليل [أفضل نموذج تضمين للعربية](/guides/arabic-embedding-models/).` },
        { type: "h2", id: "order", text: "بماذا تبدأ؟" },
        {
          type: "table",
          caption: "خمس خطوات، ونسبة الأسئلة التي ظهرت لها فقرة صحيحة بين أول خمس نتائج",
          head: ["الخطوة", "ما تصلحه", "ما غيّرته في اختباري"],
          rows: [
            ["1. أصلح النص", "الحروف التي يحل بعضها محل بعض، والتشكيل، والأرقام", `أسئلة على عجل، البحث بالكلمات: من ${hurried("bm25-raw")} إلى ${hurried("bm25-fold")}`],
            ["2. اختر نموذج تضمين قويًا", "المعنى نفسه بكلمات أخرى", `أسئلة على عجل، BGE-M3 بدل الكلمات: ${hurried("bge-m3")}`],
            ["3. أضف البحث بالكلمات بصوت صغير", "الأخطاء المطبعية والأسماء والرموز", `أسئلة على عجل، BGE-M3 ومعه الكلمات: ${hurried("bge-m3+pieces-light")}`],
            ["4. أعد ترتيب النتائج إن كان البحث الأول ضعيفًا", "فقرة صحيحة وُجدت لكنها متأخرة", `أسئلة مكتوبة بعناية، بعد البحث بالكلمات: من ${AFTER_BM25.before} إلى ${AFTER_BM25.after}. وبعد BGE-M3 لا مكسب`],
            ["5. قسّم المستند عند نهايات الجمل", "إجابات انقسمت نصفين", "ليست في اختباري"],
          ],
        },
        { type: "h2", id: "repair", text: "الخطوة 1: أصلح النص" },
        { type: "p", text: "الإصلاح نوعان، ولكل منهما موضعه." },
        {
          type: "list",
          items: [
            "**نظّف النص، لكل أنواع البحث.** احذف التشكيل، والتطويل كما في «مـدرسة»، والمحارف الخفية، واكتب الأرقام بصورة واحدة.",
            "**وحّد الحروف، للبحث بالكلمات.** حوّل أ وإ وآ إلى ا، وحوّل ى إلى ي، وحوّل ة إلى ه، في الأسئلة والمستندات معًا. وفي Elasticsearch محلل للعربية يفعل ذلك، لكن عليك أن تختاره بنفسك.",
          ],
        },
        { type: "p", text: `والتنظيف أرخص مكسب في هذا الدليل. فحين كُتبت الأسئلة بتشكيل كامل وجد BGE-M3 فقرة صحيحة في ${marked("bge-m3")} منها بدل ${found("bge-m3")}، وبعد حذف التشكيل من السؤال عادت النسبة إلى ${marked("bge-m3", "clean")}.` },
        { type: "p", text: `أما توحيد الحروف لنموذج التضمين فمكسب من جهة وخسارة من أخرى. حين وحّدتُها في الأسئلة والفقرات معًا ارتفعت نسبة BGE-M3 مع الأسئلة المكتوبة على عجل من ${hurried("bge-m3")} إلى ${hurried("bge-m3", "both")}، لكن درجته مع الأسئلة المكتوبة بعناية نزلت من ${f3(score("bge-m3")[0])} إلى ${f3(score("bge-m3", "ndcg10", "both")[0])}. ولا تفعل ذلك في جهة واحدة أبدًا: فحين وحّدتُ حروف الأسئلة وحدها نزلت درجة كل نموذج في اختباري.` },
        { type: "h2", id: "two-searches", text: "الخطوتان 2 و3: نموذج قوي أولًا، ثم البحث بالكلمات" },
        { type: "p", text: "يعثر نموذج التضمين على الفقرة التي تحمل المعنى نفسه، ويعثر البحث بالكلمات على الفقرة التي فيها الاسم نفسه أو الرمز أو الرقم. وفي Wakeb استخدمتُ الاثنين معًا، المتجهات وBM25 وهو الطريقة المعتادة للبحث بالكلمات، في [شات بوت ثنائي اللغة](/work/wakeb-bilingual-chatbot/)، ثم رتّب نموذج لغوي ما وجداه." },
        { type: "p", text: "وتُدمج القائمتان بحسب الترتيب، فتنال كل فقرة نقاطًا على موضعها في كل قائمة. وفي اختباري حسم أمران هل ينفع هذا الدمج أم يضر:" },
        {
          type: "list",
          items: [
            `**أعطِ البحث بالكلمات صوتًا صغيرًا.** حين تساوى الصوتان نال الدمج ${best("bge-m3+pieces")}، أقل بوضوح من BGE-M3 وحده ودرجته ${best("bge-m3")}. وحين صار للكلمات 0.3 من الصوت نال ${best("bge-m3+pieces-light")}، وتفوّق على النموذج وحده في الأسئلة المكتوبة على عجل: ${f3(typed("bge-m3+pieces-light", "phone").score)} مقابل ${f3(typed("bge-m3", "phone").score)}.`,
            `**ابحث بأجزاء الكلمات لا بالكلمات الكاملة وحدها.** الخطأ المطبعي يُفسد الكلمة كلها، لكنه لا يُفسد إلا القليل من أجزائها ذات الأحرف الثلاثة. ومع الأسئلة المكتوبة على عجل وجد البحث بالأجزاء فقرة صحيحة في ${hurried("bm25-pieces")} منها، مقابل ${hurried("bm25-fold")} للكلمات الكاملة. وثمن ذلك فهرس أكبر.`,
          ],
        },
        { type: "p", text: `فالبحث بالكلمات لا يضيف كثيرًا إلى نموذج قوي في أسئلة من هذا النوع، ويضيف أكثر إلى نموذج أضعف: فقد ارتفعت درجة multilingual-e5-base حتى في الأسئلة المكتوبة بعناية من ${best("e5-base")} إلى ${best("e5-base+pieces-light")}. ثم إن أسئلة الموسوعات يندر فيها ما وُجد البحث بالكلمات من أجله: أرقام العقود، ورموز المنتجات، وأسماء لم يرها أي نموذج. فإن كان مستخدموك يبحثون عنها فأبقِه.` },
        { type: "h2", id: "rerank", text: "الخطوة 4: أعد ترتيب النتائج إن كان البحث الأول ضعيفًا" },
        { type: "p", text: `نموذج إعادة الترتيب أبطأ، لأنه يقرأ السؤال والفقرة معًا، فلا تعطيه إلا قائمة قصيرة. وكان في مشروع Wakeb نموذجًا لغويًا. أما في هذا الاختبار فأعطيتُ نموذجًا مفتوحًا صغيرًا، هو gte-multilingual-reranker-base، أول 20 نتيجة في ${n(results.rerank!.questions)} سؤال من الأسئلة.` },
        { type: "p", text: `بعد البحث بالكلمات كان نفعه كبيرًا: وصلت فقرة صحيحة إلى أول خمس نتائج في ${AFTER_BM25.after} من الأسئلة بدل ${AFTER_BM25.before}. أما بعد BGE-M3 فلم يُضف شيئًا: ${AFTER_BGE.score[1]} معه مقابل ${AFTER_BGE.score[0]} من دونه، وهو فرق قد يكون مصادفة. وفي دراسة من عام 2025 عن الإجابة عن الأسئلة بالعربية، بنموذج إعادة ترتيب آخر، ارتفعت الدرجة الكلية من 71.0 إلى 74.2. فقِس نفعه عندك قبل أن تدفع ثمن الانتظار الإضافي.` },
        { type: "h2", id: "chunks", text: "الخطوة 5: قسّم المستند عند نهايات الجمل" },
        { type: "p", text: "هذه الخطوة لم أقسها بنفسي، وقاستها دراسة من عام 2025 على ست مجموعات أسئلة عربية: نال التقسيم عند نهايات الجمل 74.8 في المتوسط، مقابل 69.4 للتقسيم بطول ثابت، و66.9 للتقسيم بحسب المعنى. لكن نهاية الجملة العربية ليست واضحة دائمًا، فكثير من النصوص يضع فاصلة حيث ينتهي المعنى، فحدّد طولًا أقصى أيضًا. وأبقِ عنوان المستند وعنوان القسم مع كل جزء، ففقرة تقول «الرسوم 200» لا تفيد من دونهما." },
        { type: "h2", id: "names", text: "للأسماء بحث خاص بها" },
        { type: "p", text: "تعرف النماذج كيف تُكتب «القاهرة» بالحروف العربية واللاتينية، لكنها لا تعرف عملاءك. وفي [مساعد الماجد للعود](/work/almajed-sales-assistant/) فهرستُ الأسماء بالكتابتين، وبحثتُ فيها بمتجهات BGE-M3 وبمتجهات متفرقة معًا، ثم دمجتُ القائمتين بحسب الترتيب. يحدد هذا البحث من المقصود، وبعد ذلك فقط يسأل المساعد قاعدة البيانات. ولا تخلط الأسماء بمستنداتك: فالاسم قصير، ولا يكاد يترك أثرًا في متجه فقرة طويلة." },
        { type: "h2", id: "measure", text: "اختبر البحث قبل أن تختبر الإجابات" },
        { type: "p", text: "إن لم تكن الفقرة الصحيحة بين النتائج فلن يجيب منها أي نموذج لغوي. فاجعل للبحث اختبارًا مستقلًا:" },
        {
          type: "list",
          ordered: true,
          items: [
            "خذ 50 سؤالًا من رسائل حقيقية، ولا تصحح إملاءها.",
            "سجّل لكل سؤال الفقرة التي تجيب عنه.",
            "احسب كم مرة ظهرت هذه الفقرة بين أول خمس نتائج.",
            "غيّر شيئًا واحدًا، ثم أعد الحساب.",
            "احتفظ بالقائمة، وشغّلها قبل كل إصدار.",
          ],
        },
        { type: "p", text: "وبعد ذلك تحتاج الإجابات إلى اختبارها: في دليل [اختبار شات بوت بالعربية](/guides/test-arabic-chatbot/) ورقة جاهزة للنسخ." },
        { type: "sources", items: ragSources("ar") },
      ],
    },
    faqs: [
      {
        id: "search-or-model",
        q: l("How do I know whether the search or the language model is at fault?", "كيف أعرف إن كان الخطأ من البحث أم من النموذج اللغوي؟"),
        a: l(
          "Read the passages the search returned for a wrong answer, before you touch the prompt. If the right passage isn't there, the search failed, and no wording of the prompt will repair it. If it is there and the answer is still wrong, the model misread it or ignored it. Do this for twenty wrong answers and you will know which of the two to work on first.",
          "اقرأ الفقرات التي أعادها البحث للإجابة الخاطئة قبل أن تغيّر التعليمات. فإن غابت عنها الفقرة الصحيحة فالخطأ من البحث، ولن تصلحه أي صياغة للتعليمات. وإن كانت موجودة وجاءت الإجابة خاطئة مع ذلك، فالنموذج أساء قراءتها أو تجاهلها. افعل ذلك مع عشرين إجابة خاطئة وستعرف بأي الاثنين تبدأ.",
        ),
      },
      {
        id: "translate",
        q: l("Should I translate the documents into English and search those?", "هل أترجم المستندات إلى الإنجليزية وأبحث فيها؟"),
        a: l(
          "I would not start there. You add a step that can be wrong, and names, legal terms and product codes are where translation slips. You also lose the original wording, which the answer should quote. Today's multilingual models read Arabic well enough to search it directly. If your documents are in English and the questions in Arabic, a multilingual model handles that too, but test it on your own questions first.",
          "لا أبدأ بذلك. فأنت تضيف خطوة قد تخطئ، والترجمة تتعثر غالبًا في الأسماء والمصطلحات القانونية ورموز المنتجات. وتخسر كذلك النص الأصلي الذي ينبغي أن تقتبس منه الإجابة. والنماذج متعددة اللغات اليوم تقرأ العربية بما يكفي للبحث فيها مباشرة. وإن كانت مستنداتك بالإنجليزية والأسئلة بالعربية فالنموذج متعدد اللغات يصلح لذلك أيضًا، لكن جرّبه على أسئلتك أولًا.",
        ),
      },
      {
        id: "vector-database",
        q: l("Which vector database is best for Arabic?", "ما أفضل قاعدة بيانات متجهات للعربية؟"),
        a: l(
          "The database matters less than the text you put in it. It stores numbers and doesn't know which language they came from. Check three things: that it can keep vectors and keyword search side by side, that you can choose how Arabic text is prepared for the keyword part, and that it runs where your data has to stay. I have worked with Qdrant and Pinecone, and the choice came from the project, never from the language.",
          "القاعدة أقل أهمية من النص الذي تضعه فيها، فهي تخزّن أرقامًا ولا تعرف من أي لغة جاءت. تحقق من ثلاثة أمور: أن تجمع بين المتجهات والبحث بالكلمات، وأن تتيح لك اختيار طريقة تهيئة النص العربي للبحث بالكلمات، وأن تعمل حيث يجب أن تبقى بياناتك. وقد عملتُ بـQdrant وPinecone، وكان الاختيار يأتي من حاجة المشروع لا من اللغة.",
        ),
      },
    ],
  },
];
