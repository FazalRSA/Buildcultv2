/**
 * The words on the Axiom Operations homepage. Edit copy here, not in the components.
 * Every claim about client work must be one the business has supplied.
 */
import type { PillarSlug, QuestionAnswer } from './types';

export interface Cta {
  label: string;
  to: string;
}

export interface Hero {
  eyebrow: string;
  headline: string;
  lede: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}

export const HERO: Hero = {
  eyebrow: 'Fractional Engineering & Revenue Operations',
  headline: 'We Align Your Tech Stack With Your Balance Sheet.',
  lede: 'Stop paying for disconnected software and manual data entry. We build custom AI pipelines, untangle bloated systems and modernise your customer journey, so the revenue hiding in your operations shows up in your accounts.',
  primaryCta: { label: 'Book a Stack Audit', to: '/audit' },
  secondaryCta: { label: 'See how we deployed a $0-overhead AI pipeline', to: '/deployments' },
};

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
      text: 'Your sales, marketing and product tools do not share data, so people build reports by hand. Go-to-market (GTM) is how you find, win and keep customers. When its data is split, nobody trusts the numbers.',
      icon: 'Unplug',
      pillar: 'revops-gtm-automation',
      linkLabel: 'Connect your revenue data',
    },
    {
      name: 'UX friction',
      text: 'Old screens and a complicated sign-up make people give up before they become customers. Every step you ask them to repeat is a place where they leave, and you pay to win them back.',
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

export interface ServicesTeaser {
  eyebrow: string;
  headline: string;
  lede: string;
  allLabel: string;
}

export const SERVICES_TEASER: ServicesTeaser = {
  eyebrow: 'Services',
  headline: 'Six services, one aim: AI that earns its place on your balance sheet',
  lede: 'Each service answers a problem we see in mid-market and enterprise companies. Start with the one that hurts most. The others connect to it.',
  allLabel: 'See all services',
};

export interface AuthorityPoint {
  title: string;
  text: string;
}

export interface Authority {
  eyebrow: string;
  headline: string;
  body: string[];
  points: AuthorityPoint[];
  proof: {
    eyebrow: string;
    headline: string;
    body: string;
    stat: { value: string; label: string };
  };
}

export const AUTHORITY: Authority = {
  eyebrow: 'Why Axiom Operations',
  headline: 'Engineered for accountability',
  body: [
    'A finance director asks one question about any project: what does it return? An engineer asks a different one: how do we build it? Most projects fail in the gap between the two.',
    'We sit in that gap. We build the technology, and we answer to the balance sheet for it.',
  ],
  points: [
    {
      title: 'Enterprise AI policies',
      text: 'We write the rules for how your people use AI, so staff know what is allowed and your data stays where it belongs.',
    },
    {
      title: 'Software delivery paperwork, automated',
      text: 'We have automated the paperwork around software delivery, moving the details from Jira to Confluence without anyone retyping them.',
    },
    {
      title: 'Asynchronous internal tools',
      text: 'We deploy tools that do the work in the background and have the answer waiting when your people need it.',
    },
  ],
  proof: {
    eyebrow: 'Proof',
    headline: 'We built the AI department at Hollywoodbets',
    body: 'At Hollywoodbets we built the AI department from the ground up. We trained 100 heads of department to use AI in their own work and put automations into production.',
    stat: { value: '100', label: 'heads of department trained' },
  },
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
  lede: 'A reporting engine that replaced a 3-hour manual report. A competitor tracker that works in the background. A supply chain system we call a Phantom API, because the suppliers it reads from have no API.',
  linkLabel: 'See the deployments',
};

export interface MethodTeaser {
  eyebrow: string;
  headline: string;
  lede: string;
  linkLabel: string;
}

export const METHOD_TEASER: MethodTeaser = {
  eyebrow: 'Methodology',
  headline: 'Four phases, ending with you in charge',
  lede: 'We start with discovery, build and test, train your people, then hand everything over. By week 10 your team owns it and runs it without us.',
  linkLabel: 'See the four phases',
};

export interface Hiring {
  eyebrow: string;
  headline: string;
  intro: string;
  steps: Array<{ name: string; text: string }>;
  close: string;
  linkLabel: string;
}

export const HIRING: Hiring = {
  eyebrow: 'The usual approach',
  headline: 'How most enterprises hire for AI, and why it fails',
  intro: 'Most large companies follow the same three steps. Each looks sensible. Together they leave the company where it started.',
  steps: [
    {
      name: 'HR writes a generic vacancy',
      text: 'The advert asks for an "AI expert". Nobody who wrote it has built an AI team, so it lists buzzwords and asks for nothing anyone can test.',
    },
    {
      name: 'An unskilled person gets hired',
      text: 'A generic advert attracts generic candidates. Nobody in the interview can judge the work, so the job goes to whoever talks about AI best.',
    },
    {
      name: 'The full extent of AI is never harnessed',
      text: 'One hire with the wrong skills cannot change how a company works. A few tools get switched on and most of what AI could do is left untouched.',
    },
  ],
  close: 'We write the roles, source the candidates and vet them ourselves, because we have built these teams.',
  linkLabel: 'How we recruit for AI',
};

export interface Everywhere {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
}

export const EVERYWHERE: Everywhere = {
  eyebrow: 'Where AI belongs',
  headline: 'AI belongs at every touch point of the business',
  paragraphs: [
    'Companies that use AI will beat the ones that do not. Companies that approach it timidly will miss the wave while competitors that committed early pull ahead.',
    'AI has a role in how you go to market: how you find customers, answer them and follow up. It has the same role inside the company, in the admin, the reporting and the hand-offs between teams.',
    'Use it in one corner and you get one corner of the benefit. We embed in your company, build it into both sides from the ground up, and hand it over once your people can run it.',
  ],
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
  eyebrow: 'Free blueprint',
  headline: 'Deploy our exact enterprise AI policy and governance blueprint',
  body: 'Tell us where to send it. We email you the document, so there is nothing to download. It sets out the rules that keep your data safe when your staff use AI.',
  submitLabel: 'Request the blueprint',
  successText: 'Thank you. We will email the blueprint to the address you gave.',
  moreLabel: 'See all three blueprints',
};

export const FAQ: QuestionAnswer[] = [
  {
    q: 'What does Axiom Operations do?',
    a: 'We do revenue operations, digital transformation and fractional AI engineering. We join your company for a set period, connect your systems, build the AI tools you need, train your people and hand it all over to you.',
  },
  {
    q: 'What is a stack audit?',
    a: 'A stack audit is a first look at the software your company pays for and how the pieces connect. We find where data is retyped by hand and where money leaks, and we tell you what to fix first.',
  },
  {
    q: 'Who is it for?',
    a: 'Mid-market and enterprise companies, including public sector and academic bodies. It works best when an executive sponsor, someone in the C-suite, backs the work. We are not built for early-stage companies or very small businesses.',
  },
  {
    q: 'How long does an engagement run?',
    a: 'Four phases. Weeks 1 to 2 are discovery. Weeks 3 to 6 are building and testing. Weeks 7 to 9 are training and change. From week 10 we recruit and run a 30-day sovereign handover, where you take full ownership.',
  },
  {
    q: 'Who owns what you build?',
    a: 'You do. The point of the sovereign handover is that your company owns and runs everything at the end, with your own people trained to look after it. You are not tied to us to keep it working.',
  },
  {
    q: 'Who has Axiom done this for?',
    a: 'We built the AI department at Hollywoodbets. We trained 100 heads of department to use AI in their own work and put automations into production there.',
  },
];

export interface Closing {
  headline: string;
  body: string;
  cta: string;
}

export const CLOSING: Closing = {
  headline: 'Start with a stack audit',
  body: 'We look at what you pay for, how it connects and where the money leaks. You get a clear picture of what to fix first before you commit to anything else.',
  cta: 'Book a Stack Audit',
};
