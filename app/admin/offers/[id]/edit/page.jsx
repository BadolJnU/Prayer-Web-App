import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import OfferForm from '@/components/admin/OfferForm';
import { updateOffer } from '@/lib/actions/offers';

export default async function EditOfferPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: offer } = await supabase.from('offers').select('*').eq('id', id).maybeSingle();
  if (!offer) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Edit offer</h1>
      <div className="max-w-xl rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <OfferForm offer={offer} action={updateOffer.bind(null, offer.id)} />
      </div>
    </div>
  );
}
