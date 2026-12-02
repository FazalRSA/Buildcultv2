import type { LeadMagnet, LibraryItem } from './types';

export const RESOURCE_INDUSTRIES: string[] = [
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
];

export const RESOURCE_TECH: string[] = ['RAG', 'n8n', 'UI/UX'];

export const LIBRARY: LibraryItem[] = [
  {
    id: 'phantom-api',
    kind: 'deployment',
    title: 'Autonomous supply chain: the Phantom API',
    summary:
      'Supplier PDFs arriving by WhatsApp and email are caught by n8n, a tool that connects systems and moves data between them. OCR, which reads text from documents, then automates purchasing for high-volume Cash & Carry retailers. We call it the Phantom API.',
    industries: ['Cash & Carry and Retail'],
    tech: ['n8n'],
    stages: [
      'Supplier PDF arrives by WhatsApp or email',
      'n8n catches the file',
      'OCR reads the order details',
      'Purchasing is automated',
    ],
    pillar: 'revops-gtm-automation',
  },
  {
    id: 'end-of-day-reporting',
    kind: 'deployment',
    title: 'End-of-day reporting engine',
    summary:
      'Power Automate and SharePoint replaced a manual end-of-day report that took three hours. It was built in Power Automate, a Microsoft tool that links apps and runs steps for you, so it sits outside the technology filters.',
    industries: [],
    tech: [],
    stages: [
      'Figures gathered by Power Automate',
      'Report assembled',
      'Report saved to SharePoint',
      'Manual 3-hour report retired',
    ],
    pillar: 'revops-gtm-automation',
  },
  {
    id: 'competitor-analysis',
    kind: 'deployment',
    title: 'Asynchronous competitor analysis',
    summary:
      'A web scraper collects competitor pages, a language model reads and compares them, and a custom Streamlit front end shows the results. Streamlit builds simple data screens in Python. The work runs in the background, so people carry on while it finishes.',
    industries: [],
    tech: ['UI/UX'],
    stages: [
      'Web scraper gathers competitor pages',
      'Language model reads and compares them',
      'Results held for later',
      'Team reads them in a Streamlit front end',
    ],
    pillar: 'ai-product-development',
  },
  {
    id: 'policy-assistant',
    kind: 'reference',
    title: 'Policy and procedures assistant',
    summary:
      'Staff search long policy manuals, and answers vary from person to person. A RAG assistant looks up the firm’s own documents first, then answers from them and names its source. RAG is a way of making an AI tool look up your own documents before it answers. A compliance officer approves which documents it may read.',
    industries: ['Financial Services', 'Law Firms'],
    tech: ['RAG'],
    stages: [
      'Compliance officer approves the document set',
      'Policies and procedures indexed',
      'Staff ask a question in plain words',
      'Matching passages retrieved',
      'Answer given with the source named',
    ],
    pillar: 'embedded-ai-governance',
  },
  {
    id: 'family-office-vault',
    kind: 'reference',
    title: 'Family office document vault',
    summary:
      'A family office holds statements, deeds and trust papers across many folders and inboxes. A document vault with RAG question answering would let staff ask what a deed says or what a statement shows, with the page named. Documents stay on the office’s own systems.',
    industries: ['Family Offices'],
    tech: ['RAG'],
    stages: [
      'Statements and deeds collected into one vault',
      'Documents read and indexed',
      'Staff ask a question about a document',
      'Answer given with a page reference',
      'Principal approves any sharing outside the office',
    ],
    pillar: 'embedded-ai-governance',
  },
  {
    id: 'proof-of-delivery',
    kind: 'reference',
    title: 'Proof-of-delivery capture and exceptions',
    summary:
      'Drivers send proof of delivery as photos and messages, and problems are found late. An n8n pipeline would read each proof, match it to the order and flag short or damaged deliveries. A dispatcher decides what happens with each exception.',
    industries: ['Logistics'],
    tech: ['n8n'],
    stages: [
      'Driver sends a delivery photo or message',
      'Proof read and matched to the order',
      'Short or damaged deliveries flagged',
      'Dispatcher reviews and decides each exception',
      'Order record and customer update completed',
    ],
    pillar: 'revops-gtm-automation',
  },
  {
    id: 'call-quality-review',
    kind: 'reference',
    title: 'Call summary and quality scoring',
    summary:
      'Supervisors can listen to only a small share of calls. A pipeline would transcribe each call, summarise it and score it against the centre’s own checklist, using RAG over its scripts and policies. A supervisor reviews every score before it reaches an agent.',
    industries: ['Call Centres'],
    tech: ['RAG'],
    stages: [
      'Call recording transcribed',
      'Summary written for the record',
      'Score drafted against the quality checklist',
      'Supervisor reviews and confirms the score',
      'Agent receives the feedback',
    ],
    pillar: 'embedded-ai-governance',
  },
  {
    id: 'citizen-enquiry',
    kind: 'reference',
    title: 'Citizen enquiry assistant',
    summary:
      'Citizens ask the same questions about services and rules, and replies vary between officers. A RAG assistant would answer only from published policy and cite the page. An official signs off any answer that affects a person’s case.',
    industries: ['Government'],
    tech: ['RAG'],
    stages: [
      'Enquiry received online or by message',
      'Matching published policy found',
      'Draft answer written with the source cited',
      'Official signs off case-related answers',
      'Reply sent to the citizen',
    ],
    pillar: 'embedded-ai-governance',
  },
  {
    id: 'course-material-assistant',
    kind: 'reference',
    title: 'Course material assistant',
    summary:
      'Students ask lecturers the same questions about course content, and staff need to learn the tools behind any answer. A RAG assistant would answer from a course’s own notes and readings, and a staff training programme would teach lecturers to keep it current.',
    industries: ['Education'],
    tech: ['RAG'],
    stages: [
      'Lecturer approves the course materials',
      'Notes and readings indexed',
      'Student asks a question',
      'Answer given from the course materials',
      'Lecturers trained to update the materials',
    ],
    pillar: 'ai-tech-training',
  },
  {
    id: 'portfolio-reporting',
    kind: 'reference',
    title: 'Portfolio company reporting roll-up',
    summary:
      'A venture studio collects monthly numbers from each portfolio company in a different format. An n8n pipeline would gather each submission, put it into one template and build a single roll-up for partners. A finance lead checks the roll-up before it is shared.',
    industries: ['Venture Studios'],
    tech: ['n8n'],
    stages: [
      'Portfolio companies submit their figures',
      'Submissions gathered and checked for gaps',
      'Figures placed into one common template',
      'Finance lead approves the roll-up',
      'Partner report issued',
    ],
    pillar: 'revops-gtm-automation',
  },
  {
    id: 'lease-enquiry',
    kind: 'reference',
    title: 'Lease and tenant enquiry handling',
    summary:
      'Tenants ask about leases, charges and repairs by email and phone, and staff dig through files to answer. An n8n pipeline would sort each enquiry, and RAG would draft a reply from the lease and building records. A property manager approves replies that commit the landlord.',
    industries: ['Real Estate'],
    tech: ['n8n', 'RAG'],
    stages: [
      'Tenant enquiry arrives by email or form',
      'Enquiry sorted by type',
      'Lease and building records searched',
      'Reply drafted from those records',
      'Property manager approves binding replies',
    ],
    pillar: 'revops-gtm-automation',
  },
  {
    id: 'onboarding-rebuild',
    kind: 'reference',
    title: 'Client onboarding rebuild',
    summary:
      'Many applicants abandon onboarding part way, and nobody knows where. Session recordings would show where people hesitate, and the form would be rebuilt around those points. Compliance checks stay in place, and a compliance officer signs off the final flow.',
    industries: ['Financial Services'],
    tech: ['UI/UX'],
    stages: [
      'Session recordings collected',
      'Drop-off points mapped',
      'Form rebuilt around those points',
      'Compliance officer signs off the flow',
      'Changes measured against the baseline',
    ],
    pillar: 'ui-ux-friction-overhaul',
  },
  {
    id: 'agent-desktop',
    kind: 'reference',
    title: 'Agent desktop rebuilt around common calls',
    summary:
      'Call centre agents switch between many screens during a call. The three most common call types would each get a rebuilt screen that puts the information and actions needed in one place. Supervisors review each design before it goes live.',
    industries: ['Call Centres'],
    tech: ['UI/UX'],
    stages: [
      'Call types counted from existing records',
      'Three most common types chosen',
      'Screen designed for each type',
      'Agents test the screens on practice calls',
      'Supervisor approves the release',
    ],
    pillar: 'ui-ux-friction-overhaul',
  },
  {
    id: 'store-ordering-screen',
    kind: 'reference',
    title: 'Store ordering screen built for speed',
    summary:
      'At the counter, staff lose time on a crowded ordering screen. The screen would be rebuilt for speed, with large buttons, the most-ordered items first and fewer steps to finish a sale. Store managers test it before wider use.',
    industries: ['Cash & Carry and Retail'],
    tech: ['UI/UX'],
    stages: [
      'Counter staff observed during busy periods',
      'Most-ordered items identified',
      'Ordering screen redesigned for speed',
      'Store managers test it at the counter',
      'Rollout to the remaining stores',
    ],
    pillar: 'ui-ux-friction-overhaul',
  },
];

export const LEAD_MAGNETS: LeadMagnet[] = [
  {
    id: 'ai-policy-blueprint',
    title: 'The Enterprise AI Policy Blueprint',
    summary:
      'A plain-language outline for writing your company’s AI policy. It sets out what staff may do, what needs approval and who is accountable when something goes wrong.',
    contents: [
      'The sections a corporate AI policy usually needs',
      'A way to decide which AI uses need approval',
      'Roles, and who answers for what',
      'Questions to ask before staff adopt a new AI tool',
    ],
    audience: 'Executives and legal or risk leads',
  },
  {
    id: 'gtm-automation-playbook',
    title: 'The GTM Automation Playbook',
    summary:
      'A guide to connecting sales, marketing and product tools so data moves without retyping. It shows where to start and what to check before you automate a step.',
    contents: [
      'How to map the tools your teams use today',
      'Where hand-typed data usually causes errors',
      'Which handoffs suit automation first',
      'Where a person should still approve',
    ],
    audience: 'Revenue, sales and operations leaders',
  },
  {
    id: 'ai-skills-matrix',
    title: 'The Corporate AI Skills Matrix',
    summary:
      'A grid for deciding which AI skills each role needs and how deep they should go. Use it to plan training that fits real work rather than a generic course.',
    contents: [
      'Roles listed against the AI skills they need',
      'Levels from awareness to hands-on use',
      'A way to spot skill gaps in a department',
      'Guidance for planning training around your own tools',
    ],
    audience: 'Heads of people, learning and departments',
  },
];

export const RESOURCES_PAGE: {
  eyebrow: string;
  title: string;
  lede: string;
  seo: { title: string; description: string };
  industryLabel: string;
  techLabel: string;
  allLabel: string;
  clearLabel: string;
  countLabel: { one: string; other: string };
  kindLabels: { deployment: string; reference: string };
  /** Heading over the grid; it gives the cards' headings a parent in the page outline. */
  libraryHeading: string;
  tagNote: string;
  emptyTitle: string;
  emptyBody: string;
  stagesLabel: string;
  serviceLabel: string;
  blueprints: {
    eyebrow: string;
    heading: string;
    lede: string;
    contentsLabel: string;
    audienceLabel: string;
    submitLabel: string;
    successText: string;
  };
} = {
  eyebrow: 'Resources',
  title: 'Architecture library',
  lede: 'Browse how this kind of work is built. Each entry is a pipeline drawn as a step-by-step diagram. Three entries are things Axiom built. The rest are reference architectures: patterns we would build for the industry shown.',
  seo: {
    title: 'Architecture library for AI and automation',
    description:
      'Browse AI and automation architectures by industry and technology, including three Axiom deployments, and request three planning documents by email.',
  },
  industryLabel: 'Industry',
  techLabel: 'Technology',
  allLabel: 'All',
  clearLabel: 'Clear filters',
  countLabel: { one: 'architecture', other: 'architectures' },
  kindLabels: { deployment: 'Deployed', reference: 'Reference architecture' },
  libraryHeading: 'The library',
  tagNote:
    'Industry tags show where a pattern applies. Reference architectures are patterns we would build, and they claim no client. A deployment with no industry tag is one whose industry we have not confirmed. RAG means the AI looks up your own documents before it answers.',
  emptyTitle: 'Nothing matches those filters',
  emptyBody: 'Try a different industry or technology, or clear the filters to see every architecture.',
  stagesLabel: 'How it runs',
  serviceLabel: 'Built under',
  blueprints: {
    eyebrow: 'Documents',
    heading: 'Three documents, sent by email',
    lede: 'Request a document and it is sent to your inbox. There is nothing to download from this page.',
    contentsLabel: 'What is inside',
    audienceLabel: 'Written for',
    submitLabel: 'Request',
    successText: 'Request sent.',
  },
};
