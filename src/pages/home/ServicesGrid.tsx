import { Fragment } from 'react';
import { GlowCard, PillarIcon, Section, SectionHeader } from '../../components/ui';
import { HOME_SECTIONS } from '../../content/home';
import { PILLARS, pillarPath } from '../../content/pillars';

export function ServicesGrid() {
  return (
    <Section bordered className="bg-card">
      <SectionHeader eyebrow={HOME_SECTIONS.services.eyebrow} title={HOME_SECTIONS.services.headline} />
      <ul className="mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
        {PILLARS.map((pillar) => (
          <Fragment key={pillar.slug}>
            <GlowCard as="li" to={pillarPath(pillar.slug)}>
            <div className="h-full space-y-3 p-6">
              <PillarIcon name={pillar.icon} className="size-6 text-cyan" />
              <h3 className="h-display text-balance text-xl text-fg">{pillar.name}</h3>
              <p className="leading-relaxed text-muted">{pillar.teaser}</p>
            </div>
          </GlowCard>
          </Fragment>
        ))}
      </ul>
    </Section>
  );
}
