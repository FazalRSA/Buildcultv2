import { CONTACT_EMAIL, FORM_ENDPOINT } from '../config';

export interface LeadPayload {
  source: string;
  email: string;
  name?: string;
  company?: string;
  fields?: Record<string, string>;
}

export type LeadStatus = 'sent' | 'draft' | 'failed' | 'not-connected';

export interface LeadEnv {
  endpoint: string;
  email: string;
}

/** How long to wait for the endpoint before telling the visitor it failed. */
const TIMEOUT_MS = 15_000;

const defaultEnv = (): LeadEnv => ({ endpoint: FORM_ENDPOINT, email: CONTACT_EMAIL });

/** How a form will deliver a request: to an endpoint, as an email draft, or not at all. */
export function leadDelivery(env: LeadEnv = defaultEnv()): 'endpoint' | 'email' | 'none' {
  if (env.endpoint) return 'endpoint';
  if (env.email) return 'email';
  return 'none';
}

function leadLines(payload: LeadPayload): Array<[string, string]> {
  const lines: Array<[string, string]> = [['Source', payload.source]];
  if (payload.name) lines.push(['Name', payload.name]);
  if (payload.company) lines.push(['Company', payload.company]);
  lines.push(['Email', payload.email]);
  for (const [key, value] of Object.entries(payload.fields ?? {})) lines.push([key, value]);
  return lines;
}

function buildMailto(payload: LeadPayload, email: string): string {
  const subject = `Axiom Operations request: ${payload.source}`;
  const body = leadLines(payload)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Delivers a request and says honestly what happened. Never throws. */
export async function submitLead(
  payload: LeadPayload,
  env: LeadEnv = defaultEnv(),
  /** Opens the draft. Defaults to assigning `window.location.href`; tests pass their own. */
  navigate: (url: string) => void = (url) => {
    window.location.href = url;
  },
): Promise<{ status: LeadStatus }> {
  try {
    const delivery = leadDelivery(env);
    if (delivery === 'endpoint') {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      try {
        const response = await fetch(env.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        return { status: response.ok ? 'sent' : 'failed' };
      } finally {
        clearTimeout(timer);
      }
    }
    if (delivery === 'email') {
      navigate(buildMailto(payload, env.email));
      return { status: 'draft' };
    }
    return { status: 'not-connected' };
  } catch {
    return { status: 'failed' };
  }
}
