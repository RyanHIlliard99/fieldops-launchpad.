import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`        -> normal static build in dist/ (Vercel / Netlify / Replit)
// `npm run build:single` -> one self-contained dist/index.html (email it, host it anywhere)
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  server: { port: 5173 },
  // Two pages: the launchpad (/) and the comparison page (/compare).
  // The single-file build only bundles the launchpad.
  build: mode === 'single' ? {} : {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        compare: resolve(__dirname, 'compare.html'),
      },
    },
  },
}));
