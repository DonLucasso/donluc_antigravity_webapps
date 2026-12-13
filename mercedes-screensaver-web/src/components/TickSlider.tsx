import type { CSSProperties } from 'react';

interface TickSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

const TICK_COUNT = 10;

export function TickSlider({ id, label, value, min, max, step, onChange }: TickSliderProps) {
  const percent = ((value - min) / (max - min)) * 100;
  const style = { '--slider-progress': `${percent}%` } as CSSProperties;

  return (
    <div className="contents">
      <label htmlFor={id} className="text-right text-[13px] font-medium text-zinc-200 pr-3">
        {label}:
      </label>
      <div className="relative flex flex-col justify-center py-1">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          style={style}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="merc-slider relative z-10"
        />
        <div
          aria-hidden="true"
          className="mt-1.5 flex w-full justify-between px-[7px] pointer-events-none"
        >
          {Array.from({ length: TICK_COUNT }).map((_, index) => (
            <span key={index} className="h-[3px] w-[3px] rounded-full bg-zinc-500/70" />
          ))}
        </div>
      </div>
      <span className="text-right text-[13px] font-mono tabular-nums text-zinc-300 pl-3">
        {value.toFixed(2)}×
      </span>
    </div>
  );
}
