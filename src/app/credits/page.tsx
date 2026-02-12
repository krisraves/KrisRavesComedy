import creditsData from '@/content/credits.json';
import { EasterEggProvider } from '@/components/easter-egg-provider';

export default function CreditsPage() {
  return (
    <EasterEggProvider page="credits">
      <h1 className="text-4xl font-bold">Credits & References</h1>
      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Comedy Credits</h2>
        <ol className="mt-4 space-y-4 border-l border-slate-700 pl-5">
          {creditsData.credits.map((credit) => (
            <li key={`${credit.name}-${credit.year}`} className="relative rounded border border-slate-700 bg-slate-900 p-4">
              <span className="absolute -left-[29px] top-4 h-3 w-3 rounded-full bg-brand-500" />
              <p className="text-sm uppercase text-brand-500">{credit.category} · {credit.year}</p>
              <p className="text-lg font-semibold">{credit.name}</p>
              <p className="text-slate-300">{credit.notes}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">References</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {creditsData.references.map((ref) => (
            <article key={ref.name} className="rounded border border-slate-700 bg-slate-900 p-4">
              <p className="font-semibold">{ref.name}</p>
              <p className="text-slate-300">{ref.title} · {ref.organization}</p>
              <p className="text-sm text-slate-400">Contact: {ref.contact}</p>
            </article>
          ))}
        </div>
      </section>
    </EasterEggProvider>
  );
}
