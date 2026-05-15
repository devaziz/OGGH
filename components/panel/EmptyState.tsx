import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function EmptyState({
  body,
  cta = 'Portala git',
  href = '/portal',
}: {
  body: string;
  cta?: string;
  href?: string;
}) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-border bg-white/40 p-8 md:flex-row md:items-center md:justify-between">
      <p className="max-w-2xl text-base leading-relaxed text-ink/70">{body}</p>
      <Link
        href={href}
        className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent"
      >
        {cta} <ArrowRight size={14} aria-hidden />
      </Link>
    </div>
  );
}
