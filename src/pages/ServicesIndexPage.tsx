import { ArrowRight } from 'lucide-react';
import PageShell from '../components/axiom/PageShell';
import { CtaBand, GlowCard, PillarIcon, Section } from '../components/ui';
import { PILLARS, pillarPath } from '../content/pillars';
import { SERVICES_INDEX, SERVICE_PAGE_WORDS } from '../content/pages';

export default function ServicesIndexPage() {
  return (
    <PageShell
      eyebrow={SERVICES_INDEX.eyebrow}
      title={SERVICES_INDEX.title}
      lede={SERVICES_INDEX.lede}
      meta={{ ...SERVICES_INDEX.seo, path: '/services' }}
    >
      <Section>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <li key={pillar.slug} className="flex">
              <GlowCard as="div" to={pillarPath(pillar.slug)} className="w-full">
                <div className="flex h-full flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-muted">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-cyan">
                      <PillarIcon name={pillar.icon} className="size-6" />
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-fg">{pillar.name}</h2>
                  <p className="flex-1 text-[15px] leading-relaxed text-muted">{pillar.teaser}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-cyan">
                    {SERVICES_INDEX.readMore}
                    <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  </span>
                </div>
              </GlowCard>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand
        heading={SERVICE_PAGE_WORDS.ctaHeading}
        body={SERVICE_PAGE_WORDS.ctaBody}
        label={SERVICE_PAGE_WORDS.ctaLabel}
      />
    </PageShell>
  );
}
