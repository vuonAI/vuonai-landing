import { buildLlmsTxt } from '$lib/server/site-resources';

export const prerender = true;

/** Serves the short site description AI agents read first. */
export function GET() {
  return new Response(buildLlmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
