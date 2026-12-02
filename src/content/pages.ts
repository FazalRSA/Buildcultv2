/**
 * The words on the smaller pages: the services index, the shared labels on every service page,
 * contact, client login, calculators, guarantee and pricing.
 */

export interface PageIntro {
  eyebrow: string;
  title: string;
  lede: string;
  seo: { title: string; description: string };
}

export interface ServicesIndex extends PageIntro {
  readMore: string;
}

export const SERVICES_INDEX: ServicesIndex = {
  eyebrow: 'Services',
  title: 'Six services for companies that want AI to pay its way',
  lede: 'Each service answers one problem. Most companies start with one and add others as the first one pays off. Every engagement ends with you owning and running what we build.',
  seo: {
    title: 'Services: AI, automation and revenue operations',
    description:
      'Six services from Axiom Operations: AI governance, revenue operations, interface fixes, AI products, recruiting and change, and training for your own stack.',
  },
  readMore: 'Read more',
};

export interface ServicePageWords {
  contrastHeading: string;
  oldWayLabel: string;
  axiomLabel: string;
  deliverablesHeading: string;
  caseStudyHeading: string;
  deploymentLabel: string;
  workedExampleLabel: string;
  workedExampleNote: string;
  problemLabel: string;
  buildLabel: string;
  resultLabel: string;
  holdingLabel: string;
  stackLabel: string;
  faqHeading: string;
  ctaHeading: string;
  ctaBody: string;
  ctaLabel: string;
  otherServicesHeading: string;
}

export const SERVICE_PAGE_WORDS: ServicePageWords = {
  contrastHeading: 'The usual way, and our way',
  oldWayLabel: 'The usual way',
  axiomLabel: 'With Axiom',
  deliverablesHeading: 'What you get',
  caseStudyHeading: 'In practice',
  deploymentLabel: 'Deployment',
  workedExampleLabel: 'Worked example',
  workedExampleNote:
    'A worked example shows how an engagement of this kind runs. It is not a client result.',
  problemLabel: 'The problem',
  buildLabel: 'What we build',
  resultLabel: 'What changed',
  holdingLabel: 'What you are left holding',
  stackLabel: 'Built with',
  faqHeading: 'Questions we are asked',
  ctaHeading: 'Start with a stack audit',
  ctaBody:
    'We look at what you pay for, how it connects and where the money leaks. You get a clear view of what to fix first.',
  ctaLabel: 'Book a Stack Audit',
  otherServicesHeading: 'Other services',
};

export interface ContactPage extends PageIntro {
  emailLabel: string;
  noEmail: string;
  auditPrompt: string;
  auditLabel: string;
  formHeading: string;
  submitLabel: string;
  successText: string;
}

export const CONTACT_PAGE: ContactPage = {
  eyebrow: 'Contact',
  title: 'Talk to Axiom Operations',
  lede: 'Tell us what you are trying to fix. If you already know you want help with your software and AI, the stack audit is the quickest way to start.',
  seo: {
    title: 'Contact Axiom Operations about AI and automation',
    description:
      'Get in touch with Axiom Operations about revenue operations, AI governance and automation. For a first look at your systems, book a stack audit.',
  },
  emailLabel: 'Email us',
  noEmail: 'Our email address is being set up. Please check back soon.',
  auditPrompt: 'Want a first look at your systems and where money leaks?',
  auditLabel: 'Book a Stack Audit',
  formHeading: 'Send us a message',
  submitLabel: 'Send message',
  successText: 'Thank you. We have your message and will reply by email.',
};

export interface ClientLoginPage extends PageIntro {
  portalLabel: string;
  noPortal: string;
  helpLabel: string;
}

export const CLIENT_LOGIN_PAGE: ClientLoginPage = {
  eyebrow: 'Client login',
  title: 'Client login',
  lede: 'This page is for companies that already work with Axiom Operations.',
  seo: {
    title: 'Client login: Axiom Operations',
    description:
      'Axiom Operations clients reach their dashboards through the link in their engagement documents. Contact us if you cannot find yours or need help.',
  },
  portalLabel: 'Go to your dashboard',
  noPortal:
    'There is no public sign-in yet. Clients reach their dashboards through the link in their engagement documents.',
  helpLabel: 'Cannot find your link? Contact us',
};

export const CALCULATORS_PAGE: PageIntro = {
  eyebrow: 'Calculators',
  title: 'What it costs now, and with agents',
  lede: 'Change the inputs to match your operation. The people you keep and the agents you add are both counted. The starting figures are assumptions, so replace them with your own.',
  seo: {
    title: 'Calculators: what your operation costs with AI',
    description:
      'Compare what an operation costs today with what it costs when AI agents handle part of the work. Replace the starting figures with your own.',
  },
};

export const GUARANTEE_PAGE: PageIntro = {
  eyebrow: 'Guarantee',
  title: 'Save at least a third, or we refund it',
  lede: 'The one-third is measured against the baseline you sign at kickoff, not against a projection.',
  seo: {
    title: 'Guarantee: save at least a third or we refund it',
    description:
      'Our guarantee: savings of at least a third, measured against a baseline you sign at kickoff, or we refund it. See how it is agreed and measured.',
  },
};

export const PRICING_PAGE: PageIntro = {
  eyebrow: 'Pricing',
  title: 'Scoped first, then priced',
  lede: 'Every engagement starts with a baseline and a written scope. No figure is published until it has been confirmed.',
  seo: {
    title: 'Pricing: scoped first, then priced',
    description:
      'Every Axiom Operations engagement starts with a baseline and a written scope. We price the work after it has been scoped, not before.',
  },
};
