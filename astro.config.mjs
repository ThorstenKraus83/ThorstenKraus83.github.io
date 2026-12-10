// @ts-check
import { defineConfig } from 'astro/config';

// Adresse der Seite (wichtig für Canonical-URLs, Sitemap, RSS, JSON-LD)
export default defineConfig({
  site: 'https://www.thorsten-kraus.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-default' } } },
});
