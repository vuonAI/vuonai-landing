import { LINES, STAGES, type Stage } from './vuonai';

export interface TestimonialQuoteSegment {
  text: string;
  highlight?: boolean;
}

export interface CustomerTestimonial {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  companyLogo?: string;
  rating?: number;
  quote: TestimonialQuoteSegment[];
}

const CAPSTONE_ID = 'ket-trai';
const KEEPS_CAPITAL = /^(AI|API|RAG|Python|Git)\b/;
const lowerFirst = (text: string) => (KEEPS_CAPITAL.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1));
const isCapstone = (stage: Stage) => stage.id === CAPSTONE_ID;

// VuonAI chưa có lời chứng thực của người học, nên băng thẻ này kể về sản phẩm cuối mỗi level.
const levelCards: CustomerTestimonial[] = STAGES.filter((stage) => !isCapstone(stage)).flatMap((stage) =>
  LINES.map((line) => ({
    id: `${stage.id}-${line.id}`,
    name: `${stage.tag}: ${stage.name}`,
    role: `${line.name} · ${stage.months}`,
    quote: [
      { text: `Ba chủ đề: ${stage.topics[line.id].map(lowerFirst).join('; ')}. ` },
      { text: `Sản phẩm cuối level: ${lowerFirst(stage.product[line.id])}.`, highlight: true }
    ]
  }))
);

const capstoneCards: CustomerTestimonial[] = STAGES.filter(isCapstone).map((stage) => ({
  id: stage.id,
  name: `${stage.tag}: ${stage.name}`,
  role: `Hai hướng ghép đội · ${stage.months}`,
  quote: [
    { text: `${stage.topics[LINES[0].id].join('; ')}. ` },
    { text: `Sản phẩm: ${lowerFirst(stage.product[LINES[0].id])}.`, highlight: true }
  ]
}));

export const customerTestimonials: CustomerTestimonial[] = [...levelCards, ...capstoneCards];

/** Dải chữ chạy dưới hero: mỗi level lấy một chủ đề của từng hướng. */
export const STRIP_TOPICS: string[] = STAGES.filter((stage) => !isCapstone(stage)).flatMap((stage) =>
  LINES.map((line) => stage.topics[line.id][1])
);
