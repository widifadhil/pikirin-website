import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_KEYS } from './data/categories';

// One Markdown file per episode in src/content/episodes/. The body is the
// scientific explanation shown on the detail page. Only verified metadata.
const episodes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/episodes' }),
  schema: ({ image }) =>
    z.object({
      // Internal production id (EP001…). Optional: left out when not verified.
      episodeId: z.string().regex(/^EP\d{3,}$/).optional(),
      title: z.string(),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      description: z.string(),
      category: z.enum(CATEGORY_KEYS as [string, ...string[]]),
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
      youtubeVideoId: z.string().regex(/^[\w-]{11}$/).optional(),
      // Seconds, as reported by the YouTube Data API.
      duration: z.number().int().positive().optional(),
      publishedAt: z.coerce.date().optional(),
      // Only "published" episodes are rendered anywhere on the site.
      status: z.enum(['published', 'scheduled', 'draft']),
      sources: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      featured: z.boolean().default(false),
    }),
});

export const collections = { episodes };
