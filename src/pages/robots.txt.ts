import type { APIContext } from 'astro';

// KI-Crawler sind ausdrücklich erlaubt (GEO). Zum Ausschließen einzelne Bots mit "Disallow: /" ergänzen.
export function GET({ site }: APIContext) {
  const body = `User-agent: *
Allow: /

Sitemap: ${new URL('sitemap-index.xml', site).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
