import PageShell from '../components/axiom/PageShell';
import { CtaBand, GlowCard, Section } from '../components/ui';
import { ENGAGEMENTS, PRICING_NOTE } from '../content/axiom';
import { PRICING_PAGE as P, SERVICE_PAGE_WORDS as W } from '../content/pages';

export default function PricingPage() {
  return (
    <PageShell eyebrow={P.eyebrow} title={P.title} lede={P.lede} meta={{ ...P.seo, path: '/pricing' }}>
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {ENGAGEMENTS.map((engagement) => (
            <li key={engagement.name} className="flex">
              <GlowCard className="w-full">
                <div className="flex h-full flex-col gap-4">
                  <h2 className="font-display text-xl font-bold tracking-[-0.04em] text-fg">{engagement.name}</h2>
                  <p className="text-[15px] leading-relaxed text-muted">{engagement.includes}</p>
                  <p className="mt-auto border-t border-line pt-4 font-mono text-sm text-muted">{PRICING_NOTE}</p>
                </div>
              </GlowCard>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand heading={W.ctaHeading} body={W.ctaBody} label={W.ctaLabel} />
    </PageShell>
  );
}
