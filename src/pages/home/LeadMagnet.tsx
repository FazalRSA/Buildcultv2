import { GlowCard, LeadForm, Section } from '../../components/ui';
import { LEAD_MAGNET } from '../../content/home';
import { TextLink } from './TextLink';

export function LeadMagnet() {
  return (
    <Section bordered className="grid-lines">
      <GlowCard>
        <div className="grid items-center gap-8 sm:p-4 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-4">
            <p className="eyebrow">{LEAD_MAGNET.eyebrow}</p>
            <h2 className="h-display text-balance text-3xl text-fg sm:text-4xl">{LEAD_MAGNET.headline}</h2>
            <p className="max-w-[55ch] leading-relaxed text-muted">{LEAD_MAGNET.body}</p>
          </div>
          <div className="min-w-0 space-y-2">
            <LeadForm
              source="ai-policy-blueprint"
              layout="inline"
              submitLabel={LEAD_MAGNET.submitLabel}
              successText={LEAD_MAGNET.successText}
            />
            <TextLink to="/resources#blueprints" tone="plain">
              {LEAD_MAGNET.moreLabel}
            </TextLink>
          </div>
        </div>
      </GlowCard>
    </Section>
  );
}
