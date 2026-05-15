import { BookOpenText, ShieldAlert, Users, BarChart3 } from 'lucide-react';

const OUTPUTS = [
  {
    icon: BookOpenText,
    title: 'Gençlik Manifestosu',
    body:
      'Ulusal düzeyde çözüm önerilerini içeren ana belge. Her katılım, manifestonun bir cümlesi olabilir.',
  },
  {
    icon: ShieldAlert,
    title: 'Siber ve Fiziksel Güvenlik Rehberi',
    body:
      'Okul içi risklere karşı öğrenci, öğretmen ve rehberlik servisi için pratik protokoller.',
  },
  {
    icon: Users,
    title: 'Ebeveyn Dijital Sözlüğü',
    body:
      'Aileleri karanlık dijital alt kültürlere karşı uyaran, sade dilli bir kılavuz.',
  },
  {
    icon: BarChart3,
    title: 'Eğitim Kalitesi Endeksi',
    body:
      'STK verilerine dayalı, şeffaf okul ve sistem raporları. İl bazında karşılaştırma imkânı.',
  },
];

export function OutputCard() {
  return (
    <section className="bg-white/40 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-trust">
              Çıktılarımız
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">
              Verin somut belgelere dönüşüyor.
            </h2>
          </div>
          <span className="hidden rounded-full border border-border bg-bg px-3 py-1 text-xs text-muted md:inline">
            Veri toplandıkça yayınlanacak
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {OUTPUTS.map((o) => {
            const Icon = o.icon;
            return (
              <article
                key={o.title}
                className="group rounded-2xl border border-border bg-bg p-7 transition-colors hover:border-ink/30"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent transition-transform group-hover:-rotate-3">
                  <Icon size={20} aria-hidden />
                </div>
                <h3 className="font-display text-xl font-semibold">{o.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{o.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
