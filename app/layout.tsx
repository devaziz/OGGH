import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import '@/styles/globals.css';

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://okuldaguven.vercel.app',
  ),
  title: {
    default: 'Okulda Güven, Gelecekte Huzur',
    template: '%s · Okulda Güven, Gelecekte Huzur',
  },
  description:
    'ÇYDD bursiyerlerinin liderliğinde, gençlerin sesini verilerle güçlendiren anonim manifesto platformu.',
  openGraph: {
    title: 'Okulda Güven, Gelecekte Huzur',
    description:
      'Anonim Dijital Nabız Portalı ile gençlerin sesini Gençlik Manifestosu\'na dönüştürüyoruz.',
    type: 'website',
    locale: 'tr_TR',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Okulda Güven, Gelecekte Huzur',
    description:
      'Anonim, çerezsiz, IP loglamayan gençlik manifestosu platformu.',
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};

export const viewport: Viewport = {
  themeColor: '#FAF7F2',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="font-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
        >
          Ana içeriğe atla
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
