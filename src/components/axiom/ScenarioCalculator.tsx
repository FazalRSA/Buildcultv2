import { useId, useState } from 'react';
import { calculateDeflectionSavings, ONE_THIRD, type DeflectionInput } from '../../lib/axiomRoi';
import { Slider } from './Slider';

const zar = new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 });
const percent = new Intl.NumberFormat('en-ZA', { style: 'percent', maximumFractionDigits: 0 });

interface ScenarioCalculatorProps {
  title: string;
  blurb: string;
  defaults: DeflectionInput;
}

/** One savings calculator. The same model as the homepage one, with its own starting figures. */
export default function ScenarioCalculator({ title, blurb, defaults }: ScenarioCalculatorProps) {
  const [input, setInput] = useState<DeflectionInput>(defaults);
  const headingId = useId();
  const result = calculateDeflectionSavings(input);
  const set = (key: keyof DeflectionInput) => (value: number) => setInput((prev) => ({ ...prev, [key]: value }));
  const prefix = useId();

  return (
    <section aria-labelledby={headingId} className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="min-w-0 space-y-8">
        <div className="space-y-3">
          <h2 id={headingId} className="h-display text-3xl text-fg sm:text-4xl">{title}</h2>
          <p className="max-w-[60ch] leading-relaxed text-muted">{blurb}</p>
        </div>
        <Slider id={`${prefix}-seats`} label="Seats in scope" hint="People doing this work today." value={input.seats} min={1} max={500} step={1} display={String(input.seats)} onChange={set('seats')} />
        <Slider id={`${prefix}-cost`} label="Fully loaded cost per seat (ZAR, monthly)" hint="Salary, benefits, premises and management. Replace the default with your own figure." value={input.costPerSeatZAR} min={5000} max={150000} step={1000} display={zar.format(input.costPerSeatZAR)} onChange={set('costPerSeatZAR')} />
        <Slider id={`${prefix}-defl`} label="Share resolved by agents" hint="The share of work handled end to end by agents. The rest stays with people, and that cost is counted." value={input.deflectionRate} min={0} max={1} step={0.05} display={percent.format(input.deflectionRate)} onChange={set('deflectionRate')} />
        <Slider id={`${prefix}-contacts`} label="Items per seat per month" hint="Contacts, tasks or records each seat handles in a month." value={input.contactsPerSeatPerMonth} min={0} max={1000} step={10} display={String(input.contactsPerSeatPerMonth)} onChange={set('contactsPerSeatPerMonth')} />
        <Slider id={`${prefix}-minutes`} label="Minutes per item" hint="Average handling time for an item an agent resolves." value={input.minutesPerContact} min={0} max={30} step={0.5} display={`${input.minutesPerContact} min`} onChange={set('minutesPerContact')} />
        <Slider id={`${prefix}-ai`} label="Agent cost per minute (USD)" hint="All-in cost of an AI agent per minute. Vendor prices vary." value={input.aiCostPerMinuteUSD} min={0} max={1} step={0.01} display={`$${input.aiCostPerMinuteUSD.toFixed(2)}`} onChange={set('aiCostPerMinuteUSD')} />
        <Slider id={`${prefix}-fx`} label="Exchange rate (ZAR per USD)" hint="An assumption used to convert agent costs into rand. Update it to the current rate." value={input.zarPerUSD} min={10} max={30} step={0.1} display={input.zarPerUSD.toFixed(1)} onChange={set('zarPerUSD')} />
      </div>
      <div className="min-w-0 space-y-6 self-start rounded-xl border border-line bg-card p-6 sm:p-8 lg:sticky lg:top-24">
        <p className="eyebrow">Projected, per month</p>
        <dl className="space-y-4">
          <div className="flex justify-between gap-4"><dt className="text-muted">Today</dt><dd className="font-mono text-fg">{zar.format(result.baselineMonthlyZAR)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">People kept</dt><dd className="font-mono text-fg">{zar.format(result.residualHumanMonthlyZAR)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">Agents</dt><dd className="font-mono text-fg">{zar.format(result.aiMonthlyZAR)}</dd></div>
          <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4"><dt className="font-medium text-fg">Net saving</dt><dd className="font-mono text-2xl font-bold text-cyan">{zar.format(result.netMonthlySavingsZAR)}</dd></div>
        </dl>
        <p className="leading-relaxed text-fg">
          {percent.format(result.savingsRate)} saving, {result.meetsOneThirdGuarantee ? 'which clears' : 'which is below'} the one-third threshold of {percent.format(ONE_THIRD)}.
        </p>
        <p className="text-sm leading-relaxed text-muted">Projections, not promises. Savings are certified against a baseline you sign off.</p>
      </div>
    </section>
  );
}
