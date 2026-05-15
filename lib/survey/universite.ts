import { z } from 'zod';
import type { Question } from './types';

export const UNI_QUESTIONS: Question[] = [
  {
    id: 'il',
    type: 'city',
    title: 'Hangi ildensin?',
    subtitle: 'Sadece il bilgisi tutulur; üniversite, bölüm veya kişisel hiçbir detay sorulmaz.',
  },
  {
    id: 'guvenlikSkor',
    type: 'scale',
    title: 'Kampüsünde ve kampüs çevresinde kendini ne kadar güvende hissediyorsun?',
    min: 1,
    max: 10,
    minLabel: 'Hiç güvende değilim',
    maxLabel: 'Tamamen güvendeyim',
  },
  {
    id: 'mufredatYeterlilik',
    type: 'scale',
    title:
      'Mevcut müfredatın, şiddeti önleme ve modern yaşam becerileri kazandırma konusundaki yeterliliğini nasıl değerlendiriyorsun?',
    min: 1,
    max: 10,
    minLabel: 'Hiç yeterli değil',
    maxLabel: 'Tamamen yeterli',
  },
  {
    id: 'mentorluk',
    type: 'single',
    title:
      "Ortaöğretimdeki bir öğrenciye 'Dijital Yol Arkadaşlığı' (güvenli internet, etik kullanım vb.) yapmaya gönüllü müsün?",
    options: [
      { value: 'evet_egitim', label: 'Evet, eğitim alarak yapabilirim.' },
      { value: 'sadece_dijital', label: 'Sadece dijital güvenlik konusunda destek olabilirim.' },
      { value: 'musait_degil', label: 'Şu an müsait değilim.' },
    ],
  },
  {
    id: 'sistemselReform',
    type: 'multi',
    title: 'Eğitimde liyakati ve güvenliği artırmak için öncelikli adım ne olmalıdır?',
    subtitle: 'Birden fazla seçebilirsin.',
    options: [
      {
        value: 'rehberlik_yetki',
        label: 'Okul rehberlik ve psikolojik danışmanlık birimlerinin yetkilerinin artırılması',
      },
      {
        value: 'dijital_okuryazarlik',
        label: 'Dijital okuryazarlık dersinin zorunlu ve uygulamalı olması',
      },
      {
        value: 'liyakat_atama',
        label: 'Öğretmen atamalarında liyakat odaklı mülakat / denetim süreçleri',
      },
    ],
    allowOther: true,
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

export const uniAnswersSchema = z.object({
  mufredatYeterlilik: z.number().int().min(1).max(10),
  mentorluk: z.enum(['evet_egitim', 'sadece_dijital', 'musait_degil']),
  sistemselReform: z.array(z.string()).min(1, 'En az bir seçenek işaretle.'),
  sistemselReformOther: optionalText,
  manifestoCumlesi: requiredText,
});

export type UniAnswers = z.infer<typeof uniAnswersSchema>;
