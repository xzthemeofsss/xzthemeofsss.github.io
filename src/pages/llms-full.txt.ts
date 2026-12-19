import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderToolsMarkdown } from '../data/tools';
import { SITE_CONFIG } from '../site.config';

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? SITE_CONFIG.url).replace(/\/$/, '');
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const sections: string[] = [
    '# NinePointEight',
    `Source: ${base}`,
    '',
  ];

  for (const post of posts) {
    const body =
      post.id === 'agent-tools'
        ? renderToolsMarkdown().replace(/^# Agent 工具\n+/, '').trim()
        : (post.body ?? '').trim();

    sections.push(
      '---',
      '',
      `# ${post.data.title}`,
      `Date: ${post.data.date.toISOString().slice(0, 10)}`,
      `URL: ${base}/posts/${post.id}/`,
      '',
      body,
      ''
    );
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
