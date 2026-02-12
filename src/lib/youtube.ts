import media from '@/content/media.json';
import { Clip } from './types';

export async function getYoutubeClips(): Promise<Clip[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;

  if (!apiKey || !channelId) return media.clipsFallback;

  try {
    const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=8&type=video`;
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) return media.clipsFallback;
    const data = await res.json();
    return data.items.map((item: any) => ({
      title: item.snippet.title,
      youtubeId: item.id.videoId,
      description: item.snippet.description
    }));
  } catch {
    return media.clipsFallback;
  }
}
