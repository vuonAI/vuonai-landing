const STYLES = '/home/styles.css';
const CHRISTMAS = '/home/christmas.css';
const SECTIONS = '/home/sections.css';
const KIT = '/home/kit.css';
const ABOUT = '/home/about.css';
const AI_AGENTS = '/home/ai-agents.css';
const PRICING = '/home/pricing.css';

/** Every page stylesheet in cascade order: a page that uses two of them gets them in this order. */
export const PAGE_STYLESHEETS = [STYLES, CHRISTMAS, SECTIONS, KIT, ABOUT, AI_AGENTS, PRICING];

const KIT_PAGE = [STYLES, SECTIONS, KIT];

const STYLESHEETS_BY_ROUTE: Record<string, string[]> = {
  '/': [STYLES, CHRISTMAS],
  '/khoa-hoc': [STYLES, SECTIONS, AI_AGENTS],
  '/lo-trinh': KIT_PAGE,
  '/hoc-phi': [STYLES, SECTIONS, PRICING],
  '/doanh-nghiep': KIT_PAGE,
  '/ve-vuonai': [STYLES, SECTIONS, ABOUT]
};

/** Returns the `/home/*.css` stylesheets a route renders with, or none for routes styled only by the app bundle. */
export function getPageStylesheets(routeId: string | null | undefined): string[] {
  if (!routeId) return [];

  return STYLESHEETS_BY_ROUTE[routeId] ?? [];
}
