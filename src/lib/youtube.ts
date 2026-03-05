import media from '@/content/media.json';
import { Clip } from './types';

type YouTubeItem = {
  id: { videoId: string };
  snippet: {
    title: string;
    description: string;
  };
};

type YouTubeSearchResponse = {
  items: YouTubeItem[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isYouTubeItem(value: unknown): value is YouTubeItem {
  if (!isRecord(value)) return false;

  const id = value.id;
  const snippet = value.snippet;

  if (!isRecord(id) || !isRecord(snippet)) return false;

  return (
    typeof id.videoId === 'string' &&
    typeof snippet.title === 'string' &&
    typeof snippet.description === 'string'
  );
}

function parseYouTubeSearchResponse(value: unknown): YouTubeSearchResponse | null {
  if (!isRecord(value) || !Array.isArray(value.items)) return null;

  const items = value.items.filter(isYouTubeItem);

  if (!items.length) return null;

  return { items };
}

export async function getYoutubeClips(): Promise<Clip[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;

  if (!apiKey || !channelId) return media.clipsFallback;

  try {
    const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=8&type=video`;
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) return media.clipsFallback;

    const data = parseYouTubeSearchResponse(await res.json());
    if (!data) return media.clipsFallback;

    return data.items.map((item) => ({
      title: item.snippet.title,
      youtubeId: item.id.videoId,
      description: item.snippet.description
    }));
  } catch {
    return media.clipsFallback;
  }
}
