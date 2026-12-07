// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://marvelousliving.in',
  trailingSlash: 'ignore',
  // Some hosts and upload tools skip folders that start with an underscore,
  // so the built CSS and JS go in /assets instead of Astro's default /_astro.
  build: { assets: 'assets' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});