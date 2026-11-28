import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production canonical URL. Keep in sync with src/config/site.ts.
export default defineConfig({
  site: 'https://eagletvaustralia.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Never inline scripts so the CSP can stay free of 'unsafe-inline' for script-src.
    build: { assetsInlineLimit: 0 },
  },
});
