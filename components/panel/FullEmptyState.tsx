import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export function FullEmptyState() {
  return (
    <section className="relative overflow-hidden">
      <div className="grain" aria-hidden />
      <div
        className="absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            'radial-gradient(60% 50% at 30% 20%, rgba(242,193,78,0.18) 0%, transparent 70%), radial-gradient(40% 50% at 80% 50%, rgba(209,75,47,0.10) 0%, transparent 70%)',
        }}
      />
      <div className="mx-auto max-w-3xl px-5 py-28 text-center md:px-8 md:py-40">
        <p className="inline-flex items-center gap-2 rounded-full border border-trust/30 bg-trust/5 px-3 py-1 text-xs font-medium text-trust">
          <Sparkles size={14} aria-hidden /> Veri toplama başladı
        </p>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
          Henüz hiç sesi
          <br />
          duymadık.
        </h1>
        <p className="mt-7 text-lg leading-relaxed text-ink/80">
          İlk veri noktası senin olsun. Dijital Nabız Portalı'na anonim olarak katıl —
          paylaştığın her cevap bu sayfayı bir adım daha gerçek bir manifestoya yaklaştıracak.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/portal"
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft"
          >
            Sesini Duyur <ArrowRight size={16} aria-hidden />
          </Link>
          <Link
            href="/proje"
            className="focus-ring inline-flex items-center rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink/80"
          >
            Önce projeyi tanı
          </Link>
        </div>
      </div>
    </section>
  );
}
