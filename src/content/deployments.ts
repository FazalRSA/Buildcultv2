/**
 * What Axiom has built. Facts here are only the ones the business has supplied.
 */
import type { Deployment, PillarSlug } from './types';

export const DEPLOYMENTS: Deployment[] = [
  {
    id: 'end-of-day-reporting',
    title: 'End-of-Day Reporting Engine',
    before: 'A person spent 3 hours every day building the end-of-day report by hand.',
    how: 'The report now builds itself. Microsoft Power Automate collects the numbers and SharePoint holds the finished report where the team can read it.',
    stack: ['Power Automate', 'SharePoint'],
    pillar: 'revops-gtm-automation',
  },
  {
    id: 'competitor-analysis',
    title: 'Asynchronous Competitor Analysis',
    before: 'Watching what competitors do meant someone checking their sites by hand.',
    how: 'A web scraper reads competitor sites in the background. A language model reads what it finds and writes it up, and the answer waits in a custom front end built with Streamlit.',
    stack: ['Web scraper', 'Language model', 'Streamlit'],
    pillar: 'ai-product-development',
  },
  {
    id: 'phantom-api',
    title: 'Autonomous Supply Chain (the "Phantom API")',
    before: 'Suppliers send price lists and orders as PDFs on WhatsApp and email, and someone has to retype them.',
    how: 'We call it a Phantom API because the suppliers have no API of their own. The tool n8n catches each PDF as it arrives, and OCR (software that reads text from a picture or scan) reads it. Purchasing then runs without retyping. It was built for high-volume Cash & Carry retailers.',
    stack: ['n8n', 'OCR', 'WhatsApp', 'Email'],
    pillar: 'revops-gtm-automation',
  },
];

export interface HollywoodbetsProof {
  title: string;
  body: string[];
  stat: { value: string; label: string };
  pillar: PillarSlug;
}

export const HOLLYWOODBETS: HollywoodbetsProof = {
  title: 'The Hollywoodbets AI department',
  body: [
    'We built the AI department at Hollywoodbets from the ground up.',
    'We trained 100 heads of department to use AI in their own work, and we put automations into production.',
  ],
  stat: { value: '100', label: 'heads of department trained' },
  pillar: 'embedded-ai-governance',
};

export interface DeploymentsPage {
  eyebrow: string;
  title: string;
  lede: string;
  seo: { title: string; description: string };
  howLabel: string;
  beforeLabel: string;
  stackLabel: string;
  serviceLabel: string;
}

export const DEPLOYMENTS_PAGE: DeploymentsPage = {
  eyebrow: 'Deployments',
  title: 'What we have built',
  lede: 'Three systems we built and run in production, and the AI department we built at Hollywoodbets. Each one started with a piece of work that people were doing by hand.',
  seo: {
    title: 'Deployments: AI systems built and in production',
    description:
      'Three AI and automation systems Axiom Operations has built, plus the AI department we built at Hollywoodbets, with the tools behind each one.',
  },
  howLabel: 'How it works',
  beforeLabel: 'Before',
  stackLabel: 'Built with',
  serviceLabel: 'Related service',
};
