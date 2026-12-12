// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import og from 'astro-og';

// https://astro.build/config
export default defineConfig({
  site: 'https://therealpadster.github.io',
  integrations: [
    sitemap(),
    og(),
  ],
  trailingSlash: 'never',
  build: { format: 'file' },
});
