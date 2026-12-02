<div align="center">

# axiom.

The website for Axiom Operations: revenue operations, digital transformation and fractional AI engineering.

![React 19](https://img.shields.io/badge/React-19-0A0A0A?style=for-the-badge&logo=react&logoColor=00DFD8&labelColor=000000)
![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-0A0A0A?style=for-the-badge&logo=typescript&logoColor=00DFD8&labelColor=000000)
![Vite 6](https://img.shields.io/badge/Vite-6-0A0A0A?style=for-the-badge&logo=vite&logoColor=00DFD8&labelColor=000000)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0A0A0A?style=for-the-badge&logo=tailwindcss&logoColor=00DFD8&labelColor=000000)
![Three.js 0.187](https://img.shields.io/badge/Three.js-0.187-0A0A0A?style=for-the-badge&logo=threedotjs&logoColor=00DFD8&labelColor=000000)
![Vitest 3](https://img.shields.io/badge/Vitest-3-0A0A0A?style=for-the-badge&logo=vitest&logoColor=00DFD8&labelColor=000000)

[What is on the site](#what-is-on-the-site) · [Quick start](#quick-start) · [Editing the words](#editing-the-words) · [Configuration](#configuration) · [How forms behave](#how-forms-behave) · [Design system](#design-system) · [Project layout](#project-layout) · [Deployment](#deployment) · [Known gaps](#known-gaps)

</div>

## What is on the site

The site is a single-page app. Each address below is a route in `src/App.tsx`. An address the site does not know shows the homepage.

| Address | What the page is for |
| --- | --- |
| `/` | The homepage: what Axiom does, the six services, recent work and the way in. |
| `/services` | All six services side by side. |
| `/services/<slug>` | One page per service. The six are listed below. |
| `/methodology` | The four-phase timeline, then the intake form at `#intake`. |
| `/audit` | "Book a stack audit": the intake form on its own. |
| `/resources` | The architecture library, and the three blueprints at `#blueprints`. |
| `/deployments` | Three systems Axiom has built, and the AI department it built at Hollywoodbets. |
| `/about` | Who Axiom is and how it works. |
| `/contact` | How to get in touch. |
| `/client-login` | Client sign-in. Shows a notice until a portal address is set. |
| `/calculators` | Calculators that work out what a manual process costs. |
| `/guarantee` | The guarantee steps and terms. The terms are a draft. |
| `/pricing` | Engagement types, with a note that pricing is set after scoping. |

The six service pages:

| Slug | Service |
| --- | --- |
| `embedded-ai-governance` | Embedded AI & Governance |
| `revops-gtm-automation` | RevOps & GTM Automation |
| `ui-ux-friction-overhaul` | UI/UX & Friction Overhaul |
| `ai-product-development` | AI Product Development |
| `ai-recruiting-change-management` | AI Recruiting & Change Management |
| `ai-tech-training` | AI & Tech Training |

Five old addresses redirect to their new homes (defined in `REDIRECTS` in `src/App.tsx`):

| Old address | Now goes to |
| --- | --- |
| `/automations-and-ai` | `/services/revops-gtm-automation` |
| `/training` | `/services/ai-tech-training` |
| `/talent-sourcing` | `/services/ai-recruiting-change-management` |
| `/systems` | `/services/ai-product-development` |
| `/case-studies` | `/deployments` |

## Quick start

You need Node.js 20 or later, and npm.

Install the packages. Run this once, and again after the dependencies change:

```bash
npm install
```

Start the dev server. It runs on http://localhost:3000:

```bash
npm run dev
```

Type-check the project. This runs `tsc --noEmit`:

```bash
npm run lint
```

Run the unit and component tests:

```bash
npm test
```

Build the production site into `dist/`:

```bash
npm run build
```

## Editing the words

Copy is data. Every sentence on the site lives in `src/content/` as plain data, and components only lay it out. To change a sentence, edit the file in the table below rather than a component.

| To change… | Edit… |
| --- | --- |
| A service page | `src/content/pillars/<slug>.ts` (one file per service) |
| The homepage | `src/content/home.ts` |
| The methodology phases or the intake form questions | `src/content/methodology.ts` |
| The architecture library or the three blueprints | `src/content/resources.ts` |
| The deployments | `src/content/deployments.ts` |
| The about page | `src/content/about.ts` |
| Page titles and small labels | `src/content/pages.ts` |
| Navigation, footer or form messages | `src/content/site.ts` |
| Calculators, the guarantee or pricing | `src/content/axiom.ts` |

### Rules for copy

- Use plain words. Say what a thing does, in short sentences.
- Do not invent figures, client names, prices or results. Use only facts the business has supplied.
- A worked example is labelled as one. It shows how an engagement runs and claims no result.
- `src/content/content.test.ts` checks lengths and banned wording on every `npm test`.

## Configuration

Five build-time variables are read in `src/config.ts`. For local work, put them in a `.env` file at the project root.

| Variable | What it does | What the site shows while it is empty |
| --- | --- | --- |
| `VITE_FORM_ENDPOINT` | The URL that forms POST their requests to, as JSON. | Forms open an email draft if `VITE_CONTACT_EMAIL` is set. Otherwise they say they are not connected. |
| `VITE_CONTACT_EMAIL` | The address on the contact page and in email drafts. | The contact page says the address is being set up. |
| `VITE_BOOKING_URL` | The calendar link on the booking step. | The intake form sends a request instead of showing a calendar. |
| `VITE_CLIENT_PORTAL_URL` | The client portal sign-in address. | `/client-login` says there is no public sign-in yet. |
| `VITE_SITE_URL` | The public address of the site, used for canonical links. | Falls back to `https://axiom-site-heca.onrender.com`. |

**Never put anything private in these variables.** They are baked into the public JavaScript bundle at build time, so anyone can read them in the browser. No passwords, keys or tokens.

On Render, set them as environment variables on the static site. They take effect on the next build, so trigger a deploy after you change one.

## How forms behave

- With `VITE_FORM_ENDPOINT` set, the request is POSTed as JSON to that address.
- With only `VITE_CONTACT_EMAIL` set, the visitor's mail app opens a draft. Nothing is sent until they send it.
- With neither set, the form says it is not connected.
- Success is shown only when the request was really delivered. If it fails, the form keeps what the visitor typed and says so.

The intake form on `/audit` and `/methodology` asks for the company stage, the primary bottleneck and an executive sponsor before the booking step. That filter runs in the browser, for the visitor's benefit. It is not a security control. Anyone can read the code and skip it.

## Design system

Colour tokens, defined in `src/index.css`:

| Token | Hex | Tailwind name | Used for |
| --- | --- | --- | --- |
| Base | `#000000` | `black` | The page background. |
| Card | `#0A0A0A` | `card` | Cards, and the inside of a glow card. |
| Line | `#333333` | `line` | Borders and dividers. |
| Foreground | `#EDEDED` | `fg` | Primary text, and the primary button. |
| Muted | `#888888` | `muted` | Secondary text, at 14px or larger. |
| Cyan | `#00DFD8` | `cyan` (also `accent`) | The main accent: eyebrows, focus rings, hover states. |
| Violet | `#7928CA` | `violet` | The secondary accent. Borders and gradients only. |

Type:

- Headings use Inter at weight 900 in upper case (`.h-display`). The wordmark alone uses Space Grotesk (`font-wordmark`).
- Body text uses Inter (`font-sans`).
- Code and small labels use JetBrains Mono (`font-mono`).

The named classes in `src/index.css` cover the common parts. Use them rather than restating their styles inline:

| Class | Use for |
| --- | --- |
| `.btn-primary` | The main call to action: light ground, black text. |
| `.btn-secondary` | A quieter action: transparent, with a thin border. |
| `.glow-card` | A card whose border turns into a cyan-to-violet gradient on hover. Put the content inside `.glow-card-inner`. |
| `.glass` | Translucent header bars and labels over diagrams. |
| `.eyebrow` | A small uppercase mono label above a heading. |
| `.h-display` | Display headings: Inter at weight 900, upper case, tight tracking. |

Three rules:

- Violet is never text. It is too dim to read on black, so use it in borders and gradients only.
- Motion takes 150 to 200 ms, names the properties it animates, and respects `prefers-reduced-motion`.
- Each page has one `h1`.

## Project layout

```text
src/
├── App.tsx          routes and redirects
├── config.ts        the five build-time variables
├── content/         all the words, as data (see Editing the words)
├── pages/           one file per route; home/ holds the homepage sections
├── components/
│   ├── ui/          shared building blocks: buttons, cards, forms, headers
│   ├── axiom/       the page shell, the calculators and the 3D company graph
│   └── ...          older page sections (see Known gaps)
├── lib/             lead submission, page metadata and the savings model
└── index.css        global styles, colour tokens and the named classes
```

Design and decision records live in `.10x/`:

- `.10x/specs/` holds the design spec.
- `.10x/adrs/` holds the decision record. ADR 001 covers copy as data and forms that report what happened.
- `.10x/reviews/` holds the copy judge's report.

## Deployment

The site is a static site on Render, built from the `main` branch. Every push to `main` builds and deploys it.

| Setting | Value |
| --- | --- |
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |
| Rewrite rule | Source `/*`, destination `/index.html`, action Rewrite |

The rewrite rule makes deep links work. Without it, an address such as `/services` returns 404.

## Known gaps

- The forms collect nothing until `VITE_FORM_ENDPOINT` or `VITE_CONTACT_EMAIL` is set.
- There is no calendar link or client portal until `VITE_BOOKING_URL` and `VITE_CLIENT_PORTAL_URL` are set.
- The guarantee terms are a draft, awaiting legal review. The page says so.
- The app renders in the browser. Crawlers that do not run JavaScript see only `index.html`.
- Several older components in `src/components/` are no longer used by any route, for example `AxiomSavings.tsx`, `DigitalTransformation.tsx` and `WorkflowSimulator.tsx`. They can be removed in a separate change.
- Tested in Chromium only.
