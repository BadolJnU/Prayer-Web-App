export default function RestaurantForm({ restaurant, action }) {
  return (
    <form action={action} className="space-y-5">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Name</label>
        <input
          name="name"
          required
          defaultValue={restaurant?.name}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Address</label>
        <input
          name="address"
          required
          defaultValue={restaurant?.address}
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
          defaultValue={restaurant?.description ?? ''}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">
            Phone (optional)
          </label>
          <input
            name="phone"
            defaultValue={restaurant?.phone ?? ''}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">
            Image URL (optional)
          </label>
          <input
            name="imageUrl"
            defaultValue={restaurant?.image_url ?? ''}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
        <input
          type="checkbox"
          name="isPublished"
          defaultChecked={restaurant?.is_published ?? true}
          className="h-4 w-4 rounded border-slate-700"
        />
        Published (visible to the public)
      </label>
      <button
        type="submit"
        className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
      >
        {restaurant ? 'Save changes' : 'Add restaurant'}
      </button>
    </form>
  );
}
