import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    cover: z.string(),
    cover_alt: z.string().optional(),
    home: z.boolean().default(true),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    eyebrow: z.string().optional(),
    heading: z.string().optional(),
    lede: z.string().optional(),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    panelTitle: z.string().optional(),
    values: z.array(z.object({ title: z.string(), description: z.string() })).optional(),
    formPlaceholder: z.string().optional(),
    formButton: z.string().optional(),
    formNote: z.string().optional(),
    episodes: z.array(z.object({
      number: z.string(),
      duration: z.string(),
      title: z.string(),
      description: z.string(),
      image: z.string(),
      showNotes: z.string(),
    })).optional(),
  }),
});

export const collections = { posts, pages };
