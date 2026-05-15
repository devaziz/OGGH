import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-bg">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-lg font-semibold">Okulda Güven, Gelecekte Huzur</p>
          <p className="mt-2 text-sm text-muted">
            ÇYDD bursiyerlerinin liderliğinde, gençlerin sesini verilerle güçlendiren bir
            manifesto platformu.
          </p>
        </div>

        <div className="text-sm">
          <p className="mb-3 font-semibold uppercase tracking-wider text-muted">Site</p>
          <ul className="space-y-2">
            <li><Link className="focus-ring hover:text-accent" href="/proje">Proje</Link></li>
            <li><Link className="focus-ring hover:text-accent" href="/portal">Dijital Nabız Portalı</Link></li>
            <li><Link className="focus-ring hover:text-accent" href="/panel">Veriler</Link></li>
            <li><Link className="focus-ring hover:text-accent" href="/kvkk">Anonimlik ve KVKK</Link></li>
            <li><Link className="focus-ring hover:text-accent" href="/iletisim">İletişim</Link></li>
          </ul>
        </div>

        <div className="text-sm text-muted">
          <p className="mb-3 font-semibold uppercase tracking-wider">Anonimlik</p>
          <p>
            Bu platformda kimlik, IP veya kişisel veri tutulmaz. Cevaplar yalnızca eğitim
            kademesi ve il düzeyinde toplulaştırılmış olarak işlenir.
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted md:px-8">
          © {new Date().getFullYear()} ÇYDD Gençlik Manifestosu Girişimi.
        </div>
      </div>
    </footer>
  );
}
