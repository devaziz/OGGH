'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grain" aria-hidden />
      <div
        className="absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            'radial-gradient(60% 50% at 20% 10%, rgba(242,193,78,0.18) 0%, transparent 70%), radial-gradient(50% 50% at 90% 30%, rgba(209,75,47,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-8 md:py-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-3 py-1 text-xs font-medium text-trust"
          >
            <ShieldCheck size={14} aria-hidden />
            Anonim · IP loglanmaz · Çerezsiz
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
          >
            Okulda Güven,
            <br />
            <span className="text-accent">Gelecekte</span> Huzur.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-6 max-w-prose text-lg leading-relaxed text-ink/80"
          >
            Geleceğin aydınlığına seninle kavuşacağız. Güvenli bir okul ve eğitim için
            sesini duyurma vakti — anonim olarak, üç dakikada.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/portal"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
            >
              Sesini Duyur
              <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              href="/proje"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink hover:border-ink/40"
            >
              Projeyi Tanı
            </Link>
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div className="relative rounded-2xl border border-border bg-white/60 p-7 shadow-soft">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-trust">
              Gençlik Manifestosu
            </p>
            <blockquote className="mt-4 font-display text-2xl leading-snug md:text-3xl">
              “Güvenliğimiz pazarlık konusu değil. Rehberlik servisi bir oda
              değil, gerçekten ulaşılabilir bir alandır.”
            </blockquote>
            <p className="mt-5 text-sm text-muted">
              — Manifestoya katılan anonim lise öğrencisi, taslak madde.
            </p>
          </div>

          <div className="absolute -bottom-6 -right-4 hidden rounded-xl bg-highlight px-4 py-3 text-xs font-semibold text-ink shadow-soft md:block">
            Cevaplar isimsiz · toplulaştırılmış olarak işlenir
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
