import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      // GitHub Pages serves 404.html for unknown paths, which lets the app handle /valentine etc.
      name: 'copy-404',
      apply: 'build',
      closeBundle() {
        copyFileSync('build/index.html', 'build/404.html')
      },
    },
  ],
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/shared/test/setupTests.ts',
  },
})
