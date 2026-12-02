import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { SITE } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';
import { Closing } from './home/Closing';
import { Deployments } from './home/Deployments';
import { Everywhere } from './home/Everywhere';
import { Hero } from './home/Hero';
import { HiringStory } from './home/HiringStory';
import { HowWeWork } from './home/HowWeWork';
import { Industries } from './home/Industries';
import { LeadMagnet } from './home/LeadMagnet';
import { Mistakes } from './home/Mistakes';
import { Problems } from './home/Problems';
import { Proof } from './home/Proof';
import { Questions } from './home/Questions';
import { Savings } from './home/Savings';
import { ServicesGrid } from './home/ServicesGrid';

const SKIP_LINK_LABEL = 'Skip to content';

export default function HomePage() {
  usePageMeta({ path: '/', description: SITE.description });

  return (
    <div className="min-h-screen overflow-x-clip bg-black text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-black"
      >
        {SKIP_LINK_LABEL}
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <Proof />
        <Problems />
        <HowWeWork />
        <ServicesGrid />
        <Deployments />
        <Industries />
        <Mistakes />
        <HiringStory />
        <Everywhere />
        <Savings />
        <LeadMagnet />
        <Questions />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
