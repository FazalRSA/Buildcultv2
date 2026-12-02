import type { DeflectionInput } from '../lib/axiomRoi';

/**
 * The words on the Axiom pages. Edit copy here, not in the components.
 * Calculator defaults are assumptions to be replaced with the client's own figures.
 */

export const GUARANTEE_STEPS = [
  {
    step: '01. Baseline',
    title: 'We agree your starting point in writing',
    body: 'Before anything changes, we document your current cost per contact, staff count and resolution time. You sign it off.',
  },
  {
    step: '02. Deploy',
    title: 'AI agents go live in stages',
    body: 'An AI agent is software that handles a task on its own. Each escalation path has a named person who owns it, and no agent takes an irreversible action without human approval.',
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
  { name: 'Stack audit', includes: 'A look at the software you pay for, how it connects and where staff retype data.' },
  { name: 'Pipeline and automation build', includes: 'Automations and AI pipelines, built and then tracked by the time they save.' },
  { name: 'Training and change management', includes: 'Training for heads of department and then their teams, on your own tools and procedures.' },
  { name: 'Recruitment and handover', includes: 'Permanent AI hires found and vetted, then everything handed over so you own and run it.' },
];

/** The line shown on every engagement card on /pricing. */
export const PRICING_NOTE = 'Priced after scoping';

/** The terms under the guarantee steps. The note is a draft and must stay visible. */
export const GUARANTEE_TERMS: { body: string; draftNote: string } = {
  body: 'If measured savings at month 12 fall short of the agreed baseline by the margin in the signed engagement, the shortfall is refunded.',
  draftNote: 'Draft terms: to be confirmed with counsel before the guarantee is offered.',
};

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
