# ADR-001: Copy as typed data, one service template, and forms that report what happened

**Status:** Accepted
**Date:** 2026-12-02
**Feature:** axiom-operations
**Author:** 10x-Team (Architect + Staff Engineer)

## Context
The rebuild adds six service pages with the same five-part structure, a homepage, a methodology
page with a qualifying form, and a resources hub with a filterable grid and three email-capture
forms. The site is a client-rendered React app on a Render static site: there is no server, no
form backend, no calendar and no client portal yet. The owner edits copy often and wants the site
"up" so edits can be made as and when.

## Decision
1. All copy lives in `src/content/` as data in the shapes in `src/content/types.ts`. Components
   lay it out and hold no sentences of their own beyond labels.
2. One `ServicePage` component renders all six services from a `Pillar` object.
3. Every form goes through `submitLead`, which has three delivery modes chosen by build-time
   configuration (endpoint, email draft, not connected) and returns what actually happened. No
   component shows success unless `submitLead` returned `sent`.
4. The calendar link, the client portal link and the contact address are configuration. While one
   is empty, the page that depends on it says so instead of linking nowhere.
5. The intake form qualifies in the browser. It is a filter for the visitor's benefit, not a
   security control.

## Alternatives Considered
| Alternative | Pros | Cons | Why Not |
|-------------|------|------|---------|
| Hand-written component per service page | Full freedom per page | Six copies of one layout; copy edits touch components | The owner's specification gives all six the same structure |
| A headless CMS | Non-developers can edit | A new service, an account, a build hook | Nothing to justify it yet; data files are edited in one place already |
| Forms that always show "Thanks" | Looks finished | Loses real enquiries silently | A lost lead is the costliest bug this site can have |
| Embed a calendar widget now | One step fewer for the visitor | No calendar account exists; would embed a third-party script | Add the link through `BOOKING_URL` when the account exists |

## Consequences

### Positive
- A copy change is a one-file change, reviewable as text.
- Adding a seventh service is a data file and one route.
- The site can go live before the form backend, calendar and portal exist, without lying.

### Negative
- Until `VITE_FORM_ENDPOINT` or `VITE_CONTACT_EMAIL` is set, the forms collect nothing.
- Client-side qualifying can be bypassed by anyone who reads the code.

### Risks
- The app is client-rendered, so crawlers that do not run JavaScript see only `index.html`.
  Mitigation for later: prerender the routes at build time, as the Build Cult site does.

## Dependencies
- Build-time variables on Render: `VITE_FORM_ENDPOINT`, `VITE_CONTACT_EMAIL`, `VITE_BOOKING_URL`,
  `VITE_CLIENT_PORTAL_URL`.
