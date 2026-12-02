import type { Pillar } from '../types';

export const embeddedAiGovernance: Pillar = {
  slug: 'embedded-ai-governance',
  name: 'Embedded AI & Governance',
  short: 'AI & Governance',
  icon: 'ShieldCheck',
  teaser: 'Axiom acts as your AI department until you have your own: the rules, the first builds, the training, then a full handover.',
  hero: {
    eyebrow: 'Your AI department, on loan',
    headline: 'Your company gets an AI department it owns',
    lede: 'Axiom embeds in your company and acts as its AI department until you have your own. We write the rules for staff, build the first systems, train your people and hand everything over. Companies that commit to AI properly pull ahead of the ones that dabble.',
  },
  contrast: [
    {
      topic: 'Staff use',
      oldWay: 'Staff paste client data into public chatbots because nobody wrote a rule against it.',
      axiom: 'We write an AI policy people can follow, then set up approved tools so the safe route is also the easy one.',
    },
    {
      topic: 'Company knowledge',
      oldWay: 'Answers about company documents live in people’s heads or in shared folders nobody can search.',
      axiom: 'A RAG pipeline: the model answers from your own documents, which stay on your own systems.',
    },
    {
      topic: 'Oversight',
      oldWay: 'An AI tool is switched on, and nobody is named as the person who checks what it produces.',
      axiom: 'Human-in-the-loop: a named person approves anything the AI does that cannot be undone, such as sending or paying.',
    },
    {
      topic: 'First hire',
      oldWay: 'The company hires one person called an AI expert and hopes that one hire changes how everyone works.',
      axiom: 'We act as the AI department first, so the permanent team you hire later joins something already working.',
    },
    {
      topic: 'The ending',
      oldWay: 'The consultants leave, and the company cannot run, change or explain what they built.',
      axiom: 'Sovereign handover: you own and run everything. Over 30 days we hand each system, document and login to your people.',
    },
  ],
  deliverables: [
    {
      title: 'Company AI policy',
      text: 'A written policy that says which AI tools are approved, what data may go into them and who decides. It is in plain language, so staff can follow it.',
    },
    {
      title: 'Approved tools',
      text: 'A short list of AI tools your company has chosen and set up properly, so staff stop reaching for public chatbots with company data.',
    },
    {
      title: 'Answers from your documents',
      text: 'A RAG pipeline for internal questions. The model answers from your own policies, contracts and manuals, which stay on your own systems.',
    },
    {
      title: 'Human checkpoints',
      text: 'Human-in-the-loop rules: for each automation, a named person approves the steps that cannot be undone, and the rules are written down as a procedure.',
    },
    {
      title: 'Working automations',
      text: 'The first automations put into production in your own departments. They are built where the work happens, so people see the use before they are asked to change habits.',
    },
    {
      title: 'Handover pack',
      text: 'A 30-day sovereign handover, which means you own and run everything. You receive the systems, the documents, the logins and people trained to maintain them.',
    },
  ],
  caseStudies: [
    {
      kind: 'deployment',
      title: 'Hollywoodbets: building the AI department',
      problem: 'Hollywoodbets needed an AI department, not a pilot in one team. AI had to reach the heads of department and the work they run, and automations had to run in production.',
      build: 'Axiom built the AI department inside the company. We trained 100 heads of department to use AI in their own work, and we put automations into production.',
      result: 'Hollywoodbets has an AI department, 100 heads of department trained to use AI in their own work, and automations running in production.',
      stack: [],
    },
  ],
  faq: [
    {
      q: 'Who owns it at the end?',
      a: 'You do. Over a 30-day sovereign handover, the systems, documents and logins pass to your people, who we have trained to run them. Nothing depends on Axiom staying on.',
    },
    {
      q: 'What happens to our data?',
      a: 'The RAG pipeline answers from your own documents, which stay on your own systems. The AI policy we write also sets what staff may and may not put into any tool. We settle the detail in the stack audit.',
    },
    {
      q: 'Do we need to replace our systems?',
      a: 'No. We start with a stack audit of what you already run and build around it. The aim is for your current systems to work with AI, not to be swapped out for new ones.',
    },
    {
      q: 'How does it start?',
      a: 'With a stack audit in weeks 1 and 2: we map your tools, your data rules and where AI would help most. We ask for an executive sponsor on your side. We then build, train your teams and finish with the 30-day handover.',
    },
  ],
  seo: {
    title: 'Embedded AI and governance for companies',
    description: 'Axiom acts as your AI department: a staff AI policy, answers from your own documents, human sign-off and a 30-day handover so you own it.',
  },
};
