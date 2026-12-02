import { GlowCard, Section, SectionHeader } from '../../components/ui';
import { AUTHORITY, DEPLOYMENTS_TEASER } from '../../content/home';
import { TextLink } from './TextLink';

export function Authority() {
  const { proof } = AUTHORITY;
  return (
    <Section bordered>
      <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="space-y-8">
          <SectionHeader eyebrow={AUTHORITY.eyebrow} title={AUTHORITY.headline} />
          <div className="space-y-4">
            {AUTHORITY.body.map((paragraph) => (
              <p key={paragraph} className="max-w-[60ch] leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <GlowCard>
          <div className="space-y-5">
            <p className="eyebrow">{proof.eyebrow}</p>
            <h3 className="h-display text-balance text-2xl text-fg sm:text-3xl">{proof.headline}</h3>
            <p className="leading-relaxed text-muted">{proof.body}</p>
            <div className="border-t border-line pt-5">
              <p className="h-display text-7xl text-fg">{proof.stat.value}</p>
              <p className="mt-1 text-sm text-muted">{proof.stat.label}</p>
            </div>
            <TextLink to="/deployments">{DEPLOYMENTS_TEASER.linkLabel}</TextLink>
          </div>
        </GlowCard>
      </div>
      <ul className="mt-14 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-3">
        {AUTHORITY.points.map((point) => (
          <li key={point.title} className="space-y-2 border-t border-line pt-5">
            <h3 className="h-display text-balance text-xl text-fg">{point.title}</h3>
            <p className="leading-relaxed text-muted">{point.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
