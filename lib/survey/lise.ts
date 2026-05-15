import { z } from 'zod';
import type { Question } from './types';

export const LISE_QUESTIONS: Question[] = [
  {
    id: 'il',
    type: 'city',
    title: 'Hangi ildensin?',
    subtitle: 'Sadece il bilgisi tutulur; mahalle, okul veya kişisel hiçbir detay sorulmaz.',
  },
  {
    id: 'guvenlikSkor',
    type: 'scale',
    title: 'Okulunda ve okul çevresinde kendini ne kadar güvende hissediyorsun?',
    subtitle: 'Fiziksel ve duygusal güvenliğin toplamını düşün.',
    min: 1,
    max: 10,
    minLabel: 'Hiç güvende değilim',
    maxLabel: 'Tamamen güvendeyim',
  },
  {
    id: 'fizikselRisk',
    type: 'single',
    title: 'Okulunda güvenlik açısından en zayıf bulduğun nokta hangisi?',
    options: [
      { value: 'giris', label: 'Okul giriş–çıkış kontrolü' },
      { value: 'tuvalet', label: 'Tuvaletler ve koridorlar' },
      { value: 'cevre', label: 'Okul çevresindeki metruk alanlar / kafeler' },
      { value: 'rehberlik', label: 'Rehberlik servisinin ulaşılabilirliği' },
    ],
    allowOther: true,
  },
  {
    id: 'rehberlikAlgisi',
    type: 'single',
    title: 'Okulundaki Rehberlik Servisi senin için ne ifade ediyor?',
    options: [
      {
        value: 'guvenli',
        label: 'Tam Güvenli Alan',
        description:
          'Bir sorunum olduğunda (şantaj, zorbalık, özel sorunlar) gizlilikten emin olarak ilk gideceğim yerdir.',
      },
      {
        value: 'burokratik',
        label: 'Bürokratik Birim',
        description:
          'Sadece disiplin olaylarında veya tercih dönemlerinde gidilen, teknik bir odadır.',
      },
      {
        value: 'kagit',
        label: 'Kâğıt Üzerinde Var',
        description:
          'Fiziksel olarak bir oda var ama içinde kimin olduğunu veya ne işe yaradığını tam bilmiyorum.',
      },
      {
        value: 'cekince',
        label: 'Çekince Kaynağı',
        description:
          'Oraya gidersem anlattıklarımın aileme veya okul yönetimine aleyhime kullanılmasından endişe ederim.',
      },
    ],
  },
  {
    id: 'rehberlikDegisim',
    type: 'text',
    title:
      'Rehberlik servisinin sana ve arkadaşlarına gerçekten "ulaşabilir" olması için orada neyin değişmesini istersin?',
    placeholder: 'Bir cümlede yazabilirsin…',
    optional: true,
    maxLength: 600,
  },
  {
    id: 'dijitalTehdit',
    type: 'multi',
    title:
      'Aşağıdaki platformlarda seni veya arkadaşlarını rahatsız eden, "panel" şantajı veya benzeri tehditler içeren gruplarla karşılaştın mı?',
    subtitle: 'Birden fazla seçebilirsin.',
    options: [
      { value: 'discord', label: 'Discord' },
      { value: 'telegram', label: 'Telegram' },
      { value: 'whatsapp', label: 'WhatsApp kapalı grupları' },
      { value: 'instagram', label: 'Instagram kapalı grupları' },
      { value: 'hicbiri', label: 'Hiçbiriyle karşılaşmadım' },
    ],
    allowOther: true,
  },
  {
    id: 'aitOlma',
    type: 'single',
    title: 'Karanlık grupların / çetelerin gençleri çekme sebebi sence hangisidir?',
    options: [
      { value: 'guc', label: 'Güçlü hissetme arzusu' },
      { value: 'yalnizlik', label: 'Yalnızlık / Anlaşılmama hissi' },
      { value: 'maddi', label: 'Maddi vaatler veya şantaj' },
    ],
    allowOther: true,
  },
  {
    id: 'cyddOneri',
    type: 'text',
    title:
      "ÇYDD'nin hangi faaliyetleri (spor, sanat, bilim vb.) okulundaki bu boşluğu doldurabilir?",
    placeholder: 'Aklına gelen birkaç faaliyeti yazabilirsin…',
    optional: true,
    maxLength: 600,
  },
  {
    id: 'manifestoCumlesi',
    type: 'text',
    title:
      "Hazırlanacak 'Gençlik Manifestosu'nda mutlaka yer almalı dediğin tek bir cümle yazar mısın?",
    subtitle: 'Bu cümle, isimsiz olarak manifestoda kullanılabilir.',
    placeholder: 'Tek cümle, kendi sözlerinle…',
    maxLength: 280,
  },
];

const optionalText = z.string().trim().max(1000).optional().or(z.literal(''));
const requiredText = z.string().trim().min(2, 'Birkaç kelime yazman yeterli.').max(1000);

export const liseAnswersSchema = z.object({
  fizikselRisk: z.string().min(1, 'Bir seçim yap.'),
  fizikselRiskOther: optionalText,
  rehberlikAlgisi: z.enum(['guvenli', 'burokratik', 'kagit', 'cekince']),
  rehberlikDegisim: optionalText,
  dijitalTehdit: z.array(z.string()).min(1, 'En az bir seçenek işaretle.'),
  dijitalTehditOther: optionalText,
  aitOlma: z.string().min(1, 'Bir seçim yap.'),
  aitOlmaOther: optionalText,
  cyddOneri: optionalText,
  manifestoCumlesi: requiredText,
});

export type LiseAnswers = z.infer<typeof liseAnswersSchema>;
