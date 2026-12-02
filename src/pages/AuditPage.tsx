import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageShell from '../components/axiom/PageShell';
import { IntakeForm } from '../components/IntakeForm';
import { GlowCard, Section } from '../components/ui';
import { AUDIT_PAGE as A } from '../content/methodology';

export default function AuditPage() {
  return (
    <PageShell eyebrow={A.eyebrow} title={A.title} lede={A.lede} meta={{ ...A.seo, path: '/audit' }}>
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-fg sm:text-3xl">
              {A.includesHeading}
            </h2>
            <ul className="space-y-4">
              {A.includes.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-fg">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-cyan" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/methodology"
              className="inline-flex min-h-11 items-center text-cyan underline underline-offset-4"
            >
              {A.methodLinkLabel}
            </Link>
          </div>
          <GlowCard>
            <IntakeForm />
          </GlowCard>
        </div>
      </Section>
    </PageShell>
  );
}
