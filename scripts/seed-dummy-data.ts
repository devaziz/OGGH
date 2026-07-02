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
    // Remove comments
    const cleanedLine = line.split('#')[0].trim();
    if (!cleanedLine) return;

    const match = cleanedLine.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      // Strip quotes if present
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
  console.error('Make sure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set.');
  process.exit(1);
}

// 2. Initialize Supabase client
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// 3. Predefined pools of realistic Turkish survey answers
const liseFizikselRiskOptions = ['giris', 'tuvalet', 'cevre', 'rehberlik'];
const liseRehberlikAlgisiOptions = ['guvenli', 'burokratik', 'kagit', 'cekince'];
const liseDijitalTehditOptions = ['discord', 'telegram', 'whatsapp', 'instagram'];
const liseAitOlmaOptions = ['guc', 'yalnizlik', 'maddi'];

const liseRehberlikDegisimPool = [
  'Rehberlik servisinin odası daha samimi olmalı ve öğretmenler anlattıklarımızı ailemize yetiştirmemeli.',
  'Okulda gerçekten bir sorun yaşadığımızda, rehberlik odasının güvenli bir sığınak olduğunu hissetmek istiyoruz.',
  'Rehber öğretmenlerin önyargısız yaklaşması ve disiplin cezası gibi korkutucu yöntemler yerine konuşarak çözmesi gerekir.',
  'Rehberlik servisinin ne işe yaradığı daha iyi tanıtılmalı, sadece sınav dönemlerinde görüşme olmamalı.',
  'Görüşmelerimizin tamamen gizli kalacağından emin olmak istiyoruz.',
  'Daha fazla rehber öğretmen olmalı ve birebir sohbetler daha sık yapılmalı.',
  'Baskıcı öğretmen tavırları yerine bizi anlayan, empati kuran rehberler istiyoruz.',
  'Sorunlarımızı çekinmeden anlatabileceğimiz, gizlilik sözleşmesi gibi bir güven ortamı olmalı.',
  'Rehber öğretmenlerin okul yönetimiyle çok içli dışlı olması bizi korkutuyor, bu değişmeli.',
  'Rehberlik servisi sadece ders seçimi yaparken değil, psikolojik zorluklarımızda da yanımızda olmalı.'
];

const liseCyddOneriPool = [
  'Gençler için siber zorbalık ve güvenli internet atölyeleri yapılmalı.',
  'Spor turnuvaları ve takım oyunları gibi kaynaştırıcı faaliyetler artırılmalı.',
  'Sanat atölyeleri ve tiyatro kulüpleriyle kendimizi ifade etmemiz sağlanmalı.',
  'Akran rehberliği sistemi kurularak üst sınıfların alt sınıflara destek olması sağlanabilir.',
  'Kodlama eğitimleri ve teknoloji kampları düzenlenerek enerjimizi doğru yerlere yönlendirebiliriz.',
  'Psikolojik destek seminerleri ve stres yönetimi etkinlikleri çok faydalı olur.',
  'Doğa yürüyüşleri, izcilik kampları ve çevre bilinci etkinlikleri organize edilebilir.',
  'Müzik grupları kurulmalı ve okul dışında da konserler/festivaller düzenlenmeli.',
  'Yaratıcı yazarlık atölyeleri ve felsefe tartışma grupları açılabilir.',
  'Zor durumdaki gençlerin ulaşabileceği 7/24 anonim bir ÇYDD destek hattı kurulabilir.'
];

const liseManifestoCumlesiPool = [
  'Okul bahçesinden içeri girdiğimizde endişe değil, güven duymak en temel hakkımızdır.',
  'Hiçbir genç siber zorbalık ve şantaj karşısında kendini yalnız ve çaresiz hissetmemelidir.',
  'Rehberlik odaları birer yargılama makamı değil, sesimizin duyulduğu güvenli limanlar olmalıdır.',
  'Fiziksel güvenliğimiz kadar psikolojik ve dijital esenliğimiz de eğitim hakkımızın ayrılmaz bir parçasıdır.',
  'Eğitimde ceza ve korkutma değil, sevgi, saygı ve güven odaklı bir iklim hakim olmalıdır.',
  'Dijital dünyada yalnız yürümüyoruz, birbirimizin koruyucusu ve sesi olacağız.',
  'Zorbalığa sessiz kalmayacağız, okullarımızı daha adil ve güvenli kılmak için bir aradayız.',
  'Karanlık grupların ve çetelerin sunduğu sahte güç yerine, bilimin ve sanatın gerçek gücüne inanıyoruz.',
  'Eğitimcilerimizin ve okul yönetimlerinin bizi dinlemesini ve sorunlarımızı ciddiye almasını istiyoruz.',
  'Geleceğimizin huzuru, bugünün okullarındaki güvenliğimizle başlar.'
];

const uniMentorlukOptions = ['evet_egitim', 'sadece_dijital', 'musait_degil'];
const uniSistemselReformOptions = ['rehberlik_yetki', 'dijital_okuryazarlik', 'liyakat_atama'];

const uniManifestoCumlesiPool = [
  'Kampüsler, özgür düşüncenin ve fiziksel güvenliğin tavizsiz korunduğu alanlar olmalıdır.',
  'Geleceğe kaygıyla değil, liyakatli ve güvenli bir sistemde umutla bakmak istiyoruz.',
  'Dijital okuryazarlık ve etik kullanım, modern eğitim sisteminin temel taşı haline getirilmelidir.',
  'Akademik başarı kadar öğrencilerin mental sağlığı ve sosyal esenliği de üniversitelerin önceliği olmalıdır.',
  'Liyakat odaklı atamalar ve bağımsız denetim mekanizmaları eğitimde güvenliğin anahtarıdır.',
  'Gençlerin sesinin karar alma mekanizmalarında doğrudan yer bulduğu şeffaf bir yönetim istiyoruz.',
  'Okul ve üniversitelerde her türlü şiddete sıfır tolerans politikası uygulanmalıdır.',
  'Rehberlik ve psikolojik danışmanlık birimleri daha fazla yetki ve kaynakla donatılmalıdır.',
  'Eğitimde eşitlik ve güvenli bir gelecek, tüm öğrencilerin en temel anayasal hakkıdır.',
  'Siber zorbalık ve şantaj ağlarına karşı yasal ve kurumsal koruma kalkanları güçlendirilmelidir.'
];

// Helper functions for random selections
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

// Major cities get higher probability to simulate higher response rates in metro areas
const majorCities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Trabzon', 'Eskişehir', 'Kocaeli', 'Diyarbakır'];
function getRandomCity(): string {
  if (Math.random() < 0.6) {
    return getRandomElement(majorCities);
  }
  return getRandomElement(CITIES as unknown as string[]);
}

// 4. Generate records
function generateLiseRecord() {
  const securityScore = getRandomInt(1, 10);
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
  const securityScore = getRandomInt(1, 10);
  const submittedAt = getRandomDateInLastDays(14);
  const city = getRandomCity();

  const answers = {
    mufredatYeterlilik: getRandomInt(1, 10),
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

// 5. Seeding execution
async function main() {
  console.log('--- Okulda Güven, Gelecekte Huzur DB Seeder ---');
  console.log('Supabase URL:', supabaseUrl);
  console.log('Generating dummy records...');

  const records: any[] = [];
  const targetCount = 320; // Generate 320 records (160 lise, 160 uni)
  
  for (let i = 0; i < targetCount / 2; i++) {
    records.push(generateLiseRecord());
    records.push(generateUniRecord());
  }

  // Shuffle records to mix lise and university submissions chronologically
  records.sort((a, b) => new Date(a.submitted_at).getTime() - new Date(b.submitted_at).getTime());

  console.log(`Total generated records: ${records.length}`);
  console.log('Starting DB insertion...');

  const batchSize = 80;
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
  console.log(`Successfully inserted ${successCount} of ${records.length} records.`);
  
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
  console.error('Seeding script failed with error:', err);
});
