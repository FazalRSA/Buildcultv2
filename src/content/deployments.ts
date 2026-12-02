/**
 * What Axiom has built. Facts here are only the ones the business has supplied.
 */
import type { Deployment, PillarSlug } from './types';

export const DEPLOYMENTS: Deployment[] = [
  {
    id: 'end-of-day-reporting',
    title: 'End-of-Day Reporting Engine',
    before: 'The end-of-day report was a manual job that took 3 hours.',
    how: 'Power Automate and SharePoint replaced the manual report. Power Automate is the Microsoft tool for linking apps and running steps for you. SharePoint is where Microsoft keeps shared files.',
    stack: ['Power Automate', 'SharePoint'],
    pillar: 'revops-gtm-automation',
  },
  {
    id: 'competitor-analysis',
    title: 'Asynchronous Competitor Analysis',
    before: 'Checking competitors page by page takes time, and it waits until someone is free.',
    how: 'A web scraper reads competitor sites in the background. A language model reads what it finds and writes it up, and the answer waits in a custom front end built with Streamlit.',
    stack: ['Web scraper', 'Language model', 'Streamlit'],
    pillar: 'ai-product-development',
  },
  {
    id: 'phantom-api',
    title: 'Autonomous Supply Chain (the "Phantom API")',
    before: 'Suppliers send PDFs by WhatsApp and email.',
    how: 'We call it a Phantom API because the suppliers have no API of their own. The tool n8n catches each PDF as it arrives, and OCR (software that reads text from a picture or scan) reads it. Purchasing is then automated. It was built for high-volume Cash & Carry retailers.',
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
  lede: 'Three systems we built, and the AI department we built at Hollywoodbets.',
  seo: {
    title: 'Deployments: AI systems we have built',
    description:
      'Three AI and automation systems Axiom Operations has built, plus the AI department we built at Hollywoodbets, with the tools behind each one.',
  },
  howLabel: 'How it works',
  beforeLabel: 'Before',
  stackLabel: 'Built with',
  serviceLabel: 'Related service',
};
