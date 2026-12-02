import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { CtaBand } from '../components/ui';
import { CLOSING } from '../content/home';
import { SITE } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';
import { Authority } from './home/Authority';
import { Deployments } from './home/Deployments';
import { Everywhere } from './home/Everywhere';
import { Hero } from './home/Hero';
import { Hiring } from './home/Hiring';
import { LeadMagnet } from './home/LeadMagnet';
import { Method } from './home/Method';
import { Problems } from './home/Problems';
import { Questions } from './home/Questions';
import { Services } from './home/Services';

/** The few labels the homepage needs that no content file holds. */
const HOME_LABELS = {
  skipLink: 'Skip to content',
  serviceLink: 'See this service',
  faqTitle: 'Questions',
  faqLabel: 'Questions about Axiom Operations',
} as const;

export default function HomePage() {
  usePageMeta({ path: '/', description: SITE.description });

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-black"
      >
        {HOME_LABELS.skipLink}
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <Problems />
        <Services serviceLink={HOME_LABELS.serviceLink} />
        <Authority />
        <Deployments />
        <Method />
        <Hiring />
        <Everywhere />
        <LeadMagnet />
        <Questions title={HOME_LABELS.faqTitle} label={HOME_LABELS.faqLabel} />
        <CtaBand heading={CLOSING.headline} body={CLOSING.body} label={CLOSING.cta} />
      </main>
      <Footer />
    </div>
  );
}
