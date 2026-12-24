/*
 * Hero graph: the single source of truth for nodes, edges, geometry and copy.
 * Geometry is authored for LTR in a fixed 600 x 580 viewBox and mirrored for RTL.
 * The runtime imports only the geometry (COPY is tree-shaken out of the client bundle;
 * it reaches the browser through the server-rendered markup).
 */

export type Cat = "teal" | "saffron" | "coral" | "sky" | "sage" | "slate";
export type NodeId = "orchestrator" | "guard" | "retrieve" | "rerank" | "generate" | "evaluate" | "tools" | "data" | "gpu";
export type PortId = "query" | "answer";
export type Id = NodeId | PortId;
/** label side: n = above, s = below, e = right (LTR), w = left (LTR) */
export type Side = "n" | "s" | "e" | "w";
export type Dir = "ltr" | "rtl";
export type Lang = "en" | "ar";
export interface Pt { x: number; y: number }

export const VIEW = { w: 600, h: 580 } as const;
export const R_SAT = 25;
/** the base layer's two foundations: smaller and quieter than the agents they carry */
export const R_BASE = 17;
export const R_ORC = 40;
/** radius of the slowly turning dashed ring around the orchestrator */
export const R_SPIN = 51;
export const R_PORT = 6;

interface Place { x: number; y: number; r: number; lab: Side }

/**
 * LTR placement. Flow runs clockwise: guard (W) > orchestrator > retrieve (NW) > rerank (NE) > generate (E) > evaluate (SE);
 * the request enters at the top-left port and leaves at the bottom-right one. Under it, the base layer: the data and the
 * GPU serving the agents stand on, which no request visits as a step. Label room is checked for the largest
 * scale each placement is used at: e.g. generate's side label must end before x = 600 at 1.36x (graphs up to 440 px
 * wide; 382 px at a 1024 px window); on phones below 382 px, LABEL_PHONE takes over.
 */
export const PLACE: Record<Id, Place> = {
  orchestrator: { x: 300, y: 242, r: R_ORC, lab: "s" },
  guard: { x: 122, y: 242, r: R_SAT, lab: "s" },
  retrieve: { x: 190, y: 82, r: R_SAT, lab: "n" },
  rerank: { x: 410, y: 82, r: R_SAT, lab: "n" },
  generate: { x: 478, y: 242, r: R_SAT, lab: "e" },
  evaluate: { x: 410, y: 402, r: R_SAT, lab: "s" },
  tools: { x: 190, y: 402, r: R_SAT, lab: "s" },
  data: { x: 190, y: 516, r: R_BASE, lab: "s" },
  gpu: { x: 410, y: 516, r: R_BASE, lab: "s" },
  query: { x: 40, y: 98, r: R_PORT, lab: "n" },
  answer: { x: 560, y: 462, r: R_PORT, lab: "s" },
};

/** A label's anchor point relative to its node (LTR), its text-anchor, and whether it hangs below the point. */
export interface LabelAt { x: number; y: number; anchor: "start" | "middle" | "end"; below?: true }
/**
 * Phone placements (a graph 381 px wide or less, below the desktop layout, where labels are drawn 1.5-2x so they render
 * at 11 px or more): the labels whose usual side would then leave the viewBox move inside it, flush with its right edge.
 * generate goes above-right of its node, clear of the rerank > generate edge; answer stays under its port. Every other
 * label keeps its side (room checked at 2x: no label meets a node, an edge, another label or the viewBox edge).
 */
const FLUSH = VIEW.w - 2;
export const LABEL_PHONE: Partial<Record<Id, LabelAt>> = {
  generate: { x: FLUSH - PLACE.generate.x, y: -(R_SAT + 11), anchor: "end" },
  answer: { x: FLUSH - PLACE.answer.x, y: R_PORT + 10, anchor: "end", below: true },
};

export const CAT: Record<NodeId, Cat> = {
  orchestrator: "teal",
  guard: "sage",
  retrieve: "saffron",
  rerank: "saffron",
  generate: "coral",
  evaluate: "sky",
  tools: "slate",
  data: "saffron",
  gpu: "slate",
};

/** Latin mono identifiers, shown in both locales. */
export const LABEL: Record<Id, string> = {
  orchestrator: "orchestrator",
  guard: "guard",
  retrieve: "retrieve",
  rerank: "rerank",
  generate: "generate",
  evaluate: "evaluate",
  tools: "tools · mcp",
  data: "data",
  gpu: "gpu serving",
  query: "query",
  answer: "answer",
};

/** The base layer (drawn on its own plane, under the agents). */
export const BASE: NodeId[] = ["data", "gpu"];

/** Keyboard / reading order (the request flow; tools is the optional detour; then the base layer). */
export const ORDER: NodeId[] = ["guard", "orchestrator", "retrieve", "rerank", "generate", "evaluate", "tools", ...BASE];

export type EdgeKind = "spoke" | "rim" | "port" | "base";
/** c = explicit control point (LTR); bend = outward bow (from the orchestrator) of a rim edge */
export interface EdgeDef { a: Id; b: Id; k: EdgeKind; bend?: number; c?: [number, number] }

export const EDGES: EdgeDef[] = [
  { a: "query", b: "guard", k: "port", c: [40, 242] },
  { a: "orchestrator", b: "guard", k: "spoke" },
  { a: "orchestrator", b: "retrieve", k: "spoke" },
  { a: "orchestrator", b: "rerank", k: "spoke" },
  { a: "orchestrator", b: "generate", k: "spoke" },
  { a: "orchestrator", b: "evaluate", k: "spoke" },
  { a: "orchestrator", b: "tools", k: "spoke" },
  { a: "retrieve", b: "rerank", k: "rim", bend: 22 },
  { a: "rerank", b: "generate", k: "rim", bend: 16 },
  { a: "generate", b: "evaluate", k: "rim", bend: 16 },
  { a: "evaluate", b: "answer", k: "port", c: [560, 402] },
  // two roots that join under the orchestrator
  { a: "data", b: "orchestrator", k: "base", c: [300, 516] },
  { a: "gpu", b: "orchestrator", k: "base", c: [300, 516] },
];

/** The request route, and the variant used on every second loop (orchestrator calls tools before generate). */
export const ROUTE: Id[] = ["query", "guard", "orchestrator", "retrieve", "rerank", "generate", "evaluate", "answer"];
export const ROUTE_TOOLS: Id[] = ["query", "guard", "orchestrator", "retrieve", "rerank", "orchestrator", "tools", "orchestrator", "generate", "evaluate", "answer"];

// ------------------------------------------------------------------ geometry

/** category colour of whatever a pulse leaves from (the query port uses the accent) */
export function catOf(id: Id): Cat {
  return id === "query" ? "teal" : id === "answer" ? "sky" : CAT[id];
}

export function pos(id: Id, dir: Dir): Pt {
  const p = PLACE[id];
  return { x: dir === "rtl" ? VIEW.w - p.x : p.x, y: p.y };
}

export function sideOf(id: Id, dir: Dir): Side {
  const s = PLACE[id].lab;
  return dir === "rtl" && (s === "e" || s === "w") ? (s === "e" ? "w" : "e") : s;
}

export function edgeOf(a: Id, b: Id): EdgeDef | undefined {
  return EDGES.find(e => (e.a === a && e.b === b) || (e.a === b && e.b === a));
}

/** clearance between an edge end and the thing it connects to (a root stops under the orchestrator's name) */
function gap(id: Id, k?: EdgeKind): number {
  if (k === "base" && id === "orchestrator") return 92;
  return id === "orchestrator" ? R_SPIN + 6 : PLACE[id].r + (id === "query" || id === "answer" ? 5 : 6);
}

export interface Seg { p0: Pt; c: Pt; p1: Pt }
type Off = (id: Id) => Pt;
const ZERO: Off = () => ({ x: 0, y: 0 });

/**
 * Quadratic segment from a to b (either direction of a defined edge), trimmed at both ends
 * so it starts and ends a little outside the node rims. `off` adds per-node offsets (parallax).
 */
export function seg(a: Id, b: Id, dir: Dir, off: Off = ZERO): Seg {
  const e = edgeOf(a, b);
  const oa = off(a), ob = off(b);
  const A = pos(a, dir), B = pos(b, dir);
  A.x += oa.x; A.y += oa.y; B.x += ob.x; B.y += ob.y;
  let c: Pt;
  if (e && e.c) {
    // explicit control points belong to port cables and to the base layer's roots: they travel with the outer end
    const o = off(e.a);
    c = { x: (dir === "rtl" ? VIEW.w - e.c[0] : e.c[0]) + o.x, y: e.c[1] + o.y };
  } else {
    c = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
    if (e && e.bend) {
      const O = pos("orchestrator", dir);
      const dx = c.x - O.x, dy = c.y - O.y, d = Math.hypot(dx, dy) || 1;
      c = { x: c.x + (dx / d) * e.bend, y: c.y + (dy / d) * e.bend };
    }
  }
  const tA = unit(A, c), tB = unit(B, c);
  const ga = gap(a, e?.k), gb = gap(b, e?.k);
  return { p0: { x: A.x + tA.x * ga, y: A.y + tA.y * ga }, c, p1: { x: B.x + tB.x * gb, y: B.y + tB.y * gb } };
}

function unit(from: Pt, to: Pt): Pt {
  const dx = to.x - from.x, dy = to.y - from.y, d = Math.hypot(dx, dy) || 1;
  return { x: dx / d, y: dy / d };
}

export const rd = (v: number): number => Math.round(v * 10) / 10;

export function pathD(s: Seg): string {
  return `M${rd(s.p0.x)} ${rd(s.p0.y)}Q${rd(s.c.x)} ${rd(s.c.y)} ${rd(s.p1.x)} ${rd(s.p1.y)}`;
}

export function segLen(s: Seg): number {
  let L = 0, px = s.p0.x, py = s.p0.y;
  for (let i = 1; i <= 24; i++) {
    const t = i / 24, u = 1 - t;
    const x = u * u * s.p0.x + 2 * u * t * s.c.x + t * t * s.p1.x;
    const y = u * u * s.p0.y + 2 * u * t * s.c.y + t * t * s.p1.y;
    L += Math.hypot(x - px, y - py); px = x; py = y;
  }
  return L;
}

// ------------------------------------------------------------------ copy

export interface NodeCopy { title: string; text: string }
export interface Copy {
  caption: string;
  group: string;
  hint: string;
  pause: string;
  play: string;
  nodes: Record<NodeId, NodeCopy>;
}

export const COPY: Record<Lang, Copy> = {
  // An illustration of the pattern, not one system: each node's text names where the step is sourced (CV, LinkedIn,
  // GitHub README). No step is claimed for every system, and none is placed "before the answer is returned" in
  // production (content/README.md honesty rules; audit FC-2).
  en: {
    caption:
      "An illustration of the pattern behind the agent systems I build. guard screens the input; the orchestrator " +
      "routes the request to retrieve for hybrid search and to rerank to keep the best context; generate writes the " +
      "answer; evaluate checks its quality. When live data is needed, the orchestrator calls tools over MCP. " +
      "Under them sit the data they answer from and the GPUs that serve the models. Not every system uses every step.",
    group: "Agent graph",
    hint: "Use the arrow keys to move between agents. Press Enter for details.",
    // One name for the one site-wide control, as on every chart's button (audit A11Y-09, M-14).
    pause: "Pause animations",
    play: "Play animations",
    nodes: {
      orchestrator: { title: "orchestrator", text: "Routes each turn to the right agent: LangGraph Command routing across 6 agents at Wakeb Data, and 14 agents in the ArabsStock Assistant." },
      guard: { title: "guard", text: "Screens the input before a model sees it, like the prompt-injection guardrail in my open-source rag-answering-service." },
      retrieve: { title: "retrieve", text: "Hybrid retrieval: dense vectors plus BM25 keyword search, as in the RAG behind the Wakeb Data chatbot." },
      rerank: { title: "rerank", text: "An LLM reranks the candidates, so only the best context reaches the prompt (the Wakeb Data chatbot's hybrid RAG)." },
      generate: { title: "generate", text: "Writes the answer. At Wakeb Data: a self-hosted Qwen model served by vLLM on A100 GPUs." },
      evaluate: { title: "evaluate", text: "Checks answer quality: agent evaluation in production at ArabsStock, quality monitoring at Wakeb Data, and my staged-llm-evaluator (verdict computed in code)." },
      tools: { title: "tools · mcp", text: "Calls external tools over MCP, such as Brave Search for live web results at Wakeb Data." },
      data: { title: "data", text: "What every answer stands on: SQL at Misria Digital Payments, ETL and search at Empoweromics, data pipelines in Prefect at Tabaqat." },
      gpu: { title: "gpu serving", text: "Where the model runs: Qwen models served with vLLM on NVIDIA A100 GPUs at Wakeb Data." },
    },
  },
  ar: {
    caption:
      "توضيح للنمط الذي تقوم عليه أنظمة الوكلاء التي أبنيها: يفحص وكيل الحماية المدخلات، ثم يوجّه المنسّق الطلب إلى " +
      "وكيل الاسترجاع للبحث الهجين، وإلى وكيل إعادة الترتيب لإبقاء أنسب سياق، ثم يكتب وكيل التوليد الإجابة، ويتحقق وكيل " +
      "التقييم من جودتها. وعند الحاجة إلى بيانات حية يستدعي المنسّق الأدوات عبر MCP. " +
      "وتحت الوكلاء البيانات التي يجيبون منها ووحدات GPU التي تشغّل النماذج. ولا يستخدم كل نظام هذه الخطوات جميعها.",
    group: "مخطط الوكلاء",
    hint: "استخدم مفاتيح الأسهم للتنقل بين الوكلاء، واضغط Enter لعرض التفاصيل.",
    pause: "إيقاف الحركة مؤقتًا",
    play: "تشغيل الحركة",
    nodes: {
      orchestrator: { title: "المنسّق", text: "يوجّه كل رسالة إلى الوكيل المناسب: توجيه عبر Command في LangGraph بين 6 وكلاء في Wakeb Data، و14 وكيلًا في مساعد ArabsStock." },
      guard: { title: "الحماية", text: "يفحص المدخلات قبل أن تصل إلى النموذج، مثل حاجز الحماية من حقن الموجّهات في مشروعي المفتوح المصدر rag-answering-service." },
      retrieve: { title: "الاسترجاع", text: "استرجاع هجين: متجهات دلالية مع بحث BM25 بالكلمات المفتاحية، كما في خط RAG الذي يعتمد عليه روبوت المحادثة في Wakeb Data." },
      rerank: { title: "إعادة الترتيب", text: "نموذج لغوي يعيد ترتيب النتائج المرشّحة، فلا يصل إلى الموجّه إلا أنسب سياق، كما في البحث الهجين لروبوت المحادثة في Wakeb Data." },
      generate: { title: "التوليد", text: "يكتب الإجابة. في Wakeb Data: نموذج Qwen ذاتي الاستضافة يعمل عبر vLLM على وحدات A100." },
      evaluate: { title: "التقييم", text: "يتحقق من جودة الإجابات: تقييم الوكلاء في بيئة الإنتاج في ArabsStock، ومراقبة الجودة في Wakeb Data، ومشروعي staged-llm-evaluator الذي يُحسب فيه الحكم برمجيًا." },
      tools: { title: "الأدوات", text: "يستدعي أدوات خارجية عبر MCP، مثل Brave Search لجلب نتائج الويب الحية في Wakeb Data." },
      data: { title: "البيانات", text: "ما تقوم عليه كل إجابة: SQL في Misria Digital Payments، وخطوط ETL والبحث في Empoweromics، وخطوط البيانات على Prefect في Tabaqat." },
      gpu: { title: "خدمة النماذج", text: "حيث يعمل النموذج: نماذج Qwen عبر vLLM على وحدات NVIDIA A100 في Wakeb Data." },
    },
  },
};
