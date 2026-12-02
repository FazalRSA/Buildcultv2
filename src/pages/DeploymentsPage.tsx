import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageShell from '../components/axiom/PageShell';
import { CtaBand, GlowCard, PipelineDiagram, Section } from '../components/ui';
import { DEPLOYMENTS, DEPLOYMENTS_PAGE, HOLLYWOODBETS } from '../content/deployments';
import { LIBRARY } from '../content/resources';
import { getPillar, pillarPath } from '../content/pillars';
import { SERVICE_PAGE_WORDS } from '../content/pages';

const WORDS = DEPLOYMENTS_PAGE;
const label = 'font-mono text-xs uppercase tracking-[0.16em] text-muted';

function ServiceLink({ slug }: { slug: Parameters<typeof getPillar>[0] }) {
  return (
    <p className="text-sm text-muted">
      {WORDS.serviceLabel}{' '}
      <Link
        to={pillarPath(slug)}
        className="inline-flex min-h-11 items-center gap-1.5 font-medium text-cyan underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
      >
        {getPillar(slug).name}
        <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
      </Link>
    </p>
  );
}

export default function DeploymentsPage() {
  return (
    <PageShell eyebrow={WORDS.eyebrow} title={WORDS.title} lede={WORDS.lede} meta={{ ...WORDS.seo, path: '/deployments' }}>
      <Section>
        <div className="space-y-6">
          {DEPLOYMENTS.map((deployment) => {
            const stages = LIBRARY.find((item) => item.id === deployment.id)?.stages ?? [];
            return (
              <div key={deployment.id} id={deployment.id} className="scroll-mt-28">
                <GlowCard>
                  <div className="space-y-8">
                    <h2 className="h-display text-2xl text-fg sm:text-4xl">{deployment.title}</h2>
                    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
                      <div className="space-y-2">
                        <p className={label}>{WORDS.beforeLabel}</p>
                        <p className="text-base leading-relaxed text-muted">{deployment.before}</p>
                      </div>
                      <div className="space-y-2">
                        <p className={label}>{WORDS.howLabel}</p>
                        <p className="text-base leading-relaxed text-fg">{deployment.how}</p>
                      </div>
                    </div>
                    {stages.length > 0 && (
                      <div>
                        <PipelineDiagram stages={stages} label={deployment.title} />
                      </div>
                    )}
                    <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-2">
                        <p className={label}>{WORDS.stackLabel}</p>
                        <ul className="flex flex-wrap gap-2">
                          {deployment.stack.map((tool) => (
                            <li key={tool} className="rounded-md border border-line bg-black px-2.5 py-1 font-mono text-xs text-fg">
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <ServiceLink slug={deployment.pillar} />
                    </div>
                  </div>
                </GlowCard>
              </div>
            );
          })}
        </div>
      </Section>
      <Section bordered>
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-6">
            <h2 className="h-display text-3xl text-fg sm:text-5xl">{HOLLYWOODBETS.title}</h2>
            <div className="space-y-4">
              {HOLLYWOODBETS.body.map((paragraph) => (
                <p key={paragraph} className="max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
            <ServiceLink slug={HOLLYWOODBETS.pillar} />
          </div>
          <GlowCard>
            <p className="h-display text-8xl text-cyan sm:text-9xl">{HOLLYWOODBETS.stat.value}</p>
            <p className="mt-3 text-base text-muted">{HOLLYWOODBETS.stat.label}</p>
          </GlowCard>
        </div>
      </Section>
      <CtaBand
        heading={SERVICE_PAGE_WORDS.ctaHeading}
        body={SERVICE_PAGE_WORDS.ctaBody}
        label={SERVICE_PAGE_WORDS.ctaLabel}
      />
    </PageShell>
  );
}
