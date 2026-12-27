import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { deleteOffer } from '@/lib/actions/offers';

const storeLabels = { WOOLWORTHS: 'Woolworths', PAK_N_SAVE: "PAK'nSAVE" };

export default async function AdminOffersPage() {
  const supabase = await createClient();
  const { data: offers } = await supabase
    .from('offers')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Supermarket offers</h1>
        <Link
          href="/admin/offers/new"
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          + Add offer
        </Link>
      </div>

      <div className="space-y-3">
        {(!offers || offers.length === 0) && <p className="text-slate-500">No offers added yet.</p>}
        {(offers || []).map((o) => (
          <div
            key={o.id}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-4"
          >
            <div>
              <p className="font-semibold text-white">
                {o.title}{' '}
                {!o.is_published && (
                  <span className="ml-2 rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                    Hidden
                  </span>
                )}
              </p>
              <p className="text-sm text-slate-500">{storeLabels[o.store] || o.store}</p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/offers/${o.id}/edit`}
                className="rounded-md bg-emerald-950 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-900"
              >
                Edit
              </Link>
              <form action={deleteOffer.bind(null, o.id)}>
                <button className="rounded-md bg-red-950 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-900">
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
