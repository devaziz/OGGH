'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, FileText } from 'lucide-react';
import { useAnimatedNumber } from '@/lib/hooks/useAnimatedNumber';

type Props = {
  total: number;
  toplamIl: number;
  liseCount: number;
  uniCount: number;
};

export function HeroMetric({ total, toplamIl, liseCount, uniCount }: Props) {
  const totalAnim = useAnimatedNumber(total);
  const ilAnim = useAnimatedNumber(toplamIl);
  const liseAnim = useAnimatedNumber(liseCount);
  const uniAnim = useAnimatedNumber(uniCount);

  return (
    <section className="relative overflow-hidden">
      <div className="grain" aria-hidden />
      <div
        className="absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            'radial-gradient(50% 50% at 15% 10%, rgba(242,193,78,0.16) 0%, transparent 70%), radial-gradient(45% 50% at 90% 30%, rgba(209,75,47,0.10) 0%, transparent 70%)',
        }}
      />
      <div className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-3 py-1 text-xs font-medium text-trust"
        >
          <ShieldCheck size={14} aria-hidden /> Halka açık · toplulaştırılmış veriler
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
        >
          Gençlerin sesi,
          <br />
          <span className="text-accent">verilerle</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-6 max-w-prose text-base leading-relaxed text-ink/80 md:text-lg"
        >
          Bu sayfa, Dijital Nabız Portalı'na anonim olarak katılan gençlerin
          toplulaştırılmış cevaplarını gösterir. Bireysel kayıtlar görünmez — yalnızca
          ortalamalar, dağılımlar ve manifesto cümleleri.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-6"
        >
          <a
            href="/panel/rapor"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-5 py-2.5 text-sm font-semibold text-trust hover:bg-accent-soft/30 hover:text-accent shadow-soft transition-all"
          >
            <FileText size={16} aria-hidden /> PDF Raporu İndir
          </a>
        </motion.div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          <Tile big value={totalAnim} label="Toplam ses" />
          <Tile value={ilAnim} suffix={` / 81`} label="Ulaşılan il" />
          <Tile value={liseAnim} label="Lise" />
          <Tile value={uniAnim} label="Üniversite" />
        </div>
      </div>
    </section>
  );
}

function Tile({
  value,
  label,
  suffix,
  big,
}: {
  value: number;
  label: string;
  suffix?: string;
  big?: boolean;
}) {
  return (
    <div className={`bg-bg px-6 py-7 ${big ? 'md:px-8 md:py-10' : ''}`}>
      <p
        className={`font-display font-semibold tracking-tight ${
          big ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'
        }`}
      >
        {value.toLocaleString('tr-TR')}
        {suffix && <span className="text-muted">{suffix}</span>}
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">{label}</p>
    </div>
  );
}
