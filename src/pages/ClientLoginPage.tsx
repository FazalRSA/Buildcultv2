import { useEffect } from 'react';
import PageShell from '../components/axiom/PageShell';
import { ButtonLink, Section } from '../components/ui';
import { CLIENT_PORTAL_URL } from '../config';
import { CLIENT_LOGIN_PAGE } from '../content/pages';

export default function ClientLoginPage() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);

  return (
    <PageShell eyebrow={CLIENT_LOGIN_PAGE.eyebrow} title={CLIENT_LOGIN_PAGE.title} lede={CLIENT_LOGIN_PAGE.lede} meta={{ ...CLIENT_LOGIN_PAGE.seo, path: '/client-login' }}>
      <Section>
        {CLIENT_PORTAL_URL ? (
          <ButtonLink href={CLIENT_PORTAL_URL}>{CLIENT_LOGIN_PAGE.portalLabel}</ButtonLink>
        ) : (
          <div className="max-w-[60ch] space-y-6">
            <p className="text-base leading-relaxed text-fg sm:text-lg">{CLIENT_LOGIN_PAGE.noPortal}</p>
            <ButtonLink to="/contact" variant="secondary">
              {CLIENT_LOGIN_PAGE.helpLabel}
            </ButtonLink>
          </div>
        )}
      </Section>
    </PageShell>
  );
}
