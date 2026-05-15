import type { CategoryCount, IlData, ManifestoCard, PanelData, SurveyRow } from './types';

const REHBERLIK_LABELS: Record<string, string> = {
  guvenli: 'Tam Güvenli Alan',
  burokratik: 'Bürokratik Birim',
  kagit: 'Kâğıt Üzerinde',
  cekince: 'Çekince Kaynağı',
};

const PLATFORM_LABELS: Record<string, string> = {
  discord: 'Discord',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp grupları',
  instagram: 'Instagram grupları',
  hicbiri: 'Hiçbiriyle karşılaşmadım',
};

const AITOLMA_LABELS: Record<string, string> = {
  guc: 'Güçlü hissetme arzusu',
  yalnizlik: 'Yalnızlık / Anlaşılmama',
  maddi: 'Maddi vaatler veya şantaj',
};

const MENTORLUK_LABELS: Record<string, string> = {
  evet_egitim: 'Evet, eğitim alarak',
  sadece_dijital: 'Sadece dijital güvenlik',
  musait_degil: 'Şu an müsait değil',
};

const REFORM_LABELS: Record<string, string> = {
  rehberlik_yetki: 'Rehberlik birimlerinin yetkileri',
  dijital_okuryazarlik: 'Dijital okuryazarlık dersi',
  liyakat_atama: 'Liyakat odaklı atama',
};

function countSingle(
  rows: SurveyRow[],
  key: string,
  labels: Record<string, string>,
): CategoryCount[] {
  const counts: Record<string, number> = Object.fromEntries(
    Object.keys(labels).map((k) => [k, 0]),
  );
  for (const row of rows) {
    const v = row.answers?.[key];
    if (typeof v === 'string' && v in counts) counts[v] += 1;
  }
  return Object.keys(labels).map((k) => ({
    key: k,
    label: labels[k],
    count: counts[k],
  }));
}

function countMulti(
  rows: SurveyRow[],
  key: string,
  labels: Record<string, string>,
): CategoryCount[] {
  const counts: Record<string, number> = Object.fromEntries(
    Object.keys(labels).map((k) => [k, 0]),
  );
  for (const row of rows) {
    const v = row.answers?.[key];
    if (Array.isArray(v)) {
      for (const item of v) {
        if (typeof item === 'string' && item in counts) counts[item] += 1;
      }
    }
  }
  return Object.keys(labels).map((k) => ({
    key: k,
    label: labels[k],
    count: counts[k],
  }));
}

function mean(values: number[]): number | null {
  const valid = values.filter((v) => typeof v === 'number' && !Number.isNaN(v));
  if (valid.length === 0) return null;
  return valid.reduce((s, v) => s + v, 0) / valid.length;
}

export function aggregate(rows: SurveyRow[]): PanelData {
  const lise = rows.filter((r) => r.kademe === 'lise');
  const uni = rows.filter((r) => r.kademe === 'universite');

  // İl bazlı agregasyon
  const haritaMap = new Map<string, { skor: number[]; count: number }>();
  for (const r of rows) {
    const slot = haritaMap.get(r.il) ?? { skor: [], count: 0 };
    slot.count += 1;
    if (typeof r.guvenlik_skor === 'number') slot.skor.push(r.guvenlik_skor);
    haritaMap.set(r.il, slot);
  }
  const harita: IlData[] = Array.from(haritaMap.entries()).map(([il, slot]) => ({
    il,
    katilim: slot.count,
    ortGuvenlik: mean(slot.skor),
  }));

  // Müfredat histogramı (1-10) — sadece uni
  const mufredatHistogram = Array(10).fill(0) as number[];
  for (const r of uni) {
    const v = r.answers?.mufredatYeterlilik;
    if (typeof v === 'number' && v >= 1 && v <= 10) {
      mufredatHistogram[v - 1] += 1;
    }
  }

  // Manifesto kartları — en yeni en başta, max 60
  const manifesto: ManifestoCard[] = rows
    .filter((r) => {
      const t = r.answers?.manifestoCumlesi;
      return typeof t === 'string' && t.trim().length > 1;
    })
    .sort(
      (a, b) =>
        new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime(),
    )
    .slice(0, 60)
    .map((r) => ({
      id: r.id,
      text: String(r.answers?.manifestoCumlesi ?? '').trim(),
      kademe: r.kademe,
      il: r.il,
      submittedAt: r.submitted_at,
    }));

  return {
    total: rows.length,
    toplamIl: haritaMap.size,
    lise: {
      count: lise.length,
      ortGuvenlik: mean(
        lise.map((r) => r.guvenlik_skor).filter((v): v is number => typeof v === 'number'),
      ),
    },
    uni: {
      count: uni.length,
      ortGuvenlik: mean(
        uni.map((r) => r.guvenlik_skor).filter((v): v is number => typeof v === 'number'),
      ),
      ortMufredat: mean(
        uni
          .map((r) => r.answers?.mufredatYeterlilik)
          .filter((v): v is number => typeof v === 'number'),
      ),
    },
    harita,
    rehberlik: countSingle(lise, 'rehberlikAlgisi', REHBERLIK_LABELS),
    platform: countMulti(lise, 'dijitalTehdit', PLATFORM_LABELS),
    aitOlma: countSingle(lise, 'aitOlma', AITOLMA_LABELS),
    mufredatHistogram,
    mentorluk: countSingle(uni, 'mentorluk', MENTORLUK_LABELS),
    reform: countMulti(uni, 'sistemselReform', REFORM_LABELS),
    manifesto,
  };
}
