import { useId, useState } from 'react';
import { calculateDeflectionSavings, type DeflectionInput } from '../lib/axiomRoi';

export const DEFAULT_INPUT: DeflectionInput = {
  seats: 100,
  costPerSeatZAR: 33000,
  deflectionRate: 0.6,
  contactsPerSeatPerMonth: 400,
  minutesPerContact: 6,
  aiCostPerMinuteUSD: 0.12,
  zarPerUSD: 18,
};

const zar = new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 });
const percent = new Intl.NumberFormat('en-ZA', { style: 'percent', maximumFractionDigits: 0 });

interface SliderProps {
  id: string;
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}

function Slider({ id, label, hint, value, min, max, step, display, onChange }: SliderProps) {
  const hintId = `${id}-hint`;
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
          {label}
        </label>
        <span className="font-mono text-sm font-bold text-white">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-describedby={hintId}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#ff3200] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff3200]"
      />
      <p id={hintId} className="text-xs text-white/55 leading-relaxed">
        {hint}
      </p>
    </div>
  );
}

export default function AxiomRoiCalculator() {
  const [input, setInput] = useState<DeflectionInput>(DEFAULT_INPUT);
  const headingId = useId();
  const result = calculateDeflectionSavings(input);
  const update = (key: keyof DeflectionInput) => (value: number) => setInput((prev) => ({ ...prev, [key]: value }));

  return (
    <section aria-labelledby={headingId} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
      <div className="space-y-7">
        <h3 id={headingId} className="font-sans font-black uppercase tracking-tight text-2xl sm:text-3xl">
          Contact centre, side by side
        </h3>
        <Slider
          id="axiom-seats"
          label="Human seats in scope"
          hint="People handling inbound contacts today."
          value={input.seats}
          min={1}
          max={500}
          step={1}
          display={`${input.seats}`}
          onChange={update('seats')}
        />
        <Slider
          id="axiom-cost"
          label="Fully loaded cost per seat"
          hint="Salary, benefits, premises, equipment and management, per seat per month. The default is a conservative starting point. Replace it with your own figure."
          value={input.costPerSeatZAR}
          min={10000}
          max={80000}
          step={1000}
          display={zar.format(input.costPerSeatZAR)}
          onChange={update('costPerSeatZAR')}
        />
        <Slider
          id="axiom-deflection"
          label="Contacts resolved by agents"
          hint="The share of contacts handled end to end by agents. The rest stay with people, and that cost is counted."
          value={input.deflectionRate}
          min={0.3}
          max={0.9}
          step={0.01}
          display={percent.format(input.deflectionRate)}
          onChange={update('deflectionRate')}
        />
        <Slider
          id="axiom-contacts"
          label="Contacts per seat per month"
          hint="Inbound contacts each seat handles in a month."
          value={input.contactsPerSeatPerMonth}
          min={50}
          max={1000}
          step={10}
          display={`${input.contactsPerSeatPerMonth}`}
          onChange={update('contactsPerSeatPerMonth')}
        />
        <Slider
          id="axiom-minutes"
          label="Minutes per contact"
          hint="Average handling time for a contact that an agent resolves."
          value={input.minutesPerContact}
          min={1}
          max={20}
          step={0.5}
          display={`${input.minutesPerContact} min`}
          onChange={update('minutesPerContact')}
        />
        <Slider
          id="axiom-ai-cost"
          label="Agent cost per minute (USD)"
          hint="All-in cost of an AI agent per minute: platform, model, voice and telephony. Vendor prices vary."
          value={input.aiCostPerMinuteUSD}
          min={0.05}
          max={0.3}
          step={0.01}
          display={`$${input.aiCostPerMinuteUSD.toFixed(2)}`}
          onChange={update('aiCostPerMinuteUSD')}
        />
        <Slider
          id="axiom-fx"
          label="Exchange rate (ZAR per USD)"
          hint="An assumption used to convert agent costs into rand. Update it to the current rate."
          value={input.zarPerUSD}
          min={10}
          max={30}
          step={0.1}
          display={input.zarPerUSD.toFixed(1)}
          onChange={update('zarPerUSD')}
        />
      </div>

      <div aria-live="polite" aria-atomic="true" className="border border-white/15 bg-white/[0.03] p-6 sm:p-8 space-y-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">Projected net saving, per month</p>
        <p className="font-sans font-black text-4xl sm:text-5xl tracking-tight text-white">
          {zar.format(result.netMonthlySavingsZAR)}
        </p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
          <dt className="text-white/60">Annual projected saving</dt>
          <dd className="text-right font-mono text-white">{zar.format(result.annualSavingsZAR)}</dd>
          <dt className="text-white/60">Savings rate</dt>
          <dd className="text-right font-mono text-white">{percent.format(result.savingsRate)}</dd>
          <dt className="text-white/60">Current monthly cost</dt>
          <dd className="text-right font-mono text-white">{zar.format(result.baselineMonthlyZAR)}</dd>
          <dt className="text-white/60">Remaining people cost</dt>
          <dd className="text-right font-mono text-white">{zar.format(result.residualHumanMonthlyZAR)}</dd>
          <dt className="text-white/60">Agent cost</dt>
          <dd className="text-right font-mono text-white">{zar.format(result.aiMonthlyZAR)}</dd>
        </dl>
        <p className="border-t border-white/15 pt-5 text-sm text-white/75 leading-relaxed">
          {result.meetsOneThirdGuarantee
            ? 'These inputs clear the one-third guarantee threshold.'
            : 'These inputs fall short of the one-third guarantee threshold. Change the inputs, or talk to us about the scope.'}
        </p>
        <p className="text-xs text-white/50 leading-relaxed">
          A projection, not a promise. The guarantee is measured against the baseline agreed at kickoff.
        </p>
      </div>
    </section>
  );
}
