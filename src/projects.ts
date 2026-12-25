import { getCollection, type CollectionEntry } from 'astro:content';

/** Latest first, by `started` month; undated projects go last. */
const started = ({ data }: CollectionEntry<'projects'>) => data.started ?? '';

export const projects = (await getCollection('projects')).sort((a, b) => started(b).localeCompare(started(a)));
