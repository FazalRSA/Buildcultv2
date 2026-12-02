import { PILLARS, pillarPath } from './pillars';

export const SITE = {
  name: 'Axiom Operations',
  short: 'axiom',
  tagline: 'We align your software with your finances.',
  description:
    'Axiom Operations aligns your software with your finances: AI pipelines, automation, interface modernisation, training and hiring, built inside your company.',
} as const;

export const CTA = {
  audit: { label: 'Book an Audit', to: '/audit' },
  login: { label: 'Client Login', to: '/client-login' },
} as const;

export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export type NavEntry =
  | { kind: 'link'; label: string; to: string }
  | { kind: 'menu'; label: string; items: NavLinkItem[] };

const SERVICES_MENU: NavLinkItem[] = [
  ...PILLARS.map((pillar) => ({
    label: pillar.name,
    to: pillarPath(pillar.slug),
    description: pillar.teaser,
  })),
  { label: 'All services', to: '/services', description: 'See all six services side by side.' },
];

const RESOURCES_MENU: NavLinkItem[] = [
  { label: 'Architecture library', to: '/resources', description: 'Pipelines we have built and patterns we would build.' },
  { label: 'Blueprints', to: '/resources#blueprints', description: 'Three documents you can request by email.' },
  { label: 'Deployments', to: '/deployments', description: 'The systems Axiom has built.' },
  { label: 'Calculators', to: '/calculators', description: 'Work out what a manual process costs you.' },
];

/** Header order: Services, Methodology, About, Resources. */
export const NAV: NavEntry[] = [
  { kind: 'menu', label: 'Services', items: SERVICES_MENU },
  { kind: 'link', label: 'Methodology', to: '/methodology' },
  { kind: 'link', label: 'About', to: '/about' },
  { kind: 'menu', label: 'Resources', items: RESOURCES_MENU },
];

export interface FooterGroup {
  heading: string;
  links: Array<{ label: string; to: string }>;
}

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    heading: 'Services',
    links: PILLARS.map((pillar) => ({ label: pillar.name, to: pillarPath(pillar.slug) })),
  },
  {
    heading: 'Company',
    links: [
      { label: 'Methodology', to: '/methodology' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Resources', to: '/resources' },
      { label: 'Deployments', to: '/deployments' },
      { label: 'Calculators', to: '/calculators' },
      { label: 'Guarantee', to: '/guarantee' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },
];

/** The sentences a form shows in each state. */
export const FORM_WORDS = {
  sending: 'Sending your request.',
  sent: 'Your request has been sent.',
  draft:
    'An email draft should have opened in your mail app. Your request is not sent until you send that email. If nothing opened, you can write to us directly at',
  failed:
    'Your request did not go through. What you typed is still here. Try again, or use the contact page.',
  notConnected: 'Requests through this form are not switched on yet.',
  contactLink: 'Go to the contact page',
  name: 'Name',
  company: 'Company',
  email: 'Work email',
} as const;
