import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { PILLARS } from './pillars';
import { DEPLOYMENTS } from './deployments';
import { PHASES, INTAKE } from './methodology';
import { RESOURCE_INDUSTRIES, RESOURCE_TECH, LIBRARY, LEAD_MAGNETS } from './resources';

const SLUGS = [
  'embedded-ai-governance',
  'revops-gtm-automation',
  'ui-ux-friction-overhaul',
  'ai-product-development',
  'ai-recruiting-change-management',
  'ai-tech-training',
] as const;

const BANNED = /\b(unlock\w*|leverag\w*|seamless\w*|cutting-edge|game-chang\w*|revolutioni[sz]\w*|supercharg\w*|empower\w*|robust)\b/i;

/** Collects every string in a value, walking objects and arrays recursively. */
function allStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap((item) => allStrings(item));
  if (value !== null && typeof value === 'object') {
    return Object.values(value as Record<string, unknown>).flatMap((item) => allStrings(item));
  }
  return [];
}

describe('pillars', () => {
  it('has exactly six pillars in the specified order with unique slugs', () => {
    expect(PILLARS.map((p) => p.slug)).toEqual([...SLUGS]);
    expect(new Set(PILLARS.map((p) => p.slug)).size).toBe(PILLARS.length);
  });

  it.each(PILLARS)('$slug: copy lengths and counts are within bounds', (p) => {
    expect(p.short.length).toBeLessThanOrEqual(20);
    expect(p.teaser.length).toBeLessThanOrEqual(140);
    expect([4, 5]).toContain(p.contrast.length);
    expect([3, 6]).toContain(p.deliverables.length);
    expect([1, 2]).toContain(p.caseStudies.length);
    expect([3, 4]).toContain(p.faq.length);
    expect(p.seo.title.length).toBeGreaterThanOrEqual(30);
    expect(p.seo.title.length).toBeLessThanOrEqual(60);
    expect(p.seo.description.length).toBeGreaterThanOrEqual(120);
    expect(p.seo.description.length).toBeLessThanOrEqual(160);
  });

  it.each(PILLARS)('$slug: every FAQ question ends with a question mark', (p) => {
    const bad = p.faq.map((f) => f.q).filter((q) => !q.endsWith('?'));
    expect(bad).toEqual([]);
  });

  it.each(PILLARS)('$slug: worked examples are titled as worked examples', (p) => {
    const bad = p.caseStudies
      .filter((cs) => cs.kind === 'worked-example')
      .map((cs) => cs.title)
      .filter((title) => !title.startsWith('Worked example:'));
    expect(bad).toEqual([]);
  });
});

describe('deployments', () => {
  it('has exactly three deployments with unique ids', () => {
    expect(DEPLOYMENTS).toHaveLength(3);
    expect(new Set(DEPLOYMENTS.map((d) => d.id)).size).toBe(DEPLOYMENTS.length);
  });

  it('points every deployment at a known pillar', () => {
    for (const d of DEPLOYMENTS) {
      expect(SLUGS).toContain(d.pillar);
    }
  });
});

describe('methodology', () => {
  it('has four phases with the specified week labels', () => {
    expect(PHASES).toHaveLength(4);
    expect(PHASES.map((p) => p.weeks)).toEqual(['Weeks 1–2', 'Weeks 3–6', 'Weeks 7–9', 'Week 10+']);
  });

  it('gives each phase 3 or 4 activities and 2 or 3 outputs', () => {
    for (const phase of PHASES) {
      expect([3, 4]).toContain(phase.activities.length);
      expect([2, 3]).toContain(phase.outputs.length);
    }
  });

  it('has at least one qualifying and one non-qualifying stage', () => {
    expect(INTAKE.stages.some((s) => s.qualifies === true)).toBe(true);
    expect(INTAKE.stages.some((s) => s.qualifies === false)).toBe(true);
  });

  it('has six bottlenecks, one per pillar', () => {
    expect(INTAKE.bottlenecks).toHaveLength(6);
    expect(INTAKE.bottlenecks.map((b) => b.pillar).sort()).toEqual([...SLUGS].sort());
  });
});

describe('resources', () => {
  it('lists ten industries and the three technologies', () => {
    expect(RESOURCE_INDUSTRIES).toHaveLength(10);
    expect(RESOURCE_TECH).toEqual(['RAG', 'n8n', 'UI/UX']);
  });

  it('has unique library ids', () => {
    expect(new Set(LIBRARY.map((item) => item.id)).size).toBe(LIBRARY.length);
  });

  it.each(LIBRARY)('$id: industries, tech, stages and pillar are valid', (item) => {
    // A deployment whose client's industry is not confirmed carries no industry tag.
    if (item.kind === 'reference') expect(item.industries.length).toBeGreaterThanOrEqual(1);
    for (const industry of item.industries) {
      expect(RESOURCE_INDUSTRIES).toContain(industry);
    }
    for (const tech of item.tech) {
      expect(RESOURCE_TECH).toContain(tech);
    }
    expect(item.stages.length).toBeGreaterThanOrEqual(4);
    expect(item.stages.length).toBeLessThanOrEqual(6);
    expect(SLUGS).toContain(item.pillar);
  });

  it('covers every industry on at least one library item', () => {
    const uncovered = RESOURCE_INDUSTRIES.filter(
      (industry) => !LIBRARY.some((item) => item.industries.includes(industry)),
    );
    expect(uncovered).toEqual([]);
  });

  it('covers every technology on at least one library item', () => {
    const uncovered = RESOURCE_TECH.filter((tech) => !LIBRARY.some((item) => item.tech.includes(tech)));
    expect(uncovered).toEqual([]);
  });

  it('has exactly three deployment items in the library', () => {
    expect(LIBRARY.filter((item) => item.kind === 'deployment')).toHaveLength(3);
  });
});

describe('lead magnets', () => {
  it('has the three documents in order, each with 3 or 4 contents', () => {
    expect(LEAD_MAGNETS).toHaveLength(3);
    expect(LEAD_MAGNETS.map((m) => m.id)).toEqual([
      'ai-policy-blueprint',
      'gtm-automation-playbook',
      'ai-skills-matrix',
    ]);
    for (const magnet of LEAD_MAGNETS) {
      expect([3, 4]).toContain(magnet.contents.length);
    }
  });
});

describe('copy', () => {
  it('uses no banned wording and no exclamation marks', () => {
    const strings = allStrings([PILLARS, DEPLOYMENTS, PHASES, INTAKE, LIBRARY, LEAD_MAGNETS]);
    const offenders = strings.filter((s) => BANNED.test(s) || s.includes('!'));
    expect(offenders).toEqual([]);
  });
});

describe('sitemap', () => {
  const xml = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

  it.each(SLUGS)('lists /services/%s', (slug) => {
    expect(locs.some((loc) => loc.endsWith(`/services/${slug}`))).toBe(true);
  });
});
