import { buildSitemapXml } from '$lib/server/site-resources';

export const prerender = true;

/** Lists the homepage and every public page for search engines. */
export function GET() {
  const buildDate = new Date().toISOString().slice(0, 10);

  return new Response(buildSitemapXml(buildDate), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
