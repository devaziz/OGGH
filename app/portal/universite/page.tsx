import type { Metadata } from 'next';
import { SurveyShell } from '@/components/survey/SurveyShell';
import { UNI_QUESTIONS } from '@/lib/survey/universite';

export const metadata: Metadata = {
  title: 'Üniversite Oturumu',
  description: 'Üniversite öğrencilerine özel anonim strateji ve denetim anketi.',
};

const INTRO =
  'Bu oturum üniversite öğrencilerine yönelik. Sistemsel reform önerilerin ve mentorluk niyetin değerli. Yaklaşık 2 dakika sürer.';

export default function PortalUniPage() {
  return <SurveyShell kademe="universite" questions={UNI_QUESTIONS} intro={INTRO} />;
}
