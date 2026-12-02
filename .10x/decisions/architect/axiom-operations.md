# Architect: axiom-operations

See the spec (`.10x/specs/2026-12-02-axiom-operations-design.md`) and ADR-001.

- **Boundaries:** `src/content/*` (words, typed by `types.ts`) → `src/pages/*` (one file per route) → `src/components/ui/*` (buttons, cards, forms, diagrams) → `src/lib/*` (`submitLead`, `usePageMeta`, the savings model).
- **Routing:** `src/App.tsx` owns every route and the redirects from the old addresses.
- **3D:** `CompanyGraph` stays lazy and falls back to a plain list of links without WebGL.
- **Failure modes:** form endpoint down → `failed`, the visitor is told and keeps what they typed; no delivery configured → the form says so before anyone types; WebGL missing or lost → the diagram is a list.
- **Left alone:** older components nothing imports (`About.tsx`, `Podcast.tsx` and others). They still compile. Removing them is a separate change.
