import { Fragment } from 'react';
import IsoShapes from '../../components/axiom/IsoShapes';
import { GlowCard, Section, SectionHeader } from '../../components/ui';
import { MISTAKES } from '../../content/home';

export function Mistakes() {
  return (
    <Section bordered>
      <div className="flex items-center justify-between gap-10">
        <SectionHeader eyebrow={MISTAKES.eyebrow} title={MISTAKES.headline} />
        <IsoShapes shape="tower" className="hidden w-32 shrink-0 lg:block" />
      </div>
      <ul className="mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
        {MISTAKES.items.map((item) => (
          <Fragment key={item.name}>
            <GlowCard as="li">
            <div className="h-full space-y-3 p-6 sm:p-8">
              <h3 className="h-display text-balance text-2xl text-fg">{item.name}</h3>
              <p className="max-w-[55ch] leading-relaxed text-muted">{item.text}</p>
            </div>
          </GlowCard>
          </Fragment>
        ))}
      </ul>
    </Section>
  );
}
