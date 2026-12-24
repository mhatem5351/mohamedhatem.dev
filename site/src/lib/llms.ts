/**
 * llms.txt (https://llmstxt.org): a concise, machine-readable summary of the site for AI crawlers and assistants, in
 * English (/llms.txt) and Arabic (/ar/llms.txt), plus llms-full.txt with the service pages' answers, every guide, case
 * study, role, credential and skill in English. It opens with the one sentence that describes him everywhere, then what a
 * client looks for (services, guides, work, contact); roles and credentials follow. Every page is linked twice: the page
 * itself, which is the address to cite, and its Markdown copy (lib/markdown.ts). Built from content/ only. Public facts
 * only; the unnamed client stays unnamed.
 */
import { reach } from "@content/i18n/reach.ts";
import { guideGroups, pageByPath, serviceGroups, sitePages, type PageKind } from "@content/routes.ts";
import type { PageBase } from "@content/services.ts";
import { formatPeriod, localePath, messages, type Locale } from "./i18n";
import { FEED } from "./feed";
import { hasMarkdown, markdownPath } from "./markdown";
import { CV_PDF, PATHS, absolute, caseStudies, contact, byLocale, link, profile } from "./site";

const en = "en" as const;
const b = profile.basics;
const url = (path: string): string => absolute(path);

function header(): string[] {
  return [
    `# ${b.name.en}`,
    "",
    `> ${b.entity.en} ${messages(en).aboutPage.globant}`,
    "",
    b.intro.en,
    "",
    `Time zone ${b.location.utcOffset.en}. Every page is in English and in Arabic (the same address under /ar/).`,
    "",
  ];
}

/** Page copy as plain Markdown: absolute links in the text's language, no emphasis marks. */
const plain = (text: string, l: Locale = en): string => text.replace(/\*\*/g, "").replace(/\]\((\/[^)]*)\)/g, (_, path: string) => `](${url(localePath(path, l))})`);

/** "[AI chatbots](page) ([Markdown](copy))" */
function entry(name: string, path: string, l: Locale): string {
  const copy = hasMarkdown(pageByPath(path)) ? ` ([Markdown](${url(markdownPath(path, l))}))` : "";
  return `[${name}](${url(localePath(path, l))})${copy}`;
}

/** Pages that answer a question: the card on one line; in full, the page's answer and its questions. */
function answers<T extends PageBase>(title: string, items: readonly T[], pathOf: (item: T) => string, full: boolean, l: Locale): string[] {
  const out = [`## ${title}`, ""];
  for (const x of items) {
    out.push(`- ${entry(x.name[l], pathOf(x), l)}: ${plain(x.card[l], l)}`);
    if (!full) continue;
    out.push(`  - ${plain(x.answer[l], l)}`);
    for (const f of x.faqs) out.push(`  - ${plain(f.q[l], l)} ${plain(f.a[l], l)}`);
  }
  out.push("");
  return out;
}

const services = (full: boolean, l: Locale = en): string[] =>
  answers(l === "en" ? "Services" : messages(l).nav.services, serviceGroups.flatMap((g) => g.items), (s) => PATHS.service(s.slug), full, l);
const guides = (full: boolean, l: Locale = en): string[] =>
  answers(l === "en" ? "Guides" : messages(l).nav.guides, guideGroups.flatMap((g) => g.items), (g) => PATHS.guide(g.slug), full, l);

/** The pages that stand on their own: the career video, and the glossary and the hiring page once they are listed. */
const NAMES: Partial<Record<PageKind, (typeof reach)["nameStory" | "nameGlossary" | "nameHire"]>> = { story: reach.nameStory, glossary: reach.nameGlossary, hire: reach.nameHire };
const morePages = (l: Locale): string[] => sitePages.flatMap((p) => (NAMES[p.kind] ? [`- ${entry(NAMES[p.kind]![l], p.path, l)}: ${p.description[l]}`] : []));

function experience(full: boolean): string[] {
  const out = ["## Experience", ""];
  for (const r of profile.experience) {
    const line = `- ${r.title.en}, ${r.company.en} (${formatPeriod(r.period, en)}; ${r.employmentType}${r.workMode ? `, ${r.workMode}` : ""}; ${r.location.en}): ${r.summary.en}`;
    out.push(line);
    if (full) for (const f of r.bullets) out.push(`  - ${f.text.en}`);
  }
  out.push("");
  return out;
}

function work(full: boolean, l: Locale = en): string[] {
  const out = [`## ${l === "en" ? "Case studies" : messages(l).nav.work}`, ""];
  for (const c of caseStudies) {
    out.push(`- ${entry(c.title[l], PATHS.work(c.slug), l)}: ${c.summary[l]}`);
    if (full) {
      out.push(`  - Context: ${c.context.en}. My part: ${c.contribution.en}.`);
      out.push(`  - Problem: ${c.problem.en}`);
      for (const f of c.approach) out.push(`  - Approach: ${f.text.en}`);
      for (const f of c.outcome) out.push(`  - Outcome: ${f.text.en}`);
      out.push(`  - Stack: ${(c.stack as readonly (string | Record<"en" | "ar", string>)[]).map((t) => byLocale(t, "en")).join(", ")}`);
      for (const l of c.links) out.push(`  - ${l.label.en}: ${byLocale(l.href as string | Record<"en" | "ar", string>, "en")}`);
    }
  }
  out.push("");
  return out;
}

function openSource(full: boolean): string[] {
  const out = ["## Open source", ""];
  for (const p of profile.projects.filter((x) => full || x.featured)) {
    out.push(`- [${p.name}](${p.repo}): ${p.description.en}`);
    if (full) for (const h of p.highlights) out.push(`  - ${h.text.en}`);
  }
  out.push("");
  return out;
}

function education(): string[] {
  const out = ["## Education and certifications", ""];
  for (const e of profile.education)
    out.push(`- ${e.degree.en}, ${e.institution.en} (${formatPeriod(e.period, en, { expected: e.status === "in-progress" })}${e.status === "in-progress" ? ", in progress" : ""})${e.notes ? `: ${e.notes.en}` : ""}`);
  for (const c of profile.certifications) out.push(`- ${c.name.en}, ${c.issuer.en}${c.issued ? ` (earned ${c.issued.slice(0, 4)})` : ""}`);
  for (const h of profile.honors) out.push(`- Award: ${h.title.en}, ${h.issuer.en}`);
  out.push("");
  return out;
}

function skills(): string[] {
  const out = ["## Skills", ""];
  // Listed-only skills (a CV line's optional `alsoUsed`, round 7 HM-17) follow the evidenced ones.
  for (const line of profile.cv.skills) {
    const also = (line as { alsoUsed?: readonly { en: string }[] }).alsoUsed;
    out.push(`- ${line.label.en}: ${line.items.map((i) => i.en).join(", ")}${also?.length ? `; also used: ${also.map((i) => i.en).join(", ")}` : ""}`);
  }
  out.push("");
  return out;
}

function contactLines(): string[] {
  return [
    "## Contact",
    "",
    `- Email: ${contact("email").display} (also ${contact("gmail").display})`,
    `- WhatsApp: ${contact("whatsapp").display} (${contact("whatsapp").href})`,
    `- LinkedIn: ${link("linkedin").href}`,
    `- GitHub: ${link("github").href}`,
    `- [Start a project](${url(PATHS.start())}): a few questions that become a message to send him`,
    `- Contact form and AI assistant: ${url("/")}#contact`,
    "",
  ];
}

function optional(full: boolean): string[] {
  return [
    "## Optional",
    "",
    ...morePages(en),
    `- ${entry("About", PATHS.about, en)}: experience, how he works, education`,
    `- [CV (web page)](${url(PATHS.cv)}): the same facts as a printable CV`,
    `- [CV (PDF)](${url(CV_PDF.en)})`,
    `- [Arabic version of the site](${url(localePath("/", "ar"))}): the same content written in Arabic ([summary](${url("/ar/llms.txt")}))`,
    `- [New guides as a feed](${url(FEED.en)}) (Atom)`,
    `- [Privacy](${url(PATHS.privacy)}): what the site, the assistant and the contact form process`,
    ...(full ? [] : [`- [Full details](${url("/llms-full.txt")}): every role, case study, credential and skill`]),
    `- [Source code of this site](${link("site-source").href})`,
    "",
  ];
}

/** Roles he would take: after the client's part. */
const openTo = (): string[] => [b.openTo.line.en, ""];

export function llmsTxt(): string {
  return [...header(), ...services(false), ...guides(false), ...work(false), ...contactLines(), ...experience(false), ...openTo(), ...openSource(false), ...optional(false)].join("\n");
}

/** The Arabic summary: the same parts for an Arabic question, in the words of the Arabic pages. */
export function llmsTxtAr(): string {
  const l = "ar" as const;
  const m = messages(l);
  return [
    `# ${b.name.ar}`,
    "",
    `> ${b.entity.ar} ${m.aboutPage.globant}`,
    "",
    b.intro.ar,
    "",
    ...services(false, l),
    ...guides(false, l),
    ...work(false, l),
    `## ${m.nav.contact}`,
    "",
    `- ${contact("whatsapp").label.ar}: ${contact("whatsapp").href}`,
    `- ${contact("email").label.ar}: ${contact("email").display}`,
    `- ${entry(m.nav.start, PATHS.start(), l)}`,
    "",
    `## ${m.nav.about}`,
    "",
    `- ${entry(m.aboutPage.title, PATHS.about, l)}`,
    ...morePages(l),
    `- ${entry(m.nav.cv, PATHS.cv, l)} ([PDF](${url(CV_PDF.ar)}))`,
    `- [${reach.feedName.ar}](${url(FEED.ar)})`,
    `- [English](${url("/llms.txt")})`,
    "",
  ].join("\n");
}

export function llmsFullTxt(): string {
  return [
    ...header(),
    ...services(true),
    ...guides(true),
    ...work(true),
    ...contactLines(),
    "## About",
    "",
    ...b.bio.map((f) => f.text.en),
    "",
    ...experience(true),
    ...openTo(),
    ...openSource(true),
    ...education(),
    ...skills(),
    `Languages: ${b.languages.map((l) => `${l.name.en} (${l.level.en})`).join(", ")}.`,
    "",
    ...optional(true),
  ].join("\n");
}
