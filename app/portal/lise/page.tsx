import type { Metadata } from 'next';
import { SurveyShell } from '@/components/survey/SurveyShell';
import { LISE_QUESTIONS } from '@/lib/survey/lise';

export const metadata: Metadata = {
  title: 'Lise Oturumu',
  description: 'Lise öğrencilerine özel anonim güvenlik ve farkındalık anketi.',
};

const INTRO =
  'Bu oturum lise öğrencilerine yönelik. Sorular "Tek Soru, Tek Ekran" mantığında ilerler ve yaklaşık 3 dakika sürer. Cevaplarını dilediğin zaman önceki adıma dönüp düzenleyebilirsin.';

export default function PortalLisePage() {
  return <SurveyShell kademe="lise" questions={LISE_QUESTIONS} intro={INTRO} />;
}
