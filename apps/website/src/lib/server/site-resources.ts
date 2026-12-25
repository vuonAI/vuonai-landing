import { SITE_PAGES } from '$lib/data/site';
import { SITE_NAME, SITE_ORIGIN } from '$lib/data/site-origin';
import { FAQ_ITEMS } from '$lib/data/tuition';
import { LINES, PROGRAMS, STAGES } from '$lib/data/vuonai';

const HOME_PAGE = {
  path: '/',
  title: 'Trang chủ',
  description:
    'VuonAI dạy kỹ năng AI cho sinh viên, người đi làm và doanh nghiệp. Mỗi chặng học kết thúc bằng một sản phẩm thật.'
};
const SITE_SUMMARY =
  'VuonAI (Vườn AI) là dự án giáo dục kỹ năng AI. Chương trình dài hạn Hạt giống vườn AI có hai hướng học (AI ứng dụng và AI kỹ thuật), bốn level, mỗi level 3 tháng và kết thúc bằng một sản phẩm do người học tự làm, được Mentor duyệt. VuonAI còn có workshop AI ngắn hạn và đào tạo AI cho doanh nghiệp.';
const PENDING_NOTE =
  'Học phí, lịch tuyển sinh và đơn ứng tuyển chưa được công bố. Khi có, chúng sẽ xuất hiện ở trang Học phí và trang Ứng tuyển.';

const allPages = [HOME_PAGE, ...SITE_PAGES];
const absoluteUrl = (path: string) => new URL(path, SITE_ORIGIN).href;
const pageLinks = () => allPages.map((page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`);

/** Builds the XML sitemap of every public page, stamped with the build date. */
export function buildSitemapXml(lastModified: string): string {
  const entries = allPages
    .map((page) => `  <url><loc>${absoluteUrl(page.path)}</loc><lastmod>${lastModified}</lastmod></url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

/** Builds the same page list as Markdown, for readers and AI agents. */
export function buildSitemapMarkdown(): string {
  return [`# Sơ đồ trang ${SITE_NAME}`, '', ...pageLinks(), ''].join('\n');
}

/** Builds llms.txt: a short description of VuonAI and where each topic lives. */
export function buildLlmsTxt(): string {
  return [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_SUMMARY}`,
    '',
    PENDING_NOTE,
    '',
    '## Các trang',
    '',
    ...pageLinks(),
    '',
    '## Nội dung đầy đủ',
    '',
    `- [llms-full.txt](${absoluteUrl('/llms-full.txt')}): chương trình, lộ trình từng level và câu hỏi thường gặp trong một tệp.`,
    `- [Sơ đồ trang](${absoluteUrl('/sitemap.md')}): danh sách trang dạng Markdown.`,
    ''
  ].join('\n');
}

/** Builds llms-full.txt: programmes, both learning tracks level by level, and the FAQ. */
export function buildLlmsFullTxt(): string {
  const programmes = PROGRAMS.map(
    (programme) =>
      `### ${programme.name} (${programme.kind})\n\nDành cho: ${programme.audience}.\n\n${programme.points.map((point) => `- ${point}`).join('\n')}`
  );
  const tracks = LINES.map((line) => {
    const levels = STAGES.map(
      (stage) =>
        `#### ${stage.tag}: ${stage.name} (${stage.months})\n\n${stage.topics[line.id].map((topic) => `- ${topic}`).join('\n')}\n\nSản phẩm cuối chặng: ${stage.product[line.id]}.`
    );

    return [
      `### Hướng ${line.name}`,
      '',
      line.promise,
      '',
      `Yêu cầu đầu vào: ${line.requirement}`,
      '',
      `Dành cho:\n${line.audience.map((item) => `- ${item}`).join('\n')}`,
      '',
      ...levels
    ].join('\n');
  });
  const questions = FAQ_ITEMS.map((item) => `### ${item.question}\n\n${item.answer}`);

  return [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_SUMMARY}`,
    '',
    PENDING_NOTE,
    '',
    '## Ba chương trình',
    '',
    programmes.join('\n\n'),
    '',
    '## Lộ trình Hạt giống vườn AI theo từng hướng học',
    '',
    tracks.join('\n\n'),
    '',
    '## Câu hỏi thường gặp',
    '',
    questions.join('\n\n'),
    '',
    '## Các trang',
    '',
    ...pageLinks(),
    ''
  ].join('\n');
}
