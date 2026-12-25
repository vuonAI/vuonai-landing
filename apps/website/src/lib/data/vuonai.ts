export type LineId = 'ung-dung' | 'ky-thuat';

export interface Line {
  id: LineId;
  name: string;
  promise: string;
  audience: string[];
  requirement: string;
  outcomes: { knowledge: string; skills: string };
}

export interface Stage {
  id: string;
  tag: string;
  name: string;
  months: string;
  topics: Record<LineId, string[]>;
  product: Record<LineId, string>;
}

export interface Program {
  id: string;
  kind: string;
  name: string;
  audience: string;
  points: string[];
  href: string;
  linkLabel: string;
}

export const LINES: Line[] = [
  {
    id: 'ung-dung',
    name: 'AI ứng dụng',
    promise: 'Dùng AI thành thạo trong học tập và công việc, không cần biết lập trình.',
    audience: [
      'Sinh viên mọi ngành, năm 1 đến năm 4: kinh tế, ngôn ngữ, truyền thông, thiết kế, giáo dục.',
      'Người mới tốt nghiệp muốn có kỹ năng AI vững trước khi đi làm.'
    ],
    requirement: 'Biết dùng máy tính và internet. Không cần biết lập trình.',
    outcomes: {
      knowledge: 'Hiểu cách AI hoạt động, giới hạn và rủi ro; dùng AI có trách nhiệm.',
      skills: 'Dùng thành thạo AI cho văn bản, dữ liệu, hình ảnh; tự động hóa công việc không cần code.'
    }
  },
  {
    id: 'ky-thuat',
    name: 'AI kỹ thuật',
    promise: 'Tự tay xây chatbot, agent và ứng dụng AI, học lập trình từ nền tảng.',
    audience: [
      'Sinh viên khối kỹ thuật, công nghệ: CNTT, kỹ thuật phần mềm, khoa học dữ liệu, điện, điện tử.',
      'Sinh viên ngành khác và người mới tốt nghiệp có tư duy logic, muốn làm sản phẩm AI.'
    ],
    requirement: 'Tư duy logic. Chưa biết lập trình vẫn học được, Python có ngay ở Level 1.',
    outcomes: {
      knowledge: 'Nắm cách mô hình ngôn ngữ, RAG và agent hoạt động; hiểu giới hạn và rủi ro.',
      skills: 'Tự xây, kiểm thử và đưa ứng dụng AI lên web; làm việc nhóm với mã nguồn.'
    }
  }
];

const CAPSTONE_TOPICS = [
  'Dự án thực chiến theo đội, ghép người học của hai hướng',
  'Đề bài từ bài toán thực tế',
  'Master và Mentor kèm cặp'
];

export const STAGES: Stage[] = [
  {
    id: 'level-1',
    tag: 'Level 1',
    name: 'Gieo hạt',
    months: 'Tháng 1–3',
    topics: {
      'ung-dung': ['AI là gì, dùng AI có trách nhiệm', 'Viết prompt hiệu quả', 'AI cho học tập và nghiên cứu'],
      'ky-thuat': ['Nền tảng AI và viết prompt', 'Python cơ bản cho AI', 'Làm việc với API mô hình ngôn ngữ']
    },
    product: {
      'ung-dung': 'Bộ prompt cá nhân cho việc học',
      'ky-thuat': 'Chương trình nhỏ gọi mô hình AI'
    }
  },
  {
    id: 'level-2',
    tag: 'Level 2',
    name: 'Nảy mầm',
    months: 'Tháng 4–6',
    topics: {
      'ung-dung': [
        'AI cho văn bản, bảng tính, trình chiếu',
        'AI tạo hình ảnh, video, thiết kế',
        'Phân tích dữ liệu với AI'
      ],
      'ky-thuat': [
        'Xây chatbot đầu tiên',
        'Xử lý, trực quan hóa dữ liệu với Python',
        'Git và làm việc nhóm với mã nguồn'
      ]
    },
    product: {
      'ung-dung': 'Báo cáo hoặc bộ truyền thông làm bằng AI',
      'ky-thuat': 'Chatbot có giao diện đơn giản'
    }
  },
  {
    id: 'level-3',
    tag: 'Level 3',
    name: 'Cây non',
    months: 'Tháng 7–9',
    topics: {
      'ung-dung': ['Tự động hóa công việc không cần code', 'Trợ lý AI riêng với kho tài liệu', 'AI theo ngành học'],
      'ky-thuat': ['Chatbot hỏi đáp trên tài liệu (RAG)', 'Agent và cách AI dùng công cụ', 'Đưa ứng dụng AI lên web']
    },
    product: {
      'ung-dung': 'Một quy trình tự động hoặc trợ lý AI chạy được',
      'ky-thuat': 'Ứng dụng AI chạy trên web'
    }
  },
  {
    id: 'level-4',
    tag: 'Level 4',
    name: 'Ra hoa',
    months: 'Tháng 10–12',
    topics: {
      'ung-dung': [
        'Thiết kế giải pháp AI cho bài toán thực tế',
        'Đánh giá chất lượng và rủi ro',
        'Trình bày sản phẩm AI'
      ],
      'ky-thuat': ['Kiểm thử và đánh giá ứng dụng AI', 'Hệ thống nhiều agent', 'An toàn, bảo mật ứng dụng AI']
    },
    product: {
      'ung-dung': 'Đề xuất giải pháp kèm bản dùng thử',
      'ky-thuat': 'Agent giải bài toán thực tế, có bộ kiểm thử'
    }
  },
  {
    id: 'ket-trai',
    tag: 'Vườn chung',
    name: 'Kết trái',
    months: 'Tháng 13–15',
    topics: { 'ung-dung': CAPSTONE_TOPICS, 'ky-thuat': CAPSTONE_TOPICS },
    product: {
      'ung-dung': 'Dự án nhóm, trình bày tại Demo Day',
      'ky-thuat': 'Dự án nhóm, trình bày tại Demo Day'
    }
  }
];

export const PROGRAMS: Program[] = [
  {
    id: 'hat-giong',
    kind: 'Dài hạn',
    name: 'Hạt giống vườn AI',
    audience: 'Sinh viên, người mới tốt nghiệp',
    points: ['Lộ trình 15 tháng, hai hướng học', 'Vào qua phỏng vấn', 'Mentor đồng hành từng đợt'],
    href: '/lo-trinh',
    linkLabel: 'Xem lộ trình'
  },
  {
    id: 'workshop',
    kind: 'Ngắn hạn',
    name: 'Workshop AI ngắn hạn',
    audience: 'Mọi người quan tâm đến AI',
    points: ['1–3 buổi mỗi chủ đề', 'Chủ đề làm mới liên tục', 'Mở cho cả người ngoài chương trình'],
    href: '/khoa-hoc?hinh-thuc=workshop',
    linkLabel: 'Xem workshop'
  },
  {
    id: 'doanh-nghiep',
    kind: 'Doanh nghiệp',
    name: 'Đào tạo AI cho doanh nghiệp',
    audience: 'Doanh nghiệp, tổ chức',
    points: ['Thiết kế theo nhu cầu từng đơn vị', 'Tại doanh nghiệp hoặc online', 'Dùng AI hiệu quả và an toàn'],
    href: '/doanh-nghiep',
    linkLabel: 'Gửi nhu cầu đào tạo'
  }
];

export const COMPANIONS = [
  { title: 'Mentor chữa bài', text: 'Hỏi đáp và nhận xét bài nộp theo nhóm trong suốt từng đợt.' },
  { title: 'Master Talk hằng tháng', text: 'Chia sẻ chuyên môn và kinh nghiệm thực tế trực tiếp từ Master.' },
  { title: 'Khen thưởng hằng tháng', text: 'Vinh danh người học và nhóm học nổi bật tại Master Talk.' },
  { title: 'Khu vườn của người học', text: 'Lên cấp vườn, nhận huy hiệu kỹ năng; mỗi sản phẩm là một "trái".' }
];

export function getLine(id: LineId): Line {
  return LINES.find((line) => line.id === id) ?? LINES[0];
}
