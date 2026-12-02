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
    lede: 'Axiom embeds in your company and acts as its AI department until you have your own. We write the rules for staff, build the first systems, train your people and hand everything over.',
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
      axiom: 'An AI tool looks up the passage in your own documents before it answers, and they stay on your systems.',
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
      axiom: 'Sovereign handover: over 30 days, each system, document and login passes to your people, who own and run it.',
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
      text: 'An AI tool that looks up the right passage in your policies, contracts and manuals before it replies, a method called RAG. The documents stay on your own systems.',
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
      text: 'A written pack for your people: the systems, the documents, the logins and a runbook, a plain step-by-step guide to keeping it all running. It is handed over during the 30-day sovereign handover.',
    },
  ],
  caseStudies: [
    {
      kind: 'deployment',
      title: 'Hollywoodbets: building the AI department',
      problem: 'Hollywoodbets needed an AI department: a team that decides how a company uses AI, builds its systems and trains its staff.',
      build: 'Axiom built the AI department. We trained 100 heads of department to use AI in their own work and put automations into production.',
      result: 'Hollywoodbets has an AI department, 100 heads of department trained to use AI in their own work, and automations running in production.',
      stack: [],
    },
  ],
  faq: [
    {
      q: 'Who owns it at the end?',
      a: 'You do. Over a 30-day sovereign handover, the systems, documents and logins pass to your people, who we have trained to run them. After the 30-day handover, nothing depends on Axiom.',
    },
    {
      q: 'What happens to our data?',
      a: 'The tool that answers from your documents keeps them on your own systems. The AI policy we write also sets what staff may and may not put into any tool. We settle the detail in the stack audit.',
    },
    {
      q: 'Do we need to replace our systems?',
      a: 'No. We start with a stack audit of what you already run and build around it, so your current systems work with AI and stay in place.',
    },
    {
      q: 'How does it start?',
      a: 'With a stack audit: a first look at the tools you run, how your data is handled and where AI would help most. If you go ahead, weeks 1 to 2 are discovery, then we build, train your teams and finish with the 30-day handover. We ask for an executive sponsor on your side.',
    },
  ],
  seo: {
    title: 'Embedded AI and governance for companies',
    description: 'Axiom acts as your AI department: a staff AI policy, answers from your own documents, human sign-off and a 30-day handover so you own it.',
  },
};
