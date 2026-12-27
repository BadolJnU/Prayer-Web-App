import OfferForm from '@/components/admin/OfferForm';
import { createOffer } from '@/lib/actions/offers';

export default function NewOfferPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Add offer</h1>
      <div className="max-w-xl rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <OfferForm action={createOffer} />
      </div>
    </div>
  );
}
