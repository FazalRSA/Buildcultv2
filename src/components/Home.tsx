import Navigation from './Navigation';
import Hero from './Hero';
import AxiomSavings from './AxiomSavings';
import Footer from './Footer';
import { ClosingCta, Everywhere, Faq, HiringStory, HowWeWork, Mistakes, Proof, ServicesGrid } from './axiom/HomeSections';

export default function Home() {
  return (
    <div className="min-h-screen bg-brutal-black overflow-x-hidden relative">
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <Proof />
        <HowWeWork />
        <ServicesGrid />
        <Mistakes />
        <HiringStory />
        <Everywhere />
        <AxiomSavings />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
