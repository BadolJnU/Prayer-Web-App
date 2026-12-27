import { getPublishedEvents, partitionEvents } from '@/lib/data';
import EventCard from '@/components/EventCard';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Events | Waikato Muslim Association',
};

export default async function EventsPage() {
  const events = await getPublishedEvents();
  const { upcoming, past } = partitionEvents(events);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-2 text-center text-3xl font-bold text-white">Events</h1>
      <p className="mb-10 text-center text-slate-400">
        Current and upcoming events at the Waikato Muslim Association.
      </p>

      <section className="mb-14">
        <h2 className="mb-4 text-xl font-bold text-white">Current &amp; Upcoming</h2>
        {upcoming.length === 0 ? (
          <p className="text-slate-500">No upcoming events at the moment. Check back soon.</p>
        ) : (
          <div className="space-y-5">
            {upcoming.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-slate-500">Past Events</h2>
          <div className="space-y-5 opacity-70">
            {past.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
