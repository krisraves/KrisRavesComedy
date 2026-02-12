import { Clip } from '@/lib/types';

export function ClipsStrip({ clips }: { clips: Clip[] }) {
  return (
    <div className="flex snap-x gap-4 overflow-x-auto pb-2">
      {clips.map((clip) => (
        <article key={clip.youtubeId} className="min-w-[320px] snap-start rounded-lg border border-slate-700 bg-slate-900 p-3">
          <iframe
            className="h-52 w-full rounded"
            src={`https://www.youtube.com/embed/${clip.youtubeId}`}
            title={clip.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
          <h3 className="mt-2 font-semibold">{clip.title}</h3>
          {clip.description && <p className="text-sm text-slate-300">{clip.description.slice(0, 110)}</p>}
        </article>
      ))}
    </div>
  );
}
