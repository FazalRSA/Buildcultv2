# Axiom Operations: site rebuild

**Date:** 2026-12-02 · **Feature slug:** `axiom-operations` · **Branch:** `claude/axiom-operations`

The owner supplied a build specification for Axiom Operations ("axiom."), a revenue operations,
digital transformation and fractional AI engineering agency. This document turns it into a plan
that several agents can build against at once. The owner's specification is the approved design.

## 1. Goal

Rebuild the existing Axiom site around the new positioning:

- a dark, high-contrast interface in the style of Vercel, Linear and Stripe;
- new navigation and sitemap;
- a new homepage, six service pages, a methodology page with a pre-vetting intake form, and a
  resources hub;
- copy that combines the new specification with the best of the existing site.

## 2. Voice and honesty rules (every writer and builder follows these)

1. **Plain words.** The owner earlier rejected the copy as "too jargony". Keep the specification's
   proper names (Phantom API, Sovereign Handover, HITL, RAG) but explain each in plain words the
   first time it appears on a page. Short sentences. Say what the thing does.
2. **South African English.** "modernise", "organisation", "programme", "centre".
3. **No invented facts.** No statistics, percentages, prices, client names, timelines or outcomes
   unless they are in the list below. Do not quote outside research.
4. **Facts the business has supplied (the only client facts allowed):**
   - Axiom built the AI department at Hollywoodbets, trained 100 heads of department to use AI in
     their own work, and put automations into production there.
   - **End-of-Day Reporting Engine:** Power Automate and SharePoint, replacing a 3-hour manual
     report.
   - **Asynchronous Competitor Analysis:** a web scraper, a language model and a custom Streamlit
     front end.
   - **Autonomous Supply Chain ("Phantom API"):** supplier PDFs arriving by WhatsApp and email are
     intercepted with n8n and OCR to automate purchasing for high-volume Cash & Carry retailers.
   - Axiom has written enterprise AI policies, automated the software delivery paperwork from Jira
     to Confluence, and deployed asynchronous internal tools.
   - The engagement runs in four phases: weeks 1–2, weeks 3–6, weeks 7–9, week 10 onward (section 6).
5. **A worked example is labelled as one.** Where a page needs a case study and no deployment
   fits, write a `worked-example`: how an engagement of that kind runs, naming no client and
   claiming no result.
6. **No banned phrasing:** no "unlock", "leverage", "seamless", "cutting-edge", "game-changing",
   "revolutionise", "in today's fast-paced world", "it's not X, it's Y", no rhetorical questions
   as headings, no exclamation marks, no emoji. Sentence case for headings (the supplied hero
   headline keeps its capitals).
7. **Forms tell the truth.** A form either delivers the request or says it did not. Never show a
   success message for a request that went nowhere.

## 3. Design system

| Token | Value | Tailwind name |
| --- | --- | --- |
| Base background | `#000000` | `black` (Tailwind's own; a `base` colour token would collide with the `text-base` font size) |
| Card background | `#0A0A0A` | `card` |
| Border | `#333333` | `line` |
| Primary text | `#EDEDED` | `fg` |
| Muted text | `#888888` | `muted` |
| Primary accent | `#00DFD8` | `cyan` (also `accent`, so older components recolour) |
| Secondary accent | `#7928CA` | `violet` |

- **Type:** headings in Inter at weight 900, upper case, tracking `-0.03em` (`.h-display`), as on the earlier site; the owner preferred it to Space Grotesk. Body in Inter (`font-sans`). Code and labels in JetBrains Mono (`font-mono`). Space Grotesk is kept for the wordmark only (`font-wordmark`).
- **Violet is never text.** `#7928CA` on black is about 2.9:1. Use it only in borders and gradients.
- **Muted text** `#888888` is for secondary lines only, at 14px or larger.
- **Logo:** the lowercase wordmark `axiom.` in Space Grotesk Bold, white, tracking `-0.06em`, with
  a cyan full stop. Component `Wordmark`, accessible name "Axiom Operations".
- **Classes in `src/index.css`** (use these, do not restate them inline):
  - `.btn-primary`: `#EDEDED` ground, black text, `rounded-md`; hover is cyan ground with a
    `0 0 20px rgba(0,223,216,0.4)` glow.
  - `.btn-secondary`: transparent, 1px `line` border, `fg` text, `rounded-md`; hover is `card`
    ground and a `muted` border.
  - `.glow-card` wrapping `.glow-card-inner`: the outer is `rounded-xl`, `line` ground, 1px
    padding; hover turns it into a cyan-to-violet diagonal gradient. The inner is `card` ground,
    `rounded-xl`, `p-6`.
  - `.glass`: translucent black with a backdrop blur and a 1px `line` border, for the header and
    for labels over diagrams.
  - `.eyebrow`: mono, 12px, uppercase, wide tracking, cyan.
  - `.h-display`: Space Grotesk Bold, tracking `-0.05em`, tight leading.
- **Motion (Emil Kowalski's rules):** transitions name their properties (never `all`), run 150 to
  200ms on `cubic-bezier(0.23, 1, 0.32, 1)`; pressable things scale to `0.97` on `:active`; hover
  effects sit inside `@media (hover: hover) and (pointer: fine)`; nothing animates from
  `scale(0)`; everything respects `prefers-reduced-motion`.
- **Layout:** content column `max-w-6xl`, sections `py-20 sm:py-28`, 1px `line` dividers. No stock
  photos. Visuals are the 3D company diagram, the isometric shapes and CSS pipeline diagrams.
- **Accessibility:** one `h1` per page, visible focus (2px cyan outline, 2px offset), labelled
  fields, tap targets at least 44px, text contrast 4.5:1 or better.

## 4. Sitemap

| Route | Page | Owner |
| --- | --- | --- |
| `/` | Home | P1 |
| `/services` | Services index | P2 |
| `/services/<slug>` | One page per service (six) | P2 |
| `/methodology` | Four-phase timeline, then the intake form at `#intake` | P2 |
| `/audit` | "Book a stack audit": the intake form on its own | P2 |
| `/resources` | Architecture library and the three documents at `#blueprints` | P3 |
| `/deployments` | The three deployments and the Hollywoodbets work | P3 |
| `/about` | About | P3 |
| `/contact` | Contact | P3 |
| `/client-login` | Client login | P3 |
| `/calculators`, `/guarantee`, `/pricing` | Kept from the old site, restyled | P3 |

Redirects: `/automations-and-ai` → `/services/revops-gtm-automation`, `/training` →
`/services/ai-tech-training`, `/talent-sourcing` → `/services/ai-recruiting-change-management`,
`/systems` → `/services/ai-product-development`, `/case-studies` → `/deployments`. Unknown paths
show the homepage, as today.

**Header:** `axiom.` · Services (dropdown: the six services, then "All services") · Methodology ·
About · Resources (dropdown: Architecture library `/resources`, Blueprints `/resources#blueprints`,
Deployments `/deployments`, Calculators `/calculators`) · **Book an Audit** (primary, `/audit`) ·
**Client Login** (secondary, `/client-login`).

**Footer:** the wordmark, the six services, Methodology, About, Resources, Deployments,
Calculators, Guarantee, Pricing, Contact.

## 5. The six services

| # | Slug | Name | Short label | Icon | Case study |
| --- | --- | --- | --- | --- | --- |
| 1 | `embedded-ai-governance` | Embedded AI & Governance | AI & Governance | ShieldCheck | Deployment: the Hollywoodbets AI department |
| 2 | `revops-gtm-automation` | RevOps & GTM Automation | RevOps & GTM | Workflow | Deployments: Phantom API, and the End-of-Day Reporting Engine |
| 3 | `ui-ux-friction-overhaul` | UI/UX & Friction Overhaul | UI/UX Overhaul | MousePointerClick | Worked example |
| 4 | `ai-product-development` | AI Product Development | AI Product | Boxes | Deployment: Asynchronous Competitor Analysis |
| 5 | `ai-recruiting-change-management` | AI Recruiting & Change Management | Recruiting & Change | Users | Worked example (draw on the old "how most enterprises hire for AI" story) |
| 6 | `ai-tech-training` | AI & Tech Training | Training | GraduationCap | Deployment: 100 heads of department trained at Hollywoodbets |

What each covers (from the owner's specification):

1. **Embedded AI & Governance.** A fractional AI department. Corporate AI policies, localised RAG
   pipelines (answers drawn from the company's own documents, kept on its own systems),
   human-in-the-loop security, sovereign handover (the client owns and runs everything at the end).
2. **RevOps & GTM Automation.** Decoupled API architecture (n8n, Make, Power Automate), automated
   reporting, software delivery automation (Jira to Confluence), the Cash & Carry "Phantom API"
   supply chain automation.
3. **UI/UX & Friction Overhaul.** Telemetry drop-off mapping (Hotjar, LogRocket), legacy interface
   modernisation, onboarding built to convert.
4. **AI Product Development.** AI features built into a SaaS product, not a generic chat wrapper.
   RAG orchestration, vector databases, token cost control, custom Streamlit and React interfaces.
5. **AI Recruiting & Change Management.** Departmental workshops that drive adoption, technical
   interview rubrics, sourcing and vetting permanent Heads of AI and Automation Engineers.
6. **AI & Tech Training (Enterprise & Academic).** Custom training built on the client's own
   stack. SETA-accredited courses are generic and slow to update; say that without sneering. Two
   tracks: corporate SOP upskilling, and university curriculum integration.

Each service page runs: hero hook → "old way against Axiom" table → three-column deliverables
grid → case study → questions → audit call to action.

## 6. Methodology

1. **Weeks 1–2:** Discovery, data governance policy and the AI opportunity matrix.
2. **Weeks 3–6:** Pipeline prototyping (n8n), interface modernisation and HITL SOP engineering.
3. **Weeks 7–9:** Departmental change management and upskilling sprints.
4. **Week 10 onward:** Technical recruitment and the 30-day sovereign handover.

**Intake form (the ideal-client filter).** Three questions, then the booking step:

- Company stage (select). Mid-market, enterprise, and public sector or academic qualify. Early
  stage and small business do not.
- Primary bottleneck (select). Six options, each mapped to a service.
- A required checkbox confirming a C-suite or executive sponsor.
- Plus name, company and work email.

Outcome: a company that does not qualify is told so plainly and pointed to `/resources`. A
qualifying company sees the service that matches its bottleneck and the booking step. The booking
step shows the calendar link when `BOOKING_URL` is set; otherwise it sends the request through
`submitLead` and reports honestly what happened.

## 7. Resources hub

- A filterable grid, not a blog. Filters: industry (Financial Services, Family Offices, Cash &
  Carry and Retail, Logistics, Call Centres, Law Firms, Government, Education, Venture Studios,
  Real Estate) and technology (RAG, n8n, UI/UX).
- Each entry is a `deployment` (Axiom built it) or a `reference` architecture (a pattern Axiom
  would build; it claims no client). Every industry and every technology has at least one entry.
- Three documents to request by email: The Enterprise AI Policy Blueprint, The GTM Automation
  Playbook, The Corporate AI Skills Matrix. The button says "Request", not "Download": the
  documents are sent by email, there is no file on the site.

## 8. Configuration (`src/config.ts`)

| Name | Source | Empty means |
| --- | --- | --- |
| `CONTACT_EMAIL` | `VITE_CONTACT_EMAIL` | The contact page says the address is being set up |
| `FORM_ENDPOINT` | `VITE_FORM_ENDPOINT` | Forms fall back to an email draft, or say they are not connected |
| `BOOKING_URL` | `VITE_BOOKING_URL` | The intake form sends a request instead of showing a calendar |
| `CLIENT_PORTAL_URL` | `VITE_CLIENT_PORTAL_URL` | `/client-login` says there is no public sign-in yet |

`submitLead(payload)` in `src/lib/submitLead.ts` returns `{ status: 'sent' | 'draft' | 'failed' | 'not-connected' }`:
POST as JSON to `FORM_ENDPOINT` when set; otherwise open a `mailto:` draft to `CONTACT_EMAIL`
when set; otherwise `not-connected`. `leadDelivery()` returns `'endpoint' | 'email' | 'none'` so a
form can show, before anyone types, that it is not connected.

## 9. Who builds what

**Phase 1, in parallel**

- **F (foundation):** `src/index.css`, `index.html`, `src/config.ts`, `src/content/site.ts`,
  `src/lib/usePageMeta.ts`, `src/lib/submitLead.ts`, `src/components/ui/*` (`Wordmark`,
  `ButtonLink`, `GlowCard`, `SectionHeader`, `LeadForm`, `PipelineDiagram`), `Navigation.tsx`,
  `Footer.tsx`, `axiom/PageShell.tsx`, and tests for them.
- **C1, C2 (services copy):** three files each under `src/content/pillars/`.
- **C3 (pages copy):** `src/content/home.ts`, `deployments.ts`, `methodology.ts`, `about.ts`.
- **C4 (resources copy):** `src/content/resources.ts`.
- **H1:** `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`.

**Phase 2, in parallel** (routes and page stubs are already in place)

- **P1:** the homepage and its visuals.
- **P2:** services index, service page, methodology, audit, intake form.
- **P3:** resources, deployments, about, contact, client login, calculators, guarantee, pricing.

**Phase 3:** integration, a copy judge, a code review, fixes, the README, screenshots.

The type contracts are in `src/content/types.ts`. Nobody edits a file another agent owns.
