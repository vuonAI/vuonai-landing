export type ChristmasLayout = 'scene' | 'mobile';

/** The two never match together. A window that matches neither, such as a wide one with reduced motion on, keeps the standard hero. */
const LAYOUT_MEDIA: Record<ChristmasLayout, string> = {
  scene:
    '(min-width: 861px) and (min-height: 500px) and (min-aspect-ratio: 11/10) and (max-aspect-ratio: 5/2) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 860px), (max-height: 499px), (max-aspect-ratio: 1099/1000)'
};

const LAYOUT_CLASS: Record<ChristmasLayout, string> = { scene: 'xmas', mobile: 'xmas-mobile' };

const LAYOUTS: ChristmasLayout[] = ['scene', 'mobile'];

function applyLayoutClass(active: ChristmasLayout | null) {
  LAYOUTS.forEach((layout) => document.documentElement.classList.toggle(LAYOUT_CLASS[layout], layout === active));
}

/**
 * Reports which Christmas hero fits the window, now and whenever that changes, or null for the standard hero.
 * Returns a function that stops watching and restores the standard hero.
 */
export function watchChristmasLayout(onChange: (layout: ChristmasLayout | null) => void): () => void {
  const queries = LAYOUTS.map((layout) => ({ layout, media: window.matchMedia(LAYOUT_MEDIA[layout]) }));
  const update = () => {
    const layout = queries.find(({ media }) => media.matches)?.layout ?? null;
    applyLayoutClass(layout);
    onChange(layout);
  };

  queries.forEach(({ media }) => media.addEventListener('change', update));
  update();

  return () => {
    queries.forEach(({ media }) => media.removeEventListener('change', update));
    applyLayoutClass(null);
    onChange(null);
  };
}

const headLayoutChecks = LAYOUTS.map(
  (layout) =>
    `if(matchMedia('${LAYOUT_MEDIA[layout]}').matches)document.documentElement.classList.add('${LAYOUT_CLASS[layout]}')`
).join(';');

/** Inline script for the prerendered head. Sets the layout class before first paint. */
export const CHRISTMAS_HERO_HEAD_SCRIPT = `<script>(function(){${headLayoutChecks}})()</script>`;
