'use client';

import { motion, useReducedMotion } from 'framer-motion';

type Props = {
  values: number[]; // length 10, index 0 = score 1
  minLabel: string;
  maxLabel: string;
  accent?: 'accent' | 'trust';
};

export function Histogram({ values, minLabel, maxLabel, accent = 'trust' }: Props) {
  const reduce = useReducedMotion();
  const max = Math.max(1, ...values);
  const total = values.reduce((s, v) => s + v, 0);

  const barClass = accent === 'accent' ? 'bg-accent' : 'bg-trust';

  return (
    <div>
      <div className="grid grid-cols-10 items-end gap-1.5 sm:gap-2" style={{ height: 220 }}>
        {values.map((v, i) => {
          const h = (v / max) * 100;
          return (
            <div key={i} className="flex h-full flex-col items-center justify-end gap-2">
              <div className="font-display text-xs tabular-nums text-muted">{v}</div>
              <motion.div
                initial={reduce ? false : { height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.04, ease: 'easeOut' }}
                className={`w-full rounded-t-md ${barClass}`}
                style={{ minHeight: v > 0 ? 4 : 0 }}
              />
              <div className="font-display text-[10px] text-muted">{i + 1}</div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex justify-between text-xs text-muted">
        <span>1 · {minLabel}</span>
        <span>{maxLabel} · 10</span>
      </div>
      <p className="mt-3 text-xs text-muted">
        Toplam: <strong className="text-ink">{total.toLocaleString('tr-TR')}</strong> cevap
      </p>

      <dl className="sr-only">
        {values.map((v, i) => (
          <div key={i}>
            <dt>Skor {i + 1}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
