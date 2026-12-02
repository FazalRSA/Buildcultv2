/** Keeps a configured address only if it is an https:// URL; anything else counts as not set. */
export const httpsOnly = (value: string): string => (/^https:\/\//i.test(value) ? value : '');

/** Address shown on the contact page and used for email drafts. Empty until set. */
export const CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();

/** URL that forms POST JSON to. Only https:// values are kept. Empty means forms fall back to an email draft. */
export const FORM_ENDPOINT = httpsOnly((import.meta.env.VITE_FORM_ENDPOINT ?? '').trim());

/** Calendar link for the booking step. Only https:// values are kept. Empty means the intake form sends a request instead. */
export const BOOKING_URL = httpsOnly((import.meta.env.VITE_BOOKING_URL ?? '').trim());

/** Client portal sign-in address. Only https:// values are kept. Empty means /client-login says there is no public sign-in yet. */
export const CLIENT_PORTAL_URL = httpsOnly((import.meta.env.VITE_CLIENT_PORTAL_URL ?? '').trim());

/** The public address of the site, without a trailing slash, used for canonical links. */
const DEFAULT_SITE_URL = 'https://axiom-site-heca.onrender.com';
export const SITE_URL = (httpsOnly((import.meta.env.VITE_SITE_URL ?? '').trim()) || DEFAULT_SITE_URL).replace(/\/+$/, '');
