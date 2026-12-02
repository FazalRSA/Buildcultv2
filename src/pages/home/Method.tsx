import { Section, SectionHeader } from '../../components/ui';
import { METHOD_TEASER } from '../../content/home';
import { PHASES } from '../../content/methodology';
import { TextLink } from './TextLink';

export function Method() {
  return (
    <Section bordered>
      <SectionHeader eyebrow={METHOD_TEASER.eyebrow} title={METHOD_TEASER.headline} lede={METHOD_TEASER.lede} />
      <ol className="mt-12 grid list-none grid-cols-1 gap-10 p-0 lg:grid-cols-4 lg:gap-6">
        {PHASES.map((phase) => (
          <li
            key={phase.weeks}
            className="relative space-y-3 border-t border-line pt-6 before:absolute before:-top-[5px] before:left-0 before:size-2.5 before:rounded-full before:bg-cyan"
          >
            <p className="font-mono text-sm text-cyan">{phase.weeks}</p>
            <h3 className="h-display text-balance text-xl text-fg">{phase.name}</h3>
            <p className="leading-relaxed text-muted">{phase.summary}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <TextLink to="/methodology">{METHOD_TEASER.linkLabel}</TextLink>
      </div>
    </Section>
  );
}
