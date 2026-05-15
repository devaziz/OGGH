import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getServerSupabase } from '@/lib/supabase';
import { aggregate } from '@/lib/panel/aggregate';
import type { PanelData, SurveyRow } from '@/lib/panel/types';
import { HeroMetric } from '@/components/panel/HeroMetric';
import { GuvenlikNabzi } from '@/components/panel/GuvenlikNabzi';
import { TurkeyMap } from '@/components/panel/TurkeyMap';
import { HorizontalBars } from '@/components/panel/HorizontalBars';
import { Histogram } from '@/components/panel/Histogram';
import { DonutBreakdown } from '@/components/panel/DonutBreakdown';
import { ManifestoWall } from '@/components/panel/ManifestoWall';
import { SectionShell } from '@/components/panel/SectionShell';
import { EmptyState } from '@/components/panel/EmptyState';
import { FullEmptyState } from '@/components/panel/FullEmptyState';

export const runtime = 'nodejs';
export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Veriler',
  description:
    'Gençlerin Dijital Nabız Portalı\'na verdiği anonim cevapların toplulaştırılmış görünümü.',
};

async function fetchPanelData(): Promise<PanelData> {
  try {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from('survey_responses')
      .select('id, submitted_at, kademe, il, guvenlik_skor, answers, pilot')
      .order('submitted_at', { ascending: false })
      .limit(5000);

    if (error || !data) {
      return emptyData();
    }
    return aggregate(data as SurveyRow[]);
  } catch {
    return emptyData();
  }
}

function emptyData(): PanelData {
  return aggregate([]);
}

export default async function PanelPage() {
  const data = await fetchPanelData();

  if (data.total === 0) {
    return <FullEmptyState />;
  }

  return (
    <>
      <HeroMetric
        total={data.total}
        toplamIl={data.toplamIl}
        liseCount={data.lise.count}
        uniCount={data.uni.count}
      />

      {data.total < 5 && (
        <p className="mx-auto mt-10 max-w-6xl px-5 text-sm italic text-muted md:px-8">
          Henüz çok az veri var — rakamlar zamanla anlamlanacak. Bir başlangıç bu da.
        </p>
      )}

      <SectionShell
        kicker="Güvenlik nabzı"
        title="Okul ve kampüs ne kadar güvende hissettiriyor?"
        finding="1–10 ölçeğinde, lise ve üniversite ortalamaları. Tek bir sayı çoğu zaman tek bir hikâye anlatır."
      >
        <GuvenlikNabzi lise={data.lise} uni={data.uni} />
      </SectionShell>

      <SectionShell
        kicker="Türkiye nabzı"
        title="İl bazında güvenlik haritası."
        finding="Veri olmayan iller kâğıt renginde kalır — orada hâlâ duyacağımız sesler var."
      >
        <TurkeyMap harita={data.harita} />
      </SectionShell>

      <SectionShell
        kicker="Rehberlik servisi"
        title="Rehberlik servisinin yüzü."
        finding="Liseliler rehberlik servisini nasıl görüyor? 'Güvenli alan'dan 'çekince kaynağı'na uzanan yelpaze."
        meta={`Sadece lise cevapları · ${data.lise.count.toLocaleString('tr-TR')} kişi`}
        empty={data.lise.count === 0}
        emptyContent={
          <EmptyState body="Bu bölüm lise cevaplarından oluşur. İlk lise sesinin senin olmasını ister misin?" />
        }
      >
        <HorizontalBars items={data.rehberlik} accent="accent" />
      </SectionShell>

      <SectionShell
        kicker="Dijital tehdit"
        title="Tehdit nereden geliyor?"
        finding="Liseliler hangi platformlarda 'panel' şantajı veya benzeri risklerle karşılaştığını söylüyor."
        meta={`Çoklu seçim · ${data.lise.count.toLocaleString('tr-TR')} lise cevabı`}
        empty={data.lise.count === 0}
        emptyContent={
          <EmptyState body="Liseli sesler birikince burada platformların adı tek tek konuşmaya başlayacak." />
        }
      >
        <HorizontalBars items={data.platform} accent="trust" />
      </SectionShell>

      <SectionShell
        kicker="Aidiyet ve risk"
        title="Çetelere doğru itilme sebebi ne?"
        finding="Liseliler, gençleri karanlık gruplara çeken şeyin ne olduğunu söylüyor."
        meta={`Sadece lise cevapları`}
        empty={data.lise.count === 0}
        emptyContent={
          <EmptyState body="Bu soru lise oturumunda sorulur. İlk yanıtı sen ver." />
        }
      >
        <HorizontalBars items={data.aitOlma} accent="highlight" />
      </SectionShell>

      <SectionShell
        kicker="Müfredat"
        title="Müfredat şiddete hazırlıyor mu?"
        finding="Üniversite öğrencileri, müfredatın şiddet önleme ve yaşam becerileri konusundaki yeterliliğini puanlıyor."
        meta={`Sadece üniversite cevapları · ortalama ${
          data.uni.ortMufredat !== null ? data.uni.ortMufredat.toFixed(1) : '–'
        }/10`}
        empty={data.uni.count === 0}
        emptyContent={
          <EmptyState body="Bu bölüm üniversite cevaplarından oluşur. Üniversite versiyonunu paylaşmak ister misin?" />
        }
      >
        <Histogram
          values={data.mufredatHistogram}
          minLabel="Hiç yeterli değil"
          maxLabel="Tamamen yeterli"
          accent="trust"
        />
      </SectionShell>

      <SectionShell
        kicker="Mentorluk"
        title="Üniversiteliler dijital yol arkadaşlığına hazır mı?"
        finding="Üniversite gönüllüleri ortaöğretimdeki gençlere mentorluk yapmaya ne kadar açık?"
        meta={`Sadece üniversite cevapları · ${data.uni.count.toLocaleString('tr-TR')} kişi`}
        empty={data.uni.count === 0}
        emptyContent={
          <EmptyState body="Mentorluk niyeti üniversite oturumunda toplanır. İlk cevap senin olabilir." />
        }
      >
        <DonutBreakdown
          items={data.mentorluk}
          emphasizeKey="evet_egitim"
          emphasizeLabel="Eğitim alarak mentorluk"
        />
      </SectionShell>

      <SectionShell
        kicker="Sistem reformu"
        title="Liyakat ve güvenlik için ilk adım ne?"
        finding="Üniversiteliler, eğitimde sistemsel reform için hangi başlığın öncelikli olduğunu söylüyor."
        meta="Çoklu seçim"
        empty={data.uni.count === 0}
        emptyContent={
          <EmptyState body="Reform önceliklerini görmek için üniversite oturumundan veri lazım." />
        }
      >
        <HorizontalBars items={data.reform} accent="accent" />
      </SectionShell>

      <SectionShell
        kicker="Manifesto sözleri"
        title="Gençlerin tek cümlede sözleri."
        finding="Her cümle bir cevabın açık ucu — kimlik yok, sadece söz. PII otomatik olarak gizlenir."
        meta={
          data.manifesto.length > 0
            ? `Son ${data.manifesto.length} cümle gösteriliyor`
            : undefined
        }
        empty={data.manifesto.length === 0}
        emptyContent={
          <EmptyState
            body="Manifesto duvarı henüz boş. Bir cümle eklemek için en güzel zaman şimdi."
            cta="Cümleni ekle"
          />
        }
      >
        <ManifestoWall cards={data.manifesto} />
      </SectionShell>

      <section className="mx-auto mt-8 max-w-6xl px-5 pb-24 md:px-8">
        <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-border bg-accent-soft/40 p-7 md:p-10">
          <div className="flex-1 min-w-[16rem]">
            <p className="font-display text-2xl font-semibold leading-tight md:text-3xl">
              Sen de bir veri noktası ol.
            </p>
            <p className="mt-2 text-sm text-ink/75 md:text-base">
              Bu sayfadaki her sayı, kimliği gizli bir gencin sesidir.
            </p>
          </div>
          <Link
            href="/portal"
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft"
          >
            Sesini Duyur <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
