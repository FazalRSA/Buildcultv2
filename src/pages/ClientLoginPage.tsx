import { useEffect } from 'react';
import PageShell from '../components/axiom/PageShell';
import { ButtonLink, Section } from '../components/ui';
import { CLIENT_PORTAL_URL } from '../config';
import { CLIENT_LOGIN_PAGE as L } from '../content/pages';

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
    <PageShell eyebrow={L.eyebrow} title={L.title} lede={L.lede} meta={{ ...L.seo, path: '/client-login' }}>
      <Section>
        {CLIENT_PORTAL_URL ? (
          <ButtonLink href={CLIENT_PORTAL_URL}>{L.portalLabel}</ButtonLink>
        ) : (
          <div className="max-w-[60ch] space-y-6">
            <p className="text-base leading-relaxed text-fg sm:text-lg">{L.noPortal}</p>
            <ButtonLink to="/contact" variant="secondary">
              {L.helpLabel}
            </ButtonLink>
          </div>
        )}
      </Section>
    </PageShell>
  );
}
