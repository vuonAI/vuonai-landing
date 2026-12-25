import { error } from '@sveltejs/kit';
import { getStagePage, STAGE_PAGES } from '$lib/data/stage-pages';

export const prerender = true;

export function entries() {
  return STAGE_PAGES.map((stagePage) => ({ stage: stagePage.slug }));
}

export function load({ params }) {
  const stagePage = getStagePage(params.stage);
  if (!stagePage) error(404, 'Không tìm thấy trang');

  return { stagePage };
}
