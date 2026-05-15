'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { CategoryCount } from '@/lib/panel/types';

type Props = {
  items: CategoryCount[];
  accent?: 'accent' | 'trust' | 'highlight';
  showZero?: boolean;
};

export function HorizontalBars({ items, accent = 'accent', showZero = true }: Props) {
  const reduce = useReducedMotion();
  const total = items.reduce((s, i) => s + i.count, 0);
  const visible = showZero ? items : items.filter((i) => i.count > 0);
  const max = Math.max(1, ...items.map((i) => i.count));

  const barClass =
    accent === 'trust'
      ? 'bg-trust'
      : accent === 'highlight'
      ? 'bg-highlight'
      : 'bg-accent';

  return (
    <div className="space-y-4">
      {visible.map((item, idx) => {
        const pct = total === 0 ? 0 : (item.count / total) * 100;
        const widthPct = total === 0 ? 0 : (item.count / max) * 100;
        return (
          <div key={item.key} className="group">
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium text-ink md:text-base">
                {item.label}
              </span>
              <span className="font-display text-sm tabular-nums text-muted md:text-base">
                <strong className="font-semibold text-ink">
                  {item.count.toLocaleString('tr-TR')}
                </strong>{' '}
                · %{total === 0 ? 0 : Math.round(pct)}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-border/70">
              <motion.div
                initial={reduce ? false : { width: 0 }}
                whileInView={{ width: `${widthPct}%` }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: idx * 0.06, ease: 'easeOut' }}
                className={`h-full ${barClass}`}
              />
            </div>
          </div>
        );
      })}

      {/* SR-only data summary */}
      <dl className="sr-only">
        {items.map((i) => (
          <div key={i.key}>
            <dt>{i.label}</dt>
            <dd>{i.count}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
