import type { APIRoute } from 'astro';
import { renderSiteOgPng } from '../lib/og';
import { SITE_CONFIG } from '../site.config';

export const GET: APIRoute = async ({ site }) => {
  const origin = new URL(site?.toString() ?? SITE_CONFIG.url);
  const png = await renderSiteOgPng(origin.host);

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
