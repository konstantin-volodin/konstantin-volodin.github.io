import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      started: z.string().regex(/^\d{4}-\d{2}$/).optional(),
      org: z.string(),
      // OKLCH hue (0-360) for the project's card and page
      hue: z.number(),
      tools: z.array(z.string()),
      repo: z.url().optional(),
      site: z.url().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

export const collections = { projects };
