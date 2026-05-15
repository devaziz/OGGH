'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { ManifestoCard } from '@/lib/panel/types';

function fontSizeForLength(n: number): string {
  if (n <= 30) return 'text-3xl leading-[1.15] md:text-4xl';
  if (n <= 80) return 'text-2xl leading-snug md:text-3xl';
  if (n <= 160) return 'text-xl leading-snug md:text-2xl';
  return 'text-base leading-relaxed md:text-lg';
}

function relativeDate(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return 'az önce';
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} dakika önce`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} saat önce`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day} gün önce`;
  const wk = Math.floor(day / 7);
  if (wk < 4) return `${wk} hafta önce`;
  const mo = Math.floor(day / 30);
  if (mo < 12) return `${mo} ay önce`;
  return `${Math.floor(day / 365)} yıl önce`;
}

export function ManifestoWall({ cards }: { cards: ManifestoCard[] }) {
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
      {cards.map((card, idx) => (
        <motion.article
          key={card.id}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: Math.min(idx * 0.03, 0.4) }}
          className="mb-5 break-inside-avoid rounded-2xl border border-border bg-white/60 p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-soft"
        >
          <Quote
            size={22}
            className="text-accent/70"
            aria-hidden
            strokeWidth={2.2}
          />
          <blockquote
            className={`mt-3 font-display text-ink ${fontSizeForLength(card.text.length)}`}
          >
            “{card.text}”
          </blockquote>
          <footer className="mt-5 flex items-center justify-between text-xs uppercase tracking-wider text-muted">
            <span>
              {card.kademe === 'lise' ? 'Lise' : 'Üniversite'} · {card.il}
            </span>
            <time dateTime={card.submittedAt}>{relativeDate(card.submittedAt)}</time>
          </footer>
        </motion.article>
      ))}
    </div>
  );
}
