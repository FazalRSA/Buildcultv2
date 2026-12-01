const STEPS = [
  {
    step: '01. Baseline',
    title: 'We agree your starting point in writing',
    body: 'Before anything changes, we document your current cost per contact, staff count and resolution time. You sign it off.',
  },
  {
    step: '02. Deploy',
    title: 'Agents go live in stages',
    body: 'Each escalation path has a named person who owns it. Agents never take an irreversible action without human approval.',
  },
  {
    step: '03. Measure',
    title: 'Savings are tracked monthly',
    body: 'Your finance team gets a dashboard against the agreed baseline, with every agent action logged and traceable.',
  },
  {
    step: '04. Certify',
    title: 'Month 12 reports the result',
    body: 'Measured savings are compared with the agreed baseline, and the result is reported to your finance team.',
  },
];

export default function AxiomGuarantee() {
  return (
    <section aria-labelledby="axiom-guarantee-heading" className="space-y-10">
      <div className="space-y-4 max-w-3xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">How savings are measured</p>
        <h3 id="axiom-guarantee-heading" className="font-sans font-black uppercase tracking-tight text-3xl sm:text-4xl">
          Save a third in 12 months, measured against your baseline.
        </h3>
        <p className="text-white/75 leading-relaxed">
          Savings are measured against the baseline you sign off at kickoff, not against a projection.
        </p>
      </div>
      <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-white/15 border border-white/15">
        {STEPS.map((item) => (
          <li key={item.step} className="bg-[#060606] p-6 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{item.step}</p>
            <h4 className="font-sans font-bold text-lg text-white">{item.title}</h4>
            <p className="text-sm text-white/70 leading-relaxed">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
