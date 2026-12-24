/**
 * Every content page as plain Markdown, at the page's own address with ".md" in place of the last slash
 * (/services/ai-chatbots/ → /services/ai-chatbots.md, /ar/… the same): the text without the site around it, for AI
 * assistants and for people who paste a page into one. Built from content/ like the page itself, so the two can't
 * disagree. Not a second page for search engines: _headers sends `X-Robots-Tag: noindex` with every .md file.
 *
 * A new kind of page with text of its own gets a renderer here; scripts/check-dist.mjs fails while one is missing.
 */
import { glossary, glossaryDoubles, glossaryGroups, glossarySources, glossaryTerms } from "@content/glossary.ts";
import { hire } from "@content/hire.ts";
import { profile, type CaseStudy, type Role } from "@content/profile.ts";
import { reach } from "@content/i18n/reach.ts";
import { publishedGuides, publishedServices, sitePages, type PageKind, type SitePage } from "@content/routes.ts";
import { story } from "@content/story.ts";
import { STAGES, type Block, type Faq } from "@content/services.ts";
import { companyOf, roleOf, stackLabel } from "./case";
import { formatDay } from "./dates-text";
import { casesOfPart, clock, filmChapters, filmFile, filmMoment } from "./film";
import { deeperLinks } from "./glossary";
import { format, formatPeriod, localePath, messages, otherLocale, type Locale } from "./i18n";
import { casesOfService, guidesNear, guidesOfCase, guidesOfService, servicesNear, servicesOfCase, servicesOfGuide } from "./related";
import { PATHS, absolute, byLocale, caseStudyBySlug, contact, link } from "./site";

const LINK = /\]\((\/(?!\/)[^)\s]*)\)/g;
/** Site links become whole addresses in the page's language; `**bold**` is Markdown already. */
const text = (t: string, l: Locale): string => t.replace(LINK, (_, path: string) => `](${absolute(localePath(path, l))})`);
const to = (path: string, l: Locale): string => absolute(localePath(path, l));
const bullets = (items: readonly string[]): string => items.map((x) => `- ${x}`).join("\n");
const cell = (t: string): string => t.replace(/\|/g, "\\|");
const colon = (name: string, value: string): string => `**${name}:** ${value}`;

/** Parts of a page, one blank line apart; what is empty is left out. */
type Part = string | false | undefined;
const join = (parts: readonly Part[]): string => parts.filter((p): p is string => !!p).join("\n\n");
const section = (title: string, ...parts: Part[]): Part => {
  const body = join(parts);
  return body && `## ${title}\n\n${body}`;
};

export const markdownPath = (path: string, l: Locale): string => `${localePath(path, l).replace(/\/$/, "")}.md`;

/** A page's blocks. An interactive piece can't be written down: the line says where it is. */
function blocks(items: readonly Block[], page: SitePage, l: Locale): Part[] {
  const m = messages(l);
  return items.map((b) => {
    switch (b.type) {
      case "h2":
        return `## ${b.text}`;
      case "h3":
        return `### ${b.text}`;
      case "p":
        return text(b.text, l);
      case "list":
        return b.items.map((x, i) => `${b.ordered ? `${i + 1}.` : "-"} ${text(x, l)}`).join("\n");
      case "table":
        return join([
          `**${b.caption}**`,
          [b.head, b.head.map((_, i) => (b.numeric?.includes(i) ? "---:" : "---")), ...b.rows].map((r) => `| ${r.map((c) => cell(text(c, l))).join(" | ")} |`).join("\n"),
          b.note && text(b.note, l),
        ]);
      case "callout":
        return [b.title && `**${b.title}**`, text(b.text, l)].flatMap((x) => (x ? [`> ${x}`] : [])).join("\n>\n");
      case "sources":
        return join([`## ${m.guidePage.sources}`, bullets(b.items.map((s) => `[${s.label}](${s.href}) (${format(m.guidePage.checked, { date: formatDay(s.checked, l) })})`))]);
      case "widget":
        return format(reach.mdInteractive[l], { url: `<${to(page.path, l)}>` });
    }
  });
}

const questions = (faqs: readonly Faq[], l: Locale): Part => section(messages(l).servicePage.faqs, ...faqs.map((f) => `### ${f.q[l]}\n\n${text(f.a[l], l)}`));
const serviceLinks = (items: readonly { readonly slug: string }[], l: Locale): string =>
  bullets(publishedServices.filter((s) => items.includes(s)).sort((a, b) => items.indexOf(a) - items.indexOf(b)).map((s) => `[${s.name[l]}](${to(PATHS.service(s.slug), l)}): ${text(s.card[l], l)}`));
const guideLinks = (items: readonly { readonly slug: string }[], l: Locale): string =>
  bullets(publishedGuides.filter((g) => items.includes(g)).sort((a, b) => items.indexOf(a) - items.indexOf(b)).map((g) => `[${g.name[l]}](${to(PATHS.guide(g.slug), l)}): ${text(g.card[l], l)}`));
const caseLinks = (items: readonly CaseStudy[], l: Locale): string => bullets(items.map((c) => `[${c.shortTitle[l]}](${to(PATHS.work(c.slug), l)}): ${c.summary[l]}`));

/** What every copy ends with: how to reach him. */
const reachHim = (l: Locale): Part =>
  section(
    messages(l).nav.contact,
    bullets([
      `${contact("whatsapp").label[l]}: ${contact("whatsapp").href}`,
      `${contact("email").label[l]}: ${contact("email").display}`,
      `[${messages(l).nav.start}](${to(PATHS.start(), l)})`,
    ]),
  );

function service(page: SitePage, l: Locale): Part[] {
  const s = publishedServices.find((x) => x.slug === page.slug)!;
  const p = messages(l).servicePage;
  const stages = messages(l).stages;
  const proofs = s.proofs.flatMap((x) => {
    const cs = caseStudyBySlug(x.case);
    return cs ? [`[${cs.shortTitle[l]}](${to(PATHS.work(cs.slug), l)}): ${text(x.fact.text[l], l)}`] : [];
  });
  return [
    text(s.answer[l], l),
    section(p.fits, bullets(s.fits.map((x) => text(x[l], l)))),
    section(p.doesNotFit, bullets(s.doesNotFit.map((x) => text(x[l], l)))),
    section(p.deliverables, bullets(s.deliverables.map((d) => colon(d.name[l], text(d.text[l], l))))),
    ...blocks(s.body[l], page, l),
    section(p.proof, bullets(proofs)),
    section(p.steps, STAGES.map((id, i) => `${i + 1}. ${colon(stages[id].name, stages[id].text)}${s.needFromYou[id] ? ` ${p.needFromYou}: ${text(s.needFromYou[id][l], l)}` : ""}`).join("\n")),
    section(p.costFactors, bullets(s.costFactors.map((c) => colon(c.name[l], text(c.text[l], l))))),
    questions(s.faqs, l),
    section(
      p.related,
      join([serviceLinks(servicesNear(s.slug), l), guideLinks(guidesOfService(s.slug), l), caseLinks(casesOfService(s.slug).filter((c) => !s.proofs.some((x) => x.case === c.slug)).slice(0, 4), l)]),
    ),
  ];
}

function guide(page: SitePage, l: Locale): Part[] {
  const g = publishedGuides.find((x) => x.slug === page.slug)!;
  const m = messages(l);
  // The sources close the guide on the page too, after the questions.
  const sources = g.body[l].filter((b) => b.type === "sources");
  return [
    text(g.answer[l], l),
    g.ratesChecked && format(m.guidePage.ratesChecked, { date: formatDay(g.ratesChecked, l) }),
    ...blocks(g.body[l].filter((b) => b.type !== "sources"), page, l),
    questions(g.faqs, l),
    ...blocks(sources, page, l),
    section(m.guidePage.service, serviceLinks(servicesOfGuide(g.slug), l)),
    section(m.guidePage.next, guideLinks(guidesNear(g.slug), l)),
  ];
}

function caseStudy(page: SitePage, l: Locale): Part[] {
  const cs = caseStudyBySlug(page.slug!)!;
  const m = messages(l);
  const w = m.work;
  const role = roleOf(cs);
  const facts = (items: CaseStudy["got"]): string => bullets(items.map((f) => f.text[l]));
  return [
    cs.summary[l],
    bullets([
      `${w.labels.context}: ${cs.context[l]}`,
      `${w.page.company}: ${companyOf(cs, l)}`,
      `${w.page.role}: ${role ? role.title[l] : w.freelance}`,
      `${w.labels.contribution}: ${cs.contribution[l]}`,
      `${w.labels.period}: ${formatPeriod(cs.period, l)}`,
    ]),
    section(w.labels.problem, cs.problem[l]),
    section(w.labels.approach, facts(cs.approach)),
    section(w.labels.architecture, cs.architecture.caption[l], cs.depth === "brief" ? w.briefNote : cs.source.includes("mohamed") ? w.architectureNoteApproved : w.architectureNote),
    section(w.labels.outcome, facts(cs.outcome)),
    section(w.labels.figures, bullets(cs.figures.map((f) => `${[f.value[l], f.unit?.[l]].filter(Boolean).join(" ")}: ${f.label[l]}`))),
    section(w.labels.stack, cs.stack.map((t) => stackLabel(t, l)).join(l === "ar" ? "، " : ", ")),
    section(w.page.links, bullets(cs.links.map((x) => `[${x.label[l]}](${byLocale(x.href, l)})`))),
    section(reach.caseServices[l], serviceLinks(servicesOfCase(cs.slug), l)),
    section(reach.caseGuides[l], guideLinks(guidesOfCase(cs.slug, 4), l)),
  ];
}

const roleLines = (r: Role, l: Locale): string =>
  join([
    `### ${r.title[l]}${l === "ar" ? "، " : ", "}${r.company[l]} (${formatPeriod(r.period, l)})`,
    r.summary[l],
    bullets(r.bullets.map((f) => f.text[l])),
    r.caseStudies.length > 0 && caseLinks(r.caseStudies.flatMap((slug) => caseStudyBySlug(slug) ?? []), l),
  ]);

function about(_: SitePage, l: Locale): Part[] {
  const m = messages(l);
  const b = profile.basics;
  return [
    `${b.entity[l]} ${m.aboutPage.globant} ${m.aboutPage.team}`,
    ...b.bio.map((f) => f.text[l]),
    section(m.nav.experience, ...profile.experience.map((r) => roleLines(r, l))),
    section(m.nav.skills, bullets(profile.cv.skills.map((s) => colon(s.label[l], s.items.map((i) => i[l]).join(l === "ar" ? "، " : ", "))))),
    section(m.nav.projects, bullets(profile.projects.map((p) => `[${p.name}](${p.repo}): ${p.description[l]}`))),
    section(
      m.education.degrees,
      bullets(profile.education.map((e) => `${e.degree[l]}${l === "ar" ? "، " : ", "}${e.institution[l]} (${formatPeriod(e.period, l, { expected: e.status === "in-progress" })})`)),
    ),
    section(m.education.certifications, bullets(profile.certifications.map((c) => `${c.name[l]}${l === "ar" ? "، " : ", "}${c.issuer[l]}${c.issued ? ` (${c.issued.slice(0, 4)})` : ""}`))),
    section(m.education.honors, bullets(profile.honors.map((h) => `${h.title[l]}${l === "ar" ? "، " : ", "}${h.issuer[l]}`))),
    section(m.education.languages, bullets(b.languages.map((x) => `${x.name[l]}: ${x.level[l]}`))),
    b.openTo.line[l],
    bullets([`LinkedIn: ${link("linkedin").href}`, `GitHub: ${link("github").href}`]),
  ];
}

function film(_: SitePage, l: Locale): Part[] {
  return [
    reach.storyLead[l],
    `[${reach.filmName[l]}](${absolute(filmFile(l, "wide").src)}) (${clock(story.duration)})`,
    section(
      reach.storyText[l],
      ...filmChapters.map((c) => join([`### [${clock(c.start)}](${absolute(filmMoment(l, c.start))}) ${c.title[l]}`, c.text[l], caseLinks(casesOfPart(c), l)])),
    ),
  ];
}

function terms(page: SitePage, l: Locale): Part[] {
  const comma = l === "ar" ? "، " : ", ";
  const other = otherLocale(l);
  const nameOf = (id: string): string => glossaryTerms.find((t) => t.id === id)![l];
  return [
    glossary.answer[l],
    ...glossaryGroups.flatMap((g) => [
      `## ${g.name[l]}`,
      ...glossaryTerms
        .filter((t) => t.group === g.id)
        .map((t) => {
          const also = [...(t.enAlso ?? []), ...(t.arAlso ?? [])];
          return join([
            `### ${t[l]} (${t[other]})`,
            text(t.def[l], l),
            text(t.why[l], l),
            bullets([
              `${to(page.path, l)}#${t.id}`,
              ...(also.length ? [`${glossary.also[l]}: ${also.join(comma)}`] : []),
              ...(t.see.length ? [`${glossary.see[l]}: ${t.see.map(nameOf).join(comma)}`] : []),
              ...deeperLinks(t, l).map((x) => `[${x.text}](${absolute(x.href)})`),
            ]),
          ]);
        }),
    ]),
    section(glossary.doubles.title[l], glossary.doubles.text[l], bullets(glossaryDoubles.map((d) => `${d.word}: ${d.meanings.map((x) => x.label[l]).join(l === "ar" ? "؛ " : "; ")}`))),
    section(
      glossary.sources.title[l],
      glossary.sources.text[l],
      bullets(glossarySources.map((x) => `[${x.name[l]}](${x.href}): ${x.note[l]} (${format(glossary.sources.checked[l], { date: formatDay(x.checked, l) })})`)),
    ),
  ];
}

function hiring(_: SitePage, l: Locale): Part[] {
  const items = (xs: readonly { readonly name: Record<Locale, string>; readonly text: Record<Locale, string> }[]): string => bullets(xs.map((x) => colon(x.name[l], text(x.text[l], l))));
  const { doors, proof, ways, fit, handover, ten } = hire;
  return [
    text(hire.answer[l], l),
    section(doors.title[l], bullets([colon(doors.project.name[l], doors.project.text[l]), colon(doors.role.name[l], profile.basics.openTo.line[l])])),
    section(proof.title[l], bullets(proof.items.map((x) => `${colon(x.need[l], x.did[l])} [${reach.storyCase[l]}](${to(PATHS.work(x.case), l)})`)), text(proof.more[l], l)),
    section(ways.title[l], ways.lead[l], items(ways.items)),
    section(ways.stepsTitle[l], ways.steps.map((x, i) => `${i + 1}. ${colon(x.name[l], `${ways.you[l]}: ${x.you[l]} ${ways.me[l]}: ${x.me[l]}`)}`).join("\n")),
    section(
      fit.title[l],
      text(fit.lead[l], l),
      [fit.head.map((h) => h[l]), fit.head.map(() => "---"), ...fit.rows.map((x) => [x.when[l], x.best[l], x.why[l]])].map((row) => `| ${row.map(cell).join(" | ")} |`).join("\n"),
    ),
    section(handover.title[l], handover.lead[l], items(handover.items), text(handover.example[l], l)),
    section(ten.title[l], text(ten.lead[l], l), ...ten.items.map((x) => `### ${x.name[l]}\n\n${text(x.text[l], l)}`)),
    section(hire.faqsTitle[l], ...hire.faqs.map((f) => `### ${f.q[l]}\n\n${text(f.a[l], l)}`)),
  ];
}

interface Copy {
  readonly title: (page: SitePage, l: Locale) => string;
  readonly body: (page: SitePage, l: Locale) => readonly Part[];
}
/** The kinds of page that are read, not used: hubs, the CV and the project brief have llms.txt, a PDF and a form. */
const COPIES: Partial<Record<PageKind, Copy>> = {
  service: { title: (p, l) => publishedServices.find((s) => s.slug === p.slug)!.h1[l], body: service },
  guide: { title: (p, l) => publishedGuides.find((g) => g.slug === p.slug)!.h1[l], body: guide },
  case: { title: (p, l) => caseStudyBySlug(p.slug!)!.title[l], body: caseStudy },
  about: { title: (_, l) => messages(l).aboutPage.title, body: about },
  story: { title: (_, l) => reach.storyTitle[l], body: film },
  glossary: { title: (_, l) => glossary.h1[l], body: terms },
  hire: { title: (_, l) => hire.h1[l], body: hiring },
};

export const hasMarkdown = (page: SitePage | undefined): page is SitePage => !!page && page.kind in COPIES;
export const markdownPages: readonly SitePage[] = sitePages.filter(hasMarkdown);

export function markdownOf(page: SitePage, l: Locale): string {
  const copy = COPIES[page.kind];
  if (!copy) throw new Error(`lib/markdown.ts has no renderer for the kind "${page.kind}" (${page.path})`);
  const other = otherLocale(l);
  const updated = (l === "ar" && page.updatedAr) || page.updated;
  const head = bullets([
    `${reach.mdPage[l]}: ${to(page.path, l)}`,
    `${reach.mdAuthor[l]}: [${profile.basics.name[l]}](${to("/", l)})`,
    format(reach.mdDates[l], { published: formatDay(page.published, l), updated: formatDay(updated, l) }),
    `${reach.mdOther[l]}: ${absolute(markdownPath(page.path, other))}`,
  ]);
  return `${join([`# ${copy.title(page, l)}`, head, ...copy.body(page, l), reachHim(l)])}\n`;
}
