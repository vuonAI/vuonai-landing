import { SITE_ORIGIN } from '$lib/data/site-origin';

export const prerender = true;

/** Allows all crawlers and points them at the sitemap. */
export function GET() {
  const sitemapUrl = new URL('/sitemap.xml', SITE_ORIGIN).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
