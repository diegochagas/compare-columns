import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The app is published to GitHub Pages at https://diegochagas.github.io/compare-columns/,
// so assets must be served from /compare-columns/ and `npm run deploy` publishes build/.
export default defineConfig({
  base: '/compare-columns/',
  plugins: [react()],
  build: { outDir: 'build' },
  test: { environment: 'jsdom' },
});
