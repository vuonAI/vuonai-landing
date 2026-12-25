export interface SitePage {
  path: string;
  title: string;
  description: string;
}

/**
 * Facts the project owner has not confirmed yet. Each stays null until confirmed,
 * and pages show a "will be announced" state instead of a guess.
 */
export const SITE = {
  applyFormUrl: null as string | null,
  enrollmentWindow: null as string | null,
  contactEmail: null as string | null,
  levelFee: null as string | null
};

export const SITE_PAGES: SitePage[] = [
  {
    path: '/khoa-hoc',
    title: 'Khóa học',
    description:
      'Các khóa của chương trình Hạt giống vườn AI theo hai hướng AI ứng dụng và AI kỹ thuật, cùng workshop AI ngắn hạn.'
  },
  {
    path: '/lo-trinh',
    title: 'Lộ trình và cấp độ',
    description:
      'Lộ trình 15 tháng của Hạt giống vườn AI: bốn level, mỗi level 3 tháng và một sản phẩm thật, rồi đến đợt dự án Kết trái.'
  },
  {
    path: '/hoc-phi',
    title: 'Học phí và chính sách',
    description: 'Cách VuonAI tính học phí theo level và những chính sách sẽ được công bố cùng lịch tuyển sinh.'
  },
  {
    path: '/ung-tuyen',
    title: 'Ứng tuyển',
    description:
      'Bốn bước vào chương trình Hạt giống vườn AI: chọn hướng học, ứng tuyển online, phỏng vấn với Mentor hoặc Master, nhập học Level 1.'
  },
  {
    path: '/doanh-nghiep',
    title: 'Đào tạo AI cho doanh nghiệp',
    description: 'VuonAI thiết kế chương trình đào tạo AI theo nhu cầu từng đơn vị, tại doanh nghiệp hoặc online.'
  },
  {
    path: '/ve-vuonai',
    title: 'Về VuonAI',
    description: 'VuonAI là dự án giáo dục kỹ năng AI: người dạy là trọng tâm, mỗi chặng một sản phẩm, học cùng nhau.'
  },
  {
    path: '/ai-ung-dung',
    title: 'Hướng AI ứng dụng',
    description:
      'Dùng AI thành thạo trong học tập và công việc, không cần biết lập trình: chủ đề và sản phẩm của từng level.'
  },
  {
    path: '/ai-ky-thuat',
    title: 'Hướng AI kỹ thuật',
    description: 'Tự tay xây chatbot, agent và ứng dụng AI, học Python từ Level 1: chủ đề và sản phẩm của từng level.'
  },
  {
    path: '/workshop',
    title: 'Workshop AI ngắn hạn',
    description: 'Mỗi workshop một chủ đề, 1 đến 3 buổi, mở cho mọi người và kết thúc bằng một kết quả dùng được ngay.'
  },
  {
    path: '/lo-trinh/level-1',
    title: 'Level 1: Gieo hạt',
    description:
      'Tháng 1 đến 3 của Hạt giống vườn AI: nền tảng AI và viết prompt, chủ đề và sản phẩm cuối level của hai hướng học.'
  },
  {
    path: '/lo-trinh/level-2',
    title: 'Level 2: Nảy mầm',
    description: 'Tháng 4 đến 6 của Hạt giống vườn AI: AI cho văn bản, dữ liệu, hình ảnh và chatbot đầu tiên.'
  },
  {
    path: '/lo-trinh/level-3',
    title: 'Level 3: Cây non',
    description: 'Tháng 7 đến 9 của Hạt giống vườn AI: tự động hóa, trợ lý AI với kho tài liệu, RAG và agent.'
  },
  {
    path: '/lo-trinh/level-4',
    title: 'Level 4: Ra hoa',
    description:
      'Tháng 10 đến 12 của Hạt giống vườn AI: thiết kế giải pháp, kiểm thử, đánh giá rủi ro và trình bày sản phẩm AI.'
  },
  {
    path: '/lo-trinh/ket-trai',
    title: 'Vườn chung: Kết trái',
    description: 'Ba tháng sau Level 4: hai hướng ghép đội làm dự án từ bài toán thực tế và trình bày tại Demo Day.'
  },
  {
    path: '/khu-vuon',
    title: 'Khu vườn của người học',
    description: 'Giọt nước, trái và huy hiệu kỹ năng: cách VuonAI ghi lại những gì người học làm được.'
  },
  {
    path: '/cau-hoi-thuong-gap',
    title: 'Câu hỏi thường gặp',
    description: 'Những điều người học hay hỏi trước khi ứng tuyển: đầu vào, học phí, lên level, workshop và Kết trái.'
  }
];
