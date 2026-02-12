import Link from 'next/link';
import site from '@/content/site.json';
import shows from '@/content/shows.json';
import { EasterEggProvider } from '@/components/easter-egg-provider';
import { Section } from '@/components/section';
import { FeaturedMerch } from '@/components/featured-merch';
import { getYoutubeClips } from '@/lib/youtube';
import { ClipsStrip } from '@/components/clips-strip';

export default async function HomePage() {
  const clips = await getYoutubeClips();
  return (
    <EasterEggProvider page="home">
      <section className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-8">
        <h1 className="text-5xl font-extrabold">{site.name}</h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-200">{site.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${site.bookingEmail}`} className="rounded bg-brand-500 px-4 py-2 font-semibold hover:bg-brand-700">Book Me</a>
          <Link href="/media" className="rounded border border-slate-500 px-4 py-2 font-semibold">Watch Clips</Link>
          <Link href="/shows" className="rounded border border-slate-500 px-4 py-2 font-semibold">Upcoming Shows</Link>
        </div>
      </section>

      <Section title="Featured Clips">
        <ClipsStrip clips={clips} />
      </Section>

      <Section title="Featured Merch">
        <FeaturedMerch />
      </Section>

      <Section title="Next Shows">
        <div className="grid gap-4 sm:grid-cols-2">
          {shows.shows.slice(0, 2).map((show) => (
            <article key={show.date + show.venue} className="rounded border border-slate-700 bg-slate-900 p-4">
              <p className="font-semibold">{new Date(show.date).toLocaleDateString()}</p>
              <p>{show.venue} · {show.city}</p>
              <a href={show.ticketUrl} className="mt-2 inline-block text-brand-500 hover:text-brand-700">Tickets</a>
            </article>
          ))}
        </div>
      </Section>
    </EasterEggProvider>
  );
}
