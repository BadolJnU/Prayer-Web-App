import { getPublishedRestaurants } from '@/lib/data';

export default async function RestaurantSection() {
  const restaurants = await getPublishedRestaurants();

  return (
    <section id="restaurants" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-2 text-center text-2xl font-bold text-white">
        Halal Restaurants in Hamilton
      </h2>
      <p className="mb-8 text-center text-slate-400">Curated by the association admin team.</p>

      {restaurants.length === 0 ? (
        <p className="text-center text-slate-500">
          No restaurants have been added yet. Check back soon.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r) => (
            <div
              key={r.id}
              className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 transition hover:border-emerald-600"
            >
              {r.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.image_url} alt={r.name} className="h-40 w-full object-cover" />
              ) : (
                <div className="flex h-40 w-full items-center justify-center bg-slate-800 text-4xl">
                  🍽️
                </div>
              )}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white">{r.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{r.address}</p>
                {r.description && <p className="mt-2 text-sm text-slate-400">{r.description}</p>}
                {r.phone && <p className="mt-2 text-sm font-medium text-emerald-400">{r.phone}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
