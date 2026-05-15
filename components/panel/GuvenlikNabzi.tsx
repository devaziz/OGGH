'use client';

import { motion, useReducedMotion } from 'framer-motion';

type Props = {
  lise: { count: number; ortGuvenlik: number | null };
  uni: { count: number; ortGuvenlik: number | null };
};

export function GuvenlikNabzi({ lise, uni }: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card kademe="Lise" count={lise.count} value={lise.ortGuvenlik} color="accent" />
      <Card kademe="Üniversite" count={uni.count} value={uni.ortGuvenlik} color="trust" />
    </div>
  );
}

function Card({
  kademe,
  count,
  value,
  color,
}: {
  kademe: string;
  count: number;
  value: number | null;
  color: 'accent' | 'trust';
}) {
  const reduce = useReducedMotion();
  const empty = count === 0 || value === null;
  const display = empty ? 0 : value!;
  const pct = empty ? 0 : ((display - 1) / 9) * 100;

  return (
    <div className="rounded-2xl border border-border bg-white/60 p-7">
      <p className="font-display text-xs uppercase tracking-[0.18em] text-muted">
        {kademe}
      </p>
      <div className="mt-3 flex items-baseline gap-3">
        <span className="font-display text-6xl font-semibold tracking-tight md:text-7xl">
          {empty ? '–' : display.toFixed(1)}
        </span>
        <span className="text-sm text-muted">/ 10</span>
      </div>
      <p className="mt-2 text-sm text-ink/70">
        {empty
          ? 'Henüz veri yok.'
          : `${count.toLocaleString('tr-TR')} cevabın ortalaması`}
      </p>

      <div className="mt-6">
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-border">
          <motion.div
            initial={reduce ? false : { width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className={color === 'accent' ? 'h-full bg-accent' : 'h-full bg-trust'}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] uppercase tracking-wider text-muted">
          <span>1 · Hiç güvende değil</span>
          <span>Tamamen güvende · 10</span>
        </div>
      </div>
    </div>
  );
}
