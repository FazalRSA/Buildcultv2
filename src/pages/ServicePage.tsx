import { Link } from 'react-router-dom';
import PageShell from '../components/axiom/PageShell';
import { ContrastTable } from '../components/ContrastTable';
import { CtaBand, Faq, GlowCard, PillarIcon, Section, SectionHeader } from '../components/ui';
import { SITE_URL } from '../config';
import { PILLARS, pillarPath } from '../content/pillars';
import { SERVICE_PAGE_WORDS } from '../content/pages';
import type { CaseStudy, Pillar } from '../content/types';

const index = (n: number) => String(n + 1).padStart(2, '0');

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const deployment = study.kind === 'deployment';
  const blocks: Array<[string, string]> = [
    [SERVICE_PAGE_WORDS.problemLabel, study.problem],
    [SERVICE_PAGE_WORDS.buildLabel, study.build],
    [deployment ? SERVICE_PAGE_WORDS.resultLabel : SERVICE_PAGE_WORDS.holdingLabel, study.result],
  ];
  return (
    <GlowCard as="article">
      <div className="space-y-6">
        <div className="space-y-3">
          <span
            className={`inline-block rounded-md border px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] ${
              deployment ? 'border-cyan/50 text-cyan' : 'border-line text-muted'
            }`}
          >
            {deployment ? SERVICE_PAGE_WORDS.deploymentLabel : SERVICE_PAGE_WORDS.workedExampleLabel}
          </span>
          <h3 className="h-display text-2xl text-fg sm:text-3xl">{study.title}</h3>
          {!deployment && <p className="max-w-[65ch] text-sm leading-relaxed text-muted">{SERVICE_PAGE_WORDS.workedExampleNote}</p>}
        </div>
        <dl className="grid gap-6 md:grid-cols-3 md:gap-8">
          {blocks.map(([label, text]) => (
            <div key={label} className="space-y-2">
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{label}</dt>
              <dd className="text-[15px] leading-relaxed text-fg">{text}</dd>
            </div>
          ))}
        </dl>
        {study.stack.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-5">
            <span className="mr-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">{SERVICE_PAGE_WORDS.stackLabel}</span>
            <ul className="flex flex-wrap gap-2">
              {study.stack.map((tool) => (
                <li key={tool} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-fg">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </GlowCard>
  );
}

export default function ServicePage({ pillar }: { pillar: Pillar }) {
  const path = pillarPath(pillar.slug);
  const others = PILLARS.filter((item) => item.slug !== pillar.slug);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: pillar.name,
    description: pillar.seo.description,
    provider: { '@type': 'Organization', name: 'Axiom Operations' },
    url: `${SITE_URL}${path}`,
  };

  const aside = (
    <GlowCard>
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="text-cyan">
            <PillarIcon name={pillar.icon} className="size-6" />
          </span>
          <p className="eyebrow">{SERVICE_PAGE_WORDS.deliverablesHeading}</p>
        </div>
        <ol className="divide-y divide-line">
          {pillar.deliverables.map((item, n) => (
            <li key={item.title}>
              <a
                href="#deliverables"
                className="flex min-h-11 items-center gap-4 py-2 text-[15px] text-fg [@media(hover:hover)_and_(pointer:fine)]:hover:text-cyan transition-colors duration-150 ease-out-strong"
              >
                <span className="font-mono text-xs text-cyan">{index(n)}</span>
                <span>{item.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </GlowCard>
  );

  return (
    <PageShell
      eyebrow={pillar.hero.eyebrow}
      title={pillar.hero.headline}
      lede={pillar.hero.lede}
      meta={{ ...pillar.seo, path }}
      aside={aside}
    >
      <script
        type="application/ld+json"
        // "<" is escaped so no text can close the script element early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <Section>
        <div className="space-y-10">
          <SectionHeader title={SERVICE_PAGE_WORDS.contrastHeading} />
          <ContrastTable
            rows={pillar.contrast}
            caption={SERVICE_PAGE_WORDS.contrastHeading}
            oldWayLabel={SERVICE_PAGE_WORDS.oldWayLabel}
            axiomLabel={SERVICE_PAGE_WORDS.axiomLabel}
          />
        </div>
      </Section>

      <Section id="deliverables" bordered>
        <div className="space-y-10">
          <SectionHeader title={SERVICE_PAGE_WORDS.deliverablesHeading} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillar.deliverables.map((item, n) => (
              <li key={item.title} className="flex">
                <GlowCard className="w-full">
                  <div className="space-y-3">
                    <span className="font-mono text-sm text-cyan">{index(n)}</span>
                    <h3 className="h-display text-xl text-fg">{item.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </GlowCard>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section bordered>
        <div className="space-y-10">
          <SectionHeader title={SERVICE_PAGE_WORDS.caseStudyHeading} />
          <div className="space-y-6">
            {pillar.caseStudies.map((study) => (
              <div key={study.title}>
                <CaseStudyCard study={study} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section bordered>
        <div className="space-y-10">
          <SectionHeader title={SERVICE_PAGE_WORDS.faqHeading} />
          <Faq items={pillar.faq} label={SERVICE_PAGE_WORDS.faqHeading} />
        </div>
      </Section>

      <Section bordered>
        <div className="space-y-6">
          <h2 className="h-display text-2xl text-fg">{SERVICE_PAGE_WORDS.otherServicesHeading}</h2>
          <nav aria-label={SERVICE_PAGE_WORDS.otherServicesHeading}>
            <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={pillarPath(item.slug)}
                    className="flex min-h-11 items-center gap-3 py-2 text-[15px] text-fg transition-colors duration-150 ease-out-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-cyan"
                  >
                    <span className="text-cyan">
                      <PillarIcon name={item.icon} />
                    </span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>

      <CtaBand heading={SERVICE_PAGE_WORDS.ctaHeading} body={SERVICE_PAGE_WORDS.ctaBody} label={SERVICE_PAGE_WORDS.ctaLabel} to="/audit" />
    </PageShell>
  );
}
