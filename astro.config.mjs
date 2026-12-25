import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://konstantin-volodin.github.io',
  outDir: 'build',
  // Emit valentine.html rather than valentine/index.html, so URLs have no trailing slash.
  build: { format: 'file' },
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
