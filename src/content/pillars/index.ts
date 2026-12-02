import type { Pillar, PillarSlug } from '../types';
import { embeddedAiGovernance } from './embedded-ai-governance';
import { revopsGtmAutomation } from './revops-gtm-automation';
import { uiUxFrictionOverhaul } from './ui-ux-friction-overhaul';
import { aiProductDevelopment } from './ai-product-development';
import { aiRecruitingChangeManagement } from './ai-recruiting-change-management';
import { aiTechTraining } from './ai-tech-training';

/** The six services, in the order the site shows them. */
export const PILLARS: Pillar[] = [
  embeddedAiGovernance,
  revopsGtmAutomation,
  uiUxFrictionOverhaul,
  aiProductDevelopment,
  aiRecruitingChangeManagement,
  aiTechTraining,
];

export function getPillar(slug: PillarSlug): Pillar {
  const pillar = PILLARS.find((item) => item.slug === slug);
  if (!pillar) throw new Error(`No service with the slug "${slug}"`);
  return pillar;
}

export const pillarPath = (slug: PillarSlug) => `/services/${slug}`;
