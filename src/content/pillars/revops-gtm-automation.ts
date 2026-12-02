import type { Pillar } from '../types';

export const revopsGtmAutomation: Pillar = {
  slug: 'revops-gtm-automation',
  name: 'RevOps & GTM Automation',
  short: 'RevOps & GTM',
  icon: 'Workflow',
  teaser: 'Your sales, marketing and product tools share data on their own, so people stop building reports by hand.',
  hero: {
    eyebrow: 'RevOps and go-to-market',
    headline: 'Your tools share data, so nobody retypes it',
    lede: 'Sales, marketing and product tools rarely share data, so people build reports by hand. Axiom connects them through small, replaceable links built in n8n, Make or Power Automate, so the numbers arrive on their own and a vendor change breaks one link, not everything.',
  },
  contrast: [
    {
      topic: 'Reporting',
      oldWay: 'Someone exports three spreadsheets and stitches them together by hand whenever a report is due.',
      axiom: 'Reports build themselves from the tools where the data already lives, ready for whoever needs them.',
    },
    {
      topic: 'Connections',
      oldWay: 'One giant integration links everything, and it breaks the day a vendor changes something.',
      axiom: 'Decoupled: each tool connects through its own small, replaceable link, so one change breaks one link.',
    },
    {
      topic: 'Supplier paperwork',
      oldWay: 'Price lists and order confirmations arrive as PDFs over WhatsApp and email, and a buyer retypes them.',
      axiom: 'A Phantom API catches those PDFs, reads them and passes the figures to purchasing without retyping.',
    },
    {
      topic: 'Documentation',
      oldWay: 'Delivery teams finish the work in Jira, then someone writes it up again in Confluence, or nobody does.',
      axiom: 'Jira tickets turn into Confluence documentation automatically, so the record is written as the work is done.',
    },
    {
      topic: 'Ownership',
      oldWay: 'Automations live in one contractor’s account and nobody else knows how they run.',
      axiom: 'Everything is documented and handed to your own people, who can change it without us.',
    },
  ],
  deliverables: [
    {
      title: 'Connection map',
      text: 'A plain diagram of every tool you run, what data each holds and where people retype it. It shows which links to build first.',
    },
    {
      title: 'Decoupled links',
      text: 'Decoupled means each tool connects through a small, replaceable link, built in n8n, Make or Power Automate, not one giant integration. If a vendor changes, you replace one link.',
    },
    {
      title: 'Automatic reporting',
      text: 'Reports that pull from your sales, marketing and product tools and arrive on their own, replacing the manual export and paste. Built on the tools you already use.',
    },
    {
      title: 'Phantom API',
      text: 'For suppliers with no API: n8n catches PDFs arriving by WhatsApp and email, OCR (software that reads text in documents) extracts the figures, and purchasing data flows on from there.',
    },
    {
      title: 'Jira to Confluence',
      text: 'Software delivery paperwork produced automatically from Jira tickets and written into Confluence, so documentation keeps pace with the work and stops depending on memory.',
    },
    {
      title: 'Handover and training',
      text: 'Documented workflows, plus training for the people who will maintain them. In the 30-day sovereign handover you own and run every link.',
    },
  ],
  caseStudies: [
    {
      kind: 'deployment',
      title: 'Autonomous supply chain: the Phantom API',
      problem: 'High-volume Cash & Carry retailers receive supplier price lists and order confirmations as PDFs over WhatsApp and email. Suppliers have no API, so purchasing depends on people reading and retyping them.',
      build: 'Axiom built a phantom API. n8n intercepts the PDFs as they arrive, and OCR, software that reads text in documents, pulls out the figures. Together they automate purchasing.',
      result: 'Purchasing for high-volume Cash & Carry retailers is automated. It is called a phantom API because the suppliers have no API at all.',
      stack: ['n8n', 'OCR'],
    },
    {
      kind: 'deployment',
      title: 'End-of-Day Reporting Engine',
      problem: 'The end-of-day report was a 3-hour manual report. Someone had to gather the figures and assemble them by hand, and the work came back every time the report was due.',
      build: 'Axiom built the End-of-Day Reporting Engine using Power Automate, Microsoft’s tool for moving data between systems, and SharePoint, so the report is produced by the tools rather than by a person.',
      result: 'The 3-hour manual report was replaced by the End-of-Day Reporting Engine, so the people who used to build it by hand can spend that time on other work.',
      stack: ['Power Automate', 'SharePoint'],
    },
  ],
  faq: [
    {
      q: 'Do we need to replace our systems?',
      a: 'No. We connect the tools you already run through small links and leave them in place. If you later swap one tool, you replace one link, not the whole arrangement.',
    },
    {
      q: 'Who owns it at the end?',
      a: 'You do. Everything is documented and passes to your own people in a 30-day sovereign handover, which means you own and run all of it. Nothing depends on Axiom staying on.',
    },
    {
      q: 'What happens to our data?',
      a: 'Your data stays in the systems that already hold it. The links only move it between them. We set out exactly what moves where during the stack audit, before anything is built.',
    },
    {
      q: 'How does it start?',
      a: 'With a stack audit in the first two weeks. We map your tools and where people retype data, then prototype the first pipelines in n8n from weeks 3 to 6. We ask for an executive sponsor on your side.',
    },
  ],
  seo: {
    title: 'RevOps and go-to-market automation',
    description: 'Axiom connects your sales, marketing and product tools through small, replaceable links, so reports build themselves and nobody retypes data.',
  },
};
