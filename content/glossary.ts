/**
 * The glossary (/glossary/): AI terms in Arabic and English, for the buyer, the manager and the engineer in one meeting.
 *
 * Rules, checked by site/tests/unit/glossary.test.ts:
 * - `id` is the anchor (/glossary/#rag) and never changes once published.
 * - `def` is one sentence that stands alone and starts from the term itself: it is quoted, linked and read out of place,
 *   and it is the DefinedTerm description in the structured data. `why` is two to four sentences on what the term changes
 *   in a project; a first-hand fact comes from ./profile.ts, and a figure from outside is in GLOSSARY_SOURCES.
 * - `ar` is the Arabic an Arabic reader is most likely to know; `arAlso` the other names in use, so a search finds them
 *   and a reader recognises them. Arabic text is written, not translated: both languages state the same facts.
 * - `links` name a service, a guide or a case study by slug. A slug that isn't published yet is skipped by the page, so a
 *   term can point at a page before it exists.
 */
import type { L10n } from "./profile.ts";
import type { GuideSlug, ServiceSlug } from "./services.ts";
import { answerTerms } from "./glossary/answers.ts";
import { dataTerms } from "./glossary/data.ts";
import { modelTerms } from "./glossary/models.ts";
import { qualityTerms } from "./glossary/quality.ts";

export type GlossaryGroupId = "models" | "search" | "agents" | "quality" | "running" | "language" | "data";

export type GlossaryLink = { readonly service: ServiceSlug } | { readonly guide: GuideSlug } | { readonly case: string };

export interface GlossaryTerm {
  readonly id: string;
  readonly group: GlossaryGroupId;
  readonly en: string;
  /** Abbreviations and other English names. */
  readonly enAlso?: readonly string[];
  readonly ar: string;
  /** The other Arabic names in use. */
  readonly arAlso?: readonly string[];
  readonly def: L10n;
  readonly why: L10n;
  /** Deeper pages of this site, best first. */
  readonly links: readonly GlossaryLink[];
  /** Neighbouring terms, by id. */
  readonly see: readonly string[];
}

export interface GlossaryGroup {
  readonly id: GlossaryGroupId;
  readonly name: L10n;
  /** One line under the group's title. */
  readonly about: L10n;
}

/** One Arabic word that carries two meanings: the ones that cause misunderstandings in meetings. */
export interface GlossaryDouble {
  readonly word: string;
  readonly meanings: readonly [{ readonly term: string; readonly label: L10n }, { readonly term: string; readonly label: L10n }];
}

export interface GlossarySource {
  readonly name: L10n;
  readonly href: string;
  /** What it was used for. */
  readonly note: L10n;
  readonly checked: string;
}

const l = (en: string, ar: string): L10n => ({ en, ar });

export const glossaryGroups: readonly GlossaryGroup[] = [
  { id: "models", name: l("Models", "النماذج"), about: l("What the model is, and what you can change in it.", "ما النموذج؟ وما الذي تستطيع تغييره فيه؟") },
  { id: "search", name: l("Answers from your own data", "الإجابة من بياناتك"), about: l("How an assistant finds what it needs before it speaks.", "كيف يجد المساعد ما يحتاجه قبل أن يجيب؟") },
  { id: "agents", name: l("Chatbots and agents", "الشات بوت والوكلاء"), about: l("Software that talks, and software that acts.", "برامج تتحدث، وبرامج تنفّذ.") },
  { id: "quality", name: l("Quality and safety", "الجودة والأمان"), about: l("How you know that it works, and what happens when it doesn't.", "كيف تعرف أنه يعمل؟ وماذا يحدث حين يخطئ؟") },
  { id: "running", name: l("Running a model", "تشغيل النماذج"), about: l("Servers, speed, cost and where the data sits.", "الخوادم والسرعة والتكلفة ومكان البيانات.") },
  { id: "language", name: l("Language, speech and images", "اللغة والصوت والصورة"), about: l("Reading, listening and seeing.", "القراءة والسمع والبصر.") },
  { id: "data", name: l("Data and machine learning", "البيانات وتعلّم الآلة"), about: l("Predictions, and the data work under them.", "التوقّعات، وعمل البيانات الذي تقوم عليه.") },
];

const all: readonly GlossaryTerm[] = [...modelTerms, ...answerTerms, ...qualityTerms, ...dataTerms];

/** Every term, group by group in the order above. */
export const glossaryTerms: readonly GlossaryTerm[] = glossaryGroups.flatMap((g) => all.filter((t) => t.group === g.id));

export const glossaryDoubles: readonly GlossaryDouble[] = [
  {
    word: "الاستدلال",
    meanings: [
      { term: "inference", label: l("inference: running the model", "تشغيل النموذج (inference)") },
      { term: "reasoning-model", label: l("reasoning: thinking in steps", "التفكير خطوة خطوة (reasoning)") },
    ],
  },
  {
    word: "الدقة",
    meanings: [
      { term: "accuracy", label: l("accuracy: right answers out of all", "الصحيح من مجموع الإجابات (accuracy)") },
      { term: "precision-recall", label: l("precision: right among those returned", "الصحيح مما أعاده النظام (precision)") },
    ],
  },
  {
    word: "التقسيم",
    meanings: [
      { term: "chunking", label: l("chunking: cutting up documents", "تقسيم المستندات (chunking)") },
      { term: "token", label: l("tokenisation: cutting text into tokens", "تقسيم النص إلى رموز (tokenization)") },
    ],
  },
  {
    word: "تصنيف البيانات",
    meanings: [
      { term: "data-labelling", label: l("labelling: marking examples", "وسم الأمثلة للتدريب (labelling)") },
      { term: "classification", label: l("classification: sorting it, often by confidentiality", "ترتيبها في فئات، وكثيرًا ما يكون بحسب سرّيتها (classification)") },
    ],
  },
];

const CHECKED = "2026-12-24";

export const glossarySources: readonly GlossarySource[] = [
  {
    name: l("SDAIA: Technical layers of AI systems (Arabic, with a glossary)", "سدايا: الطبقات التقنية لأنظمة الذكاء الاصطناعي، وفيه مسرد مصطلحات"),
    href: "https://sdaia.gov.sa/ar/MediaCenter/KnowledgeCenter/ResearchLibrary/AI-Stack.pdf",
    note: l("Arabic terms", "المصطلحات العربية"),
    checked: CHECKED,
  },
  {
    name: l("SDAIA: Prompt engineering, developers' guide (Arabic)", "سدايا: هندسة الأوامر، دليل المطورين"),
    href: "https://sdaia.gov.sa/ar/MediaCenter/KnowledgeCenter/ResearchLibrary/PromptEngineeringDevelopersGuide-ar.pdf",
    note: l("Arabic terms", "المصطلحات العربية"),
    checked: CHECKED,
  },
  {
    name: l("Google: Machine learning glossary (Arabic)", "Google: مسرد مصطلحات تعلُّم الآلة"),
    href: "https://developers.google.com/machine-learning/glossary?hl=ar",
    note: l("Arabic terms", "المصطلحات العربية"),
    checked: CHECKED,
  },
  {
    name: l("IBM: What is prompt engineering? and its other AI topics (Arabic)", "IBM: ما المقصود بهندسة المطالبات؟ وموضوعاتها الأخرى"),
    href: "https://www.ibm.com/sa-ar/think/topics/prompt-engineering",
    note: l("Arabic terms", "المصطلحات العربية"),
    checked: CHECKED,
  },
  {
    name: l("AWS: What are large language models? (Arabic)", "AWS: ما هي نماذج اللغة الكبيرة؟"),
    href: "https://aws.amazon.com/ar/what-is/large-language-model/",
    note: l("Arabic terms", "المصطلحات العربية"),
    checked: CHECKED,
  },
  {
    name: l("Microsoft Learn: RAG and generative AI (Arabic)", "Microsoft Learn: RAG والذكاء الاصطناعي التوليدي"),
    href: "https://learn.microsoft.com/ar-sa/azure/search/retrieval-augmented-generation-overview",
    note: l("Arabic terms", "المصطلحات العربية"),
    checked: CHECKED,
  },
  {
    name: l("SDAIA and the King Salman Academy: Dictionary of Data and AI, on the Siwar platform", "سدايا ومجمع الملك سلمان: معجم البيانات والذكاء الاصطناعي، على منصة سِوار"),
    href: "https://siwar.ksaa.gov.sa/",
    note: l("a far larger dictionary, for a term that isn't here", "معجم أكبر بكثير، لما لا تجده هنا"),
    checked: CHECKED,
  },
  {
    name: l("Google: What's new in Gemini 3.6, sampling parameters", "Google: الجديد في Gemini 3.6، معاملات توليد النص"),
    href: "https://aistudio.google.com/docs/whats-new-gemini-3.6",
    note: l("the note on temperature", "ما ورد عن درجة الحرارة"),
    checked: CHECKED,
  },
  {
    name: l("Marchisio et al., 2024: How Does Quantization Affect Multilingual LLMs?", "Marchisio وآخرون، 2024: How Does Quantization Affect Multilingual LLMs?"),
    href: "https://arxiv.org/abs/2407.03211",
    note: l("the note on quantisation", "ما ورد عن التكميم"),
    checked: CHECKED,
  },
  {
    name: l("Petrov et al., 2023: Language Model Tokenizers Introduce Unfairness Between Languages", "Petrov وآخرون، 2023: Language Model Tokenizers Introduce Unfairness Between Languages"),
    href: "https://arxiv.org/abs/2305.15425",
    note: l("the note on tokens", "ما ورد عن الرموز"),
    checked: CHECKED,
  },
];

const n = glossaryTerms.length;

/** The page's own words. The number of terms is counted, never typed. */
export const glossary = {
  published: "2026-12-24",
  updated: "2026-12-24",
  meta: {
    title: l("AI Glossary in Arabic and English · Mohamed Hatem", "معجم مصطلحات الذكاء الاصطناعي عربي إنجليزي · محمد حاتم"),
    description: l(
      `${n} AI terms in plain words: what RAG, agents and embeddings mean, the Arabic names in use for each, and why it matters in a project.`,
      `${n} مصطلحًا بالعربية والإنجليزية: ما معنى RAG والوكيل والتضمين؟ لكل مصطلح تعريف واضح، وتسمياته الأخرى، ولماذا يهمك في مشروع حقيقي.`,
    ),
  },
  h1: l("AI glossary in Arabic and English", "معجم مصطلحات الذكاء الاصطناعي بالعربية والإنجليزية"),
  answer: l(
    `${n} AI terms in plain words, for the people who buy, manage and build it. Each has its Arabic and English name, the other names you will meet, a one-sentence definition, and why it matters in a real project, often one of mine. Every term has its own link, so you can send one to a colleague.`,
    `${n} مصطلحًا بلغة واضحة لمن يشتري الذكاء الاصطناعي ومن يديره ومن يبنيه. لكل مصطلح اسمه بالعربية والإنجليزية، وتسمياته الأخرى، وتعريف في جملة واحدة، وسبب أهميته في المشاريع الحقيقية، وكثير منها مشاريع عملت عليها. ولكل مصطلح رابط خاص ترسله إلى زميلك.`,
  ),
  count: l(`${n} terms`, `${n} مصطلحًا`),
  doubles: {
    title: l("One Arabic word, two meanings", "كلمة واحدة ومعنيان"),
    text: l("Four words that send a meeting the wrong way. Ask which one is meant.", "أربع كلمات تُربك الاجتماعات. فاسأل أي المعنيين هو المقصود."),
  },
  find: {
    label: l("Find a term", "ابحث عن مصطلح"),
    hint: l("In Arabic or English, with or without the hamza", "بالعربية أو الإنجليزية، بالهمزة أو من دونها"),
    clear: l("Clear", "امسح"),
    /** Announced and shown while a filter is on. */
    shown: l("Showing {n} of {total}", "يظهر {n} من {total}"),
    none: l("No term matches. Try another spelling, or ask me about it.", "لا يوجد مصطلح مطابق. جرّب كتابة أخرى، أو اسألني عنه."),
  },
  subjects: l("Subjects", "الموضوعات"),
  az: l("All terms, A to Z", "كل المصطلحات بترتيب الحروف"),
  also: l("Also", "ويُسمّى أيضًا"),
  see: l("See also", "انظر أيضًا"),
  sources: {
    title: l("How the Arabic names were chosen", "كيف اختيرت التسميات العربية؟"),
    text: l(
      "The first Arabic name of each term is my choice: the one an Arabic reader is most likely to know. I compared it with the pages below, which often disagree with each other, and listed the other names after it. Where no name has settled yet, the entry says so.",
      "التسمية العربية الأولى لكل مصطلح من اختياري، وهي الأقرب إلى ما يعرفه القارئ العربي. وقد قارنتها بالصفحات أدناه، وهي كثيرًا ما تختلف فيما بينها، وذكرت بعدها التسميات الأخرى. وحيث لم تستقر تسمية بعد، قلت ذلك في المصطلح نفسه.",
    ),
    checked: l("read on {date}", "قُرئت في {date}"),
  },
  contactLead: l(
    "Met a term in a proposal that isn't here, or that nobody could explain? Send it to me with the sentence it came in.",
    "وجدت في عرض سعر مصطلحًا ليس هنا، أو لم يستطع أحد أن يشرحه لك؟ أرسله إليّ مع الجملة التي ورد فيها.",
  ),
  contactTitle: l("Ask me about a term", "اسألني عن مصطلح"),
} as const;
