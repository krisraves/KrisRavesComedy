import about from '@/content/about.json';
import site from '@/content/site.json';
import { EasterEggProvider } from '@/components/easter-egg-provider';

export default function AboutPage() {
  return (
    <EasterEggProvider page="about">
      <h1 className="text-4xl font-bold">About Kris Raves</h1>
      <div className="mt-6 space-y-4 text-slate-200">
        {about.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <a href={site.pressKitUrl} className="mt-8 inline-block rounded bg-brand-500 px-4 py-2 font-semibold hover:bg-brand-700">Download Press Kit</a>
    </EasterEggProvider>
  );
}
