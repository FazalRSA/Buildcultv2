import type { BottleneckOption, Phase, StageOption } from './types';

export const METHODOLOGY_PAGE: {
  eyebrow: string;
  title: string;
  lede: string;
  seo: { title: string; description: string };
  phasesHeading: string;
  activitiesLabel: string;
  outputsLabel: string;
  rulesHeading: string;
  rules: Array<{ title: string; text: string }>;
} = {
  eyebrow: 'Methodology',
  title: 'Four phases, then we leave',
  lede: 'An engagement runs in four phases. Recruitment in phase four is optional. You can see what we do, what you hold at the end of each phase, and the point where your own people take over. Before week 1 comes the stack audit: a first look that tells us both whether to go ahead.',
  seo: {
    title: 'How an Axiom engagement runs, week by week',
    description:
      'The Axiom method in four phases, from discovery in weeks 1 to 2 to a 30-day handover to your own people. See what we do and what you hold at each step.',
  },
  phasesHeading: 'The four phases',
  activitiesLabel: 'What we do',
  outputsLabel: 'What you hold at the end',
  rulesHeading: 'Three rules that apply in every phase',
  rules: [
    {
      title: 'A person approves anything irreversible',
      text: 'Where a step cannot be undone, such as paying a supplier or deleting records, a named person approves it first.',
    },
    {
      title: 'You own everything we build',
      text: 'Documents, pipelines, accounts and code are yours from the day they are made. The handover moves the running of them to your people.',
    },
    {
      title: 'Nothing ships without a written baseline',
      text: 'Before we change a process, we write down how it runs today. Every change is then measured against that record.',
    },
  ],
};

export const PHASES: Phase[] = [
  {
    weeks: 'Weeks 1–2',
    name: 'Discovery, governance and opportunity ranking',
    summary:
      'We learn how your business runs and write the rules for how data and AI may be used. We also build the AI opportunity matrix: a ranked list of where AI would pay back, scored by value and effort.',
    activities: [
      'Interview department heads and your executive sponsor',
      'Map the software you use and how data moves between it',
      'Write the data governance policy: who may use which data, and how',
      'Score each AI idea by value and effort',
    ],
    outputs: [
      'A written data governance policy',
      'The AI opportunity matrix',
      'A written baseline for each process we will change',
    ],
  },
  {
    weeks: 'Weeks 3–6',
    name: 'Build, modernise and write the approval rules',
    summary:
      'We build working pipelines in n8n, a tool that connects your systems and moves data between them. We rebuild the screens people use. We also write approval procedures: written steps saying where a person must approve what the system does.',
    activities: [
      'Build working pipelines in n8n and test them on real cases',
      'Rebuild the screens that slow people down',
      'Write the approval procedures with the people who will follow them',
      'Track each change against its written baseline',
    ],
    outputs: [
      'Working pipelines your team can watch running',
      'Modernised screens for the processes we agreed',
      'A set of written approval procedures',
    ],
  },
  {
    weeks: 'Weeks 7–9',
    name: 'Change management and upskilling sprints',
    summary:
      'We work department by department so people take up the new way of working. Short training sprints teach staff to use the new pipelines, and the AI tools they are allowed to use, on their own tasks.',
    activities: [
      'Hold a workshop with each affected department',
      'Run short upskilling sprints on your own tools and tasks',
      'Answer questions and fix problems as staff start using the pipelines',
      'Check how the work is going against the written baseline',
    ],
    outputs: [
      'Trained staff in each affected department',
      'Approval procedures updated with what staff learned',
      'Named staff who can train new joiners',
    ],
  },
  {
    weeks: 'Week 10+',
    name: 'Recruitment and the 30-day handover',
    summary:
      'Where you choose to recruit, we help you hire the technical people who will run the systems, alongside the handover from week 10. In the sovereign handover, your own people run everything. Axiom stays on call for 30 days, then leaves.',
    activities: [
      'Write role descriptions and interview rubrics for technical roles',
      'Source and vet candidates for those roles',
      'Hand over every document, account and piece of code',
      'Stay on call for 30 days while your team runs it',
    ],
    outputs: [
      'Hired technical roles, where you chose to recruit',
      'Every pipeline, document and account handed over, with your people running it',
      'A written runbook your team can follow',
    ],
  },
];

const stages: StageOption[] = [
  { id: 'early', label: 'Early stage: a founding team, still finding its market', qualifies: false },
  { id: 'small', label: 'Small business: a few people, one or two functions', qualifies: false },
  { id: 'mid-market', label: 'Mid-market: several departments, established revenue', qualifies: true },
  { id: 'enterprise', label: 'Enterprise: many departments or sites, a large staff', qualifies: true },
  { id: 'public-academic', label: 'Public sector or academic institution', qualifies: true },
];

const bottlenecks: BottleneckOption[] = [
  {
    id: 'embedded-ai-governance',
    label: 'Staff use AI with no rules, and we have no AI policy',
    pillar: 'embedded-ai-governance',
  },
  {
    id: 'revops-gtm-automation',
    label: 'Our sales, marketing and product tools do not share data',
    pillar: 'revops-gtm-automation',
  },
  {
    id: 'ui-ux-friction-overhaul',
    label: 'Customers or staff give up halfway through our screens and forms',
    pillar: 'ui-ux-friction-overhaul',
  },
  {
    id: 'ai-product-development',
    label: 'We want to build AI into our own product',
    pillar: 'ai-product-development',
  },
  {
    id: 'ai-recruiting-change-management',
    label: 'We cannot find the technical people we need to run AI work',
    pillar: 'ai-recruiting-change-management',
  },
  {
    id: 'ai-tech-training',
    label: 'Our staff or students need practical AI skills on our own tools',
    pillar: 'ai-tech-training',
  },
];

export const INTAKE: {
  eyebrow: string;
  heading: string;
  intro: string;
  stageLabel: string;
  stagePlaceholder: string;
  stages: StageOption[];
  bottleneckLabel: string;
  bottleneckPlaceholder: string;
  bottlenecks: BottleneckOption[];
  sponsorLabel: string;
  sponsorHelp: string;
  sponsorError: string;
  checkLabel: string;
  notAFit: { title: string; body: string; linkLabel: string };
  fit: { title: string; body: string; matchLabel: string };
  detailsHeading: string;
  bookLabel: string;
  requestLabel: string;
  requestSent: string;
  restartLabel: string;
} = {
  eyebrow: 'Stack audit',
  heading: 'Check whether a stack audit fits',
  intro:
    'Answer three short questions. They tell us whether a stack audit suits your company and where we would start.',
  stageLabel: 'Company stage',
  stagePlaceholder: 'Choose the closest description',
  stages,
  bottleneckLabel: 'Biggest bottleneck',
  bottleneckPlaceholder: 'Choose the problem that costs you most',
  bottlenecks,
  sponsorLabel: 'I confirm that a C-suite or executive sponsor backs this work.',
  sponsorHelp:
    'Work that crosses departments stalls without someone senior who can settle disagreements and free up people’s time.',
  sponsorError: 'Please confirm that an executive sponsor backs this work before you continue.',
  checkLabel: 'Check fit',
  notAFit: {
    title: 'A stack audit is not the right first step yet',
    body: 'A stack audit is built for companies with several departments and an executive sponsor. If that is not you today, the architecture library shows how this kind of work is built, and you can use it on your own.',
    linkLabel: 'Browse the architecture library',
  },
  fit: {
    title: 'This looks like a fit',
    body: 'Your answers match the kind of company a stack audit is built for. Below is the service that answers your biggest bottleneck. Add your details to take the next step.',
    matchLabel: 'Where we would start',
  },
  detailsHeading: 'Your details',
  bookLabel: 'Choose a time',
  requestLabel: 'Request a stack audit',
  requestSent: 'Your request has been sent to Axiom.',
  restartLabel: 'Change my answers',
};

export const AUDIT_PAGE: {
  eyebrow: string;
  title: string;
  lede: string;
  seo: { title: string; description: string };
  includesHeading: string;
  includes: string[];
  methodLinkLabel: string;
} = {
  eyebrow: 'Stack audit',
  title: 'Book a stack audit',
  lede: 'A stack audit looks at the software your company runs on and how work moves between it. You come away with a clear picture of where time is lost and what to fix first.',
  seo: {
    title: 'Book a stack audit for your software and AI use',
    description:
      'A stack audit maps your software, finds where data is retyped by hand and where staff use AI without rules, then ranks what to fix first. Check if it fits.',
  },
  includesHeading: 'What the audit covers',
  includes: [
    'A map of the software you use and what it costs',
    'Where staff retype data by hand between systems',
    'Where staff use AI tools without any rules',
    'A ranked list of what to fix first',
  ],
  methodLinkLabel: 'See how an engagement runs',
};
