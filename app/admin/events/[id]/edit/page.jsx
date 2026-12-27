import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import EventForm from '@/components/admin/EventForm';
import { updateEvent } from '@/lib/actions/events';

export default async function EditEventPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: event } = await supabase.from('events').select('*').eq('id', id).maybeSingle();
  if (!event) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Edit event</h1>
      <div className="max-w-xl rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <EventForm event={event} action={updateEvent.bind(null, event.id)} />
      </div>
    </div>
  );
}
