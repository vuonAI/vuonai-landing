interface PlanFeature {
  text: string;
  isPlus?: boolean;
  note?: string;
}

interface PlanAction {
  style: 'blue' | 'line';
  href: string;
  text: string;
}

export interface TuitionPlan {
  name: string;
  tag?: string;
  description: string;
  customPrice: string;
  customBill: string;
  chip: string;
  cta: PlanAction;
  features: PlanFeature[];
  isMain?: boolean;
  isEnterprise?: boolean;
  delay: string;
}

const PRICE_PENDING = 'Sẽ công bố';

const SEED_FEATURES: PlanFeature[] = [
  { text: 'Lộ trình 15 tháng: 4 level và đợt dự án' },
  { text: 'Mentor chữa bài theo nhóm' },
  { text: 'Master Talk hằng tháng' },
  { text: '4 sản phẩm cá nhân và 1 dự án nhóm' },
  { text: 'Khu vườn và huy hiệu kỹ năng' },
  { text: 'Demo Day cuối lộ trình' }
];

export const CLOUD_PLANS: TuitionPlan[] = [
  {
    name: 'Workshop AI ngắn hạn',
    description: 'Cho mọi người quan tâm đến AI.',
    customPrice: PRICE_PENDING,
    customBill: 'Tính theo từng workshop',
    chip: '1–3 buổi mỗi chủ đề',
    cta: { style: 'line', href: '/khoa-hoc', text: 'Xem chủ đề' },
    features: [
      { text: 'Mở cho mọi người' },
      { text: 'Chủ đề làm mới liên tục' },
      { text: 'Kết thúc bằng một kết quả dùng được ngay' },
      { text: 'Thành viên Hạt giống được ưu đãi' }
    ],
    delay: '0s'
  },
  {
    name: 'Hạt giống · AI ứng dụng',
    tag: 'Dài hạn',
    description: 'Dùng AI thành thạo, không cần biết lập trình.',
    customPrice: PRICE_PENDING,
    customBill: 'Tính theo level, mỗi level 3 tháng',
    chip: 'Vào qua phỏng vấn',
    cta: { style: 'blue', href: '/ung-tuyen', text: 'Ứng tuyển' },
    features: SEED_FEATURES,
    isMain: true,
    delay: '.08s'
  },
  {
    name: 'Hạt giống · AI kỹ thuật',
    tag: 'Dài hạn',
    description: 'Tự xây chatbot, agent và ứng dụng AI.',
    customPrice: PRICE_PENDING,
    customBill: 'Tính theo level, mỗi level 3 tháng',
    chip: 'Python học ngay ở Level 1',
    cta: { style: 'line', href: '/ung-tuyen', text: 'Ứng tuyển' },
    features: [...SEED_FEATURES, { text: 'Git và làm việc nhóm với mã nguồn', isPlus: true }],
    delay: '.16s'
  },
  {
    name: 'Đào tạo cho doanh nghiệp',
    description: 'Cho doanh nghiệp, tổ chức.',
    customPrice: 'Báo giá riêng',
    customBill: 'Theo nhu cầu từng đơn vị',
    chip: 'Tại doanh nghiệp hoặc online',
    cta: { style: 'line', href: '/doanh-nghiep', text: 'Xem quy trình' },
    features: [
      { text: 'Thiết kế theo từng phòng ban' },
      { text: 'Tự động hóa việc lặp lại' },
      { text: 'Quy tắc dùng AI và bảo mật dữ liệu' },
      { text: 'Theo buổi hoặc theo khóa' }
    ],
    isEnterprise: true,
    delay: '.24s'
  }
];

export const LEVEL_FEE_NOTE = {
  hours: '3',
  unit: 'tháng',
  title: 'Học phí Hạt giống tính theo level',
  description:
    'Một level là một đợt học 3 tháng, một giá cho cả đợt. Bạn lên level khi sản phẩm cuối level được Mentor duyệt, không phải khi đóng thêm tiền.',
  href: '/lo-trinh',
  cta: 'Xem lộ trình'
};

export const WORKSHOP_PACK = {
  name: 'Gói buổi workshop',
  description: 'Dự kiến, chưa mở bán.',
  learnersLabel: 'Mỗi lượt dùng cho 1 buổi',
  features: [
    { text: 'Mua trước nhiều buổi workshop' },
    { text: 'Không dùng cho học phí Hạt giống' },
    { text: 'Giá và hạn dùng công bố khi mở bán' },
    { text: 'Cách hoàn tiền công bố khi mở bán' }
  ],
  href: '/khoa-hoc',
  cta: 'Xem chủ đề workshop'
};

export const COMPARE_PLAN_HEADERS = [
  { isFeature: true, label: 'So sánh', sub: 'Mỗi chương trình gồm những gì' },
  { label: 'Workshop', custom: PRICE_PENDING, sub: 'Theo từng workshop' },
  { label: 'AI ứng dụng', custom: PRICE_PENDING, sub: 'Theo level', isMain: true },
  { label: 'AI kỹ thuật', custom: PRICE_PENDING, sub: 'Theo level' },
  { label: 'Doanh nghiệp', custom: 'Báo giá riêng', sub: 'Theo nhu cầu' }
];

export const COMPARE_TABLE: { title: string; rows: { feature: string; values: (string | boolean)[] }[] }[] = [
  {
    title: 'Cách học',
    rows: [
      { feature: 'Thời lượng', values: ['1–3 buổi', '15 tháng', '15 tháng', 'Theo buổi hoặc khóa'] },
      { feature: 'Đầu vào', values: ['Mở cho mọi người', 'Phỏng vấn', 'Phỏng vấn', 'Theo đơn vị'] },
      { feature: 'Hình thức', values: ['Theo từng workshop', 'Online', 'Online', 'Tại chỗ hoặc online'] },
      { feature: 'Cần biết lập trình', values: [false, false, false, false] }
    ]
  },
  {
    title: 'Đồng hành',
    rows: [
      { feature: 'Mentor chữa bài theo nhóm', values: [false, true, true, false] },
      { feature: 'Master Talk hằng tháng', values: [false, true, true, false] },
      { feature: 'Khen thưởng hằng tháng', values: [false, true, true, false] },
      { feature: 'Khu vườn và huy hiệu kỹ năng', values: [false, true, true, false] }
    ]
  },
  {
    title: 'Kết quả',
    rows: [
      {
        feature: 'Sản phẩm',
        values: ['Một kết quả dùng ngay', '4 cá nhân, 1 nhóm', '4 cá nhân, 1 nhóm', 'Một việc áp dụng AI']
      },
      { feature: 'Demo Day', values: [false, true, true, false] },
      { feature: 'Cơ hội thành Mentor tập sự', values: [false, true, true, false] },
      { feature: 'Nội dung theo từng phòng ban', values: [false, false, false, true] }
    ]
  }
];

export const SELF_HOSTED_PLANS = [
  {
    name: 'Cách đóng học phí',
    description: 'Đóng theo level hay chia đợt.',
    price: PRICE_PENDING,
    priceSuffix: '',
    cta: { style: 'line', href: '/ung-tuyen', text: 'Xem cách ứng tuyển' },
    features: [{ text: 'Công bố cùng lịch tuyển sinh' }, { text: 'Ghi rõ từng khoản phải đóng' }],
    delay: '0s'
  },
  {
    name: 'Hoàn tiền',
    description: 'Khi bạn nghỉ giữa chừng.',
    price: PRICE_PENDING,
    priceSuffix: '',
    cta: { style: 'blue', href: '/ung-tuyen', text: 'Xem cách ứng tuyển' },
    features: [{ text: 'Công bố trước khi mở đơn ứng tuyển' }, { text: 'Ghi rõ được hoàn bao nhiêu, khi nào' }],
    isMain: true,
    delay: '.08s'
  },
  {
    name: 'Học bổng',
    description: 'Điều kiện và cách xét.',
    price: PRICE_PENDING,
    priceSuffix: '',
    cta: { style: 'line', href: '/ung-tuyen', text: 'Xem cách ứng tuyển' },
    features: [{ text: 'Công bố cùng lịch tuyển sinh' }, { text: 'Xét qua phỏng vấn' }],
    delay: '.16s'
  }
];

export const FAQ_ITEMS = [
  {
    question: 'Chưa biết lập trình có học được không?',
    answer:
      'Được. Hướng AI ứng dụng không cần biết lập trình. Hướng AI kỹ thuật dạy Python ngay từ Level 1, nên chưa biết lập trình vẫn theo được nếu bạn có tư duy logic.',
    open: true
  },
  {
    question: 'Ai học được chương trình Hạt giống?',
    answer:
      'Sinh viên từ năm 1 đến năm 4 ở mọi ngành và người mới tốt nghiệp. Bạn vào chương trình qua phỏng vấn với Mentor hoặc Master.'
  },
  {
    question: 'Học phí tính thế nào?',
    answer:
      'Học phí Hạt giống tính theo level. Mỗi level là một đợt 3 tháng, một giá cho cả đợt. Mức phí sẽ công bố cùng lịch tuyển sinh.'
  },
  {
    question: 'Trả nhiều tiền hơn có lên level nhanh hơn không?',
    answer: 'Không. Bạn chỉ lên level khi sản phẩm cuối level được Mentor duyệt.'
  },
  {
    question: 'Nghỉ giữa chừng có được hoàn tiền không?',
    answer: 'Chính sách hoàn tiền sẽ công bố cùng mức học phí, trước khi mở đơn ứng tuyển.'
  },
  {
    question: 'Workshop khác gì chương trình Hạt giống?',
    answer:
      'Workshop kéo dài 1 đến 3 buổi cho một chủ đề và mở cho mọi người. Hạt giống là lộ trình 15 tháng, vào qua phỏng vấn, có Mentor đồng hành.'
  },
  {
    question: 'Kết trái có phải Level 5 không?',
    answer:
      'Không. Kết trái là đợt dự án ba tháng sau Level 4: người học hai hướng ghép đội làm dự án và trình bày tại Demo Day.'
  },
  {
    question: 'VuonAI có nhận làm phần mềm cho doanh nghiệp không?',
    answer:
      'Không. VuonAI chỉ đào tạo. Doanh nghiệp có thể gửi bài toán thật làm đề bài học tập cho đợt dự án Kết trái.'
  }
];
