import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ORG_HUES, type Org } from './orgs';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      started: z.string().regex(/^\d{4}(-\d{2})?$/).optional(),
      org: z.enum(Object.keys(ORG_HUES) as [Org, ...Org[]]),
      tools: z.array(z.string()),
      /** How it is built, step by step. Shown in the side panel in place of `tools`. */
      outline: z.array(z.object({ name: z.string(), does: z.string() })).optional(),
      repo: z.url().optional(),
      site: z.url().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

export const collections = { projects };
