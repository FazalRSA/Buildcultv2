import AxiomRoiCalculator from './AxiomRoiCalculator';
import AxiomGuarantee from './AxiomGuarantee';

export default function AxiomSavings() {
  return (
    <section id="savings" className="py-20 sm:py-32 bg-[#060606] border-b-4 border-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-24">
        <div className="space-y-4 max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">Show the sums</p>
          <h2 className="font-sans font-black uppercase tracking-tight text-4xl sm:text-6xl leading-[0.95]">
            What it costs now, and what it costs with agents.
          </h2>
          <p className="text-white/75 leading-relaxed">
            Change the inputs to match your operation. The people you keep are counted, the agents are counted, and nothing is left out.
          </p>
        </div>
        <AxiomRoiCalculator />
        <AxiomGuarantee />
      </div>
    </section>
  );
}
