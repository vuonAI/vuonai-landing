import { SITE_NAME, SITE_ORIGIN } from '$lib/data/site-origin';
import type { MetaTagsProps } from 'svelte-meta-tags';

export const prerender = true;

const DEFAULT_META_TITLE = 'VuonAI | Nơi gieo hạt kỹ năng AI';
const DEFAULT_META_DESCRIPTION =
  'VuonAI dạy kỹ năng AI cho sinh viên, người đi làm và doanh nghiệp. Học đến đâu, làm được đến đó: mỗi chặng học kết thúc bằng một sản phẩm thật.';

export function load({ url }) {
  return {
    baseMetaTags: getBaseMetaTags(url),
    url: url.pathname
  };
}

const SHARE_IMAGE_PATH = '/og-image.jpg';
const SHARE_IMAGE_ALT = 'VuonAI, nơi gieo hạt kỹ năng AI: màn hình theo dõi tiến độ lớp học';

function getBaseMetaTags(url: URL) {
  const canonicalUrl = new URL(url.pathname, SITE_ORIGIN).href;
  const shareImageUrl = new URL(SHARE_IMAGE_PATH, SITE_ORIGIN).href;

  const metatags = Object.freeze({
    title: DEFAULT_META_TITLE,
    description: DEFAULT_META_DESCRIPTION,
    canonical: canonicalUrl,
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      locale: 'vi_VN',
      title: DEFAULT_META_TITLE,
      description: DEFAULT_META_DESCRIPTION,
      siteName: SITE_NAME,
      images: [
        {
          url: shareImageUrl,
          secureUrl: shareImageUrl,
          type: 'image/jpeg',
          width: 1200,
          height: 630,
          alt: SHARE_IMAGE_ALT
        }
      ]
    },
    twitter: {
      cardType: 'summary_large_image' as const,
      title: DEFAULT_META_TITLE,
      description: DEFAULT_META_DESCRIPTION,
      image: shareImageUrl,
      imageAlt: SHARE_IMAGE_ALT
    }
  }) satisfies MetaTagsProps;

  return metatags;
}
