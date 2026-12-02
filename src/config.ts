/** Address shown on the contact page and used for email drafts. Empty until set. */
export const CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();

/** URL that forms POST JSON to. Empty means forms fall back to an email draft. */
export const FORM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT ?? '').trim();

/** Calendar link for the booking step. Empty means the intake form sends a request instead. */
export const BOOKING_URL = (import.meta.env.VITE_BOOKING_URL ?? '').trim();

/** Client portal sign-in address. Empty means /client-login says there is no public sign-in yet. */
export const CLIENT_PORTAL_URL = (import.meta.env.VITE_CLIENT_PORTAL_URL ?? '').trim();

/** The public address of the site, without a trailing slash, used for canonical links. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://axiom-site-heca.onrender.com')
  .trim()
  .replace(/\/+$/, '');
