import { getServerSupabase } from '@/lib/supabase';
import { aggregate } from '@/lib/panel/aggregate';
import type { SurveyRow } from '@/lib/panel/types';
import { PrinterButton } from './PrinterButton';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function fetchReportData() {
  try {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from('survey_responses')
      .select('id, submitted_at, kademe, il, guvenlik_skor, answers, pilot')
      .order('submitted_at', { ascending: false })
      .limit(5000);

    if (error || !data) {
      return aggregate([]);
    }
    return aggregate(data as SurveyRow[]);
  } catch {
    return aggregate([]);
  }
}

export default async function ReportPage() {
  const data = await fetchReportData();
  const dateStr = new Date().toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Calculate percentages helper
  const getPercent = (count: number, total: number) => {
    if (total === 0) return '0%';
    return `${Math.round((count / total) * 100)}%`;
  };

  // Sort cities by participation
  const sortedCities = [...data.harita].sort((a, b) => b.katilim - a.katilim);

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 font-sans antialiased print:bg-white print:text-black">
      {/* 0. Top Control Bar (Hidden in Print) */}
      <div className="sticky top-0 bg-neutral-900 text-white border-b border-neutral-800 px-6 py-4 flex justify-between items-center z-50 shadow-md print:hidden">
        <div>
          <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Uzman Değerlendirme Paneli</span>
          <h1 className="text-lg font-bold text-neutral-100">Veri Analiz ve Risk Değerlendirme Raporu</h1>
        </div>
        <div className="flex items-center gap-3">
          <PrinterButton />
          <a
            href="/panel"
            className="px-4 py-2 bg-neutral-800 border border-neutral-700 text-xs font-semibold rounded-lg hover:bg-neutral-700 transition-all text-neutral-200"
          >
            Panele Geri Dön
          </a>
        </div>
      </div>

      {/* Report Container */}
      <div className="mx-auto max-w-[21cm] bg-white my-8 p-12 shadow-lg border border-neutral-200 print:my-0 print:p-0 print:shadow-none print:border-none">
        
        {/* PAGE 1: COVER PAGE */}
        <div className="flex flex-col justify-between min-h-[26cm] border-b-2 border-neutral-300 pb-8 mb-16 print:min-h-[28cm]">
          <div className="text-center pt-16">
            <div className="inline-block border border-neutral-400 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-neutral-600 mb-8">
              Resmi Değerlendirme Dokümanı
            </div>
            <h1 className="font-serif text-4xl font-extrabold tracking-tight text-neutral-800 leading-tight uppercase print:text-black">
              Okulda Güven, Gelecekte Huzur
            </h1>
            <div className="h-1 w-24 bg-red-600 mx-auto my-6"></div>
            <h2 className="text-2xl font-bold text-neutral-700 tracking-wide">
              Gençlik Nabzı Ulusal Risk Raporu
            </h2>
            <p className="mt-4 text-sm text-neutral-500 max-w-md mx-auto">
              Eğitim Kurumlarında Fiziksel ve Dijital Güvenlik Algısı, Akran Zorbalığı ve Siber Şantaj Risk Değerlendirmesi
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border border-neutral-200 p-8 bg-neutral-50 my-12">
            <div>
              <p className="text-xs uppercase text-neutral-400 font-semibold tracking-wider">Hazırlanma Tarihi</p>
              <p className="text-sm font-bold text-neutral-700">{dateStr}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-neutral-400 font-semibold tracking-wider">Veri Havuzu Limiti</p>
              <p className="text-sm font-bold text-neutral-700">En Yeni 5,000 Katılımcı</p>
            </div>
            <div className="mt-4">
              <p className="text-xs uppercase text-neutral-400 font-semibold tracking-wider">Toplam Katılımcı Ses Sayısı</p>
              <p className="text-lg font-extrabold text-neutral-800">{data.total.toLocaleString('tr-TR')} Öğrenci</p>
            </div>
            <div className="mt-4">
              <p className="text-xs uppercase text-neutral-400 font-semibold tracking-wider">Ulaşılan İl Temsiliyeti</p>
              <p className="text-lg font-extrabold text-neutral-800">{data.toplamIl} / 81 Şehir</p>
            </div>
          </div>

          <div className="text-center text-xs text-neutral-400 border-t border-neutral-100 pt-6">
            <p className="font-semibold">Çağdaş Yaşamı Destekleme Derneği Genel Merkez</p>
            <p className="mt-1">Bu rapor anonim anket verilerinin konsolide edilmesiyle otomatik olarak üretilmiştir.</p>
          </div>
        </div>

        {/* PAGE 2: EXEC SUMMARY & MAIN METRICS */}
        <div className="min-h-[26cm] border-b border-neutral-200 pb-8 mb-16 print:min-h-[28cm] break-after-page">
          <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-800 border-b border-neutral-300 pb-2 mb-6 print:text-black">
            1. Yönetici Özeti (Executive Summary)
          </h3>
          <div className="text-sm text-neutral-700 space-y-4 leading-relaxed">
            <p>
              Bu rapor, lise ve üniversite öğrencilerinin kendi eğitim ortamlarında maruz kaldıkları veya tanıklık ettikleri fiziksel, sosyal ve dijital güvenlik risklerini haritalandırmak üzere ÇYDD tarafından yürütülen <strong>"Okulda Güven, Gelecekte Huzur"</strong> dijital nabız portalı verilerini içermektedir.
            </p>
            <p>
              Toplanan tüm veriler KVKK ilkeleri ve veri gizliliği politikaları uyarınca tamamen anonimleştirilmiştir (katılımcıların IP adresi, kişisel bilgileri veya konum detayları kaydedilmemiştir). Raporda sunulan analizler, politika yapıcılar, eğitimciler, rehberlik uzmanları ve STK yetkilileri için önleyici aksiyonlar almak üzere bir karar destek rehberi niteliğindedir.
            </p>
            <p className="font-semibold text-neutral-800">
              Genel Güvenlik İklimi Özeti:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Lise Seviyesinde Güvenlik Algısı:</strong> Liselilerin okul ve okul çevresindeki genel güvenlik algısı ortalaması 10 üzerinden <span className="font-bold text-red-600">{data.lise.ortGuvenlik !== null ? data.lise.ortGuvenlik.toFixed(2) : '–'}</span> seviyesindedir. Bu skor, lise düzeyindeki gençlerin önemli bir güvenlik kaygısı taşıdığını göstermektedir.
              </li>
              <li>
                <strong>Üniversite Seviyesinde Güvenlik Algısı:</strong> Üniversite öğrencilerinin kampüs ve kampüs çevresindeki güvenlik algısı ortalaması 10 üzerinden <span className="font-bold text-neutral-800">{data.uni.ortGuvenlik !== null ? data.uni.ortGuvenlik.toFixed(2) : '–'}</span> olarak ölçülmüştür.
              </li>
              <li>
                <strong>Müfredat Yeterliliği:</strong> Üniversite öğrencileri, mevcut müfredatın şiddeti önleme ve modern yaşam becerileri kazandırmadaki yeterliliğini 10 üzerinden yalnızca <span className="font-bold text-red-600">{data.uni.ortMufredat !== null ? data.uni.ortMufredat.toFixed(2) : '–'}</span> olarak değerlendirmiştir. Bu durum köklü bir eğitim içeriği reformunun gerekliliğini göstermektedir.
              </li>
            </ul>
          </div>

          <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-800 border-b border-neutral-300 pb-2 mt-12 mb-6 print:text-black">
            2. Katılımcı Dağılım Metrikleri
          </h3>
          <table className="w-full text-left text-sm border-collapse border border-neutral-200">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
                <th className="p-3 font-semibold">Öğrenci Kademesi</th>
                <th className="p-3 font-semibold text-right">Katılımcı Sayısı</th>
                <th className="p-3 font-semibold text-right">Oran</th>
                <th className="p-3 font-semibold text-right">Ort. Güvenlik Skoru (1-10)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-neutral-200">
                <td className="p-3 font-medium">Lise Seviyesi</td>
                <td className="p-3 text-right">{data.lise.count.toLocaleString('tr-TR')}</td>
                <td className="p-3 text-right">{getPercent(data.lise.count, data.total)}</td>
                <td className="p-3 text-right font-bold text-red-600">
                  {data.lise.ortGuvenlik !== null ? data.lise.ortGuvenlik.toFixed(2) : '–'}
                </td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="p-3 font-medium">Üniversite Seviyesi</td>
                <td className="p-3 text-right">{data.uni.count.toLocaleString('tr-TR')}</td>
                <td className="p-3 text-right">{getPercent(data.uni.count, data.total)}</td>
                <td className="p-3 text-right font-bold">
                  {data.uni.ortGuvenlik !== null ? data.uni.ortGuvenlik.toFixed(2) : '–'}
                </td>
              </tr>
              <tr className="bg-neutral-50 font-bold">
                <td className="p-3">Toplam Genel Havuz</td>
                <td className="p-3 text-right">{data.total.toLocaleString('tr-TR')}</td>
                <td className="p-3 text-right">100%</td>
                <td className="p-3 text-right">
                  {meanScore(data.lise.ortGuvenlik, data.uni.ortGuvenlik).toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* PAGE 3: LISE RISK BREAKDOWN */}
        <div className="min-h-[26cm] border-b border-neutral-200 pb-8 mb-16 print:min-h-[28cm] break-after-page">
          <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-800 border-b border-neutral-300 pb-2 mb-6 print:text-black">
            3. Lise Düzeyi Risk ve Tehdit Detayları
          </h3>
          <p className="text-xs text-neutral-500 mb-6 italic">
            Bu bölümdeki analizler sadece lise düzeyinde eğitim alan {data.lise.count.toLocaleString('tr-TR')} öğrencinin beyanına dayanmaktadır.
          </p>

          <div className="space-y-8">
            {/* Rehberlik Algısı */}
            <div>
              <h4 className="text-sm font-bold text-neutral-700 uppercase tracking-wide mb-3">Rehberlik Servisi Algısı</h4>
              <table className="w-full text-left text-xs border-collapse border border-neutral-200">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
                    <th className="p-2.5 font-semibold">Algı Kategorisi</th>
                    <th className="p-2.5 font-semibold text-right">Beyan Sayısı</th>
                    <th className="p-2.5 font-semibold text-right">Oran</th>
                  </tr>
                </thead>
                <tbody>
                  {data.rehberlik.map((item) => (
                    <tr key={item.key} className="border-b border-neutral-200">
                      <td className="p-2.5 font-medium">{item.label}</td>
                      <td className="p-2.5 text-right">{item.count}</td>
                      <td className="p-2.5 text-right font-bold">{getPercent(item.count, data.lise.count)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-neutral-500 leading-normal">
                * Çekince Kaynağı ve Kâğıt Üzerinde Var oranlarının yüksekliği, rehberlik servislerinde gizlilik esaslı güven ilişkisinin yeniden inşa edilmesi gerektiğine işaret etmektedir.
              </p>
            </div>

            {/* Dijital Tehdit */}
            <div>
              <h4 className="text-sm font-bold text-neutral-700 uppercase tracking-wide mb-3">Siber Tehdit Kaynakları ve Karşılaşma Oranları</h4>
              <table className="w-full text-left text-xs border-collapse border border-neutral-200">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
                    <th className="p-2.5 font-semibold">Dijital Ortam / Platform</th>
                    <th className="p-2.5 font-semibold text-right">Karşılaşma Beyanı</th>
                    <th className="p-2.5 font-semibold text-right">Genel Liseliler İçindeki Oranı</th>
                  </tr>
                </thead>
                <tbody>
                  {data.platform.map((item) => (
                    <tr key={item.key} className="border-b border-neutral-200">
                      <td className="p-2.5 font-medium">{item.label}</td>
                      <td className="p-2.5 text-right">{item.count}</td>
                      <td className="p-2.5 text-right font-bold">{getPercent(item.count, data.lise.count)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-neutral-500 leading-normal">
                * Çoklu seçim analizi. Discord ve Telegram grupları siber zorbalık ve yasa dışı paneller / şantaj olaylarında en öne çıkan siber risk alanlarıdır.
              </p>
            </div>

            {/* Aidiyet */}
            <div>
              <h4 className="text-sm font-bold text-neutral-700 uppercase tracking-wide mb-3">Karanlık Gruplara / Çetelere Çekilme Dinamikleri</h4>
              <table className="w-full text-left text-xs border-collapse border border-neutral-200">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
                    <th className="p-2.5 font-semibold">Çekim Sebebi</th>
                    <th className="p-2.5 font-semibold text-right">Cevap Sayısı</th>
                    <th className="p-2.5 font-semibold text-right">Oran</th>
                  </tr>
                </thead>
                <tbody>
                  {data.aitOlma.map((item) => (
                    <tr key={item.key} className="border-b border-neutral-200">
                      <td className="p-2.5 font-medium">{item.label}</td>
                      <td className="p-2.5 text-right">{item.count}</td>
                      <td className="p-2.5 text-right font-bold">{getPercent(item.count, data.lise.count)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-neutral-500 leading-normal">
                * Gençlerin illegal yapılara çekilmesindeki en büyük faktörün psikososyal (Yalnızlık / Anlaşılmama) olması, koruyucu sosyal kulüplerin ve destek mekanizmalarının kritik rolünü doğrulamaktadır.
              </p>
            </div>
          </div>
        </div>

        {/* PAGE 4: UNI ANALYSIS & SYSTEM REFORMS */}
        <div className="min-h-[26cm] border-b border-neutral-200 pb-8 mb-16 print:min-h-[28cm] break-after-page">
          <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-800 border-b border-neutral-300 pb-2 mb-6 print:text-black">
            4. Üniversite Düzeyi Bulgular ve Sistemsel Reform Öncelikleri
          </h3>
          <p className="text-xs text-neutral-500 mb-6 italic">
            Bu bölümdeki analizler sadece üniversite düzeyinde eğitim alan {data.uni.count.toLocaleString('tr-TR')} öğrencinin beyanına dayanmaktadır.
          </p>

          <div className="space-y-8">
            {/* Mentorluk Kapasitesi */}
            <div>
              <h4 className="text-sm font-bold text-neutral-700 uppercase tracking-wide mb-3">Ortaöğretime 'Dijital Yol Arkadaşlığı' Mentorluk Eğilimi</h4>
              <table className="w-full text-left text-xs border-collapse border border-neutral-200">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
                    <th className="p-2.5 font-semibold">Gönüllülük Durumu</th>
                    <th className="p-2.5 font-semibold text-right">Cevap Sayısı</th>
                    <th className="p-2.5 font-semibold text-right">Oran</th>
                  </tr>
                </thead>
                <tbody>
                  {data.mentorluk.map((item) => (
                    <tr key={item.key} className="border-b border-neutral-200">
                      <td className="p-2.5 font-medium">{item.label}</td>
                      <td className="p-2.5 text-right">{item.count}</td>
                      <td className="p-2.5 text-right font-bold">{getPercent(item.count, data.uni.count)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-neutral-500 leading-normal">
                * Üniversite gençliğinin ortaöğretime akran desteği sunmaya olan yüksek eğilimi, ÇYDD bünyesinde kurulacak bir "Dijital Akran Mentorluğu" programının operasyonel olarak güçlü bir potansiyele sahip olduğunu göstermektedir.
              </p>
            </div>

            {/* Sistemsel Reformlar */}
            <div>
              <h4 className="text-sm font-bold text-neutral-700 uppercase tracking-wide mb-3">Liyakat ve Güvenlik İçin Öncelikli Adımlar</h4>
              <table className="w-full text-left text-xs border-collapse border border-neutral-200">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
                    <th className="p-2.5 font-semibold">Önerilen Reform Adımı</th>
                    <th className="p-2.5 font-semibold text-right">Seçim Sayısı</th>
                    <th className="p-2.5 font-semibold text-right">Genel Üniversiteliler İçindeki Oranı</th>
                  </tr>
                </thead>
                <tbody>
                  {data.reform.map((item) => (
                    <tr key={item.key} className="border-b border-neutral-200">
                      <td className="p-2.5 font-medium">{item.label}</td>
                      <td className="p-2.5 text-right">{item.count}</td>
                      <td className="p-2.5 text-right font-bold">{getPercent(item.count, data.uni.count)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-neutral-500 leading-normal">
                * Çoklu seçim analizi. Üniversite öğrencileri, eğitim sisteminde liyakat odaklı atamaların ve dijital okuryazarlık derslerinin müfredata entegrasyonunun en öncelikli adım olduğunu savunmaktadır.
              </p>
            </div>
          </div>
        </div>

        {/* PAGE 5: CITY LEVEL & GEOGRAPHICAL ANALYSIS */}
        <div className="min-h-[26cm] border-b border-neutral-200 pb-8 mb-16 print:min-h-[28cm] break-after-page">
          <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-800 border-b border-neutral-300 pb-2 mb-6 print:text-black">
            5. İl Bazında Katılım ve Güvenlik Dağılımı (Top 20 Şehir)
          </h3>
          <p className="text-sm text-neutral-700 mb-6">
            Aşağıdaki tablo, en yüksek katılımın gerçekleştiği ilk 20 ilin verilerini listelemektedir. Ortalamalar, 10 puan üzerinden öğrencilerin kendilerini ne kadar güvende hissettiklerini gösterir (1: Düşük Güven, 10: Yüksek Güven).
          </p>

          <table className="w-full text-left text-xs border-collapse border border-neutral-200">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
                <th className="p-2 font-semibold">Sıra</th>
                <th className="p-2 font-semibold">İl Adı</th>
                <th className="p-2 font-semibold text-right">Toplam Katılım (Ses)</th>
                <th className="p-2 font-semibold text-right">Katılım Payı %</th>
                <th className="p-2 font-semibold text-right">Ort. Güvenlik Skoru (1-10)</th>
              </tr>
            </thead>
            <tbody>
              {sortedCities.slice(0, 20).map((city, idx) => (
                <tr key={city.il} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-2 text-neutral-400 font-medium">{idx + 1}</td>
                  <td className="p-2 font-bold text-neutral-700">{city.il}</td>
                  <td className="p-2 text-right">{city.katilim}</td>
                  <td className="p-2 text-right">{getPercent(city.katilim, data.total)}</td>
                  <td className={`p-2 text-right font-bold ${city.ortGuvenlik && city.ortGuvenlik < 5.5 ? 'text-red-600' : 'text-neutral-700'}`}>
                    {city.ortGuvenlik !== null ? city.ortGuvenlik.toFixed(2) : '–'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGE 6: STUDENT MANIFESTO VOICES */}
        <div className="min-h-[26cm] border-b border-neutral-200 pb-8 mb-16 print:min-h-[28cm] break-after-page">
          <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-800 border-b border-neutral-300 pb-2 mb-6 print:text-black">
            6. Manifesto Vurguları ve Öğrenci Beyanları (Öne Çıkan Sesler)
          </h3>
          <p className="text-sm text-neutral-700 mb-6 leading-relaxed">
            Portal üzerinden öğrencilerin "Gençlik Manifestosu"nda yer alması için yazdığı ve kimliği gizli tutularak toplanan beyanlardan seçilmiş bazı ifadeler aşağıdadır:
          </p>

          <div className="space-y-6">
            {data.manifesto.slice(0, 8).map((card, idx) => (
              <div key={card.id || idx} className="border-l-4 border-red-500 pl-4 py-1.5 bg-neutral-50">
                <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider mb-1">
                  {card.kademe === 'lise' ? 'Lise Öğrencisi' : 'Üniversite Öğrencisi'} · {card.il}
                </p>
                <p className="text-sm italic text-neutral-800 font-serif leading-relaxed">
                  "{card.text}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PAGE 7: EVALUATION & NOTES */}
        <div className="min-h-[26cm] pb-8 print:min-h-[28cm]">
          <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-800 border-b border-neutral-300 pb-2 mb-6 print:text-black">
            7. Uzman Değerlendirme ve Aksiyon Planı Notları
          </h3>
          <p className="text-xs text-neutral-500 mb-8 italic">
            Bu bölüm, raporu inceleyen eğitim ve sosyoloji uzmanlarının not almaları ve eylem planı oluşturmaları amacıyla boş bırakılmıştır.
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">1. Kısa Vadeli Tedbirler (Okul/Kampüs Bazlı):</h4>
              <div className="h-28 border border-neutral-200 rounded-lg bg-neutral-50/50 print:bg-white print:border-neutral-300"></div>
            </div>
            <div className="mt-8">
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">2. Orta Vadeli Eğitim & Müfredat Önerileri (Dijital Okuryazarlık & Akran Desteği):</h4>
              <div className="h-28 border border-neutral-200 rounded-lg bg-neutral-50/50 print:bg-white print:border-neutral-300"></div>
            </div>
            <div className="mt-8">
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">3. Politika Önerileri & Kamuoyu İş Birlikleri (Kamu Kurumları & STK Seviyesi):</h4>
              <div className="h-28 border border-neutral-200 rounded-lg bg-neutral-50/50 print:bg-white print:border-neutral-300"></div>
            </div>
            <div className="mt-12 flex justify-between text-xs text-neutral-400 pt-16 border-t border-neutral-100">
              <div>
                <p className="font-bold">Değerlendiren Uzman Adı / Soyadı:</p>
                <p className="mt-6 border-b border-neutral-300 w-48"></p>
              </div>
              <div className="text-right">
                <p className="font-bold">İmza:</p>
                <p className="mt-6 border-b border-neutral-300 w-48 ml-auto"></p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function meanScore(a: number | null, b: number | null): number {
  const vals = [a, b].filter((v): v is number => typeof v === 'number');
  if (vals.length === 0) return 0;
  return vals.reduce((s, v) => s + v, 0) / vals.length;
}
