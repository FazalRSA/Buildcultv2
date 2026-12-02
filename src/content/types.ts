/**
 * The shapes of the words on the Axiom Operations site. Copy lives in `src/content/` as data in these
 * shapes; components only lay it out. Every claim about client work must be one the business has made
 * itself: no invented figures, client names, prices or outcomes.
 */

export type PillarSlug =
  | 'embedded-ai-governance'
  | 'revops-gtm-automation'
  | 'ui-ux-friction-overhaul'
  | 'ai-product-development'
  | 'ai-recruiting-change-management'
  | 'ai-tech-training';

/** Names of the lucide-react icons a pillar may use. */
export type PillarIcon = 'ShieldCheck' | 'Workflow' | 'MousePointerClick' | 'Boxes' | 'Users' | 'GraduationCap';

/** One row of the "old way against Axiom" table. */
export interface ContrastRow {
  /** What is being compared, 1 to 4 words, e.g. "Reporting". */
  topic: string;
  oldWay: string;
  axiom: string;
}

export interface Deliverable {
  title: string;
  text: string;
}

export interface QuestionAnswer {
  q: string;
  a: string;
}

/**
 * A short account of work. `deployment` is something Axiom built, told only with facts the business
 * supplied. `worked-example` shows how an engagement of this kind runs; it names no client and
 * claims no result.
 */
export interface CaseStudy {
  kind: 'deployment' | 'worked-example';
  title: string;
  problem: string;
  build: string;
  /** For a deployment: what changed. For a worked example: what the client is left holding. */
  result: string;
  /** Tools named in the build, e.g. ["n8n", "OCR"]. */
  stack: string[];
}

/** One of the six services. Each has a page at /services/<slug>. */
export interface Pillar {
  slug: PillarSlug;
  /** Full name, e.g. "Embedded AI & Governance". */
  name: string;
  /** Short label for the navigation and the homepage diagram, at most 20 characters. */
  short: string;
  icon: PillarIcon;
  /** One sentence for cards, tabs and the menu. At most 140 characters. */
  teaser: string;
  hero: { eyebrow: string; headline: string; lede: string };
  /** 4 or 5 rows. */
  contrast: ContrastRow[];
  /** 3 or 6 items, so the grid fills its three columns. */
  deliverables: Deliverable[];
  /** 1 or 2. */
  caseStudies: CaseStudy[];
  /** 3 or 4 questions a buyer would ask, each answered in 1 to 3 sentences. */
  faq: QuestionAnswer[];
  /** `title` 30 to 60 characters without the site name; `description` 120 to 160 characters. */
  seo: { title: string; description: string };
}

/** Something Axiom built. Shown on the homepage, on /deployments and in the resources library. */
export interface Deployment {
  id: string;
  title: string;
  /** What it replaced or what was wrong before, one sentence. */
  before: string;
  /** How it works, 1 to 3 sentences, plain words. */
  how: string;
  stack: string[];
  pillar: PillarSlug;
}

/** One phase of the engagement timeline on /methodology. */
export interface Phase {
  /** e.g. "Weeks 1–2". */
  weeks: string;
  name: string;
  summary: string;
  /** 3 or 4 things Axiom does in this phase. */
  activities: string[];
  /** 2 or 3 things the client holds at the end of the phase. */
  outputs: string[];
}

/** An option in the intake form's "company stage" question. */
export interface StageOption {
  id: string;
  label: string;
  /** True when a company at this stage is one a stack audit is built for. */
  qualifies: boolean;
}

/** An option in the intake form's "primary bottleneck" question. */
export interface BottleneckOption {
  id: string;
  label: string;
  /** The service that answers this bottleneck. */
  pillar: PillarSlug;
}

export type LibraryKind = 'deployment' | 'reference';

/** One entry in the architecture library on /resources. */
export interface LibraryItem {
  id: string;
  /** `deployment`: Axiom built it. `reference`: a pattern Axiom would build; claims no client. */
  kind: LibraryKind;
  title: string;
  summary: string;
  /** Values from RESOURCE_INDUSTRIES. A reference has at least one; a deployment has only those the business has confirmed. */
  industries: string[];
  /** Values from RESOURCE_TECH. Empty when none of the three fits (a Power Automate build, for one). */
  tech: string[];
  /** The pipeline, in order: 4 to 6 short stages, e.g. "Supplier PDF arrives on WhatsApp". */
  stages: string[];
  pillar: PillarSlug;
}

/** A document a visitor can request by email. */
export interface LeadMagnet {
  id: 'ai-policy-blueprint' | 'gtm-automation-playbook' | 'ai-skills-matrix';
  title: string;
  summary: string;
  /** 3 or 4 things the document contains. */
  contents: string[];
  /** Who it is for, one short phrase. */
  audience: string;
}
