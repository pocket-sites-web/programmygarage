import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/lib/site.ts';
import { thinRemoteIds, thinOpenerPaths } from './src/lib/data.ts';

const thin = thinRemoteIds();
const thinOpeners = thinOpenerPaths();

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap({ lastmod: new Date(), filter: (page) => !page.includes('/404') && !thin.has(page.match(/\/remotes\/([^/]+)\/$/)?.[1] ?? '') && !thinOpeners.has(new URL(page).pathname) })],
});
