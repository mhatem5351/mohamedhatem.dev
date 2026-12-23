import { describe, expect, it } from "vitest";
import { DEMO_ROWS, answer, distance, figuresInRows, findRow, normalize, parseCell } from "~/lib/grounded-demo";

const edit = (id: string, patch: Partial<{ price: number; stock: number }>) => DEMO_ROWS.map((r) => (r.id === id ? { ...r, ...patch } : r));

describe("the change-the-data demo", () => {
  it("answers from the row, and the answer follows an edited cell", () => {
    expect(answer("How much is the brass lamp?", DEMO_ROWS, "en")).toMatchObject({ status: "answered", kind: "price", figures: [950], corrected: false });
    expect(answer("How much is the brass lamp?", edit("lamp", { price: 700 }), "en")).toMatchObject({ figures: [700] });
    expect(answer("كم بقي من منشفة الكتان؟", DEMO_ROWS, "ar")).toMatchObject({ kind: "stock", figures: [18] });
  });

  it("finds a misspelt Arabic name and says it corrected it", () => {
    const r = answer("بكم المصباخ النحاسى؟", DEMO_ROWS, "ar");
    expect(r).toMatchObject({ status: "answered", kind: "price", figures: [950], corrected: true });
    // the usual spelling variants alone are the same word, not a correction
    expect(findRow("سعر سله خوص", DEMO_ROWS, "ar")).toMatchObject({ row: { id: "basket" }, corrected: false });
  });

  it("asks for the period when a sales question names none, and never invents a figure", () => {
    for (const [q, l] of [["How much did we sell?", "en"], ["كم بعنا؟", "ar"]] as const) expect(answer(q, DEMO_ROWS, l)).toEqual({ status: "asked", kind: "period", rows: [], figures: [] });
  });

  it("says so when the table can't answer", () => {
    for (const [q, l] of [["Who is our best customer?", "en"], ["من أفضل عميل لدينا؟", "ar"], ["How much is the silver ring?", "en"]] as const) expect(answer(q, DEMO_ROWS, l).status, q).toBe("declined");
  });

  it("a refusal is never untrue: no such product, no rule for it, or nothing in the table about it", () => {
    const kind = (q: string, l: "en" | "ar" = "en") => answer(q, DEMO_ROWS, l).kind;
    for (const q of ["How much is the silver ring?", "price of candles"]) expect(kind(q), q).toBe("product");
    expect(kind("بكم الخاتم الفضي؟", "ar")).toBe("product");
    for (const q of ["Which is the cheapest?", "How many products do we have?"]) expect(kind(q), q).toBe("rule");
    expect(kind("ما الأرخص؟", "ar")).toBe("rule");
    for (const q of ["What is the weather?", "Who is our best customer?"]) expect(kind(q), q).toBe("missing");
  });

  it("knows a product by its short name or its plural, and says which one it read", () => {
    expect(answer("How many towels do we have?", DEMO_ROWS, "en")).toMatchObject({ kind: "stock", figures: [18], corrected: true });
    expect(answer("price of soap", DEMO_ROWS, "en")).toMatchObject({ kind: "price", figures: [45], corrected: true });
    expect(answer("How much are the clay mugs?", DEMO_ROWS, "en")).toMatchObject({ status: "answered", figures: [120], corrected: false });
    expect(answer("بكام المصباح؟", DEMO_ROWS, "ar")).toMatchObject({ kind: "price", figures: [950], corrected: true });
    // A shared material is not a product.
    expect(answer("How much is the brass bowl?", DEMO_ROWS, "en")).toMatchObject({ status: "declined", kind: "product" });
  });

  it("adds up and compares from the rows as they are now", () => {
    expect(answer("What is our stock worth?", DEMO_ROWS, "en")).toMatchObject({ kind: "value", figures: [120 * 34 + 45 * 210 + 260 * 18 + 950 * 6] });
    expect(answer("Which product is running low?", edit("basket", { stock: 40 }), "en")).toMatchObject({ kind: "lowest", rows: [{ id: "lamp" }], figures: [6] });
  });

  it("checks every figure of a finished sentence against the rows", () => {
    const r = answer("How much is the brass lamp?", DEMO_ROWS, "en");
    expect(figuresInRows("The brass lamp is 950, with 6 in stock.", r).every((f) => f.ok)).toBe(true);
    expect(figuresInRows("The brass lamp is 990.", r)).toEqual([{ figure: 990, ok: false }]);
  });

  it("accepts whole numbers in either digits and refuses the rest", () => {
    expect(parseCell("٧٥٠")).toBe(750);
    expect(parseCell("1,200")).toBe(1200);
    for (const bad of ["", "-1", "2.5", "abc", "1234567"]) expect(parseCell(bad), bad).toBeUndefined();
  });

  it("levels the usual Arabic variants and measures small typos", () => {
    expect(normalize("إضاءةٌ")).toBe(normalize("اضاءه"));
    expect(distance("مصباح", "مصباخ")).toBe(1);
  });
});
