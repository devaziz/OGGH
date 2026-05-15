'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAnimatedNumber } from '@/lib/hooks/useAnimatedNumber';

type Stats = { total: number; iller: number; paydaslar: number };

const FALLBACK: Stats = { total: 0, iller: 0, paydaslar: 8 };

export function CounterCard() {
  const [stats, setStats] = useState<Stats>(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/stats', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d) setStats({ ...FALLBACK, ...d });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const total = useAnimatedNumber(stats.total);
  const iller = useAnimatedNumber(stats.iller);
  const paydaslar = useAnimatedNumber(stats.paydaslar);

  return (
    <section className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="grid gap-5 rounded-2xl border border-border bg-trust px-7 py-10 text-white md:grid-cols-3 md:px-10">
        <Cell value={total} label="Anonim katılımcı" />
        <Cell value={iller} suffix=" / 81" label="Ulaşılan il" />
        <Cell value={paydaslar} label="Paydaş STK" />
      </div>
    </section>
  );
}

function Cell({ value, label, suffix }: { value: number; label: string; suffix?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
    >
      <p className="font-display text-5xl font-semibold tracking-tight md:text-6xl">
        {value.toLocaleString('tr-TR')}
        {suffix}
      </p>
      <p className="mt-2 text-sm uppercase tracking-[0.16em] text-white/70">{label}</p>
    </motion.div>
  );
}
