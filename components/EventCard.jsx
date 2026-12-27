export default function EventCard({ event }) {
  const start = new Date(event.start_time);
  const end = event.end_time ? new Date(event.end_time) : null;

  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
      <h3 className="text-lg font-semibold text-white">{event.title}</h3>
      <p className="mt-2 whitespace-pre-line text-sm text-slate-400">{event.description}</p>
      <div className="mt-4 grid gap-2 text-sm text-slate-500 sm:grid-cols-3">
        <p>📍 {event.place}</p>
        <p>
          🗓️{' '}
          {start.toLocaleDateString(undefined, {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </p>
        <p>
          🕒 {start.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
          {end
            ? ` – ${end.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}`
            : ''}
        </p>
      </div>
    </article>
  );
}
