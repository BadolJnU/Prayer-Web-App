import EventForm from '@/components/admin/EventForm';
import { createEvent } from '@/lib/actions/events';

export default function NewEventPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">New event</h1>
      <div className="max-w-xl rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <EventForm action={createEvent} />
      </div>
    </div>
  );
}
