/**
 * The career video ("every job added a node"): its files, chapters and transcript, in both languages. The home page
 * shows it right under the hero; /story/ is its own page. The files are in site/public/media/, named by content.
 */
import type { L10n } from "./profile.ts";

export type StoryShape = "wide" | "tall";

export interface StoryFile {
  /** "/media/story-en-wide.<hash>.mp4": H.264 + AAC, faststart. */
  readonly src: string;
  /** The poster and share image, same shape, in site/public/media/. */
  readonly poster: string;
  readonly width: number;
  readonly height: number;
  readonly bytes: number;
}

export interface StoryChapter {
  readonly id: string;
  /** Seconds from the start. */
  readonly start: number;
  readonly title: L10n;
  /** What the screen says and shows, as text: the transcript of this part. */
  readonly text: L10n;
}

export const story = {
  /** Whole seconds. */
  duration: 68,
  /** YYYY-MM-DD */
  published: "2026-12-24",
  updated: "2026-12-24",
  files: {
    en: {
      wide: { src: "/media/story-en-wide.33e5471b78.mp4", poster: "/media/story-en-wide.914c578af2.jpg", width: 1920, height: 1080, bytes: 8237145 },
      tall: { src: "/media/story-en-tall.7da654bab0.mp4", poster: "/media/story-en-tall.92c6be4f5e.jpg", width: 1080, height: 1350, bytes: 6548447 },
    },
    ar: {
      wide: { src: "/media/story-ar-wide.911c30fe4b.mp4", poster: "/media/story-ar-wide.98ef055310.jpg", width: 1920, height: 1080, bytes: 8042002 },
      tall: { src: "/media/story-ar-tall.4514d79147.mp4", poster: "/media/story-ar-tall.85d46d33d2.jpg", width: 1080, height: 1350, bytes: 6390984 },
    },
  } satisfies Record<"en" | "ar", Record<StoryShape, StoryFile>>,
  chapters: [
    {
      id: "start",
      start: 0,
      title: { en: "Every job added a node", ar: "كل محطة أضافت قطعة" },
      text: {
        en: "Mohamed Hatem, AI Team Lead at Globant. 7 years in data and AI, told as one drawing: each job adds a part, and at the end the parts work together as one AI system.",
        ar: "محمد حاتم، قائد فريق ذكاء اصطناعي في Globant. 7 سنوات في البيانات والذكاء الاصطناعي في رسم واحد: كل محطة تضيف قطعة، وفي النهاية تعمل القطع معًا كنظام ذكاء اصطناعي واحد.",
      },
    },
    {
      id: "mdp",
      start: 5,
      title: { en: "MDP, 2020: data", ar: "MDP، 2020: البيانات" },
      text: {
        en: "It started with data. As a SQL Developer at MDP, I wrote the SQL behind live payment systems. The first part of the drawing lands: data.",
        ar: "البداية كانت البيانات. عملتُ مطوّر SQL في MDP، وكتبتُ الاستعلامات وراء أنظمة مدفوعات فعلية. وهنا تصل القطعة الأولى في الرسم: البيانات.",
      },
    },
    {
      id: "empoweromics",
      start: 10,
      title: { en: "Empoweromics, 2022 to 2023: one dataset, and search", ar: "Empoweromics، 2022 - 2023: بيانات موحّدة وبحث" },
      text: {
        en: "Data Scientist at Empoweromics. Data from 3,008+ real-estate developers, each in its own shape, made one: 3,008 dots fall into the data node. Then a search that forgives typos: it finds the right client, even when the name is misspelled. The second part: retrieval.",
        ar: "عالم بيانات في Empoweromics. بيانات أكثر من 3,008 من المطوّرين العقاريين، لكل منهم طريقته في كتابتها، تجتمع في مكان واحد: 3,008 نقاط تنزل في قطعة البيانات. ثم بحث يتسامح مع الأخطاء، يجد العميل الصحيح حتى لو كُتب اسمه خطأً. القطعة الثانية: الاسترجاع.",
      },
    },
    {
      id: "tabaqat",
      start: 17.5,
      title: { en: "Tabaqat, 2023 to 2024: the pipelines behind the maps", ar: "Tabaqat، 2023 - 2024: خطوط البيانات وراء الخرائط" },
      text: {
        en: "Software Engineer at Tabaqat, part-time. The pipelines behind the maps: location data, from Saudi government sources to the screen.",
        ar: "مهندس برمجيات في Tabaqat بدوام جزئي. خطوط البيانات وراء الخرائط: بيانات مكانية من جهات حكومية سعودية إلى الشاشة.",
      },
    },
    {
      id: "arabsstock",
      start: 22.5,
      title: { en: "ArabsStock, 2023 to 2024: 14 agents, one assistant", ar: "ArabsStock، 2023 - 2024: 14 وكيلًا في مساعد واحد" },
      text: {
        en: "AI Engineer at ArabsStock. 14 agents, one assistant: millions of photos, videos and vectors, searchable by meaning. Three parts arrive: the orchestrator, the guard and generation.",
        ar: "مهندس ذكاء اصطناعي في ArabsStock. 14 وكيلًا في مساعد واحد: ملايين الصور والفيديوهات والرسوم، تجدها بالمعنى. وتصل ثلاث قطع: المنسّق والحماية والتوليد.",
      },
    },
    {
      id: "wakeb",
      start: 30,
      title: { en: "Wakeb Data, 2024 to 2026: two languages, self-hosted models", ar: "Wakeb Data، 2024 - 2026: لغتان ونماذج مستضافة ذاتيًا" },
      text: {
        en: "Senior AI & MLOps Engineer at Wakeb Data. 6 agents, in Arabic and English: a bilingual chatbot, running in production. On models we hosted ourselves: Qwen, served with vLLM on A100 GPUs. Two more parts: reranking and GPU serving.",
        ar: "مهندس أول ذكاء اصطناعي وMLOps في Wakeb Data. 6 وكلاء بالعربية والإنجليزية: شات بوت ثنائي اللغة يعمل في بيئة الإنتاج، على نماذج استضفناها بأنفسنا: Qwen على وحدات A100 عبر vLLM. وقطعتان جديدتان: إعادة الترتيب وتشغيل النماذج.",
      },
    },
    {
      id: "globant",
      start: 37.5,
      title: { en: "Globant, 2026 to today: 96 tools and a team of 7", ar: "Globant، 2026 - اليوم: 96 أداة وفريق من 7" },
      text: {
        en: "AI Team Lead at Globant, on the Saudi Tourism Authority's assistants. One agent, 96 tools: 27 of them, in gold, are for the visitors' assistant. Nothing is booked until you say yes. Today I lead a team of 7, with human approval and testing built in. The last parts: tools and evaluation.",
        ar: "قائد فريق ذكاء اصطناعي في Globant، على مساعدَي الهيئة السعودية للسياحة. وكيل واحد و96 أداة، منها 27 بالذهبي لمساعد الزوّار. ولا يُنفَّذ حجز قبل موافقتك. واليوم أقود فريقًا من 7، والموافقة البشرية والتقييم في صلب النظام. وتصل آخر القطع: الأدوات والتقييم.",
      },
    },
    {
      id: "run",
      start: 45,
      title: { en: "Put together, it answers", ar: "وحين تجتمع القطع، تجيب" },
      text: {
        en: "Put together, it answers. Your question goes in, passes every part the career added, and an answer comes out, with its sources.",
        ar: "وحين تجتمع القطع، تجيب. يدخل سؤالك، ويمر بكل قطعة أضافتها محطة، وتخرج الإجابة ومعها مصادرها.",
      },
    },
    {
      id: "build",
      start: 50,
      title: { en: "What I can build for you", ar: "ما الذي أبنيه لك" },
      text: {
        en: "What I can build for you: AI agents. Chatbots in Arabic and English. Answers from your own data. Search that understands. Private models on your servers. Tested before every release.",
        ar: "ما الذي أبنيه لك: وكلاء ذكاء اصطناعي. شات بوت بالعربية والإنجليزية. إجابات من بيانات شركتك. بحث يفهم المعنى. نماذج خاصة على خوادمك. واختبار قبل كل إصدار.",
      },
    },
    {
      id: "contact",
      start: 57.5,
      title: { en: "What should we build?", ar: "ماذا نبني معًا؟" },
      text: {
        en: "What should we build? mohamedhatem.dev, or WhatsApp +20 114 207 0946.",
        ar: "ماذا نبني معًا؟ mohamedhatem.dev، أو واتساب \u2066+20 114 207 0946\u2069.",
      },
    },
  ] as readonly StoryChapter[],
} as const;
