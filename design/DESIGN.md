# mohamedhatem.dev: art direction and design system

Version 3.0 · 2026-12-24 (the home page is the career again, and the agent graph shows it job by job, 10.1; services and guides keep their own pages; 2.0: 2026-12-23, the inlay, section 10.0: a site for someone hiring him for a project; 1.2: the Lapis & Gold palette, 2026-10-10; 1.1: dark by default, living charts, brand-colour logos; 1.0: 2026-10-09) · owner: design · consumers: the Astro site, the chat widget, content.

The design is implemented in the site itself (`site/src/styles`, `site/src/components`) and in `design/tokens.css`; the
prototypes in `design/prototypes/` show versions 1.x and stay as history. Where this document and the site's CSS disagree,
the CSS is the more precise statement of intent; fix one of them.

---

## 1. Concept: "Production, made visible"

Mohamed builds AI agents, chatbots and assistants in Arabic and English and delivers them whole: design, build, connect,
test, launch, hand over. Most AI sites *say* that with adjectives, purple gradients and stock "neural" imagery. This one
**shows the finished thing**:

- The first screen is a live agent graph beside who he is: a request travels through guard, retrieve, rerank, generate
  and evaluate, on a base of data and GPU serving. The companies under it light the part each job added (10.1).
- The story follows as a one-minute film, then the work, then the career itself.
- The "Ask my AI" assistant is a working product, one tap from anywhere, with hard questions offered to try on it.
- Two small tools let a visitor see the point for themselves: change a number and watch the answer change; count what
  WhatsApp would charge (12.24).
- Case studies are told from the client's side first, then "under the hood" like **design docs**: an architecture diagram
  with numbered callouts and the decision behind it.
- Experience is drawn like a **trace view** (the spans-on-a-timeline screen he reads every day): overlapping
  roles, part-time work and study are honest and readable at a glance; skills come **with receipts**, a matrix where every
  dot points to the role or repository where the skill was used.

The visual voice is **warm precision**: lapis night and ivory ink (alabaster and lapis by day), hairline rules, one gold
accent, turquoise, carnelian and amethyst as quiet category colours ("Lapis & Gold", section 3). It shares his GitHub
profile's type (Space Grotesk), agent graph and tri-colour stripe, elevated to a product-grade site.

### What each visitor should feel

| Visitor | Time | Must leave with | Delivered by |
|---|---|---|---|
| Someone with a project | 10–30 s | "He builds this kind of thing, whole, in Arabic and English, and I can reach him in one tap." | the hero's headline, WhatsApp in the hero and the header, the metric strip, the service pages |
| The same person, deciding | 2–5 min | "He has delivered this before, he says what doesn't fit, and I know what happens next." | service pages (fits / doesn't fit, what you get, how it runs, what changes the cost), case studies, the delivery ledger, guides |
| Recruiter / talent partner | 10–30 s | "AI Team Lead at Globant, 7 years, AWS ML certified, bilingual." | the person chip, the availability line, the CV button, the metric strip and "Worked at" logos, the trace, `/about/`, `/cv/` |
| Hiring manager / CTO | 2–5 min | "He has run LLMs in production, thinks in systems, explains trade-offs." | the hero graph, the work cards' drawings, "Under the hood" on every case study, the trace, skills with receipts, open source, the assistant itself |
| Arabic-speaking visitor | any | "The Arabic site is first-class, not a translation." | `/ar/` with native copy, Arabic type tuned separately, RTL-correct components |
| Everyone | first paint | "Fast, calm, careful." | text-first LCP, no layout shift, motion that means something, AA contrast in both themes |

### The home page, section by section

The subject is his career; a client sees proof on the way and has pages of their own (`/services/`, `/guides/`, `/start/`).

| # | Section (`id`) | Job | What does it |
|---|---|---|---|
| | Hero (`#top`) | Who, what, why believe | person chip and headline (one H1), lede, ask bar, "Watch my story", WhatsApp, CV, availability and Cairo time; the live graph; metric strip; "Worked at" logos that drive the graph |
| | Story (`#story`) | The path, told by him | the film, 16:9 (4:5 on phones), never autoplaying with sound |
| 01 | Selected work (`#work`) | Depth | architecture drawings: the Saudi Tourism Authority assistants as the feature card, then four equal cards; "More work" and "Also built end to end" as short lists |
| 02 | What I build (`#what`) | Map his skills to a stack | the bento, with a real drawing in the feature card |
| 03 | Experience (`#experience`) | Chronology and overlap | the trace: logos, dates, bullets with bold receipts, each job's case studies |
| 04 | About (`#about`) | Who he is, and what he is open to | portrait, bio, facts, `#open-to` |
| 05 | Open source (`#projects`) | Verifiable code | repositories with honest descriptions |
| 06 | AI assistant (`#assistant`) | The proof that he builds AI products | a preview of the real widget and how it works |
| 07 | Skills (`#skills`) | Credibility of the long list | the matrix of receipts |
| 08 | Education (`#education`) | Formal credentials | degrees, AWS ML Specialty |
| 09 | Contact (`#contact`) | Convert | the lapis band: WhatsApp, the brief, every other channel, the form |

Plain and subtle bands alternate from 01 on. No services, delivery steps, questions or guides here: they have their own
pages, one tap away in the header. `/about/` is the career in full: every role by company with all its bullets and its
projects, and the questions people ask about him. Every id older links open (`#craft`, `#open-to`, `#work-<slug>`…)
is on the page once.

**Length:** at most 24 screens of a 375 × 667 phone. Phones fold the tail of a section behind one button that says what
is in it ("Show all 17 skills"); the career itself is never cut, and without JavaScript everything is open.

Testimonials: **omitted** (no real testimonials exist). The component is specified in section 12.20 so it can be added
the day real, attributable quotes exist; never placeholder or paraphrased quotes.

---

## 2. Principles

1. **Show the system.** Prefer a diagram, a trace, a live graph or the working assistant over an adjective.
2. **Receipts, not claims.** Every number and claim maps to `_inputs/` (CV, LinkedIn, GitHub). If a slot would need an
   invented number, the slot disappears. (See section 17.)
3. **Motion means data flow.** Things move to show a request travelling, a panel opening or state changing. The
   charts are alive: the hero graph and every architecture diagram run a request through their components, the
   experience trace pings "now". Every loop runs only while on screen, stops in hidden tabs, and has a visible pause
   button; one choice pauses them all (section 7).
4. **Two languages, one design.** Arabic is designed, not mirrored-and-hoped: its own sizes, line-heights and copy.
5. **Fast is a feature.** Text is the LCP, fonts are subset and preloaded, JS is islands only.
6. **Warm precision.** Paper and ink, hairlines, mono annotations, one accent. Colour encodes category quietly.

---

## 3. Colour

**Palette: "Lapis & Gold"** (adopted 2026-10-10; it replaced "Nile & Saffron", the navy, mint-teal, saffron and coral
palette of version 1.0 and 1.1). Pharaonic jewellery, engineered: by night (the default theme) lapis-night surfaces,
warm ivory ink and **one gold accent**; by day alabaster paper, lapis ink and **lapis** links and buttons. Gold cannot
carry a light-mode button or link at AA, so the lead accent flips with the theme and gold stays for details by day (the
monogram's node, the stripe, the Ben-Day dots of the chat greeting). Faience turquoise, carnelian and amethyst are the
quiet partners (the category colours). It also stops the brand teal from duplicating ArabsStock's mint logo, and it
nods to Egypt without a single literal motif.

Source of truth: `design/scripts/build-tokens.mjs` (authored in OKLCH: lapis-night hue 266, gold 80-88, turquoise
192-195, carnelian 35, amethyst 318; stored as sRGB hex) → generates `tokens.css` (plain CSS), `tokens.tailwind.css`
(Tailwind 4 `@theme static` + dark overrides) and `tokens.json`; `site/src/styles/tokens*.css` are copies. Token names
are kept from the first palette, so **`teal` is turquoise and `sage` is amethyst** (no longer green: the availability
dots, "copied" checks and success states read `teal-fill` / `success`). Contrast is verified by
`node design/scripts/check-contrast.mjs` (382 pairs in both themes, including every category `-fill` at 3:1 as a
graphic, the small-text rule below and the components that set their own colours, read from their source: the CTA
band and the chat launcher's disc, rim and comic bubble; plus 16 colour-vision checks; exits non-zero on any failure;
currently 0 failures).

**Small-text rule: 6:1 at 12 px or less.** Every colour token the site sets at 12 px or less (`--text-2xs` and the
few fixed 10–11.5 px labels) must reach **6:1**, a step above AA's 4.5:1, against every surface it sits on (`bg`,
`bg-subtle`, `surface`, `surface-2`, and a chip's own tint), in both themes: on a phone, often outdoors, small text
needs the margin. The script lists those tokens with where each one is used (`muted`, `ink-2`, `ink`, `accent`,
`on-inverse` and the category text colours teal, coral, sky, sage and slate), so a new palette has to pass it too.
The December 2026 round deepened the same hues (see "The inlay round" below), so every light text colour now clears it
with room. Gold text (`saffron`) is never set under 14 px (the case-study
stack chips, the component view's group labels, the assistant flow's step numerals and the callout discs are
`--text-xs`, where 4.5:1 applies), so it has no small-text rule; the diagrams' own callout numerals (`on-saffron`,
5.28, 12–13 SVG units) are listed as *to do* (printed, not failing).

**The inlay round (December 2026).** Same palette, set deeper. By night the surfaces were so close to the page that
cards read as outlines; they are now real lapis night (`bg-subtle`, `surface`, `surface-2`, and every line one step
up). By day the paper bands are a little warmer and the text colours a step darker, so the page keeps its contrast in
sunlight. The stone itself, `lapis`, joins as a surface: the same blue in both themes, always with its own inks, used
in at most three places on a page. Gold means "act here", so a page shows one filled gold button per view.

### 3.1 Semantic tokens

| Token (`--color-*`) | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#F7F6F3` alabaster | `#080E1C` lapis night | page |
| `bg-subtle` | `#EFEBE4` | `#0B1835` | alternate section bands (home: 01 Work, 03 Experience, 05 Open source, 07 Skills, 09 Contact; every boundary changes band) |
| `surface` | `#FEFDFC` | `#131F3A` | cards, panels, chat |
| `surface-2` | `#F1EFEA` | `#1C2946` | insets, neutral chips, open trace row |
| `surface-inverse` | `#131D36` | `#F4F0E7` | primary button, user chat bubble, tooltips |
| `line` | `#D6D2CA` | `#2E3B56` | hairlines, card borders (decorative) |
| `line-strong` | `#BDB8AE` | `#485773` | hover borders, rules that must be seen |
| `line-input` | `#6E7482` | `#7A869F` | form-control borders (≥ 3:1, WCAG 1.4.11) |
| `ink` | `#131D36` lapis ink | `#F4F0E7` warm ivory | primary text |
| `ink-2` | `#323D55` | `#CBD1DC` | body copy on cards, secondary text |
| `muted` | `#485164` | `#ADB6C9` | meta, captions, placeholders; the 12 px text colour (≥ 6:1 on every surface) |
| `subtle` | `#6E7483` | `#8A92A5` | decorative / disabled only (never body text in light) |
| `on-inverse` | `#F7F6F3` | `#080E1C` | text on `surface-inverse` |
| `accent` | `#2B51AA` lapis | `#E9BB61` gold | links, active states, focus, emphasis word in H1 |
| `accent-strong` | `#1C3A8B` | `#F3D68F` | hover/pressed accent text |
| `accent-solid` / `-hover` | `#2348A1` / `#1A3788` | `#E8B458` / `#F0CA78` | accent button ("Ask my AI") |
| `on-accent` | `#FFFFFF` | `#091123` | label on accent button |
| `accent-fill` | `#3E6DC8` | `#E4AD4B` | decorative strokes, live dot, progress, the monogram's node by night |
| `accent-tint` / `-tint-line` | `#E7F0FE` / `#BCD3FE` | `#2F2005` / `#4E370C` | chips, hover tint |
| `focus` / `focus-halo` | `#2B51AA` / lapis 22% | `#E9BB61` / gold 30% | 2 px focus ring + input halo |
| `selection` | `#F0DEB3` pale gold | `#274172` lapis | `::selection` |
| `scrim` | ink 46% | near-black 68% | mobile chat sheet backdrop |
| `graph-edge` / `graph-grid` / `graph-node` | `#BDB8AE` / `#DAD7D0` / `#FEFDFC` | `#44526F` / `#222A3C` / `#0B1835` | hero graph, diagrams, dot grid |
| `lapis` | `#14337F` | `#14337F` | the inlay: the hero's plate, the lead service, the contact band. At most three on a page |
| `lapis-line` | `#3F60A7` | `#3F60A7` | the engraved fan on lapis (at 45 %), hairlines on lapis |
| `on-lapis` / `on-lapis-2` | `#F4F0E7` / `#C9D6F2` | same | text and secondary text on lapis; `on-lapis-2` also draws control borders there |
| `on-lapis-danger` / `-tint` / `on-lapis-success` | `#F3957B` / `#371911` / `#82D9D5` | same | the contact form's errors, their message box and "copied" on lapis; `.lapis` maps `danger` and `success` to them, because the light theme's own are made for paper (1.7:1 here) |
| `gold` / `gold-hover` / `on-gold` | `#E8B458` / `#F0CA78` / `#091123` | same | the filled button on lapis in both themes, and its label |
| `gold-text` | `#E9BB61` | `#E9BB61` | gold words on lapis |
| `wire` | `#C79A45` | `#8A6A2C` | the gold wire between cells (decorative) |
| `glow-1/2/3` | lapis 10% / gold 14% / turquoise 6% | lapis 22% / gold 9% / turquoise 6% | hero radial glows (never on text) |

### 3.2 Category colours (encode meaning, quietly)

Each has four tokens: `--color-<c>` (text-safe), `-fill` (stroke/fill, ≥ 3:1 on every page surface), `-tint` (chip
bg), `-tint-line`.

| Token | Colour | Light text / fill | Dark text / fill | Means |
|---|---|---|---|---|
| teal | faience turquoise (primary category) | `#005F5F` / `#038586` | `#82D9D5` / `#5AC0BC` | orchestration, agents, current role (Globant); availability, success |
| saffron | gold | `#7C4E0F` / `#B47D19` | `#E9BB61` / `#E8B458` | retrieval, data; honours (award badge) |
| coral | carnelian | `#91341D` / `#B84D30` | `#F3957B` / `#DA6C50` | generation, LLM output; errors (`danger`) |
| sky | lapis | `#2B51AA` / `#2855AD` | `#9EBEF8` / `#6591E1` | evaluation, observability, quality |
| sage | amethyst | `#753C86` / `#A66BB9` | `#E5C3EF` / `#DFBCEB` | guard, safety; bilingual; teaching |
| slate | slate | `#485366` / `#515B6C` | `#B3BFCE` / `#7C8795` | serving, infra, tools/MCP, storage |

Rules: one accent per component; category colour appears as a 3 px top bar, an icon tile, a chip, a node ring or a
trace bar, never as a large fill. Never set text in a `-fill` colour. No gradients on text. No purple gradients, no
neon: amethyst is a quiet category colour (guard), never a glow or a gradient. Glows ≤ 22% opacity (the lapis glow by
night; blue reads dimmer than gold on lapis night) and only behind the hero graph, the CTA band and OG images.
In the dark theme gold is both the accent and the retrieval category (as teal was both in 1.x); in the light theme
lapis is both the accent and the evaluation category. The label always says which.

**Colour vision.** The six fills stay apart under simulation (Machado et al. 2009, full severity; CIEDE2000 between the
closest pair): dark 14.2 normal, **9.3 deuteranopia** (turquoise/amethyst), **12.9 protanopia**, 11.6 tritanopia; light
13.4 normal, **9.3 deuteranopia** (gold/carnelian), **12.4 protanopia**, 11.2 tritanopia. `check-contrast.mjs` fails
below 8 for deuteranopia and protanopia (1.x had 2.3: coral and sage collapsed). The text colours (chip labels) are
closer under deuteranopia (light turquoise/slate 1.8, dark turquoise/slate 2.3, the same order as 1.x): they always sit
inside a chip or next to a label that names the category, so no meaning rests on them (WCAG 1.4.1).

**Components with their own colours** (not tokens, each checked by `check-contrast.mjs` from its source file):

| Component | Values | Why |
|---|---|---|
| CTA band, dark (`case.css`) | band `#122349`, border `#273D6F`, text `--color-ink`, gold glow (`saffron-fill` 22%) | a deep lapis panel instead of the light inverse surface; title 13.6:1, eyebrow 6.3:1, gold button 8.2:1, focus 8.6:1 |
| CTA band, light (`case.css`) | the light inverse surface `#131D36` with the dark theme's gold accent (`#E8B458`, label `#091123`, focus `#E9BB61`) | lapis on lapis ink would fall under 3:1; button 8.8:1, focus 9.4:1 |
| Chat launcher disc (`chat-avatar.ts`) | disc `#131D36`, inner glow `#6591E1` 30%, rim `#E4AD4B` | lapis set in gold, both themes: rim 9.5:1 on the dark page, disc 15.5:1 on the light one, rim 8.3:1 on its disc |
| Comic greeting (`chat-avatar.ts`) | paper `#FEFDFC` (94% over the page), ink `#131D36`, greeting line `#2B51AA`, Ben-Day dots `saffron-fill` | ink 14.5:1 and greeting 6.4:1 at worst (on the dark page's slightly greyer paper) |
| Monogram node (`site.css`, brand assets) | `#E4AD4B` brand gold (by night `accent-fill`); `#B47D19` on light browser tabs | the mark keeps its gold on the lapis tile in both themes |
| CV sheet (`cv.css`) | the light tokens as fixed values, frozen at the October palette so the PDF never changes with the site (`#131D36`, `#323D55`, lapis `#2B51AA`, gold `#885716`, stripe turquoise / gold / carnelian fills), with the earlier light muted `#5B6375` (5.93:1 on the sheet's `#FEFDFC`) | the A4 sheet and the PDFs are always paper |
| Select chevron (`components.css`) | `muted` per theme (`#485164` / `#ADB6C9`) as two data URIs | a data URI can't read a custom property |
| Phone bezel (`components.css`) | `#0A0F1A` | a device colour, near-black lapis |

### 3.3 Verified pairs (excerpt; full list: `node design/scripts/check-contrast.mjs`)

"4.5 · 6" means 4.5:1 for text, and 6:1 where the token is set at 12 px or less (the small-text rule, §3).

| Pair (fg on bg) | Light | Dark | Min |
|---|---|---|---|
| `ink` on `bg` | #131D36 / #F7F6F3 = **15.46** | #F4F0E7 / #080E1C = **16.94** | 4.5 · 6 |
| `ink-2` on `bg` | #323D55 / #F7F6F3 = **10.05** | #CBD1DC / #080E1C = **12.56** | 4.5 · 6 |
| `muted` on `bg` | #485164 / #F7F6F3 = **7.37** | #ADB6C9 / #080E1C = **9.46** | 4.5 · 6 |
| `muted` on `bg-subtle` | #485164 / #EFEBE4 = **6.70** | #ADB6C9 / #0B1835 = **8.62** | 4.5 · 6 |
| `muted` on `surface` | #485164 / #FEFDFC = **7.84** | #ADB6C9 / #131F3A = **8.03** | 4.5 · 6 |
| `muted` on `surface-2` (lowest) | #485164 / #F1EFEA = **6.93** | #ADB6C9 / #1C2946 = **7.09** | 4.5 · 6 |
| `accent` on `bg` | #2B51AA / #F7F6F3 = **6.79** | #E9BB61 / #080E1C = **10.78** | 4.5 · 6 |
| `accent` on `surface` | #2B51AA / #FEFDFC = **7.23** | #E9BB61 / #131F3A = **9.14** | 4.5 · 6 |
| `teal` on `bg` | #005F5F / #F7F6F3 = **6.93** | #82D9D5 / #080E1C = **11.78** | 4.5 · 6 |
| `saffron` on `bg` | #7C4E0F / #F7F6F3 = **6.58** | #E9BB61 / #080E1C = **10.78** | 4.5 (12 px uses: to do) |
| `coral` on `bg` | #91341D / #F7F6F3 = **7.16** | #F3957B / #080E1C = **8.62** | 4.5 · 6 |
| `sky` on `bg` | #2B51AA / #F7F6F3 = **6.79** | #9EBEF8 / #080E1C = **10.25** | 4.5 · 6 |
| `sage` on `bg` | #753C86 / #F7F6F3 = **7.07** | #E5C3EF / #080E1C = **12.28** | 4.5 · 6 |
| `slate` on `bg` | #485366 / #F7F6F3 = **7.18** | #B3BFCE / #080E1C = **10.33** | 4.5 · 6 |
| `teal` on `teal-tint` | #005F5F / #E0F4F4 = **6.57** | #82D9D5 / #0B2827 = **9.53** | 4.5 · 6 |
| `saffron` on `saffron-tint` | #7C4E0F / #FAEDDB = **6.16** | #E9BB61 / #2E2006 = **8.86** | 4.5 (12 px uses: to do) |
| `coral` on `coral-tint` | #91341D / #FFEAE4 = **6.69** | #F3957B / #371911 = **7.17** | 4.5 · 6 |
| `sky` on `sky-tint` | #2B51AA / #E7F0FE = **6.40** | #9EBEF8 / #162339 = **8.38** | 4.5 · 6 |
| `sage` on `sage-tint` | #753C86 / #F7EAFC = **6.60** | #E5C3EF / #281F2B = **10.13** | 4.5 · 6 |
| `slate` on `slate-tint` | #485366 / #EDEFF4 = **6.75** | #B3BFCE / #202327 = **8.46** | 4.5 · 6 |
| `muted` on `teal-tint` (decision source line) | #485164 / #E0F4F4 = **6.98** | #ADB6C9 / #0B2827 = **7.65** | 6 |
| `on-inverse` on `surface-inverse` | #F7F6F3 / #131D36 = **15.46** | #080E1C / #F4F0E7 = **16.94** | 4.5 · 6 |
| `on-accent` on `accent-solid` | #FFFFFF / #2348A1 = **8.36** | #091123 / #E8B458 = **9.95** | 4.5 |
| `on-saffron` on `saffron-fill` | #091123 / #B47D19 = **5.28** | #091123 / #E8B458 = **9.95** | 4.5 (11 px numerals: to do) |
| `danger` on `danger-tint` | #91341D / #FFEAE4 = **6.69** | #F3957B / #371911 = **7.17** | 4.5 |
| `line-input` on `surface` | #6E7482 / #FEFDFC = **4.61** | #7A869F / #131F3A = **4.47** | 3 (UI) |
| `focus` on `bg` | #2B51AA / #F7F6F3 = **6.79** | #E9BB61 / #080E1C = **10.78** | 3 (UI) |
| `subtle` on `bg` | #6E7483 / #F7F6F3 = **4.33** | #8A92A5 / #080E1C = **6.18** | 3 (large/UI only) |
| `teal-fill` on `bg` | #038586 / #F7F6F3 = **4.13** | #5AC0BC / #080E1C = **8.90** | 3 (graphic) |
| `saffron-fill` on `bg-subtle` (lowest fill) | #B47D19 / #EFEBE4 = **3.00** | #E8B458 / #0B1835 = **9.28** | 3 (graphic) |
| `coral-fill` on `bg` | #B84D30 / #F7F6F3 = **4.69** | #DA6C50 / #080E1C = **5.73** | 3 (graphic) |
| `sky-fill` on `bg` | #2855AD / #F7F6F3 = **6.49** | #6591E1 / #080E1C = **6.14** | 3 (graphic) |
| `sage-fill` on `bg-subtle` | #A66BB9 / #EFEBE4 = **3.26** | #DFBCEB / #0B1835 = **10.47** | 3 (graphic) |
| `slate-fill` on `bg` | #515B6C / #F7F6F3 = **6.34** | #7C8795 / #080E1C = **5.28** | 3 (graphic) |

| `on-lapis` on `lapis` | #F4F0E7 / #14337F = **10.20** | same | 7 |
| `on-lapis-2` on `lapis` | #C9D6F2 / #14337F = **7.95** | same | 7 |
| `on-lapis-danger` on `lapis` | #F3957B / #14337F = **5.19** | same | 4.5 |
| `on-lapis-success` on `lapis` | #82D9D5 / #14337F = **7.09** | same | 4.5 |
| `gold-text` on `lapis` (on a fan line: 4.90) | #E9BB61 / #14337F = **6.49** | same | 4.5 |
| `on-gold` on `gold` | #091123 / #E8B458 = **9.95** | same | 7 |

### 3.4 Theme mechanics

- **Dark is the default for every visitor**, whatever the OS setting. The desktop icon button flips what you see on
  every click (dark ↔ light) and shows the current theme ("Theme: Dark"); the mobile menu has a two-segment control
  (Light / Dark). The visitor's explicit choice persists in `localStorage["mh-theme"]` ("light" or "dark"); nothing
  stored means dark.
- In `tokens.css` the dark values sit on `:root:not([data-theme="light"])`, so the page is dark before any script and
  without JS; the light values apply only with `html[data-theme="light"]`. An `is:inline` script in `<head>` sets
  `html[data-theme]` before first paint (light only for a visitor who chose it). `check-contrast.mjs` fails if a colour
  token has no dark value.
- `<meta name="theme-color" content="#080E1C">` and `<meta name="color-scheme" content="dark">`, so the browser's
  first frame and its chrome are dark; the boot script switches both to light (`data-light`, the page's own light
  colour: `#F7F6F3`, the CV's band `#EFEBE4`; the CV's dark chrome is its band, `#0B1835`) for a visitor who chose
  light, and the toggle keeps them in step. The web manifest's theme and background colours are `#080E1C`
  (`brand/manifest.mjs` writes them, and the Arabic manifest, from the dark `bg` token). The CV's A4 sheet stays paper-white inside the dark page, and
  print is unchanged (white).
- Dark mode is not inverted light mode: surfaces step *up* in lightness for elevation, shadows deepen, glows rise to
  22%, and a 1 px top inner highlight (`--inset-highlight`, white 5%) gives cards their edge.

---

## 4. Typography

### 4.1 Families and roles

| Role | Family | Why |
|---|---|---|
| Display (H1–H3, metric numerals, names) | **Space Grotesk** variable (300–700; we use 500–600) | Brand continuity with the GitHub banner; engineered grotesque with character ("a", "G", "t") without being a gimmick. Alternatives considered: Geist (too Vercel), Satoshi/General Sans (license + less distinctive). |
| Text (body, UI) | **Inter** variable (opsz + wght) with `cv05` (tailed l, so "LLM" and "llm" never confuse) | Best-in-class UI text, huge language coverage, optical sizes. |
| Mono (labels, code, dates, identifiers) | **JetBrains Mono** variable, ASCII subset | The "engineering annotation" voice: eyebrows, trace dates, node names, chips. |
| Arabic (all roles) | **IBM Plex Sans Arabic** 400 / 600 / 700 (500 optional) | Designed to sit with grotesque Latins; clear naskh-influenced forms at small sizes; strong 700 for display. Latin inside Arabic text falls through to Inter / Space Grotesk (the Arabic files are subset to Arabic code points only). |

### 4.2 Scale (fluid between 360 px and 1440 px viewports; tokens `--text-*`)

| Token | Min → max | Line-height | Tracking | Use |
|---|---|---|---|---|
| `2xs` | 12 → 12 px | 1.45 | 0 | labels inside diagrams and charts only |
| `xs` | 14 → 14 | 1.5 | 0 | meta, captions: the smallest size a sentence may take |
| `sm` | 15 → 16 | `--lh-ui` 1.45 | 0 | card body, nav, buttons |
| `base` | 17 → 18 | `--lh-body` 1.65 | 0 | body copy |
| `md` | 18 → 20 | `--lh-lead` 1.55 | −0.005em | ledes, hero sub-copy |
| `lg` | 20 → 24 | `--lh-snug` 1.25 | −0.012em | card titles |
| `xl` | 24 → 30 | 1.25 | −0.018em | case-card titles, prose H2 |
| `2xl` | 30 → 44 | `--lh-tight` 1.08 | −0.025em | metric numerals, feature titles |
| `3xl` | 32 → 52 | 1.08 | −0.03em | section titles (H2) |
| `display` | 40 → 70 | `--lh-display` 1.02 | −0.035em | hero H1 only |
| `mega` | 64 → 128 | 0.95 | −0.045em | 404 numeral |

Arabic multiplies these by 1.0625, so body text is 18 → 19 px there. No sentence goes under 14 px; 12 px is for labels
inside a drawing, and takes the 6:1 small-text contrast rule (§3).

Exact `clamp()` values live in `tokens.css` (`--text-*`, with Tailwind companion vars `--text-*--line-height` and
`--text-*--letter-spacing`). Headings use `text-wrap: balance`; paragraphs `text-wrap: pretty` (Firefox ignores it;
harmless). Weights: display 600, body 400, UI 500–600. Never bold Inter beyond 600.

### 4.3 Arabic (RTL) rules

- `:lang(ar)` switches `--font-sans` / `--font-display` to IBM Plex Sans Arabic first (Latin fallbacks after), and sets:
  `--script-scale: 1.0625` (Arabic text sizes +6.25%: Plex Arabic's tooth height reads small next to Inter),
  `--script-scale-display: 0.92` (Arabic headlines are wider and taller; slightly smaller keeps the same visual
  weight), line-heights `display 1.3`, `tight 1.3`, `snug 1.45`, `ui 1.6`, `lead 1.8`, `body 1.8`,
  `--tracking-scale: 0` (all negative tracking off) and `--tracking-label: 0`.
- Never letter-space, never uppercase, never italicise Arabic. Eyebrows switch from mono-uppercase to Plex Arabic 600
  at `--text-sm`. Headings use weight 700.
- Latin terms inside Arabic copy (LangGraph, vLLM, A100, Globant) stay Latin; wrap code-like runs, URLs, emails and
  phone numbers in `dir="ltr"` / `unicode-bidi: isolate` (`.latin` utility) so punctuation doesn't jump.
- Numeric ranges ("2023–2024", "2015 – 2020") must be isolated as LTR (`<bdi dir="ltr">` or a container with
  `direction: ltr; unicode-bidi: isolate`); otherwise the en dash lets the RTL paragraph reorder them to "2024–2023".
  Ranges with Arabic month names ("أبريل 2023 – ديسمبر 2024") are fine as they are.
- Digits: Western (0–9) everywhere, including Arabic UI (Gulf and Egyptian tech norm; keeps metrics, dates and code
  consistent). Use the Arabic comma "،" and Arabic question mark "؟" in Arabic sentences.
- Month names: Arabic Gregorian names (يناير … ديسمبر), "الآن" for present.
- Stack lines (mono, comma/dot separated Latin lists) are set `dir="ltr"` and aligned to the inline end.

### 4.4 Self-hosting plan

Files (already subset, in `design/assets/fonts/`; copy to `src/assets/fonts/`):

| File | Family / axis | Subset | Size | Loaded on |
|---|---|---|---|---|
| `space-grotesk-latin-wght.woff2` | Space Grotesk Variable, wght 300–700 | Latin | 22 KB | all pages; **preloaded on EN** (H1 = LCP) |
| `inter-latin-wght.woff2` | Inter Variable, wght 100–900 | Latin | 48 KB | all pages (swap) |
| `jetbrains-mono-ascii-wght.woff2` | JetBrains Mono Variable | ASCII + · – — ← → ↗ ✓ ≥ ≤ | 31 KB | all pages (swap) |
| `ibm-plex-sans-arabic-{400,600,700}.woff2` | IBM Plex Sans Arabic | U+0600–06FF, presentation forms, ZWNJ/ZWJ/RLM/LRM | 34–36 KB each | AR pages; **700 preloaded on AR** |
| `ibm-plex-sans-arabic-500.woff2` | same | same | 36 KB | optional; drop if unused |

- Astro 6+ Fonts API is stable (top-level `fonts`, `fontProviders.local()`, `<Font cssVariable preload>`), and it
  generates metric-matched fallbacks automatically when the last fallback is a generic family. Use it; map its CSS
  variables onto our tokens with `@theme inline { --font-display: var(--font-face-display); ... }`. Exact config in
  `HANDOFF.md`.
- `font-display: swap` + optimized fallbacks = no CLS on Latin. For Arabic, fallback metrics come from OS Arabic fonts
  and cannot be matched exactly: preload the 700 weight (H1) on AR pages and keep Arabic H1 line-height fixed (1.3) so
  the box height is stable on swap.
- EN pages show "العربية" in the language switch: to avoid pulling a 36 KB Arabic weight for one word, ship a
  micro-subset (`ibm-plex-sans-arabic-600` limited to the glyphs of "العربية" and "ع", ~2 KB) registered under the same
  family with a narrower `unicode-range`, or accept the swap (it is below the fold of importance). Recommended:
  micro-subset via the same pyftsubset pipeline.
- Budget: EN first view ≈ 22 KB font on the critical path; total fonts EN ≈ 101 KB, AR ≈ 206 KB (only Arabic weights
  actually used are fetched, thanks to `unicode-range`).

---

## 5. Layout, grid and spacing

- **Breakpoints** (`--breakpoint-*`): sm 40rem (640), md 48rem (768), lg 64rem (1024), xl 80rem (1280),
  2xl 96rem (1536), 3xl 120rem (1920).
- **Container**: content max `--container-max` 78rem (1248 px) + side padding `--space-gutter`
  (clamp 20 → 48 px). Wide art (hero graph, showcase) may bleed half a gutter. Prose measure `--container-prose`
  40rem (≈ 68 characters of Inter 17 px; Arabic ≈ 60).
- **Grid**: 4 columns < 640, 8 columns 640–1023, 12 columns ≥ 1024; gap `--grid-gap` (16 → 24 px). Common splits:
  hero 7 / 5, section header 7 / 5 (title / lede bottom-aligned), feature case card 5 / 7, contact 5 / 6.
- **Vertical rhythm**: `--space-section` 56 → 96 px between sections; `--space-block` 28 → 48 px from a section header
  to its content; `--space-stack` 24 → 40 px between groups. Alternate sections sit on `bg-subtle` bands with hairline
  borders, which gives the long page a calm cadence without dividers.
- **320 → 2560**: at 320 the gutter is 20 px, buttons wrap to full width in the hero, the nav keeps the monogram +
  "Ask AI" + menu. From 1920 px the root font-size steps to 106.25% and from 2400 px to 112.5%, so the whole system
  (rem-based) scales up proportionally instead of floating in empty space; the container grows with it
  (1248 → 1404 px at 2560).
- **Sticky nav** is 64 px; `scroll-padding-block-start: 5.5rem` keeps anchored headings and focused elements clear of
  it (WCAG 2.4.11).

---

## 6. Shape, borders, elevation

| Token | Value | Use |
|---|---|---|
| `--radius-xs` | 6 px | chips, kbd, tags |
| `--radius-sm` | 8 px | small buttons, nav items |
| `--radius-md` | 12 px | buttons, inputs, channel rows, bubbles |
| `--radius-lg` | 16 px | cards |
| `--radius-xl` | 24 px | chat panel, large panels, diagram frames |
| `--radius-2xl` | 32 px | reserved for hero art frames |
| `--radius-full` | pill | person chip, suggestion chips, badges, launcher |

Borders: 1 px `--color-line` on every card; `--color-line-strong` on hover; inputs `--color-line-input`.
Category cards get a 3 px top bar in their `-fill` colour (work + repo cards).

Elevation (warm, ink-tinted in light; deep black in dark):
`--shadow-xs` resting buttons · `--shadow-sm` cards at rest · `--shadow-md` hover / ask bar · `--shadow-lg` menus,
mobile sheet · `--shadow-xl` chat panel, device frames. Cards combine shadow + `--inset-highlight`.

---

## 7. Motion

Motion is an enhancement: every component is complete and usable with no motion at all.

### 7.1 Tokens

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 90 ms | press feedback (`translateY(1px)`) |
| `--duration-fast` | 160 ms | hover, colour, focus, border |
| `--duration-base` | 240 ms | tooltip / chip / menu enter, arrow nudge |
| `--duration-slow` | 380 ms | chat panel open, accordion |
| `--duration-slower` | 640 ms | section reveal, graph arrival halo |
| `--duration-graph-loop` | 9 s | hero graph cycle |
| `--ease-out` | cubic-bezier(.16, 1, .3, 1) | entrances, reveals |
| `--ease-in` | cubic-bezier(.55, 0, 1, .45) | exits |
| `--ease-in-out` | cubic-bezier(.65, 0, .35, 1) | moves between two states (graph pulses) |
| `--ease-standard` | cubic-bezier(.2, 0, 0, 1) | hovers, colour |
| `--ease-spring` | `linear(...)` gentle spring, ~7% overshoot | chat panel open only |

### 7.2 Inventory (every animation on the site)

| Element | Animation | Timing | Trigger | Reduced motion |
|---|---|---|---|---|
| Agent graph (home hero, AI agents service page) | pulses travel query → guard → orchestrator → retrieve → rerank → generate → evaluate → answer (every 2nd loop detours via tools · mcp); arrival halos; outer hub ring rotates | 9 s loop, hops eased in-out, halos 640 ms | starts on idle after load; plays 3 loops, then settles on its still frame on every screen; plays 3 more when it comes back into view, is tapped, hovered with a mouse or focused; pauses offscreen / tab hidden; pause button | static snapshot frame, no rotation |
| Agent graph, company by company (home hero) | the parts a job added stay at full strength with a ring that settles, the others dim to 35 % | 360 ms; left alone, one company per loop in time order, once through | hover, focus or tap on a logo; the walk stops for good the moment a logo, a node or the pause button is used | the same parts lit, no transition, no walk |
| Hero graph parallax | satellites ±6 px, hub ±2 px | rAF + lerp | pointer move (fine pointers) | off |
| Ask bar | one example question typed once (the first suggestion that fits the field), held ~2 s showing its start, then the placeholder; caret blink while it types | 65 ms/char, 1.1 s caret | auto, once per visit, every screen | static placeholder, no caret |
| Plate (hero, top of a case study) | the screen, then the phone, settle into the stone (opacity, 20 px up) | 700 ms, 120 ms apart | once, on load | in place |
| Architecture diagrams (What I build, case-study figures) | one request per loop travels the main path as a **comet** (bright head with a halo and two trailing dots, in the colour of the node it reaches); each node it reaches **lights up** as it lands (tint fill + category stroke, fading); members of a target group ripple in reading order (the 14 agents); slow **packets** drift along async (dashed) edges; the orchestrator's dashed ring **breathes** | hop 0.72 s (0.5 s on thumbnails), loop = hop / 0.12 (6 s / 4.2 s), hero easing; landing 3 % up, gone by 24 %; packets ~48 px/s; ring 3.6 s | while on screen (IntersectionObserver), tab visible, not paused; restarts from the top each time it comes into view | the static drawing, unchanged; no pause button |
| Experience trace | bars **grow** from their start date (scaleX), row by row; then the current role's bar ends in a **"now" dot** that pings | 1 s per bar, 60 ms stagger; ping 2.4 s | grow: once, the first time the trace is on screen (only if it was below the fold at load); ping: while on screen | bars in place, no dot |
| Skills matrix | the receipts (dots) **pop in** column by column | 0.5 s spring, 70 ms per column + 45 ms per group | once, the first time the matrix is on screen | dots in place |
| Section reveal | opacity 0→1 + translateY 14→0, stagger 70 ms | 640 ms `--ease-out` | IntersectionObserver, once | none (content visible) |
| Card hover | lift −2 px + shadow-md | 240 ms | hover | colour/border only |
| Button / arrow | arrow nudges 3 px in reading direction | 240 ms | hover | none |
| Trace span | chevron rotates; row background | 240 ms | open/close | instant |
| Mobile menu | fade + 6 px drop | 240 ms | open | instant |
| Chat launcher (avatar) | a short fade-in on first appearance; a wave (hand ±17° from the wrist, forearm ±3° from the elbow, head ±2.5°), a 2 px float and a blink with the greeting, on hover and on keyboard focus | fade 450 ms, 1.7 s wave, float 2.4 s period, blink 180 ms | first appearance after load, on idle (on phones once the page's first actions have scrolled past, together with the dock); then only with the greeting, hover or focus | still avatar |
| Chat greeting bubble | two balls pop one after the other (scale 0→1.2→1), the comic bubble pops (scale .35→1.05→1, tilted 2.2°), words fade in one by one while the mouth talks (scaleY .42–1.1) | balls 350 ms (+120 ms), bubble 450 ms (+240 ms), words 110 ms apart; shown about 5 s | after the visitor's first scroll, at a rest, only where it lands on empty page; once per session; never on the CV or the 404; hover / keyboard focus show it on demand; Escape dismisses it from anywhere | still bubble, all words shown |
| Chat header avatar | mouth talks; two blinks | 360 ms loop while an answer streams in (the cursor shows); blinks 1.2 s and 4.2 s after the panel opens | streaming / open | still |
| Chat panel | grows from launcher: scale .96→1, y 8→0, opacity | 380 ms `--ease-spring` | open | opacity 120 ms |
| Chat thinking | three-node pulse (graph motif) | 1.2 s loop while waiting | streaming | static dots + "Thinking…" text |
| Chat caret | accent block caret blink (gold by night, lapis by day) | 1 s steps | streaming | solid caret |
| Theme switch | none (instant) | n/a | n/a | n/a |

Rules: animate only `transform` and `opacity`. On HTML those run on the compositor; on SVG children they still restyle
every frame (the hero graph cost about 10 % of the main thread while it played), so every auto-playing loop either
stops on its own (the hero graph after 3 loops, the ask bar after one example) or runs only while on screen (the
living charts, about 6 ms per 5 s for the work cards); no scroll-jacking; no parallax on scroll; nothing flashes more than
3 times per second. Every auto-playing loop longer than 5 s (the hero graph, each diagram, the trace's "now" ping) has
a visible pause button in its own corner (the hero graph's top-end corner; a diagram's top-left corner, which every
drawing keeps clear, or its figure's title bar; the trace's footer), all styled like the hero's (32 px, pause/play
glyphs, a tooltip naming the action), and all of them share one site-wide choice that persists
(`localStorage["hero-graph:paused"]`, the key predates the charts): pausing anywhere pauses everything, everywhere,
and shows the still drawings. Loops run only while on screen and stop in hidden tabs. The chat avatar's automatic motion comes in three short bursts,
each over within 5 s, and then stops; it moves again only while hovered or focused. CSS motion lives inside
`@media (prefers-reduced-motion: no-preference)`; JS checks `matchMedia` and listens for changes.

---

## 8. Iconography

`design/assets/icons/` (individual SVGs + `sprite.svg`, preview `prototypes/icons.html`).

- Grammar: 24 × 24 grid, **1.75 px stroke**, round caps and joins, `stroke="currentColor"`, no fills except small
  "node" dots (r 1–1.6). Same family as the GitHub-profile icons.
- Sizes: 16 (inline, chips), 20 (nav, buttons), 24 (tiles, feature). Icon tiles: 44 px rounded 13 px, category tint
  background, tint-line border, icon in the category text colour.
- Brand glyphs (WhatsApp, GitHub, LinkedIn) are monoline re-draws for consistency; official marks only where a
  platform's brand rules require it.
- RTL: directional icons flip (`.icon--flip`: arrow-right/left, chevron-left/right, arrow-up-right ("external") becomes
  up-left, send). Never flip: check, close, play/pause, clocks, brand glyphs, the graph glyphs, arrow-down/up.
- Icons are decorative (`aria-hidden="true"`) unless they are the only content of a control, in which case the control
  carries `aria-label`.

---

## 9. Imagery

- **Portrait** (`design/assets/photo/`): plain square crop (avatar, person chip 32 px, chat header), 4:5 portrait,
  duotone light/dark (lapis ink → alabaster, or lapis night → ivory, with a hint of turquoise; used where the photo
  must sit quietly, e.g. OG images, CV), and the **orchestrator composition**: the photo in a circle with a thin
  turquoise ring (`teal-fill`, the orchestrator's colour) and a dashed orbit carrying three
  category-coloured nodes (`orbit-ring.svg` layered over a circle-cropped `<img>`), used in Contact. The beige studio
  backdrop of the original harmonises with the paper palette; no background removal.
  Formats: AVIF + WebP at 96 / 192 / 320 / 480 / 640, JPEG fallback at one size per crop.
- **Company logos** (`design/assets/logos/`, every source in `SOURCES.md`): `tiles/` keep each official logo in a
  22%-radius tile on its native background with an inner hairline, so it reads in both themes (work cards beside the
  eyebrow, trace rows, education, certs); Wakeb Data, Empoweromics, Tabaqat and Logic Controls are symbol tiles built
  from official high-resolution artwork. `brand/` holds the "Shipped at" row: each company's **official logo in its
  real colours**, one file per theme (the dark page uses the official reversed artwork, or a light rendition of only
  the parts that would fall under 3:1, keeping every brand accent), optically balanced to equal visual area
  (`brand/brand.json`, built by `scripts/brand/brand-logos.mjs`). `mono/` are single-colour marks (case-study meta).
  Crests (Cairo, Tanta) use text monograms in mono contexts. **MTC uses a monogram** (the LinkedIn logo is a different
  college). Never a client's logo for unnamed clients: the Saudi government assistant's card shows Wakeb Data.
- **Product screens** (the STA case study only, published with Globant's and the client's written approval): six cleaned
  captures of Noura and the staff assistant (personal data, a persona photo and internal names removed in the pixels
  before export) in `site/src/assets/screens/sta-tourism-assistants/`, shown as a gallery (section 12.11): desktop
  screens in a quiet browser-like frame without an address bar, the phone screen in the showcase's phone bezel, a
  cropped dialog on a stage. 1x captures are never upscaled. Captions say what a screen shows ("Screens from the apps").
- **Showcase screenshots** (`design/assets/showcase/`): logic-controls.com desktop (EN, AR) and phone (EN, AR) and the
  HMI panel, AVIF + WebP at 390 / 780 / 960 / 1440 / 1920. Shown inside a neutral browser frame and a dark phone
  bezel. Never show or name the Logic Controls founder.
- **OG images** (`design/assets/brand/og/`): 1200 × 630 PNG rendered from SVG templates, lapis-night theme (the tokens' dark values: gold eyebrow and employer, the hero's glows, a gold monogram node) for feed
  contrast, EN and AR, home and per case study (template + render script in `design/scripts/brand/`).
- **Chat avatar** (`design/assets/avatar/mh-avatar.svg`): Mohamed as a flat vector illustration, traced from the
  profile photo (rounder head, near-black buzz cut with the receding temples, light stubble, warm smile, navy blazer
  over an open white shirt, lapis-blue pocket square), raising his right hand to wave. It sits on a **lapis-night disc**
  (`#131D36`) with a soft lapis inner glow (`#6591E1`, 30%), set in a **gold rim** (`#E4AD4B`); the launcher's edge
  holds ≥ 3:1 in both themes (the rim is 9.5:1 on the dark page, the disc itself 15.5:1 on the light one, the rim 8.3:1
  on its disc). The disc is CSS-driven (`--mh-av-disc`, `--mh-av-glow`, `--mh-av-glow-o`, `--mh-av-rim`), and
  `data-disc="teal"` is the turquoise alternative (`#038586` disc, `#136868` rim).
  Layers carry classes for the motion: `.av-head` (nods), `.av-eyes` (blink; centre y 45.25), `.av-jaw` (talks; hinge
  y 65.4), `.av-arm` > `.av-wave` (elbow) > `.av-hand` (wrist at 0,0). Skin `#E6B593`, stubble a cool near-black at
  11–26 %, hair `#1D1A17`. ≈ 2.6 KB gzip.
- No stock photography, no AI-generated imagery, no 3D blobs.

---

## 10. Signature visuals

### 10.0 The inlay
The language of the client pages (services, guides, the brief) and of every page's closing band.

The jeweller's idea behind Lapis & Gold, taken literally: stone set in gold wire, on night or on alabaster. It gives the
site three marks that belong to nobody else, and they carry the selling parts of a page.

- **The plate** (`.plate`, `components/ui/Plate.astro`): a lapis block with stepped corners (a `clip-path` of two steps,
  `--n`), a 1 px gold wire edge and an engraved fan of quarter circles from the end corner. It holds one real product
  screen and, where there is one, the phone beside it. Nothing focusable sits inside a clipped plate. One picture that
  matters per page: the top of a case study, the proof on a service page.
- **The wire** (`.cells`, `.gd`, `.decision`, `.fits`): cells share one hairline of `--color-wire`, never cards with
  shadows and gaps. The lead service is a lapis cell.
- **The thread** (`.thread`, `components/ui/Thread.astro`): Discover, Design, Build, Connect, Test, Launch, Hand over,
  strung on the wire with square "stones" turned 45°. One line across a wide screen, a vertical strand elsewhere. The
  same seven names order the service pages ("how it runs" with what the client brings), the case studies ("how it was
  delivered and checked"), the brief (`/start/`, where a stone fills when its question is answered) and the **ledger** on
  `/work/` (stages down, finished projects across; an empty cell says "not stated" instead of guessing).

Rules: lapis is a surface with its own inks (section 3.1) and appears on at most three elements of a page, the contact
band being one of them. Gold text only on lapis or night. These sections carry **no index numbers and no mono labels**;
those belong to the career pages (12.8). One **filled** button per view (`.btn--go`), always WhatsApp
or, on the career page, the CV; its partner is outlined (`.btn--line`). Motion: one entrance, 700 ms, the screen settling into the
plate; none with reduced motion; nothing on these sections loops.

**What is on every page** (`lib/cta.ts`, `components/ui/CtaPair.astro`): the same two actions in the same order. WhatsApp
opens with a message that names the page or project being read; "Describe your project" opens `/start/` with the first
question already answered. The header, the phone dock, the menu, the hero, the contact band and the footer all read them
from one place.

### 10.1 Agent graph (`design/assets/hero-graph/`)
The home page's hero, and the AI agents service page, where it explains what an agent does step by step.
Under the request loop lies what it stands on: `data` and `GPU serving`, tied to the
orchestrator by quiet dotted roots (no pulse runs there). On the home page the "Worked at" logos are the graph's controls:
hover, focus or tap one and the parts he worked on there light up while the rest dims, and the caption becomes that job's
years, what he did there and a link to its case study (or its row in the trace). Left alone, the graph walks through
the companies in time order, one per loop, then rests; any use of it ends the walk for good. The map of companies to
parts is `Role.graph` in `content/profile.ts`, one sourced sentence each; a part lights only when that role's own facts
name it. The caption says the graph is the pattern, not one system.
SVG rendered at build time (visible with JS off, zero CLS via fixed viewBox 600 × 580 and `aspect-ratio`), enhanced by
a tiny dependency-free module. Nodes: `orchestrator` (teal, centre), `guard` (sage), `retrieve` and `rerank`
(saffron), `generate` (coral), `evaluate` (sky), `tools · mcp` (slate), the base `data` and `gpu` (slate), plus `query` and `answer` ports. Mono labels,
dotted spokes, solid curved pipeline edges, comet pulses. The request route keeps its category colours in every state
(teal query → guard, saffron retrieve → rerank, coral generate, sky evaluate → answer, at 65% opacity); while the flow
runs, the pulse lights the hop it travels to full strength and the edge settles back after it, so the animated graph
is never a pale wireframe. A pulse's tail is as long as the pulse is fast: it stretches mid-hop and gathers on arrival. Interaction: hover/focus highlights a node's edges and dims
the rest; Enter/Space/click opens a short toggletip naming where he has used that step, with the source-backed
example (EN and AR copy in `graph-data.ts`; never a step claimed for every production system); the graph is one tab stop with arrow-key navigation; a pause button sits in its corner. RTL
mirrors the flow (query enters from the right). Budget ≤ 15 KB gzip JS + CSS (see `HANDOFF.md` for measured sizes).

### 10.2 Tri-colour stripe
Three rounded bars 54 / 30 / 16 × 5 px, 6 px apart, turquoise / gold / carnelian (`teal`, `saffron`, `coral` `-fill`). Used under the footer brand, on OG
images, on the CV header. Never as a divider between sections.

### 10.3 Dot grid and glows
22 px dot grid (r 1.15, `--color-graph-grid`) masked by a radial fade behind the hero graph (18 px variant inside
diagram frames and feature art). Radial glows lapis (behind the graph), gold (top end), turquoise (bottom start) (`glow-1/2/3`).
In RTL the composition mirrors.

### 10.4 Architecture diagrams (`design/assets/diagrams/`)
A consistent grammar so every case study looks like it came from one design doc (full spec at the top of
`assets/diagrams/diagram.css`, preview `prototypes/diagrams.html`): 8 px grid; node boxes radius 10, 1.5 px strokes,
Inter 600 title + mono sublabel, a small glyph at the inline start; node kinds by category colour (agent / orchestrator
teal, retrieval & data saffron, model coral, evaluation sky, guard sage, infra / store / tools slate, external dashed);
dashed group containers with a mono tab label; orthogonal edges with 8 px rounded corners, open chevron arrowheads,
solid = synchronous, dashed = async / batch; numbered saffron callouts that the case-study text references. Themed via
CSS variables when inlined; standalone files carry a `prefers-color-scheme` fallback. Wide variant (~1120 px),
compact vertical variant (≤ 360 px) for phones, 16:10 thumbnail for cards. **Arabic pages get an Arabic drawing**
(`*-ar.svg`): mirrored to read right to left, Arabic labels, tool names in Latin letters.
**Living:** each diagram's `main` path (specs.mjs) is one request; the generator marks the nodes a hop reaches
(`--at`, `--k`) and draws a landing overlay (`.dg-hl`), and the site's runtime (`site/src/scripts/motion.ts`) draws
the comets and the async packets as transform animations, applies the landings and the ring's breath, and runs a
diagram only while it is on screen (section 7.2). Standalone files keep the opt-in dash pulses (`.dg-play`).

---

## 11. Bilingual and RTL

- Routes: EN at `/`, AR at `/ar/` (Astro i18n, `prefixDefaultLocale: false`). `<html lang dir>` per locale;
  `hreflang` alternates both ways plus `x-default` → EN.
- Everything is built with logical properties (`margin-inline-start`, `inset-inline-end`, `padding-inline`,
  `text-align: start`, Tailwind `ms-/me-/ps-/pe-/inset-s-/inset-e-/text-start`), so layouts mirror without
  per-locale CSS. The few explicit RTL rules: icon flipping, hero glow/mask positions, the trace's "live" bar gradient,
  and the hero graph geometry (mirrored by its renderer).
- Timelines run right-to-left in Arabic (2020 at the right edge), matching reading order.
- Language switch: shows the *other* language in its own script ("العربية" on EN pages, "English" on AR pages),
  `lang` and `hreflang` set, and links to the equivalent page (not the home).
- The chat assistant answers in the language of the question; its UI chrome follows the page locale.
- Content parity: every EN section has an AR counterpart written natively (see `prototypes/index-ar.html`); technical
  names stay Latin.

---

## 12. Components

Each entry: anatomy · states · behaviour · a11y · RTL. Class names refer to `prototypes/proto.css`; the Astro
component mapping is in `HANDOFF.md`.

### 12.1 Nav (`.nav`)
Sticky, 64 px, `bg` at 82% with `backdrop-filter: saturate(1.5) blur(14px)`; hairline appears after 8 px of scroll.
Start: monogram (32 px) + "Mohamed Hatem" (Space Grotesk 600) + role (from 80rem). Links (≥ 1024): Work · Career
(`/about/`) · Services · Guides · CV. `aria-current` marks the page, or the group it
belongs to. End: language switch, theme toggle, **WhatsApp** (outlined, so the page's own filled button leads), menu
button (< 1024). On the 404 the header is brand, theme and "Ask AI".
Phones: monogram, name, WhatsApp, menu. The header gives way in whole units, measured on its own width: WhatsApp's glyph
goes first, then the name is set at 15 px, then the monogram goes; the name stays whole on one line from 320 px and
WhatsApp keeps its word. Phones and tablets: it slides up on scroll down and back on any scroll up, never while the menu
is open or focus is in it, and not for an in-page jump. On touch screens its controls are 44 px. Its height grows with
text zoom (`min-height`). Landscape phones (height < 30rem) get a 52 px header.

### 12.2 Mobile menu (`.menu-sheet`)
Fixed sheet under the nav (< 1024): the five links in large Space Grotesk with hairlines and arrows, the two actions
(10.0), then the language switch and a two-way segmented theme control (Light / Dark, `aria-pressed`). Closes on Escape,
outside click or link click; focus returns to the menu button; `aria-expanded` on the button.
While open it is modal: the page behind can't scroll, a `scrim` covers it, and everything behind the header is inert
(main, footer, skip link, dock, chat; the chat launcher steps away). The sheet stays the button's disclosure, with its
language and theme controls inside its nav landmark. Safe-area padding on its sides and bottom. Switching language from
the menu (or the nav, or the footer) lands on the same section in the other language.

### 12.3 Buttons (`.btn`)
Heights 36 (sm) / 44 (md, default) / 52 (`go`, `line`). **`go`** is the one filled button of a view (gold by night and on
lapis, lapis by day): the way to start a project. **`line`** is its outlined partner, on any surface. Then **accent** ("Ask
my AI" on About, the 404 and the chat send button), **primary** (ink), **secondary** (surface + line-strong), **ghost**. Icon 18 px, gap 8. Arrow icons nudge 3 px on hover. Press: 1 px down. Disabled: 45% opacity,
`aria-disabled`. Focus: 2 px `--color-focus` ring, 2 px offset.

### 12.4 Chips, badges, kbd
`.chip` mono 11–12 px, radius 6, neutral by default (`surface-2`), category variants for semantic tags only.
`.badge` (pill, saffron) for honours ("Best Engineer of the Year"). 
`.kbd` for the "/" shortcut hint.

### 12.5 Hero (`.hero`)
Grid 7 / 5 (≥ 1024), stacked below. Copy column: **person chip** (photo 32 px, name, role) and the tagline as one H1 (so
search and heading navigation get who and what; the tagline is the LCP element), **lede** = `basics.intro`, **ask bar**
(typed example questions, "/" opens it from anywhere), **actions**: "Watch my story · 1 min" (to `#story`), WhatsApp, CV
(the page on touch screens, the PDF with a mouse), **meta line**: availability, a link to `#open-to`, then the live Cairo
time. Art column: the agent graph over its caption (10.1), whose height is held for the longest caption, so nothing moves
when it changes. Background: dot grid and glows (10.3). Below: metric strip, then the logo row.
**Phones:** the availability line is a pill above the H1, the H1 is 2rem, the lede is `basics.introShort`; the ask bar and
the three buttons fit the first screen of a 375 × 667 phone in both languages. The metric strip and the logos come before
the graph: the logos stand right above what they light.

### 12.6 Metric strip (`.metrics`)
`<dl>` of five facts: value (Space Grotesk 600, `2xl`, tabular, optional small unit) over a label (sm, muted, ≤ 18ch).
Hairline top/bottom, vertical dividers; on phones one small block, three figures over two, with `Metric.labelShort`,
so the film comes sooner. Facts (from `profile.metrics`,
featured first): 7 years in data and AI, now leading an AI team · 14 agents in one LangGraph assistant · 6 agents in a bilingual production chatbot ·
Millions of stock assets made searchable · A100 GPUs serving Qwen through vLLM. No count-up animation (numbers are
content, not effects).

### 12.7 Logo row (`.logos`)
Mono label "Worked at" + each company's official logo in its real colours (Globant, Wakeb Data, ArabsStock,
Empoweromics, Tabaqat, and MDP's symbol with its initials as text), optically balanced (equal visual area: ArabsStock's
long wordmark sits at 16.5 px, Tabaqat's stacked lockup at 35 px), one file per theme (section 9), the company name as
alt text. No marquee. One line from 64rem; wraps on small screens. The row is the graph's control (10.1): a labelled
group of toggle buttons (`aria-pressed`; Tab or the arrow keys move, Escape lets go), 44 px targets on touch, a gold rule
under the one that is lit. Without JavaScript each logo is a link to that job in the trace.

### 12.8 Section headers (`.sec-head`; `.head` on the client pages)
**`.sec-head`** (the home page's sections 01–09): index number (mono, accent) + mono label on a hairline that runs to the
container edge; H2 (`3xl`, ≤ 22ch) and an optional lede bottom-aligned in a 7 / 5 grid.
**`.head`** (services, guides, the brief): an H2 at `2xl`, ≤ 24ch, optional lead, optional link at the end of its line. In
a `.two` section the head keeps a narrow column at the start and stays in view while its content scrolls.

### 12.9 Capability cards (`.bento`, `.cap`)
3-column bento (≥ 1024): one feature card spanning 2 × 2 with a diagram thumbnail on a dot-grid inset, five standard
cards: icon tile, title (`lg`), two-line body (sm), mono stack line (first item emphasised). The "Front end, too" card
links to the logic-controls.com case study.

### 12.10 Work cards and rows (`.work`, `.wrow`)
Both open with the same line (`CaseOrg`): the company's logo tile (40 px), its name in the ink colour, his title there,
and the years at the end of the line. A client named with approval stands in the summary, never in that line.
- **Card** (`components/work/CaseCard.astro`, the home page): a 3 px category bar, a 16:10 media area with the
  architecture drawing (it moves while on screen, pause button in its corner), title, summary, up to three facts, stack
  chips. The whole card is one link. Feature card: 5 / 7 with the media at the end side; then pairs whose parts share
  their tracks (subgrid). "More work" and "Also built end to end" are text cards.
- **Row** (`components/work/WorkRow.astro`, `/work/`): a real screen where one is public, else the drawing, beside the
  title and what they needed in their terms. The page lists every case study in the home page's order, then the ledger
  (10.0); on phones the ledger shows one project at a time, chosen by name (radio buttons and `:has`, no script).

### 12.11 Case-study detail template (`views/CaseStudyPage.astro`)
Told for someone who may want the same, in this order: **who and what they needed** (company tile and years, H1, their need
as the lead, links to the live product and "Ask my AI about this project"; then the product in a plate; then his part, the
company, the dates and the place as plain facts) → **what they got** (sentences, then 2–4 sourced figures) → **screens** →
**how it was delivered and checked** (the thread, when `delivery` facts exist; else how it was built), one **decision** in a
wire box, the outcome → **under the hood** → the lapis band "Need something like this?" with the matching service → the next
case. The Al Majed Oud page also carries the "change the data" demo (12.24).
**Under the hood** (`#technical`) holds the engineering version: problem, approach, architecture with figures, stack,
sources. Open on desktops with a short list of its sections; folded behind its heading on phones; always in the HTML. A link
to a section inside it opens it, so every older deep link still works.
**Screens:** grouped by product; from 48rem a 2 : 1 grid (the group's first desktop screen spans both columns when it has
three or more; phone and dialog captures sit in the narrow column). On phones a desktop screen shows a crop made for that
width, and "Enlarge" opens the whole one. Captions in `sm` muted. Every screen and figure enlarges in one modal dialog
(natural size with panning on phones; as large as the window allows, never beyond the capture's pixels, from 48rem), which
closes with Escape, ×, the backdrop and the phone's Back; focus returns to its opener.
**Figures:** a title bar, numbered callouts that start with a bold term and light the matching part of the drawing, a compact
vertical variant below 640 px with every label ≥ 11 px on a 375 px phone.
**Brief case studies** (implementation details not public) are short and say so: a "Brief" tag, no gallery or technical part,
a note on why, and the component view only when it has more than five parts.
**On paper** the page is the article: no controls, lapis turned to ink on white, folded parts and answers open, figures wide.

### 12.12 Experience trace (`.trace`)
A card with a header row (mono "ROLE" + year axis 2020–2026) and one row per role: logo tile (36 px) + role + company
in a 19rem label column; a lane where the span bar sits at `--s` (start %) with width `--w` (duration %), coloured by
company category; date range in mono next to the bar (before it when the bar ends near the edge) from 64rem up;
below 64rem the dates move into the company line ("Wakeb Data · Sep 2024 – Apr 2026") and roles/companies may wrap
to two lines, only between units: each organisation name and the date range are unbreakable ("Umm Al-Qura
University", "Jan 2020 – Jan 2021"). Bullets carry one bold receipt each where the content names one (`Fact.strong`). Bar styles: solid =
full-time, tinted fill + outline = part-time / freelance, outline only = study; the current role's bar fades into a
dashed "now" line. Rows are `<details>/<summary>` (works without JS); open rows show an attribute list (mono keys:
type, stack, focus, honour) and bullets. Enhancement: single-open accordion, ArrowUp/ArrowDown/Home/End between rows.
Phones: the axis hides, each row shows a full-width mini lane under the role. Arabic: time runs right-to-left.
Motion: the bars grow in from their start dates the first time the trace is on screen, and the current role's bar ends
in a "now" dot that pings while the trace is on screen (pause button at the end of the footer, after the keyboard hint).

### 12.13 Repo cards (`.repo`)
Icon tile + "mhatem5351 /" (mono) + repo name (Space Grotesk 600) + external arrow; description; chips. Category bar on
top. Three primary + two small; footnote about coursework repos; "All repositories" button.

### 12.14 Device frames (logic-controls.com)
Figure 1 of the logic-controls.com case study (no longer a home section): a browser frame with URL pill (the page's
language) and a dark phone bezel overlapping the bottom end corner (the other language). The desktop captures are
1440 × 828, cut above the client site's angled section divider so the frame never ends in a slanted wedge. Images
are decorative (`alt=""`, `aria-hidden` on the frame); the caption and the case study state the facts.

### 12.14b AI assistant section (`.assist`)
Copy column: mono rule "06 AI assistant", H2 "Ask about my work.", lede (`i18n.assistant.lead`), a four-step
**how-it-works flow** (`.assist-flow`: numbered saffron counters, chevron joints that mirror in RTL: your question → Worker
→ Gemini → answer), the `howItWorks` sentence, accent "Start a conversation" + ghost "How it's built" (repo link).
Preview column: `.chat-preview`, a static, faithful miniature of the widget (header with avatar, title, subtitle,
greeting, "Try asking" with the first four suggestions, composer, JD tip) that is itself a button opening the real
widget. It never shows a fabricated answer.

### 12.15 Skills matrix (`.matrix`)
A real `<table>`: skills as row headers grouped under category rows (`colgroup` headers coloured by category), columns
= Globant, Wakeb, ArabsStock, Tabaqat, Empoweromics, Freelance & earlier, Open source. Filled category dot = used there
(with hidden "yes" text), small neutral dot = not used; the filled dots pop in column by column the first time the
table is on screen. Mapping comes only from the sources (see `HANDOFF.md` for the
data). Horizontal scroll inside the card below 46rem (`position: relative` on the scroller so hidden text can't
overflow the page), with the skill column first. **Phones (< 40rem):** the same data as a list, one entry per skill
followed by small group-coloured chips of the places it was used (no seven-column table to swipe). Legend + "Also:"
line for tools without receipts. The full toolbox below sits behind a "Show all N tools" disclosure on phones (with
JS; without it everything shows).

### 12.16 Education and certifications (`.edu`)
Two cards: Degrees (logo tile, title, institution, mono years) and Certifications & honours (AWS ML Specialty
featured on a saffron-tint gradient panel; then Best Engineer of the Year, DataCamp tracks, AWS Academy, Tableau).

### 12.17 Contact (`.band`, `components/home/Contact.astro`)
The lapis band that closes every page: one title, one sentence on what happens next, the two actions (10.0), the email
address with a copy button. On the home page and `/start/` also Gmail, LinkedIn, GitHub and "Add to contacts" (the vCard),
and the form card: Name, Email, Company (optional), What's it about?, Message, honeypot, Turnstile slot (reserve **65 px**
height, `size="flexible"`, or `"compact"` when the slot is narrower than 300 px so a 320 px phone never scrolls sideways;
`theme="auto"`, `language` = page locale), an outlined "Send message" (the filled button is WhatsApp).
Validation on submit and on blur after the first submit: inline error under the field (`aria-invalid`,
`aria-describedby`), an error summary at the top, focus moves to it. **A failed send never loses the text**: the message stays
in its field and the error offers WhatsApp and email, both already carrying it. Success replaces the form with a
confirmation. Phones: hint and error show between label and input; errors are `sm`; the return key moves to the next field.
On touch screens Turnstile loads when the form is first used; its height is reserved up front.

### 12.18 Footer
Monogram, name and a one-line summary; columns Services / Guides / Site (work, about, CV, the brief, privacy, language,
theme) / Contact; base row "© Mohamed Hatem" and what the site is built with.

### 12.19 Chat widget ("Ask my AI")
Full spec and every state in `prototypes/chat-widget.html` (+ `-ar`), styles `prototypes/chat.css`, behaviour
`prototypes/chat.js`; copy verbatim from `content/i18n` `chat.*` (launcher "Ask AI", title "Hatem's AI assistant",
subtitle "From his CV, LinkedIn and GitHub", one line) and `content/chat/suggestions.json`. The nav button and hero
CTAs keep the first-person "Ask my AI" (it is his site); the widget speaks about him in the third person. Summary:
closed launcher bottom-end, safe-area aware: **his avatar** (section 9) in a 64 px circle (56 px on phones), named
"Ask Hatem's AI assistant", that waves, blinks and floats (section 7.2). A **comic greeting** pops out of it behind two
little balls, like a comic-strip thought trail: a paper bubble with a 2.5 px ink outline, organic corners, a 2.2° tilt
and a gold Ben-Day dot offset, the first line in lapis ("Hi, I'm Hatem! 👋"), then "Ask my AI assistant about my
work." (AR «أهلًا، أنا حاتم! 👋» / «اسأل مساعدي الذكي عن خبرتي.»), in the site's display / Arabic faces. It is the
launcher's description; its × ("Hide message") hides it for the session, Escape hides it, it stays while hovered or
focused, and it never shows once the chat has been opened. By day it is paper with lapis ink; by night a "night
comic": surface paper, ivory words, a gold outline and gold balls. Mirrored on `/ar/` (launcher bottom-start, the hand on the page side). The avatar arrives after load;
until then the launcher is hidden, so nothing changes shape on screen. The launcher never covers the page's own CTAs:
it steps aside (fades, then leaves the tab order and the accessibility tree) while it would overlap any
`[data-chat-avoid]` element, and the greeting bubble alone steps aside while it would cover one (the ask bar, the case-study "Ask my AI
about this project" buttons, the contact form's Send and copy buttons, the assistant section's CTA), and on phones it
appears only once the page's hold-back marker (`[data-chat-after]` or `[data-dock-after]`: the page's first actions, so it and the dock arrive as one bar)
has scrolled past, together with the action dock beside it, and never on a line of a text being read
(`[data-chat-read]`: the CV sheet, checked against its line boxes); never while the chat is open or the launcher has focus; the
header's "Ask my AI" button always opens the chat. Panel 400 × 640 (desktop) growing from the launcher; header with
the avatar (its face; the mouth talks while an answer streams in), title, one-line subtitle, new chat + close; the welcome message ends with the disclaimer ("AI answers can be
wrong…") and the privacy note (messages go to Google's Gemini API), which together describe the dialog; welcome with 8 suggestions (4 on phones), a
language switch chip and a job-description tip; long pasted job descriptions collapse with Show more; user bubbles (ink, end-aligned)
and unboxed assistant answers with markdown-lite; thinking indicator using the graph motif; streaming with an accent
block caret; copy answer; in-thread contact card (WhatsApp, Email, LinkedIn, CV); error, rate-limit, offline and
too-long states; mobile full-screen sheet with drag handle, sticky header, pinned composer and keyboard handling;
full RTL. Non-modal dialog on desktop, modal on mobile; Escape closes and returns focus; live region announces
completed answers. Loaded lazily on first intent (pointerenter / focus / click on any `[data-open-chat]`).

### 12.20 Testimonials (omitted)
Spec kept for later: a quiet two-column quote card (quote in `md` ink-2, attribution with name, role, company and
a link to the source, e.g. the LinkedIn recommendation). Only real, attributable, unedited quotes, with permission.
No section until at least two exist.

### 12.21 Forms and inputs
Inputs 46 px, radius 12, 1 px `line-input`, focus = accent border + 3 px `focus-halo`. Labels above (600), optional
marker in muted. Errors in `danger` with an icon, never colour alone.

### 12.22 404 and CV
`prototypes/404.html`: "This page doesn't exist" (content copy) beside the brand graph with one disconnected,
dashed coral node, the requested path in mono, and actions (Back to home, Selected work, Ask the assistant, other
language); one file serves both locales (Arabic when the path starts with `/ar/`). `prototypes/cv.html`: an A4 paper view with a toolbar (print /
download PDF, copy link, language) and print CSS that fits two pages (monogram header, contact row in mono, summary,
experience with mono date column, sidebar of education, skills, certifications with AWS featured, awards, languages
and open to); generated from the same content data as the site. Round 4: each role (and each degree) carries its
organisation's square tile (section 9 tiles, 4 mm, 22 % radius, hairline) in a narrow column at the start of its first
line, centred on that line; the role's text and bullets start after it and the bullet rings sit centred under it (the
grid mirrors it in Arabic; the tiles are plain images, never positioned). A role's named client is its own line under
the head ("Client: …", muted label, semibold name). A main role with a featured case study ends its meta line with
a small accent "Case study ↗" link to it (the vector arrow, mirrored in Arabic; no extra line). There is no projects
section. Open to is two short groups, one
item per line: the roles (semibold, team lead first), then the work arrangements. The CV marks one bold receipt per bullet and three in
the summary ("7 years in data and AI", "14-agent assistant", "6-agent bilingual Arabic/English chatbot"); body 9.1 pt
(Arabic 9.4), sidebar 8.3–8.8 pt, small print ≥ 7.8 pt; roles may continue on the next page after their head and first
two bullets; a sidebar heading never ends a page, and Education, Awards, Languages and Open to stay whole (the build
checks the PDFs' page text). Names never break inside ("Umm Al-Qura University", "Learning – Specialty").
**The CV on a phone:** the toolbar's PDF button opens the PDF in the browser's viewer on touch screens ("Open PDF"; "Save
the PDF" sits under the sheet), Share (Web Share: the PDF file where the browser shares files, else the link) replaces
Copy link where it exists, and "Add to contacts" serves the vCard (`/mohamed-hatem.vcf`, generated from the profile).
44 px toolbar targets on touch screens; tablets (640–1199) read the sheet scaled ×1.12 like phones and desktops.

### 12.23 Phones: action dock and touch
- **Action dock** (`.dock`, < 640): on the home page, `/about/` and `/cv/` the CV (filled) and WhatsApp, elsewhere WhatsApp
  (filled) and "Describe your project", in a pill at the bottom (44 px targets, safe-area
  aware, mirrored in RTL), beside the chat launcher, never over it (it ends 0.5rem before the launcher's corner, and the
  launcher's greeting steps aside from it). It appears once the hero's (or the case study's) own buttons have scrolled
  away, and steps away while the contact section or the footer is on screen, while the menu, the chat or a dialog is
  open, while a text field has focus, and whenever the launcher steps aside (scrolling down, over a CTA or a form):
  the dock and the launcher are one bar, never the dock alone beside an empty corner. Not on `/start/`, whose brief ends
  in the same two actions.
- **The CV on a phone:** its lines run to the screen's edge, so once the visitor scrolls down the chat launcher stays
  aside while it would sit on them (`[data-chat-read]`); it is there when the page opens, on a scroll up and at the end.
- **Touch targets:** 44 px on touch screens for every control outside running text (`.btn--sm`, nav and menu
  controls, footer rows in a two-column grid, breadcrumbs, case links, the CV toolbar, figure tools); pause buttons keep
  their 32 px look with a 44 px hit area.
- **Feedback:** decorative hover lifts and tints apply only where hover exists (`@media (hover: hover)`); touch screens
  get a pressed state (a token tint) within a frame on cards, rows, chips, menu links and icon buttons.
- **Reading:** no text under 12 px; content set small on desktop (role attributes, skill places, case links, field
  errors) is `sm` on phones. "What I build" is one swipeable row with the next card peeking; the
  tail of a long section sits behind a "Show …" button (`.disclose`: shorter work, older roles and study, the full bio,
  the smaller repositories and the coursework, the rest of the skills, the contact form); on service pages and guides the later sections fold
  behind their headings (open without JavaScript, on paper and when a link points inside);
  the experience trace shows each role's dates and duration instead of an unlabelled lane.
- **Safe areas:** gutters, the menu sheet, the footer, the dock and the enlarge dialog pad for
  `env(safe-area-inset-*)` (physical left/right, so RTL is right too).
- **Zoom:** at 200 % text or 175 % page zoom nothing scrolls sideways: long words, buttons and chips wrap, the metric strip
  and role attributes stack (container queries in `em`), the header wraps instead of pushing the menu button away.

---

### 12.24 Two tools that show instead of claim
Both run in the browser, ask no model, send nothing and store nothing; both say so.
- **Change the data, watch the answer** (`components/demo/GroundedDemo.astro`, rules in `lib/grounded-demo.ts`): a small
  made-up shop table with editable cells and a handful of questions. It answers from the rows and names them, corrects a
  misspelt Arabic name, asks which period is meant, and declines what the table can't answer. On the company-data service
  page and the Al Majed Oud case study.
- **What WhatsApp charges** (`components/demo/WhatsAppCalculator.astro`, `lib/whatsapp-cost.ts`): country and replies a
  month give Meta's monthly charge, from the same table the WhatsApp cost guide prints.

### 12.25 The brief (`/start/`, `views/StartPage.astro`)
Five taps and one question it must never get wrong become a message the visitor can edit, then send on WhatsApp, by email
or with the form on the same page. Real radio buttons strung on the wire. Links stay under 2,000 characters; a longer
message is cut at a word in the link and the page offers to copy the whole text. Text changed by hand is never overwritten:
a button offers to write it again. Nothing is stored; nothing is sent before the visitor presses send in their own app.
Without JavaScript: the questions as a checklist, then WhatsApp and email.

---

## 13. Pages and routes

| Route (and `/ar/…`) | Template | Notes |
|---|---|---|
| `/` | `views/HomePage.astro` | sections in section 1 |
| `/services/`, `/services/<slug>/` | `ServicesHub`, `ServicePage` | answer, fits / doesn't fit, what you get, body, proof, how it runs, cost factors, questions |
| `/guides/`, `/guides/<slug>/` | `GuidesHub`, `GuidePage` | dated, sourced; a list of sections beside the text on desktops |
| `/work/`, `/work/<slug>/` | `WorkIndexPage`, `CaseStudyPage` | 12.10, 12.11 |
| `/start/` | `StartPage` | 12.25; `?need=` answers the first question |
| `/about/` | `AboutPage` | the career in full, in the first person: every role by company with its projects, his client projects, then quick facts |
| `/cv/` | `CvPage` | printable, from content data |
| `/privacy/`, `404` | `PrivacyPage`, `NotFoundPage` | |
| chat (overlay, all pages) | `chat-widget/` | lazy island |

---

## 14. Accessibility (WCAG 2.2 AA)

- Contrast: all token pairs verified (section 3.3). UI boundaries ≥ 3:1 (inputs, focus ring, buttons against page).
- Focus: visible 2 px ring with 2 px offset on every interactive element, never removed; not obscured by the sticky
  nav or the chat launcher (scroll padding + the page reserves bottom space for the launcher on phones).
- Targets ≥ 24 × 24 (we use 36–56 px for controls; 44 px on touch screens, section 12.23).
- Keyboard: skip link; graph is one tab stop with arrow keys; trace rows are native `<summary>` with arrow-key
  movement; chat fully operable (Enter sends, Shift+Enter newline, Escape closes, focus returns); "/" opens the chat.
- Structure: one H1 per page; landmark regions (`header`, `nav` with labels, `main`, `footer`); sections labelled by
  their H2; tables with real headers; lists as lists.
- Motion: reduced-motion honoured everywhere (still drawings, no pause buttons); every loop longer than 5 s has a
  visible pause control and one choice pauses them all (2.2.2).
- Language: `lang` on `<html>` and on every other-language fragment (`lang="ar"` chip on EN pages, `lang="en"` terms
  where needed); `dir` on mixed runs.
- Images: portraits and logos decorative where adjacent text says the same; diagrams carry `<title>` + `<desc>` and a
  text explanation in the case study.
- Forms: labels, autocomplete tokens, inline errors linked by `aria-describedby`, no CAPTCHA puzzle (Turnstile managed).

## 15. Performance budget

- LCP ≤ 2.0 s on mobile 4G: LCP is the H1 text; only the display face is preloaded (22 KB EN / 35 KB AR); the agent graph
  is inline SVG, its module on idle; the film loads on play.
- CLS 0: fixed aspect ratios for the graph, images (`width`/`height`), Turnstile slot (65 px), metric fallbacks.
- JS ≤ 60 KB gzip excluding the chat widget: theme + nav (~1 KB inline), hero graph (≤ 15 KB budget), trace
  enhancement (< 1 KB), copy buttons and ask-bar (< 2 KB). The chat widget loads on first intent; the launcher's avatar
  (art + motion CSS + behaviour, ≈ 7 KB gzip, target ≤ 12 KB) after load, on idle.
- CSS: ≤ 40 KB gzip a page, split by template (about 23 KB on the home page, 33 KB on a case study); a part only one page
  uses never goes into the global stylesheet. Images: AVIF first, WebP fallback, `loading="lazy"` below the fold.
- Motion CPU: the living charts animate only transform and opacity, on the compositor. Measured in Chromium
  (`Performance.getMetrics`, 8 s idle with the chart on screen): 0.03–0.04 % main-thread time on the home charts and
  0.06–0.17 % on case-study figures, the same as a still page (0.03–0.05 %); offscreen, in hidden tabs and when paused,
  nothing runs. (The design's dash pulses, `stroke-dashoffset`, cost 3–10 % because every frame needed a style
  recalc; they stay only in the standalone SVG files.)

## 16. Voice (copy)

First person, plain, specific, about the client's problem before the technology. Verbs over adjectives ("I built", "I owned"). British spelling as in his GitHub README
(specialised, optimisation). No hype words ("cutting-edge", "passionate", "revolutionary"). Numbers as numerals.

## 17. Honesty rules (binding)

Only facts from `_inputs/` (CV, LinkedIn snapshot, GitHub README and repos). Title **AI Team Lead at Globant**;
experience **7 years**; client names only at the disclosed level ("AIP project"; ArabsStock is public; at Globant, the Saudi Tourism Authority (STA) project and its visitor assistant Noura, named with Mohamed's approval, never as multi-agent or "in production"); the Wakeb government
assistant's client is described only as "a Saudi government client". No invented metrics, team sizes, agent names, results or quotes; when a
design slot would need one, remove the slot. Never feature the Logic Controls founder. MTC is a monogram.

## 18. File index

| Path | What |
|---|---|
| `tokens.css` / `tokens.tailwind.css` / `tokens.json` | generated tokens (do not edit by hand) |
| `scripts/build-tokens.mjs` | token source of truth |
| `scripts/check-contrast.mjs` | WCAG checker for every token pair |
| `scripts/screenshots.mjs` | renders prototypes at 1440 / 768 / 390, light / dark |
| `scripts/sync-sprite.mjs` | inlines the icon sprite into prototypes |
| `scripts/compress-screens.mjs` | palette-compresses `screens/` PNGs (run after screenshots) |
| `prototypes/system.html` | live token, type, control-state, elevation and motion reference |
| `prototypes/` | annotated HTML prototypes (press "Notes" or add `?notes=1`) |
| `assets/hero-graph/` | hero graph source, build and dist |
| `assets/brand/` | monogram, lockups, favicons, manifest, OG templates and PNGs |
| `assets/photo/` | portrait crops and treatments |
| `assets/avatar/` | the chat launcher's illustrated avatar (layered SVG) |
| `assets/logos/` | tiles, mono marks, `logos.json` |
| `assets/diagrams/` | diagram CSS, SVGs (wide / compact / thumb), `diagrams.json` |
| `assets/icons/` | icon set + sprite |
| `assets/showcase/` | logic-controls.com screenshots |
| `assets/fonts/` | subset self-hosted fonts |
| `screens/` | rendered screenshots (pages, sections, assets) |
| `HANDOFF.md` | build instructions, component map, acceptance criteria |
