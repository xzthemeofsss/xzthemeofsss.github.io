import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderToolsMarkdown } from '../../data/tools';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
};

export const GET: APIRoute = async ({ props, site }) => {
  const post = props.post;
  const base = (site?.toString() ?? 'https://xzthemeofsss.github.io').replace(/\/$/, '');
  const body =
    post.id === 'agent-tools'
      ? renderToolsMarkdown().replace(/^# Agent 工具\n+/, '').trim()
      : (post.body ?? '').trim();

  const md = [
    `# ${post.data.title}`,
    '',
    `> ${post.data.description}`,
    '',
    `- Date: ${post.data.date.toISOString().slice(0, 10)}`,
    `- URL: ${base}/posts/${post.id}/`,
    ...(post.data.tags.length ? [`- Tags: ${post.data.tags.join(', ')}`] : []),
    '',
    body,
    '',
  ].join('\n');

  return new Response(md, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
