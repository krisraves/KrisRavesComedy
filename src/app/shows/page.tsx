import shows from '@/content/shows.json';
import { EasterEggProvider } from '@/components/easter-egg-provider';

export default function ShowsPage() {
  return (
    <EasterEggProvider page="shows">
      <h1 className="text-4xl font-bold">Shows</h1>
      {shows.mode === 'calendar' && shows.googleCalendarEmbedUrl ? (
        <iframe src={shows.googleCalendarEmbedUrl} title="Show Calendar" className="mt-6 h-[600px] w-full rounded border border-slate-700" />
      ) : (
        <div className="mt-6 grid gap-4">
          {shows.shows.map((show) => (
            <article key={show.date + show.venue} className="rounded border border-slate-700 bg-slate-900 p-4">
              <p className="font-semibold">{new Date(show.date).toLocaleDateString()}</p>
              <p>{show.venue} · {show.city}</p>
              <a href={show.ticketUrl} className="mt-2 inline-block text-brand-500">Get Tickets</a>
            </article>
          ))}
        </div>
      )}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Ticket Platforms</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {shows.ticketPlatforms.map((platform) => (
            <a key={platform.label} href={platform.url} className="rounded border border-slate-500 px-3 py-2">{platform.label}</a>
          ))}
        </div>
      </section>
    </EasterEggProvider>
  );
}
