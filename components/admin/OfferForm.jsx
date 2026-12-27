import { toDateInput } from '@/lib/format';

export default function OfferForm({ offer, action }) {
  return (
    <form action={action} className="space-y-5">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Store</label>
        <select
          name="store"
          required
          defaultValue={offer?.store ?? 'WOOLWORTHS'}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        >
          <option value="WOOLWORTHS">Woolworths</option>
          <option value="PAK_N_SAVE">PAK&apos;nSAVE</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Offer title</label>
        <input
          name="title"
          required
          defaultValue={offer?.title}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">
          Description (optional)
        </label>
        <textarea
          name="description"
          rows={3}
          defaultValue={offer?.description ?? ''}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">
          Image URL (optional)
        </label>
        <input
          name="imageUrl"
          defaultValue={offer?.image_url ?? ''}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">
            Valid from (optional)
          </label>
          <input
            type="date"
            name="validFrom"
            defaultValue={toDateInput(offer?.valid_from)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">
            Valid to (optional)
          </label>
          <input
            type="date"
            name="validTo"
            defaultValue={toDateInput(offer?.valid_to)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
        <input
          type="checkbox"
          name="isPublished"
          defaultChecked={offer?.is_published ?? true}
          className="h-4 w-4 rounded border-slate-700"
        />
        Published (visible to the public)
      </label>
      <button
        type="submit"
        className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
      >
        {offer ? 'Save changes' : 'Add offer'}
      </button>
    </form>
  );
}
