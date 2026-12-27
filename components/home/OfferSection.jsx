import { getPublishedOffers } from '@/lib/data';

const storeLabels = { WOOLWORTHS: 'Woolworths', PAK_N_SAVE: "PAK'nSAVE" };
const storeColors = { WOOLWORTHS: 'bg-emerald-600', PAK_N_SAVE: 'bg-amber-600' };

export default async function OfferSection() {
  const offers = await getPublishedOffers();
  if (offers.length === 0) return null;

  return (
    <section id="offers" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-2 text-center text-2xl font-bold text-white">
        Supermarket Offers in Hamilton
      </h2>
      <p className="mb-8 text-center text-slate-400">
        Current deals from Woolworths and PAK&apos;nSAVE, shared by the admin team.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map((o) => (
          <div
            key={o.id}
            className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60"
          >
            {o.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={o.image_url} alt={o.title} className="h-36 w-full object-cover" />
            ) : (
              <div className="flex h-36 w-full items-center justify-center bg-slate-800 text-4xl">
                🏷️
              </div>
            )}
            <div className="p-4">
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold text-white ${
                  storeColors[o.store] || 'bg-slate-700'
                }`}
              >
                {storeLabels[o.store] || o.store}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-white">{o.title}</h3>
              {o.description && <p className="mt-1 text-sm text-slate-400">{o.description}</p>}
              {(o.valid_from || o.valid_to) && (
                <p className="mt-2 text-xs text-slate-500">
                  {o.valid_from ? new Date(o.valid_from).toLocaleDateString() : ''}
                  {o.valid_from && o.valid_to ? ' – ' : ''}
                  {o.valid_to ? new Date(o.valid_to).toLocaleDateString() : ''}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
