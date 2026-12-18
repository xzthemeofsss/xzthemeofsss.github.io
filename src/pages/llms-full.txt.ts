import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderToolsMarkdown } from '../data/tools';

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? 'https://xzthemeofsss.github.io').replace(/\/$/, '');
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const sections: string[] = [
    `# xzthemeofsss — 全站纯文本合集`,
    `Source: ${base}`,
    '',
    '---',
    '',
    renderToolsMarkdown().trim(),
    '',
  ];

  for (const post of posts) {
    sections.push(
      '---',
      '',
      `# ${post.data.title}`,
      `Date: ${post.data.date.toISOString().slice(0, 10)}`,
      `URL: ${base}/posts/${post.id}/`,
      '',
      (post.body ?? '').trim(),
      ''
    );
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
