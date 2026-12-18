import type { APIRoute } from 'astro';
import { renderToolsMarkdown } from '../data/tools';

export const GET: APIRoute = async () => {
  return new Response(renderToolsMarkdown(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
