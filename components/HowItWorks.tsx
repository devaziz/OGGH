'use client';

import { motion } from 'framer-motion';
import { Fingerprint, ListChecks, Megaphone } from 'lucide-react';

const STEPS = [
  {
    icon: Fingerprint,
    title: 'Anonim katıl',
    body:
      'Dijital Nabız Portalı\'na gir. İsim, e-posta, IP — hiçbiri sorulmaz, kaydedilmez.',
  },
  {
    icon: ListChecks,
    title: 'Kısa soruları cevapla',
    body:
      'Lise ya da üniversite kademene göre uyarlanan, "tek soru, tek ekran" deneyimi. Ortalama 3 dakika.',
  },
  {
    icon: Megaphone,
    title: 'Sesin manifestoya dönüşsün',
    body:
      'Verin toplulaştırılmış olarak ısı haritası, manifesto cümlesi ve güvenlik rehberinin bir parçası olur.',
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div className="mb-12 max-w-2xl">
        <p className="font-display text-xs uppercase tracking-[0.2em] text-trust">
          Nasıl çalışır
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">
          Üç adımda gençlik manifestosuna ortak ol.
        </h2>
      </div>

      <ol className="grid gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-2xl border border-border bg-white/50 p-7 transition-colors hover:bg-white"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Icon size={20} aria-hidden />
              </div>
              <p className="font-display text-xs uppercase tracking-[0.18em] text-muted">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{s.body}</p>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
