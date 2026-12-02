import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageShell from '../components/axiom/PageShell';
import { IntakeForm } from '../components/IntakeForm';
import { GlowCard, Section } from '../components/ui';
import { AUDIT_PAGE } from '../content/methodology';

export default function AuditPage() {
  return (
    <PageShell eyebrow={AUDIT_PAGE.eyebrow} title={AUDIT_PAGE.title} lede={AUDIT_PAGE.lede} meta={{ ...AUDIT_PAGE.seo, path: '/audit' }}>
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            <h2 className="h-display text-2xl text-fg sm:text-3xl">
              {AUDIT_PAGE.includesHeading}
            </h2>
            <ul className="space-y-4">
              {AUDIT_PAGE.includes.map((item) => (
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
              {AUDIT_PAGE.methodLinkLabel}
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
