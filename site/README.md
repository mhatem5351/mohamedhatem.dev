# site/: mohamedhatem.dev (Astro)

The static website: English at `/`, Arabic (RTL) at `/ar/`. It is built with Astro 7, TypeScript (strict) and
Tailwind CSS 4. The build goes to `../dist`, and the Cloudflare Worker in `../worker` serves it as static assets;
`/api/*` (the chat and the contact form) runs the Worker.

This folder has its own `package.json` and `node_modules`. Run every command below **inside `site/`**.

```bash
cd site
npm install
npm run dev          # http://localhost:4321 (Turnstile test key; no CSP in dev)
npm run build        # content:gen → OG images → astro build → ../dist → 404 relocation, _redirects, early hints, CV PDFs
npm run serve        # serve ../dist like Workers static assets (404 pages, _headers) on :4321
npm test             # unit tests + static checks of ../dist (secrets, CSP, links, budgets, HTML validity)
npm run test:e2e     # Playwright: Chromium desktop, Pixel 7, iPhone 15 (WebKit), iPhone SE (phone checks) against ../dist
npm run lighthouse   # Lighthouse mobile + desktop on key pages → lighthouse/
npm run screenshots  # every page × 1440/768/390 × light/dark → screenshots/ (needs `npm run serve -- --port 4380`)
node scripts/verify-csp.mjs   # the CSP against the real Turnstile and analytics scripts (network), Chromium + WebKit
```

To test against the real Worker, build with the Turnstile test key and run `npm run dev:worker` from the repo root
(it serves `../dist` and `/api/*` on http://127.0.0.1:8790):

```bash
PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000BB npm run build
```

Rebuild without that variable before deploying: the production key only works on mohamedhatem.dev.

## How content flows

Nothing user-facing is written in a component. All of it comes from `../content`:

| Source | What | Read through |
|---|---|---|
| `content/profile.ts` | facts: roles, case studies, projects, skills, education, CV data (EN + AR in one object) | `~/lib/site.ts` (`profile`, `caseStudies`, links), `tr(text, locale)` |
| `content/profile.ts` dates | `site.published` / `site.updated`, `cv.updated`, each case study's `published` / `updated` (YYYY-MM-DD) | `~/lib/dates.ts`: JSON-LD dates, `article:*` tags, sitemap `<lastmod>` (also read by astro.config.mjs) |
| `content/i18n/{en,ar}.ts` | every UI string (`ar.ts` is typed as `Messages`, so keys can't drift) | `messages(locale)`, `format()`, `pluralize()` in `~/lib/i18n.ts` |
| `content/chat/suggestions.json` | starter questions (hero examples, chat preview, widget) | imported directly |
| `design/assets/diagrams/diagrams.json` (copied to `src/assets/diagrams/`) | diagram titles, captions, callouts, text descriptions (EN + AR) | `~/lib/diagrams.ts` |

`~/lib/i18n.ts` also formats dates (`Sep 2024`, `سبتمبر 2024`, Western digits), periods ("Mar – Nov 2022",
"2023 – 2027 (expected)"), inclusive month counts ("1 yr 9 mos") and lists. In Arabic, numbers, year ranges, emails,
phone numbers and URLs are wrapped in `<Ltr>` (`<bdi dir="ltr">`).

When you change content, run the content checks from the repo root:
`site/node_modules/.bin/tsc --noEmit -p content/tsconfig.json && site/node_modules/.bin/tsx content/scripts/check-content.mjs`.
`npm test` also checks i18n parity: every key exists in both languages with the same `{placeholders}`.

## Structure

```
site/
├── astro.config.mjs        outDir ../dist, i18n (en default, ar under /ar/), Fonts API, CSP, sitemap, aliases
├── integrations/
│   └── csp-hashes.mjs      completes each page's CSP <meta> with its inline script/style hashes; fails on style=""
├── public/                 _headers, favicons + manifest, logo marks, mohamed-hatem.jpg (JSON-LD image)
│   ├── og/                 (generated) sharing images per page and language
│   └── cv/                 (generated) Mohamed-Hatem-CV.pdf, Mohamed-Hatem-CV-ar.pdf
├── scripts/
│   ├── og.mjs              renders OG PNGs from the design's templates (Playwright), skips unchanged inputs
│   ├── postbuild.mjs       runs postbuild/: relocate-404.mjs (ar/404.html), redirects.mjs (_redirects),
│   │                       early-hints.mjs (Link + CSP Report-Only headers),
│   │                       cv-pdf.mjs (+ lib/pdf-text.mjs: page-break check)
│   ├── keep-previous-assets.mjs  deploy: keeps the last deployed build's /_astro files online one more deploy
│   ├── subset-fonts.mjs    builds src/assets/fonts from design/assets/fonts (see "Fonts")
│   ├── check-dist.mjs      static checks of the build (see "Tests")
│   ├── check-budgets.mjs   performance budgets
│   ├── lighthouse.mjs      Lighthouse runner (serve + Brotli proxy like Cloudflare)
│   ├── serve.mjs           static server that behaves like Workers static assets (_redirects, html_handling, _headers)
│   ├── verify-csp.mjs      CSP check with the real third-party scripts
│   └── screenshots.mjs     visual review renders
├── src/
│   ├── pages/              thin routes: one per page type (+ ar/), robots.txt, llms.txt, llms-full.txt, feed.xml, the
│   │                       pages' Markdown copies ([...copy].md.ts); which pages exist is decided in ../content/routes.ts
│   ├── views/              one view per page type, shared by both locales (HomePage, CaseStudyPage, CvPage, …)
│   ├── layouts/            Base (site chrome) and Document (the CV: own toolbar); both use components/Head.astro
│   ├── components/
│   │   ├── Head.astro      meta, canonical + hreflang, fonts + preloads, OG/Twitter, JSON-LD, analytics beacon
│   │   ├── nav/ Footer     nav + mobile menu sheet (+ scrim), the phone action dock (ActionDock), footer
│   │   ├── home/           the home sections (Hero + hero/, Story, SelectedWork, Capabilities, ExperienceTrace, About, OpenSource,
│   │   │                   AssistantSection, Skills, Education, Contact + contact/) and the /about/ ones (AboutHero,
│   │   │                   CareerRoles)
│   │   ├── page/           service, guide and hub parts: Blocks (the text blocks of ../content), DataTable, ServiceCells,
│   │   │                   GuideList, CaseList, GroupNav
│   │   ├── story/          StoryVideo: the career video and its controls (see "The career video")
│   │   ├── demo/           the change-the-data demo and the WhatsApp cost calculator
│   │   ├── work/           CaseCard, WorkRow, CaseOrg (whose work it was), ArchThumb, CaseDrawing, DeliveryLedger, DateRun
│   │   ├── case/           case-study template parts (CaseTop, Decision, FigurePanel, ComponentView, ScreenGallery, the
│   │   │                   enlarge dialog (ZoomDialog), Breadcrumbs)
│   │   ├── cv/ notfound/   CV sheet + toolbar, 404 art
│   │   ├── hero-graph/     the live agent graph (from design/assets/hero-graph: SSR render + runtime module)
│   │   ├── chat/ChatMount  thin wrapper around ../chat-widget (see "Chat widget")
│   │   └── ui/             Icon (inline from the design's sprite), LogoTile, Ltr, BidiText, SectionHeader, Emph (bold
│   │                       receipts), CtaPair (WhatsApp + the project brief), Plate (the lapis picture plate), Thread (the
│   │                       seven stages), FaqList, MotionToggle (the charts' pause button)
│   ├── lib/                pure helpers (unit-tested): i18n, site, trace, skills-matrix, contact-form, case,
│   │                       cta, brief, inline (bold and links in the page texts), grounded-demo, whatsapp-cost, ledger,
│   │                       diagrams, jsonld + jsonld-nodes (video, dataset), page-meta (a page's head from the page list),
│   │                       llms, markdown, feed, related (which pages belong together), film, icons, analytics, env
│   ├── scripts/            site.ts (theme, menu, header, language switch, scroll-spy, reveal, copy, Cairo clock, "/",
│   │                       data-open-chat and ?ask=1), dock.ts (the phone action dock), zoom-dialog.ts (enlarge view),
│   │                       track.ts (counts contact actions, see below), film-loader.ts + film.ts (the career video),
│   │                       chat.ts (mounts the widget), motion.ts + motion-pref.ts (the living charts, see "Motion")
│   ├── styles/             global.css (Tailwind + tokens + layers), base/components (ported from
│   │                       design/prototypes/proto.css), diagram.css, site.css (CSP-safe additions), page CSS
│   └── assets/             fonts (subset), photo, logo tiles and brand logos (design/assets/logos), showcase
│                           screenshots, product screens (screens/<slug>/), diagrams, icon sprite
└── tests/
    ├── unit/               Vitest
    └── e2e/                Playwright
```

## Theme

Dark is the default for every visitor, whatever the OS setting; light is the visitor's choice, kept in
`localStorage["mh-theme"]` ("light" or "dark").
- `src/styles/tokens*.css` (generated by `design/scripts/build-tokens.mjs`) put the dark values on
  `:root:not([data-theme="light"])`: the page is dark before any script runs, and without JS.
- The head boot script (`Head.astro`, `is:inline`, hashed into the CSP by the build) sets `html[data-theme]` before
  first paint and, for a visitor who chose light, switches `<meta name="theme-color">` (its `data-light`: each page's
  own colour) and `<meta name="color-scheme">` to light. The metas default to dark, so the browser's first frame and
  its chrome are dark.
- `site.ts`: the nav toggle flips dark ↔ light ("Theme: Dark" / "Theme: Light"); the menu's segmented control has
  Light and Dark. Both store the choice; another tab follows through the `storage` event.
- The CV sheet stays paper-white on the dark page; printing and the CV PDFs are unchanged (white, light theme).

## Motion: the living charts

`src/scripts/motion.ts` (imported by the components that have charts) runs the architecture diagrams
(case-study figures, the work cards and the What I build feature), the experience trace and the skills matrix:
- **Diagrams** (`[data-motion]` around an inlined `svg.dg`): one request per loop travels the diagram's main path as a
  comet, each node it reaches lights up, packets drift along async edges, the orchestrator's ring breathes (grammar in
  `diagram.css`, from `design/scripts/diagrams/lib.mjs`). The comets and packets are Web Animations built from the
  drawing's own pulse tracks; the landings and the ring are CSS. The motion values (`--L`, `--i`, `--at`, `--k`) can't
  be style attributes under the hash-only CSP: `lib/diagrams.ts` turns them into `data-vars`, which the runtime applies
  through the CSSOM.
- **Trace** (`.trace`): bars grow in once; the current role's bar ends in a "now" dot that pings. **Matrix**: the dots
  pop in once. One-time entrances (`[data-motion-once]`) are only held back when the chart is below the fold at load.
- **When:** only while on screen (IntersectionObserver), the tab is visible, motion is allowed and the visitor hasn't
  paused; a figure animates only the drawing that shows (wide or compact). Only `transform` and `opacity` animate, on
  the compositor: measured with `Performance.getMetrics`, a chart on screen costs about as much main-thread time as a
  still page (0.03–0.17 %).
- **Pause (WCAG 2.2.2):** every loop has a visible pause button (`MotionToggle.astro`, styled like the hero graph's).
  The hero graph's button and all of them share one choice (`motion-pref.ts`, `localStorage["hero-graph:paused"]`):
  pausing anywhere shows the still drawings everywhere, and it persists.
- **prefers-reduced-motion:** nothing runs, no buttons; the charts are exactly the static drawings.

## Phones

The phone round (the audit's plan, `tests/e2e/mobile.spec.ts` locks each item in):
- **First screen** (`Hero.astro`, components.css §21a): on a 375 × 667 phone the availability line sits above the H1,
  the H1 is 2rem, the lede is `profile.basics.introShort` (both ledes are static HTML, switched by CSS), so the ask bar,
  the three buttons and the availability are on the first screen. Below 40rem the metric strip and the logos come before
  the graph. The ask field is ≥ 16 px (iOS never zooms into it); its typed examples run one pass on touch screens.
- **CV on a phone:** on touch screens the hero's CV button opens `/cv/` (with a mouse it downloads the PDF); `/cv/`'s
  PDF button opens the PDF in the viewer (no `download`; "Save the PDF" under the sheet downloads it), Share (Web
  Share: the PDF file where files can be shared, fetched ahead on idle; else the link) replaces Copy link where it
  exists, and "Add to contacts" serves the vCard. The sheet's lines run to the screen's edge on a phone, so the chat
  launcher, once the visitor scrolls down, stays aside while it would sit on them (`[data-chat-read]`, `chat.ts`): it
  is there when the page opens, on any scroll up and at the end of the page.
- **vCard** (`src/pages/mohamed-hatem.vcf.ts`, `src/lib/vcard.ts`): vCard 3.0 generated from `profile.ts` at build
  time (name, title, employer, emails, the WhatsApp number, site, LinkedIn, GitHub, Cairo, a 160 px photo), served
  `text/vcard` (`public/_headers`); linked from the CV toolbar and the contact section.
- **Action dock** (`nav/ActionDock.astro`, `scripts/dock.ts`, §21g): CV, WhatsApp and email at the bottom of the
  screen below 40rem, beside the chat launcher (it ends `--dock-launcher` = 4rem before the inline-end edge: the 3.5rem
  launcher + 0.5rem). It appears once `[data-dock-after]` (the hero's, or the case study's, buttons) has scrolled away
  and steps away while `#contact` or the footer is on screen, while the menu, the chat (`mh:chat-state`) or a dialog
  (`mh:dialog`) is open, while a text field has focus, and whenever the chat launcher beside it steps aside (the
  host's `data-aside` / `data-dodge`: scrolling down, over one of the page's own buttons or a form), so the two move as
  one bar and the dock never sits alone next to an empty corner. `[data-chat-hush]` makes the launcher's greeting step
  aside from it without moving the launcher.
- **Menu and header** (site.ts): the open menu is modal (`html.menu-open` locks scrolling, a scrim closes it, main,
  the footer, the skip link, the dock and the chat are inert; the launcher steps away). Below 64rem the header slides
  away on scroll down and back on scroll up (`html[data-nav-hidden]`; not while the menu is open or focus is in it, not
  for an in-page jump); the case study's TOC bar and reading progress follow it. The language switch adds the current
  section's id, so the other language opens at the same section. Menu jumps land the section's eyebrow just under the
  header (`scroll-margin` takes back the section's top padding).
- **Case studies:** a figure's Enlarge button opens the page's enlarge view (`ZoomDialog.astro`, shared with the
  product screens) with the wide drawing at its design size; Back, Escape, × and the backdrop close it, focus returns,
  the living charts rest meanwhile (`mh:dialog`). Figure 1 is cut at 70svh on phones with "Show the full diagram".
- **Touch:** 44 px targets on touch screens (§21b); hover effects only under `@media (hover: hover)`, pressed states
  under `@media (hover: none)` (§21c; site.ts adds a passive `touchstart` listener so iOS applies `:active`).
- **Contact form:** see "Tests"; hints and errors show above the field on phones; Turnstile loads on first use on touch
  screens, with the compact widget's height reserved.
- **Safe areas, zoom:** gutters, the menu, the TOC bar, the footer, the dock and the dialog pad for
  `env(safe-area-inset-*)`; at 200 % text or 175 % page zoom nothing scrolls sideways (§21k, §21p).
- **Installed app** (`public/site.webmanifest`, `public/ar.webmanifest`, written by `design/scripts/brand/manifest.mjs`):
  an Arabic manifest for `/ar/` pages, shortcuts (Ask my AI → `/?ask=1`, which opens the assistant once and drops the
  parameter; CV; Contact) and an iOS home-screen title.

## The home page's agent graph and the logos

`components/home/hero/HeroGraph.astro` renders the graph with one caption per company (`profile.experience[].graph`: the
parts that job added, one line, its link); `LogoRow.astro` renders the logos as links to each job in the trace. After
`load`, `hero/company-graph.ts` turns them into toggles that light those parts (hover, focus, tap; arrow keys; Escape),
swaps the caption, and, while nobody has touched the graph, walks through the companies in time order, one per request
loop, then rests. Reduced motion: no walk, the same toggles. To add a job: give its role a `graph` in `profile.ts` (only
parts its own sourced facts name) and a logo in `brand.json`. How the graph itself works: `design/HANDOFF.md`, 4.1.

## Folds on phones

A long section ends in one button that names what it holds: `.disclose` around it, `.disclose__extra` on the parts that
wait, a `data-disclose-toggle` button (`site.ts`). Below 40rem only; without JavaScript and on paper everything shows. A
link to an id inside a fold opens it. The home page stays within 24 screens of an iPhone SE (`mobile.spec.ts`).

## Company logos

- "Worked at" (`components/home/LogoRow.astro`): official logos in their real colours from `src/assets/logos/brand/`
  (copied from `design/assets/logos/brand/`, built by `design/scripts/brand/brand-logos.mjs`; sources and every change in
  `design/assets/logos/SOURCES.md`). One file per theme; the other is display:none and lazy, so it never downloads.
  Sizes come from `brand.json` (optically balanced).
- Work cards, the rows of /work/ and the case studies open with the company's tile (`CaseOrg`, `LogoTile`): the employer's (Wakeb Data
  for the government assistant), Logic Controls for the freelance site.

## Adding a case study

1. Add it to `content/profile.ts`: extend the `CaseStudySlug` union and add the entry to `caseStudies` (both
   languages, `source`, `order`, `featured`, `depth: "full" | "brief"`, architecture nodes and edges, figures, stack).
   Run the content checks: `shortTitle` ≤ 40 characters, `summary` ≤ 155 (it is the meta description).
2. That's enough for a page in both languages: `/work/<slug>/` and `/ar/work/<slug>/` are generated, with a component
   view of the architecture from `profile.ts`, the home-page card, the OG images, JSON-LD, the sitemap and llms.txt.
3. Optional:
   - **Product screens** (only with the client's approval): put the cleaned captures in `src/assets/screens/<slug>/`
     and list them in the case study's `screens` (see below); add `client` to name the client in JSON-LD.
   - **Designed diagram:** add its SVGs (wide, compact, thumb) and its `diagrams.json` entry under
     `src/assets/diagrams/`, then map the slug in `CASE_DIAGRAMS` (`src/lib/diagrams.ts`).
   - **Card accent:** `CASE_ACCENT` in `src/lib/home-work.ts`.
4. Add the slug to `tests/e2e/pages.ts`. A unit test fails until you do.

## Product screens (the STA case study)

`components/case/ScreenGallery.astro` (styles: `src/styles/screens.css`) shows a case study's `screens` in their own
section between Approach and Architecture, grouped by product: desktop screens in a browser-like frame (no address bar:
the hosts aren't public), the phone screen in the home showcase's phone bezel, a cropped dialog on its own stage. From
48rem the grid has a wide and a narrow column (2 : 1): a group's first desktop screen spans both when it has three or
more, and phone or dialog captures sit beside the rest (`screenGroups()` in `lib/case.ts`).
- **Images:** `<Image>` in WebP (quality 88: the text in the screens stays sharp), `loading="lazy"`, `srcset` up to the
  capture's own width and `sizes` per slot (measured: the lead ≈ 56rem, the wide column ≈ 36rem from 80rem). The 2x
  desktop captures (1500–1600 px) offer 480/640/960/1280/native; the 1x
  captures (the phone screen, 390 px; the dialog, 448 px) offer only their native width and are never shown wider.
- **Enlarge:** each screen links to its full-size file (works without JS). With JS the link opens the page's enlarge
  view (`ZoomDialog.astro`, shared with the figures; Back closes it too), a modal `<dialog>`:
  on phones at the screen's natural size (a 2x capture at half its pixels) to pan and pinch-zoom; from 48rem as large
  as the window allows, never beyond the capture's pixels. Escape, the close button or the backdrop closes it, focus
  returns to the screen, and the chat launcher steps away while it is open. Asking for the chat while it is open (the
  "/" key) closes it first, after its own history step, so the phone sheet's Back entry comes after it.
- **Captions** come from `profile.ts` (EN/AR) and say what a screen shows, never how it was captured; the section
  says "Screens from the apps, with personal data removed" (`m.work.page.screensCredit`).

## Security

- **CSP**, hash-only, with no `'unsafe-inline'` for scripts or styles:
  - `astro.config.mjs` (`security.csp`) puts a `<meta>` policy on every page. `integrations/csp-hashes.mjs` then
    rewrites its `script-src` / `style-src` with the SHA-256 of exactly the inline `<script>` and `<style>` elements
    on that page, and moves it right after `<meta charset>`.
  - The build fails if any element has a `style="…"` attribute. Per-element values use classes; the trace bars use
    digit classes, see `src/lib/trace.ts`.
  - Allowed origins, each only where needed: `script-src` self, `challenges.cloudflare.com` (Turnstile) and
    `static.cloudflareinsights.com` (the analytics beacon); `frame-src` `challenges.cloudflare.com`; `connect-src` self
    and `cloudflareinsights.com` (the beacon's reports); `worker-src` self (no `blob:`); no `child-src` (frame-src and
    worker-src cover it). `tests/e2e/csp.spec.ts` fails on any `securitypolicyviolation` in Chromium and WebKit, with
    the chat panel open and after scrolling every page; `scripts/verify-csp.mjs` runs the same check with the real
    Turnstile (test key, solved) and beacon scripts.
- **Redirects (`postbuild/redirects.mjs` → `dist/_redirects`):** permanent 301s for every page's slash-less URL and
  its `index.html` form. Workers static assets apply `_redirects` before `html_handling` (whose own redirects are 307s) and before asset lookup; matching is exact, so
  `/cv/` never matches `/cv` (no loop), and the query string is kept. Generated from the built pages, so new pages are
  covered; `check-dist.mjs` and `tests/e2e/seo.spec.ts` check them, and `scripts/serve.mjs` applies them locally.
  Guessed URLs (`ALIASES`) redirect too, in both languages where it matters: `/contact/` → the home page's `#contact`,
  `/projects/` and `/portfolio/` → `/work/`, `/sitemap.xml` → `/sitemap-index.xml`, `/resume` → `/cv/`, `/cv.pdf` and
  `/ar/cv.pdf` → the PDFs, `/security.txt` → `/.well-known/security.txt`, and `/en`, `/en/*` → the unprefixed English
  page (the one dynamic rule; Workers allow 100). `check-dist.mjs` fails if a target isn't in the build.
- **404s:** unknown paths get the nearest `404.html` with status 404. The 404 pages' own URLs (`/404`, `/ar/404`) run
  the Worker (`run_worker_first` in `wrangler.jsonc`), which answers the same page with status 404, so they are no
  longer soft 404s (`/404.html` → 307 → `/404`).
- **Early hints (`postbuild/early-hints.mjs`):** each page's stylesheets and preloaded fonts as a `Link` header in
  `dist/_headers`, so Cloudflare can send a 103 Early Hints response when the zone's (free) Early Hints setting is on.
  The same per-page rule carries the CSP Report-Only mirror (see `public/_headers` below).
- **Zone settings the repo can't set (free, in the dashboard):**
  - HTML gets an ETag (and so a 304 on repeat visits) only with Security → Settings → "Replace insecure JavaScript
    libraries" off. That feature parses HTML, and strips ETag and Content-Length, whenever the header CSP has no
    `script-src` or `default-src`, which is the case here by design (those live in the per-page `<meta>`). The site
    loads no polyfill.io, so the feature has nothing to do. Early Hints doesn't affect ETags.
  - Free zones compress with zstd by default, which comes out 4–7 % larger than Brotli for this HTML and CSS. A
    Compression Rule ("Enable Brotli and Gzip compression" for text/html, text/css, text/javascript and
    application/json) makes Brotli preferred.
- **`public/_headers`:**
  - A header CSP with `frame-ancestors 'none'`, `object-src`, `base-uri` and `form-action`. Script and style rules
    stay in the per-page meta, so the header can't weaken them. Its violations are reported to the Worker
    (`report-to csp` + `Reporting-Endpoints: csp="/api/csp-report"`, and `report-uri` for older browsers), which keeps
    an anonymous counter (directive, blocked host, page path; worker/README.md).
  - A `<meta>` policy can't report, so `postbuild/early-hints.mjs` gives every page a rule (services, guides and case
    studies share one per section and language, `/services/:slug/`: Cloudflare allows 100 rules) with a
    `Content-Security-Policy-Report-Only` copy of its `<meta>` policy (same hashes, minus `base-uri`, `form-action` and
    `object-src`, which the header policy reports already). The browser reports whatever the `<meta>` blocks, from the
    first byte and without any script: violations while the HTML is parsed, an injected inline script, even the
    page's own boot script if something rewrote it (audit SEC-H01). `check-dist.mjs` checks that each mirror matches
    its page and that `_headers` stays within the Workers limits (100 rules, 2,000 characters a line).
  - `Cross-Origin-Resource-Policy: same-origin` on `/_astro/*` (scripts, styles, fonts, images) and `/logos/*`, so
    other sites can't embed them. The sharing cards, icons, the photo and the CV PDFs stay embeddable.
  - HSTS, Referrer-Policy, Permissions-Policy, `nosniff`, `X-Frame-Options: DENY` and COOP.
  - Immutable caching for `/_astro/*` and `/media/*`.
  - `Content-Type: text/plain; charset=utf-8` for `robots.txt`, `llms.txt`, `llms-full.txt` and
    `.well-known/security.txt` (Workers send `.txt` without a charset; one rule each, so the value replaces the
    default).
- **`public/.well-known/security.txt` (RFC 9116):** the security contact (hatem@mohamedhatem.dev), languages, the
  `Policy` (the repository's `SECURITY.md`: how to report, reply time, scope) and an `Expires` less than a year ahead. `check-dist.mjs` fails the build when `Expires` is less than 30 days away: renew it
  then (one line). Workers static assets upload and serve dot-directories.
- **Without JavaScript:** everything reads, and the contact form still posts; the Worker answers that post with an
  HTML page (nothing is sent without Turnstile) that offers email and WhatsApp links prefilled with the visitor's text.
  Controls that only work with JavaScript carry `data-js-only` and are hidden by a `<noscript>` rule in `Head.astro`.
- **Analytics token:** Cloudflare Web Analytics' token for this site is a constant (`src/lib/analytics.ts`): it is public
  in every page, so nothing needs to be configured. The build stops when `CF_WEB_ANALYTICS_TOKEN` in the shell or in
  `../.env` is another site's, `check-dist.mjs` compares every built page with the exact value, `npm run deploy:worker`
  runs that check first, and `npm run verify:live` (repo root, read-only) compares it on the live site after a deploy.
  `MH_DISABLE_ANALYTICS=1` builds without the tag (never for a deploy).
- **Secrets:** builds need none. Use only this repository's own `.env`, never another project's. `scripts/check-dist.mjs`
  fails if anything secret-looking ends up in `../dist`.
- **Turnstile site key:** `0x4AAAAAAFSgKXNi27pxPG5n` in production builds, and Cloudflare's test key in `astro dev`.
  `PUBLIC_TURNSTILE_SITE_KEY` overrides both.

## The career video

`components/story/StoryVideo.astro` shows it on the home page (`at="home"`) and on `/story/` (`at="story"`); the films,
posters, parts and their text are `content/story.ts` and `public/media/` (names with a content hash: `/media/` is cached
for a year). Two shapes per language: 16:9, and 4:5 under 40rem.

- The page carries the poster and a loader of under 1 KB. `scripts/film.ts` is fetched one screen away; the film only
  when most of its place is on screen. It then runs without sound, unless the visitor asked for less motion or data, or
  paused the site's motion. "Play with sound" starts it from the beginning; out of view it pauses.
- Nothing lies over a running film: the controls and the sound button are under the picture (the film's own career line
  is at its bottom edge). They run left to right in both languages.
- A link or button anywhere on the page with `data-film-part="<seconds>"` starts the film there, with sound, and brings
  it into view: `<a href="#story" data-film-part="0">`. `/story/?t=12` opens the page at that second.
- Without JavaScript it is the browser's own player. A film that doesn't load leaves its poster and a sentence.
- Safari needs `Range` answers, which plain Workers assets don't give: the Worker serves `/media/*.mp4`
  (worker/README.md), and `scripts/serve.mjs` does the same locally with the Worker's own rules.
- A new film: new file names, `bytes`, `duration` and the parts in `content/story.ts`. `check-dist.mjs --deploy` refuses
  names without a hash, sizes that don't match and placeholder parts.

## Counting enquiries (`scripts/track.ts`)

One anonymous request per contact action (a WhatsApp or email click, the form started, sent or failed, the brief, the
chat opened and its first question) to `POST /api/event`, which adds one to a daily total. Nothing is sent for loading or
reading a page (a career video that starts by itself is the one exception), and nothing identifies a visitor: see worker/README.md for the fields, the limits and the report
(`npm run leads`).
- The career video sends at most three a page view, with the place `story`: `video_play` (it began to run, often by
  itself), `video_sound` and `video_end`. The privacy page says so.
- Label a link or button with `data-track="<action>" data-at="<place>"`; from a script, `track(action, place)`. The
  allowed values are in `worker/src/event/names.ts`.
- A WhatsApp, email, LinkedIn, CV or contact-card link without a label still counts, with the place `other`.
- `mh:prefill` (fired on `document`, bubbles) with `{ topic, message }` hands a project summary to the contact form: from the
  chat, and from the project brief.

## Search engines

- **Sitemap and robots:** `robots.txt` points to `/sitemap-index.xml` (`/sitemap.xml` redirects there); every URL has
  a `<lastmod>` from the content dates. Indexable pages carry `<meta name="robots" content="max-image-preview:large, max-video-preview:-1">`
  (large previews in Search and Discover; the default is a thumbnail); the 404 pages are `noindex`.
- **The way in:** every page has at least three links from the main content of other pages in its language
  (`check-dist.mjs`; the menu, the footer and breadcrumbs don't count). They come from the content (`lib/related.ts`): a
  service's `proofs` and a case's `service`, a service's `related` and a guide's `service`. A new service or guide goes
  into a group in `content/routes.ts` (the hubs and the footer read it), or the build stops.
- **Structured data** (`lib/jsonld.ts`): one Person and one WebSite, the same on every page; the services as an
  `OfferCatalog` without offers (no prices are published); guides with their sources as `citation`; the career video as a
  `VideoObject` with its parts, and a video entry in the sitemap. Google's rules for a video result: one page about the
  video, a stable file and thumbnail, a date with its time zone.
- **For AI assistants:** `/llms.txt`, `/llms-full.txt`, `/ar/llms.txt`, and every page that is read as Markdown at its own
  address with `.md` (`lib/markdown.ts`; `noindex`, linked with `rel="alternate"`). Cheap to keep because they are built
  from the same content; no search engine or assistant has promised to use them.
- **Feeds:** the guides as Atom, `/feed.xml` and `/ar/feed.xml` (`lib/feed.ts`).
- **IndexNow** (Bing, Yandex, Naver, Seznam; Bing's index also feeds Copilot and ChatGPT search). The key file is
  `public/a3a5da423a6558a83a702446932679c6.txt`: public by design, served at `/<key>.txt` and holding exactly the key
  (`check-dist.mjs` checks it). After a deploy, from the repo root:

  ```bash
  npm run indexnow                 # the URLs whose <lastmod> changed since the last accepted submission
  npm run indexnow -- --dry-run    # list them only
  npm run indexnow -- --all        # every sitemap URL
  ```

  It refuses until the live key file and the live sitemap match the build (deploy first). On success it writes
  `scripts/indexnow-state.json`: commit it. The first run sends every URL; a `202` (key validation pending) is normal
  the first time. Leave Cloudflare's Crawler Hints off: it pings IndexNow on cache misses, which only adds noise.
- **One-time verification (the owner, in the dashboards; free):**
  1. Google Search Console → Add property → **Domain** → `mohamedhatem.dev` → Start verification. Cloudflare
     supports Google's Domain Connect flow: approve the TXT record in the Cloudflare dashboard (or add the
     `google-site-verification=…` TXT record at `@` by hand, and keep it). Then Sitemaps → submit
     `https://mohamedhatem.dev/sitemap-index.xml`.
  2. Bing Webmaster Tools → Add a site → **Import from Google Search Console** (imported sites are verified at once).
     Bing's own DNS one-click doesn't work with Cloudflare; its fallbacks are a CNAME record or a meta tag.
  3. A few days later, check Pages (indexing) in Search Console and Site Explorer in Bing.

## Chat widget

`src/components/chat/ChatMount.astro` mounts `../chat-widget/src/index.ts`. It loads a 2.6 KB loader up front; the
panel arrives on the first interaction and isn't counted in the JS budget.

- **Config:** Turnstile key, avatar (built by `astro:assets`) and contact details from `profile.ts`. They are passed
  through data attributes, so there is no inline script.
- **Opening it:** any `[data-open-chat]` element (with an optional `data-question`), the hero input, and the `/` key
  all call `window.MHChat.open({ question })`. Calls made before the loader is ready are queued.
- **No JavaScript:** a `<noscript>` card offers email and WhatsApp instead.
- **Avatar launcher (`src/scripts/chat-avatar.ts`):** once the page has loaded and the browser is idle, `chat.ts`
  imports it and it dresses the widget's launcher through `window.MHChat.launcher` (the widget README's "Launcher
  hook"): Hatem's illustrated avatar (`design/assets/avatar/mh-avatar.svg`, imported `?raw`) on a lapis-night disc in a
  gold rim, named "Ask Hatem's AI assistant", and a comic greeting that pops out of it behind two balls ("Hi, I'm
  Hatem! 👋 Ask my AI assistant about my work.", copy in `content/i18n` → `chat.avatar`), which is the launcher's
  description. The panel header uses the same avatar (`avatar` option) and its mouth talks while an answer streams.
  - Until it is in, `[data-mh-chat]:not([data-art])` keeps the launcher hidden (site.css), so the default launcher
    never shows and then changes shape; `data-art="off"` (the module failed to load) shows the default one.
  - Motion: three short bursts (first appearance, then a wave 13 s and 26 s later), each over within 5 s
    (WCAG 2.2.2), then only on hover / keyboard focus; none with reduced motion (a still avatar and bubble).
  - The greeting shows 2.6 s after the launcher first appears (on phones, once the hero has scrolled past), at most
    twice per session; its × hides it for the session (`sessionStorage` `mh-chat:greet`), so does opening the chat;
    Escape hides it; it stays while hovered or focused; it hides when page focus lands under it.
  - `site.ts` sets `data-hush` on the host while the greeting would cover a `[data-chat-avoid]` element (the greeting
    hides, the launcher may stay), alongside `data-dodge` for the launcher itself.
  - The disc: `data-av-disc` in ChatMount.astro (`dark`, the default: lapis night in gold, or `teal`: turquoise), or `--mh-av-disc`, `--mh-av-rim`,
    `--mh-av-glow`, `--mh-av-glow-o` on `[data-mh-chat]`.
- **Build step:** `npm run content:gen` (part of `dev`, `build` and `check`) runs `../worker/scripts/gen-content.mjs`,
  which writes the widget's generated strings and suggestions.

## Fonts

All fonts are self-hosted through Astro's Fonts API (metric-matched Latin fallbacks). `scripts/subset-fonts.mjs` cuts
`design/assets/fonts` down to what the site renders:

| Face | Cut to | Size |
|---|---|---|
| Space Grotesk | weights 500–700 | 19 KB |
| Inter | weights 400–700 | 30 KB |
| JetBrains Mono | weights 400–700, without its code ligatures | 13 KB |
| Plex Arabic 400/600/700 | Arabic-language block | 17.5 KB each |
| "MH Arabic Label" | the few Arabic words English pages show | 7 KB |

Before the cut these were 22, 47, 31 and 34 KB.

The same script writes static single-weight instances of the three Latin faces to `src/assets/fonts/print/`, for the
CV PDF only (nothing on the site imports them). `postbuild/cv-pdf.mjs` swaps them in just before printing: Chromium
embeds variable fonts in a PDF as Type 3 fonts, which split words in copied text and break search in Preview, Quick
Look and some ATS parsers; static ones embed as TrueType (and the PDFs dropped from 397 / 353 KB to 110 / 155 KB). The
build fails if a Type 3 font is left. The CV sheet also avoids positioned elements (they are written to the PDF's text
stream last, which separated bullets from their roles in extracted text). Its logo tiles are 64 px JPEGs (about 4 mm
on paper, about 400 dpi; the tile's rounded corners come from CSS): Chromium embeds a JPEG as it is, so the twelve
tiles add about 20 KB to each PDF, where PNGs were re-compressed to about 50 KB.

Preloads:
- **English pages:** Space Grotesk (the H1 face) and Inter (the lede's face: on phones the lede is the LCP element, and
  it re-wrapped when Inter swapped in late, CLS ≈ 0.07 at 360 px).
- **Arabic pages:** the three Plex Arabic weights. Preloading only 700 let 400/600 swap in late: the lede is the LCP
  element on phones, and the page shifted.
- **Arabic case-study pages:** Space Grotesk and Inter as well. Latin names in the H1 and summary otherwise re-wrapped
  when the fonts swapped in.
- **The CV in both languages:** Inter with `font-display: optional` (`steadySans` in `Head.astro`): used when it is there
  for the first paint, otherwise that visit keeps the size-matched Arial. Its lines fit so tightly that one skills line
  wrapped differently until Inter came in (December 2026, each font held back in turn: CLS 0.066 at 1440 px and 0.110 at
  1100 px for Inter, 0 for JetBrains Mono, so preloading the mono face would not have helped).

Round 6 (audit PERF-07) measured whether the Arabic preloads could be trimmed. Method: cold cache, 4x CPU, Slow 4G and
Slow 3G, HTTP/1.1 and HTTP/2, widths from 360 to 1920 px, 3–7 runs per cell. Scripts and data are kept outside the
repo. The answer for case studies is no; the current set is the smallest that keeps CLS ≤ 0.01:
- **Plex 700 is the case-study H1's weight.** The audit assumed 600. Dropping it shifts the page by 0.018–0.263 (the
  H1 re-wraps and pushes the summary, the actions and the meta card down).
- **Each other face is needed too.** Dropping Plex 600, Space Grotesk or Inter fails at 360–412 px or at 1024 px.
- **Why the Latin faces matter on Arabic pages.** Plex's `unicode-range` has no space character, so the spaces between
  Arabic words come from Inter (body text) or Space Grotesk (headings). Their widths differ from the fallbacks', which is
  enough to re-wrap a line.
- **The lasting fix** is to add U+0020 to the Plex subset and its range, or to give Plex a metric-matched fallback. Then
  the extra preloads can go. That changes the rendered Arabic layout, so it needs a visual review first.
- **Left as they are:** small shifts at single widths elsewhere (home and privacy 0.02 at 768 px, the CV 0.014 at
  412 px; all "good" by the Core Web Vitals threshold). Adding preloads would fix them, but costs up to 0.5 s of FCP on
  slow links. The exception is privacy: swapping Plex 600 for Inter costs no FCP.
- **Never preload JetBrains Mono.** It is metric-identical to its Courier New fallback, so it never moves anything.

## Budgets (`scripts/check-budgets.mjs`, part of `npm test`)

- **JS:** ≤ 60 KB gzip loaded on first view of each page. The lazy chat panel and the launcher's avatar (loaded after
  `load`, 8.1 KB gzip; design target ≤ 12 KB) and the hero graph's runtime (after `load` on idle, 9.3 KB) are
  excluded; the loader counts. Today: home 21.3 KB, case studies 10.4–15.2 KB, other pages 10.4–18.1 KB.
- **CSS:** ≤ 40 KB gzip per page. Today: home 35.3 KB, `/about/` 20.3 KB, case studies 32.5 KB.
- **Fonts:** self-hosted woff2 only, with exactly the preloads listed under "Fonts".
- **Images:** any high-priority image must be preloaded. The LCP element is text (the H1, or the lede on Arabic
  phones), so there are none today.

Lighthouse (`npm run lighthouse`; mobile = simulated slow 4G, desktop preset):

| Page | Mobile | Desktop |
|---|---|---|
| Home, English | 98 | 100 |
| Home, Arabic | 97 | 100 |
| Saudi Tourism Authority case study (screens gallery), English / Arabic | 98 / 98 | 100 |
| ArabsStock case study, English | 99 | 100 |
| CV, English / Arabic | 99 / 99 | 100 |

Accessibility, best practices and SEO are 100 on every run (measured 2026-10-10, after the design review fixes, again after the avatar launcher, again with dark as the default theme, the living charts and the brand-colour logos, again with the STA case study and the CV's logos, again with the Lapis & Gold palette, and again after the phone round: the same scores).
CLS ≤ 0.001 (the Arabic CV 0.017, from 0.06: its Latin title words in the display face), TBT 0 ms, and mobile LCP is
1.9–2.3 s.

The runner blocks the Cloudflare analytics beacon (`--with-analytics` keeps it). From localhost, CORS refuses the
beacon's report, which logs a console error the live site doesn't have.

## Tests

**Unit (`npm run test:unit`, Vitest):**
- **Postbuild:** the `_redirects` rules (every page, the guessed URLs, no loops), the early-hints `Link` header,
  and the page dates.
- **IndexNow (`indexnow.test.ts`):** only new, re-dated and removed sitemap URLs are submitted; the request body; the
  key is the one public key file.
- **i18n:** parity, placeholders, digits, and the date and duration helpers.
- **Trace geometry:** checked against the prototype's numbers.
- **Diagram motion values:** every pulse carries its length and hop, every lit node its arrival (`data-vars`).
- **Palette (`palette.test.ts`):** the site's token stylesheets are exactly the generated ones,
  `design/scripts/check-contrast.mjs` passes (every token pair in both themes, the components with their own colours,
  and the category colours under deuteranopia and protanopia), and the theme-color defaults and the web manifest follow
  the `bg` tokens.
- **Brand logos:** the six employers in order, a file per theme that exists, equal visual area within 25 %, every file
  documented in `design/assets/logos/SOURCES.md`.
- **CV data:** no projects list; a logo tile for every role and degree; a client named only on the Wakeb Data role,
  never in a bullet or case study; the CV's "Open to" (three roles, team lead first, three arrangements); the Globant
  lines keep the STA wording and the approved facts only.
- **Skills matrix:** every dot must have a receipt in `profile.ts`, in the right column.
- **Contact form:** validation, which must match the Worker's limits and email regex.
- **Case studies, JSON-LD and diagrams:** case-study helpers; JSON-LD content, including the honesty checks (the
  unnamed client, the M.Sc. status); diagram inlining.
- **CSP integration.**
- **Bold receipts:** `emphasize()`, and every `Fact.strong` / `cv.summaryStrong` phrase occurs in its text in both
  languages, on word boundaries (a phrase starting inside an Arabic word would split it between two weights).
- **Home work layout (`home-work.test.ts`):** the Saudi Tourism Authority assistants are the feature card, then the four
  flagship products; shorter work sits in "More work", the sites built end to end last; every case study once.
- **Career graph (`company-graph.test.ts`):** a company lights only parts its own role's facts name, and the walk is in
  time order.
- **Case studies:** the TOC lists Screens only where a case study has screens; the screens exist on disk, carry EN/AR
  alt text and captions, and keep their density (2x desktop, 1x phone and dialog); the gallery groups (lead across
  the grid, phone and dialog beside); the STA case study stays at the approved, light level (one agent, the one
  figure, no provider or infrastructure names, never "multi-agent", "in production" or "led the project").
- **JSON-LD:** a named client appears as `about.sponsor` only on the STA case study.
- **PDF page text:** `scripts/lib/pdf-text.mjs` (the CV build's page-break check).

**Static (`npm run test:static`):** run on `../dist` after a build.
- `check-dist.mjs`:
  - **Secrets:** `AIza…`, `TURNSTILE_SECRET`, `SESSION_SECRET` and the real `.env` values, compared by containment
    and never printed.
  - **Honesty:** the unnamed client (hashed check against `worker/src/chat/confidential-hashes.json`, the repository's one
    list) and "holds an M.Sc." wording.
  - **Redirects, headers, sitemap:** a 301 for every page's slash-less and `index.html` URL and for the
    guessed URLs, every target in the build, ≤ 100 dynamic rules; UTF-8 text files; a `<lastmod>` on every
    sitemap URL; CSP violation reporting and CORP in `_headers`.
  - **security.txt and IndexNow:** a contact on the site's domain and an `Expires` 30–366 days away; exactly one
    IndexNow key file, holding its own name.
  - **Robots meta:** `max-image-preview:large, max-video-preview:-1` on indexable pages, `noindex` on the 404 pages.
  - **Structured data:** the Person and WebSite are identical on every page; a WebSite node wherever `#website` is
    referenced; Articles have full ISO `datePublished` / `dateModified`; `codeRepository` only on `SoftwareSourceCode`;
    each page's `og:image:alt` is its own.
  - **CSP:** the per-page policy contract, and no `style` attributes.
  - **Per page:** `lang`/`dir`, title, description, canonical and hreflang, the OG image exists, one H1, JSON-LD
    parses, and internal links and anchors resolve.
- `check-budgets.mjs`.
- **HTML validation:** `html-validate` with `.htmlvalidate.json`. Rules turned off and why:
  - `no-redundant-role`: `role="list"` is deliberate on unstyled lists, because WebKit/VoiceOver drops their
    semantics otherwise.
  - `unique-landmark`: the menu sheet's nav is hidden whenever the desktop nav shows.
  - Inline styles: already enforced, more strictly, by the CSP integration.

**End to end (`npm run test:e2e`, Playwright):** Chromium desktop, Pixel 7 and iPhone 15 (WebKit), plus iPhone SE (3rd
gen, WebKit, 375 × 667) for `mobile.spec.ts` only, against
`scripts/serve.mjs` on `../dist`. `E2E_SERVER=astro` uses `astro preview` instead, and `E2E_BASE_URL` points at a
running server such as `wrangler dev`.
- **Every page** in EN and AR returns 200, with correct `lang`/`dir`, one H1, canonical and hreflang, and no console
  errors. The 404 pages return 404 in the right language with `noindex`.
- **axe** reports 0 WCAG 2.2 AA violations on every page, EN and AR, in dark (the default: no stored choice) and in
  light. The mobile menu is also checked in both.
- **Layout and keyboard:**
  - No horizontal overflow at 320–1920 px.
  - The skip link is the first tab stop.
  - The trace works with ArrowUp/Down/Home/End and keeps one row open.
  - The hero graph is one tab stop, with arrow keys and a text alternative.
- **The logos and the graph (`hero-graph.spec.ts`):** hover previews and a click or tap keeps a company; arrows, Enter,
  Space and Escape; nothing on the page moves; each caption links to that job's work; the walk goes through the
  companies in time order once and stops for good when a node, a logo or the pause button is used; links without JS.
- **Motion (`motion.spec.ts`):**
  - The hero graph is a still frame under reduced motion, and no transform animation runs.
  - Its pause button works, the choice persists, and it pauses the living charts too.
  - Diagrams move only while on screen, with transform and opacity only; scrolled away, nothing runs. A figure animates
    the drawing that shows, not its hidden twin. A hidden tab stops them.
  - One pause control: visible, named, keyboard operable; every chart's button agrees; the choice persists.
  - The trace grows in once and pings "now". Reduced motion: still drawings, no pause buttons, no chart animation.
- **Logos (`logos.spec.ts`):** "Worked at" shows the official logos for the page's theme (dark by default), named by
  alt text, loaded; one line on desktop, no overflow on phones; every work card has its company's tile (the employer's
  for client work).
- **Preferences:** the language switch keeps the page; a first visit is dark whatever the OS setting (and without
  JS), and an OS change doesn't override it; every click of the theme toggle changes what you see (dark → light →
  dark), its label names the theme, and the choice persists across pages with each page's chrome colour; a visitor who
  chose light gets light before first paint; the mobile menu closes on Escape and returns focus.
- **CV:** `/cv/` and `/ar/cv/` print to ≤ 2 A4 pages, the generated PDFs are served with title, author, subject,
  keywords and language, the Arabic CV links to `/ar/`, its degree years read in the same order on every row, and print
  hides the site chrome; the bold receipts are there in both languages, "Open to" starts with the team-lead role and
  lists the CV's three roles in order, then its three work arrangements, one per line; there is no "Selected projects"
  section; every role (main and earlier) has its logo tile, loaded, decorative (`alt=""`), square, not positioned,
  centred on the role's line and on its inline-start side (right in Arabic); the Wakeb Data role's client line
  ("Client: Saudi Ministry of Defense (GADD)" / «العميل: …») sits between the role head and the bullets, never in
  a bullet; each main role with a featured case study links it ("Case study", the CV's language: the STA case study
  on the Globant role) in the page and as a link in both PDFs; names ("Umm Al-Qura University", "Learning –
  Specialty") never break inside; and both PDFs are exactly two
  pages, contain the client line and no "Selected projects", keep every role head intact (a logo adds no text), read
  head → client → first bullet in order (English), and keep every sidebar heading on a page with its first entry and
  Education on one page (read from the PDFs' text, `scripts/lib/pdf-text.mjs`).
- **Contact form** (API mocked, Turnstile stubbed):
  - Client-side validation, with errors linked to their fields and focus on the error summary.
  - The Worker contract: subject mapping, `mh_hp` honeypot, language, token.
  - The success state with its reference.
  - The 429, 502 and offline messages, and the Arabic messages.
  - A non-JSON 429 or 5xx (Cloudflare answering instead of the Worker, e.g. once the daily request limit is reached)
    shows "the form isn't available" with email and WhatsApp links, never "wait a minute".
  - The error summary is an alert named by its heading.
- **Ask my AI:**
  - The hero input opens the widget with the question.
  - `data-open-chat` buttons, the `/` key, and the case-study "ask about this project" button all open it.
  - The no-JS fallback is present.
  - The page sets `--mh-chat-top` from the sticky header's height (the panel's top edge sits below it; while the
    header has slid away below 64rem, 12 px from the top, so a tablet panel with the keyboard up keeps that band).
  - Neither the floating launcher nor its greeting ever covers a `[data-chat-avoid]` CTA: the contact form's Send
    button (1280, where the launcher steps aside, and 1440), a case study's "Ask my AI about this project" rail button
    (1440 × 900, EN and AR), the hero ask bar's send button on phones. On phones it waits until the hero's ask bar has
    scrolled past, and the header's "Ask AI" still opens the chat with the composer focused.
- **Avatar launcher (`chat-avatar.spec.ts`):** a real button named "Ask Hatem's AI assistant" (EN and AR) and described
  by the greeting, on the dark disc; it opens the panel and the header shows the avatar; the greeting shows a few
  seconds after load and its × hides it for the session (also after a reload); keyboard focus shows it, Escape hides
  it, its × returns focus to the launcher; reduced motion: nothing runs and every word shows; motion on first
  appearance (float, the mouth talking) is over within 5 s, and hover waves again; RTL: bottom-left, mirrored, the
  greeting on the page side; the greeting steps aside (`data-hush`) from the contact Send and the case-study ask
  buttons; on phones nothing greets (or is counted) until the hero has scrolled past; the header's mouth talks while
  an answer streams and stops after; forced colors keep the launcher's edge and the drawing's colours; axe with the
  greeting showing (EN/AR × light/dark × 1440/390/320).
- **Contact form at 320–375 px:** with a Turnstile stub that has Turnstile's real sizes, the widget is compact below a
  300 px slot, the form stays inside its card and the page never scrolls sideways; wide screens keep "flexible".
- **Case studies (`case.spec.ts`):** brief pages are labelled, compact (note card beside the text, no facts strip, a
  figure only with more than three parts); full pages show 2–4 facts that never stretch, ArabsStock's four with the unit
  set small, and bold lead-ins on every figure note; home: brief work in "More work", `/#craft` on the logic-controls.com
  card, and the cards in a row line up.
- **Skills on phones (`skills.spec.ts`):** below 40rem a list with exactly the table's receipts and no sideways scroll;
  the toolbox behind "Show all N tools" (open without JS); desktop keeps the table.
- **The STA case study (`sta.spec.ts`):** EN and AR: the title, the one approved figure, every section, no
  "multi-agent" / "in production" wording; the gallery's two product groups, every screen's alt text, caption, lazy
  loading and `srcset`, and every image loaded; 1x captures never wider than captured and no overflow at 1440, 390 and
  320; on desktop the phone beside the stacked screens and the dialog beside the staff screen; the enlarge dialog
  (named by its caption, focus on Close, larger than the page shows it and never beyond the capture's pixels; natural
  size on phones; Escape and Close close it, focus returns); without JS the links serve the WebP; axe with the gallery
  and with the dialog open (dark and light × 1440, 390 and 320); the Article JSON-LD (headline, language, Globant as
  producer, the authority as sponsor, its OG image); home: the feature card with the Globant tile and ArabsStock first
  in the grid, the trace's Globant role linking the case study, About naming the authority.
- **SEO (`seo.spec.ts`):** the 301 redirects and their targets (the brief case studies kept their URLs; the guessed
  URLs such as `/resume`, `/cv.pdf`, `/sitemap.xml`, `/en/…`), every case study 200 at its URL in both languages and
  in the sitemap, `/404` and `/ar/404` answering 404, security.txt, the IndexNow key file, the robots meta, UTF-8 text
  files, sitemap `<lastmod>`, the home H1 (name and role, then the tagline), per-page `og:image:alt`, `article:*`
  dates on case studies. It also passes against `wrangler dev` (`E2E_BASE_URL=http://127.0.0.1:8790`), where the 404
  status comes from the Worker.
- **Counting enquiries (`enquiries.spec.ts`):** reading pages sends nothing; a click is one request with the page, its
  language and the kind of site he was found on; a failed request changes nothing for the visitor; the chat's project
  summary is handed to the contact form once.
- **CSP (`csp.spec.ts`):** see "Security".
- **Phones (`mobile.spec.ts`, iPhone SE, iPhone 15, Pixel 7; EN and AR, dark and light where the theme matters):**
  the first screen holds the ask bar, both buttons and "Open to new roles" (the ask bar inside Safari's 548 px on an
  iPhone SE), the proof before the graph, CLS < 0.01; every text field ≥ 16 px; the typed examples rest after one pass;
  no tap target under 44 px on /, /ar/, /cv/, the STA and ArabsStock case studies and /privacy/ (the 44 px square
  around each control is probed, so padding and pseudo-element hit areas count; links in running text are exempt);
  no sticky hover after a tap, a pressed state while held; the Email card's main area is a link; safe-area padding in
  the stylesheets; the menu is modal (no scroll behind it, main and footer inert; Escape, the scrim and a link close
  it, focus returns); menu jumps land the section title ≤ 140 px from the top, below the header; the language switch
  keeps the section; the header slides away and back, the TOC bar follows it; the contact form sends on the first tap
  after an error (WebKit), scrolls its summary under the header, shows errors above the fields, moves on with the
  return key, loads Turnstile only on use with its height reserved; the hero CV opens /cv/ with no download, /cv/ opens
  the PDF in the viewer, Share only where Web Share exists, the vCard is served as `text/vcard`; the dock (EN/AR ×
  dark/light) is one tap away from Work, Experience and Skills, 44 px, ≥ 8 px from the launcher, away at Contact and
  with the menu, axe-clean; the dock and the chat launcher as one bar (EN dark, AR light: they step aside and return
  together on a scroll, never the dock alone; ≥ 8 px apart, mirrored; the greeting clear of the dock; away while the
  chat or the menu is open; asking from the header with the menu open closes the menu first, and Back closes the
  chat); on /cv/ and /ar/cv/ the launcher never sits on the sheet's line ends while it is read, and is there on load,
  on a scroll up and at the end; compact diagram labels ≥ 11 px; figure 1 cut and expandable; the Enlarge dialog (Back,
  Escape and Close close it, focus returns, history doesn't grow, the charts rest, axe-clean); < 10 % of the text under
  13 px and none under 12 px; the shorter home page (swipe row, disclosures); trace durations; 200 % text and 214 px
  (175 % zoom) without sideways scrolling or cut-off content; no raster image more than twice what the screen needs;
  `/?ask=1` opens the assistant once.
- **Accessibility details (`a11y-details.spec.ts`):** axe at 320 px (every page light, key pages dark); the home link's
  name below 360 px; user text spacing (WCAG 1.4.12) clips nothing in the work cards or the trace at 1440, 390 and
  320; focus outlines under forced colors; each role in the trace is an h3; the skills table is a focusable region
  only while it scrolls (between 40rem and its 46rem width; phones get the list); the mobile menu's language and theme controls sit in the nav landmark and the sheet closes
  when focus leaves it; Latin and number runs keep their order on Arabic pages.

One WebKit quirk is filtered in `tests/e2e/fixtures.ts` and `csp.spec.ts`. WebKit logs a CSP message (and fires a
`style-src-attr` violation with no source file) for every `<select>` under a hash-only `style-src`: it checks its own
user-agent styles against the page policy. A bare `<select>` added to a page without one reproduces it; the select
renders and works, and the styles aren't ours.
