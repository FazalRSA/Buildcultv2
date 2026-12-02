import { Check } from 'lucide-react';
import PageShell from '../components/axiom/PageShell';
import { IntakeForm } from '../components/IntakeForm';
import { GlowCard, Section, SectionHeader } from '../components/ui';
import { METHODOLOGY_PAGE, PHASES } from '../content/methodology';

const phaseId = (n: number) => `phase-${n + 1}`;

export default function MethodologyPage() {
  return (
    <PageShell
      eyebrow={METHODOLOGY_PAGE.eyebrow}
      title={METHODOLOGY_PAGE.title}
      lede={METHODOLOGY_PAGE.lede}
      meta={{ ...METHODOLOGY_PAGE.seo, path: '/methodology' }}
    >
      <Section>
        <div className="space-y-10">
          <SectionHeader title={METHODOLOGY_PAGE.phasesHeading} />

          <div className="relative">
            <nav
              aria-label={METHODOLOGY_PAGE.phasesHeading}
              className="sticky top-20 z-10 mb-10 hidden rounded-xl border border-line bg-black p-2 lg:block"
            >
              <ol className="grid grid-cols-4 gap-2">
                {PHASES.map((phase, n) => (
                  <li key={phase.weeks}>
                    <a
                      href={`#${phaseId(n)}`}
                      className="flex min-h-11 items-center gap-3 rounded-md px-3 font-mono text-xs uppercase tracking-[0.12em] text-muted transition-colors duration-150 ease-out-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-cyan"
                    >
                      <span className="text-cyan">{String(n + 1).padStart(2, '0')}</span>
                      {phase.weeks}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <ol className="relative space-y-8 pl-8 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-line">
              {PHASES.map((phase, n) => (
                <li key={phase.weeks} id={phaseId(n)} className="relative scroll-mt-40">
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-2 size-[11px] rounded-full border border-cyan bg-black shadow-[0_0_10px_rgba(0,223,216,0.5)]"
                  />
                  <div className="rounded-xl border border-line bg-card p-6 sm:p-8">
                    <p className="font-mono text-sm uppercase tracking-[0.14em] text-cyan">{phase.weeks}</p>
                    <h3 className="mt-3 max-w-[40ch] h-display text-2xl text-fg sm:text-3xl">
                      {phase.name}
                    </h3>
                    <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-muted">{phase.summary}</p>
                    <div className="mt-8 grid gap-8 md:grid-cols-2">
                      <div className="space-y-3">
                        <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{METHODOLOGY_PAGE.activitiesLabel}</h4>
                        <ul className="space-y-2.5">
                          {phase.activities.map((item) => (
                            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-fg">
                              <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-muted" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{METHODOLOGY_PAGE.outputsLabel}</h4>
                        <ul className="space-y-2.5">
                          {phase.outputs.map((item) => (
                            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-fg">
                              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-cyan" strokeWidth={2} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section bordered>
        <div className="space-y-10">
          <SectionHeader title={METHODOLOGY_PAGE.rulesHeading} />
          <ul className="grid gap-5 md:grid-cols-3">
            {METHODOLOGY_PAGE.rules.map((rule, n) => (
              <li key={rule.title} className="flex">
                <GlowCard className="w-full">
                  <div className="space-y-3">
                    <span className="font-mono text-sm text-cyan">{String(n + 1).padStart(2, '0')}</span>
                    <h3 className="h-display text-xl text-fg">{rule.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{rule.text}</p>
                  </div>
                </GlowCard>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="intake" bordered className="scroll-mt-16">
        <div className="mx-auto max-w-3xl">
          <GlowCard>
            <div className="p-0 sm:p-2">
              <IntakeForm />
            </div>
          </GlowCard>
        </div>
      </Section>
    </PageShell>
  );
}
