import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Anonimlik ve KVKK',
  description:
    'Bu platformda toplanan veriler tamamen anonimdir; IP, çerez ve kişisel kimlik bilgisi tutulmaz.',
};

const SECTIONS = [
  {
    title: 'Hangi veriler toplanır?',
    body:
      'Eğitim kademesi (lise/üniversite), il bilgisi, anket cevapları ve serbest metin alanlarında yazdığın açıklamalar. Cevaplar toplulaştırılmış düzeyde analiz edilir.',
  },
  {
    title: 'Hangi veriler toplanmaz?',
    body:
      'İsim, soyisim, e-posta, telefon, T.C. kimlik numarası, IP adresi, çerez tabanlı kimlik, cihaz parmak izi, okul adı veya bölüm. Serbest metin alanlarına yazdığın e-posta/telefon/URL otomatik olarak [gizlendi] etiketiyle değiştirilir.',
  },
  {
    title: 'Verilere kim erişebilir?',
    body:
      'Yalnızca ÇYDD Denetim ve Strateji Kurulu, özet rapor üretmek amacıyla erişebilir. Halka açık /panel sayfası, yalnızca toplulaştırılmış sayıları gösterir; bireysel kayıtlar yayınlanmaz.',
  },
  {
    title: 'Veriler ne kadar süre saklanır?',
    body:
      'Cevaplar, Gençlik Manifestosu ve diğer çıktıların yayınlanmasından sonraki 12 ay boyunca arşiv amaçlı saklanır. Bu sürenin sonunda toplulaştırılmış istatistik dışındaki ham veriler silinir.',
  },
  {
    title: 'Haklarınız',
    body:
      'Cevapların anonim toplandığı için sonradan bireysel kayıt silme talebi teknik olarak mümkün değildir — kişiyi kayda bağlayan hiçbir tanımlayıcı tutulmaz. Süreç ve kapsam hakkındaki sorularını iletişim sayfası üzerinden iletebilirsin.',
  },
];

export default function KvkkPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="font-display text-xs uppercase tracking-[0.2em] text-trust">Anonimlik</p>
      <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] md:text-5xl">
        Anonimlik ve Veri Politikası
      </h1>

      <p className="mt-8 rounded-2xl border border-trust/20 bg-trust/5 p-6 text-base leading-relaxed text-ink/85">
        Bu platformda toplanan veriler tamamen anonimdir. IP adresi, çerez tabanlı kişisel
        kimlik, e-posta, telefon veya isim toplanmaz. Cevaplar yalnızca eğitim kademesi ve
        il düzeyinde toplulaştırılmış olarak işlenir. Veriler periyodik olarak Denetim Kurulu
        tarafından doğrulanır ve SSL sertifikalı bir tünelde saklanır.
      </p>

      <div className="mt-10 space-y-4">
        {SECTIONS.map((s) => (
          <details
            key={s.title}
            className="group rounded-2xl border border-border bg-white/50 px-6 py-5 open:bg-white"
          >
            <summary className="focus-ring flex cursor-pointer list-none items-center justify-between font-display text-lg font-semibold">
              {s.title}
              <span
                aria-hidden
                className="text-2xl text-accent transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{s.body}</p>
          </details>
        ))}
      </div>

      <p className="mt-12 text-xs text-muted">
        Son güncelleme: 15 Mayıs 2026. Politika güncellendiğinde tarih bu satırda
        değişecektir.
      </p>
    </article>
  );
}
