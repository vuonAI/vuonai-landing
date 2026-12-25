import type { UseCase, UseCaseCard } from './use-cases';
import { LINES, STAGES, type Line, type Stage } from './vuonai';

const APPLY_CTA = { label: 'Ứng tuyển', href: '/ung-tuyen' };
const ROADMAP_CTA = { label: 'Xem cả lộ trình', href: '/lo-trinh' };
const LEVEL_STAGES = STAGES.filter((stage) => stage.id !== 'ket-trai');
const CAPSTONE = STAGES.find((stage) => stage.id === 'ket-trai')!;

const frame = (inner: string, extraClass = '') =>
  `<div class="kg-ill${extraClass ? ` ${extraClass}` : ''}" aria-hidden="true">${inner}</div>`;

/** A question from a learner and the Mentor's reply. */
function chatIll(question: string, answer: string) {
  return frame(
    `<div class="il-chat"><div class="q"><img src="/home/images/av-b.jpg" alt="">${question}</div><div class="a">${answer}</div><div class="in-box">Đặt câu hỏi…<i>↑</i></div></div>`
  );
}

/** A bar chart with a title and a small tag. */
function barsIll(title: string, tag: string) {
  const heights = [20, 32, 41, 48, 55, 60, 66, 72];
  const bars = heights
    .map(
      (height, index) =>
        `<i style="--h:${height};--i:${index}" class="${index === heights.length - 1 ? 'hi' : ''}"></i>`
    )
    .join('');

  return frame(`<div class="il-bars"><b>${title}<span>${tag}</span></b><div>${bars}</div></div>`);
}

/** A cloud of short labels that light up in turn. */
function wordsIll(words: string[]) {
  const chips = words.map((word, index) => `<span class="${index === 0 ? 'on' : ''}">${word}</span>`).join('');

  return frame(`<div class="il-lang" data-cycle="900">${chips}</div>`);
}

/** A task card with a deadline and a row of status chips. */
function taskIll(title: string, note: string, steps: string[]) {
  const chips = steps.map((step, index) => `<span class="${index === 0 ? 'on' : ''}">${step}</span>`).join('');

  return frame(
    `<div class="il-goal"><div class="card"><b>${title}</b><small>${note}</small><div class="track"></div></div><div class="rem" data-cycle="1400">${chips}</div></div>`
  );
}

/** A short checklist card with a heading and a tag. */
function listIll(heading: string, tag: string, items: string[]) {
  const rows = items.map((item) => `<li>${item}</li>`).join('');

  return frame(
    `<div class="il-pricing il-academy"><div class="pp-stack"><div class="pp on"><b>${heading}</b><small>${tag}</small><ul>${rows}</ul></div></div><div class="il-chips" data-cycle="1700"><span class="on">${tag}</span></div></div>`
  );
}

/** Four study groups with their progress. */
function groupsIll() {
  const groups = [
    { avatar: 'av-a', progress: 88 },
    { avatar: 'av-b', progress: 61 },
    { avatar: 'av-c', progress: 42 },
    { avatar: 'av-d', progress: 15 }
  ];
  const rows = groups
    .map(
      (group, index) =>
        `<div class="row" style="--i:${index}"><img src="/home/images/${group.avatar}.jpg" alt=""><span>Nhóm ${index + 1}</span><i class="bar" style="--w:${group.progress}"></i></div>`
    )
    .join('');

  return frame(`<div class="il-cohort">${rows}</div>`);
}

const sentence = (parts: string[]) => `${parts.join('. ')}.`;

function buildLinePage(
  line: Line,
  slug: string,
  heroEm: string,
  images: { hero: string; first: string; second: string }
): UseCase {
  const [levelOne, levelTwo, levelThree, levelFour] = LEVEL_STAGES;
  const levelTitle = (stage: Stage) => `${stage.tag} · ${stage.name}`;
  const levelCards: UseCaseCard[] = [
    {
      title: levelTitle(levelOne),
      desc: sentence(levelOne.topics[line.id]),
      ill: listIll(levelOne.tag, levelOne.months, levelOne.topics[line.id])
    },
    {
      title: levelTitle(levelTwo),
      desc: sentence(levelTwo.topics[line.id]),
      ill: barsIll(`Tiến độ ${levelTwo.tag}`, levelTwo.months)
    },
    {
      title: levelTitle(levelThree),
      desc: sentence(levelThree.topics[line.id]),
      ill: chatIll(`Cuối ${levelThree.tag} em nộp gì ạ?`, `${levelThree.product[line.id]}.`)
    },
    {
      title: levelTitle(levelFour),
      desc: sentence(levelFour.topics[line.id]),
      ill: taskIll(`Sản phẩm cuối ${levelFour.tag}`, levelFour.months, ['Nộp bài', 'Mentor nhận xét', 'Được duyệt'])
    }
  ];

  return {
    slug,
    tab: 'Hướng học',
    strip: {
      heading: `Chủ đề của hướng ${line.name}, từ Level 1 đến Level 4`,
      items: LEVEL_STAGES.flatMap((stage) => stage.topics[line.id])
    },
    ctas: [APPLY_CTA, ROADMAP_CTA],
    heroTitle: `${line.name},`,
    heroEm,
    heroSub: `${line.promise} ${line.requirement}`,
    bg: images.hero,
    kgHead: 'Bốn level, mỗi level một sản phẩm',
    kgSub: `Mỗi level kéo dài ba tháng. Đây là chủ đề của từng level ở hướng ${line.name}.`,
    kgCards: [
      ...levelCards,
      {
        title: `${CAPSTONE.tag} · ${CAPSTONE.name}`,
        desc: `${CAPSTONE.months}. Hai hướng ghép đội làm dự án từ bài toán thực tế và trình bày tại Demo Day.`,
        ill: wordsIll([
          'Dự án theo đội',
          'Bài toán thực tế',
          'Master kèm',
          'Mentor kèm',
          'Demo Day',
          'Hai hướng ghép đội'
        ])
      },
      { title: 'Ai nên học hướng này', desc: line.audience[0], ill: groupsIll() }
    ],
    fcCards: [
      {
        title: 'Học xong bạn làm được gì.',
        desc: `${line.outcomes.skills} ${line.outcomes.knowledge}`,
        caption: 'Mỗi level kết thúc bằng một sản phẩm',
        pill: 'Kết quả',
        image: images.first,
        features: LEVEL_STAGES.map((stage) => stage.product[line.id])
      },
      {
        title: 'Đầu vào và cách vào chương trình.',
        desc: `${line.requirement} Bạn vào chương trình qua phỏng vấn với Mentor hoặc Master, rồi học cùng một nhóm 6 đến 8 người.`,
        caption: 'Vào chương trình qua phỏng vấn',
        pill: 'Đầu vào',
        image: images.second,
        features: ['Vào qua phỏng vấn', 'Nhóm 6 đến 8 người', 'Mentor chữa bài']
      }
    ]
  };
}

const linePages: UseCase[] = [
  buildLinePage(LINES[0], 'ai-ung-dung', 'không cần lập trình', {
    hero: '/vuonai/stock/ung-dung-hero.jpg',
    first: '/vuonai/stock/ung-dung-1.jpg',
    second: '/vuonai/stock/ung-dung-2.jpg'
  }),
  buildLinePage(LINES[1], 'ai-ky-thuat', 'tự tay xây sản phẩm', {
    hero: '/vuonai/stock/ky-thuat-hero.jpg',
    first: '/vuonai/stock/ky-thuat-1.jpg',
    second: '/vuonai/stock/ky-thuat-2.jpg'
  })
];

export const PROGRAM_PAGES: UseCase[] = linePages;

/** Returns a programme page (learning track, workshop, garden) by slug. */
export function getProgramPage(slug: string): UseCase | undefined {
  return PROGRAM_PAGES.find((programPage) => programPage.slug === slug);
}
