import { Fragment } from 'react';
import IsoShapes from '../../components/axiom/IsoShapes';
import { GlowCard, Section, SectionHeader } from '../../components/ui';
import { HOME_SECTIONS, STEPS } from '../../content/home';

export function HowWeWork() {
  return (
    <Section id="how" className="scroll-mt-20">
      <div className="flex items-center justify-between gap-10">
        <div className="max-w-4xl">
          <SectionHeader eyebrow={HOME_SECTIONS.how.eyebrow} title={HOME_SECTIONS.how.headline} />
        </div>
        <IsoShapes shape="stairs" className="hidden w-56 shrink-0 lg:block" />
      </div>
      <ol className="mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((step, index) => (
          <Fragment key={step.name}>
            <GlowCard as="li">
            <div className="h-full space-y-3 p-6">
              <p aria-hidden="true" className="font-mono text-sm text-cyan">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="h-display text-balance text-xl text-fg">{step.name}</h3>
              <p className="leading-relaxed text-muted">{step.text}</p>
            </div>
          </GlowCard>
          </Fragment>
        ))}
      </ol>
    </Section>
  );
}
