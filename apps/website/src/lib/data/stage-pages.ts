import { LINES, STAGES, type Stage } from './vuonai';

export interface StageRow {
  title: string;
  uses: string[];
  text: string;
  href: string;
}

export interface StagePage {
  slug: string;
  title: string;
  heroLines: string[];
  backgroundImage: string;
  strip: { heading: string; items: string[] };
  stats: Array<{ value: string; label: string }>;
  note: string;
  side: string;
  mentorNote: string;
  statement: string;
  groupLabel: string;
  groupImage: string;
  listHead: string;
  rows: StageRow[];
  cardText: string;
}

const CAPSTONE_ID = 'ket-trai';
const [applied, technical] = LINES;
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const BACKGROUNDS: Record<string, string> = {
  'level-1': '/vuonai/stock/level-1-thu-vien.jpg',
  'level-2': '/vuonai/stock/level-2-nhom-ba.jpg',
  'level-3': '/vuonai/stock/level-3-quanh-may.jpg',
  'level-4': '/vuonai/stock/level-4-bang-ghi-chu.jpg',
  [CAPSTONE_ID]: '/vuonai/stock/ket-trai-an-mung.jpg'
};

function buildLevelPage(stage: Stage): StagePage {
  const appliedProduct = stage.product[applied.id];
  const technicalProduct = stage.product[technical.id];

  return {
    slug: stage.id,
    title: `${stage.tag}: ${stage.name}`,
    heroLines: [`${stage.tag}:`, stage.name],
    backgroundImage: BACKGROUNDS[stage.id],
    strip: {
      heading: `Sáu chủ đề của ${stage.tag}`,
      items: [...stage.topics[applied.id], ...stage.topics[technical.id]]
    },
    stats: [
      { value: '3', label: 'tháng' },
      { value: '6', label: 'chủ đề' }
    ],
    note: `${stage.months}. Hai hướng học riêng, mỗi hướng ba chủ đề, và một sản phẩm cuối level.`,
    side: 'Thuộc chương trình Hạt giống vườn AI',
    mentorNote: 'Một Mentor kèm nhóm bạn suốt level.',
    statement: `Cuối ${stage.tag} bạn nộp một sản phẩm tự làm. Hướng ${applied.name}: ${lowerFirst(appliedProduct)}. Hướng ${technical.name}: ${lowerFirst(technicalProduct)}.`,
    groupLabel: 'Nhóm 6 đến 8 người',
    groupImage: '/vuonai/stock/nhom-ban-dai.jpg',
    listHead: `${stage.tag} học những gì`,
    rows: [
      {
        title: `Hướng ${applied.name}`,
        uses: stage.topics[applied.id],
        text: `Sản phẩm cuối level: ${lowerFirst(appliedProduct)}.`,
        href: '/ai-ung-dung'
      },
      {
        title: `Hướng ${technical.name}`,
        uses: stage.topics[technical.id],
        text: `Sản phẩm cuối level: ${lowerFirst(technicalProduct)}.`,
        href: '/ai-ky-thuat'
      },
      {
        title: 'Mentor chữa bài',
        uses: ['Nhận xét bài nộp', 'Hỏi đáp theo nhóm', 'Nhóm 6 đến 8 người'],
        text: 'Mentor nhận xét bài nộp và trả lời câu hỏi của nhóm trong suốt level. Bạn sửa theo nhận xét rồi nộp lại.',
        href: '/lo-trinh'
      },
      {
        title: 'Lên level bằng sản phẩm',
        uses: [appliedProduct, technicalProduct],
        text: 'Mentor duyệt sản phẩm thì bạn lên level tiếp theo. Mỗi sản phẩm được duyệt thành một trái trong khu vườn của bạn.',
        href: '/khu-vuon'
      }
    ],
    cardText: `${stage.months}. ${stage.topics[applied.id][0]}; ${lowerFirst(stage.topics[technical.id][0])}.`
  };
}

function buildCapstonePage(stage: Stage): StagePage {
  return {
    slug: stage.id,
    title: `${stage.tag}: ${stage.name}`,
    heroLines: [`${stage.tag}:`, stage.name],
    backgroundImage: BACKGROUNDS[stage.id],
    strip: {
      heading: 'Ba tháng Kết trái gồm những gì',
      items: [...stage.topics[applied.id], 'Demo Day']
    },
    stats: [
      { value: '3', label: 'tháng' },
      { value: '1', label: 'dự án nhóm' }
    ],
    note: `${stage.months}, sau Level 4. Kết trái không phải Level 5.`,
    side: 'Chặng cuối của Hạt giống vườn AI',
    mentorNote: 'Master và Mentor kèm từng đội.',
    statement:
      'Người học của hai hướng ghép đội làm một dự án từ bài toán thực tế, có Master và Mentor kèm, rồi trình bày tại Demo Day.',
    groupLabel: 'Hai hướng ghép đội',
    groupImage: '/vuonai/stock/doi-du-an.jpg',
    listHead: 'Ba tháng làm dự án',
    rows: [
      {
        title: 'Dự án theo đội',
        uses: stage.topics[applied.id],
        text: 'Sau bốn level học riêng, người học của hướng AI ứng dụng và AI kỹ thuật ghép chung một đội.',
        href: '/lo-trinh'
      },
      {
        title: 'Đề bài từ bài toán thực tế',
        uses: ['Bài toán thực tế', 'Đề bài từ doanh nghiệp'],
        text: 'Doanh nghiệp có thể gửi một bài toán thật làm đề bài cho các đội.',
        href: '/doanh-nghiep'
      },
      {
        title: 'Master và Mentor kèm cặp',
        uses: ['Master định hướng', 'Mentor theo sát từng đội'],
        text: 'Mỗi đội có Master và Mentor theo sát trong suốt ba tháng.',
        href: '/ve-vuonai'
      },
      {
        title: 'Demo Day',
        uses: ['Trình bày sản phẩm', 'Master, Mentor và khách mời'],
        text: 'Cuối lộ trình là Demo Day, nơi các đội trình bày sản phẩm. Người học nổi bật được mời làm Mentor tập sự.',
        href: '/khu-vuon'
      }
    ],
    cardText: `${stage.months}. Hai hướng ghép đội làm dự án và trình bày tại Demo Day.`
  };
}

export const STAGE_MEDIA = [
  '/vuonai/stock/chu-de-hoc-doi.jpg',
  '/vuonai/stock/chu-de-ngoai-san.jpg',
  '/vuonai/stock/chu-de-mentor.jpg',
  '/vuonai/stock/chu-de-ben-may.jpg'
];

export const STAGE_PAGES: StagePage[] = STAGES.map((stage) =>
  stage.id === CAPSTONE_ID ? buildCapstonePage(stage) : buildLevelPage(stage)
);

/** Returns the page for one level, or for the closing project stage, by slug. */
export function getStagePage(slug: string): StagePage | undefined {
  return STAGE_PAGES.find((stagePage) => stagePage.slug === slug);
}
