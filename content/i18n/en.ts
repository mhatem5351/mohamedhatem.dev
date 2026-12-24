/**
 * English UI and section copy for mohamedhatem.dev. This file is the source of truth for keys; `ar.ts` must mirror
 * every key (the `Messages` type enforces it).
 *
 * - Facts (title, numbers, roles, bullets, case studies) live in `../profile.ts`, not here. Components compose
 *   the hero from `profile.basics.tagline` / `.intro` and these labels.
 * - Site copy speaks in the first person ("I build"). The chat widget refers to him as "Hatem".
 * - `{name}` placeholders are filled with `format()`; `Plural` objects with `pluralize()` (see ./types.ts).
 * - Meta titles are <= 60 characters and descriptions <= 155 (checked in content/README.md's QA step).
 */
import { plural, type Widen } from "./types.ts";

export const en = {
  locale: {
    /** BCP 47 tag for `<html lang>`. */
    code: "en",
    /** Text direction for `<html dir>`. */
    dir: "ltr",
    /** Open Graph locale. */
    ogLocale: "en_US",
    /** Locale for Intl date/number formatting ("Sep 2024"). */
    intl: "en-US",
    /** This language's name in itself. */
    name: "English",
  },

  meta: {
    siteName: "Mohamed Hatem",
    titleSeparator: " · ",
    home: {
      title: "Mohamed Hatem · AI Engineer: AI Agents, LLM & RAG Systems",
      description:
        "AI engineer in Cairo and AI Team Lead at Globant. I build AI agents, RAG assistants and LLM systems in Arabic and English. See my work and career.",
    },
    caseStudy: {
      /** Filled with the case study's `shortTitle`. */
      title: "{title} · Mohamed Hatem",
    },
    cv: {
      title: "CV · Mohamed Hatem, AI Team Lead",
      description:
        "CV of Mohamed Hatem, AI Team Lead at Globant: 7 years in data and AI, agentic LLM systems, RAG and LLM serving. Read it here or download the PDF.",
    },
    notFound: {
      title: "Page not found · Mohamed Hatem",
      description: "This page doesn't exist. Go back to Mohamed Hatem's home page, see his services, or ask his AI assistant.",
    },
    services: {
      title: "AI Services in Arabic and English · Mohamed Hatem",
      description:
        "Chatbots, assistants over your documents and data, AI agents, private AI on your own servers, and full web products. Find the one that fits your problem.",
    },
    guides: {
      title: "Guides to AI Chatbots and Assistants · Mohamed Hatem",
      description: "What an AI chatbot costs to build and run, when to use RAG or SQL, and how to test a chatbot in Arabic. Short guides with their sources.",
    },
    work: {
      title: "AI Agent, LLM and RAG Projects · Mohamed Hatem",
      description: "Ten projects by AI engineer Mohamed Hatem, company by company: AI agents, RAG and LLM serving, search and data pipelines, and two live web products.",
    },
    about: {
      title: "Mohamed Hatem's Career: AI Engineer and AI Team Lead",
      description: "Who Mohamed Hatem is and what he built at each company since 2020: AI agents, RAG and LLM serving in Arabic and English, and the data work before them.",
    },
    start: {
      title: "Start a Project in Five Questions · Mohamed Hatem",
      description: "Answer five short questions about your chatbot, assistant or product, then send the brief on WhatsApp or by email. Nothing is sent until you press send.",
    },
    privacy: {
      title: "Privacy · Mohamed Hatem",
      description:
        "What mohamedhatem.dev collects and what it doesn't: the AI assistant, the contact form, cookieless analytics and the one optional session cookie.",
    },
    /** og:image:alt of each sharing card: it describes the card in the link preview (scripts/og.mjs draws them). */
    ogImageAlt: "Mohamed Hatem builds AI agents, chatbots and RAG assistants in Arabic and English. AI Team Lead at Globant, Cairo.",
    ogImageAltCase: "Case study card: {title}. {role}, {company}, {years}.",
    ogImageAltCv: "CV card: Mohamed Hatem, AI Team Lead at Globant, Cairo. {summary}",
    ogImageAltPrivacy: "Privacy card: what mohamedhatem.dev collects, what it doesn't, and where your messages go.",
    /** Every other page's card: its eyebrow and its headline. */
    ogImageAltPage: "{label} card: {title}. Mohamed Hatem, mohamedhatem.dev.",
  },

  a11y: {
    skipToContent: "Skip to content",
    mainNav: "Main",
    footerNav: "Footer",
    breadcrumb: "Breadcrumb",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    opensInNewTab: "(opens in a new tab)",
    heroGraph:
      "Diagram: an orchestrator agent passes work to retrieve, rerank, guard, evaluate and generate agents, with signals moving along the connections.",
    caseDiagram: "Architecture diagram for {title}. The same components are listed below.",
    profilePhoto: "Portrait of Mohamed Hatem",
    logo: "{name} logo",
    skillsTable: "Skills table, scrolls sideways",
    /** The phone action dock (CV, WhatsApp, email) at the bottom of the screen. */
    quickActions: "Quick actions",
  },

  nav: {
    home: "Home",
    work: "Work",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    /** /about/, the full career page: the same word in the header, the footer and its breadcrumb. */
    about: "Career",
    assistant: "Ask AI",
    contact: "Contact",
    cv: "CV",
    services: "Services",
    guides: "Guides",
    start: "Describe your project",
  },

  /** Phones: the action dock at the bottom of the screen once the hero's buttons have scrolled away. */
  dock: {
    cv: "CV",
    whatsapp: "WhatsApp",
    email: "Email",
  },

  language: {
    label: "Language",
    /** Link to the other locale, written in that language. */
    switchTo: "العربية",
    switchToLabel: "Read this page in Arabic",
    /** Footer link to the other locale, written in that language. */
    otherVersion: "النسخة العربية",
  },

  theme: {
    label: "Theme",
    light: "Light",
    dark: "Dark",
  },

  motion: {
    pause: "Pause animations",
    play: "Play animations",
  },

  hero: {
    /** Projects and jobs, both: the line links to "Open to", which lists the roles. */
    availability: "Open to projects and new roles",
    /** After the availability in the hero's meta line; the short form on phones and in the narrow desktop column. */
    arrangements: "remote, relocation (Gulf, Europe) or hybrid in Cairo",
    arrangementsShort: "remote or relocation",
    /** The hero's first action: it scrolls to the career video, one minute long (content/story.ts `duration`). */
    ctaStory: "Watch my story · 1 min",
    /** With a mouse the CV button downloads the PDF; on touch screens it opens the CV page, readable on a phone. */
    ctaCv: "Download CV",
    ctaCvView: "View my CV",
    localTime: "{time} in Cairo",
    ctaAsk: "Ask my AI assistant",
    /** The "Ask my AI" input in the hero: it opens the assistant with the typed question. */
    ask: {
      label: "Ask my AI assistant about my work or your project",
      placeholder: "Ask my AI about my work",
      submit: "Ask",
      /** Prefix for the example question shown in the other language, written in that language. */
      otherLanguage: "اسأل بالعربية",
    },
    /** Caption under the live agent graph. */
    graphCaption: "The pattern behind the agent systems I build. Select a node.",
    /** The same on the home page, where the "Worked at" logos light up their part of it. */
    graphCaptionLogos: "Pick a company to see which parts I worked on there.",
    /** The logo row as a group of toggles, and the end of a company's line under the graph. */
    graphLogos: { group: "Show a company's part in the agent graph", project: "See the project", role: "See the role" },
    graph: {
      orchestrator: "orchestrator",
      retrieve: "retrieve",
      rerank: "rerank",
      guard: "guard",
      evaluate: "evaluate",
      generate: "generate",
      /** The graph's port and satellite labels (round 7, HM-37: Arabic on /ar/). */
      tools: "tools · mcp",
      query: "query",
      answer: "answer",
      /** The quiet base layer under the agent. */
      data: "data",
      gpu: "gpu serving",
    },
  },

  /** The career video, right under the hero (content/story.ts holds the film). */
  story: {
    title: "My story in one minute",
    lead: "From SQL at a payments company to leading AI engineering at Globant.",
  },

  metrics: {
    eyebrow: "At a glance",
    title: "The scale, in numbers",
    lead: "Every figure is sourced from my CV, LinkedIn or public code. Where a client hasn't published a number, I describe what the system does instead.",
    /** Label of the employer logo row under the metric strip. */
    logosLabel: "Worked at",
  },

  /** Home section 01: what I build (capability cards). */
  capabilities: {
    eyebrow: "What I build",
    title: "AI systems, end to end: agents, retrieval, serving and evaluation.",
    lead: "I own the whole path: how agents route, what they retrieve, where the model runs, and how we know the answers are right.",
    /** Round 7 (R7-17): "agentic", with the current role's design; "multi-agent" stays with Wakeb and ArabsStock. */
    agents: {
      title: "Agentic LLM systems",
      body: "LangGraph agents with typed tools, permissions and human-approval gates: one agent with 96 tools for the Saudi Tourism Authority at Globant; before that, specialised agents working together at ArabsStock and at Wakeb Data, where Command routes between modular subgraphs.",
      stack: "LangGraph · MCP · OpenAI API · Qwen · async Python",
    },
    retrieval: {
      title: "Retrieval and search",
      body: "Hybrid vector + BM25 retrieval with LLM reranking, and semantic and visual search over millions of media assets.",
      stack: "Pinecone · OpenAI embeddings · BM25 · LLM reranking",
    },
    serving: {
      title: "LLM serving and MLOps",
      body: "Qwen on A100 GPUs with vLLM: model versions, GPU allocation, health checks and automated restarts. Dockerised FastAPI and gRPC services, CI/CD.",
      stack: "vLLM · Docker · Nginx · gRPC · CI/CD",
    },
    evaluation: {
      title: "Evaluation and observability",
      body: "LLM evaluation, tracing and monitoring, so we know a model is right before users find out it isn't.",
      stack: "staged-llm-evaluator · prompt-reliability-harness · observability",
    },
    bilingual: {
      title: "Arabic and English",
      body: "Most of what I have shipped is bilingual: Arabic and English in the same product, from retrieval and search to the right-to-left interface.",
      stack: "Arabic NLP · RTL interfaces · bilingual search",
    },
    frontend: {
      title: "Front end, too",
      body: "Accessible, fast, multilingual sites with Astro, TypeScript and Tailwind CSS, including Arabic RTL. See the logic-controls.com case study.",
      stack: "Astro · TypeScript · Tailwind CSS · Cloudflare Workers",
    },
  },

  /** The logic-controls.com screenshots (figure 1 of its case study; the home page no longer has a showcase section). */
  showcase: {
  },

  work: {
    eyebrow: "Selected work",
    title: "Systems I've built and led",
    lead: "Work since 2020, from agentic assistants to data pipelines. Client details stay at the level each employer allows.",
    moreTitle: "More work",
    /** Websites he designed, built and launched himself: last on the page and quietest. */
    builtTitle: "Also built end to end",
    /** Phones: "More work" and "Also built end to end" sit behind this disclosure. */
    moreToggle: "Show more work ({count})",
    labels: {
      problem: "The problem",
      approach: "Approach",
      architecture: "Architecture",
      outcome: "Outcome",
      figures: "Key figures",
      stack: "Stack",
      context: "Context",
      contribution: "My part",
      period: "When",
      /** The case-study gallery of product screens (where the client approved publishing them). */
      screens: "Screens",
    },
    readCase: "Read the case study",
    /** CTA of a brief case study (implementation details not public). */
    readBrief: "Read the brief",
    allWork: "All work",
    nextCase: "Next case study",
    prevCase: "Previous case study",
    viewLive: "Visit the site",
    viewCode: "View the code",
    freelance: "Freelance",
    architectureNote:
      "Diagrams show the components named in public descriptions of the work. They are simplified, not complete system maps.",
    /** The note under a diagram of work whose details were approved for publication (the STA case study; HM-19). */
    architectureNoteApproved: "A simplified diagram of the parts approved for publication, not a complete system map.",
    briefNote: "The implementation details of this system aren't public. This summary covers what can be shared.",
    noPublicFigure: "No public figure",
    legend: {
      user: "Users and apps",
      orchestrator: "Orchestration",
      agent: "Agents",
      model: "Models",
      retrieval: "Retrieval",
      data: "Data",
      service: "Services",
      pipeline: "Pipelines",
      quality: "Quality",
      infra: "Infrastructure",
    },
    /** Case-study detail pages. */
    page: {
      ask: "Ask my AI about this project",
      /** Sent to the assistant from the case-study page. */
      askQuestion: "Tell me about “{title}”: what was built, and what was Hatem's part?",
      backToWork: "Back to all work",
      decision: "Decision",
      decisionSource: "Source: {sources}",
      capabilityView: "Capability view",
      componentView: "Component view",
      onThisPage: "On this page",
      role: "Role",
      company: "Company",
      location: "Where",
      links: "Links",
      figure: "Figure {n}",
      textDescription: "Text description of the diagram",
      components: "Components",
      connections: "Connections",
      connection: "{from} to {to}",
      sourcesTitle: "Where these facts come from",
      sourcesBody: "No figure here is estimated: where a client hasn't published a number, the page describes what the system does. Sources: {sources}.",
      /** Joined as a list: "my CV, LinkedIn and GitHub" (round 7, HM-19: one "and"). */
      sources: {
        cv: "my CV",
        linkedin: "LinkedIn",
        github: "GitHub",
        "logic-controls": "the live site",
        mohamed: "project details approved for publication",
      },
      duringRole: "During the {company} role",
      /** Brief case studies: a tag next to the eyebrow and the note card beside the text. */
      briefTag: "Brief",
      briefTitle: "A brief case study",
      briefSources: "From {sources}.",
      whatIDid: "What I did",
      /** Under the gallery heading: where the screens come from, never how they were captured. */
      screensCredit: "Screens from the apps, shown with the client's approval, with personal data removed.",
      /** A screen's link to its full-size view ({alt} = the screen's text alternative). */
      enlarge: "Enlarge: {alt}",
      /** Closes the full-size view of a screen. */
      closeScreen: "Close",
      /** A figure's button that opens the diagram full screen, to pan and pinch-zoom ({n} = the figure's number). */
      enlargeFigure: "Enlarge figure {n}",
      /** Phones: the first figure is shown cut short at first; this button shows all of it. */
      showFullDiagram: "Show the full diagram",
      /** In the enlarged diagram: how to explore it. */
      zoomHint: "Drag to pan, pinch to zoom.",
    },
  },

  experience: {
    eyebrow: "Career",
    title: "Experience",
    lead: "7 years, from SQL at a payments company to leading AI engineering at Globant.",
    /** The link under the trace, to /about/. */
    inFull: "My career in full",
    present: "Present",
    dateRange: "{start} – {end}",
    employmentType: {
      "full-time": "Full-time",
      "part-time": "Part-time",
      freelance: "Freelance",
    },
    workMode: {
      remote: "Remote",
      hybrid: "Hybrid",
      "on-site": "On-site",
    },
    duration: {
      years: plural({ one: "{count} yr", other: "{count} yrs" }),
      months: plural({ one: "{count} mo", other: "{count} mos" }),
      /** Joins years and months, e.g. "1 yr 8 mos". */
      join: "{years} {months}",
    },
    tech: "Tech",
    caseStudy: "Case study",
    /** Phones: the teaching and freelance work and the two study rows sit behind this disclosure. */
    moreRows: "Teaching, freelance and studies ({count})",
    /** Under a role's lines: the case studies of that job. */
    caseStudies: "Case studies from this job",
    /** Opens the rest of a role's lines, under its strongest ones. */
    more: plural({ one: "{count} more from this job", other: "{count} more from this job" }),
    award: "Award",
    /** The trace view (roles as spans on one timeline). */
    trace: {
      roleColumn: "Role",
      now: "now",
      fullTime: "Full-time",
      partTime: "Part-time or freelance",
      study: "Study",
      keyboardHint: "Use ↑ ↓ to move between roles, Enter to open.",
      type: "type",
      location: "where",
      courses: "courses",
      notes: "notes",
    },
  },

  projects: {
    eyebrow: "Code",
    title: "Open source",
    lead: "Small, focused tools for LLM work: grading outputs, testing prompt reliability, serving retrieval. Each README says what the code does and what it doesn't.",
    kinds: {
      llm: "LLM tooling",
      ml: "ML & NLP",
      coursework: "Coursework",
    },
    viewRepo: "Code",
    viewLive: "Live site",
    license: "{license} licence",
    teamProject: "Team project",
    /** Phones: all but the first two repositories, and the coursework, sit behind this disclosure. */
    moreToggle: "Show {count} more repositories",
    archiveTitle: "Where I started",
    archiveLead: "Coursework from my AI diploma (2021–22), kept public as a record.",
    allRepos: "All repositories on GitHub",
  },

  skills: {
    eyebrow: "Toolbox",
    title: "What I work with",
    lead: "Grouped by the job each tool does. Endorsement counts are from LinkedIn.",
    endorsements: plural({ one: "{count} endorsement on LinkedIn", other: "{count} endorsements on LinkedIn" }),
    assessmentPassed: "Passed the LinkedIn skill assessment",
    usedIn: "Used in",
    /** Under each toolbox group: skills listed on my CV or profiles without a project on this site to show for them. */
    alsoWorkedWith: "Also worked with",
    /** The "skills with receipts" matrix: rows are skills, columns are where they were used. */
    matrix: {
      title: "Skills, with receipts",
      lead: "Every dot marks where I used the skill for real: in a role, in freelance work or in a public repository.",
      caption: "Skills by where they were used. A filled dot means the skill was used in that role or project.",
      skill: "Skill",
      yes: "yes",
      no: "no",
      columns: {
        globant: "Globant",
        wakeb: "Wakeb",
        arabsstock: "ArabsStock",
        tabaqat: "Tabaqat",
        empoweromics: "Empoweromics",
        earlier: "Freelance & earlier",
        oss: "Open source",
      },
      groups: {
        agents: "Agents and LLMs",
        retrieval: "Retrieval",
        serving: "Serving and MLOps",
        quality: "Quality",
        data: "Data and ML",
      },
      rows: {
        multiAgent: "Multi-agent orchestration",
        langgraph: "LangGraph",
        mcp: "MCP tool integration",
        openai: "OpenAI API",
        rag: "RAG pipelines",
        hybrid: "Hybrid BM25 + dense, LLM reranking",
        semantic: "Semantic and visual search",
        serving: "LLM serving (vLLM, GPUs)",
        fastapi: "FastAPI microservices",
        docker: "Docker, CI/CD",
        prefect: "Workflow orchestration (Prefect)",
        evaluation: "LLM evaluation and monitoring",
        frontendQa: "Accessibility and testing (front end)",
        nlp: "NLP (Arabic and English)",
        vision: "Computer vision and audio ML",
        etl: "ETL and SQL",
        cloud: "Cloud (AWS, Azure, Cloudflare)",
      },
      earlierNote: "Freelance & earlier: Al Majed Oud (contract), Logic Controls and Bloom Store (web), AestheticsPro, Misria Digital Payments.",
      allTitle: "The full toolbox",
      /** Phones: the later groups of the skills list sit behind this disclosure. */
      listToggle: "Show all {count} skills",
      /** Phones: the toolbox sits behind this disclosure. */
      allToggle: "Show all {count} tools",
    },
  },

  education: {
    eyebrow: "Learning",
    title: "Education & certifications",
    degrees: "Education",
    certifications: "Certifications",
    honors: "Awards",
    languages: "Languages",
    coursework: "Coursework",
    earned: "Earned {date}",
    /** Phones: the coursework and the smaller certificates sit behind this disclosure. */
    more: "Show coursework, certificates and awards",
    /** Appended to the end year of a degree in progress: "2023 – 2027 (expected)". */
    expected: "{year} (expected)",
    inProgress: "In progress",
  },

  about: {
    eyebrow: "About",
    title: "About me",
    /** Phones: the rest of the biography sits behind this disclosure. */
    more: "More about me",
    basedIn: "Based in",
    timeZone: "Time zone",
    openTo: "Open to",
    workArrangements: "Work arrangements",
    howToHire: "How to work with me",
    /** Beside "Open to" (round 7): its value is profile.basics.openTo.noticePeriod. */
    noticePeriod: "Notice period",
    languages: "Languages",
  },

  cv: {
    title: "CV",
    lead: "My experience in brief, from the same data as this site.",
    download: "Download CV",
    downloadPdf: "Download PDF",
    downloadLabel: "Download Mohamed Hatem's CV as a PDF",
    otherLanguagePdf: "Arabic version (PDF)",
    print: "Print",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    updated: "Updated {date}",
    fileInfo: "PDF, {size}",
    sections: {
      summary: "Summary",
      experience: "Experience",
      skills: "Skills",
      education: "Education",
      certifications: "Certifications",
      awards: "Awards",
      languages: "Languages",
      openTo: "Open to",
      contact: "Contact",
    },
    earlierRoles: "Earlier roles",
    /** The CV's open-source block (round 7, R7-06). */
    openSource: "Open source",
    /** The CV's contract-work block (profile.cv.contract). */
    contractWork: "Contract work",
    /** Before a skill group's listed-only skills: "…; also used: LangChain, Azure OpenAI" (round 7, HM-17). */
    alsoUsed: "also used",
    /** The notice period in the CV's Open to block (round 7). */
    noticePeriod: "Notice period: {period}",
    /** Under the PDF links: which file to give an applicant tracking system (round 7, HM-26; the Arabic page needs it). */
    atsNote: "For applicant tracking systems, use the English PDF.",
    /** Label of a role's client line (profile.ts Role.client), followed by ": " and the client's name. */
    client: "Client",
    backToSite: "Back to the portfolio",
    /** Focus line in the CV header, after the title and employer (never "multi-agent" beside Globant: round 6, HM-01). */
    focus: "Agentic LLM systems, RAG, LLM serving",
    /** The CV header's place line, after "Cairo, Egypt · ": how he works and where he would move (round 6, HM-13). */
    arrangements: "Remote or relocation (Gulf, Europe)",
    /** Short label of the download button on narrow screens. */
    pdfShort: "PDF",
    /** Touch screens: the PDF opens in the browser's viewer (it has its own share and save). */
    openPdf: "Open PDF",
    /** Touch screens: saves the PDF file instead of opening it. */
    savePdf: "Save the PDF",
    /** The native share sheet (Web Share): the PDF file where the browser can share files, else the page link. */
    share: "Share",
    shareLabel: "Share this CV",
    /** The vCard (/mohamed-hatem.vcf): opens the phone's "new contact" card. */
    addContact: "Add to contacts",
    footer: "Case studies, code and an AI assistant that answers questions about my work: mohamedhatem.dev",
  },

  assistant: {
    eyebrow: "AI assistant",
    title: "Ask about your project or my work",
    lead: "My assistant answers from my case studies, CV and public code, in English or Arabic. Ask it what I could build for you, or paste a public job posting to check the fit.",
    /** Round 7 (BM-02): how it is tested, with the set's real size (content/chat/eval-set.json) and no pass rate. */
    howItWorks:
      "How it works: one knowledge file, a Cloudflare Worker and Google Gemini. No vector database; the whole profile fits in the model's context. Tested against an automated evaluation set of 167 cases (facts, confidentiality, Arabic, project questions).",
    open: "Start a conversation",
    howBuilt: "How it's built",
    flowLabel: "How the assistant works",
    flow: {
      question: { title: "Your question", detail: "chat widget, EN or AR" },
      worker: { title: "Worker", detail: "Cloudflare, /api/chat, rate-limited" },
      model: { title: "Gemini", detail: "whole profile in context, no vector DB" },
      answer: { title: "Answer", detail: "streamed back as it is written" },
    },
  },

  chat: {
    launcher: "Ask AI",
    launcherLabel: "Open Hatem's AI assistant",
    /** The floating launcher drawn as Hatem (site/src/scripts/chat-avatar.ts): its name, and its comic speech bubble. */
    avatar: {
      name: "Ask Hatem's AI assistant",
      hi: "Hi!",
      text: "Ask my AI assistant what I can build for you.",
      hide: "Hide message",
    },
    title: "Hatem's AI assistant",
    /** Panel header line under the title (one line in the 400 px panel) and the preview card on the home page. */
    subtitle: "From his CV, LinkedIn and GitHub",
    greeting:
      "Hi! I'm Hatem's AI assistant. Tell me what you need built, or ask about his work and experience. Hiring? Paste the job description.",
    suggestionsTitle: "Try asking",
    inputLabel: "Your question",
    placeholder: "Ask about a project or his work…",
    jdHint: "Tip: paste a public job posting and ask “Is he a fit?”",
    send: "Send",
    stop: "Stop",
    retry: "Try again",
    newChat: "New conversation",
    close: "Close assistant",
    minimize: "Minimise",
    copy: "Copy answer",
    copied: "Copied",
    you: "You",
    assistant: "Assistant",
    thinking: "Thinking…",
    charCount: "{count} / {max}",
    disclaimer: "AI answers can be wrong. Check anything important with Hatem directly.",
    privacy:
      "Your messages are sent to Google's Gemini API, and Google may use them to improve its services. Please don't share personal or confidential information.",
    contactPrompt: "Prefer to talk to Hatem?",
    contactEmail: "Email him",
    contactWhatsApp: "WhatsApp",
    feedback: {
      helpful: "Helpful",
      notHelpful: "Not helpful",
      thanks: "Thanks for the feedback",
    },
    srNewReply: "New reply from the assistant",
    noscript: "The assistant needs JavaScript. You can still reach Hatem by email or WhatsApp.",
    errors: {
      empty: "Type a question first.",
      tooLong: "That message is too long. Please keep it under {max} characters.",
      network: "You seem to be offline. Check your connection and try again.",
      rateLimited: "That's a lot of questions in a short time. Please wait a minute and try again.",
      timeout: "The answer took too long. Please try again.",
      server: "The assistant hit a problem and couldn't answer. Please try again, or contact Hatem directly.",
      unavailable: "The assistant is offline right now. You can still reach Hatem by email or WhatsApp.",
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Tell me what you need",
    /** No reply time: he hasn't given one. */
    lead: "A few lines are enough, in Arabic or English: what you need, who will use it and where the answers are today. WhatsApp and email are the quickest ways to reach me.",
    /** The home page's own words: a job and a project are both welcome. */
    home: {
      title: "Let's talk",
      lead: "Hiring an AI Team Lead or a Senior LLM Engineer, or planning a project? WhatsApp and email are the quickest ways to reach me. The form goes straight to my inbox.",
    },
    localTime: "It's {time} in Cairo right now.",
    /** Sentence after the lead with an inline button that opens the assistant. */
    askFirst: { before: "Or", action: "ask my AI", after: "first." },
    channels: {
      email: { title: "Email", action: "Write an email", or: "or" },
      whatsapp: { title: "WhatsApp", action: "Message me on WhatsApp" },
      linkedin: { title: "LinkedIn", action: "Connect on LinkedIn" },
      github: { title: "GitHub", action: "Read my code" },
      /** The vCard: name, title, email, WhatsApp number and links in one tap. */
      vcard: { title: "Add to contacts", value: "Save my details to your phone" },
      /** The CV PDF in the channel list (round 7, R7-25). */
      cv: { title: "CV", action: "Download my CV (PDF)" },
    },
    copyEmail: "Copy email address",
    emailCopied: "Email address copied",
    /** Pre-filled WhatsApp message (URL-encode before use). */
    whatsappPrefill: "Hi Hatem, I found you through mohamedhatem.dev. ",
    /** The same, naming the page or project it is about. */
    whatsappAbout: "Hi Hatem, I'd like to talk about {about}. (From mohamedhatem.dev)",
    /** mailto subject naming the page or project it is about. */
    emailAbout: "About {about} (mohamedhatem.dev)",
    /** Default subject for mailto links. */
    emailSubject: "Hello from mohamedhatem.dev",
    form: {
      title: "Or send a message",
      lead: "It goes straight to my inbox. I reply to the address you give here.",
      required: "Required",
      optional: "Optional",
      name: { label: "Your name", placeholder: "" },
      email: { label: "Email", placeholder: "you@company.com", hint: "I'll reply to this address." },
      company: { label: "Company", placeholder: "" },
      topic: {
        label: "What's it about?",
        placeholder: "Choose one",
        options: {
          role: "A job opportunity",
          project: "A project or consulting",
          collaboration: "Speaking or collaboration",
          other: "Something else",
        },
      },
      message: {
        label: "Message",
        placeholder: "What you need, who will use it and in which languages…",
        hint: "{min} to {max} characters.",
      },
      honeypot: "Leave this field empty",
      turnstile: "This form is protected by Cloudflare Turnstile.",
      /** Without JavaScript (a <noscript> note above Send; round 6, RES-01): the spam check can't run. */
      noJs: "The form needs JavaScript for its spam check. Without it, email {email} or use WhatsApp.",
      submit: "Send message",
      sending: "Sending…",
    },
    errors: {
      summary: plural({ one: "Please fix 1 field below.", other: "Please fix {count} fields below." }),
      nameRequired: "Please enter your name.",
      nameTooLong: "Please keep your name under {max} characters.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "That email address doesn't look right. Please check it (for example, name@company.com).",
      companyTooLong: "Please keep the company name under {max} characters.",
      topicRequired: "Please choose a topic.",
      messageRequired: "Please write a message.",
      messageTooShort: "Please write at least {min} characters.",
      messageTooLong: "Please keep your message under {max} characters.",
      turnstile: "The spam check didn't finish. Please let it complete, then send again.",
      rateLimited: "Too many messages in a short time. Please try again in a few minutes.",
      server: "Something went wrong and your message wasn't sent. Your text is still here: send it to me on WhatsApp or to {email} instead.",
      /** The form can't be reached at all (a non-JSON 429 or 5xx, e.g. the site's daily request limit): use the channels. */
      unavailable: "The form isn't available right now, so your message wasn't sent. Your text is still here; send it by email or WhatsApp instead:",
      network: "You seem to be offline. Your message wasn't sent; please try again.",
    },
    success: {
      title: "Message sent",
      body: "Thanks, {name}. Your message is in my inbox, and I'll reply to {email}.",
      /** Shown under the body with the Worker's reference (e.g. MH-261009-7K3QX). */
      reference: "Reference: {ref}",
      again: "Send another message",
    },
  },

  /** The contact actions, the same words everywhere (services, guides, cases, dock, menu, footer). */
  cta: {
    whatsapp: "Message me on WhatsApp",
    describe: "Describe your project",
    cv: "See my CV",
  },

  /** The seven stages of a project (home, service pages, case studies, the delivery ledger). */
  stages: {
    discover: { name: "Discover", text: "What the problem is, who has it and what a right answer looks like." },
    design: { name: "Design", text: "Screens and conversations, Arabic and English from the start." },
    build: { name: "Build", text: "The interface, the backend and the AI behind it." },
    connect: { name: "Connect", text: "Your documents, databases and sign-in." },
    test: { name: "Test", text: "Real questions with known answers, run before every release." },
    launch: { name: "Launch", text: "Deployment, monitoring and a way back." },
    handover: { name: "Hand over", text: "Code, documentation and a walkthrough." },
  },

  /** The "try one" block of the service pages (home/TryOne.astro). */
  home: {
    ask: { title: "Try one now", lead: "The assistant on this site is my own work, in Arabic and English. Ask it what you would ask me." },
  },


  servicePage: {
    fits: "It fits if",
    doesNotFit: "It doesn't fit if",
    deliverables: "What you get",
    proof: "Work it is based on",
    steps: "How it runs",
    needFromYou: "What I need from you at each stage",
    costFactors: "What changes the time and cost",
    faqs: "Questions",
    related: "Related",
    readCase: "Read the case study",
  },

  guidePage: {
    contents: "In this guide",
    updated: "Updated {date}",
    ratesChecked: "Rates checked on {date}",
    sources: "Sources",
    checked: "checked {date}",
    service: "The service behind this guide",
    next: "Read next",
  },

  servicesHub: {
    title: "AI chatbots, assistants and agents, built end to end",
    lead: "A chatbot answers your customers, an assistant answers your staff from the company's documents and data, and an agent takes steps in your systems. Start from the problem you have.",
  },

  guidesHub: {
    title: "Guides to AI chatbots and assistants",
    lead: "Short, sourced answers to what companies ask before they build: what it costs, which approach fits and how to test it in Arabic.",
  },

  workIndex: {
    title: "Work by Mohamed Hatem",
    lead: "Ten projects, the companies I built them at first. Each case study says what was needed, what was built and where the facts come from.",
    groups: { main: "AI work, by company", more: "More work", built: "Also built end to end" },
  },

  aboutPage: {
    title: "Mohamed Hatem's career",
    /** The page itself speaks in the first person, like the rest of the site. */
    lead: "I'm Mohamed Hatem, an AI engineer in Cairo, Egypt. I build AI agents, chatbots and RAG assistants in Arabic and English, and deliver them end to end as finished products.",
    now: "I'm AI Team Lead at Globant. The team of 7 I lead there is Globant's; client projects are my own work.",
    /** The same in the third person, for llms.txt, the structured data and the Markdown copy of the page. */
    globant: "He is AI Team Lead at Globant.",
    /** Once on the site: the team of 7 is Globant's, client work is his own. Third person, after `globant`. */
    team: "The team of 7 he leads there is Globant's; client projects are his own work.",
    /** The roles in full, grouped by company. */
    roles: "Every role, by company",
    rolesLead: "What I did at each company, in full, with the projects that came out of it.",
    projects: "Projects from this job",
    /** After the roles: work for clients of his own. Al Majed Oud was handed over, so it is told in the past. */
    clients: {
      title: "Client projects",
      lead: "Work I took on myself, outside these jobs.",
      almajed: "I was the only AI engineer on its Arabic-first sales assistant. Staff asked in Arabic or English, and 9 agents answered from the company's own data. Delivered and handed over in August 2026.",
    },
    /** Under the link to the skills table on the home page. */
    skillsNote: "The full skills table shows where I used each one.",
    /** Questions people and AI assistants ask about him, answered in the third person from the profile's facts. */
    who: {
      title: "Quick facts",
      lead: "Short answers to the questions people ask, from the facts on this site.",
      items: [
        {
          q: "Who is Mohamed Hatem?",
          a: "Mohamed Hatem is an AI engineer from Cairo, Egypt, and AI Team Lead at Globant. He builds AI agents, RAG assistants and LLM systems that work in Arabic and English.",
        },
        {
          q: "What does he do at Globant?",
          a: "He leads a team of 7 and the AI engineering behind two assistants for the Saudi Tourism Authority: Noura for visitors, and one for staff. Both run on one LangGraph agent with 96 tools, 27 of them open to visitors, and every booking or order waits for the user's confirmation. Noura was accepted in the client's UAT in September 2026.",
        },
        {
          q: "Which AI systems did he build before Globant?",
          a: "At Wakeb Data, a 6-agent Arabic and English chatbot on Qwen models that he served himself with vLLM on A100 GPUs. At ArabsStock, a 14-agent assistant and the semantic and visual search over millions of photos, videos and vector graphics.",
        },
        {
          q: "How much experience does he have?",
          a: "7 years in data and AI. He started in 2020 as an SQL developer at Misria Digital Payments, became a data scientist at Empoweromics, where he was named Best Engineer of the Year, and has worked on LLM systems since ArabsStock in 2023.",
        },
        {
          q: "What does he work with?",
          a: "LangGraph and MCP for agents, hybrid search with LLM reranking for RAG, vLLM and Docker for serving, FastAPI and gRPC for services, and automated evaluation to check the answers in both languages.",
        },
        {
          q: "Is he open to new work?",
          a: "Yes, to projects and to jobs. He looks for AI/ML Team Lead and Senior AI / LLM Engineer roles: remote from Cairo, with relocation to the Gulf or Europe, or hybrid in Cairo. His notice period is 2 weeks to 1 month.",
        },
      ],
    },
  },

  /** /start/: the five questions of the project brief (options: content/brief.ts). */
  start: {
    title: "Tell me what you need in five questions",
    lead: "Tap five short answers and you have a brief to send on WhatsApp or by email. Nothing is stored, and nothing is sent until you press send.",
    questions: {
      need: "What do you need?",
      channel: "Where will people use it?",
      source: "What should it know?",
      language: "Which languages?",
      timing: "When do you need it?",
      critical: "One question it must never get wrong (optional)",
    },
    draft: { title: "Your brief", hint: "Edit anything before you send it.", closest: "Closest work", needFromYou: "What I would need from you", costFactors: "What changes the time and cost" },
    send: { whatsapp: "Continue on WhatsApp", email: "Send by email", form: "Use the contact form" },
    noJs: "Copy these questions into WhatsApp or an email and answer them in your own words.",
  },

  demo: {
    title: "Change the data, watch the answer",
    label: "Demo with made-up data and simple rules in your browser, not a live AI model.",
  },

  calculator: {
    title: "WhatsApp cost calculator",
    country: "Your customers are in",
    replies: "Replies a month",
    result: "WhatsApp fees a month",
    note: "WhatsApp fees only, before the AI model, provider fees and tax.",
  },

  ledger: {
    title: "Seven stages, three finished projects",
    lead: "What each stage left behind, so you can check it. An empty cell means there is nothing public to show for it.",
    stage: "Stage",
    empty: "Nothing public",
  },

  footer: {
    builtWith: "Built with Astro and Tailwind CSS, served by Cloudflare Workers. The assistant runs on Google Gemini.",
    sourceCode: "Source code",
    copyright: "© {year} Mohamed Hatem",
    lastUpdated: "Last updated {date}",
    backToTop: "Back to top",
    summary: "AI agents, chatbots and assistants in Arabic and English, end to end. AI Team Lead at Globant, working remotely from Cairo.",
    columns: {
      site: "Site",
      elsewhere: "Elsewhere",
      thisSite: "This site",
    },
    changeTheme: "Change theme",
    privacy: "Privacy",
  },

  notFound: {
    code: "404",
    title: "This page doesn't exist",
    body: "The link may be old or mistyped. Head back to the home page, or ask the assistant what you were looking for.",
    home: "Back to home",
    ask: "Ask the assistant",
    pathLabel: "Requested path",
  },

  /** /privacy/: what the site processes. Facts mirror worker/README.md ("Security model"). */
  privacy: {
    title: "Privacy",
    lead: "What this site collects, what it doesn't, and where your messages go. Short version: no tracking cookies, no ads, no profiles.",
    updated: "Last updated {date}",
    sections: {
      assistant: {
        title: "The AI assistant",
        body: [
          "Your questions are sent from your browser to this site's Cloudflare Worker, which passes the conversation (the last few messages) to Google's Gemini API to write the answer.",
          "The site uses the free tier of the Gemini API, and on that tier Google may use the messages it receives to improve its services. Please don't share personal or confidential information in the chat.",
          "The Worker doesn't log or store what you write. It records anonymous numbers for capacity planning: how many answers, how long they took, how long the messages were, which model answered, the reply language and the country, never your IP address or your text.",
          "Your conversation is kept in your browser's session storage so it survives a page change, and it is gone when you close the tab.",
          "If you describe a project, the assistant can write a short summary of it for you to send me. You can edit it, and nothing reaches me until you send it yourself on WhatsApp or by email.",
        ],
      },
      contact: {
        title: "The contact form",
        body: [
          "When you send the form, your name, email address, company (optional), topic and message are emailed to me through Cloudflare Email Routing, with your address as the reply-to. The site keeps no copy; it only counts that a message was sent.",
          "WhatsApp and email links open your own apps; what you send there is between you and those services.",
          "The five questions of the project brief are answered in your browser. The page doesn't store or send your answers; they reach me only in the message you choose to send.",
        ],
      },
      spam: {
        title: "Spam protection",
        body: [
          "The contact form and the assistant use Cloudflare Turnstile, which checks that a real browser is there, usually without a puzzle. Cloudflare processes the signals it needs for that check and doesn't use them for advertising. Requests are also rate-limited per IP address; the site uses the address for that count only and doesn't log it.",
        ],
      },
      cookies: {
        title: "Cookies and storage",
        body: [
          "There are no tracking or advertising cookies. The site sets one cookie, and only if you use the assistant: after the spam check, a short-lived session token (it lasts 30 minutes, an hour at most, and is sent only to the chat endpoint) so you aren't checked again for every question.",
          "That cookie holds a keyed hash of your network prefix and your browser, never your IP address itself: it ties the session to this browser, and it expires within an hour.",
          "Your browser also remembers your theme, whether you paused the animation, and whether you've seen the assistant's label, in local storage on your device.",
          "Until you close the tab, it also remembers the kind of site you came from, such as a search engine, for the daily count described below.",
        ],
      },
      analytics: {
        title: "Analytics",
        body: [
          "Visits are counted with Cloudflare Web Analytics, which uses no cookies and doesn't build a profile of you or follow you across sites.",
          "The site also keeps an anonymous daily count of a few actions, such as opening WhatsApp, sending the form or starting a chat: which action, on which page, in which language, and the kind of site the visit came from. It stores no IP address, no browser details, no visitor id and nothing you type.",
          "If your browser blocks something on a page because of the site's security policy, it may send an automatic report. The site keeps only a count of which rule and which page, nothing about you.",
        ],
      },
      questions: {
        title: "Questions",
        body: ["Email {email} with any question about this page or to ask for anything you sent to be deleted from my inbox."],
      },
    },
  },

  common: {
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Couldn't copy. Please select the text and copy it manually.",
    close: "Close",
    loading: "Loading…",
    showMore: "Show more",
    showLess: "Show less",
  },

  /** Sharing images (site/scripts/og.mjs) and machine-readable summaries (llms.txt). */
  seo: {
    /** The CV's sharing card (the meta description reads as a page summary, not as text on an image). */
    ogCvSummary: "7\u00a0years in data and AI: agentic LLM systems, RAG and self-hosted LLM serving.",
  },

  /**
   * The installed app: site/public/site.webmanifest and ar.webmanifest (written by design/scripts/brand/manifest.mjs)
   * and the iOS home-screen title (Head.astro). The app's full name is `profile.basics.name`.
   */
  pwa: {
    /** Label under the home-screen icon (manifest `short_name`, iOS `apple-mobile-web-app-title`): at most ~12 characters. */
    shortName: "M. Hatem",
    /** Install dialog description. {name}: `basics.name`; {headline}: `basics.headline`. */
    description: "{name}, {headline}: AI agents, chatbots and assistants in Arabic and English.",
    /** Long-press shortcuts on the installed icon (`shortName` where the launcher has little room). */
    shortcuts: {
      ask: { name: "Ask my AI assistant", shortName: "Ask AI" },
      cv: { name: "CV" },
      contact: { name: "Contact" },
    },
  },
} as const;

/** Shape every locale must match (string literals widened to `string`). */
export type Messages = Widen<typeof en>;

export default en;
