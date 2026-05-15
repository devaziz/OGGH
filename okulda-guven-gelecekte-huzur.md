# Okulda Güven, Gelecekte Huzur

> Gençlerin sesini duyuran, verilerle yol gösteren bir gençlik manifestosu platformu.

**Proje Türü:** Statik tanıtım sitesi + anket entegrasyonu (Typeform/Tally) + canlı veri paneli
**Hedef Yayın Ortamı:** Vercel (vercel.app)
**Dil:** Türkçe (TR)
**Hedef Kitle:** Lise ve üniversite öğrencileri, paydaş STK'lar (TEV, EÇEV, TOG vb.), ÇYDD şubeleri, ebeveynler, eğitim politikası karar vericileri

---

## 1. Proje Özeti

"Okulda Güven, Gelecekte Huzur", gençlerin okul içi ve dijital ortamda maruz kaldığı riskleri (akran zorbalığı, siber şantaj, çeteleşme, dijital manipülasyon, rehberlik servisi yetersizliği) **anonim** bir veri toplama altyapısıyla ölçen ve bu verileri **Gençlik Manifestosu**, **Güvenlik Rehberi**, **Ebeveyn Dijital Sözlüğü** ve **Eğitim Kalitesi Endeksi** gibi somut çıktılara dönüştürmeyi hedefleyen bir girişimdir.

Platform üç temel bileşenden oluşur:

1. **Dijital Nabız Portalı** — Lise ve üniversite öğrencilerinin "Tek Soru, Tek Ekran" mantığıyla cevapladığı, eğitim kademesine göre otomatik dallanan anket.
2. **Şube/STK Raporlama Altyapısı** — Yerel çalıştay verilerini standardize edip Genel Merkez'e ileten form sistemi.
3. **Stratejik Karar Destek Paneli (Dashboard)** — Toplanan verileri ısı haritası, duygu analizi ve kelime bulutu gibi görsellerle Merkez Strateji Kurulu'na sunar.

---

## 2. Site Mimarisi (Sayfa Haritası)

Aşağıdaki yapı Next.js App Router (`app/` dizini) veya statik HTML için doğrudan uygulanabilir.

```
/                                  → Ana sayfa (landing)
/proje                             → Projenin hikâyesi ve amacı
/portal                            → Dijital Nabız Portalı (anket yönlendirme)
  /portal/lise                     → Lise oturumu giriş
  /portal/universite               → Üniversite oturumu giriş
/cikti                             → Çıktılar (Manifesto, Rehber, Sözlük, Endeks)
  /cikti/manifesto                 → Gençlik Manifestosu (canlı doküman)
  /cikti/guvenlik-rehberi          → Siber ve Fiziksel Güvenlik Rehberi
  /cikti/ebeveyn-sozlugu           → Ebeveyn Dijital Sözlüğü
  /cikti/egitim-endeksi            → Eğitim Kalitesi Endeksi
/panel                             → Halka açık dashboard (anonim agrega veriler)
/subeler                           → Şube haritası ve iletişim
/paydaslar                         → İşbirliği yapılan STK'lar
/kvkk                              → Anonimlik ve veri politikası
/iletisim                          → İletişim ve geri bildirim
```

Yönlendirme önerisi: ana sayfada CTA butonu kullanıcının kademesini sorar, oradan `/portal/lise` veya `/portal/universite` rotasına gönderir; bu rotalar gömülü Typeform/Tally iframe'i veya doğrudan Typeform linkine yönlendiren bir splash ekrandır.

---

## 3. Sayfa İçerikleri

### 3.1 Ana Sayfa (`/`)

**Hero başlık:** Okulda Güven, Gelecekte Huzur
**Alt başlık:** Geleceğin aydınlığına seninle kavuşacağız. Güvenli bir okul ve eğitim için sesini duyurma vakti.
**Birincil CTA:** Sesini Duyur → `/portal`
**İkincil CTA:** Projeyi Tanı → `/proje`

**Bölümler (sırasıyla):**

- **Neden Buradayız?** — Okul içi şiddet, siber zorbalık ve dijital manipülasyon istatistiklerinin kısa özeti (veri toplandıkça güncellenir).
- **Nasıl Çalışır?** — Üç adımlı görsel akış:
  1. Anonim olarak Dijital Nabız Portalı'na katıl.
  2. Kademeye göre uyarlanan kısa soru setini cevapla.
  3. Verin, Gençlik Manifestosu ve somut çıktılara dönüşsün.
- **Canlı Sayaçlar** — Katılımcı sayısı, ulaşılan il sayısı, paydaş STK sayısı (dashboard API'sinden beslenir).
- **Çıktılarımız** — Manifesto, Güvenlik Rehberi, Ebeveyn Sözlüğü, Eğitim Endeksi için kart grid.
- **Paydaşlarımız** — TEV, EÇEV, TOG ve diğer şube/STK logoları.
- **Footer** — KVKK, iletişim, şube haritası linkleri.

### 3.2 Proje Sayfası (`/proje`)

İçerik:

- **Vizyon:** ÇYDD bursiyerlerinin liderliğinde, gençlerin maruz kaldığı siber ve fiziksel riskleri anonim verilerle haritalandırarak somut politika önerilerine dönüştürmek.
- **Yönetim Eylem Planı:** Aşağıdaki tablo doğrudan yerleştirilebilir.

| Gün | Eylem | Sorumlu |
|---|---|---|
| 0. Gün | Teknik Kurulum ve Test Yayını | Merkez Bilişim Kurulu |
| 2. Gün | Linklerin Şubelere ve Paydaş STK'lara İletimi | Genel Merkez / ÇYDD Alsancak Şubesi |
| 3-10. Gün | Veri Toplama ve Yerel Çalıştaylar | Şube Gençlik Birimleri |
| 11. Gün | Veri Konsolidasyonu ve Taslak Rapor | Denetim ve Strateji Kurulu |

- **Birimlerden Beklentiler:**
  - Yerel Koordinasyon: Her şubede bursiyerlerden oluşan bir "Çalıştay Hazırlık Komisyonu" kurulması.
  - Paydaş Teması: Yereldeki TEV, EÇEV, TOG ve diğer paydaş STK şubeleriyle 48 saat içinde iletişime geçilmesi.
  - Dijital Nabız Portalı: Anonim risk ölçüm linkinin tüm lise ve üniversite gruplarına ulaştırılması.
  - Çalıştay Uygulaması: "Yaratıcı Problem Çözme" odaklı yerel oturumların 1 hafta içinde tamamlanması.

- **Zaman Çizelgesi:**
  - **T+48 Saat:** Yerel paydaş STK'larla ilk temas ve lojistik hazırlık.
  - **T+1 Hafta:** Eş zamanlı yerel çalıştayların ve dijital veri girişlerinin tamamlanması.
  - **T+10 Gün:** Şube raporlarının portal üzerinden Strateji Kurulu'na iletilmesi.

### 3.3 Dijital Nabız Portalı (`/portal`)

Bu sayfa anketin barındığı yerdir. İki yaklaşım var:

**A. Önerilen yaklaşım (hızlı):** Typeform veya Tally'de hazırlanan anketi `iframe` ile sayfaya gömmek.

```html
<iframe
  src="https://form.typeform.com/to/XXXXXXXX"
  title="Dijital Nabız Portalı"
  width="100%"
  height="800"
  frameborder="0"
  allow="camera; microphone; autoplay; encrypted-media;"
></iframe>
```

**B. Tam kontrol istiyorsanız:** Anketi siteyle aynı stilde, React Hook Form + Zod + Framer Motion kombinasyonuyla "Tek Soru, Tek Ekran" mantığında kendiniz inşa edin; cevapları Vercel KV / Supabase / Google Sheets API'ye yazın.

**Hoş geldin metni (sayfanın üstüne sabitlenecek):**

> Geleceğin aydınlığına seninle kavuşacağız. Güvenli bir okul ve eğitim için sesini duyurma vakti. Bu platformda kimliğin, IP adresin ve kişisel verilerin kaydedilmez. Sadece deneyimin ve çözüm önerin bizim için değerlidir.

### 3.4 Çıktılar (`/cikti/...`)

Her çıktı sayfası şu yapıda olmalı:

- **Başlık ve kısa açıklama**
- **Son güncellenme tarihi**
- **Canlı doküman bağlantısı** (Notion / Google Docs / GitHub)
- **PDF olarak indir** butonu
- **Veri kaynağı** (kaç katılımcı, kaç il)

Çıktılar ve amaçları:

- **Gençlik Manifestosu** — Ulusal düzeyde çözüm önerilerini içeren ana belge.
- **Siber ve Fiziksel Güvenlik Rehberi** — Okul içi risklere karşı pratik protokoller.
- **Ebeveyn Dijital Sözlüğü** — Aileleri karanlık dijital alt kültürlere karşı uyaran kılavuz.
- **Eğitim Kalitesi Endeksi** — STK verilerine dayalı şeffaf okul ve sistem raporları.

### 3.5 Stratejik Panel (`/panel`)

Halka açık versiyon (anonim agrega veriler). İdeal görseller:

| Görselleştirme | İçerik | Kütüphane |
|---|---|---|
| Türkiye Isı Haritası | İl bazında siber risk yoğunluğu | `react-simple-maps` veya `leaflet` + Türkiye GeoJSON |
| Duygu Analizi Grafiği | Gençlerin sisteme duyduğu güven ve gelecek kaygısı oranı | `recharts` (RadialBar) |
| Kelime Bulutu | Eğitim sisteminde en çok eleştirilen kavramlar | `react-d3-cloud` |
| Katılımcı Sayacı | Toplam katılımcı, kademe dağılımı | Animated counter (`framer-motion`) |
| Platform Tehdit Dağılımı | Discord/Telegram/Instagram/WhatsApp risk yüzdeleri | `recharts` (BarChart) |

Yetkili (Strateji Kurulu) versiyonu için ayrıca `/admin` rotası ve şifre korumalı detaylı dashboard. Bu kısım açık webde değil — basic auth, NextAuth veya Clerk ile koruyun.

### 3.6 KVKK ve Anonimlik (`/kvkk`)

Sayfanın açılış metni:

> Bu platformda toplanan veriler tamamen anonimdir. IP adresi, çerez tabanlı kişisel kimlik, e-posta, telefon veya isim toplanmaz. Cevaplar yalnızca eğitim kademesi ve il düzeyinde agrega olarak işlenir. Veriler periyodik olarak Denetim Kurulu tarafından doğrulanır ve SSL sertifikalı bir tünelde saklanır.

Alt başlıklar: Hangi veriler toplanır?, Hangi veriler **toplanmaz**?, Verilere kim erişebilir?, Veriler ne kadar süre saklanır?, Haklarınız.

---

## 4. Anket (Soru Bankası) Tam İçerik

Aşağıdaki içerik doğrudan Typeform/Tally'e aktarılabilir; alternatif olarak kendi formunuza JSON olarak işlenebilir.

### Bölüm 1 — Giriş ve Kimliksizleştirme (Herkes)

1. **Eğitim Kademesi** (Çoktan seçmeli, tek seçim — logic jump anahtarı)
   - Lise → Bölüm 2'ye git
   - Üniversite → Bölüm 3'e git
2. **Konum** (Açılır liste — 81 il)
3. **Güvenlik Algısı** (1–10 görsel skala)
   "Okulunda ve okul çevresinde kendini ne kadar güvende hissediyorsun?"
   (1: Hiç güvende değilim — 10: Tamamen güvendeyim)

### Bölüm 2 — Lise Oturumu: "Savunma ve Farkındalık"

4. **Fiziksel Risk Analizi** (Tek seçim)
   "Okulunda güvenlik açısından en zayıf bulduğun nokta hangisi?"
   - Okul giriş-çıkış kontrolü
   - Tuvaletler ve koridorlar
   - Okul çevresindeki metruk alanlar / kafeler
   - Rehberlik servisinin ulaşılabilirliği
   - Diğer (açık metin)

5. **Rehberlik Servisi Algısı** (Tek seçim)
   "Okulundaki Rehberlik Servisi senin için ne ifade ediyor?"
   - **A) Tam Güvenli Alan:** Bir sorunum olduğunda (şantaj, zorbalık, özel sorunlar) gizlilikten emin olarak ilk gideceğim yerdir.
   - **B) Bürokratik Birim:** Sadece disiplin olaylarında veya tercih dönemlerinde gidilen, teknik bir odadır.
   - **C) Kağıt Üzerinde Var:** Fiziksel olarak bir oda var ama içinde kimin olduğunu veya ne işe yaradığını tam bilmiyorum.
   - **D) Çekince Kaynağı:** Oraya gidersem anlattıklarımın aileme veya okul yönetimine aleyhime kullanılmasından endişe ederim.

6. **Rehberlik Tamamlayıcı** (Açık uçlu)
   "Rehberlik servisinin sana ve arkadaşlarına gerçekten 'ulaşabilir' olması için orada neyin değişmesini istersin?"

7. **Dijital Tehdit İzleme** (Çoklu seçim)
   "Aşağıdaki platformlarda seni veya arkadaşlarını rahatsız eden, 'panel' şantajı veya benzeri tehditler içeren gruplarla karşılaştın mı?"
   - Discord
   - Telegram
   - WhatsApp kapalı grupları
   - Instagram kapalı grupları
   - Diğer (açık metin)

8. **Ait Olma İhtiyacı** (Tek seçim)
   "Karanlık grupların / çetelerin gençleri çekme sebebi sence hangisidir?"
   - Güçlü hissetme arzusu
   - Yalnızlık / Anlaşılmama hissi
   - Maddi vaatler veya şantaj
   - Diğer (açık metin)

9. **Çözüm Önerisi** (Açık uçlu)
   "ÇYDD'nin hangi faaliyetleri (spor, sanat, bilim vb.) okulundaki bu boşluğu doldurabilir?"

### Bölüm 3 — Üniversite Oturumu: "Strateji ve Denetim"

10. **Eğitim Kalitesi Denetimi** (1–10 görsel skala)
    "Mevcut müfredatın, şiddeti önleme ve modern yaşam becerileri kazandırma konusundaki yeterliliğini nasıl değerlendiriyorsun?"

11. **Mentorluk Kapasitesi** (Tek seçim)
    "Ortaöğretimdeki bir öğrenciye 'Dijital Yol Arkadaşlığı' (güvenli internet, etik kullanım vb.) yapmaya gönüllü müsün?"
    - Evet, eğitim alarak yapabilirim.
    - Sadece dijital güvenlik konusunda destek olabilirim.
    - Şu an müsait değilim.

12. **Sistemsel Reform** (Çoklu seçim)
    "Eğitimde liyakati ve güvenliği artırmak için öncelikli adım ne olmalıdır?"
    - Okul rehberlik ve psikolojik danışmanlık birimlerinin yetkilerinin artırılması
    - Dijital okuryazarlık dersinin zorunlu ve uygulamalı olması
    - Öğretmen atamalarında liyakat odaklı mülakat / denetim süreçleri
    - Diğer (açık metin)

### Bölüm 4 — Manifestoya Katkı (Herkes, Açık Uçlu)

13. **Gençlik Sözü**
    "Hazırlanacak olan 'Gençlik Manifestosu'nda mutlaka yer almalı dediğin tek bir cümle yazar mısın?"

---

## 5. Önerilen Teknoloji Stack'i (Vercel Uyumlu)

| Katman | Seçenek | Neden |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | Vercel'in birinci sınıf desteği, ISR, edge functions, native i18n |
| Stil | **Tailwind CSS** + CSS variables | Hızlı, tutarlı, kolay tema |
| Tipografi | Display: **Fraunces** veya **Reckless**; Body: **Manrope** veya **General Sans** | Sıcak, güven veren, jenerik olmayan |
| Animasyon | **Framer Motion** | Sayfa girişleri, sayaçlar, scroll reveal |
| İkonlar | **Lucide React** | Anlamlı ve tutarlı |
| Form / Anket | **Typeform** (gömülü) veya **Tally** (ücretsiz alternatif) | Logic jump, anonim, mobil uyumlu |
| Veri Depolama | **Vercel KV** (Redis) + **Vercel Postgres** veya **Supabase** | Anonim agrega veriler için yeterli |
| Dashboard | **Recharts** + **react-simple-maps** | Hafif, SSR uyumlu |
| Form gönderim (özel inşa edilirse) | **React Hook Form** + **Zod** | Validasyon |
| Analytics | **Vercel Analytics** + **Plausible** | KVKK uyumlu, çerezsiz |
| SEO / Meta | Next.js Metadata API + OG image generator | Sosyal paylaşımda profesyonel görünüm |
| Erişilebilirlik | `eslint-plugin-jsx-a11y`, manuel kontrast kontrolü | WCAG AA hedefi |

### Dizin Yapısı Önerisi

```
okulda-guven/
├── app/
│   ├── layout.tsx              # Root layout, font + meta
│   ├── page.tsx                # Ana sayfa
│   ├── proje/page.tsx
│   ├── portal/
│   │   ├── page.tsx            # Kademe seçim
│   │   ├── lise/page.tsx
│   │   └── universite/page.tsx
│   ├── cikti/
│   │   ├── manifesto/page.tsx
│   │   ├── guvenlik-rehberi/page.tsx
│   │   ├── ebeveyn-sozlugu/page.tsx
│   │   └── egitim-endeksi/page.tsx
│   ├── panel/page.tsx
│   ├── kvkk/page.tsx
│   └── api/
│       ├── submit/route.ts     # (özel form kullanılıyorsa)
│       └── stats/route.ts      # Dashboard verisi
├── components/
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── CounterCard.tsx
│   ├── OutputCard.tsx
│   ├── TurkeyHeatmap.tsx
│   ├── WordCloud.tsx
│   └── Navigation.tsx
├── lib/
│   ├── analytics.ts
│   └── constants.ts
├── public/
│   ├── og-image.png
│   ├── logo.svg
│   └── paydaslar/             # STK logoları
├── styles/
│   └── globals.css
├── next.config.js
├── tailwind.config.ts
└── package.json
```

---

## 6. Tasarım Yönergeleri

**Genel ton:** Sıcak, ciddi, ümitli, jenerik kurumsal olmayan. "Ergen dostu" ama "çocuksu değil".

**Renk paleti (öneri):**

```css
:root {
  --bg: #FAF7F2;          /* Sıcak kâğıt */
  --ink: #1A1A1A;         /* Mürekkep siyahı */
  --accent: #D14B2F;      /* Cesur kiremit kırmızısı — manifesto enerjisi */
  --accent-soft: #F4D9C4;
  --trust: #2C5F7C;       /* Güven mavisi — veri/anonimlik bölümlerinde */
  --highlight: #F2C14E;   /* Vurgu sarısı */
  --muted: #6B6863;
  --border: #E8E2D5;
}
```

Karanlık tema isteğe bağlı; gece kullanımında okuma için faydalı.

**Tipografi:**

- Display: `Fraunces` (variable, italic-capable, sıcak serif) — başlıklar için
- Body: `Manrope` (sans, ferah) — paragraf metinleri
- Mono (kodlar, sayaçlar): `JetBrains Mono` veya `IBM Plex Mono`

**Diğer:**

- Asimetrik grid, magazin tarzı düzenler. Manifesto sayfası özellikle gazete/poster estetiğine yaklaşabilir.
- Sayfa açılışlarında stagger reveal animasyonu (her bir bölüm 80ms gecikmeyle).
- Hover'da kart-kalkma efektleri, micro-interaction'lar.
- Hero'da hafif grain overlay + radial gradient atmosfer.
- Mobil önce tasarım — anketler %70 mobilden geliyor.

**Erişilebilirlik:**

- Kontrast oranı 4.5:1 üstü.
- Tüm interaktif elemanlar klavye ile gezinebilir.
- Form alanlarında `<label>` zorunlu, ARIA error mesajları.
- 1–10 skala soruları hem fare hem klavye (oklar) ile kullanılabilir.
- Animasyonlar `prefers-reduced-motion`'a saygı duysun.

---

## 7. Veri Akışı

```
[Kullanıcı] 
  ↓ (anonim, IP loglanmaz)
[Dijital Nabız Portalı / Typeform]
  ↓ webhook
[Vercel API Route /api/submit]
  ↓
[Vercel KV (anlık sayaç) + Vercel Postgres (agrega)]
  ↓
[/api/stats] → [/panel dashboard]
  ↓
[Manuel: Strateji Kurulu]
  ↓
[Çıktılar: Manifesto, Rehber, Sözlük, Endeks]
```

**Önemli:** API route'larında **kesinlikle** IP, user-agent veya kişisel veri loglanmamalı. Vercel Analytics çerezsiz modda kullanılmalı. Form submission webhook'unda yalnızca `il`, `kademe` ve cevaplar saklanmalı.

---

## 8. Yayına Alma (Deployment) Adımları

1. **GitHub repo'su oluşturun:** `okulda-guven-gelecekte-huzur`
2. **Vercel'e bağlayın:** `vercel.com/new` → repo seçin → otomatik deploy.
3. **Domain ayarı:** `okuldaguven.vercel.app` veya özel domain (`okuldaguven.org` vb.).
4. **Çevre değişkenleri (Vercel Project Settings):**
   - `TYPEFORM_FORM_ID_LISE`
   - `TYPEFORM_FORM_ID_UNI`
   - `KV_URL`, `KV_REST_API_TOKEN` (Vercel KV bağlanınca otomatik)
   - `POSTGRES_URL` (Vercel Postgres bağlanınca otomatik)
   - `ADMIN_PASSWORD` (panel için)
5. **Preview deployments:** Her PR otomatik bir preview URL alır — şube koordinatörleri test edebilir.
6. **Production deploy:** `main` branch'e merge sonrası otomatik.
7. **Custom domain SSL:** Vercel otomatik Let's Encrypt sertifikası verir — anonimlik vaadi için SSL şart.

---

## 9. Pilot Test Yönergesi

Proje teknik dokümanından gelen pilot uygulama parametreleri:

- **Hedef Grup:** 3 pilot şube (İstanbul, Ankara, İzmir) — toplam 100 lise + 100 üniversite bursiyeri.
- **Test Platformu:** Typeform "Beta" sürümü, `?preview=true` parametresiyle yayın versiyonundan ayrıştırılır.
- **Denetim Odağı:**
  - Soruların anlaşılırlığı
  - Mantıksal dallanmanın (Lise/Üniversite) hatasız çalışması
  - Anonimlik algısının öğrenci tarafındaki karşılığı
- **Link Aktivasyonu:** Pilot linki yalnızca belirlenen 48 saatlik sürede açık. Vercel'de feature flag (`PILOT_ACTIVE=true`) ile kontrol edilebilir.
- **Hata Bildirimi:** Sayfanın altına sabitlenmiş "Bir sorun mu yaşadın?" butonu → Bilişim Kurulu'na e-posta veya GitHub Issue.

---

## 10. Yapım Kontrol Listesi

İlk yayın için minimum:

- [ ] Ana sayfa (`/`) — hero, üç adım, çıktı kartları, footer
- [ ] `/proje` — eylem planı tablosu ve zaman çizelgesi
- [ ] `/portal` — Typeform iframe veya redirect
- [ ] `/kvkk` — anonimlik metni
- [ ] `/iletisim` — şube ve genel merkez bilgileri
- [ ] Mobil responsive kontrolü (Chrome DevTools)
- [ ] Lighthouse 90+ (Performance, Accessibility, SEO)
- [ ] OG image (sosyal medya paylaşımı için 1200x630)
- [ ] `favicon.ico` ve `apple-touch-icon`
- [ ] Vercel Analytics (çerezsiz) aktif

İkinci faz (veri toplandıktan sonra):

- [ ] `/panel` — canlı dashboard
- [ ] `/cikti/manifesto` ve diğer çıktı sayfaları
- [ ] `/subeler` — şube haritası
- [ ] `/paydaslar` — STK logoları
- [ ] Admin paneli (şifre korumalı detaylı veri)

---

## 11. İletişim ve Yönetim

- **Proje Sahibi:** ÇYDD Genel Merkez / Alsancak Şubesi
- **Teknik Sorumlu:** Merkez Bilişim Kurulu
- **Veri Sorumlusu:** Denetim ve Strateji Kurulu
- **Yerel Koordinasyon:** Şube Gençlik Birimleri

Tüm teknik PR'lar Bilişim Kurulu onayından, içerik değişiklikleri (anket metinleri vb.) Strateji Kurulu onayından geçmelidir.

---

*Son güncelleme: 15 Mayıs 2026*
*Belge sürümü: v1.0 (web yayın taslağı)*
