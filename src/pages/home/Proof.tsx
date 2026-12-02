import { PROOF } from '../../content/home';

export function Proof() {
  return (
    <section aria-labelledby="proof-heading" className="border-y border-line bg-card py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 sm:px-8 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="min-w-0 max-w-3xl space-y-5">
          <p className="eyebrow">{PROOF.eyebrow}</p>
          <h2 id="proof-heading" className="h-display text-balance text-3xl text-fg sm:text-5xl">
            {PROOF.headline}
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">{PROOF.body}</p>
        </div>
        <dl className="space-y-6">
          {PROOF.stats.map((stat) => (
            <div key={stat.label} className="border-l-2 border-cyan pl-5">
              <dd className="h-display text-7xl text-fg sm:text-8xl">{stat.value}</dd>
              <dt className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
