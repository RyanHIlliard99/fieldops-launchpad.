import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`        -> normal static build in dist/ (Vercel / Netlify / Replit)
// `npm run build:single` -> one self-contained dist/index.html (email it, host it anywhere)
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  server: { port: 5173 },
}));
