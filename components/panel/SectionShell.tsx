'use client';

import { motion } from 'framer-motion';

type Props = {
  kicker: string;
  title: string;
  finding?: string;
  meta?: string;
  children: React.ReactNode;
  empty?: boolean;
  emptyContent?: React.ReactNode;
};

export function SectionShell({
  kicker,
  title,
  finding,
  meta,
  children,
  empty,
  emptyContent,
}: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16"
    >
      <header className="mb-8 max-w-3xl">
        <p className="font-display text-xs uppercase tracking-[0.22em] text-trust">
          {kicker}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
          {title}
        </h2>
        {finding && (
          <p className="mt-4 text-base leading-relaxed text-ink/75 md:text-lg">
            {finding}
          </p>
        )}
        {meta && (
          <p className="mt-3 text-xs uppercase tracking-wider text-muted">{meta}</p>
        )}
      </header>
      <div>{empty ? emptyContent : children}</div>
    </motion.section>
  );
}
