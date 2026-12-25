import { buildLlmsFullTxt } from '$lib/server/site-resources';

export const prerender = true;

/** Serves the full programme, level and FAQ content in one text file. */
export function GET() {
  return new Response(buildLlmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
