import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? 'https://xzthemeofsss.github.io').replace(/\/$/, '');
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const lines = [
    '# xzthemeofsss',
    '',
    '> 个人技术笔记与 Agent 开发工具整理。',
    '',
    '## 专栏',
    '',
    `- [Agent 工具](${base}/tools.md): 日常顺手的 8 个 Agent 开发工具（网页版带交互演示：${base}/tools/）`,
    '',
    ...(posts.length
      ? [
          '## 文章',
          '',
          ...posts.map(
            (p) =>
              `- [${p.data.title}](${base}/posts/${p.id}.md) (${p.data.date.toISOString().slice(0, 10)}): ${p.data.description}`
          ),
          '',
        ]
      : []),
    '## 全文合集',
    '',
    `- [llms-full.txt](${base}/llms-full.txt): 全站文章与工具清单的纯 Markdown 合集`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
