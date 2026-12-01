import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// GitHub Pages: set automatically by the workflow. When you buy a domain,
// set SITE_URL=https://yourdomain.com and BASE_PATH=/ (see README).
export default defineConfig({
  site: process.env.SITE_URL || 'https://YOUR-GITHUB-USERNAME.github.io',
  base: process.env.BASE_PATH || '/mohini-numerology',
  integrations: [sitemap()],
});
