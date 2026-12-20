import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

// Domain später anpassen (SITE_URL in Coolify setzen)
export default defineConfig({
  site: process.env.SITE_URL || 'https://praxis.ad-d.info',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap()],
  server: { host: true, port: 4321 },
});
