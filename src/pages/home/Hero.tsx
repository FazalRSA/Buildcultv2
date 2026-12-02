import CompanyGraph from '../../components/axiom/CompanyGraph';
import { ButtonLink } from '../../components/ui';
import { HERO } from '../../content/home';
import { TextLink } from './TextLink';

/** One subtle rise per element, 60ms apart. CSS only, and off under reduced motion. */
const rise = (step: number) => ({
  className:
    'transition-[opacity,transform] duration-500 ease-out-strong starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none',
  style: { transitionDelay: `${step * 60}ms` },
});

export function Hero() {
  return (
    <section className="grid-lines">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36 lg:grid-cols-2 lg:gap-10">
        <div className="min-w-0 space-y-6">
          <p className={`eyebrow ${rise(0).className}`} style={rise(0).style}>
            {HERO.eyebrow}
          </p>
          <h1
            className={`h-display text-balance break-words text-[2.6rem] text-fg sm:text-6xl xl:text-7xl ${rise(1).className}`}
            style={rise(1).style}
          >
            {HERO.headline}
          </h1>
          <p className={`max-w-[55ch] leading-relaxed text-muted sm:text-lg ${rise(2).className}`} style={rise(2).style}>
            {HERO.lede}
          </p>
          <div
            className={`flex flex-col items-start gap-x-6 gap-y-2 pt-2 sm:flex-row sm:items-center ${rise(3).className}`}
            style={rise(3).style}
          >
            <ButtonLink to={HERO.primaryCta.to}>{HERO.primaryCta.label}</ButtonLink>
            <TextLink to={HERO.secondaryCta.to} tone="plain" className="max-w-[22rem]">
              {HERO.secondaryCta.label}
            </TextLink>
          </div>
        </div>
        <div className="min-w-0">
          <CompanyGraph />
        </div>
      </div>
    </section>
  );
}
