import PrayerSection from '@/components/home/PrayerSection';
import RestaurantSection from '@/components/home/RestaurantSection';
import OfferSection from '@/components/home/OfferSection';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      <PrayerSection />
      <RestaurantSection />
      <OfferSection />
    </div>
  );
}
