import { getCollection } from 'astro:content';

/** Latest first, by `updated` month or else `started`; undated projects go last. */
const month = ({ data }: { data: { started?: string; updated?: string } }) => data.updated ?? data.started ?? '';

export const projects = (await getCollection('projects')).sort((a, b) => month(b).localeCompare(month(a)));
