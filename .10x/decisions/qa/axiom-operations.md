# QA: axiom-operations

**Strategy**
- Unit: `submitLead` (every outcome), `usePageMeta`, the savings model.
- Content: `src/content/content.test.ts` (six services in order, field lengths, phases, intake options, library coverage of every industry and technology, banned wording, sitemap).
- Component and page: every route renders one `h1`; the service template for every service; tabs by mouse and keyboard; the header menus; the intake form's outcomes; library filters (single, combined, empty, from the URL, unknown value); forms never claiming success.
- Browser (Chromium, production build): every route at 1440px and 390px for sideways overflow, console errors, heading order, tap-target size, titles and canonicals; screenshots read by eye.

**Gates:** `npm run lint`, `npm test`, `npm run build` all pass before anything is pushed.

**Found and fixed during verification**
- 16px text rendered black (colour token named `base`).
- The phone menu opened with zero height (a fixed panel inside an element with `backdrop-filter`). Found by the code review, not by the tests: jsdom does not lay out.
- A data-dependent filter test broke when two industry tags were removed; it now picks its pair from the data.
- Tab titles repeated the site name; the library grid's cards skipped a heading level; a form on the contact page pointed to the contact page.

**Not covered:** Safari, Firefox and real phones. No automated accessibility scan beyond the checks above.
