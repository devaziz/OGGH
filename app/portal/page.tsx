import type { Metadata } from 'next';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dijital Nabız Portalı',
  description:
    'Lise veya üniversite kademene göre uyarlanan, anonim, üç dakikalık gençlik anketi.',
};

export default function PortalPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="inline-flex items-center gap-2 rounded-full border border-trust/30 bg-trust/5 px-3 py-1 text-xs font-medium text-trust">
        <ShieldCheck size={14} aria-hidden /> Anonim · IP loglanmaz
      </p>
      <h1 className="mt-5 font-display text-4xl font-semibold leading-tight md:text-6xl">
        Dijital Nabız Portalı
      </h1>
      <p className="mt-5 max-w-prose text-base leading-relaxed text-ink/80">
        Geleceğin aydınlığına seninle kavuşacağız. Güvenli bir okul ve eğitim için sesini
        duyurma vakti. Bu platformda kimliğin, IP adresin ve kişisel verilerin
        kaydedilmez. Sadece deneyimin ve çözüm önerin bizim için değerlidir.
      </p>

      <h2 className="mt-12 font-display text-xl font-semibold">Kademeni seç</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Link
          href="/portal/lise"
          className="focus-ring group flex flex-col rounded-2xl border border-border bg-white/60 p-7 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
            <BookOpen size={20} aria-hidden />
          </span>
          <p className="mt-5 font-display text-2xl font-semibold">Lise</p>
          <p className="mt-2 text-sm text-ink/70">
            Savunma ve Farkındalık oturumu — 9 soru, yaklaşık 3 dakika.
          </p>
          <p className="mt-4 text-sm font-medium text-accent group-hover:underline">
            Başla →
          </p>
        </Link>

        <Link
          href="/portal/universite"
          className="focus-ring group flex flex-col rounded-2xl border border-border bg-white/60 p-7 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
            <GraduationCap size={20} aria-hidden />
          </span>
          <p className="mt-5 font-display text-2xl font-semibold">Üniversite</p>
          <p className="mt-2 text-sm text-ink/70">
            Strateji ve Denetim oturumu — 6 soru, yaklaşık 2 dakika.
          </p>
          <p className="mt-4 text-sm font-medium text-accent group-hover:underline">
            Başla →
          </p>
        </Link>
      </div>

      <p className="mt-8 text-xs text-muted">
        Yanlış kademeyi seçersen istediğin zaman geri dönebilirsin. Taslak cevapların
        tarayıcı oturumun boyunca korunur; sekmeyi kapatınca da silinir.
      </p>
    </section>
  );
}
