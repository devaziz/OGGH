import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'İletişim',
  description: 'ÇYDD Genel Merkez ve şubelerle iletişim — yakında.',
};

export default function IletisimPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-24 text-center md:px-8 md:py-32">
      <p className="font-display text-xs uppercase tracking-[0.2em] text-trust">İletişim</p>
      <h1 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
        İletişim bilgileri yakında.
      </h1>
      <p className="mt-6 text-base leading-relaxed text-ink/75">
        Genel Merkez ve şube iletişim bilgileri, Strateji Kurulu onayının ardından bu
        sayfada yayınlanacaktır. Bu süreçte projeye katkı sunmak istiyorsan, sesini şimdiden
        Dijital Nabız Portalı üzerinden duyurabilirsin.
      </p>
      <Link
        href="/portal"
        className="focus-ring mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft"
      >
        Portala git
      </Link>
    </article>
  );
}
