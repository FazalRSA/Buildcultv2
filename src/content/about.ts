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
  lede: 'Axiom Operations does revenue operations and fractional AI engineering for mid-market and enterprise companies. Fractional means we work inside your company part-time for a set period, in place of a department you would otherwise have to hire.',
  seo: {
    title: 'About Axiom Operations: fractional AI engineering',
    description:
      'Axiom Operations does revenue operations and fractional AI engineering. We work inside your company for a set period, train your people, then hand over.',
  },
  story: [
    'Axiom Operations does revenue operations and fractional AI engineering. That means we connect the software you pay for and build the AI tools you need.',
    'We believe that companies that use AI will beat the ones that do not. Companies that approach it timidly miss the wave, and the ones that committed early pull ahead. So we start with the work your people do today and build AI into it.',
    'We embed in your company and build from the ground up. We train your people and then hand everything over, so you own it and run it yourselves.',
  ],
  principles: [
    {
      title: 'We embed',
      text: 'We work inside your company, alongside your people. We learn how the work really gets done before we change it.',
    },
    {
      title: 'We measure',
      text: 'We write down how a process runs today, so any change can be checked against it. We agree that starting point in writing.',
    },
    {
      title: 'We hand off',
      text: 'The aim is for you to need us less. We train your people, write down how it works and hand over ownership of everything we build.',
    },
  ],
  industriesHeading: 'Industries we build for',
  industriesIntro: 'Each of these has designs in the architecture library. Choose one to see them.',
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
