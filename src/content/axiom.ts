import type { DeflectionInput } from '../lib/axiomRoi';

/**
 * The words on the Axiom pages. Edit copy here, not in the components.
 * Calculator defaults are assumptions to be replaced with the client's own figures.
 */

export interface ServiceDetail {
  slug: 'ai-audits' | 'ai-implementation' | 'ai-training' | 'fractional-teams';
  name: string;
  summary: string;
  includes: string[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: 'ai-audits',
    name: 'AI Audits',
    summary: 'A clear picture of how AI is used today, where the risk sits, and which changes would pay back first.',
    includes: [
      'An inventory of the AI already in use, by team',
      'A governance and risk review: who can act, and what is logged',
      'A ranked list of opportunities, each with an estimated saving',
      'A written baseline you can measure against later',
    ],
  },
  {
    slug: 'ai-implementation',
    name: 'Agentic Automation Implementation',
    summary: 'Agents designed, built, deployed and governed for contact-centre deflection, admin operations, sales enablement and onboarding.',
    includes: [
      'Agent permissions and escalation paths, agreed before go-live',
      'A staged go-live, with a named owner for each escalation path',
      'Human approval before any irreversible action',
      'An action log for every step an agent takes',
    ],
  },
  {
    slug: 'ai-training',
    name: 'AI Training and Upskilling',
    summary: 'Teams learn how to work alongside agents, and leaders get a fractional AI role when they need one.',
    includes: [
      'Role-based training for operators, managers and leaders',
      'A fractional Chief AI Officer, for a set number of days a month',
      'An AI Solutions Architect for hands-on design work',
      'Playbooks that stay with the team after the engagement',
    ],
  },
  {
    slug: 'fractional-teams',
    name: 'Fractional Teams and Talent',
    summary: 'Hire a specialist for part of the week, or build a dedicated team on the Axiom platform.',
    includes: [
      'An AI Strategist, for planning and priorities',
      'An Automation Workflow Consultant, for building and running workflows',
      'A dedicated team on the Axiom platform',
      'Scope and reporting agreed in writing before work starts',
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
  { name: 'AI Audit', includes: 'Current AI use, governance review, ranked opportunities and a written baseline.' },
  { name: 'Agent implementation', includes: 'Design, staged go-live, human approval points and monthly measurement.' },
  { name: 'Training and upskilling', includes: 'Role-based training, playbooks, and optional fractional leadership.' },
  { name: 'Fractional team', includes: 'A specialist or a dedicated team, with scope and reporting agreed up front.' },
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
