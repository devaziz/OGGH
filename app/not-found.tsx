import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center md:py-32">
      <p className="font-display text-xs uppercase tracking-[0.2em] text-trust">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
        Aradığın sayfayı bulamadık.
      </h1>
      <p className="mt-5 text-ink/75">
        Bağlantı eski ya da yanlış yazılmış olabilir. Ana sayfadan devam edebilirsin.
      </p>
      <Link
        href="/"
        className="focus-ring mt-8 inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft"
      >
        Ana sayfa
      </Link>
    </div>
  );
}
