'use client';

import type { CategoryCount } from '@/lib/panel/types';

const PALETTE = ['#D14B2F', '#2C5F7C', '#F2C14E'];

type Props = {
  items: CategoryCount[];
  emphasizeKey?: string; // büyük yüzdeyi vurgulamak için
  emphasizeLabel?: string;
};

export function DonutBreakdown({ items, emphasizeKey, emphasizeLabel }: Props) {
  const total = items.reduce((s, i) => s + i.count, 0);
  const size = 220;
  const stroke = 28;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  let offset = 0;
  const segments = items.map((item, idx) => {
    const frac = total === 0 ? 0 : item.count / total;
    const length = c * frac;
    const segment = {
      key: item.key,
      label: item.label,
      count: item.count,
      pct: total === 0 ? 0 : Math.round(frac * 100),
      color: PALETTE[idx % PALETTE.length],
      dashArray: `${length} ${c - length}`,
      dashOffset: -offset,
    };
    offset += length;
    return segment;
  });

  const featured = emphasizeKey
    ? items.find((i) => i.key === emphasizeKey)
    : items[0];
  const featuredPct =
    featured && total > 0 ? Math.round((featured.count / total) * 100) : 0;

  return (
    <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label="Mentorluk niyeti dağılımı"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="#E8E2D5"
            strokeWidth={stroke}
          />
          {segments.map((s, i) => (
            <circle
              key={s.key}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={stroke}
              strokeDasharray={s.dashArray}
              strokeDashoffset={s.dashOffset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              style={{
                transition: 'stroke-dashoffset 600ms ease, stroke-dasharray 600ms ease',
                transitionDelay: `${i * 80}ms`,
              }}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="font-display text-5xl font-semibold tracking-tight">
            %{featuredPct}
          </p>
          <p className="mt-1 max-w-[10rem] text-center text-[11px] uppercase tracking-wider text-muted">
            {emphasizeLabel ?? featured?.label}
          </p>
        </div>
      </div>

      <ul className="space-y-3">
        {segments.map((s) => (
          <li key={s.key} className="flex items-start gap-3">
            <span
              aria-hidden
              className="mt-1 inline-block h-3 w-3 shrink-0 rounded-sm"
              style={{ background: s.color }}
            />
            <div className="flex-1">
              <p className="font-medium text-ink">{s.label}</p>
              <p className="text-sm text-muted">
                <strong className="text-ink">{s.count.toLocaleString('tr-TR')}</strong>{' '}
                cevap · %{s.pct}
              </p>
            </div>
          </li>
        ))}
      </ul>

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
