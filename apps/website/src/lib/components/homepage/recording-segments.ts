export interface RecordingSegment {
  id: string;
  label: string;
  shortLabel: string;
  askedBy: string;
  recordingTitle: string;
  duration: string;
  photo: string;
  question: string;
  options: string[];
  correctOption: number;
  passMark: number;
  questionCount: number;
  learners: number;
  passed: number;
  proof: string;
  pitch: string;
}

export const recordingSegments: RecordingSegment[] = [
  {
    id: 'gieo-hat',
    label: 'Level 1 · Gieo hạt',
    shortLabel: 'Gieo hạt',
    askedBy: 'Mentor của nhóm',
    recordingTitle: 'Tháng 1–3',
    duration: '3 tháng',
    photo: '/home/images/hero-boardroom.jpg',
    question: 'Khi AI trả lời một câu bạn chưa chắc đúng, bạn làm gì trước?',
    options: ['Kiểm chứng với nguồn gốc', 'Chép luôn vào bài', 'Hỏi lại y nguyên câu đó'],
    correctOption: 0,
    passMark: 80,
    questionCount: 1,
    learners: 3,
    passed: 3,
    proof: 'Sản phẩm cuối chặng: Bộ prompt cá nhân cho việc học.',
    pitch: 'Nền tảng AI và viết prompt. Sản phẩm: bộ prompt cá nhân, hoặc chương trình nhỏ gọi mô hình AI.'
  },
  {
    id: 'nay-mam',
    label: 'Level 2 · Nảy mầm',
    shortLabel: 'Nảy mầm',
    askedBy: 'Mentor của nhóm',
    recordingTitle: 'Tháng 4–6',
    duration: '3 tháng',
    photo: '/home/images/workshop.jpg',
    question: 'Bạn nhờ AI phân tích một bảng số liệu. Việc nào cần làm trước khi tin kết quả?',
    options: ['Tự kiểm lại vài dòng bằng tay', 'Đổi màu biểu đồ', 'Xin thêm một biểu đồ nữa'],
    correctOption: 0,
    passMark: 80,
    questionCount: 1,
    learners: 3,
    passed: 3,
    proof: 'Sản phẩm cuối chặng: Báo cáo hoặc bộ truyền thông làm bằng AI.',
    pitch: 'AI cho văn bản, dữ liệu, hình ảnh. Sản phẩm: báo cáo làm bằng AI, hoặc chatbot có giao diện.'
  },
  {
    id: 'cay-non',
    label: 'Level 3 · Cây non',
    shortLabel: 'Cây non',
    askedBy: 'Mentor của nhóm',
    recordingTitle: 'Tháng 7–9',
    duration: '3 tháng',
    photo: '/home/images/team-laptop-talk.jpg',
    question: 'Trợ lý AI trả lời sai về tài liệu của bạn. Bạn kiểm tra gì đầu tiên?',
    options: ['Tài liệu đã nằm trong kho chưa', 'Đổi sang mô hình đắt hơn', 'Viết prompt dài gấp đôi'],
    correctOption: 0,
    passMark: 80,
    questionCount: 1,
    learners: 3,
    passed: 3,
    proof: 'Sản phẩm cuối chặng: Một quy trình tự động hoặc trợ lý AI chạy được.',
    pitch: 'Tự động hóa, RAG và agent. Sản phẩm: trợ lý AI chạy được, hoặc ứng dụng AI trên web.'
  },
  {
    id: 'ra-hoa',
    label: 'Level 4 · Ra hoa',
    shortLabel: 'Ra hoa',
    askedBy: 'Mentor của nhóm',
    recordingTitle: 'Tháng 10–12',
    duration: '3 tháng',
    photo: '/home/images/team-meeting.jpg',
    question: 'Trước khi trình bày một giải pháp AI, bạn cần chứng minh điều gì?',
    options: ['Nó chạy đúng trên các ca kiểm thử', 'Nó dùng mô hình mới nhất', 'Nó có giao diện đẹp'],
    correctOption: 0,
    passMark: 80,
    questionCount: 1,
    learners: 3,
    passed: 3,
    proof: 'Sản phẩm cuối chặng: Đề xuất giải pháp kèm bản dùng thử.',
    pitch: 'Thiết kế, kiểm thử, trình bày giải pháp. Sản phẩm: đề xuất kèm bản dùng thử, hoặc agent có bộ kiểm thử.'
  },
  {
    id: 'ket-trai',
    label: 'Vườn chung · Kết trái',
    shortLabel: 'Kết trái',
    askedBy: 'Mentor của nhóm',
    recordingTitle: 'Tháng 13–15',
    duration: '3 tháng',
    photo: '/home/images/hero-team-room.jpg',
    question: 'Đội bạn nhận một đề bài từ bài toán thực tế. Việc đầu tiên là gì?',
    options: ['Hỏi rõ người dùng cần gì', 'Chọn công cụ trước', 'Chia việc ngay'],
    correctOption: 0,
    passMark: 80,
    questionCount: 1,
    learners: 3,
    passed: 3,
    proof: 'Sản phẩm cuối chặng: Dự án nhóm, trình bày tại Demo Day.',
    pitch: 'Tháng 13–15. Hai hướng ghép đội làm dự án từ bài toán thực tế và trình bày tại Demo Day.'
  }
];
