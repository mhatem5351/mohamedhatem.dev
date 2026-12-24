/**
 * The words of the GPU memory calculator (site/src/components/demo/GpuCalculator.astro). The sums and the figures about
 * models and cards are in site/src/lib/gpu-memory.ts. `{…}` are filled in by the component and its script.
 */
import type { L10n } from "../profile.ts";

const l = (en: string, ar: string): L10n => ({ en, ar });

export const gpuWords = {
  title: l("GPU memory calculator", "حاسبة ذاكرة GPU"),
  model: l("Model", "النموذج"),
  other: l("Another model", "نموذج آخر"),
  precision: l("Precision of the weights", "دقة الأوزان"),
  bits16: l("16-bit (as trained)", "‏16 بت (كما دُرّب)"),
  bits8: l("8-bit", "‏8 بت"),
  bits4: l("4-bit", "‏4 بت"),
  context: l("Tokens in one request", "الوحدات النصية (tokens) في الطلب الواحد"),
  requests: l("Requests at the same moment", "الطلبات في اللحظة نفسها"),
  params: l("Parameters, in billions", "عدد المعاملات بالمليار"),
  layers: l("Layers", "عدد الطبقات"),
  kvHeads: l("KV heads", "رؤوس KV"),
  headDim: l("Head size", "حجم الرأس"),
  customHelp: l(
    "The last three are in the model's config.json: num_hidden_layers, num_key_value_heads and head_dim. If there is no head_dim, divide hidden_size by num_attention_heads.",
    "القيم الثلاث الأخيرة في ملف config.json الخاص بالنموذج: num_hidden_layers وnum_key_value_heads وhead_dim. وإن غاب head_dim فاقسم hidden_size على num_attention_heads.",
  ),
  result: l("Memory needed", "الذاكرة المطلوبة"),
  weights: l("Weights", "الأوزان"),
  cache: l("KV cache", "ذاكرة KV المؤقتة"),
  cacheSum: l("{requests} × {each} GiB", "{requests} × {each} GiB"),
  workspace: l("Working space", "مساحة العمل"),
  cards: l("Which card holds it", "أي بطاقة تكفي؟"),
  card: l("Card", "البطاقة"),
  needed: l("Cards needed", "العدد المطلوب"),
  fits: l("Requests they can hold", "الطلبات التي تسعها"),
  tooMany: l("More than 8", "أكثر من 8"),
  margin: l(
    "These counts leave 8% of each card free, because vLLM stops there by default before version 0.34.",
    "تترك هذه الأعداد 8% من كل بطاقة خالية، لأن vLLM يقف عند هذا الحد افتراضيًا قبل الإصدار 0.34.",
  ),
  estimate: l(
    "The maker publishes no file at this precision, so the weights are an estimate.",
    "لم ينشر صانع النموذج ملفًا بهذه الدقة، فحجم الأوزان هنا تقديري.",
  ),
  limit: l("This model accepts at most {tokens} tokens.", "أقصى طول يقبله هذا النموذج {tokens} وحدة نصية."),
  noJs: l("The calculator needs JavaScript. The table of worked examples below does not.", "تحتاج الحاسبة إلى JavaScript، أما جدول الأمثلة المحسوبة أدناه فلا يحتاج إليه."),
} as const satisfies Readonly<Record<string, L10n>>;
