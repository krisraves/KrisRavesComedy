import media from '@/content/media.json';
import site from '@/content/site.json';
import { EasterEggProvider } from '@/components/easter-egg-provider';
import { MediaGallery } from '@/components/media-gallery';
import { getYoutubeClips } from '@/lib/youtube';
import { ClipsStrip } from '@/components/clips-strip';

export default async function MediaPage() {
  const clips = await getYoutubeClips();
  return (
    <EasterEggProvider page="media">
      <h1 className="text-4xl font-bold">Media</h1>
      <div className="mt-6 space-y-10">
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Headshots</h2>
          <MediaGallery items={media.headshots} />
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-semibold">On-stage Photos</h2>
          <MediaGallery items={media.onstage} />
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Clips</h2>
          <ClipsStrip clips={clips} />
          <p className="mt-3 text-sm text-slate-400">If the YouTube API key is missing, fallback clips from /src/content/media.json are used. Channel: <a href={site.youtube.channelUrl} className="text-brand-500">{site.youtube.channelUrl}</a></p>
        </section>
      </div>
    </EasterEggProvider>
  );
}
