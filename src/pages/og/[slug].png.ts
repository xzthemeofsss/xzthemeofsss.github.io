import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderPostOgPng } from '../../lib/og';
import { SITE_CONFIG } from '../../site.config';

export async function getStaticPaths() {
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return posts.map((post, idx) => ({
    params: { slug: post.id },
    props: {
      post,
      index: String(idx + 1).padStart(2, '0'),
    },
  }));
}

export const GET: APIRoute = async ({ props, site }) => {
  const { post, index } = props as {
    post: Awaited<ReturnType<typeof getCollection<'posts'>>>[number];
    index: string;
  };
  const origin = new URL(site?.toString() ?? SITE_CONFIG.url);
  const png = await renderPostOgPng({
    index,
    title: post.data.title,
    description: post.data.description,
    date: post.data.date.toISOString().slice(0, 10),
    tags: post.data.tags,
    host: origin.host,
    path: `/posts/${post.id}/`,
  });

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
