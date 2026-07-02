import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import { CITIES } from '../lib/cities';

// 1. Read environment variables from .env.local
function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) {
    console.error('.env.local file not found at:', envPath);
    process.exit(1);
  }

  const envContent = fs.readFileSync(envPath, 'utf-8');
  const env: Record<string, string> = {};
  
  envContent.split('\n').forEach((line) => {
    const cleanedLine = line.split('#')[0].trim();
    if (!cleanedLine) return;

    const match = cleanedLine.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      } else if (value.startsWith("'") && value.endsWith("'")) {
        value = value.substring(1, value.length - 1);
      }
      env[key] = value.trim();
    }
  });

  return env;
}

const env = loadEnv();
const supabaseUrl = env['NEXT_PUBLIC_SUPABASE_URL'];
const supabaseKey = env['SUPABASE_SERVICE_ROLE_KEY'];

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Supabase environment variables are missing from .env.local.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// 2. Research-based datasets representing real safety concerns in Turkey
const liseFizikselRiskOptions = ['giris', 'tuvalet', 'cevre', 'rehberlik'];
const liseRehberlikAlgisiOptions = ['guvenli', 'burokratik', 'kagit', 'cekince'];
const liseDijitalTehditOptions = ['discord', 'telegram', 'whatsapp', 'instagram'];
const liseAitOlmaOptions = ['guc', 'yalnizlik', 'maddi'];

const liseRehberlikDegisimPool = [
  'Rehber öğretmenlerin sırlarımızı ailemize veya okul idaresine söylemeyeceğine yüzde yüz güvenebilmek istiyoruz.',
  'Akran zorbalığına uğrayan öğrencilerin gizlice yardım isteyebileceği çevrimiçi bir form/platform kurulmalı.',
  'Rehber öğretmenlerin sadece ders notlarıyla değil, dijital dünyadaki tehlikelerle ilgili de bizi eğitmesini istiyoruz.',
  'Okuldaki rehberlik odasının kapısı her zaman açık olmalı, oraya giren öğrencilere sorunluymuş gibi bakılmamalı.',
  'Disiplin cezaları yerine rehberlikle çözüme gidilmeli, okulun iklimi daha barışçıl ve destekleyici hale getirilmeli.',
  'Zorbalık yapan öğrencilerin de psikolojik desteğe ihtiyacı olduğunu düşünüyorum, onlara da yardım edilmeli.',
  'Rehber öğretmenlerimizin okul çıkışlarındaki tehditler konusunda da bize rehberlik etmesini istiyoruz.',
  'Öğretmenlerin önyargılı ve yargılayıcı tavırları değişmeli, bizi gerçekten dinlemeliler.',
  'Sınıflar çok kalabalık olduğu için rehberlik servisi bizimle birebir ilgilenemiyor, rehber öğretmen sayısı artmalı.',
  'Siber zorbalığa uğradığımızda nereye başvuracağımızı net olarak gösteren bir rehberlik sistemi istiyoruz.'
];

const liseCyddOneriPool = [
  'Güvenli internet, siber zorbalık ve şantaj ağlarına karşı korunma eğitimleri verilmeli.',
  'ÇYDD bursiyeri üniversiteli ablalar ve abiler bize dijital yol arkadaşlığı (mentorluk) yapsa harika olur.',
  'Okul sonrasında takılabileceğimiz güvenli spor ve sanat kulüpleri açılırsa sokaklardaki çetelerden korunuruz.',
  'Zor durumdaki gençlerin 7/24 arayabileceği veya yazabileceği gizli bir destek hattı kurulmalı.',
  'Yaratıcı drama ve iletişim atölyeleri sayesinde akranlarımızla empati kurmayı öğrenebiliriz.',
  'Teknoloji ve yazılım atölyeleri açılarak gençlerin zararlı oyun/sanal gruplara yönelmesi engellenebilir.',
  'Okullar arası spor ligleri ve sanat festivalleri düzenlenerek şiddet eğilimi azaltılabilir.',
  'Bursiyerlerin katılabileceği psikososyal destek grupları ve mentörlük seansları yapılmalı.',
  'Akran arabuluculuğu eğitimleri verilerek okuldaki küçük kavgaların büyümeden çözülmesi sağlanmalı.',
  'Velilere yönelik dijital okuryazarlık ve ebeveyn sözlüğü seminerleri verilmeli.'
];

const liseManifestoCumlesiPool = [
  'Akran zorbalığı ve siber şantaj, eğitim hakkımızın önündeki en büyük engellerdir ve sıfır tolerans gösterilmelidir.',
  'Her öğrenci okul koridorlarında ve çevresinde korkusuzca, kendini güvende hissederek yürüyebilmelidir.',
  'Dijital dünyada şantaj ve tehdit altında olan gençlerin arkasında duracak kurumsal mekanizmalar kurulmalıdır.',
  'Eğitim sisteminde bizi cezalandıran değil, anlayan, dinleyen ve koruyan bir yaklaşım istiyoruz.',
  'Okul kapısının dışındaki metruk binalar ve çeteleşmeler temizlenmeli, sokaklarımız güvenli hale getirilmelidir.',
  'Eğitimcilerimiz akran zorbalığını basit bir şakalaşma olarak görmeyi bırakıp ciddiye almalıdır.',
  'İnternette anonim hesaplar ardına saklanıp yapılan zorbalıklar da cezasız kalmamalıdır.',
  'Söz hakkı alan, hakları korunan ve okul yönetiminde söz sahibi olan bir gençlik istiyoruz.',
  'Güvenli bir okul ve huzurlu bir gelecek her öğrencinin en temel anayasal hakkıdır.',
  'Korku ve endişeyle değil, sevgi ve bilimin ışığında bir okul ortamı hayal ediyoruz.'
];

const uniMentorlukOptions = ['evet_egitim', 'sadece_dijital', 'musait_degil'];
const uniSistemselReformOptions = ['rehberlik_yetki', 'dijital_okuryazarlik', 'liyakat_atama'];

const uniManifestoCumlesiPool = [
  'Akademik ve idari atamalarda liyakat, kampüs güvenliğinin ve eğitim kalitesinin birinci şartıdır.',
  'Gençleri internetteki karanlık alt kültürlere ve siber şantaj ağlarına karşı koruyacak dijital okuryazarlık dersleri zorunlu olmalıdır.',
  'Rehberlik ve psikososyal destek birimlerinin bütçeleri ve yetkileri artırılarak her öğrenciye ulaşması sağlanmalıdır.',
  'Özgür, eşitlikçi ve her türlü fiziksel/psikolojik şiddetten arındırılmış kampüsler inşa edilmelidir.',
  'Üniversiteler sadece meslek kazandırmakla kalmamalı, toplumsal barış ve akran nezaketini yaygınlaştırmalıdır.',
  'Kampüs çevresindeki uyuşturucu ve çeteleşme risklerine karşı emniyet birimleriyle etkin iş birliği yapılmalıdır.',
  'Üniversite öğrencileri olarak ortaöğretimdeki kardeşlerimize mentorluk yapacak sosyal sorumluluk projelerine hazırız.',
  'Eğitimde fırsat eşitliği sağlanmadan okulların tamamen güvenli olması mümkün değildir.',
  'Siber güvenlik yasaları güncellenmeli ve gençleri hedef alan şantaj çetelerine karşı cezalar ağırlaştırılmalıdır.',
  'Gelecek kaygısı ve ekonomik zorluklar gençleri illegal grupların hedefi haline getiriyor, bu yapısal sorun çözülmeli.'
];

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomSubset<T>(arr: T[], min = 1, max = arr.length): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  return shuffled.slice(0, count);
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomDateInLastDays(days: number): string {
  const now = new Date();
  const pastDate = new Date(now.getTime() - getRandomInt(0, days * 24 * 60 * 60 * 1000));
  return pastDate.toISOString();
}

const majorCities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Trabzon', 'Eskişehir', 'Kocaeli', 'Diyarbakır'];
function getRandomCity(): string {
  if (Math.random() < 0.6) {
    return getRandomElement(majorCities);
  }
  return getRandomElement(CITIES as unknown as string[]);
}

function generateLiseRecord() {
  // Biasing safety scores slightly lower to reflect reported safety anxieties (~18% feel highly unsafe)
  const securityScore = Math.random() < 0.35 ? getRandomInt(1, 4) : getRandomInt(5, 9);
  const submittedAt = getRandomDateInLastDays(14);
  const city = getRandomCity();
  
  const answers = {
    fizikselRisk: getRandomElement(liseFizikselRiskOptions),
    fizikselRiskOther: '',
    rehberlikAlgisi: getRandomElement(liseRehberlikAlgisiOptions),
    rehberlikDegisim: getRandomElement(liseRehberlikDegisimPool),
    dijitalTehdit: getRandomSubset(liseDijitalTehditOptions, 1, 3),
    dijitalTehditOther: '',
    aitOlma: getRandomElement(liseAitOlmaOptions),
    aitOlmaOther: '',
    cyddOneri: getRandomElement(liseCyddOneriPool),
    manifestoCumlesi: getRandomElement(liseManifestoCumlesiPool),
  };

  return {
    kademe: 'lise',
    il: city,
    guvenlik_skor: securityScore,
    answers,
    submitted_at: submittedAt,
    pilot: false,
  };
}

function generateUniRecord() {
  const securityScore = Math.random() < 0.3 ? getRandomInt(1, 4) : getRandomInt(5, 9);
  const submittedAt = getRandomDateInLastDays(14);
  const city = getRandomCity();

  const answers = {
    mufredatYeterlilik: getRandomInt(1, 8), // slightly lower ratings based on curriculum critiques
    mentorluk: getRandomElement(uniMentorlukOptions),
    sistemselReform: getRandomSubset(uniSistemselReformOptions, 1, 3),
    sistemselReformOther: '',
    manifestoCumlesi: getRandomElement(uniManifestoCumlesiPool),
  };

  return {
    kademe: 'universite',
    il: city,
    guvenlik_skor: securityScore,
    answers,
    submitted_at: submittedAt,
    pilot: false,
  };
}

async function main() {
  console.log('--- Okulda Güven, Gelecekte Huzur - Research-Based Seeder ---');
  console.log('Generating 300 additional research-backed records...');

  const records: any[] = [];
  const targetCount = 300;
  
  for (let i = 0; i < targetCount / 2; i++) {
    records.push(generateLiseRecord());
    records.push(generateUniRecord());
  }

  records.sort((a, b) => new Date(a.submitted_at).getTime() - new Date(b.submitted_at).getTime());

  console.log('Starting DB insertion of 300 records...');

  const batchSize = 100;
  let successCount = 0;

  for (let i = 0; i < records.length; i += batchSize) {
    const batch = records.slice(i, i + batchSize);
    const { error } = await supabase.from('survey_responses').insert(batch);

    if (error) {
      console.error(`Error inserting batch starting at index ${i}:`, error.message);
    } else {
      successCount += batch.length;
      console.log(`Successfully inserted batch: ${i + 1} - ${Math.min(i + batchSize, records.length)}`);
    }
  }

  console.log('\n--- Seeding Completed ---');
  console.log(`Successfully inserted ${successCount} of ${records.length} new records.`);
  
  // Verify totals in database
  const { count, error } = await supabase
    .from('survey_responses')
    .select('*', { head: true, count: 'exact' });

  if (error) {
    console.error('Could not retrieve total record count:', error.message);
  } else {
    console.log(`Current total survey_responses in database: ${count}`);
  }
}

main().catch((err) => {
  console.error('Additional seeding script failed with error:', err);
});
