import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { OutputCard } from '@/components/OutputCard';
import { CounterCard } from '@/components/CounterCard';

export default function HomePage() {
  return (
    <>
      <Hero />
      <CounterCard />
      <HowItWorks />
      <OutputCard />
    </>
  );
}
