'use client';

import { useCallback, useEffect } from 'react';

type Props = {
  value: number | null;
  onChange: (v: number) => void;
  min: number;
  max: number;
  minLabel: string;
  maxLabel: string;
};

export function ScaleInput({ value, onChange, min, max, minLabel, maxLabel }: Props) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      const current = value ?? Math.round((min + max) / 2);
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        onChange(Math.min(max, current + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        onChange(Math.max(min, current - 1));
      } else if (/^[0-9]$/.test(e.key)) {
        const n = parseInt(e.key, 10);
        if (e.key === '0') onChange(10);
        else if (n >= min && n <= max) onChange(n);
      }
    },
    [value, min, max, onChange],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  const steps = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  return (
    <div
      role="radiogroup"
      aria-label="1 ile 10 arasında bir değer seç"
      className="mt-8 w-full"
    >
      <div className="grid grid-cols-10 gap-1.5 sm:gap-2">
        {steps.map((n) => {
          const active = value === n;
          return (
            <button
              key={n}
              role="radio"
              aria-checked={active}
              type="button"
              onClick={() => onChange(n)}
              className={`focus-ring relative aspect-[3/4] rounded-lg border text-base font-semibold transition-all sm:text-lg ${
                active
                  ? 'border-accent bg-accent text-white shadow-soft'
                  : 'border-border bg-white/60 text-ink/80 hover:border-ink/30 hover:bg-white'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex justify-between text-xs text-muted">
        <span>{min} · {minLabel}</span>
        <span>{maxLabel} · {max}</span>
      </div>
      <p className="mt-4 text-xs text-muted">
        İpucu: ok tuşlarıyla da hareket edebilirsin.
      </p>
    </div>
  );
}
