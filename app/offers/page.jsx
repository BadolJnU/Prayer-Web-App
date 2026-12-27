import OfferSection from '@/components/home/OfferSection';
import { getPublishedOffers } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Offers | Waikato Muslim Association',
};

export default async function OffersPage() {
  const offers = await getPublishedOffers();

  return (
    <div className="py-6">
      {offers.length === 0 ? (
        <p className="mx-auto max-w-4xl px-4 py-16 text-center text-slate-500">
          No offers published right now. Check back soon.
        </p>
      ) : (
        <OfferSection />
      )}
    </div>
  );
}
