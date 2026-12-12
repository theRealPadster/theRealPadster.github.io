// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://therealpadster.github.io',
  integrations: [sitemap()],
  trailingSlash: 'never',
  build: { format: 'file' },
});
