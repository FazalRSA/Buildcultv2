import { HOME_SECTIONS } from '../content/home';

const GUARANTEE = HOME_SECTIONS.guarantee;

export default function AxiomGuarantee() {
  return (
    <section aria-labelledby="axiom-guarantee-heading" className="space-y-10">
      <div className="max-w-3xl space-y-4">
        <p className="eyebrow">{GUARANTEE.eyebrow}</p>
        <h3 id="axiom-guarantee-heading" className="h-display text-balance text-3xl text-fg sm:text-4xl">
          {GUARANTEE.headline}
        </h3>
        <p className="max-w-[65ch] leading-relaxed text-muted">{GUARANTEE.lede}</p>
      </div>
      <ol className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 xl:grid-cols-4">
        {GUARANTEE.steps.map((item) => (
          <li key={item.step} className="space-y-3 rounded-xl border border-line bg-black p-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{item.step}</p>
            <h4 className="text-lg font-semibold text-fg">{item.title}</h4>
            <p className="text-sm leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
