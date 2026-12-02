import { Link } from 'react-router-dom';
import { HERO } from '../content/home';
import CompanyGraph from './axiom/CompanyGraph';

export default function Hero() {
  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 custom-grid">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-7">
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-accent">{HERO.eyebrow}</p>
          <h1 className="font-sans font-black uppercase tracking-[-0.03em] leading-[0.95] text-[2.5rem] sm:text-6xl xl:text-7xl">
            {HERO.headline}
          </h1>
          <p className="max-w-xl text-white/80 text-base sm:text-lg leading-relaxed">{HERO.lede}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="bg-white text-black px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-center hover:bg-accent hover:text-black transition-colors shadow-[4px_4px_0px_#ff3200] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {HERO.primaryCta}
            </Link>
            <a
              href="#how"
              className="border border-white/25 px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-center hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {HERO.secondaryCta}
            </a>
          </div>
        </div>
        <CompanyGraph />
      </div>
    </section>
  );
}
