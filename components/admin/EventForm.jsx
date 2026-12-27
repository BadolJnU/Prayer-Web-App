import { toDateTimeLocal } from '@/lib/format';

export default function EventForm({ event, action }) {
  return (
    <form action={action} className="space-y-5">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Title</label>
        <input
          name="title"
          required
          defaultValue={event?.title}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Description</label>
        <textarea
          name="description"
          required
          rows={4}
          defaultValue={event?.description}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Place</label>
        <input
          name="place"
          required
          defaultValue={event?.place}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">Start time</label>
          <input
            type="datetime-local"
            name="startTime"
            required
            defaultValue={toDateTimeLocal(event?.start_time)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">
            End time (optional)
          </label>
          <input
            type="datetime-local"
            name="endTime"
            defaultValue={toDateTimeLocal(event?.end_time)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
        <input
          type="checkbox"
          name="isPublished"
          defaultChecked={event?.is_published ?? true}
          className="h-4 w-4 rounded border-slate-700"
        />
        Published (visible to the public)
      </label>
      <button
        type="submit"
        className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
      >
        {event ? 'Save changes' : 'Create event'}
      </button>
    </form>
  );
}
