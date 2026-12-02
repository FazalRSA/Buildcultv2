import type { DeflectionInput } from '../lib/axiomRoi';

/**
 * The words on the Axiom pages. Edit copy here, not in the components.
 * Calculator defaults are assumptions to be replaced with the client's own figures.
 */

export interface ServiceDetail {
  slug: 'automations-and-ai' | 'training' | 'talent-sourcing' | 'systems';
  name: string;
  /** Short label for the diagram on the homepage. */
  label: string;
  summary: string;
  includes: string[];
}

/** The four things Axiom builds around a company. The homepage diagram draws these as its four nodes. */
export const SERVICES: ServiceDetail[] = [
  {
    slug: 'automations-and-ai',
    name: 'Automations and AI',
    label: 'Automations and AI',
    summary: 'We audit your workflows, show you how much time you could save, and build the automations that save it.',
    includes: [
      'A workflow audit, with the time each workflow could save',
      'Automations built and run in production',
      'Time saved tracked for every automation',
      'A written baseline to measure against',
    ],
  },
  {
    slug: 'training',
    name: 'Training',
    label: 'Training',
    summary: 'We train your people at every level, from heads of department to the teams doing the work.',
    includes: [
      'Training for heads of department',
      'Training for the teams doing the work',
      'A champion placed in each team',
      'Knowledge seeded before we hand off',
    ],
  },
  {
    slug: 'talent-sourcing',
    name: 'Talent sourcing',
    label: 'Talent sourcing',
    summary: 'We find tech talent suited to AI work and vet every candidate through our own industry experience.',
    includes: [
      'Roles defined for the AI department you need',
      'Candidates sourced for those roles',
      'Vetting by people who have built AI teams',
    ],
  },
  {
    slug: 'systems',
    name: 'Internal and go-to-market systems',
    label: 'Internal and go-to-market systems',
    summary: 'We build the internal tools your teams work in and the systems that take your product to market.',
    includes: [
      'Internal tools for your teams',
      'Go-to-market systems',
      'Built to work with the automations already in place',
    ],
  },
];

export const GUARANTEE_STEPS = [
  {
    step: '01. Baseline',
    title: 'We agree your starting point in writing',
    body: 'Before anything changes, we document your current cost per contact, staff count and resolution time. You sign it off.',
  },
  {
    step: '02. Deploy',
    title: 'Agents go live in stages',
    body: 'Each escalation path has a named person who owns it. Agents never take an irreversible action without human approval.',
  },
  {
    step: '03. Measure',
    title: 'Savings are tracked monthly',
    body: 'Your finance team gets a dashboard against the agreed baseline, with every agent action logged and traceable.',
  },
  {
    step: '04. Certify',
    title: 'Month 12 reports the result',
    body: 'Measured savings are compared with the agreed baseline, and the result is reported to your finance team.',
  },
];

export const ENGAGEMENTS = [
  { name: 'Workflow audit', includes: 'How work gets done today, and how much time each workflow could save.' },
  { name: 'Automation build', includes: 'Automations built, run in production and tracked by time saved.' },
  { name: 'Training', includes: 'Training for heads of department and their teams, with a champion in each team.' },
  { name: 'Talent sourcing', includes: 'Tech talent suited to AI work, vetted through our own industry experience.' },
];

export interface Scenario {
  id: string;
  title: string;
  blurb: string;
  defaults: DeflectionInput;
}

/** Each scenario uses the same savings model. The defaults are placeholders until the client's own figures are entered. */
export const SCENARIOS: Scenario[] = [
  {
    id: 'call-centre',
    title: 'Call centre',
    blurb: 'Inbound contacts handled by a team of seats. Agents resolve a share; the rest stay with people.',
    defaults: { seats: 100, costPerSeatZAR: 33000, deflectionRate: 0.6, contactsPerSeatPerMonth: 400, minutesPerContact: 6, aiCostPerMinuteUSD: 0.12, zarPerUSD: 18 },
  },
  {
    id: 'admin',
    title: 'Admin and operations',
    blurb: 'Data entry, expense claims, leave, invoice routing and scheduling handled by an admin team.',
    defaults: { seats: 50, costPerSeatZAR: 60000, deflectionRate: 0.55, contactsPerSeatPerMonth: 300, minutesPerContact: 8, aiCostPerMinuteUSD: 0.12, zarPerUSD: 18 },
  },
  {
    id: 'sales',
    title: 'Sales enablement',
    blurb: 'Outreach, lead qualification and follow-up handled by a junior and mid-market sales team.',
    defaults: { seats: 20, costPerSeatZAR: 40000, deflectionRate: 0.3, contactsPerSeatPerMonth: 150, minutesPerContact: 10, aiCostPerMinuteUSD: 0.12, zarPerUSD: 18 },
  },
  {
    id: 'onboarding',
    title: 'Recruitment and onboarding',
    blurb: 'Candidate screening, background-check coordination and offer paperwork handled by a recruitment team.',
    defaults: { seats: 10, costPerSeatZAR: 45000, deflectionRate: 0.25, contactsPerSeatPerMonth: 40, minutesPerContact: 15, aiCostPerMinuteUSD: 0.12, zarPerUSD: 18 },
  },
];
