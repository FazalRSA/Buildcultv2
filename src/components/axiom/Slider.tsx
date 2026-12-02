import type { CSSProperties } from 'react';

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
  const fill = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-fg">
          {label}
        </label>
        <span className="shrink-0 font-mono text-sm text-cyan">{display}</span>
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
        style={{ '--fill': `${fill}%` } as CSSProperties}
        className={
          'block h-11 w-full cursor-pointer appearance-none bg-transparent ' +
          // Track with the cyan fill up to the thumb. Written out in full so Tailwind can see each class.
          '[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full ' +
          '[&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-cyan)_var(--fill),var(--color-line)_var(--fill))] ' +
          '[&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full ' +
          '[&::-moz-range-track]:bg-[linear-gradient(to_right,var(--color-cyan)_var(--fill),var(--color-line)_var(--fill))] ' +
          '[&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none ' +
          '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-cyan ' +
          '[&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 ' +
          '[&::-webkit-slider-thumb]:ease-out-strong ' +
          '[&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 ' +
          '[&::-moz-range-thumb]:border-cyan [&::-moz-range-thumb]:bg-black [&::-moz-range-thumb]:transition-transform ' +
          '[&::-moz-range-thumb]:duration-150 [&::-moz-range-thumb]:ease-out-strong ' +
          '[&:active::-webkit-slider-thumb]:scale-90 [&:active::-moz-range-thumb]:scale-90'
        }
      />
      <p id={hintId} className="text-sm leading-relaxed text-muted">
        {hint}
      </p>
    </div>
  );
}
