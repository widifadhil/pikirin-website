// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL / BASE_PATH come from the deploy workflow (see DEPLOYMENT.md).
// Local default: http://localhost:4321 at the root.
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  build: { inlineStylesheets: 'always' }, // one less render-blocking request (CSS is ~10 kB gzip)
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
