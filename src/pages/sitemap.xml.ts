import type { APIRoute } from 'astro';
import { projects } from '../projects';

/** Pages for search engines to list. /valentine is left out on purpose. */
export const GET: APIRoute = ({ site }) => {
  const paths = ['/', ...projects.map(({ id }) => `/projects/${id}`)];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
  );
};
