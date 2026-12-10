import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Multi-page build: index.html and journey.html are real files, so the static
// host needs no rewrite rules. Everything else the live site serves (cv PDFs,
// /learn, /dani, /assets, resume.html) is copied by scripts/copy-static.mjs.
export default defineConfig({
  appType: 'mpa',
  publicDir: false,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  optimizeDeps: { entries: ['index.html', 'journey.html'] },
  build: {
    assetsDir: 'app',
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./index.html', import.meta.url)),
        journey: fileURLToPath(new URL('./journey.html', import.meta.url)),
      },
    },
  },
})
