import PageShell from '../components/axiom/PageShell';
import { ButtonLink, GlowCard, LeadForm, Section } from '../components/ui';
import { CONTACT_EMAIL } from '../config';
import { CONTACT_PAGE as C } from '../content/pages';

export default function ContactPage() {
  return (
    <PageShell eyebrow={C.eyebrow} title={C.title} lede={C.lede} meta={{ ...C.seo, path: '/contact' }}>
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-10">
            <div className="space-y-3">
              {CONTACT_EMAIL ? (
                <>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{C.emailLabel}</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex min-h-11 items-center break-all text-lg text-cyan underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </>
              ) : (
                <p className="max-w-[55ch] text-base leading-relaxed text-muted sm:text-lg">{C.noEmail}</p>
              )}
            </div>
            <div className="space-y-5 border-t border-line pt-8">
              <p className="max-w-[55ch] text-base leading-relaxed text-fg sm:text-lg">{C.auditPrompt}</p>
              <ButtonLink to="/audit">{C.auditLabel}</ButtonLink>
            </div>
          </div>
          <GlowCard>
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-fg sm:text-3xl">{C.formHeading}</h2>
              <LeadForm
                source="contact"
                fields={['name', 'company', 'email']}
                submitLabel={C.submitLabel}
                successText={C.successText}
              />
            </div>
          </GlowCard>
        </div>
      </Section>
    </PageShell>
  );
}
