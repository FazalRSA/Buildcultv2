# Security: axiom-operations

A static site with no server, no accounts and no stored data. The surface is small.

| Concern | Position |
| --- | --- |
| Private values | None in the source. The `VITE_*` variables are public by design (baked into the bundle) and must never hold anything private. The leftover model-provider define in `vite.config.ts` is removed so a future use cannot ship a private value in the bundle. |
| Form data | Sent only to the configured endpoint over HTTPS, or placed in a `mailto:` draft the visitor sends themselves. Nothing is stored in the browser. |
| Injection | Every user value in the `mailto:` goes through `encodeURIComponent`; the subject is constant. Both JSON-LD blocks escape `<`. No other raw HTML. |
| Links | Config URLs must be `https://` or they are ignored. Every new-tab link carries `noopener`. |
| Intake filter | Runs in the browser for the visitor's benefit. It is not access control and is not described as such. |
| Client login | A link out to a portal set by configuration. This site handles no sign-in details. The page is `noindex`. |

**Open:** the form endpoint, when one is chosen, needs its own spam protection and rate limit; that lives with the endpoint, not this site. POPIA wording for the forms (what is collected and why) needs the owner's approved text.
