export interface LibraryCourse {
  id: string;
  title: string;
  meta: string;
  image: string;
}

export interface AcademyTheme {
  background: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  onAccent: string;
  line: string;
  headingFont: string;
  radius: string;
  buttonRadius: string;
}

export interface Academy {
  id: string;
  name: string;
  domain: string;
  audience: string;
  kind: string;
  initials: string;
  learners: number;
  headline: string;
  cta: string;
  nav: string[];
  photo: string;
  person: string;
  personName: string;
  personRole: string;
  faces: string[];
  courseIds: string[];
  theme: AcademyTheme;
}

export const libraryCourses: LibraryCourse[] = [
  { id: 'level-1', title: 'Level 1 · Gieo hạt', meta: 'Tháng 1–3', image: '/home/images/onboarding.jpg' },
  { id: 'level-2', title: 'Level 2 · Nảy mầm', meta: 'Tháng 4–6', image: '/home/images/team-office-laptop.jpg' },
  { id: 'level-3', title: 'Level 3 · Cây non', meta: 'Tháng 7–9', image: '/home/images/plugin-pick.jpg' },
  { id: 'level-4', title: 'Level 4 · Ra hoa', meta: 'Tháng 10–12', image: '/home/images/analytics.jpg' },
  {
    id: 'ws-hoc-tap',
    title: 'AI cho học tập và đồ án',
    meta: 'Dự kiến · sinh viên',
    image: '/home/images/workshop.jpg'
  },
  {
    id: 'ws-van-phong',
    title: 'AI cho email, báo cáo, bảng tính',
    meta: 'Dự kiến · người đi làm',
    image: '/home/images/team-meeting.jpg'
  },
  {
    id: 'ws-kinh-doanh',
    title: 'Nội dung và hình ảnh sản phẩm',
    meta: 'Dự kiến · kinh doanh nhỏ',
    image: '/home/images/plugin-pick.jpg'
  },
  {
    id: 'ws-lam-quen',
    title: 'Làm quen với AI trong một buổi',
    meta: 'Dự kiến · người mới',
    image: '/home/images/onboarding.jpg'
  },
  { id: 'dn-nhu-cau', title: 'Tìm hiểu nhu cầu', meta: 'Bước 1', image: '/home/images/team-meeting.jpg' },
  { id: 'dn-noi-dung', title: 'Thiết kế nội dung', meta: 'Bước 2', image: '/home/images/analytics.jpg' },
  { id: 'dn-dao-tao', title: 'Đào tạo', meta: 'Bước 3', image: '/home/images/workshop.jpg' },
  { id: 'dn-ket-qua', title: 'Kết quả', meta: 'Bước 4', image: '/home/images/team-office-laptop.jpg' }
];

export const academies: Academy[] = [
  {
    id: 'team',
    name: 'Hạt giống vườn AI',
    domain: 'hat-giong',
    audience: 'Sinh viên, người mới tốt nghiệp',
    kind: 'Hạt giống vườn AI',
    initials: 'HG',
    learners: 86,
    headline: 'Lộ trình 15 tháng. Mỗi chặng một sản phẩm.',
    cta: 'Xem lộ trình',
    nav: ['Lộ trình', 'Khóa học', 'Khu vườn'],
    photo: '/home/images/team-laptops.jpg',
    person: '/home/images/av-a.jpg',
    personName: 'Mentor',
    personRole: 'Chữa bài theo nhóm',
    faces: ['/home/images/av-b.jpg', '/home/images/av-d.jpg', '/home/images/av-c.jpg'],
    courseIds: ['level-1', 'level-2', 'level-3', 'level-4'],
    theme: {
      background: '#101216',
      surface: '#1b1e24',
      text: '#f3f3f1',
      muted: '#989ba3',
      accent: '#d6ff5c',
      onAccent: '#101216',
      line: '#2a2e36',
      headingFont: "ui-monospace, 'SF Mono', Menlo, monospace",
      radius: '4px',
      buttonRadius: '4px'
    }
  },
  {
    id: 'customers',
    name: 'Workshop AI',
    domain: 'workshop',
    audience: 'Mọi người quan tâm đến AI',
    kind: 'Workshop AI ngắn hạn',
    initials: 'WS',
    learners: 2410,
    headline: 'Một chủ đề, 1 đến 3 buổi, dùng được ngay.',
    cta: 'Xem chủ đề',
    nav: ['Chủ đề', 'Lịch', 'Đăng ký'],
    photo: '/home/images/plugin-pick.jpg',
    person: '/home/images/av-b.jpg',
    personName: 'Mentor',
    personRole: 'Dẫn workshop',
    faces: ['/home/images/av-a.jpg', '/home/images/av-c.jpg', '/home/images/av-e.jpg'],
    courseIds: ['ws-hoc-tap', 'ws-van-phong', 'ws-kinh-doanh', 'ws-lam-quen'],
    theme: {
      background: '#ffffff',
      surface: '#f0fbf5',
      text: '#0e0f13',
      muted: '#6b6e76',
      accent: '#2d985b',
      onAccent: '#ffffff',
      line: '#e5efe9',
      headingFont: 'inherit',
      radius: '12px',
      buttonRadius: '10px'
    }
  },
  {
    id: 'partners',
    name: 'VuonAI cho doanh nghiệp',
    domain: 'doanh-nghiep',
    audience: 'Doanh nghiệp, tổ chức',
    kind: 'Đào tạo AI cho doanh nghiệp',
    initials: 'DN',
    learners: 140,
    headline: 'Thiết kế theo công việc thật của từng phòng ban.',
    cta: 'Xem quy trình',
    nav: ['Quy trình', 'Nội dung', 'Liên hệ'],
    photo: '/home/images/hero-boardroom.jpg',
    person: '/home/images/av-d.jpg',
    personName: 'Master',
    personRole: 'Thiết kế chương trình',
    faces: ['/home/images/av-c.jpg', '/home/images/av-a.jpg', '/home/images/av-d.jpg'],
    courseIds: ['dn-nhu-cau', 'dn-noi-dung', 'dn-dao-tao', 'dn-ket-qua'],
    theme: {
      background: '#f5efe4',
      surface: '#ebe2d1',
      text: '#1c2a21',
      muted: '#6d6a5e',
      accent: '#1f6f4a',
      onAccent: '#f5efe4',
      line: '#ddd2bd',
      headingFont: "Georgia, 'Times New Roman', serif",
      radius: '14px',
      buttonRadius: '999px'
    }
  }
];

export function getCourse(courseId: string) {
  return libraryCourses.find((course) => course.id === courseId)!;
}

/**
 * Returns the inline CSS custom properties that paint a mock academy in its own brand.
 */
export function themeStyle(theme: AcademyTheme) {
  return [
    `--ac-bg: ${theme.background}`,
    `--ac-surface: ${theme.surface}`,
    `--ac-text: ${theme.text}`,
    `--ac-muted: ${theme.muted}`,
    `--ac-accent: ${theme.accent}`,
    `--ac-on-accent: ${theme.onAccent}`,
    `--ac-line: ${theme.line}`,
    `--ac-heading: ${theme.headingFont}`,
    `--ac-radius: ${theme.radius}`,
    `--ac-button-radius: ${theme.buttonRadius}`
  ].join('; ');
}
