/** The GPU memory calculator in the guide (components/demo/GpuCalculator.astro). The sums: lib/gpu-memory.ts. */
import { CARDS, GPU_MODELS, barParts, cardsNeeded, estimateWeights, gib, memoryNeed, parseNumber, requestsThatFit, weightsGib, type ModelShape, type Precision } from "~/lib/gpu-memory";
import { track } from "./track";

const form = document.querySelector<HTMLElement>("[data-gpu-calc]");
if (form) {
  const $ = <T extends Element = HTMLElement>(sel: string) => form.querySelector<T>(sel)!;
  const model = $<HTMLSelectElement>("[data-model]");
  const precision = $<HTMLSelectElement>("[data-precision]");
  const context = $<HTMLSelectElement>("[data-context]");
  const requests = $<HTMLInputElement>("[data-requests]");
  const custom = $("[data-custom]");
  const note = $("[data-note]");
  const text = (sel: string, value: string) => ($(sel).textContent = value);
  /** The last value each typed field was read with: a half-typed number leaves the result as it was. */
  const kept: Record<string, number> = {};
  const read = (input: HTMLInputElement, max: number, whole = true) => (kept[input.id] = parseNumber(input.value, whole ? 1 : 0.1, max, whole) ?? kept[input.id] ?? 1);
  const field = (id: string, max: number, whole = true) => read($<HTMLInputElement>(`[data-field="${id}"]`), max, whole);

  const show = () => {
    const known = GPU_MODELS.find((m) => m.id === model.value);
    custom.hidden = !!known;
    for (const o of precision.options) o.disabled = !!known?.only && o.value !== known.only;
    if (precision.selectedOptions[0]?.disabled) precision.value = known!.only!;
    for (const o of context.options) o.disabled = !!known && Number(o.value) > known.maxContext;
    if (context.selectedOptions[0]?.disabled) context.value = [...context.options].filter((o) => !o.disabled).at(-1)!.value;

    const bits = precision.value as Precision;
    const shape: ModelShape = known ?? { fullLayers: field("layers", 200), kvHeads: field("kvHeads", 128), headDim: field("headDim", 1024) };
    const weights = known ? weightsGib(known, bits) : { gib: estimateWeights(field("params", 5000, false), bits), estimated: true };
    const users = read(requests, 10_000);
    const need = memoryNeed(shape, weights.gib, Number(context.value), users);

    text("[data-total]", gib(need.total));
    text('[data-part="weights"]', gib(need.weights));
    text('[data-part="cache"]', gib(need.kv));
    text("[data-working]", form.dataset.sum!.replace("{requests}", users.toLocaleString("en-US")).replace("{each}", need.perRequest.toFixed(2)));
    const bars = form.querySelectorAll("[data-bar]");
    barParts(need).forEach((r, i) => {
      bars[i]!.setAttribute("x", String(r.x));
      bars[i]!.setAttribute("width", String(r.width));
    });
    const first = CARDS.find((c) => cardsNeeded(c, need, shape.kvHeads) === 1);
    for (const card of CARDS) {
      const row = $(`[data-card="${card.id}"]`);
      const n = cardsNeeded(card, need, shape.kvHeads);
      row.toggleAttribute("data-one", card === first);
      row.querySelector("[data-count]")!.textContent = n ? String(n) : form.dataset.many!;
      row.querySelector("[data-fits]")!.textContent = n ? requestsThatFit(card, n, need, shape.kvHeads).toLocaleString("en-US") : "–";
    }
    const notes = [
      known && weights.estimated ? form.dataset.estimate! : "",
      known && known.maxContext < 131072 ? form.dataset.limit!.replace("{tokens}", known.maxContext.toLocaleString("en-US")) : "",
    ].filter(Boolean);
    note.textContent = notes.join(" ");
    note.hidden = !notes.length;
  };
  form.addEventListener("input", show);
  form.addEventListener("input", () => track("demo_use", "guide"), { once: true });
  // A typed field shows the number that was used.
  form.addEventListener("focusout", (e) => {
    const input = e.target;
    if (input instanceof HTMLInputElement && kept[input.id] !== undefined) input.value = kept[input.id]!.toLocaleString("en-US");
  });
  show();
}
