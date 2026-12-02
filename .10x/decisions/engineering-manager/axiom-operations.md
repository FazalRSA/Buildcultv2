# Engineering manager: axiom-operations

Planning is done by the lead; building is done by faster agents, each owning its own files (spec section 9).

1. Phase 1 in parallel: foundation (F), services copy (C1, C2), page copy (C3), resources copy (C4), static files (H1).
2. Lead: routes, redirects and page stubs in `src/App.tsx`.
3. Phase 2 in parallel: homepage (P1), services and methodology (P2), resources and the remaining pages (P3).
4. Phase 3: integration, copy judge, code review, fixes, README, screenshots at 390px and 1440px.

Risks: two agents touching one file (prevented by ownership), copy that invents facts (the judge checks every claim against spec section 2), six diagram labels colliding on a phone (P1 checks at 390px).
