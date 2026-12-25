import { buildSitemapMarkdown } from '$lib/server/site-resources';

export const prerender = true;

/** Serves the page list as Markdown. */
export function GET() {
  return new Response(buildSitemapMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
