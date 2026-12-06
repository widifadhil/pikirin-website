import { getCollection, type CollectionEntry } from 'astro:content';

export type Episode = CollectionEntry<'episodes'>;

// The one place that decides what is public: drafts and scheduled episodes never render.
export async function getPublishedEpisodes(): Promise<Episode[]> {
  const all = await getCollection('episodes', (e) => e.data.status === 'published' && !!e.data.youtubeVideoId);
  return all.sort((a, b) => (b.data.publishedAt?.getTime() ?? 0) - (a.data.publishedAt?.getTime() ?? 0));
}

export const formatDuration = (s?: number) =>
  s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : null;

export const formatDate = (d?: Date) =>
  d?.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });

export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
