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
    lede: 'Sales, marketing and product tools rarely share data, so people build reports by hand. Axiom connects them with small, replaceable links, built in tools such as n8n, Make or Power Automate. The numbers arrive on their own, and a vendor change breaks one link.',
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
      oldWay: 'Supplier PDFs arrive over WhatsApp and email, and the suppliers offer no API to connect to.',
      axiom: 'A Phantom API catches those PDFs, reads them and automates purchasing.',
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
      text: 'Decoupled means each tool connects through a small, replaceable link, built in n8n, Make or Power Automate. If a vendor changes, you replace one link.',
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
      text: 'Documented workflows, plus training for the people who will maintain them. In the 30-day sovereign handover the links pass to those people.',
    },
  ],
  caseStudies: [
    {
      kind: 'deployment',
      title: 'Autonomous supply chain: the Phantom API',
      problem: 'High-volume Cash & Carry retailers receive supplier PDFs over WhatsApp and email. Suppliers have no API, which is the way software normally passes information to other software.',
      build: 'Axiom built a phantom API. n8n intercepts the PDFs as they arrive, and OCR, software that reads text in documents, pulls out the figures. Together they automate purchasing.',
      result: 'Purchasing for high-volume Cash & Carry retailers is automated. It is called a phantom API because the suppliers have no API at all.',
      stack: ['n8n', 'OCR'],
    },
    {
      kind: 'deployment',
      title: 'End-of-Day Reporting Engine',
      problem: 'The end-of-day report was a manual job that took 3 hours. An end-of-day report sums up the day’s figures for the business, and a manual one is put together by hand.',
      build: 'Axiom built the End-of-Day Reporting Engine with Power Automate, Microsoft’s tool for linking apps and running steps for you, and SharePoint, where Microsoft keeps shared files.',
      result: 'The 3-hour manual report was replaced by the End-of-Day Reporting Engine, built with Power Automate and SharePoint. The report that took 3 hours by hand now comes from that engine.',
      stack: ['Power Automate', 'SharePoint'],
    },
  ],
  faq: [
    {
      q: 'Do we need to replace our systems?',
      a: 'No. We connect the tools you already run through small links and leave them in place. If you later swap one tool, you replace one link and the rest carry on.',
    },
    {
      q: 'Who owns it at the end?',
      a: 'You do. Everything is documented and passes to your own people in a 30-day sovereign handover, which means you own and run all of it. After the 30-day handover, nothing depends on Axiom.',
    },
    {
      q: 'What happens to our data?',
      a: 'We agree in writing what data moves where, and who can see it, before anything is built. The stack audit settles the detail, including which of the tools run in the cloud.',
    },
    {
      q: 'How does it start?',
      a: 'With a stack audit: we map your tools and where people retype data. If you go ahead, discovery runs in weeks 1 to 2 and we prototype the first pipelines in n8n, a tool that connects systems, from weeks 3 to 6. We ask for an executive sponsor on your side.',
    },
  ],
  seo: {
    title: 'RevOps and go-to-market automation',
    description: 'Axiom connects your sales, marketing and product tools through small, replaceable links, so reports build themselves and nobody retypes data.',
  },
};
