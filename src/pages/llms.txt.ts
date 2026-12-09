import type { APIContext } from 'astro';
import { SITE, CERTIFICATES } from '../consts';
import { getPosts } from '../lib';

// llms.txt – kompakte, maschinenlesbare Übersicht für KI-Systeme (https://llmstxt.org)
export async function GET({ site }: APIContext) {
  const abs = (p: string) => new URL(p, site).href;
  const posts = await getPosts();
  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} ist ${SITE.jobTitle} bei ${SITE.employer.name} (${SITE.location}). Themen: ${SITE.knowsAbout.join(', ')}.

Zertifizierungen: ${CERTIFICATES.map((c) => c.name).join('; ')}.

## Profil

- [Über mich](${abs('/ueber-mich/')}): Werdegang, Kompetenzen und Kontakt
${SITE.sameAs.map((u) => `- [${u.includes('linkedin') ? 'LinkedIn' : new URL(u).hostname}](${u})`).join('\n')}

## Blog

${posts.map((p) => `- [${p.data.title}](${abs(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}

## Optional

- [RSS-Feed](${abs('/rss.xml')})
- [Impressum](${abs('/impressum/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
