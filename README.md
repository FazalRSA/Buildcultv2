# Axiom™

The Axiom™ website: autonomous operations for contact centre, admin and onboarding work, with a calculator that shows the cost of people and agents side by side.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, React Router and Motion.

## Getting started

Requirements: Node.js 18 or later and npm.

```bash
npm install
npm run dev       # dev server on http://localhost:3000
npm run lint      # type-check (tsc --noEmit)
npm test          # unit and component tests (Vitest)
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

No environment variables are required. The `.env.example` file is left over from the original AI Studio export and is not read by the site code.

## Project layout

- `src/App.tsx`: routes. Unknown paths fall back to the homepage.
- `src/components/`: page sections and shared UI. `Home.tsx` composes the homepage.
- `src/components/AxiomSavings.tsx`: the "Show the sums" section, with the calculator and the guarantee terms.
- `src/components/AxiomRoiCalculator.tsx`: the interactive calculator. It uses the model in `src/lib/axiomRoi.ts`.
- `src/lib/axiomRoi.ts`: the savings model. It is a pure function with tests in `src/lib/axiomRoi.test.ts`.
- `src/constants.ts`: service data.
- `src/index.css`: global styles and Tailwind setup.
- `src/test/setup.ts`: test environment setup.

## How the savings model works

For a team of seats, the model compares the current monthly cost with the cost after agents take a share of contacts:

- People still cost `(1 − deflection rate)` of the current spend.
- Agent cost is the deflected contacts multiplied by handling minutes, the per-minute agent cost in USD, and the exchange rate.
- Net saving is the current cost minus the remaining people cost minus the agent cost.

Every figure is an input the visitor can change. The results are projections. The one-third threshold is a measurement against an agreed baseline, not a promise on the page.

## Deployment

The site is deployed as a Render static site from the `main` branch. Render redeploys on each push to `main`.

Render static sites need a rewrite so that deep links load the app. In the Render dashboard, add a rewrite from `/*` to `/index.html`, or create it through Render's API. Without it, links such as `/services` return 404.

Render settings:

- Build command: `npm install && npm run build`
- Publish directory: `dist`

## Deployment

Hosted on Cloudflare Workers as static assets, the same way the Build Cult site is. `wrangler.jsonc` serves `./dist` as a single-page app, so deep links such as `/training` work on a direct visit.

Connect this repository in the Cloudflare dashboard through Workers Builds with these settings:

| Setting | Value |
| --- | --- |
| Worker name | `axiom` (must match `name` in `wrangler.jsonc`) |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command (every other branch) | `npx wrangler preview` |

After that, a push to `main` deploys. No environment variables are needed.
