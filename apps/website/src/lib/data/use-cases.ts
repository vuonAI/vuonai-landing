export interface UseCaseCard {
  title: string;
  desc: string;
  ill: string;
}

export interface UseCase {
  slug: string;
  tab: string;
  heroTitle: string;
  heroEm: string;
  heroSub: string;
  bg: string;
  kgHead: string;
  kgSub: string;
  kgCards: UseCaseCard[];
  ctas: Array<{ label: string; href: string }>;
  strip?: { heading: string; items: string[] };
  fcCards: Array<{ title: string; desc: string; caption: string; pill: string; image: string; features: string[] }>;
}

export const USE_CASES: UseCase[] = [
  {
    slug: 'customer-education',
    tab: 'Doanh nghiệp',
    ctas: [
      { label: 'Xem quy trình bốn bước', href: '#features' },
      { label: 'Xem cách báo giá', href: '/hoc-phi' }
    ],
    heroTitle: 'Đào tạo AI',
    heroEm: 'theo việc thật',
    heroSub:
      'VuonAI thiết kế chương trình theo công việc của từng phòng ban, đào tạo tại doanh nghiệp hoặc online. VuonAI chỉ đào tạo, không nhận xây phần mềm.',
    bg: '/vuonai/gen/doanh-nghiep-hero.jpg',
    kgHead: 'Quy trình bốn bước',
    kgSub:
      'Bắt đầu từ công việc thật của từng phòng ban, kết thúc khi mỗi người áp dụng được AI vào một việc của mình.',
    kgCards: [
      {
        title: 'Tìm hiểu nhu cầu',
        desc: 'Công việc của từng phòng ban và mức độ quen thuộc với AI.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-brand"><div class="url"><svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1.6"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>bước 1 · khảo sát</div><div class="page"><div><i></i>Phòng Kế toán</div><span></span><span></span><em>Ghi nhận nhu cầu</em></div><div class="g-swatch" data-swatch=".kg-ill"><div class="sw"><button type="button" data-c="#2d985b" style="--c:#2d985b" aria-label="Color #2d985b"></button><button type="button" data-c="#0f8a5f" style="--c:#0f8a5f" aria-label="Color #0f8a5f"></button><button type="button" data-c="#e0561b" style="--c:#e0561b" aria-label="Color #e0561b"></button><button type="button" data-c="#7c3aed" style="--c:#7c3aed" aria-label="Color #7c3aed"></button></div></div></div></div>`
      },
      {
        title: 'Thiết kế nội dung',
        desc: 'AI cho từng phòng ban, tự động hóa việc lặp lại, quy tắc dùng AI và bảo mật dữ liệu.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-apps"><span class="il-app"><img src="/vuonai/icons/ky-nang-prompt.svg" alt=""></span><span class="il-app brand"><img src="/home/images/logo.svg" alt=""></span><span class="il-app"><img src="/vuonai/icons/ky-nang-tu-dong-hoa.svg" alt=""></span></div></div>`
      },
      {
        title: 'Hỏi đáp ngay trên việc thật',
        desc: 'Trong buổi đào tạo, người học hỏi Mentor trên chính công việc của mình.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-chat"><div class="q"><img src="/home/images/av-b.jpg" alt="">Dùng AI đối soát số liệu thế nào?</div><div class="a">Cho AI đọc hai bảng, rồi tự kiểm lại vài dòng bằng tay.</div><div class="in-box">Đặt câu hỏi…<i>↑</i></div></div></div>`
      },
      {
        title: 'Nội dung riêng cho từng phòng ban',
        desc: 'Mỗi phòng ban học trên chính công việc của mình, không học chung một giáo trình.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-pricing il-academy"><div class="pp-stack"><div class="pp on"><b>Phòng Kế toán</b><small>3 buổi</small><ul><li>AI cho báo cáo tháng</li><li>Đối soát số liệu</li><li>Quy tắc bảo mật</li></ul></div><div class="pp"><b>Phòng Kinh doanh</b><small>3 buổi</small><ul><li>Soạn email chào hàng</li><li>Tóm tắt cuộc họp</li><li>Chuẩn bị báo giá</li></ul></div><div class="pp"><b>Phòng Nhân sự</b><small>2 buổi</small><ul><li>Soạn mô tả công việc</li><li>Sàng lọc hồ sơ</li><li>Trả lời câu hỏi nội bộ</li></ul></div></div><div class="il-chips" data-cycle="1700"><span class="on">Kế toán</span><span>Kinh doanh</span><span>Nhân sự</span></div></div></div>`
      },
      {
        title: 'Kết quả thấy được',
        desc: 'Mỗi người áp dụng AI vào ít nhất một việc cụ thể của mình.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Việc đã áp dụng AI<span>Sau khóa học</span></b><div><i style="--h:30;--i:0" class=""></i><i style="--h:38;--i:1" class=""></i><i style="--h:34;--i:2" class=""></i><i style="--h:50;--i:3" class=""></i><i style="--h:46;--i:4" class=""></i><i style="--h:58;--i:5" class=""></i><i style="--h:54;--i:6" class=""></i><i style="--h:82;--i:7" class="hi"></i></div></div></div>`
      },
      {
        title: 'Tại doanh nghiệp hoặc online',
        desc: 'Đào tạo theo buổi hoặc theo khóa, tùy lịch của đơn vị.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-lang" data-cycle="900"><span class="on">Kế toán</span><span class="">Kinh doanh</span><span class="">Nhân sự</span><span class="">Marketing</span><span class="">Vận hành</span><span class="">Chăm sóc khách hàng</span><span class="">Tài chính</span><span class="">Pháp chế</span><span class="">Mua hàng</span><span class="">Kho vận</span><span class="">Ban giám đốc</span><span class="">Truyền thông</span></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Dùng AI an toàn.',
        desc: 'Nội dung gồm cả quy tắc dùng AI và bảo mật dữ liệu, để nhân sự biết việc gì nên giao cho AI và dữ liệu nào không đưa lên công cụ công cộng.',
        caption: 'Việc nào giao AI, dữ liệu nào giữ lại',
        pill: 'Quy tắc dùng AI',
        image: '/vuonai/gen/doanh-nghiep-1.jpg',
        features: ['AI cho từng phòng ban', 'Tự động hóa việc lặp lại', 'Bảo mật dữ liệu']
      },
      {
        title: 'Gửi bài toán thật làm đề bài cho lớp học.',
        desc: 'Doanh nghiệp có thể gửi một bài toán thật làm đề bài cho Vườn chung, đợt dự án cuối của chương trình Hạt giống. Người học làm theo đội, có Master và Mentor kèm.',
        caption: 'Bài toán thật thành dự án của lớp',
        pill: 'Đề bài thực tế',
        image: '/vuonai/gen/doanh-nghiep-2.jpg',
        features: ['Đề bài từ doanh nghiệp', 'Dự án theo đội', 'Demo Day']
      }
    ]
  },
  {
    slug: 'cohort-training',
    tab: 'Lộ trình',
    ctas: [
      { label: 'Ứng tuyển', href: '/ung-tuyen' },
      { label: 'Xem khóa học', href: '/khoa-hoc' }
    ],
    heroTitle: 'Học theo đợt,',
    heroEm: 'cùng một nhóm',
    heroSub:
      'Hạt giống vườn AI có bốn level và một đợt dự án. Mỗi nhóm 6 đến 8 người học cùng một Mentor, và mỗi level kết thúc bằng một sản phẩm thật.',
    bg: '/vuonai/gen/lo-trinh-hero.jpg',
    kgHead: 'Một level diễn ra thế nào',
    kgSub: 'Bạn học cùng nhóm, có mốc từng tuần, và luôn biết mình đang ở đâu trên lộ trình.',
    kgCards: [
      {
        title: 'Một nhóm, một Mentor',
        desc: 'Mỗi Mentor kèm cố định một nhóm 6 đến 8 người trong suốt đợt.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cohort"><div class="row" style="--i:0"><img src="/home/images/av-a.jpg" alt=""><span>Nhóm 1</span><i class="bar" style="--w:88"></i></div><div class="row" style="--i:1"><img src="/home/images/av-b.jpg" alt=""><span>Nhóm 2</span><i class="bar" style="--w:61"></i></div><div class="row" style="--i:2"><img src="/home/images/av-c.jpg" alt=""><span>Nhóm 3</span><i class="bar" style="--w:42"></i></div><div class="row" style="--i:3"><img src="/home/images/av-d.jpg" alt=""><span>Nhóm 4</span><i class="bar" style="--w:15"></i></div></div></div>`
      },
      {
        title: 'Mốc từng tuần',
        desc: 'Mỗi tuần có bài học, bài nộp và hạn nộp rõ ràng.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-goal"><div class="card"><b>Nộp bài tuần 2</b><small>Hạn thứ Sáu</small><div class="track"></div></div><div class="rem" data-cycle="1400"><span class="on">Nhắc trước 7 ngày</span><span class="">Nhắc trước 3 ngày</span><span class="">Nhắc trước 1 ngày</span></div></div></div>`
      },
      {
        title: 'Master Talk hằng tháng',
        desc: 'Master chia sẻ chuyên môn và vinh danh người học, nhóm học nổi bật.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-mail" style="position:absolute;inset:0"><i style="--x:18%"></i><i style="--x:38%"></i><i style="--x:62%"></i><i style="--x:82%"></i><span style="--x:18%;--y:0px;--t:7s;--dl:0s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span><span style="--x:38%;--y:0px;--t:8s;--dl:-3s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span><span style="--x:62%;--y:0px;--t:6.5s;--dl:-1.5s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span><span style="--x:82%;--y:0px;--t:7.5s;--dl:-5s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span><span style="--x:38%;--y:0px;--t:8s;--dl:-7s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span></div></div>`
      },
      {
        title: 'Mentor chữa bài',
        desc: 'Hỏi đáp và nhận xét bài nộp theo nhóm trong suốt từng đợt.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-chat"><div class="q"><img src="/home/images/av-b.jpg" alt="">Bài nộp của em cần sửa gì ạ?</div><div class="a">Thêm ví dụ mẫu vào prompt. Xem lại Bài 4.</div><div class="in-box">Đặt câu hỏi…<i>↑</i></div></div></div>`
      },
      {
        title: 'Lên level bằng sản phẩm',
        desc: 'Sản phẩm cuối level được Mentor duyệt thì bạn lên level. Đóng thêm tiền không giúp lên level.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Tiến độ trung bình<span>Đợt 1</span></b><div><i style="--h:20;--i:0" class=""></i><i style="--h:32;--i:1" class=""></i><i style="--h:41;--i:2" class=""></i><i style="--h:48;--i:3" class=""></i><i style="--h:55;--i:4" class=""></i><i style="--h:60;--i:5" class=""></i><i style="--h:66;--i:6" class=""></i><i style="--h:72;--i:7" class="hi"></i></div></div></div>`
      },
      {
        title: 'Hai hướng học, bốn level',
        desc: 'AI ứng dụng và AI kỹ thuật học riêng từ Level 1 đến Level 4.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-lang" data-cycle="900"><span class="on">Gieo hạt</span><span class="">Nảy mầm</span><span class="">Cây non</span><span class="">Ra hoa</span><span class="">Kết trái</span><span class="">AI ứng dụng</span><span class="">Giọt nước</span><span class="">AI kỹ thuật</span><span class="">Vườn chung</span><span class="">Demo Day</span><span class="">Huy hiệu</span><span class="">Master Talk</span></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Bốn level, rồi đến Kết trái.',
        desc: 'Level 1 Gieo hạt, Level 2 Nảy mầm, Level 3 Cây non, Level 4 Ra hoa. Chặng cuối là Vườn chung: hai hướng ghép đội làm dự án. Kết trái không phải Level 5.',
        caption: 'Bốn level, rồi đến đợt dự án Kết trái',
        pill: 'Lộ trình 15 tháng',
        image: '/vuonai/gen/lo-trinh-1.jpg',
        features: ['Gieo hạt', 'Nảy mầm', 'Cây non', 'Ra hoa', 'Kết trái']
      },
      {
        title: 'Khu vườn ghi lại việc bạn làm được.',
        desc: 'Học bài, nộp bài, giúp bạn thì nhận giọt nước. Mỗi sản phẩm được duyệt thành một trái. Cuối mùa là ngày Thu hoạch, tức Demo Day.',
        caption: 'Mỗi sản phẩm được duyệt là một trái',
        pill: 'Khu vườn của người học',
        image: '/vuonai/gen/lo-trinh-2.jpg',
        features: ['Giọt nước', 'Trái', 'Huy hiệu', 'Thi đua theo nhóm']
      }
    ]
  }
];

export const USE_CASE_SLUGS = USE_CASES.map((u) => u.slug) as const;
export type UseCaseSlug = (typeof USE_CASE_SLUGS)[number];

export function getUseCase(slug: string): UseCase | undefined {
  return USE_CASES.find((u) => u.slug === slug);
}
