import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { profile } from "@content/profile.ts";
import { guideGroups, publishedGuides, publishedServices, serviceGroups, sitePages } from "@content/routes.ts";
import { story } from "@content/story.ts";
import { dataset } from "~/lib/jsonld-nodes";
import { CATALOG_ID, PERSON_ID, WEBSITE_ID, caseStudyJsonLd, pageJsonLd, person, temporalCoverage, website } from "~/lib/jsonld";

/** The unnamed client's hashed n-grams: the repository's one list (the names are never written). */
const CONFIDENTIAL = JSON.parse(readFileSync(new URL("../../../worker/src/chat/confidential-hashes.json", import.meta.url), "utf8")) as { canonical: string[]; variants: string[] };
const FORBIDDEN = new Set([...CONFIDENTIAL.canonical, ...CONFIDENTIAL.variants]);
type Node = Record<string, unknown>;
const LOCALES = ["en", "ar"] as const;
const SITE = "https://mohamedhatem.dev";
/** Every page of the list in both languages, with its nodes. */
const pages = LOCALES.flatMap((l) => sitePages.map((page) => ({ page, l, url: `${SITE}${l === "ar" ? "/ar" : ""}${page.path}`, nodes: pageJsonLd(page, l) as Node[] })));
const all = pages.flatMap((p) => p.nodes);
const ofType = (nodes: Node[], type: string) => nodes.find((n) => n["@type"] === type);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const namesClient = (text: string) => {
  const words = text.normalize("NFKC").toLowerCase().replace(/\p{M}/gu, "").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  for (let i = 0; i < words.length; i++)
    for (let n = 1; n <= 3 && i + n <= words.length; n++)
      if (FORBIDDEN.has(createHash("sha256").update(words.slice(i, i + n).join(" ")).digest("hex"))) return true;
  return false;
};

describe("JSON-LD", () => {
  it("describes the person with the binding facts", () => {
    const p = person();
    expect(p["@type"]).toBe("Person");
    expect(p.jobTitle).toBe("AI Team Lead");
    expect(JSON.stringify(p.worksFor)).toContain("Globant");
    expect(p.sameAs).toEqual(expect.arrayContaining(["https://www.linkedin.com/in/mohamed-hatem-6a5790173", "https://github.com/mhatem5351"]));
    expect(String(p.image)).toMatch(/^https:\/\/mohamedhatem\.dev\//);
    // The M.Sc. is in progress: Cairo University is not an alma mater yet.
    expect(JSON.stringify(p.alumniOf ?? "")).not.toContain("Cairo University");
    // The sources don't say which part of "Mohamed Hatem Radwan" is the family name: none is guessed.
    expect(p).not.toHaveProperty("familyName");
    expect(p).not.toHaveProperty("givenName");
    expect(p.alternateName).toEqual(expect.arrayContaining(["Mohamed Hatem Radwan", "محمد حاتم"]));
  });

  it("lists the CV's certification as a credential: AWS Certified Machine Learning – Specialty (2022), nothing else", () => {
    expect(person().hasCredential).toEqual([
      {
        "@type": "EducationalOccupationalCredential",
        name: "AWS Certified Machine Learning – Specialty",
        credentialCategory: "certification",
        recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
        dateCreated: "2022",
      },
    ]);
  });

  it("describes the Person and the WebSite once: the same content on every page and in both languages", () => {
    for (const id of [PERSON_ID, WEBSITE_ID]) {
      const bodies = new Set(all.filter((n) => n["@id"] === id).map((n) => JSON.stringify(n)));
      expect(bodies.size, id).toBe(1);
    }
    expect(JSON.stringify(website())).toContain("محمد حاتم");
  });

  it("puts the WebSite node on every page that refers to it", () => {
    for (const { nodes, url } of pages) {
      expect(ofType(nodes, "WebSite"), url).toBeDefined();
      expect(ofType(nodes, "Person"), url).toBeDefined();
    }
  });

  it("dates every case study with full ISO dates, and never presents a role's dates as the project's", () => {
    for (const cs of profile.caseStudies) {
      const article = caseStudyJsonLd(cs.slug, "en").find((n) => (n as Node)["@type"] === "Article") as Node;
      expect(article.datePublished).toMatch(ISO_DATE);
      expect(article.dateModified).toMatch(ISO_DATE);
      const about = article.about as Node;
      const role = profile.experience.find((r) => r.id === cs.roleId);
      const datedByRole = !!role && role.period.start === cs.period.start && role.period.end === cs.period.end;
      if (datedByRole) {
        expect(about).not.toHaveProperty("dateCreated");
        expect(about).not.toHaveProperty("temporalCoverage");
      }
    }
    const lc = caseStudyJsonLd("logic-controls-website", "en").find((n) => (n as Node)["@type"] === "Article") as Node;
    expect((lc.about as Node).temporalCoverage).toBe("2026");
    expect(temporalCoverage({ start: "2023-04", end: null })).toBe("2023-04/..");
  });

  it("puts codeRepository only on a SoftwareSourceCode node", () => {
    const json = JSON.stringify(all);
    expect(json).not.toMatch(/"@type":"(?!SoftwareSourceCode)[^"]+"[^{}]*"codeRepository"/);
  });

  it("emits valid, safe JSON for every page in both languages", () => {
    expect(CONFIDENTIAL.canonical.length).toBeGreaterThan(0);
    for (const item of all) {
      const json = JSON.stringify(item);
      expect(JSON.parse(json)).toBeTruthy();
      expect(namesClient(json)).toBe(false);
      expect(json).not.toMatch(/holds? an? M\.?Sc/i);
    }
  });

  it("names a client (about.sponsor) only where it approved being named: the Saudi Tourism Authority and Al Majed Oud", () => {
    for (const cs of profile.caseStudies)
      for (const l of ["en", "ar"] as const) {
        const article = caseStudyJsonLd(cs.slug, l).find((n) => (n as Node)["@type"] === "Article") as Node;
        const about = article.about as Node;
        expect(about["@type"]).toBe("CreativeWork");
        if (cs.slug === "almajed-sales-assistant") {
          // Contract work outside the experience list: the client is the organisation and the sponsor; dated by its own period.
          const sponsor = about.sponsor as Node;
          expect(sponsor.name).toBe(l === "en" ? "Al Majed Oud" : "الماجد للعود");
          expect(sponsor.alternateName).toContain(l === "en" ? "الماجد للعود" : "Al Majed Oud");
          expect((about.producer as Node).name).toBe(l === "en" ? "Al Majed Oud" : "الماجد للعود");
          expect(about).toHaveProperty("dateCreated", "2026");
          continue;
        }
        if (cs.slug !== "sta-tourism-assistants") {
          expect(about, cs.slug).not.toHaveProperty("sponsor");
          continue;
        }
        expect(article.headline).toBe(cs.title[l]);
        expect((about.producer as Node).name).toBe("Globant");
        const sponsor = about.sponsor as Node;
        expect(sponsor["@type"]).toBe("Organization");
        expect(sponsor.name).toBe(l === "en" ? "Saudi Tourism Authority" : "الهيئة السعودية للسياحة");
        expect(sponsor.alternateName).toContain("STA");
        // Dated by the Globant role: no project dates are claimed.
        expect(about).not.toHaveProperty("dateCreated");
      }
  });

  it("gives each kind of page its own type, with its own URL, name and dates", () => {
    const TYPES = { home: "ProfilePage", cv: "ProfilePage", about: "AboutPage", services: "CollectionPage", guides: "CollectionPage", work: "CollectionPage", service: "WebPage", guide: "Article", case: "Article", start: "WebPage", privacy: "WebPage", story: "WebPage", glossary: "WebPage", hire: "WebPage" };
    for (const { page, l, url, nodes } of pages) {
      const own = ofType(nodes, TYPES[page.kind])!;
      expect(own, url).toBeDefined();
      expect(own.url).toBe(url);
      expect(own.inLanguage).toBe(l);
      expect(own.datePublished).toBe(page.published);
      expect(own.dateModified).toBe((l === "ar" ? page.updatedAr : undefined) ?? page.updated);
      if (page.kind !== "guide" && page.kind !== "case") expect([own.name, own.description]).toEqual([page.title[l], page.description[l]]);
    }
  });

  it("the Arabic page's own date counts when it has one", () => {
    const page = { ...sitePages.find((p) => p.kind === "privacy")!, updated: "2026-12-01", updatedAr: "2026-12-20" };
    const modified = (l: "en" | "ar") => ofType(pageJsonLd(page, l) as Node[], "WebPage")!.dateModified;
    expect([modified("en"), modified("ar")]).toEqual(["2026-12-01", "2026-12-20"]);
  });

  it("offers each service as a Service of the Person: its type, and the languages of the page where a project starts", () => {
    expect(publishedServices.length).toBeGreaterThan(0);
    for (const { page, l, url, nodes } of pages.filter((p) => p.page.kind === "service")) {
      const service = publishedServices.find((s) => s.slug === page.slug)!;
      const node = ofType(nodes, "Service")!;
      expect(node).toMatchObject({ "@id": `${url}#service`, name: service.name[l], serviceType: service.serviceType[l], description: page.description[l], provider: { "@id": PERSON_ID } });
      expect(node.availableChannel).toEqual({ "@type": "ServiceChannel", serviceUrl: `${SITE}${l === "ar" ? "/ar" : ""}/start/`, availableLanguage: ["ar", "en"] });
      expect((ofType(nodes, "WebPage")!.mainEntity as Node)["@id"]).toBe(node["@id"]);
    }
  });

  it("lists on each hub the pages the hub shows, in order", () => {
    const listOf = (kind: string) => ((ofType(pages.find((p) => p.page.kind === kind && p.l === "en")!.nodes, "CollectionPage")!.mainEntity as Node).itemListElement as Node[]).map((i) => String(i.url).replace(SITE, ""));
    expect(listOf("services")).toEqual(serviceGroups.flatMap((g) => g.items).map((s) => `/services/${s.slug}/`));
    expect(listOf("guides")).toEqual(guideGroups.flatMap((g) => g.items).map((g) => `/guides/${g.slug}/`));
    expect(listOf("work").sort()).toEqual(profile.caseStudies.map((c) => `/work/${c.slug}/`).sort());
  });

  it("the career video: what Google asks for, and parts that follow each other to the end", () => {
    for (const { page, l, url, nodes } of pages.filter((p) => p.page.kind === "story")) {
      const video = ofType(nodes, "VideoObject")!;
      expect((ofType(nodes, "WebPage")!.mainEntity as Node)["@id"]).toBe(video["@id"]);
      expect(String(video.name).length * String(video.description).length).toBeGreaterThan(0);
      expect(video.uploadDate).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
      expect(video.duration).toMatch(/^PT(\d+M)?(\d+S)?$/);
      expect(video.contentUrl).toBe(`${SITE}${story.files[l].wide.src}`);
      expect(video.contentUrl).not.toBe(url);
      expect((video.thumbnailUrl as string[])[0]).toBe(`${SITE}${story.files[l].wide.poster}`);
      expect(video.inLanguage).toBe(l);
      for (const c of story.chapters) expect(video.transcript).toContain(c.text[l]);
      const clips = (video.hasPart ?? []) as { name: string; startOffset: number; endOffset: number; url: string }[];
      expect(clips).toHaveLength(story.chapters.length > 1 ? story.chapters.length : 0);
      clips.forEach((c, i) => {
        expect(c.url).toBe(`${url}?t=${c.startOffset}`);
        expect(c.startOffset - story.chapters[i]!.start).toBeLessThan(1);
        expect(c.startOffset).toBeGreaterThanOrEqual(story.chapters[i]!.start);
        expect(c.endOffset).toBe(clips[i + 1]?.startOffset ?? story.duration);
        expect(c.endOffset).toBeGreaterThan(c.startOffset);
      });
      expect(page.path).toBe("/story/");
    }
    // One video, one page about it.
    expect(all.filter((n) => n["@type"] === "VideoObject")).toHaveLength(2);
  });

  it("the catalog lists every service once, by group; the Person points to it", () => {
    const hub = pages.find((p) => p.page.kind === "services" && p.l === "en")!;
    const catalog = ofType(hub.nodes, "OfferCatalog")!;
    expect(catalog["@id"]).toBe(CATALOG_ID);
    expect(person().hasOfferCatalog).toEqual({ "@id": CATALOG_ID });
    const urls = (catalog.itemListElement as { itemListElement: { url: string }[] }[]).flatMap((g) => g.itemListElement.map((s) => s.url));
    expect([...urls].sort()).toEqual(publishedServices.map((s) => `${SITE}/services/${s.slug}/`).sort());
  });

  it("states every role on the pages about him, and only one employer", () => {
    for (const { nodes } of pages.filter((p) => ["home", "cv", "about"].includes(p.page.kind))) {
      const main = (nodes.find((n) => ["ProfilePage", "AboutPage"].includes(n["@type"] as string)) as Node).mainEntity as Node;
      expect(main["@id"]).toBe(PERSON_ID);
      const roles = main.hasOccupation as { startDate: string; endDate?: string }[];
      expect(roles).toHaveLength(profile.experience.length);
      expect(roles[0]!.startDate).toBe("2026-04");
      expect(roles.filter((r) => !r.endDate)).toHaveLength(1);
    }
    expect(person().worksFor).toMatchObject({ "@type": "Organization", name: "Globant" });
  });

  it("a guide names its subject and cites the sources listed under it", () => {
    for (const { page, l, nodes } of pages.filter((p) => p.page.kind === "guide")) {
      const guide = publishedGuides.find((g) => g.slug === page.slug)!;
      const article = ofType(nodes, "Article")!;
      expect((article.about as Node[]).length, page.path).toBeGreaterThan(0);
      const sources = guide.body[l].flatMap((b) => (b.type === "sources" ? b.items.map((x) => x.href) : []));
      expect(((article.citation ?? []) as Node[]).map((c) => c.url), page.path).toEqual(sources);
    }
  });

  it("a dataset says how it may be used and where to download it, or isn't one", () => {
    const info = { name: "Test set", description: "Thirty questions in Arabic with the passages that answer them, scored per model.", url: `${SITE}/guides/x/#data`, published: "2026-12-24", license: "https://creativecommons.org/licenses/by/4.0/", files: [{ href: `${SITE}/data/x.csv`, format: "text/csv" }] };
    expect(dataset(info, { "@id": PERSON_ID })).toMatchObject({ "@type": "Dataset", "@id": info.url, license: info.license, distribution: [{ "@type": "DataDownload", contentUrl: info.files[0]!.href }] });
    expect(() => dataset({ ...info, files: [] }, {})).toThrow(/no file/);
    expect(() => dataset({ ...info, description: "Short." }, {})).toThrow(/50 to 5,000/);
  });

  it("claims nothing the site doesn't state: no price, rating, review, service area, FAQ or business type", () => {
    for (const { url, nodes } of pages) {
      const json = JSON.stringify(nodes);
      expect(json, url).not.toMatch(/"(?:offers|price|priceRange|priceSpecification|aggregateRating|review|areaServed|openingHours|telephone)"/);
      expect(json, url).not.toMatch(/"@type":"(?:FAQPage|Question|ProfessionalService|LocalBusiness|Offer|AggregateRating|Review)"/);
    }
    expect(person().description).toBe(`${profile.basics.entity.en} He is AI Team Lead at Globant.`);
    expect(person().knowsAbout).toEqual(expect.arrayContaining(["AI agents", "AI chatbots"]));
    expect((person().knowsAbout as string[])[0]).toBe("AI agents");
    // One subject, one entry: not "RAG" beside its full name.
    expect((person().knowsAbout as string[]).filter((x) => /\bRAG\b|evaluation/.test(x))).toEqual(["Retrieval-augmented generation (RAG)", "LLM evaluation"]);
  });

  it("every page but the home page has a breadcrumb from Home to itself, through its hub", () => {
    for (const { page, url, nodes } of pages) {
      const items = (ofType(nodes, "BreadcrumbList")?.itemListElement ?? []) as Node[];
      if (page.kind === "home") {
        expect(items).toEqual([]);
        continue;
      }
      const hub = { service: "/services/", guide: "/guides/", case: "/work/" }[page.kind as string];
      expect(items.map((i) => i.position), url).toEqual(items.map((_, i) => i + 1));
      expect(items.at(-1)!.item).toBe(url);
      expect(items).toHaveLength(hub ? 3 : 2);
      if (hub) expect(String(items[1]!.item).endsWith(hub), url).toBe(true);
    }
  });

  it("gives each case study a breadcrumb Home → Work → case", () => {
    const items = caseStudyJsonLd("arabsstock-assistant", "en");
    const crumbs = items.find((i) => (i as { "@type"?: string })["@type"] === "BreadcrumbList") as { itemListElement: unknown[] } | undefined;
    expect(crumbs?.itemListElement).toHaveLength(3);
  });
});
