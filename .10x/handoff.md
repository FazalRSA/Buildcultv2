# Handoff

**Where things stand:** the rebuild is complete on branch `claude/axiom-operations`. Lint, tests and the production build pass. The branch is not merged; `main` still serves the previous site on Render.

**To ship it:** merge the branch into `main`. Render builds and deploys on every push to `main`. The rewrite rule `/*` → `/index.html` is already on the service, so the new deep links work.

**To make the forms collect enquiries:** set `VITE_FORM_ENDPOINT` (a URL that accepts a JSON POST) or `VITE_CONTACT_EMAIL` on the Render static site and rebuild. Until one is set, every form says it is not connected. `VITE_BOOKING_URL` puts a calendar behind the intake form; `VITE_CLIENT_PORTAL_URL` puts a real link behind Client Login.

**To edit words:** every sentence is in `src/content/`. `npm test` checks field lengths and banned wording.

**If something breaks after a deploy:** in Render, open the static site, choose the previous deploy and roll back to it. Nothing here writes data, so a rollback loses nothing.

**Read next:** `status.md` for what is waiting on the owner; `reviews/` for the copy judge's and the code reviewer's reports; `decisions/sde/axiom-operations.md` for what was left as debt.
