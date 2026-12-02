# Code review (2026-12-02)

Review of the listed files. Nothing was edited. Two checks ran against the working tree, which another session is editing as I read (`LibraryGrid`, `LeadForm`, `usePageMeta`, `resources.ts`, `home.ts`, `deployments.ts` show as modified):
- `npx tsc --noEmit` currently FAILS, not on branch code. `src/content/resources.ts:310-311` has `libraryHeading` declared twice, from that uncommitted edit.
- `npx vitest run` passes (168 tests).

The `h2` just added to `LibraryGrid` fixes the h1-to-h3 skip on `/resources`, so I do not list that.

## Findings

**1. High. `src/components/Navigation.tsx:145,202-205`. The mobile menu opens at zero height, so below 1024px nobody can navigate.**
- The header has `.glass`, which sets `backdrop-filter`. That makes the header the containing block for fixed-position children.
- The panel is `fixed top-16 bottom-0` inside a `h-16` header, so it is `64px - 64px = 0` tall and clips everything.
- I reproduced this in headless Chrome with the same structure: `height: 0, top: 64`.
- Meanwhile `aria-expanded` is true and `body` scroll is locked.
- Fix: render the panel outside the `<header>`:
```tsx
return (<>
  <header …>…</header>
  {mobileOpen && <div id={mobileId} className="fixed inset-x-0 bottom-0 top-16 z-40 …">…</div>}
</>);
```

**2. Medium. `src/lib/submitLead.ts` (the `fetch`, about line 56). No timeout or abort.**
- A hung endpoint leaves `LeadForm` and `IntakeForm` stuck on "Sending…" with the button disabled until reload.
- Fix:
```ts
const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 15000);
try { const response = await fetch(env.endpoint, { …, signal: ctl.signal }); … } finally { clearTimeout(t); }
```
(The existing `catch` then returns `failed`.)

**3. Medium. `src/components/IntakeForm.tsx:132-150`. The form asks for name, company and email and then discards them.**
- When `BOOKING_URL` is set but there is no endpoint or email (`delivery === 'none'`), `notConnected` is false, so the details form shows.
- On submit, no `submitLead` call is made, the calendar opens, and `send` becomes `'idle'`.
- The visitor is never told their details went nowhere.
- Fix: when `bookable && delivery === 'none'`, skip the details form and show only the calendar link, or show a status line saying the details were not saved.

**4. Medium. `src/components/IntakeForm.tsx:146-149`. The calendar opens even when the save failed.**
- With `BOOKING_URL` set and `status === 'failed'`, `window.open` still runs and the failure message is left in the tab the visitor just left.
- `window.open` after an `await` is also blocked by Safari and iOS popup blockers. `booked` is set regardless, so the fallback link does show.
- Fix: `if (bookingUrl && status !== 'failed') { … }`, and always render the calendar link after a submit. For a failure, say so beside the link.

**5. Medium. `src/components/ScrollManager.tsx:16`. A malformed hash crashes the whole app.**
- `decodeURIComponent` throws a `URIError` inside the effect for a hash such as `/about#%E0%A4%A`. There is no error boundary, so the root unmounts to a black page.
- Fix:
```ts
let id = hash.slice(1); try { id = decodeURIComponent(id); } catch { /* use raw */ }
```

**6. Medium. `src/components/ScrollManager.tsx:11-21`. A same-page hash link does nothing a second time.**
- `useEffect` depends on `[pathname, hash]`. Clicking "Blueprints" in the Resources menu while already on `/resources#blueprints` (after scrolling away) changes only `location.key`.
- Fix: destructure `key` from `useLocation()` and add it to the deps.

**7. Medium. `src/components/ScrollManager.tsx:13`. Every route change smooth-scrolls to the top.**
- `index.css` sets `html { scroll-behavior: smooth }`.
- A new page therefore visibly scrolls up from the old position, and "Back" also lands at the top.
- Fix: `window.scrollTo({ top: 0, left: 0, behavior: 'instant' })`. For back and forward, use `useNavigationType()` and skip the scroll on `POP`.

**8. Medium. `src/components/axiom/CompanyGraphScene.ts:250-260` and `CompanyGraph.tsx:51`. After WebGL context loss the animation loop keeps running.**
- The `lost` handler only calls `onLost`, which sets `live` to false.
- The loop keeps calling `draw`, and `draw` keeps writing `transform: translate(-50%,-50%)…` onto labels that are no longer absolutely positioned. The six links drift out of the grid.
- Nothing handles `webglcontextrestored`.
- Fix: in `lost`, set `running = false` and call `cancelAnimationFrame(frame)` before `onLost()`.

**9. Medium. `src/components/axiom/CompanyGraph.tsx:82-84`. Layout shift when the 3D scene loads.**
- The box first renders as a padded two-column or one-column list of six links, then flips to `aspect-square` or `sm:aspect-[5/4]` once the chunk loads.
- In the hero, `items-center` shifts the headline and CTAs vertically.
- Fix: give the box the same aspect ratio and `min-h` in both states, or reserve `aspect-[5/4]` from first render and lay the list out inside it.

**10. Medium. `src/components/Navigation.tsx:135-142`. Scroll lock is never released if the viewport grows past `lg` with the menu open.**
- The panel and the toggle both become `lg:hidden`, so the visitor cannot close it, and `body` stays `overflow: hidden`. This happens when rotating a tablet.
- Fix:
```ts
const mq = matchMedia('(min-width:1024px)'); const h = () => mq.matches && setMobileOpen(false);
mq.addEventListener('change', h); // remove in cleanup
```

**11. Medium. `src/components/Navigation.tsx:61`. `aria-controls` points at nothing while the dropdown is closed.**
- The panel (`id={panelId}`) only exists when `open`.
- Fix: `aria-controls={open ? panelId : undefined}`.

**12. Medium. `src/components/Navigation.tsx:202-245`. The mobile menu has no focus management.**
- Focus does not move into the panel on open, and the page behind is not `inert`, so Tab walks the hidden page.
- After a link click, focus lands on a removed node and drops to `body`.
- Escape and focus return to the toggle are handled correctly.
- Fix: add `inert` to `<main>` and the footer while open (or a simple trap), and focus the first link on open.

**13. Medium. `src/components/ui/LeadForm.tsx:73` and `FORM_WORDS.draft` in `src/content/site.ts`. "We opened an email draft" is asserted without knowing it.**
- `window.location.href = mailto:` does nothing when there is no mail client.
- The visitor is told a draft opened, and the form keeps their input.
- Fix: add "If nothing opened, write to {CONTACT_EMAIL}", or show the address.

**14. Low-Medium. `src/config.ts:7,10`, `src/components/ui/ButtonLink.tsx:27-35`, `src/components/IntakeForm.tsx:147,382`, `src/pages/ClientLoginPage.tsx:22`. URLs from config are not validated.**
- `ButtonLink` renders any non-`http(s)` `href` as a plain same-tab anchor, so a `javascript:` value in `VITE_CLIENT_PORTAL_URL` renders as a live `javascript:` link.
- `window.open(bookingUrl)` and the booking `<a>` take `VITE_BOOKING_URL` unchecked.
- The owner sets these at build time, so this is a misconfiguration trap rather than an external attack.
- Fix:
```ts
const httpsOnly = (v: string) => (/^https:\/\//i.test(v) ? v : '');
export const BOOKING_URL = httpsOnly((import.meta.env.VITE_BOOKING_URL ?? '').trim());
```
(same for `CLIENT_PORTAL_URL`). An invalid value then falls back to the honest "not set" states.

**15. Low-Medium. `src/components/Navigation.tsx:18` (with `showDescription={false}`). Mobile menu links are about 40px tall.**
- `py-2.5` plus a 20px `text-sm` line is 40px, under the 44px target.
- Fix: `min-h-11 flex items-center` on the link.

**16. Low. `src/components/axiom/PageShell.tsx:24` and `src/pages/HomePage.tsx:30`. `overflow-x-hidden` on the wrapper breaks `position: sticky`.**
- It turns the wrapper into the scroll container for sticky descendants.
- The Methodology phase nav (`sticky top-20`, `MethodologyPage.tsx:24`) and the calculator result card (`lg:sticky`, `ScenarioCalculator.tsx`) never stick.
- Fix: use `overflow-x-clip`.

**17. Low. `src/components/IntakeForm.tsx:371`. A resubmit is possible when the calendar link is configured.**
- After `sent` the button is only disabled when `!bookable`, so a second click sends a duplicate lead and reopens the calendar.
- Fix: `disabled={sending || send === 'sent'}`.

**18. Low. Hover not gated to fine pointers, against spec section 3.**
- `src/components/LibraryGrid.tsx:272` and `src/pages/DeploymentsPage.tsx:19` use bare `hover:underline`.
- Fix: `[@media(hover:hover)_and_(pointer:fine)]:hover:underline`.

**19. Low. `src/components/axiom/CompanyGraph.tsx:18`. The graph label links are 10px text on mobile.**
- Contrast is fine; legibility is not.
- Fix: `text-[11px]` or `text-xs` throughout.

**20. Low. `vite.config.ts:12`. `define` injects `process.env.GEMINI_API_KEY` from the build environment.**
- Nothing in `src` references it, so no leak today.
- A future use would ship the key in the bundle. Fix: delete the line.

## Checked and fine
- **`mailto:` construction:** every user value goes through `encodeURIComponent` into the body. The subject is constant and the address comes from config, so there is no newline or header injection.
- **Success messages:** `LeadForm` shows its success text only on `sent`, and `IntakeForm` shows its sent text only when `sent && !bookable`. Typed values survive `failed` and `draft`.
- **Double submit:** `LeadForm` guards on `sending`, and React flushes the disabled state between discrete events.
- **Validation order:** `IntakeForm` validates before sending, moves focus to the first invalid field, and has `aria-invalid` and `aria-describedby`.
- **JSON-LD:** both `dangerouslySetInnerHTML` uses (`Faq.tsx`, `ServicePage.tsx`) escape `<`. The static JSON-LD in `index.html` is a constant.
- **External links:** every `target="_blank"` and `window.open` has `noopener`.
- **Contrast:** `#888` on `#000` is 5.9:1 and on `#0A0A0A` is 5.6:1. Cyan on black is 12.5:1. Violet appears only in borders, gradients and the 3D scene, never as text. No reduced-opacity text on the new pages; the only matches are in the unused legacy components.
- **Headings:** exactly one `h1` per route (`PageShell`, plus the `Hero` on `HomePage`), with no skipped levels on the new pages.
- **Services tabs:** roving tabindex, arrow/Home/End keys, valid `aria-controls` and `aria-labelledby`.
- **`ContrastTable`:** real `th` elements with `scope`, and an `sr-only` caption.
- **`LibraryGrid`:** the URL is the single source of truth and unknown query values are ignored. It uses `replace`, so back and forward do not step through filters.
- **Routing:** redirects and the unknown-route fallback are correct, and the nav, footer and in-page `to=`/`href=` values all resolve to real routes. The ids `#blueprints`, `#intake`, `#deliverables`, `#phase-N` and `#main` all exist. Deep-link reload depends on the Render rewrite rule, which the README documents.
- **Three.js cleanup on unmount:** the renderer, geometries, materials, `ResizeObserver`, `IntersectionObserver` and the `visibilitychange` listener are all disposed. It pauses off-screen and under reduced motion.
- **Motion:** no `transition-all` in the new components, and the dropdown does not scale from 0.
- **Not checked:** 390px overflow was not verified in a browser.
- **Dead code:** unreferenced legacy components under `src/components/` (`ServicesPage`, `About`, `IndustriesPage` and others) still contain dead links such as `/#contact`, `/industries` and `/digital-transformation`. They are not routed or rendered, so no visitor reaches them.

**Verdict: not ready to ship.** The mobile menu (finding 1) renders at zero height, so phone visitors cannot navigate. The `ScrollManager` crash on a malformed hash (5), the form hang with no timeout (2) and the intake form discarding details when only `BOOKING_URL` is set (3) should also be fixed first. `tsc` must pass too, once the duplicate `libraryHeading` in `resources.ts` is resolved.
