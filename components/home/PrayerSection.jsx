'use client';

import HeroBanner from '@/components/home/heroBanner';
import PrayerGrid from '@/components/home/prayerGrid';
import { usePrayerTimer } from '@/hooks/usePrayerTimer';

export default function PrayerSection() {
  const { cityName, nextPrayerName, countdown, currentPrayer, prayersList } = usePrayerTimer();

  return (
    <>
      <HeroBanner city={cityName} nextName={nextPrayerName} timer={countdown} current={currentPrayer} />
      <PrayerGrid prayers={prayersList} nextName={nextPrayerName} />
    </>
  );
}
