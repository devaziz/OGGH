import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Proje',
  description:
    'ÇYDD bursiyerlerinin liderliğinde anonim verilerle politika önerilerine dönüşen bir gençlik girişimi.',
};

const PLAN = [
  { gun: '0. Gün', eylem: 'Teknik Kurulum ve Test Yayını', sorumlu: 'Merkez Bilişim Kurulu' },
  {
    gun: '2. Gün',
    eylem: "Linklerin Şubelere ve Paydaş STK'lara İletimi",
    sorumlu: 'Genel Merkez / ÇYDD Alsancak Şubesi',
  },
  { gun: '3–10. Gün', eylem: 'Veri Toplama ve Yerel Çalıştaylar', sorumlu: 'Şube Gençlik Birimleri' },
  { gun: '11. Gün', eylem: 'Veri Konsolidasyonu ve Taslak Rapor', sorumlu: 'Denetim ve Strateji Kurulu' },
];

const EXPECTATIONS = [
  {
    title: 'Yerel Koordinasyon',
    body:
      'Her şubede bursiyerlerden oluşan bir "Çalıştay Hazırlık Komisyonu" kurulur.',
  },
  {
    title: 'Paydaş Teması',
    body:
      "Yereldeki TEV, EÇEV, TOG ve diğer paydaş STK şubeleriyle 48 saat içinde iletişime geçilir.",
  },
  {
    title: 'Dijital Nabız Portalı',
    body:
      'Anonim risk ölçüm linki tüm lise ve üniversite gruplarına ulaştırılır.',
  },
  {
    title: 'Çalıştay Uygulaması',
    body:
      '"Yaratıcı Problem Çözme" odaklı yerel oturumlar 1 hafta içinde tamamlanır.',
  },
];

const TIMELINE = [
  { time: 'T+48 Saat', body: 'Yerel paydaş STK\'larla ilk temas ve lojistik hazırlık.' },
  { time: 'T+1 Hafta', body: 'Eş zamanlı yerel çalıştayların ve dijital veri girişlerinin tamamlanması.' },
  { time: 'T+10 Gün', body: 'Şube raporlarının portal üzerinden Strateji Kurulu\'na iletilmesi.' },
];

export default function ProjePage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
      <p className="font-display text-xs uppercase tracking-[0.2em] text-trust">Proje</p>
      <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
        Verilerle yol gösteren bir gençlik girişimi.
      </h1>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">Vizyon</h2>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-ink/80">
          ÇYDD bursiyerlerinin liderliğinde, gençlerin maruz kaldığı siber ve fiziksel
          riskleri anonim verilerle haritalandırarak somut politika önerilerine
          dönüştürmek. Akran zorbalığından siber şantaja, rehberlik servisi
          yetersizliğinden eğitim kalitesine — her bir veri noktası, manifesto
          metninin bir cümlesi olabilir.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">Yönetim Eylem Planı</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white/60">
          <table className="w-full text-left text-sm">
            <thead className="bg-bg/80 text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Gün</th>
                <th className="px-4 py-3 font-semibold">Eylem</th>
                <th className="px-4 py-3 font-semibold">Sorumlu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {PLAN.map((row) => (
                <tr key={row.gun}>
                  <td className="px-4 py-3.5 font-display text-base font-semibold text-accent">
                    {row.gun}
                  </td>
                  <td className="px-4 py-3.5 text-ink">{row.eylem}</td>
                  <td className="px-4 py-3.5 text-ink/70">{row.sorumlu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">Birimlerden beklentiler</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {EXPECTATIONS.map((e) => (
            <li
              key={e.title}
              className="rounded-2xl border border-border bg-white/50 p-6"
            >
              <p className="font-display text-lg font-semibold">{e.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{e.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">Zaman çizelgesi</h2>
        <ol className="mt-5 space-y-4 border-l-2 border-accent/30 pl-6">
          {TIMELINE.map((t) => (
            <li key={t.time}>
              <p className="font-display text-base font-semibold text-accent">{t.time}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-16 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-accent-soft/40 p-7">
        <div className="flex-1 min-w-[16rem]">
          <p className="font-display text-xl font-semibold">Sesini şimdi duyur.</p>
          <p className="mt-1 text-sm text-ink/75">
            Anonim Dijital Nabız Portalı ortalama 3 dakika sürer.
          </p>
        </div>
        <Link
          href="/portal"
          className="focus-ring inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft"
        >
          Portala git
        </Link>
      </div>
    </article>
  );
}
