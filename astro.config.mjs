// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adresse der Seite (wichtig für Canonical-URLs, Sitemap, RSS, JSON-LD)
export default defineConfig({
  site: 'https://thorstenkraus83.github.io',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [sitemap({ filter: (p) => !/\/(impressum|datenschutz)\//.test(p) })],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-default' } } },
});
