import { Link } from 'react-router-dom';
import IsoShapes from './IsoShapes';
import { SERVICES } from '../../content/axiom';
import { CLOSING, EVERYWHERE, FAQ, HIRING, INDUSTRIES, MISTAKES, PROOF, STEPS } from '../../content/home';

const wrap = 'max-w-7xl mx-auto px-5 sm:px-8 lg:px-10';
const eyebrow = 'font-mono text-[11px] uppercase tracking-[0.25em] text-accent';
const h2 = 'font-sans font-black uppercase tracking-tight text-3xl sm:text-5xl leading-[0.98]';

export function Proof() {
  return (
    <section aria-labelledby="proof-heading" className="py-20 sm:py-28 border-y-4 border-white bg-[#060606]">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10 lg:gap-16 items-end`}>
        <div className="space-y-5 max-w-3xl">
          <p className={eyebrow}>{PROOF.eyebrow}</p>
          <h2 id="proof-heading" className={h2}>{PROOF.headline}</h2>
          <p className="text-white/80 text-base sm:text-lg leading-relaxed">{PROOF.body}</p>
        </div>
        <dl className="space-y-6">
          {PROOF.stats.map((stat) => (
            <div key={stat.label} className="border-l-4 border-accent pl-5">
              <dd className="font-sans font-black text-6xl sm:text-7xl leading-none">{stat.value}</dd>
              <dt className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-white/75">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function HowWeWork() {
  return (
    <section id="how" aria-labelledby="how-heading" className="py-20 sm:py-28 scroll-mt-24">
      <div className={`${wrap} space-y-12`}>
        <div className="flex items-end justify-between gap-10">
          <div className="space-y-4 max-w-3xl">
            <p className={eyebrow}>How we work</p>
            <h2 id="how-heading" className={h2}>We embed in your company and build AI from the ground up.</h2>
          </div>
          <IsoShapes shape="stairs" className="hidden lg:block w-56 shrink-0" />
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/15 border border-white/15">
          {STEPS.map((step, i) => (
            <li key={step.name} className="bg-brutal-black p-6 sm:p-8 space-y-3">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="font-sans font-black uppercase tracking-tight text-xl">{step.name}</h3>
              <p className="text-white/75 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ServicesGrid() {
  return (
    <section aria-labelledby="services-heading" className="py-20 sm:py-28 bg-[#060606] border-y border-white/10">
      <div className={`${wrap} space-y-12`}>
        <div className="space-y-4 max-w-3xl">
          <p className={eyebrow}>What we build</p>
          <h2 id="services-heading" className={h2}>Four things, built around your company.</h2>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/15 border border-white/15">
          {SERVICES.map((service) => (
            <li key={service.slug} className="bg-[#060606]">
              <Link
                to={`/${service.slug}`}
                className="block h-full p-6 sm:p-8 space-y-3 hover:bg-white/[0.04] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
              >
                <h3 className="font-sans font-black uppercase tracking-tight text-xl sm:text-2xl">{service.name}</h3>
                <p className="text-white/75 leading-relaxed">{service.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Industries() {
  const all = [...INDUSTRIES.named, ...INDUSTRIES.suggested];
  return (
    <section aria-labelledby="industries-heading" className="py-20 sm:py-28">
      <div className={`${wrap} space-y-12`}>
        <div className="flex items-end justify-between gap-10">
          <div className="space-y-4 max-w-3xl">
            <p className={eyebrow}>{INDUSTRIES.eyebrow}</p>
            <h2 id="industries-heading" className={h2}>{INDUSTRIES.headline}</h2>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed">{INDUSTRIES.intro}</p>
          </div>
          <IsoShapes shape="ring" className="hidden lg:block w-48 shrink-0" />
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 border-l border-t border-white/15">
          {all.map((name) => (
            <li key={name} className="border-r border-b border-white/15 px-4 py-5 sm:px-6 font-sans font-bold uppercase tracking-tight text-sm sm:text-base">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Mistakes() {
  return (
    <section aria-labelledby="mistakes-heading" className="py-20 sm:py-28">
      <div className={`${wrap} space-y-12`}>
        <div className="flex items-end justify-between gap-10">
          <div className="space-y-4 max-w-3xl">
            <p className={eyebrow}>{MISTAKES.eyebrow}</p>
            <h2 id="mistakes-heading" className={h2}>{MISTAKES.headline}</h2>
          </div>
          <IsoShapes shape="tower" className="hidden lg:block w-40 shrink-0" />
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MISTAKES.items.map((item) => (
            <li key={item.name} className="border-t-4 border-accent pt-6 space-y-3">
              <h3 className="font-sans font-black uppercase tracking-tight text-2xl">{item.name}</h3>
              <p className="text-white/75 leading-relaxed max-w-xl">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HiringStory() {
  return (
    <section aria-labelledby="hiring-heading" className="py-20 sm:py-28 bg-[#060606] border-y border-white/10">
      <div className={`${wrap} space-y-12`}>
        <div className="space-y-4 max-w-3xl">
          <p className={eyebrow}>{HIRING.eyebrow}</p>
          <h2 id="hiring-heading" className={h2}>{HIRING.headline}</h2>
          <p className="text-white/80 text-base sm:text-lg leading-relaxed">{HIRING.intro}</p>
        </div>
        <ol className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/15 border border-white/15">
          {HIRING.steps.map((step, i) => (
            <li key={step.name} className="bg-[#060606] p-6 sm:p-8 space-y-3">
              <p className="font-mono text-xs text-accent">Step {i + 1}</p>
              <h3 className="font-sans font-black uppercase tracking-tight text-xl">{step.name}</h3>
              <p className="text-white/75 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="max-w-3xl text-white/85 text-base sm:text-lg leading-relaxed">
          {HIRING.close}{' '}
          <Link to="/talent-sourcing" className="text-accent underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {HIRING.linkLabel}
          </Link>
        </p>
      </div>
    </section>
  );
}

export function Everywhere() {
  return (
    <section aria-labelledby="everywhere-heading" className="py-20 sm:py-28">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16`}>
        <div className="space-y-4">
          <p className={eyebrow}>{EVERYWHERE.eyebrow}</p>
          <h2 id="everywhere-heading" className={h2}>{EVERYWHERE.headline}</h2>
          <IsoShapes shape="field" className="w-56 sm:w-72 pt-8" />
        </div>
        <div className="space-y-5 text-white/80 text-base sm:text-lg leading-relaxed">
          {EVERYWHERE.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  // The same questions and answers, as structured data for search and answer engines.
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  return (
    <section aria-labelledby="faq-heading" className="py-20 sm:py-28 border-t border-white/10">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16`}>
        <h2 id="faq-heading" className={h2}>Questions</h2>
        <dl className="divide-y divide-white/15 border-y border-white/15">
          {FAQ.map((item) => (
            <div key={item.q} className="py-6 space-y-2">
              <dt className="font-sans font-bold text-lg">{item.q}</dt>
              <dd className="text-white/75 leading-relaxed">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
    </section>
  );
}

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-heading" className="py-20 sm:py-28 bg-accent text-black">
      <div className={`${wrap} flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8`}>
        <div className="space-y-4 max-w-2xl">
          <h2 id="closing-heading" className="font-sans font-black uppercase tracking-tight text-4xl sm:text-6xl leading-[0.95]">{CLOSING.headline}</h2>
          <p className="text-lg leading-relaxed">{CLOSING.body}</p>
        </div>
        <Link
          to="/contact"
          className="bg-black text-white px-10 py-5 text-xs font-bold uppercase tracking-[0.18em] text-center hover:bg-white hover:text-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          {CLOSING.cta}
        </Link>
      </div>
    </section>
  );
}
