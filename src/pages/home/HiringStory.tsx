import { Section, SectionHeader } from '../../components/ui';
import { HIRING } from '../../content/home';
import { pillarPath } from '../../content/pillars';
import { TextLink } from './TextLink';

export function HiringStory() {
  return (
    <Section bordered className="bg-card">
      <SectionHeader eyebrow={HIRING.eyebrow} title={HIRING.headline} lede={HIRING.intro} />
      <ol className="mt-12 grid list-none grid-cols-1 gap-5 p-0 lg:grid-cols-3">
        {HIRING.steps.map((step, index) => (
          <li key={step.name} className="space-y-3 rounded-xl border border-line bg-black p-6">
            <p aria-hidden="true" className="font-mono text-sm text-cyan">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="h-display text-balance text-xl text-fg">{step.name}</h3>
            <p className="leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 max-w-[60ch] text-lg leading-relaxed text-fg sm:text-xl">{HIRING.close}</p>
      <div className="mt-4">
        <TextLink to={pillarPath('ai-recruiting-change-management')}>{HIRING.linkLabel}</TextLink>
      </div>
    </Section>
  );
}
