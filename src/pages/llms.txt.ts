import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../site.config';

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? SITE_CONFIG.url).replace(/\/$/, '');
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const lines = [
    '# NinePointEight',
    '',
    '## 文章',
    '',
    ...posts.map(
      (p) =>
        `- [${p.data.title}](${base}/posts/${p.id}.md) (${p.data.date.toISOString().slice(0, 10)}): ${p.data.description}`
    ),
    '',
    '## 全文合集',
    '',
    `- [llms-full.txt](${base}/llms-full.txt): 全站文章纯 Markdown 合集`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
