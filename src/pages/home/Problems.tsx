import { MousePointerClick, ShieldAlert, Unplug } from 'lucide-react';
import { GlowCard, Section, SectionHeader } from '../../components/ui';
import { PROBLEMS, type ProblemItem } from '../../content/home';
import { pillarPath } from '../../content/pillars';
import { TextLink } from './TextLink';

const ICONS = { Unplug, MousePointerClick, ShieldAlert } as const satisfies Record<ProblemItem['icon'], unknown>;

export function Problems() {
  return (
    <Section bordered>
      <SectionHeader eyebrow={PROBLEMS.eyebrow} title={PROBLEMS.headline} />
      <ul className="mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
        {PROBLEMS.items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.name} className="flex">
              <GlowCard className="w-full">
              <div className="flex h-full flex-col gap-4">
                <Icon aria-hidden="true" strokeWidth={1.75} className="size-7 text-cyan" />
                <h3 className="h-display text-2xl text-fg">{item.name}</h3>
                <p className="leading-relaxed text-muted">{item.text}</p>
                <div className="mt-auto pt-2">
                  <TextLink to={pillarPath(item.pillar)}>{item.linkLabel}</TextLink>
                </div>
              </div>
              </GlowCard>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
