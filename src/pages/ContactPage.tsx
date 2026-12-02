import PageShell from '../components/axiom/PageShell';
import { ButtonLink, GlowCard, LeadForm, Section } from '../components/ui';
import { CONTACT_EMAIL } from '../config';
import { CONTACT_PAGE } from '../content/pages';

export default function ContactPage() {
  return (
    <PageShell eyebrow={CONTACT_PAGE.eyebrow} title={CONTACT_PAGE.title} lede={CONTACT_PAGE.lede} meta={{ ...CONTACT_PAGE.seo, path: '/contact' }}>
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-10">
            <div className="space-y-3">
              {CONTACT_EMAIL ? (
                <>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{CONTACT_PAGE.emailLabel}</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex min-h-11 items-center break-all text-lg text-cyan underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </>
              ) : (
                <p className="max-w-[55ch] text-base leading-relaxed text-muted sm:text-lg">{CONTACT_PAGE.noEmail}</p>
              )}
            </div>
            <div className="space-y-5 border-t border-line pt-8">
              <p className="max-w-[55ch] text-base leading-relaxed text-fg sm:text-lg">{CONTACT_PAGE.auditPrompt}</p>
              <ButtonLink to="/audit">{CONTACT_PAGE.auditLabel}</ButtonLink>
            </div>
          </div>
          <GlowCard>
            <div className="space-y-6">
              <h2 className="h-display text-2xl text-fg sm:text-3xl">{CONTACT_PAGE.formHeading}</h2>
              <LeadForm
                source="contact"
                fields={['name', 'company', 'email']}
                submitLabel={CONTACT_PAGE.submitLabel}
                successText={CONTACT_PAGE.successText}
              />
            </div>
          </GlowCard>
        </div>
      </Section>
    </PageShell>
  );
}
