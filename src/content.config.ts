import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const GROUPS = ['Personal', 'Work', 'University & research'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      group: z.enum(GROUPS),
      order: z.number(),
      org: z.string().optional(),
      tools: z.array(z.string()),
      repo: z.url().optional(),
      site: z.url().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

export const collections = { projects };
