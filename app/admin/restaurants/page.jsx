import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { deleteRestaurant } from '@/lib/actions/restaurants';

export default async function AdminRestaurantsPage() {
  const supabase = await createClient();
  const { data: restaurants } = await supabase
    .from('restaurants')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Halal restaurants</h1>
        <Link
          href="/admin/restaurants/new"
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          + Add restaurant
        </Link>
      </div>

      <div className="space-y-3">
        {(!restaurants || restaurants.length === 0) && (
          <p className="text-slate-500">No restaurants added yet.</p>
        )}
        {(restaurants || []).map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-4"
          >
            <div>
              <p className="font-semibold text-white">
                {r.name}{' '}
                {!r.is_published && (
                  <span className="ml-2 rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                    Hidden
                  </span>
                )}
              </p>
              <p className="text-sm text-slate-500">{r.address}</p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/restaurants/${r.id}/edit`}
                className="rounded-md bg-emerald-950 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-900"
              >
                Edit
              </Link>
              <form action={deleteRestaurant.bind(null, r.id)}>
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
