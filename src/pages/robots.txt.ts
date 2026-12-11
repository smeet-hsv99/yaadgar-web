import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/url';

// Note: on a GitHub project site this file is not at the domain root, so search engines
// may ignore it. Submitting sitemap.xml in Google Search Console still works.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\nSitemap: ${absoluteUrl('sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
