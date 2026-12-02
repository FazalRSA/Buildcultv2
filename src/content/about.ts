/**
 * The words on the About page.
 */

export interface AboutPage {
  eyebrow: string;
  title: string;
  lede: string;
  seo: { title: string; description: string };
  story: string[];
  principles: Array<{ title: string; text: string }>;
  industriesHeading: string;
  industriesIntro: string;
  industries: string[];
}

export const ABOUT: AboutPage = {
  eyebrow: 'About',
  title: 'We build AI into the way your company runs',
  lede: 'Axiom Operations helps mid-market and enterprise companies connect their systems, use AI well and keep the gains on the balance sheet.',
  seo: {
    title: 'About Axiom Operations: fractional AI engineering',
    description:
      'Axiom Operations does revenue operations, digital transformation and fractional AI engineering. We embed in your company, build, train your people, hand over.',
  },
  story: [
    'Axiom Operations does revenue operations, digital transformation and fractional AI engineering. That means we connect the software you pay for, build the AI tools you need and work out what each one returns.',
    'We do this because companies that use AI will beat the ones that do not. Companies that approach it timidly miss the wave, and the ones that committed early pull ahead.',
    'We embed in your company and build from the ground up. We train your people and then hand everything over, so you own it and run it yourselves.',
  ],
  principles: [
    {
      title: 'We embed',
      text: 'We work inside your company, alongside your people, not from the outside with a report. We learn how the work really gets done before we change it.',
    },
    {
      title: 'We measure',
      text: 'Every project answers the finance question: what does it return? We agree the starting point in writing so the result can be checked against it.',
    },
    {
      title: 'We hand off',
      text: 'The aim is for you to need us less. We train your people, write down how it works and hand over ownership of everything we build.',
    },
  ],
  industriesHeading: 'Industries we work in',
  industriesIntro: 'The work is the same in each: connect the systems, build the AI tools, train the people and hand over.',
  industries: [
    'Financial Services',
    'Family Offices',
    'Cash & Carry and Retail',
    'Logistics',
    'Call Centres',
    'Law Firms',
    'Government',
    'Education',
    'Venture Studios',
    'Real Estate',
  ],
};
