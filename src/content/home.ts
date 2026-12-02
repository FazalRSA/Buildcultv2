/**
 * The words on the Axiom homepage. Edit copy here, not in the components.
 * Every claim about client work must be one the client has agreed can be published.
 */
import type { PillarSlug, QuestionAnswer } from './types';

export interface NamedText {
  name: string;
  text: string;
}

export interface Hero {
  eyebrow: string;
  headline: string;
  lede: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Proof {
  eyebrow: string;
  headline: string;
  body: string;
  stats: Stat[];
}

export interface Mistakes {
  eyebrow: string;
  headline: string;
  items: NamedText[];
}

export interface Closing {
  headline: string;
  body: string;
  cta: string;
}

export interface Hiring {
  eyebrow: string;
  headline: string;
  intro: string;
  steps: NamedText[];
  close: string;
  linkLabel: string;
}

export interface Everywhere {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
}

export interface Industries {
  eyebrow: string;
  headline: string;
  intro: string;
  named: string[];
  suggested: string[];
}

export interface HomeSections {
  how: { eyebrow: string; headline: string };
  services: { eyebrow: string; headline: string };
  savings: { eyebrow: string; headline: string; lede: string };
  guarantee: {
    eyebrow: string;
    headline: string;
    lede: string;
    steps: { step: string; title: string; body: string }[];
  };
  faq: { title: string; label: string };
}

export const HERO: Hero = {
  eyebrow: 'Axiom™ · AI departments, built inside your company',
  headline: 'Companies that use AI will beat the ones that don’t.',
  lede: 'Companies that approach AI timidly miss the wave. We embed in your company, build your AI department from the ground up, and hand it over once your people can run it.',
  primaryCta: 'Book a workflow audit',
  secondaryCta: 'See how we work',
};

export const PROOF: Proof = {
  eyebrow: 'Proof',
  headline: 'We built the AI department at Hollywoodbets.',
  body: 'We know what it takes to build AI inside a large enterprise from the ground up, because we have done it. At Hollywoodbets we trained 100 heads of department to use AI in their own work and put automations into production.',
  // Add a figure here only once its source is confirmed, e.g. { value: '100', label: 'heads of department trained' }.
  stats: [{ value: '100', label: 'heads of department trained' }],
};

export const STEPS: NamedText[] = [
  { name: 'Audit the workflows', text: 'We map how work gets done today and show you how much time each workflow could save.' },
  { name: 'Build the automations', text: 'We build the automations that save that time and run them in production.' },
  { name: 'Seed teams and champions', text: 'We put AI knowledge where it is needed, from heads of department to the teams doing the work, and place a champion in each team.' },
  { name: 'Source the talent', text: 'We find tech talent suited to AI work and vet every candidate through our own industry experience.' },
  { name: 'Track time saved', text: 'Each automation is measured by the hours it saves, so you can see what the programme returns.' },
  { name: 'Hand off', text: 'We stay until your company is well versed in AI, then hand the department to your people.' },
];

export const MISTAKES: Mistakes = {
  eyebrow: 'Where enterprises go wrong',
  headline: 'Two mistakes that are fatal.',
  items: [
    {
      name: 'Approaching AI timidly',
      text: 'A pilot in one team changes nothing. Companies that wait for certainty miss the wave, and competitors that committed early pull ahead.',
    },
    {
      name: 'Hiring incorrectly',
      text: 'The wrong hires for AI work are expensive to undo. We source talent suited to the work and vet it through our own industry experience.',
    },
  ],
};

export const FAQ: QuestionAnswer[] = [
  {
    q: 'What does Axiom do?',
    a: 'Axiom embeds in your company and builds its AI department from the ground up. We audit your workflows, build the automations, train your people, source tech talent and hand the department over once your teams can run it.',
  },
  {
    q: 'How does an engagement start?',
    a: 'With a workflow audit. We map how work gets done today, show you how much time each workflow could save, and then build the automations that save it.',
  },
  {
    q: 'Who has Axiom done this for?',
    a: 'We built the AI department at Hollywoodbets. We trained 100 heads of department to use AI and put automations into production.',
  },
  {
    q: 'What happens after the build?',
    a: 'We seed AI knowledge at every level of the company and stay until your teams are well versed. Then we hand the department to your people.',
  },
  {
    q: 'Can Axiom help us hire for AI?',
    a: 'Yes. We source tech talent suited to AI work and vet every candidate through our own industry experience.',
  },
];

export const CLOSING: Closing = {
  headline: 'Start with a workflow audit.',
  body: 'We show you how much time your company could save before you commit to anything else.',
  cta: 'Book a workflow audit',
};

/** The standard way enterprises hire for AI, step by step, and where it ends. */
export const HIRING: Hiring = {
  eyebrow: 'The standard approach',
  headline: 'How most enterprises hire for AI, and why it fails.',
  intro: 'Most enterprises follow the same three steps. Each one looks reasonable, and together they leave the company where it started.',
  steps: [
    {
      name: 'HR writes a generic vacancy',
      text: 'The advert asks for an “AI expert”. Nobody who wrote it has built an AI team, so it lists buzzwords and asks for nothing that can be tested.',
    },
    {
      name: 'An unskilled person gets hired',
      text: 'A generic vacancy attracts generic candidates. With no one in the interview who can judge the work, the job goes to whoever talks about AI most convincingly.',
    },
    {
      name: 'The full extent of AI is never harnessed',
      text: 'One hire with the wrong skills cannot change how a company works. A few tools get switched on, and most of what AI could do for the business is left untouched.',
    },
  ],
  close: 'We write the roles, source the candidates and vet them ourselves, because we have built these teams.',
  linkLabel: 'How we source talent',
};

/** AI across the whole business, not in one corner of it. */
export const EVERYWHERE: Everywhere = {
  eyebrow: 'Where AI belongs',
  headline: 'AI must be woven through every touch point of the business.',
  paragraphs: [
    'AI has a powerful role in how you go to market: how you find customers, how you answer them and how you follow up.',
    'It has the same role in your internal processes: the admin, the reporting and the hand-offs between teams that fill your people’s days.',
    'A company that uses AI in one corner gets one corner’s worth of benefit. We build it into both sides of the business, from go-to-market to internal operations.',
  ],
};

/**
 * The industries Axiom works in. `named` are the ones the business listed; `suggested` were added as
 * relevant and should be removed if Axiom does not serve them.
 */
export const INDUSTRIES: Industries = {
  eyebrow: 'Industries',
  headline: 'Industries we work in.',
  intro: 'The work is the same in each: audit how the company runs, build the automations, train the people and hand over.',
  named: [
    'Casinos',
    'Start-ups',
    'Logistics',
    'Retail stores',
    'Education',
    'Banking and fintech',
    'Construction',
    'FMCG',
    'Healthcare',
    'Media',
    'Telecoms',
    'Government departments',
    'Financial services',
    'Private security',
    'Manufacturing',
    'OSINT',
  ],
  suggested: [
    'Insurance',
    'Mining',
    'Energy and utilities',
    'Hospitality and tourism',
    'Agriculture',
    'Legal services',
    'Property',
    'E-commerce',
    'Automotive',
    'Professional services',
  ],
};

/** Headings and sentences that sit between the sections' own content. */
export const HOME_SECTIONS: HomeSections = {
  how: { eyebrow: 'How we work', headline: 'We embed in your company and build AI from the ground up.' },
  services: {
    eyebrow: 'What we build',
    headline: 'Six things, built around your company.',
  },
  savings: {
    eyebrow: 'Show the sums',
    headline: 'What it costs now, and what it costs with agents.',
    lede: 'Change the inputs to match your operation. The people you keep are counted, the agents are counted, and nothing is left out.',
  },
  guarantee: {
    eyebrow: 'How savings are measured',
    headline: 'Save a third in 12 months, measured against your baseline.',
    lede: 'Savings are measured against the baseline you sign off at kickoff, not against a projection.',
    steps: [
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
    ],
  },
  faq: { title: 'Questions', label: 'Questions about Axiom' },
};

/* ---- Sections carried over from the Axiom Operations specification ---------------- */

export interface ProblemItem {
  name: string;
  text: string;
  icon: 'Unplug' | 'MousePointerClick' | 'ShieldAlert';
  pillar: PillarSlug;
  linkLabel: string;
}

export interface Problems {
  eyebrow: string;
  headline: string;
  items: ProblemItem[];
}

export const PROBLEMS: Problems = {
  eyebrow: 'Where the money leaks',
  headline: 'Three problems that cost mid-market and enterprise companies money',
  items: [
    {
      name: 'Fragmented GTM data',
      text: 'Go-to-market (GTM) data is the information about how you find, win and keep customers. It sits in separate sales, marketing and product tools that do not share it, so people build reports by hand and nobody trusts the numbers.',
      icon: 'Unplug',
      pillar: 'revops-gtm-automation',
      linkLabel: 'Connect your revenue data',
    },
    {
      name: 'UX friction',
      text: 'UX friction is anything in your screens that makes a person give up, such as old layouts and a complicated sign-up. Every step you ask them to repeat is a place where they leave, and you pay to win them back.',
      icon: 'MousePointerClick',
      pillar: 'ui-ux-friction-overhaul',
      linkLabel: 'Remove the friction',
    },
    {
      name: 'Shadow AI risk',
      text: 'Shadow AI is staff using public AI tools without telling anyone. When they paste in client lists, contracts or financials, that data leaves your company, and there are no rules to stop it.',
      icon: 'ShieldAlert',
      pillar: 'embedded-ai-governance',
      linkLabel: 'Put rules in place',
    },
  ],
};

export interface DeploymentsTeaser {
  eyebrow: string;
  headline: string;
  lede: string;
  linkLabel: string;
}

export const DEPLOYMENTS_TEASER: DeploymentsTeaser = {
  eyebrow: 'Deployments',
  headline: 'What we have built',
  lede: 'A reporting engine that replaced a 3-hour manual report, a competitor tracker that works in the background, and a supply chain system we call a Phantom API, because the suppliers it reads from have no API.',
  linkLabel: 'See the deployments',
};


export interface LeadMagnetCopy {
  eyebrow: string;
  headline: string;
  body: string;
  submitLabel: string;
  successText: string;
  moreLabel: string;
}

export const LEAD_MAGNET: LeadMagnetCopy = {
  eyebrow: 'Blueprint',
  headline: 'Deploy our exact enterprise AI policy and governance blueprint',
  body: 'Tell us where to send it. We email you the document, so there is nothing to download. It sets out the rules that keep your data safe when your staff use AI.',
  submitLabel: 'Request the blueprint',
  successText: 'Your request has been sent to Axiom.',
  moreLabel: 'See all three blueprints',
};
