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
  }
];
