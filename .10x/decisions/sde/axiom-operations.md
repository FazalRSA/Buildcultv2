# SDE: axiom-operations — what was built

**Built**
- Design system in `src/index.css` (tokens, buttons, glow card, glass, eyebrow, display type) and `src/components/ui/` (Wordmark, ButtonLink, Button, GlowCard, Section, SectionHeader, PipelineDiagram, LeadForm, PillarIcon, Faq, CtaBand).
- Header with two dropdowns and a phone menu; footer; page frame (`PageShell`).
- Pages in `src/pages/`: home (eleven sections under `src/pages/home/`), services index, one service template for six services, methodology, audit, resources, deployments, about, contact, client login, calculators, guarantee, pricing.
- `IntakeForm` (the ideal-client filter), `ContrastTable`, `LibraryGrid` (filters mirrored in the URL).
- `submitLead` with three delivery modes; `usePageMeta` for titles, descriptions and canonicals; `ScrollManager`.
- The 3D diagram redrawn with six nodes in the new palette; isometric shapes recoloured.
- Copy as data in `src/content/` with `content.test.ts` guarding lengths, counts and banned wording.

**Deviations from the plan**
- The colour token `base` was dropped: Tailwind's `text-base` is a font size, so `--color-base` turned 16px text black. The ground is Tailwind's own `black`.
- A deployment may carry no industry tag (and one carries no technology tag): the business has not confirmed those industries, and Power Automate is none of the three technology filters.
- The third page-building agent was cut off by a restart; its work was relaunched as two agents.
- Some of the copy judge's replacements were overridden where the line was the owner's own wording (the "from the ground up" phrase, the hiring argument, the "use AI or fall behind" view, the hero sub-headline, the blueprint headline). The judge's report is kept in `.10x/reviews/`.

**Debt created or left**
- No React type package in the project, so a `key` prop on custom components needs `createElement` or an intrinsic wrapper. Adding the types is a separate change: it will surface errors in the old components.
- About twenty older components in `src/components/` are imported by no route. Removing them is a separate change.
- The app renders in the browser only. Prerendering the routes at build time would let crawlers that do not run JavaScript read the pages.
- The three.js chunk is about 530 kB (132 kB gzipped). It loads only for the hero diagram and only where WebGL exists.
