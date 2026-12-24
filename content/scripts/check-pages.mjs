// The rules of the client pages (services, guides, their hubs, the home questions, the project brief, the cases' client
// fields), used by check-content.mjs and tested in site/tests/unit/copy-facts.test.ts. Pure: data in, problems out.
// An unpublished service or guide is held to the same rules, so publishing it is a one-word change.

const EASTERN_DIGITS = /[٠-٩۰-۹]/;
const ARABIC_LETTER = /[؀-ۿ]/;
/** What the pages never promise until Mohamed gives the fact (content/README.md, "Client pages"). */
const PROMISES = /\bavailable now\b|\bguarantee[ds]?\b|\breply within\b|\bfully compliant\b|متاح الآن للعمل|أضمن لك|نضمن لك|الرد خلال/i;
/** Eastern digits on purpose: the Arabic test sheet asks a question typed the way a customer may type it. */
const DIGITS_ALLOWED = /٥٠٠/g;
const DAY = 86_400_000;
/** Meta may change its rates on the first day of a quarter. */
export const RATES_MAX_DAYS = 100;

const chars = (s) => [...s].length;
/** Words as a reader counts them: markup out, a number with its unit is one word. */
export const words = (s) => s.replace(/\]\([^)]*\)/g, " ").replace(/\*\*|\[/g, " ").trim().split(/\s+/).length;
const isL10n = (v) => v && typeof v === "object" && !Array.isArray(v) && typeof v.en === "string" && typeof v.ar === "string";
const repeated = (list) => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];

/**
 * @param {{ services: any[], guides: any[], faqSets: Record<string, any[]>, bodies: Record<string, any>, copies?: Record<string, any>, brief: Record<string, any[]>,
 *   cases: any[], paths: string[], stages: readonly string[], evalCases: number, banned: RegExp, today: Date }} data
 * @returns {{ errors: string[], warnings: string[] }}
 */
export function checkPages({ services, guides, faqSets, bodies, copies = {}, brief, cases, paths, stages, evalCases, banned, today }) {
  const errors = [];
  const warnings = [];
  const fail = (m) => errors.push(m);
  const known = new Set(paths);
  const caseSlugs = new Set(cases.map((c) => c.slug));
  const serviceSlugs = new Set(services.map((s) => s.slug));
  const guideSlugs = new Set(guides.map((g) => g.slug));
  const needIds = new Set(brief.needs.map((n) => n.id));

  const max = (where, value, limit) => {
    for (const loc of ["en", "ar"]) if (chars(value[loc]) > limit) fail(`${where}.${loc} is ${chars(value[loc])} chars (max ${limit}): ${value[loc]}`);
  };
  /** Any string a visitor reads: digits, banned words and promises, and its inline links. */
  const text = (where, s, loc) => {
    if (!s.trim()) return fail(`${where}: empty`);
    if (loc === "ar" && EASTERN_DIGITS.test(s.replace(DIGITS_ALLOWED, ""))) fail(`${where}: Eastern Arabic digits`);
    if (loc === "en" && banned.test(s)) fail(`${where}: banned word: ${s.match(banned)[0]}`);
    if (PROMISES.test(s)) fail(`${where}: promises something he hasn't confirmed: ${s.match(PROMISES)[0]}`);
    if ((s.match(/\*\*/g)?.length ?? 0) % 2) fail(`${where}: unbalanced **`);
    for (const [, href] of s.matchAll(/\]\(([^)]*)\)/g)) {
      if (!href.startsWith("/")) fail(`${where}: ${href} belongs in a sources block, not in the text`);
      else if (!known.has(href.replace(/[?#].*$/, ""))) fail(`${where}: ${href} is not a page of the site (English path, with a trailing slash)`);
    }
  };
  const both = (where, value) => {
    text(`${where}.en`, value.en, "en");
    text(`${where}.ar`, value.ar, "ar");
    if (value.en !== value.ar && !ARABIC_LETTER.test(value.ar)) fail(`${where}.ar: has no Arabic letters`);
  };
  const deep = (where, value) => {
    if (isL10n(value)) both(where, value);
    else if (Array.isArray(value)) value.forEach((v, i) => deep(`${where}[${v?.id ?? v?.slug ?? i}]`, v));
    else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) if (k !== "body") deep(`${where}.${k}`, v);
  };
  const faqs = (where, list) => {
    for (const id of repeated(list.map((f) => f.id))) fail(`${where}: question id "${id}" is used twice`);
    for (const f of list)
      for (const loc of ["en", "ar"]) {
        const n = words(f.a[loc]);
        if (n < 40 || n > 80) fail(`${where} question "${f.id}" (${loc}): the answer has ${n} words (40 to 80)`);
      }
  };
  const body = (where, b) => {
    for (const loc of ["en", "ar"]) {
      const ids = b[loc].flatMap((x) => (x.type === "h2" || x.type === "h3" ? [x.id] : []));
      for (const id of repeated(ids)) fail(`${where}.${loc}: heading id "${id}" is used twice`);
      b[loc].forEach((x, i) => {
        const at = `${where}.${loc}[${i}]`;
        for (const s of [x.text, x.title, x.caption, x.note, ...(x.type === "list" ? x.items : []), ...(x.head ?? []), ...(x.rows ?? []).flat()])
          // An empty cell is a statement (the test sheet's answer column), any other string must say something.
          if (typeof s === "string" && !(x.type === "table" && s === "")) text(at, s, loc);
        if (x.type === "table") for (const r of x.rows) if (r.length !== x.head.length) fail(`${at}: a row has ${r.length} cells for ${x.head.length} columns: ${r[0]}`);
        if (x.type === "sources")
          for (const s of x.items) {
            if (!/^https:\/\//.test(s.href)) fail(`${at}: source without https: ${s.href}`);
            if (!/^\d{4}-\d{2}-\d{2}$/.test(s.checked) || Date.parse(s.checked) > today.getTime()) fail(`${at}: source checked on "${s.checked}"`);
          }
      });
    }
    const shape = (loc) => b[loc].flatMap((x) => (x.type === "h2" ? [x.id] : [])).join();
    if (shape("en") !== shape("ar")) fail(`${where}: the two languages have different sections (${shape("en")} / ${shape("ar")})`);
  };

  for (const [kind, list] of [["service", services], ["guide", guides]]) {
    for (const key of ["slug", "order"]) for (const v of repeated(list.map((p) => p[key]))) fail(`${kind}s: ${key} ${v} is used twice`);
    for (const p of list) {
      const where = `${kind} ${p.slug}`;
      max(`${where} title`, p.meta.title, 60);
      max(`${where} description`, p.meta.description, 155);
      max(`${where} name`, p.name, 40);
      max(`${where} card`, p.card, 140);
      for (const loc of ["en", "ar"]) if (words(p.answer[loc]) > 60) fail(`${where} answer.${loc} has ${words(p.answer[loc])} words (max 60)`);
      deep(where, p);
      faqs(where, p.faqs);
      body(where, p.body);
    }
  }
  for (const s of services) {
    const where = `service ${s.slug}`;
    if (!needIds.has(s.need)) fail(`${where}: unknown need ${s.need}`);
    if (!s.proofs.length) fail(`${where}: no proof`);
    if (!s.doesNotFit.length) fail(`${where}: say who it is not for`);
    for (const p of s.proofs) {
      if (!caseSlugs.has(p.case)) fail(`${where}: unknown case study ${p.case}`);
      if (!p.fact.source.length) fail(`${where}: the fact about ${p.case} has no source`);
    }
    for (const x of s.related.services) if (!serviceSlugs.has(x) || x === s.slug) fail(`${where}: related service ${x}`);
    for (const x of s.related.guides) if (!guideSlugs.has(x)) fail(`${where}: unknown guide ${x}`);
    for (const x of Object.keys(s.needFromYou)) if (!stages.includes(x)) fail(`${where}: unknown stage ${x}`);
  }
  for (const g of guides) {
    if (!serviceSlugs.has(g.service)) fail(`guide ${g.slug}: unknown service ${g.service}`);
    if (g.relatedGuide && (!guideSlugs.has(g.relatedGuide) || g.relatedGuide === g.slug)) fail(`guide ${g.slug}: related guide ${g.relatedGuide}`);
    if (!g.ratesChecked) continue;
    const days = Math.floor((today.getTime() - Date.parse(g.ratesChecked)) / DAY);
    if (Number.isNaN(days) || days < 0) fail(`guide ${g.slug}: ratesChecked "${g.ratesChecked}"`);
    else if (days > RATES_MAX_DAYS) warnings.push(`guide ${g.slug}: its rates were checked ${days} days ago; check them again (README.md, "Rates")`);
  }
  // The chatbot service states the size of this site's own test set: it is counted, never typed from memory.
  const chatbots = services.find((s) => s.slug === "ai-chatbots");
  if (chatbots)
    for (const loc of ["en", "ar"]) {
      const says = JSON.stringify([chatbots.answer[loc], chatbots.body[loc], chatbots.faqs.map((f) => f.a[loc])]);
      if (!new RegExp(`\\b${evalCases}\\b`).test(says)) fail(`service ai-chatbots (${loc}) must state the eval set's real size, ${evalCases}`);
    }

  for (const [where, list] of Object.entries(faqSets)) {
    deep(where, list);
    faqs(where, list);
  }
  for (const [where, b] of Object.entries(bodies)) body(where, b);
  // Pages with a data file of their own (the glossary, the hiring page): the same words, digits, promises and links rules.
  for (const [where, copy] of Object.entries(copies)) deep(where, copy);

  for (const [name, list] of Object.entries(brief)) {
    deep(`brief ${name}`, list);
    for (const id of repeated(list.map((o) => o.id))) fail(`brief ${name}: id "${id}" is used twice`);
  }
  for (const n of brief.needs) {
    if (n.closest && !caseSlugs.has(n.closest)) fail(`brief need ${n.id}: unknown case study ${n.closest}`);
    if (!n.needFromYou.length || !n.costFactors.length) fail(`brief need ${n.id}: needs needFromYou and costFactors`);
  }

  for (const c of cases) {
    if (!serviceSlugs.has(c.service)) fail(`case ${c.slug}: unknown service ${c.service}`);
    if (!c.needed?.en || !c.got?.length) fail(`case ${c.slug}: say what the client needed and got`);
    for (const x of Object.keys(c.delivery ?? {})) if (!stages.includes(x)) fail(`case ${c.slug}: unknown stage ${x}`);
  }
  return { errors, warnings };
}
