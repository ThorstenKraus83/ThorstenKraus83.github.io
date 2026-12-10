import type { APIContext } from 'astro';
import { getPosts } from '../lib';

// Sitemap unter /sitemap.xml. Impressum und Datenschutz sind bewusst nicht enthalten.
// Neue Seiten hier in `pages` ergänzen; Blogartikel kommen automatisch hinzu.
export async function GET({ site }: APIContext) {
  const posts = await getPosts();
  const day = (d: Date) => d.toISOString().slice(0, 10);
  const latest = posts.length ? day(posts[0].data.updatedDate ?? posts[0].data.pubDate) : undefined;

  const pages: { path: string; lastmod?: string }[] = [
    { path: '/', lastmod: latest },
    { path: '/ueber-mich/', lastmod: day(new Date()) },
    { path: '/blog/', lastmod: latest },
    ...posts.map((p) => ({ path: `/blog/${p.id}/`, lastmod: day(p.data.updatedDate ?? p.data.pubDate) })),
  ];

  const urls = pages
    .map(({ path, lastmod }) => `  <url>\n    <loc>${new URL(path, site).href}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
