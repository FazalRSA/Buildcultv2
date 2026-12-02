import PageShell from '../components/axiom/PageShell';
import { GlowCard, Section } from '../components/ui';
import { GUARANTEE_STEPS, GUARANTEE_TERMS } from '../content/axiom';
import { GUARANTEE_PAGE } from '../content/pages';

export default function GuaranteePage() {
  return (
    <PageShell eyebrow={GUARANTEE_PAGE.eyebrow} title={GUARANTEE_PAGE.title} lede={GUARANTEE_PAGE.lede} meta={{ ...GUARANTEE_PAGE.seo, path: '/guarantee' }}>
      <Section>
        <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {GUARANTEE_STEPS.map((step) => (
            <li key={step.step} className="flex">
              <GlowCard className="w-full">
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan">{step.step}</p>
                  <h2 className="h-display text-xl text-fg">{step.title}</h2>
                  <p className="text-[15px] leading-relaxed text-muted">{step.body}</p>
                </div>
              </GlowCard>
            </li>
          ))}
        </ol>
      </Section>
      <Section bordered>
        <div className="max-w-[65ch] space-y-6">
          <p className="text-[17px] leading-relaxed text-fg sm:text-lg">{GUARANTEE_TERMS.body}</p>
          <p className="rounded-md border border-line px-4 py-3 font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-cyan">
            {GUARANTEE_TERMS.draftNote}
          </p>
        </div>
      </Section>
    </PageShell>
  );
}
