import { getCollection } from 'astro:content';

/** Newest first; undated projects go last. */
export const projects = (await getCollection('projects')).sort((a, b) =>
  (b.data.started ?? '').localeCompare(a.data.started ?? ''),
);
