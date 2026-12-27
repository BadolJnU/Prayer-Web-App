import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { deleteEvent } from '@/lib/actions/events';

export default async function AdminEventsPage() {
  const supabase = await createClient();
  const { data: events } = await supabase
    .from('events')
    .select('*')
    .order('start_time', { ascending: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Events</h1>
        <Link
          href="/admin/events/new"
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          + New event
        </Link>
      </div>

      <div className="space-y-3">
        {(!events || events.length === 0) && <p className="text-slate-500">No events yet.</p>}
        {(events || []).map((e) => (
          <div
            key={e.id}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-4"
          >
            <div>
              <p className="font-semibold text-white">
                {e.title}{' '}
                {!e.is_published && (
                  <span className="ml-2 rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                    Draft
                  </span>
                )}
              </p>
              <p className="text-sm text-slate-500">
                {e.place} · {new Date(e.start_time).toLocaleString()}
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/events/${e.id}/edit`}
                className="rounded-md bg-emerald-950 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-900"
              >
                Edit
              </Link>
              <form action={deleteEvent.bind(null, e.id)}>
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
