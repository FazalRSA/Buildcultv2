export interface SliderProps {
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

export function Slider({ id, label, hint, value, min, max, step, display, onChange }: SliderProps) {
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
